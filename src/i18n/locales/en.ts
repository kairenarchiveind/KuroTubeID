export const en = {
  common: {
    appName: 'KuroTube',
    tagline: 'Modern Video Streaming Platform',
    searchPlaceholder: 'Search KuroTube',
    upload: 'Upload',
    notifications: 'Notifications',
    profile: 'Profile',
    login: 'Sign In',
    logout: 'Sign Out',
    guest: 'Guest',
    settings: 'Settings',
    language: 'Language',
    theme: 'Theme',
    dark: 'Dark',
    light: 'Light',
    close: 'Close',
    cancel: 'Cancel',
    confirm: 'Confirm',
    retry: 'Try Again',
    loading: 'Loading...',
    empty: 'No content yet',
    errorTitle: 'Something Went Wrong',
    errorDesc: 'Sorry, a system error occurred. Please try again later.',
    backToHome: 'Back to Home',
    pageNotFound: 'Page Not Found',
    pageNotFoundDesc: 'Kuro searched the entire ocean depths but could not find this page :(',
    viewAll: 'View All',
  },
  nav: {
    home: 'Home',
    shorts: 'Shorts',
    subscriptions: 'Follow',
    profile: 'You',
    history: 'History',
    playlists: 'Playlists',
    watchLater: 'Watch Later',
    likedVideos: 'Liked Videos',
    wallet: 'Virtual Coin Wallet',
    rewards: 'Kuro Reward',
    shop: 'Kuro Shop',
    kurotubestudio: 'KuroTube Studio',
    helpCenter: 'Help Center',
    styleGuide: 'Style Guide (Dev)',
  },
  kuroCoin: {
    title: 'KuroTube Virtual Coins',
    totalCoins: 'Virtual Coin Balance',
    coinRate: 'Virtual Only • No Real-Money Value',
    withdrawal: 'Kuro Shop',
    withdrawableBalance: 'Lifetime Earned',
    balanceUnderReview: 'Lifetime Spent',
    monthlyDetails: 'Monthly Coin & EXP Ledger',
    income: 'Earned',
    expenditure: 'Spent',
    viewAllMonths: 'View All Months',
    noRecords: 'No coin or EXP activity recorded for this period yet.',
    buyCoins: 'Daily Check-In & Missions',
    topUp: 'Earn Coins',
    exchangeRateNote: 'KuroCoins are 100% virtual. Earn them via watch time, comments, daily check-ins, missions, and creator engagement — no real-money payments or cashouts.',
    withdrawalNotice: 'Spend Virtual Coins in the Kuro Shop on avatar frames, danmaku styles, sticker packs, and Kuro mascot outfits.',
  },
  header: {
    searchAria: 'Search bar',
    uploadTooltip: 'Upload new video',
    notificationsTooltip: 'Activity notifications',
    mascotTooltip: 'Hello! I am Kuro, Official KuroTube mascot!',
    mascotAnimationToggle: 'Mascot Animation',
    voiceListening: 'Listening...',
    voiceListeningPlaceholder: 'Listening... speak now',
    voiceSearchStart: 'Start voice search',
    voiceSearchStop: 'Stop voice search',
    voiceSearchNoMatch: 'Could not recognize speech. Please try again.',
    voiceSearchPermissionDenied: 'Microphone permission is required for voice search.',
    voiceSearchUnavailable: 'Voice search is not available on this device.',
  },
  home: {
    heroTitle: 'Welcome to KuroTube!',
    heroSubtitle: 'A Free Video Upload Platform, Watch original videos in stunning quality up to 240 FPS with a modern visual theme.',
    exploreBtn: 'Explore Content',
    featuredTitle: 'Featured Videos',
    latestUploads: 'Latest Uploads',
    categoryAll: 'All',
    categoryAnime: 'Anime MV',
    categoryGaming: 'Gaming & Walkthrough',
    categoryMusic: 'Cover & Remix',
    categoryTutorial: 'Animation Tutorial',
    categoryVlog: 'Otaku Vlog',
  },
  stages: {
    stage1: 'Stage 1: Foundation & Design System (Active)',
    stage2: 'Stage 2: Video Player & Watch Page',
    stage3: 'Stage 3: Advanced Search & Filtering',
    stage4: 'Stage 4: Vertical 60FPS KuroShorts',
    stage5: 'Stage 5: History, Playlists & Collections',
    stage6: 'Stage 6: Follow & Channels',
    stage7: 'Stage 7: Authentication & User Accounts',
    stage8: 'Stage 8: Creator Studio & Video Management',
    stage9: 'Stage 9: Video Upload & Processing Pipeline',
    stage10: 'Stage 10: Comments, Danmaku & Interactions',
    stage11: 'Stage 11: Automated AI Smart Captions',
    stage12: 'Stage 12: Creator Coins & Tipping',
    stage13: 'Stage 13: Offline Cache & Sync Mode',
  },
  styleguide: {
    title: 'KuroTube Design System & Token Showcase',
    subtitle: 'Comprehensive showcase of design tokens, typography, custom SVG icon set, and base UI components.',
    colorsSection: '1. Color Palette & Theme Tokens',
    typographySection: '2. Typography & KuroFont',
    mascotSection: '3. Kuro Mascot (Chibi Blue Octopus) 6 Expressions',
    iconsSection: '4. Custom SVG Icon Set (26 Icons with Micro-animations)',
    componentsSection: '5. Reusable Base UI Components',
  },
};

export const enNative = {
  appName: "KuroTube",
  mascotLogoDesc: "KuroTube Logo",
  errorLoadTitle: "Failed to Load Page",
  errorLoadFallback: "KuroTube encountered an error loading the interface. Tap the button below to try again.",
  actionRetry: "Reload",
  bootFailedTitle: "Failed to Start KuroTube",
  bootReload: "Reload",
  shareTitle: "Share",
  voicePermissionDenied: "Microphone permission denied",
  voiceNoMatch: "No speech match",
  voiceTimeout: "Speech timeout",
  voiceAudioError: "Audio recording error",
  voiceNetworkError: "Network error",
  voiceUnknownError: "Speech error {error}",
  voiceRecognizerUnavailable: "Speech recognition unavailable",
  voiceStartFailed: "Failed to start speech recognizer",
  chooserAll: "Select File (Video, Photo, Audio, Document)",
  chooserVideoOrImage: "Select Video or Image",
  chooserVideo: "Select Video",
  chooserAudio: "Select Audio File",
  chooserSubtitle: "Select Subtitle File",
  chooserImage: "Select Image / GIF",
  chooserFile: "Select File",
  assetMissingError: "Bundled index.html not found in assets.",
  appLoadErrorPrefix: "Failed to load application: {detail}",
  appUnresponsiveError: "Application content is not responding.",
  rendererStoppedError: "WebView renderer stopped unexpectedly.",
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

export const enLegal: Record<'terms' | 'privacy' | 'guidelines', {
  title: string;
  subtitle: string;
  sections: Record<string, { heading: string; paragraphs: string[] }>;
}> = {
  "terms": {
    "title": "KuroTube Terms of Service",
    "subtitle": "Governing rules for using the KuroTube streaming platform, virtual rewards, and creator tools.",
    "sections": {
      "acceptance": {
        "heading": "1. Acceptance & Eligibility",
        "paragraphs": [
          "By accessing or using KuroTube, you agree to comply with these Terms of Service and all applicable local laws.",
          "You must be at least 13 years old (or the minimum digital consent age in your jurisdiction) or use a supervised Kids Profile managed by a parent or guardian."
        ]
      },
      "user-content": {
        "heading": "2. Creator Content & Intellectual Property",
        "paragraphs": [
          "Creators retain ownership of original anime animations, covers, vlogs, subtitles, and comments they upload to KuroTube.",
          "You grant KuroTube a non-exclusive license to host, transcode, caption, watermark (when enabled by you), and distribute your published videos across feeds and embeds.",
          "Do not upload unauthorized copyrighted episodes, malware, or misleading metadata."
        ]
      },
      "virtual-coins": {
        "heading": "3. Virtual KuroCoins & Rewards",
        "paragraphs": [
          "KuroCoins and Watch-Time EXP are 100% virtual points earned through community participation and watch activity. They carry zero real-money monetary value and cannot be bought, sold, transferred externally, or redeemed for cash."
        ]
      },
      "conduct": {
        "heading": "4. Anti-Harassment & Moderation",
        "paragraphs": [
          "Accounts violating our Community Guidelines or bypassing recipient Anti-Harassment preferences may face content removal, comment restriction, temporary suspension, or permanent ban, subject to our in-app Appeals process."
        ]
      },
      "contact": {
        "heading": "5. Legal & Support Contact",
        "paragraphs": [
          "For terms inquiries or notices, contact support@kurotube.app or submit an in-app report via Settings -> Help and Policy -> Send Feedback."
        ]
      }
    }
  },
  "privacy": {
    "title": "KuroTube Privacy Policy",
    "subtitle": "Transparent disclosure of how KuroTube handles account profiles, preferences, local storage, and security data.",
    "sections": {
      "data-collected": {
        "heading": "1. Information You Provide & Local-First Storage",
        "paragraphs": [
          "KuroTube stores your account profile (nickname, avatar, gender, date of birth, bio, UID), settings across all 12 core categories and Advanced tabs, watch history, playlists, and offline downloads locally on your device using IndexedDB and localStorage.",
          "Device-bound settings (SD card selection and local cache cleanup timestamps) remain strictly on this device and never overwrite other devices."
        ]
      },
      "privacy-controls": {
        "heading": "2. Your Privacy & Safety Controls",
        "paragraphs": [
          "You control visibility of subscriptions, liked videos, and playlists, Incognito browsing mode, History Auto-Delete windows (7/30/90 days), Private Vault PIN locking, DM smart filters, keyword blocklists, and Anti-Harassment restrictions.",
          "Account Security Notifications remain enabled by default and can still alert you during Do Not Disturb so unauthorized activity is never hidden."
        ]
      },
      "export-deletion": {
        "heading": "3. Data Export, Retention & Deletion",
        "paragraphs": [
          "You may export a complete JSON backup or OPML subscriptions file anytime in Settings -> Advanced -> Data and storage, or clear app cache space without affecting offline videos.",
          "Privacy and Data Protection questions may be sent to privacy@kurotube.app."
        ]
      }
    }
  },
  "guidelines": {
    "title": "KuroTube Community Guidelines",
    "subtitle": "Keeping KuroTube welcoming, spoiler-safe, and respectful for anime fans and creators.",
    "sections": {
      "respect": {
        "heading": "1. Be Respectful & Zero Harassment",
        "paragraphs": [
          "No hate speech, doxxing, targeted harassment, or unwanted explicit DMs. Creators can restrict comments, opinions, and private messages to Followed accounts or block abusive users."
        ]
      },
      "spoilers": {
        "heading": "2. Tag Anime & Manga Spoilers",
        "paragraphs": [
          "Always toggle the Spoiler tag on comments, danmaku, or community posts containing recent episode plot twists so Spoiler Guard can protect fellow fans."
        ]
      },
      "safety-reporting": {
        "heading": "3. Reporting & Appeals",
        "paragraphs": [
          "Report violations directly from any video, comment, or chat, or contact safety@kurotube.app. Enforcement warnings and removals can be appealed cleanly inside Creator Studio."
        ]
      }
    }
  }
};

export const enZones = {
  "zones": {
    "anime": {
      "name": "Anime",
      "description": "Seasonal anime series, AMVs, sakuga breakdowns, and latest episode reviews.",
      "tagline": "Sakuga, AMV & Seasonal",
      "subCategories": {
        "seasonal-series": "Seasonal Series",
        "anime-mv": "Anime MV / AMV",
        "sakuga": "Sakuga & Analysis",
        "anime-recommendations": "Recommendations"
      }
    },
    "animation": {
      "name": "Animation",
      "description": "Original 2D/3D animation, CGI, character rigging, and independent animator showcases.",
      "tagline": "2D, 3D CGI & Indie",
      "subCategories": {
        "animation-2d": "2D Animation",
        "animation-3d": "3D & CGI",
        "motion-graphics": "Motion Graphics",
        "indie-short": "Indie Shorts"
      }
    },
    "music": {
      "name": "Music",
      "description": "J-Pop covers, orchestral soundtracks, chill lo-fi, acoustic guitar, and original arrangements.",
      "tagline": "OST, Lo-Fi & Covers",
      "subCategories": {
        "cover-acoustic": "Cover & Acoustic",
        "ost-orchestra": "OST & Orchestra",
        "lofi-chill": "Lo-Fi & Chill",
        "synth-electronic": "Synth & Electronic"
      }
    },
    "dance": {
      "name": "Dance",
      "description": "Idol dance covers, traditional Nusantara dances, and modern street freestyle.",
      "tagline": "Choreography & Stage",
      "subCategories": {
        "dance-cover": "Dance Cover",
        "traditional-dance": "Traditional Dance",
        "freestyle": "Freestyle & Street"
      }
    },
    "games": {
      "name": "Games",
      "description": "Exciting gameplay, boss fight guides, lore deep-dives, and esports highlights.",
      "tagline": "Esports, Lore & Play",
      "subCategories": {
        "walkthrough": "Gameplay & Walkthrough",
        "esports": "Esports",
        "game-reviews": "Reviews",
        "lore-secrets": "Lore & Secrets"
      }
    },
    "knowledge": {
      "name": "Knowledge",
      "description": "Popular science, astronomy, cultural history, Japanese language, and logic.",
      "tagline": "Science, History & Lang",
      "subCategories": {
        "science-space": "Science & Space",
        "history-culture": "History & Culture",
        "language": "Language Learning"
      }
    },
    "technology": {
      "name": "Tech",
      "description": "Web & Android coding, creative tutorials, gadget reviews, and practical AI.",
      "tagline": "Coding, Gadget & AI",
      "subCategories": {
        "coding-ai": "Coding & AI",
        "gadget-reviews": "Gadget Reviews",
        "uiux-creative": "Design & Creative"
      }
    },
    "lifestyle": {
      "name": "Lifestyle",
      "description": "Daily vlogs, aesthetic desk setups, productivity routines, and travel.",
      "tagline": "Vlog, Setup & Travel",
      "subCategories": {
        "daily-vlog": "Daily Vlog",
        "productivity": "Productivity",
        "travel": "Travel"
      }
    },
    "food": {
      "name": "Food",
      "description": "Homemade ramen recipes, street food, Japanese desserts, and matcha craft.",
      "tagline": "Ramen, Recipes & Cafe",
      "subCategories": {
        "home-recipes": "Home Recipes",
        "japanese-asian-food": "Japanese & Asian Food",
        "cafe-drinks": "Cafe & Drinks"
      }
    },
    "animals": {
      "name": "Animals",
      "description": "Cute cat moments, ocean & octopus aquariums, and wildlife education.",
      "tagline": "Pets, Marine & Wildlife",
      "subCategories": {
        "cats-dogs": "Pets",
        "marine-life": "Marine Life",
        "wildlife-education": "Wildlife"
      }
    },
    "sports": {
      "name": "Sports",
      "description": "Fitness workouts, badminton, morning runs, and match analysis.",
      "tagline": "Arena, Racket & Fit",
      "subCategories": {
        "workout": "Workout",
        "badminton-football": "Badminton & Football"
      }
    },
    "film": {
      "name": "Film",
      "description": "Indie short films, cinematography breakdowns, and cinema color grading.",
      "tagline": "Cinema, Studio & Indie",
      "subCategories": {
        "short-film": "Short Film",
        "cinematography": "Cinematography"
      }
    }
  },
  "homeCategoryChips": {
    "all": "All",
    "anime": "Anime",
    "animation": "Animation",
    "music": "Music",
    "games": "Games",
    "knowledge": "Science",
    "technology": "Tech",
    "food": "Food",
    "film": "Film",
    "new_creators": "New Creators"
  }
};

export const enSettingsSchema: {
  categories: Record<string, string>;
  checklist: Record<string, { label: string; description: string; submenuGroupLabel?: string }>;
  advancedTabs: Record<string, { title: string; description: string }>;
  validation: Record<string, string>;
} = {
  "categories": {
    "account-profile": "Account Profile",
    "time-management": "Time Management",
    "notification": "Notification",
    "message-settings": "Message Settings",
    "other-settings": "Other Settings",
    "quality": "Quality",
    "playback": "Playback",
    "data-saving": "Data Saving",
    "downloads": "Downloads",
    "livestream": "Livestream",
    "accessibility": "Accessibility",
    "help-and-policy": "Help and Policy"
  },
  "checklist": {
    "S01-01": {
      "label": "Avatar",
      "description": "Upload, square-crop, or remove profile image (max 5 MB JPG/PNG/WebP)."
    },
    "S01-02": {
      "label": "Nickname",
      "description": "2–24 characters, profanity-filtered, 7-day cooldown between changes."
    },
    "S01-03": {
      "label": "Gender",
      "description": "Choose Male, Female, Non-binary, or Prefer not to say."
    },
    "S01-04": {
      "label": "Date of Birth",
      "description": "Accessible date picker; no future dates; asks confirmation on change."
    },
    "S01-05": {
      "label": "Personal Signature",
      "description": "Multiline bio up to 120 characters with live counter."
    },
    "S01-06": {
      "label": "UID (Unique Identification)",
      "description": "Read-only account identifier with one-tap copy button."
    },
    "S01-07": {
      "label": "QR Code Profile",
      "description": "Offline-capable profile QR code with save, share, and copy link."
    },
    "S02-01": {
      "label": "Graph Statistic",
      "description": "Daily, weekly, and monthly watch-time chart with per-category split and accessible data table."
    },
    "S02-02": {
      "label": "Remind me when it's bedtime",
      "description": "Soft wind-down prompt during your sleep window with 10-min snooze and dismiss."
    },
    "S02-03": {
      "label": "Remind me to take a break",
      "description": "Pauses active playback at chosen interval (15–90 min) with Resume or Dismiss."
    },
    "S02-04": {
      "label": "Shorts Feed Limit",
      "description": "Shows Tako stop card when daily Shorts watch time reaches limit."
    },
    "S03-01": {
      "label": "Master Switch",
      "description": "Opens device OS or browser notification permission settings."
    },
    "S03-02": {
      "label": "Do Not Disturb",
      "description": "Silences non-critical notifications while keeping Account Security alerts active."
    },
    "S03-03": {
      "label": "Interaction Notification [like, comment, @]",
      "description": "Receive notifications when users like, comment, or @mention your content."
    },
    "S03-04": {
      "label": "Scheduled Digest",
      "description": "Bundle updates into a scheduled notification digest."
    },
    "S03-05": {
      "label": "Subscriptions",
      "description": "Notify when subscribed creators upload new videos or premieres."
    },
    "S03-06": {
      "label": "Anime/Drama Update Reminders",
      "description": "Notify when tracked anime or drama releases drop."
    },
    "S03-07": {
      "label": "Series Update Reminders",
      "description": "Notify on new episodes or seasons for followed series."
    },
    "S03-08": {
      "label": "Search Content Update Reminders",
      "description": "Alerts for saved search topics and new matching uploads."
    },
    "S03-09": {
      "label": "Other Subscription/Scheduled Reminders",
      "description": "Additional reminders from followed channels and premieres."
    },
    "S03-10": {
      "label": "Recommended Videos",
      "description": "Curated video recommendations matching your interests."
    },
    "S03-11": {
      "label": "Recommended Ways to Create",
      "description": "Creator inspiration, trending templates, and remix challenges."
    },
    "S03-12": {
      "label": "Activity on My Channel",
      "description": "Subscriber milestones, community engagement, and channel mentions."
    },
    "S03-13": {
      "label": "Activity on My Comments",
      "description": "Replies, creator hearts, and likes on comments you posted."
    },
    "S03-14": {
      "label": "Promotional Content and Offers",
      "description": "Opt-in only announcements for seasonal events and featured campaigns."
    },
    "S03-15": {
      "label": "Mentions",
      "description": "Notify when another creator or user @mentions your handle."
    },
    "S03-16": {
      "label": "Product Updates",
      "description": "Feature releases, improvements, and platform announcements."
    },
    "S03-17": {
      "label": "Watch on TV",
      "description": "Notifications when casting or pairing with Smart TV devices."
    },
    "S03-18": {
      "label": "Disable Sounds & Vibrations",
      "description": "Show silent notifications without notification chimes or haptic vibration."
    },
    "S03-19": {
      "label": "Now Playing",
      "description": "Show persistent media control notification during background playback."
    },
    "S03-20": {
      "label": "Others Reusing My Content",
      "description": "Notify when viewers create clips, reactions, or duets from your videos."
    },
    "S03-21": {
      "label": "Upload Service Notifications",
      "description": "Alerts for upload completion, encoding readiness, and preflight QA results."
    },
    "S03-22": {
      "label": "Value-Added Service Notifications",
      "description": "Creator badges, seasonal mission rewards, and virtual coin updates."
    },
    "S03-23": {
      "label": "Account Security Notification",
      "description": "Critical alerts for new device logins, password/PIN changes, and MFA."
    },
    "S03-24": {
      "label": "In-App Top Banner Reminder",
      "description": "Display non-blocking top notification banners while browsing inside KuroTube."
    },
    "S04-01": {
      "label": "Notification",
      "description": "Enable or mute incoming direct message and chat room notifications."
    },
    "S04-02": {
      "label": "Direct Messages Smart Filter",
      "description": "Automatically filter spam, suspicious links, and unknown sender bursts."
    },
    "S04-03": {
      "label": "Manage Default Message Blocklist Keywords",
      "description": "Add, toggle, remove, or reset keywords that automatically hide matching messages."
    },
    "S04-04": {
      "label": "Replies & @",
      "description": "Choose who can notify or reach you via replies and @mentions."
    },
    "S04-05": {
      "label": "Likes",
      "description": "Choose whose likes trigger notifications on your videos and comments."
    },
    "S04-06": {
      "label": "New Followers",
      "description": "Recent Notification, Never, or Remind Me summary for new followers."
    },
    "S04-07": {
      "label": "Collapse Mentioned User Messages",
      "description": "Collapse multi-mention thread messages into compact expandable previews."
    },
    "S04-08": {
      "label": "Blocklist Management",
      "description": "View and unblock blocked users; synced directly with Privacy blocked users."
    },
    "S04-09": {
      "label": "Anti-Harassment Notification",
      "description": "Separately restrict who can post comments, opinions, or send private messages."
    },
    "S05-01": {
      "label": "Clear Storage Space",
      "description": "Reclaim cached thumbnails and temp data without deleting downloads or account."
    },
    "S05-02": {
      "label": "Image Watermark Settings",
      "description": "Choose Disabled, Center of Image, or Right Bottom for exported/shared images."
    },
    "S05-03": {
      "label": "Auto-Prepare Installation Packages on Wi-Fi",
      "description": "Pre-stage app shell updates only when connected to unmetered Wi-Fi."
    },
    "S05-04": {
      "label": "Clipboard Auto-Jump",
      "description": "Offer an explicit banner prompt when you paste/focus with a KuroTube link."
    },
    "S05-05": {
      "label": "Screenshot Quick Sharing",
      "description": "Quick share button after player frame capture (respects Vault/Incognito rules)."
    },
    "S05-06": {
      "label": "Timer",
      "description": "Auto-pause playback after Disabled, 15, 30, 60, 120 min, or Custom duration."
    },
    "S06-01": {
      "label": "Video Quality on Mobile Networks",
      "description": "Auto (Recommended), Higher Picture Quality, or Data Saver on cellular data."
    },
    "S06-02": {
      "label": "Video Quality on Wi-Fi",
      "description": "Submenu radio: Auto (Recommended), Higher Picture Quality, or Data Saver."
    },
    "S06-03": {
      "label": "Audio Quality",
      "description": "Select Higher Audio Quality or Normal audio stream preference."
    },
    "S07-01": {
      "label": "Autoplay Next Video",
      "description": "Automatically advance to the next video or episode when playback finishes."
    },
    "S07-02": {
      "label": "Double-Tap to Seek",
      "description": "Seek interval from 5 to 60 seconds (step 5s), used for double-tap and arrow keys."
    },
    "S07-03": {
      "label": "Zoom to Fit Screen",
      "description": "Default video aspect mode fills the viewport without black letterbox bars."
    },
    "S07-04": {
      "label": "Picture-in-Picture",
      "description": "Allow floating Picture-in-Picture playback where supported by your browser/device."
    },
    "S08-01": {
      "label": "Data Saving Mode",
      "description": "Master switch applying data-conscious caps across streaming and downloads."
    },
    "S08-02": {
      "label": "Reduce Smart Download Quality",
      "description": "Cap recommended background smart downloads to 360p."
    },
    "S08-03": {
      "label": "Reduce Download Quality",
      "description": "Automatically cap offline downloads to 480p or lower."
    },
    "S08-04": {
      "label": "Only Download over Wi-Fi or Unrestricted Data",
      "description": "Pause downloads on metered cellular networks unless explicitly overridden."
    },
    "S08-05": {
      "label": "Upload over Wi-Fi Only",
      "description": "Queue creator video uploads on cellular networks until Wi-Fi is available."
    },
    "S08-06": {
      "label": "Muted Playback if Feeds over Wi-Fi Only",
      "description": "Disable mobile-data animated hover/inline previews; load on Wi-Fi only."
    },
    "S08-07": {
      "label": "Select Quality for Every Video",
      "description": "Prompt quality choice on cellular playback instead of using default auto."
    },
    "S08-08": {
      "label": "Mobile Data Usage Reminder",
      "description": "Notify when high-bitrate streaming uses significant cellular data."
    },
    "S08-09": {
      "label": "Reduce Video Quality",
      "description": "Cap playback bitrate/resolution dynamically to conserve bandwidth."
    },
    "S09-01": {
      "label": "Download Quality",
      "description": "Default offline resolution: 144p, 240p, 360p, 480p, 720p, 1080p, or 1440p."
    },
    "S09-02": {
      "label": "Download over Wi-Fi Only",
      "description": "Require Wi-Fi connection before starting new video downloads."
    },
    "S09-03": {
      "label": "Recommended Downloads",
      "description": "Allow KuroTube to suggest or queue smart offline picks on Wi-Fi."
    },
    "S09-04": {
      "label": "Use SD Card",
      "description": "Save offline videos to removable SD storage when available on Android."
    },
    "S09-05": {
      "label": "Delete All Downloads",
      "description": "Remove all offline videos with confirmation prompt showing count and freed size."
    },
    "S09-06": {
      "label": "Available Storage",
      "description": "Visual bar of Internal Storage (and SD Card if present) using real storage quota."
    },
    "S10-01": {
      "label": "Hold for Review",
      "description": "Automatically hold flagged or potentially inappropriate live chat messages."
    },
    "S10-02": {
      "label": "Top Fans (Leaderboard)",
      "description": "Display Top Fans leaderboard during live streams and channel premieres."
    },
    "S10-03": {
      "label": "Watch Time XP",
      "description": "Earn and award live watch-time EXP toward seasonal badges."
    },
    "S10-04": {
      "label": "Superchat & Sticker Celebrations",
      "description": "Show celebratory animations for virtual superchat stickers in live chat."
    },
    "S11-01": {
      "label": "Accessibility Player",
      "description": "Keep player controls visible longer with clear focusable skip/caption controls."
    },
    "S12-01": {
      "label": "Help",
      "description": "Open Help Center FAQ with instant search and topic guides."
    },
    "S12-02": {
      "label": "KuroTube Privacy Policy",
      "description": "Read how KuroTube protects your account, local data, and privacy controls.",
      "submenuGroupLabel": "Information Center"
    },
    "S12-03": {
      "label": "KuroTube Terms of Service",
      "description": "Review usage rules, creator ownership, and virtual coin guidelines.",
      "submenuGroupLabel": "Information Center"
    },
    "S12-04": {
      "label": "Send Feedback",
      "description": "Send bug reports or suggestions directly to the database for Admin review.",
      "submenuGroupLabel": "Information Center"
    },
    "S12-05": {
      "label": "About KuroTube",
      "description": "App version, build hash, open-source licenses, PWA install, and Community Guidelines.",
      "submenuGroupLabel": "Information Center"
    }
  },
  "advancedTabs": {
    "adv-account": {
      "title": "Account",
      "description": "Sub-profiles, connected identity, and deletion status"
    },
    "adv-appearance": {
      "title": "Appearance",
      "description": "Dark, Light, AMOLED, High Contrast, Theme Studio & motion"
    },
    "adv-language-region": {
      "title": "Language",
      "description": "App language and AI post translation"
    },
    "adv-player": {
      "title": "Player",
      "description": "Speed, loop, remappable keyboard shortcuts, and gestures"
    },
    "adv-audio": {
      "title": "Audio",
      "description": "SFX, equalizer presets, volume normalization, and audio tracks"
    },
    "adv-subtitles": {
      "title": "Subtitles",
      "description": "Caption sizing, background opacity, bilingual, SDH, AD & Sign Language"
    },
    "adv-danmaku": {
      "title": "Danmaku",
      "description": "Danmaku density, opacity, speed, and Spoiler Guard link"
    },
    "adv-background-playback": {
      "title": "Background playback",
      "description": "Audio-only mode and background play controls"
    },
    "adv-data-storage": {
      "title": "Data and storage",
      "description": "History auto-delete, cache clearing, performance tier, export/import"
    },
    "adv-notifications": {
      "title": "Notifications",
      "description": "Quiet hours, timezone, frequency caps, and Smart Digest"
    },
    "adv-privacy": {
      "title": "Privacy",
      "description": "Incognito, Private Vault, subscriptions, likes, and blocklist"
    },
    "adv-security": {
      "title": "Security",
      "description": "Password, 2FA/TOTP, Passkeys, App Lock PIN, active sessions & audit log"
    },
    "adv-parental-controls": {
      "title": "Parental controls",
      "description": "Kids Mode, weekly kids report, and Shorts/time PIN lock"
    },
    "adv-about": {
      "title": "About",
      "description": "Terms, Privacy Policy, Community Guidelines, Feedback, Licenses"
    }
  },
  "validation": {
    "nicknameLength": "Nickname must be 2 to 24 characters",
    "nicknameProhibited": "Nickname contains a reserved or prohibited word",
    "payloadObject": "Settings payload must be an object",
    "invalidGender": "Invalid gender selection",
    "futureDob": "Date of birth cannot be in the future",
    "signatureMax": "Personal signature max length is 120 characters",
    "invalidCertification": "Invalid certification status",
    "breakIntervalRange": "Break interval must be between 5 and 240 minutes",
    "shortsLimitRange": "Shorts limit must be between 5 and 360 minutes",
    "invalidRepliesAudience": "Invalid Replies & @ audience option",
    "invalidLikesAudience": "Invalid Likes audience option",
    "invalidFollowersOption": "Invalid New Followers option",
    "invalidFieldAudience": "Invalid {field} audience value",
    "invalidBlocklistArray": "Invalid blocklist keywords array",
    "invalidWatermark": "Invalid watermark placement",
    "invalidDefaultImageQuality": "Invalid default image quality",
    "invalidTimerOption": "Invalid timer option",
    "customTimerRange": "Custom timer minutes must be between 1 and 600",
    "invalidSleepReminder": "Invalid sleep reminder option",
    "invalidMobileQuality": "Invalid mobile network quality",
    "invalidWifiQuality": "Invalid Wi-Fi quality",
    "invalidAudioQuality": "Invalid audio quality",
    "doubleTapRange": "Double-tap seek must be 5 to 60 seconds (step 5)",
    "invalidSingleColAutoplay": "Invalid single-column autoplay option",
    "invalidHomepageAutoplay": "Invalid homepage autoplay option",
    "invalidPipSize": "Invalid PiP size option",
    "invalidAudioDynamic": "Invalid audio dynamic mode",
    "invalidColorFilter": "Invalid color filter mode",
    "invalidDownloadRes": "Invalid download resolution",
    "invalidHideControlsDelay": "Invalid hide player controls delay",
    "invalidThemeMode": "Invalid theme mode",
    "invalidMotionMode": "Invalid motion mode",
    "invalidLanguage": "Invalid language selection",
    "invalidAiTranslation": "Invalid AI translation setting",
    "fontScaleRange": "Font scale must be between 85% and 200%",
    "unknownGroup": "Unknown settings group: {groupId}"
  }
};

export const enHelpTopics: Record<string, EnHelpTopicSeed> = {
  "art-account-1": {
    "title": "How to Register a New Account and Authenticate on KuroTube",
    "summary": "KuroTube offers flexible onboarding for new viewers. You can register an official account using verified Google sign-in integration or browse content immediately via Guest Mode without registering up front.",
    "prerequisites": "An active internet connection and an active Google account if you want to sync data across devices.",
    "notes": "For Guest Mode users, all data is stored locally on your device. You can link an official Google account anytime in Account Settings without losing local watch history.",
    "steps": [
      {
        "title": "Open the User Navigation Menu",
        "description": "On the KuroTube home page, tap the User Profile icon in the top-right corner or swipe from the left edge to open the navigation drawer.",
        "keywords": [
          "User Profile",
          "Drawer Menu",
          "KuroTube"
        ]
      },
      {
        "title": "Choose Your Authentication Method",
        "description": "Tap Sign in with Google for automatic sync via Google Credential Manager, or tap Browse as Guest if you want to start watching videos immediately without credentials.",
        "keywords": [
          "Sign in with Google",
          "Credential Manager",
          "Guest Mode"
        ]
      },
      {
        "title": "Confirm Consent and Account Authorization",
        "description": "Follow the One-Tap Sign In authorization prompt. Once verification completes, your profile becomes active with access to history and playlists.",
        "keywords": [
          "One-Tap Sign In",
          "Account Authorization",
          "User Profile"
        ]
      }
    ]
  },
  "art-account-2": {
    "title": "Guide to Updating Display Name, User Handle, and Channel Avatar Photo",
    "summary": "Every creator and anime fan on KuroTube can customize their channel identity to build a distinct and recognizable presence in the community.",
    "prerequisites": "Signed-in user account with a 1:1 JPG, PNG, or WebP image for the avatar.",
    "notes": "Channel handle changes are limited to twice every 14 days to keep your channel links consistent.",
    "steps": [
      {
        "title": "Open Your Channel Page",
        "description": "Tap the Profile tab in the bottom navigation bar, then select Your Channel.",
        "keywords": [
          "Profile",
          "Your Channel",
          "Identity"
        ]
      },
      {
        "title": "Open the Identity Editing Form",
        "description": "Tap Edit Profile below your channel name card to open the profile editor.",
        "keywords": [
          "Edit Profile",
          "Form"
        ]
      },
      {
        "title": "Update Details and Upload a New Avatar",
        "description": "Enter a new Display Name and unique Channel Handle (@username format). Tap the camera icon on your profile picture to choose a new avatar from your device.",
        "keywords": [
          "Display Name",
          "Channel Handle",
          "Avatar"
        ]
      },
      {
        "title": "Save Your Changes",
        "description": "Review your bio text and selected photo, then tap Save Changes. Updates apply immediately across KuroTube.",
        "keywords": [
          "Save Changes",
          "KuroTube Network"
        ]
      }
    ]
  },
  "art-account-3": {
    "title": "Password Recovery Procedure and Handling Locked Accounts",
    "summary": "If you forget your password or your account is temporarily locked for safety, KuroTube provides encrypted email-based self-service recovery.",
    "prerequisites": "Access to the inbox of the email address registered on your KuroTube account.",
    "notes": "If the recovery email is not in your primary inbox, check your Spam or Promotions folder.",
    "steps": [
      {
        "title": "Open Account Recovery",
        "description": "On the sign-in dialog, tap the Forgot Password? link beneath the input field.",
        "keywords": [
          "Forgot Password?",
          "Account Recovery"
        ]
      },
      {
        "title": "Send a Reset Link Request",
        "description": "Enter your registered email address and tap Send Recovery Link.",
        "keywords": [
          "Registered Email",
          "Send Recovery Link"
        ]
      },
      {
        "title": "Verify Using the Security Link",
        "description": "Open your email app, locate the official message from KuroTeam Security, and click the verification link within its 15-minute validity window.",
        "keywords": [
          "KuroTeam Security",
          "Verification Link",
          "15-Minute Expiry"
        ]
      },
      {
        "title": "Create a Strong New Password",
        "description": "Choose a new password with at least 8 characters combining uppercase letters, numbers, and special symbols.",
        "keywords": [
          "Strong Password",
          "8 Characters",
          "Special Symbols"
        ]
      }
    ]
  },
  "art-account-4": {
    "title": "Managing Multiple Accounts and Switching Creator Channel Profiles",
    "summary": "Users managing multiple anime channels (such as music curation and gaming channels) can switch profiles seamlessly without repeatedly signing out and back in.",
    "notes": "Notification preferences are managed independently for each channel profile.",
    "steps": [
      {
        "title": "Open the Account Switcher",
        "description": "Open the navigation drawer, then tap the small arrow next to your primary profile name.",
        "keywords": [
          "Drawer",
          "Account Switcher",
          "Primary Profile"
        ]
      },
      {
        "title": "Select an Account or Add a New One",
        "description": "Tap another saved channel profile from the list, or tap Add Account to link an additional account.",
        "keywords": [
          "Add Account",
          "Channel List"
        ]
      },
      {
        "title": "Confirm Session Switch",
        "description": "KuroTube immediately loads the configuration, history, and permissions of the chosen channel.",
        "keywords": [
          "Session Switch",
          "Permissions"
        ]
      }
    ]
  },
  "art-account-5": {
    "title": "How to Verify a New Email Address After Registration",
    "summary": "Verifying your email lets you recover your account, receive security alerts, and unlock full upload and comment features on KuroTube.",
    "notes": "Verification links remain valid for 24 hours and can be resent from Account Settings.",
    "steps": [
      {
        "title": "Check Your Registered Email Inbox",
        "description": "Open the inbox of your registered email and look for the official KuroTube Email Confirmation message.",
        "keywords": [
          "Email Verification",
          "Inbox"
        ]
      },
      {
        "title": "Click Confirm or Enter the Code",
        "description": "Tap Verify Now inside the email or enter the 6-digit confirmation code in the app verification dialog.",
        "keywords": [
          "Confirmation Code",
          "Verify Now"
        ]
      }
    ]
  },
  "art-account-6": {
    "title": "Rules for Choosing a Unique @username Handle and Custom Channel Link",
    "summary": "Channel handles let viewers find your channel directly with an @ prefix and give you a clean custom short URL.",
    "notes": "Previously used handles are released after a 14-day cooldown period.",
    "steps": [
      {
        "title": "Open Handle Settings in Edit Profile",
        "description": "Go to Profile > Edit Profile and locate the Channel Handle field.",
        "keywords": [
          "Channel Handle",
          "Short URL"
        ]
      },
      {
        "title": "Use System-Allowed Characters",
        "description": "Use 3 to 30 characters with lowercase letters, numbers, dots, underscores, or hyphens without spaces.",
        "keywords": [
          "Allowed Characters",
          "Unique Username"
        ]
      }
    ]
  },
  "art-account-7": {
    "title": "Uploading and Customizing Your Creator Channel Header Banner",
    "summary": "A channel banner provides wide visual branding at the top of your channel page across phones and tablets.",
    "prerequisites": "Prepare an image at least 2048x1152 pixels with important text centered in the safe area.",
    "steps": [
      {
        "title": "Open Manage Channel",
        "description": "Go to Your Channel and tap Edit Profile or the pencil icon on the banner area.",
        "keywords": [
          "Channel Banner",
          "Edit Profile"
        ]
      },
      {
        "title": "Select and Crop the Banner Image",
        "description": "Pick an image from your gallery, adjust the crop so the core artwork fits mobile viewports, and tap Save.",
        "keywords": [
          "Crop Banner",
          "Safe Area"
        ]
      }
    ]
  },
  "art-account-8": {
    "title": "Adding Bio Descriptions, Release Schedules, and Social Media Links",
    "summary": "Filling out the About section helps new viewers understand your anime content focus and find your official community links.",
    "steps": [
      {
        "title": "Open the About Field in Edit Profile",
        "description": "Go to Profile > Edit Profile and scroll to Channel Description.",
        "keywords": [
          "Channel Bio",
          "About Channel"
        ]
      },
      {
        "title": "Add Official Links and Save",
        "description": "Write your channel summary and add up to 5 verified external links such as X, Discord, or your creator site.",
        "keywords": [
          "Social Links",
          "Release Schedule"
        ]
      }
    ]
  },
  "art-account-9": {
    "title": "Eligibility and Applying for the Channel Verified Badge",
    "summary": "The verified checkmark confirms the authenticity of official studios, VTubers, anisong musicians, or popular creators on KuroTube.",
    "prerequisites": "At least 10,000 active subscribers, a complete profile, and consistent original uploads.",
    "steps": [
      {
        "title": "Check Eligibility in Creator Studio",
        "description": "Open Profile > Creator Studio > Verification Status to check automatic eligibility criteria.",
        "keywords": [
          "Verified Badge",
          "Verification Status"
        ]
      },
      {
        "title": "Submit the Authenticity Review Form",
        "description": "Attach brand identity proof or official portfolio links, and wait 5–7 business days for KuroTeam review.",
        "keywords": [
          "Authenticity Review",
          "KuroTeam"
        ]
      }
    ]
  },
  "art-account-10": {
    "title": "Feature Differences Between Guest Mode and Registered Accounts",
    "summary": "Understand the differences between browsing as a Guest and signing in with an official account so you can choose what suits your needs.",
    "steps": [
      {
        "title": "Check Guest Mode Capabilities",
        "description": "In Guest Mode, you can freely watch 60FPS videos, search content, and keep local history on one device.",
        "keywords": [
          "Guest Mode",
          "Local History"
        ]
      },
      {
        "title": "Unlock Full Features by Signing In",
        "description": "Sign in to subscribe to channels, post Danmaku, use KuroCoin, and sync playlists to the cloud.",
        "keywords": [
          "Official Account",
          "Cloud Sync"
        ]
      }
    ]
  },
  "art-account-11": {
    "title": "Migrating Guest Mode History and Saved Lists to a New Account",
    "summary": "When you upgrade from Guest Mode to an official account, your recent local watch history and saved lists merge cleanly.",
    "steps": [
      {
        "title": "Sign In from an Active Guest Session",
        "description": "Open the Drawer or Profile while in a Guest session, then tap Sign In or Register.",
        "keywords": [
          "Data Migration",
          "Guest Session"
        ]
      },
      {
        "title": "Approve Merging Local Data",
        "description": "When prompted, select Merge Local History to transfer Watch Later and device history to your account.",
        "keywords": [
          "Merge History",
          "Watch Later"
        ]
      }
    ]
  },
  "art-account-12": {
    "title": "Switching App Interface Language Between Indonesian and English",
    "summary": "KuroTube supports instant live language switching across the interface without restarting the app.",
    "steps": [
      {
        "title": "Open Display Settings",
        "description": "Open Settings from the sidebar or profile menu, then select Display & App.",
        "keywords": [
          "Language Settings",
          "Display & App"
        ]
      },
      {
        "title": "Select Your Preferred Language",
        "description": "Choose English or Bahasa Indonesia in the language selector. All navigation labels and menus update immediately.",
        "keywords": [
          "Bahasa Indonesia",
          "English"
        ]
      }
    ]
  },
  "art-account-13": {
    "title": "How to Request Permanent Account Deletion and the 14-Day Grace Period",
    "summary": "Users can permanently delete their account and personal data with a 14-day grace period protecting against accidental deletion.",
    "notes": "During the 14-day grace period, you can cancel deletion anytime by signing back in.",
    "steps": [
      {
        "title": "Access Deletion Options in Settings",
        "description": "Go to Settings > Account & Security and scroll to the Danger Zone at the bottom.",
        "keywords": [
          "Delete Account",
          "Danger Zone"
        ]
      },
      {
        "title": "Confirm Deletion Schedule",
        "description": "Tap Request Account Deletion and complete verification. The account enters a 14-day hold before permanent removal.",
        "keywords": [
          "14-Day Grace Period",
          "Permanent Deletion"
        ]
      }
    ]
  },
  "art-account-14": {
    "title": "Canceling an Account Deletion Request Before the Deadline",
    "summary": "If you change your mind after scheduling account closure, you can restore your account in one tap.",
    "steps": [
      {
        "title": "Sign Back Into the Scheduled Account",
        "description": "Sign in using your email and password before the scheduled deletion date.",
        "keywords": [
          "Cancel Account Deletion",
          "Reactivation"
        ]
      },
      {
        "title": "Tap Cancel Deletion",
        "description": "Open Settings > Account & Security and tap Cancel Account Deletion to restore full services.",
        "keywords": [
          "Account Recovery",
          "Reactivation"
        ]
      }
    ]
  },
  "art-account-15": {
    "title": "Downloading a Copy of Your Personal Data and Activity Archive",
    "summary": "Data export lets you back up watch history, comments, and video metadata in JSON or CSV format.",
    "steps": [
      {
        "title": "Open Privacy & Data Settings",
        "description": "Navigate to Settings > Privacy & Data and choose Export My Data.",
        "keywords": [
          "Export Data",
          "Personal Archive"
        ]
      },
      {
        "title": "Choose Categories and Download File",
        "description": "Check the data categories to include and tap Create Archive. A download link is sent to your verified email.",
        "keywords": [
          "JSON",
          "CSV",
          "Download Archive"
        ]
      }
    ]
  },
  "art-account-16": {
    "title": "Linking and Changing the Primary Email Address on KuroTube",
    "summary": "Updating your primary email ensures security alerts and notifications keep arriving if your old inbox is retired.",
    "steps": [
      {
        "title": "Go to Account & Security Settings",
        "description": "Open Settings and select Registered Email at the top of the Account & Security tab.",
        "keywords": [
          "Change Email",
          "Primary Email"
        ]
      },
      {
        "title": "Verify Ownership of Old and New Emails",
        "description": "Confirm via the OTP sent to your old email, then click the activation link in your new inbox.",
        "keywords": [
          "Verify New Email",
          "OTP"
        ]
      }
    ]
  },
  "art-account-17": {
    "title": "Managing Profile Online Status and Community Availability",
    "summary": "You can control whether the green online indicator dot on your avatar is visible to creators and friends.",
    "steps": [
      {
        "title": "Open Profile Privacy Settings",
        "description": "Go to Profile > Settings > Privacy & Data.",
        "keywords": [
          "Online Status",
          "Profile Privacy"
        ]
      },
      {
        "title": "Toggle Presence Indicator On or Off",
        "description": "Switch Show Online Status on or off based on your privacy preference.",
        "keywords": [
          "Green Dot",
          "Privacy"
        ]
      }
    ]
  },
  "art-account-18": {
    "title": "Syncing Profile and Preferences Across Phone and Tablet",
    "summary": "Playlists, playback progress, and display preferences automatically sync when you sign in on another device.",
    "steps": [
      {
        "title": "Use the Same Google or Email Account",
        "description": "Verify both devices are signed into the identical KuroTube account ID.",
        "keywords": [
          "Sync",
          "Multi-Device"
        ]
      },
      {
        "title": "Pull Down to Refresh Data",
        "description": "Pull down to refresh on Profile or Home to immediately load your latest watch progress.",
        "keywords": [
          "Pull to Refresh",
          "Watch Progress"
        ]
      }
    ]
  },
  "art-account-19": {
    "title": "Changing Your Account Password Periodically in Security Settings",
    "summary": "Updating your password regularly helps protect creator accounts against credential leaks on third-party services.",
    "steps": [
      {
        "title": "Open the Change Password Form",
        "description": "Go to Settings > Account & Security and find the Change Password panel.",
        "keywords": [
          "Change Password",
          "Account Security"
        ]
      },
      {
        "title": "Enter Current and New Passwords",
        "description": "Enter your current password, type a new password of at least 8 characters and confirm it, then tap Save.",
        "keywords": [
          "Current Password",
          "New Password"
        ]
      }
    ]
  },
  "art-account-20": {
    "title": "Configuring Public Profile Cards on Your Channel Page",
    "summary": "Your public profile card displays subscriber count, total videos, and a short summary visible to visitors.",
    "steps": [
      {
        "title": "Preview Your Public Channel",
        "description": "Open Profile and tap View Channel to inspect how visitors see your channel.",
        "keywords": [
          "View Channel",
          "Profile Card"
        ]
      },
      {
        "title": "Adjust Layout and Visibility",
        "description": "Use privacy toggles to decide whether your subscriptions list and liked videos appear on public tabs.",
        "keywords": [
          "Public Tabs",
          "Visibility"
        ]
      }
    ]
  },
  "art-account-21": {
    "title": "Adding a Backup Phone Number for Emergency Recovery",
    "summary": "An active mobile phone number serves as a fast fallback if you lose access to your primary email inbox.",
    "steps": [
      {
        "title": "Open Account Security Settings",
        "description": "Navigate to Settings > Account & Security and choose Recovery Phone.",
        "keywords": [
          "Phone Number",
          "Emergency Recovery"
        ]
      },
      {
        "title": "Verify the 6-Digit SMS Code",
        "description": "Enter your phone number with country code (e.g. +62) and submit the 6-digit SMS code.",
        "keywords": [
          "SMS Code",
          "Country Code"
        ]
      }
    ]
  },
  "art-account-22": {
    "title": "Handling Temporary Account Suspension Notices",
    "summary": "Understand temporary suspension reasons and how to submit an official appeal if a restriction was triggered mistakenly.",
    "steps": [
      {
        "title": "Read the Notice Reason",
        "description": "Review the restriction details sent to your registered email or displayed in the sign-in banner.",
        "keywords": [
          "Account Suspended",
          "Policy Violation"
        ]
      },
      {
        "title": "Submit an Appeal via Support Form",
        "description": "Tap Submit Appeal and clearly explain the context so moderators can review your account status.",
        "keywords": [
          "Submit Appeal",
          "Moderators"
        ]
      }
    ]
  },
  "art-account-23": {
    "title": "Setting Time Zone Preferences and Premiere Date Formats",
    "summary": "Time zone settings ensure anime Premiere countdowns and new episode release schedules reflect your local time accurately.",
    "steps": [
      {
        "title": "Open Display & App Settings",
        "description": "Go to Settings > Display & App and locate Time Zone.",
        "keywords": [
          "Time Zone",
          "Local Time"
        ]
      },
      {
        "title": "Enable Automatic Device Detection",
        "description": "Choose Follow System Time Zone or manually select a zone such as Asia/Jakarta (GMT+7).",
        "keywords": [
          "GMT+7",
          "Premiere Schedule"
        ]
      }
    ]
  },
  "art-account-24": {
    "title": "Managing Business, VTuber Agency, and Music Label Brand Accounts",
    "summary": "Brand accounts allow multiple managers to operate an official channel without sharing the primary owner password.",
    "steps": [
      {
        "title": "Convert to a Brand Channel in Studio",
        "description": "Open Creator Studio > Channel Settings > Team Permissions.",
        "keywords": [
          "Brand Account",
          "VTuber Agency"
        ]
      },
      {
        "title": "Invite Trusted Managers or Editors",
        "description": "Enter team member emails and assign them roles as Manager, Editor, or Analytics Viewer.",
        "keywords": [
          "Team Roles",
          "Channel Editor"
        ]
      }
    ]
  },
  "art-account-25": {
    "title": "Troubleshooting Google One-Tap Sign-In Failures on Android",
    "summary": "If the Google sign-in prompt fails to appear or load your account, follow these Credential Manager troubleshooting steps.",
    "steps": [
      {
        "title": "Ensure Google Play Services Are Installed and Active",
        "description": "Check for Google Play Services updates on your Android device and verify at least one Google account is signed in.",
        "keywords": [
          "Google Play Services",
          "One-Tap"
        ]
      },
      {
        "title": "Use Alternative Email Sign-In",
        "description": "If issues persist on non-GMS devices, use Sign in with Email & Password on the login screen.",
        "keywords": [
          "Alternative Login",
          "Email Password"
        ]
      }
    ]
  },
  "art-account-26": {
    "title": "Signing Out Safely on Shared Devices",
    "summary": "Always sign out after using a borrowed phone or tablet so your watch history and KuroCoin balance remain protected.",
    "steps": [
      {
        "title": "Open the Account Menu in the Top-Right Corner",
        "description": "Tap your profile avatar in the header or open the Profile tab in the bottom navigation bar.",
        "keywords": [
          "Sign Out",
          "Shared Device"
        ]
      },
      {
        "title": "Select Sign Out and Clear Session Cache",
        "description": "Tap Sign Out. The app clears your active session token and safely returns to Guest Mode.",
        "keywords": [
          "Sign Out",
          "Session Token"
        ]
      }
    ]
  },
  "art-watching-1": {
    "title": "Guide to Watching 60FPS Ultra HD Anime and Resolution Settings",
    "summary": "KuroTube is built to play anime and action animation at native 60FPS high frame rates, delivering noticeably smoother fight choreography and visual effects than standard players.",
    "prerequisites": "Minimum internet connection speed of 10 Mbps for 1080p 60FPS and 25 Mbps for 4K UHD.",
    "notes": "If your internet speed fluctuates, KuroTube intelligently enables adaptive bitrate streaming to keep playback smooth.",
    "steps": [
      {
        "title": "Open Video Player Settings",
        "description": "While a video is playing, tap the screen to reveal the player controls, then tap the Gear (Settings) icon in the top-right corner.",
        "keywords": [
          "Player Controls",
          "Gear Icon",
          "Settings"
        ]
      },
      {
        "title": "Select Video Quality Menu",
        "description": "In the pop-up menu, select Video Quality. You will see a list of available resolutions labeled with 60FPS.",
        "keywords": [
          "Video Quality",
          "60FPS Resolution",
          "1080p60"
        ]
      },
      {
        "title": "Apply Preferred Resolution",
        "description": "Select 1080p 60FPS or 4K 60FPS. The player transitions seamlessly without interrupting audio playback.",
        "keywords": [
          "1080p 60FPS",
          "4K 60FPS",
          "Seamless Buffering"
        ]
      }
    ]
  },
  "art-watching-2": {
    "title": "How to Use Picture-in-Picture (PiP) and Mini Player",
    "summary": "Picture-in-Picture (PiP) lets you watch anime episodes in a floating mini window while using other apps or browsing KuroTube.",
    "prerequisites": "Picture-in-Picture (PiP) permission is enabled in your Android device system settings.",
    "notes": "To close the PiP window, simply drag it onto the dismiss X at the bottom of your screen.",
    "steps": [
      {
        "title": "Play Video in Standard or Fullscreen View",
        "description": "Start playing your chosen anime video, then tap the screen to display the player control bar.",
        "keywords": [
          "Control Bar",
          "Anime Video"
        ]
      },
      {
        "title": "Tap the Picture-in-Picture Icon",
        "description": "Tap the PiP (dual-screen) button in the bottom player controls, or press your Android Home button/gesture while playback is active.",
        "keywords": [
          "PiP Icon",
          "Dual Screen",
          "Home Button"
        ]
      },
      {
        "title": "Move and Resize the Mini Window",
        "description": "Drag the floating window to any corner of your screen or resize it using a two-finger pinch-to-zoom gesture.",
        "keywords": [
          "Floating Window",
          "Pinch-to-zoom"
        ]
      }
    ]
  },
  "art-watching-3": {
    "title": "Theater Mode and Screen Auto-Rotation Settings",
    "summary": "Theater Mode provides a cinematic viewing frame by widening the player across the viewport without hiding comments or descriptions.",
    "notes": "You can lock screen orientation to prevent accidental rotation using the Rotation Lock toggle in the quick player menu.",
    "steps": [
      {
        "title": "Open Video Display Controls",
        "description": "Tap the playing video screen and locate the Theater Mode icon on the right side of the control bar.",
        "keywords": [
          "Theater Mode",
          "Video Controls"
        ]
      },
      {
        "title": "Switch to Cinematic Fullscreen Orientation",
        "description": "Tap the Fullscreen button or rotate your phone into landscape orientation if system Auto-Rotate is enabled.",
        "keywords": [
          "Fullscreen",
          "Auto-Rotate",
          "Landscape"
        ]
      }
    ]
  },
  "art-watching-4": {
    "title": "Configuring Subtitles, Timing Sync, and Text Styling",
    "summary": "KuroTube supports official and community multi-language subtitles with crisp, customizable typography tailored for smartphone screens.",
    "notes": "If subtitles lag behind character dialogue by a few milliseconds, use the Subtitle Sync slider in the advanced menu.",
    "steps": [
      {
        "title": "Turn On Closed Captions",
        "description": "Tap the CC icon on the player bar to enable subtitles immediately.",
        "keywords": [
          "CC Icon",
          "Closed Captions",
          "Subtitles"
        ]
      },
      {
        "title": "Choose Available Language",
        "description": "Select your preferred language, such as Bahasa Indonesia or English, from the subtitle language list.",
        "keywords": [
          "Indonesian",
          "English",
          "Official Subtitles"
        ]
      },
      {
        "title": "Adjust Text Size and Background Contrast",
        "description": "Go to Player Settings > Subtitle Style to adjust font size (Small, Medium, Large) and drop-shadow contrast.",
        "keywords": [
          "Subtitle Style",
          "Font Size",
          "Drop Shadow"
        ]
      }
    ]
  },
  "art-watching-5": {
    "title": "Selecting Dual Audio Tracks (Original Seiyuu vs. Indonesian Dub)",
    "summary": "Selected anime titles on KuroTube include multi-track audio, allowing you to switch between original Japanese voice acting and official Indonesian dubbing.",
    "notes": "Dual audio availability depends on the licensing terms of each anime distributor on the platform.",
    "steps": [
      {
        "title": "Open Audio Track Menu",
        "description": "Tap the Gear icon on the player controls and choose Audio Track.",
        "keywords": [
          "Gear Icon",
          "Audio Track"
        ]
      },
      {
        "title": "Select Character Voice Language",
        "description": "Choose Japanese (Original) or Indonesian (Dub). Audio switches instantly without restarting playback from the beginning.",
        "keywords": [
          "Japanese Audio",
          "Dubbing",
          "Original Seiyuu"
        ]
      }
    ]
  },
  "art-watching-6": {
    "title": "Saving Mobile Data and Optimizing Network Usage",
    "summary": "To reduce mobile data usage while traveling or on metered networks, KuroTube offers a smart Data Saver mode.",
    "notes": "Once your device reconnects to Wi-Fi, video quality automatically returns to your highest preference.",
    "steps": [
      {
        "title": "Open App Settings",
        "description": "Open Settings from the navigation sidebar or your profile icon.",
        "keywords": [
          "Settings",
          "Data Saver"
        ]
      },
      {
        "title": "Enable Data Saver Mode",
        "description": "Turn on the Data Saver toggle. This automatically caps streaming resolution at 480p whenever a cellular network is detected.",
        "keywords": [
          "Data Saver",
          "480p Cap",
          "Cellular Network"
        ]
      }
    ]
  },
  "art-watching-7": {
    "title": "How to Download Videos and Watch Offline",
    "summary": "You can save anime videos into local app storage to watch anytime on flights or in areas without mobile reception.",
    "prerequisites": "At least 500 MB of free internal storage space on your device.",
    "notes": "Downloaded videos are system-encrypted and stored securely inside KuroTube's internal app directory.",
    "steps": [
      {
        "title": "Select a Video to Download",
        "description": "Open the watch page of the anime video you want to save locally.",
        "keywords": [
          "Local Storage",
          "Download Video"
        ]
      },
      {
        "title": "Tap the Download Button",
        "description": "In the action bar beneath the video title, tap Download (Offline). Choose your preferred download quality (Standard 480p or HD 720p).",
        "keywords": [
          "Download",
          "Offline Save",
          "Download Quality"
        ]
      },
      {
        "title": "Access Saved Videos in Offline Library",
        "description": "Once saved, videos can be played anytime from Offline Downloads in the Profile tab with zero mobile data required.",
        "keywords": [
          "Offline Downloads",
          "Zero Data"
        ]
      }
    ]
  },
  "art-watching-8": {
    "title": "Changing Video Playback Speed from 0.25x to 2.0x",
    "summary": "Adjust playback speed to break down sakuga animation frames in slow motion or speed through episode recaps.",
    "steps": [
      {
        "title": "Open Playback Speed Menu",
        "description": "Tap the Gear icon in the player and select Playback Speed.",
        "keywords": [
          "Playback Speed",
          "Slow Motion"
        ]
      },
      {
        "title": "Select Desired Speed Multiplier",
        "description": "Pick 0.25x, 0.5x, 1.0x (Normal), 1.25x, 1.5x, or 2.0x. Audio pitch is automatically preserved so voices stay natural.",
        "keywords": [
          "2.0x",
          "Pitch Correction"
        ]
      }
    ]
  },
  "art-watching-9": {
    "title": "Using Double-Tap Gestures to Fast-Forward and Rewind",
    "summary": "Skip scenes or replay key dialogue lines instantly without manually dragging the progress bar.",
    "steps": [
      {
        "title": "Double-Tap the Right or Left Side",
        "description": "Double-tap the right side of the player to skip forward 10 seconds, or the left side to rewind 10 seconds.",
        "keywords": [
          "Double Tap",
          "Seek 10s"
        ]
      },
      {
        "title": "Customize Seek Step Duration",
        "description": "You can customize the jump interval (5, 10, 15, or 30 seconds) inside Player Settings.",
        "keywords": [
          "Seek Interval",
          "Player Gestures"
        ]
      }
    ]
  },
  "art-watching-10": {
    "title": "Adjusting Screen Brightness and Volume with Swipe Gestures",
    "summary": "In fullscreen mode, vertical swipes on either side adjust brightness and audio volume without opening system panels.",
    "steps": [
      {
        "title": "Swipe Left Side for Brightness",
        "description": "In fullscreen mode, swipe up or down on the left half of the screen to adjust display brightness.",
        "keywords": [
          "Screen Brightness",
          "Swipe Gesture"
        ]
      },
      {
        "title": "Swipe Right Side for Media Volume",
        "description": "Swipe up or down on the right half of the screen to raise or lower Android media volume smoothly.",
        "keywords": [
          "Media Volume",
          "Audio Sync"
        ]
      }
    ]
  },
  "art-watching-11": {
    "title": "Enabling Skip Intro and Skip Outro Buttons",
    "summary": "During multi-episode marathons, the automatic Skip Intro button jumps you straight into the main story.",
    "steps": [
      {
        "title": "Enable Intro Markers in Player Settings",
        "description": "Go to Settings > Playback and enable Show Skip Intro & Outro Buttons.",
        "keywords": [
          "Skip Intro",
          "Outro",
          "Binge Watch"
        ]
      },
      {
        "title": "Tap Skip When the Opening Theme Starts",
        "description": "A floating Skip Intro button appears for 8 seconds at the beginning of the opening sequence.",
        "keywords": [
          "Skip Button",
          "Opening Sequence"
        ]
      }
    ]
  },
  "art-watching-12": {
    "title": "Navigating Video Chapters and Segment Timestamps",
    "summary": "Long-form videos such as anime reviews or OST compilations feature chapter markers so you can jump straight to specific segments.",
    "steps": [
      {
        "title": "View Segments on the Progress Bar",
        "description": "Notice the divider ticks along the progress bar beneath the player marking boundaries between chapters.",
        "keywords": [
          "Video Chapters",
          "Progress Segments"
        ]
      },
      {
        "title": "Open Full Chapter List",
        "description": "Tap the chapter label next to the timer to view the complete chapter list with preview thumbnails.",
        "keywords": [
          "Chapter List",
          "Timestamps"
        ]
      }
    ]
  },
  "art-watching-13": {
    "title": "Enabling Auto Loop Mode for Music Videos",
    "summary": "Listen to your favorite anime opening, OST, or remix on continuous repeat by enabling Loop mode.",
    "steps": [
      {
        "title": "Open Player Additional Options",
        "description": "Tap the Gear icon while playing a music video or any clip.",
        "keywords": [
          "Loop Video",
          "Repeat Playback"
        ]
      },
      {
        "title": "Turn On the Loop Toggle",
        "description": "Turn on Loop. The video will seamlessly restart from 0:00 as soon as it finishes.",
        "keywords": [
          "Anime Music",
          "Repeat"
        ]
      }
    ]
  },
  "art-watching-14": {
    "title": "Configuring Next-Episode Autoplay",
    "summary": "Autoplay automatically queues and plays the next episode or related video after a 5-second countdown at the end.",
    "steps": [
      {
        "title": "Locate the Autoplay Toggle Above the Player",
        "description": "In the top player overlay or above the Up Next list, locate the Autoplay toggle switch.",
        "keywords": [
          "Autoplay",
          "Next Episode"
        ]
      },
      {
        "title": "Toggle On or Off as Desired",
        "description": "Toggle it on for continuous playback, or turn it off if you want playback to stop after a single video.",
        "keywords": [
          "Autoplay Switch",
          "Auto Stop"
        ]
      }
    ]
  },
  "art-watching-15": {
    "title": "Using Screen Lock to Prevent Accidental Touches",
    "summary": "Touch lock disables all player buttons and gestures while you hold your phone comfortably.",
    "steps": [
      {
        "title": "Tap the Lock Icon in Fullscreen",
        "description": "Enter fullscreen mode and tap the Padlock (Screen Lock) icon on the bottom control bar.",
        "keywords": [
          "Screen Lock",
          "Touch Lock"
        ]
      },
      {
        "title": "Unlock with Tap and Hold",
        "description": "To restore player controls, tap the screen once and press and hold the Unlock button for 1 second.",
        "keywords": [
          "Unlock",
          "Accidental Touch Guard"
        ]
      }
    ]
  },
  "art-watching-16": {
    "title": "Playing Video Audio in the Background with Screen Off",
    "summary": "Keep listening to otaku podcasts, anisong tracks, and anime discussions in the background even when switching apps or locking your screen.",
    "steps": [
      {
        "title": "Enable Background Play",
        "description": "Go to Settings > Playback and enable Play Audio in Background.",
        "keywords": [
          "Background Play",
          "Screen Off"
        ]
      },
      {
        "title": "Control via Android Media Notification",
        "description": "When the app is minimized, pause or skip tracks directly from the Android media notification shade.",
        "keywords": [
          "Media Notification",
          "Anisong Audio"
        ]
      }
    ]
  },
  "art-watching-17": {
    "title": "Managing the Up Next Queue Without Interrupting Playback",
    "summary": "Build a sequential queue of videos for your viewing session while the current video keeps playing smoothly.",
    "steps": [
      {
        "title": "Tap the Three-Dot Menu on a Recommended Video",
        "description": "While browsing suggested videos below the player, tap the three-dot menu on any video card.",
        "keywords": [
          "Play Queue",
          "Up Next"
        ]
      },
      {
        "title": "Select Add to Queue",
        "description": "Pick Add to Queue to append to the end, or Play Next to place it immediately next in line.",
        "keywords": [
          "Play Next",
          "Manage Queue"
        ]
      }
    ]
  },
  "art-watching-18": {
    "title": "Expanding Video to Fill the Entire Phone Screen (Zoom-to-Fill)",
    "summary": "Eliminate black pillarbox bars on tall smartphone displays (20:9 or 21:9) with an outward pinch gesture.",
    "steps": [
      {
        "title": "Enter Full Landscape Mode",
        "description": "Enter fullscreen mode first so the full display canvas is active.",
        "keywords": [
          "Zoom to Fill",
          "20:9 Aspect Ratio"
        ]
      },
      {
        "title": "Perform a Two-Finger Pinch Out",
        "description": "Spread two fingers across the video to expand to the bezel edges, and pinch inward to revert to native 16:9.",
        "keywords": [
          "Pinch Zoom",
          "Original Ratio"
        ]
      }
    ]
  },
  "art-watching-19": {
    "title": "Watching HDR Videos and High Dynamic Range Settings",
    "summary": "On modern OLED screens, HDR-tagged videos deliver richer colors and luminous contrast during anime battle effects.",
    "prerequisites": "Device features an HDR10-capable or OLED display panel.",
    "steps": [
      {
        "title": "Check the HDR Badge in Quality Menu",
        "description": "Tap Gear Icon > Video Quality and pick a resolution displaying the HDR badge (e.g., 1080p60 HDR).",
        "keywords": [
          "HDR10",
          "OLED Display"
        ]
      },
      {
        "title": "Allow Automatic Peak Brightness",
        "description": "The player automatically boosts temporary peak brightness so dark-scene details remain clear.",
        "keywords": [
          "Peak Brightness",
          "Contrast"
        ]
      }
    ]
  },
  "art-watching-20": {
    "title": "Casting KuroTube Videos to TV via Chromecast & Cast",
    "summary": "Enjoy anime on your Smart TV with family using wireless casting over the same Wi-Fi network.",
    "prerequisites": "Both your phone and Smart TV are connected to the same Wi-Fi network.",
    "steps": [
      {
        "title": "Tap the Cast Icon in the Player Corner",
        "description": "Tap the video player and press the screen-with-Wi-Fi (Cast) icon at the top.",
        "keywords": [
          "Chromecast",
          "Smart TV"
        ]
      },
      {
        "title": "Choose Target Device",
        "description": "Select your Smart TV or Chromecast from the list. Your phone then acts as a playback remote.",
        "keywords": [
          "Remote Control",
          "Wireless Cast"
        ]
      }
    ]
  },
  "art-watching-21": {
    "title": "Displaying Technical Player Diagnostics (Stats for Nerds)",
    "summary": "Monitor real-time telemetry such as active resolution, dropped frames, video codec, and network buffer health.",
    "steps": [
      {
        "title": "Enable Diagnostics in Settings",
        "description": "Go to Settings > Playback > Stats for Nerds and turn the toggle on.",
        "keywords": [
          "Stats for Nerds",
          "Dropped Frames"
        ]
      },
      {
        "title": "Open Stats Overlay During Playback",
        "description": "Tap the three-dot menu on the player and select Show Stats for Nerds to monitor bitrate and network health.",
        "keywords": [
          "AV1 Codec",
          "Network Bitrate"
        ]
      }
    ]
  },
  "art-watching-22": {
    "title": "Enabling Cinematic Ambient Mode Around the Player",
    "summary": "Ambient Mode casts a subtle glow beneath the video frame that dynamically matches the anime scene's color palette.",
    "steps": [
      {
        "title": "Open Player Display Settings",
        "description": "While watching in standard portrait view, tap the Gear icon on the player controls.",
        "keywords": [
          "Ambient Mode",
          "Color Palette"
        ]
      },
      {
        "title": "Turn On Ambient Mode",
        "description": "Enable Ambient Mode to soften the transition between the video frame and the dark OLED background.",
        "keywords": [
          "Dark Background",
          "Cinematic Glow"
        ]
      }
    ]
  },
  "art-watching-23": {
    "title": "Using Thumbnail Previews When Scrubbing the Timeline",
    "summary": "See live frame thumbnails right above your finger while dragging the timeline to locate the exact scene you want.",
    "steps": [
      {
        "title": "Touch and Hold the Scrubber Thumb",
        "description": "Place your finger on the playback scrubber dot and slide gently left or right.",
        "keywords": [
          "Timeline Scrubbing",
          "Scene Preview"
        ]
      },
      {
        "title": "Slide Upward for Fine Precision Seeking",
        "description": "Drag your finger slightly upward while scrubbing to zoom into single-second seeking precision.",
        "keywords": [
          "Fine Precision",
          "Storyboard"
        ]
      }
    ]
  },
  "art-watching-24": {
    "title": "Playing High-Resolution Audio for Concerts & Music Videos",
    "summary": "Videos tagged Music / MV deliver high-bitrate audio streams to preserve instrument clarity and vocal nuance.",
    "steps": [
      {
        "title": "Select HD Video Quality or Higher",
        "description": "Make sure Data Saver mode or low 240p resolution is not active.",
        "keywords": [
          "Hi-Res Audio",
          "Anime MV"
        ]
      },
      {
        "title": "Enable High-Quality Audio Priority in Settings",
        "description": "Under Settings > Playback, enable High-Quality Audio Priority for full-bitrate Opus/AAC streaming.",
        "keywords": [
          "Opus Codec",
          "AAC Bitrate"
        ]
      }
    ]
  },
  "art-watching-25": {
    "title": "Enabling Stable Volume to Prevent Sudden Loudness Jumps",
    "summary": "Balances volume levels between quiet dialogue scenes and explosive action sequences for comfortable earphone listening.",
    "steps": [
      {
        "title": "Open Video Player Settings",
        "description": "Tap the Gear icon on the playing video and locate Additional Settings.",
        "keywords": [
          "Stable Volume",
          "Audio Normalization"
        ]
      },
      {
        "title": "Turn On Stable Volume",
        "description": "Turn on Stable Volume so dynamic range differences are leveled automatically in real time.",
        "keywords": [
          "Dynamic Range",
          "Earphones"
        ]
      }
    ]
  },
  "art-watching-26": {
    "title": "Setting a Sleep Timer for Late-Night Viewing",
    "summary": "Schedule automatic playback pause so videos don't keep running overnight if you fall asleep.",
    "steps": [
      {
        "title": "Open Sleep Timer Menu",
        "description": "Tap the Gear icon in the player and choose Sleep Timer.",
        "keywords": [
          "Sleep Timer",
          "Auto Pause"
        ]
      },
      {
        "title": "Choose Countdown Duration",
        "description": "Select 15 minutes, 30 minutes, 60 minutes, or End of Video. Playback pauses automatically when the timer expires.",
        "keywords": [
          "Countdown",
          "End of Video"
        ]
      }
    ]
  },
  "art-watching-27": {
    "title": "Configuring Automatic Home Feed Video Previews (Inline Preview)",
    "summary": "As you scroll through the Home feed, cards can silently play a moving preview with captions so you can sample content before opening.",
    "steps": [
      {
        "title": "Open Home Feed Playback Settings",
        "description": "Go to Settings > Appearance & App > Playback in Feeds.",
        "keywords": [
          "Inline Preview",
          "Home Feed"
        ]
      },
      {
        "title": "Select Preview Activation Mode",
        "description": "Choose Always On, Wi-Fi Only to save mobile data, or Off.",
        "keywords": [
          "Wi-Fi Only",
          "Save Data"
        ]
      }
    ]
  },
  "art-watching-28": {
    "title": "Joining Scheduled Premieres in Real Time",
    "summary": "Premieres let fans watch a brand-new episode or music video together at the exact same second alongside the creator.",
    "steps": [
      {
        "title": "Tap Notify Me on the Premiere Card",
        "description": "On a countdown Premiere card, tap Notify Me to receive an alert 5 minutes before broadcast begins.",
        "keywords": [
          "Premiere",
          "Notify Me"
        ]
      },
      {
        "title": "Join the Waiting Room and Live Chat",
        "description": "Open the watch page before the countdown ends to chat live with other fans and the creator.",
        "keywords": [
          "Waiting Room",
          "Live Chat"
        ]
      }
    ]
  },
  "art-watching-29": {
    "title": "Enabling AI Auto-Translated Subtitles When Your Language Is Missing",
    "summary": "Use smart AI subtitle translation to convert Japanese or English captions into your preferred language on the fly.",
    "steps": [
      {
        "title": "Turn On Subtitles First",
        "description": "Tap the CC icon and open Player Settings > Subtitles.",
        "keywords": [
          "Auto-Translate",
          "AI Captions"
        ]
      },
      {
        "title": "Select Auto-Translate to Your Language",
        "description": "Tap Auto-Translate and choose your desired target language from the list.",
        "keywords": [
          "Target Language",
          "AI Translation"
        ]
      }
    ]
  },
  "art-watching-30": {
    "title": "Setting Separate Default Video Quality for Wi-Fi and Mobile Data",
    "summary": "Configure automatic quality profiles so the player defaults to 1080p60 on Wi-Fi and data-saving resolution on cellular networks.",
    "steps": [
      {
        "title": "Open Video Quality Preferences",
        "description": "Navigate to Settings > Playback > Quality Preferences.",
        "keywords": [
          "Quality Preferences",
          "Wi-Fi vs Cellular"
        ]
      },
      {
        "title": "Assign Profiles for Each Network Type",
        "description": "Pick Higher Picture Quality for Wi-Fi and Data Saver for Mobile Networks.",
        "keywords": [
          "Network Profile",
          "Automatic"
        ]
      }
    ]
  },
  "art-shorts-1": {
    "title": "How to Browse the 60FPS Vertical Feed in KuroShorts",
    "summary": "KuroShorts delivers snappy 60FPS vertical clips you can swipe through smoothly up or down.",
    "steps": [
      {
        "title": "Open the Shorts Tab in Navigation",
        "description": "Tap the KuroShorts icon on the bottom navigation bar on phones or the left sidebar on tablets.",
        "keywords": [
          "Shorts Tab",
          "Vertical Navigation"
        ]
      },
      {
        "title": "Swipe Vertically Between Clips",
        "description": "Swipe up to advance to the next clip or swipe down to return to the previous one.",
        "keywords": [
          "Vertical Swipe",
          "60FPS Clips"
        ]
      }
    ]
  },
  "art-shorts-2": {
    "title": "Reusing Trending Audio and Music From Another KuroShort",
    "summary": "Sample viral anisong tracks or sound clips from existing Shorts directly into your own vertical creation.",
    "steps": [
      {
        "title": "Tap the Spinning Audio Disc at Bottom Right",
        "description": "While watching a Short, tap the rotating music disc icon in the bottom-right corner.",
        "keywords": [
          "Audio Disc",
          "Trending Sound"
        ]
      },
      {
        "title": "Select Use This Sound",
        "description": "On the sound details page, tap Use This Sound to open the Shorts camera preloaded with the track.",
        "keywords": [
          "Use This Sound",
          "Shorts Camera"
        ]
      }
    ]
  },
  "art-shorts-3": {
    "title": "Adding Timed Text Overlays in the KuroShorts Editor",
    "summary": "Add dialogue captions or punchline overlays that appear and disappear at exact moments in your Short.",
    "steps": [
      {
        "title": "Open the Shorts Editing Screen",
        "description": "After selecting or recording your vertical clip, tap the Text (Aa) tool.",
        "keywords": [
          "Timed Text",
          "Shorts Editor"
        ]
      },
      {
        "title": "Adjust Text Display Duration",
        "description": "Type your text, tap the text bubble, and choose Timing to drag start and end points along the timeline.",
        "keywords": [
          "Timeline",
          "Text Timing"
        ]
      }
    ]
  },
  "art-shorts-4": {
    "title": "Linking a Long-Form Related Video Inside a KuroShort",
    "summary": "Send Shorts viewers straight to your full episode or long-form Anime MV using a clickable Related Video link.",
    "steps": [
      {
        "title": "Open Shorts Upload Details",
        "description": "On the upload details screen before publishing your Short, tap Related Video.",
        "keywords": [
          "Related Video",
          "Shorts Link"
        ]
      },
      {
        "title": "Select a Full Video From Your Channel",
        "description": "Pick a relevant full-length video. A clickable link chip appears right above the Short title.",
        "keywords": [
          "Shorts Link",
          "Video Promotion"
        ]
      }
    ]
  },
  "art-shorts-5": {
    "title": "Applying Color Filters and Anime Effects in the Shorts Recorder",
    "summary": "Enhance your footage with color grading presets like cyberpunk neon, sakura pastel, or cinematic anime contrast.",
    "steps": [
      {
        "title": "Open the Filter Panel in Shorts Camera",
        "description": "Tap the Filters icon on the right toolbar of the Shorts camera interface.",
        "keywords": [
          "Anime Filters",
          "Neon Cyberpunk"
        ]
      },
      {
        "title": "Preview and Select Your Preset",
        "description": "Swipe through presets live and tap your favorite look before recording.",
        "keywords": [
          "Sakura Pastel",
          "Color Grading"
        ]
      }
    ]
  },
  "art-shorts-6": {
    "title": "Using Green Screen With Custom Anime Backgrounds",
    "summary": "Replace your physical background with photos or clips from your gallery while filming anime reactions.",
    "steps": [
      {
        "title": "Choose Green Screen in the Shorts Camera",
        "description": "Tap the Green Screen icon on the side toolbar of the Shorts camera.",
        "keywords": [
          "Green Screen",
          "Background"
        ]
      },
      {
        "title": "Pick Background Media and Adjust Position",
        "description": "Select a backdrop from your device, then pinch and drag to resize or reposition yourself.",
        "keywords": [
          "Anime Reaction",
          "Backdrop"
        ]
      }
    ]
  },
  "art-shorts-7": {
    "title": "Balancing Original Audio and Background Music Volume in Shorts",
    "summary": "Ensure your commentary voice stays crisp and intelligible over energetic anisong background tracks.",
    "steps": [
      {
        "title": "Open Volume Mixer in the Shorts Editor",
        "description": "While editing your clip, tap the Audio Mixer slider icon.",
        "keywords": [
          "Audio Mixer",
          "Narration Volume"
        ]
      },
      {
        "title": "Balance Original Sound and Music Track Sliders",
        "description": "Set Original Sound to 85–100% and lower Music Track Volume to around 20–35%.",
        "keywords": [
          "Music Track",
          "Original Sound"
        ]
      }
    ]
  },
  "art-shorts-8": {
    "title": "Remixing Long KuroTube Videos Into Shorts Clips",
    "summary": "Turn iconic long-form moments into KuroShorts clips with automatic attribution back to the original creator.",
    "steps": [
      {
        "title": "Tap Remix Below the Source Video",
        "description": "When watching a remix-enabled video, tap Remix and select Cut into a Short.",
        "keywords": [
          "Remix Shorts",
          "Auto Attribution"
        ]
      },
      {
        "title": "Select Up to a 60-Second Segment",
        "description": "Drag the selector box to capture up to 60 seconds, then proceed to the editor.",
        "keywords": [
          "Trim Clip",
          "60 Seconds"
        ]
      }
    ]
  },
  "art-shorts-9": {
    "title": "Selecting a Custom Cover Frame for Your KuroShort",
    "summary": "Pick the sharpest frame from your vertical video to represent it on your channel grid and search.",
    "steps": [
      {
        "title": "Tap the Pencil Icon on Cover Preview",
        "description": "On the Shorts upload details screen, tap the pencil icon over the cover thumbnail preview.",
        "keywords": [
          "Cover Frame",
          "Shorts Thumbnail"
        ]
      },
      {
        "title": "Scrub to Your Ideal Frame and Confirm",
        "description": "Slide the scrubber to the clearest frame and tap Done.",
        "keywords": [
          "Frame Picker",
          "Channel Profile"
        ]
      }
    ]
  },
  "art-shorts-10": {
    "title": "Pausing, Scrubbing, and Viewing Comments in the Shorts Player",
    "summary": "Learn quick controls in the vertical Shorts player, including reading replies and scrubbing to moments.",
    "steps": [
      {
        "title": "Tap Once to Pause and Resume",
        "description": "Tap the center of the screen to pause playback and reveal the bottom timeline scrubber.",
        "keywords": [
          "Pause Shorts",
          "Seek Bar"
        ]
      },
      {
        "title": "Tap Comments on the Right Action Column",
        "description": "Tap the comment bubble on the right side to open the comment sheet while playback continues.",
        "keywords": [
          "Shorts Comments",
          "Comment Sheet"
        ]
      }
    ]
  },
  "art-shorts-11": {
    "title": "Saving Favorite Sounds for Upcoming Shorts Projects",
    "summary": "Bookmark popular music or dialogue clips to your personal collection so they are ready whenever you film.",
    "steps": [
      {
        "title": "Open the Shorts Audio Detail Page",
        "description": "Tap the song title or sound name at the bottom of the Shorts player.",
        "keywords": [
          "Save Sound",
          "Music Collection"
        ]
      },
      {
        "title": "Tap Add to Favorites",
        "description": "Tap the Bookmark icon to store the track under the Saved tab in your sound picker.",
        "keywords": [
          "Bookmark Audio",
          "Saved Tab"
        ]
      }
    ]
  },
  "art-shorts-12": {
    "title": "Using Hands-Free Countdown Recording Timers",
    "summary": "The 3s or 10s countdown timer lets cosplayers and dance cover creators get into position hands-free.",
    "steps": [
      {
        "title": "Tap the Stopwatch Icon in the Shorts Camera",
        "description": "On the right camera toolbar, tap Timer before starting your take.",
        "keywords": [
          "Camera Timer",
          "Cosplay Cover"
        ]
      },
      {
        "title": "Choose Countdown Delay and Stop Point",
        "description": "Pick a 3s or 10s delay and drag the marker to set where recording automatically stops.",
        "keywords": [
          "Countdown",
          "Auto Stop"
        ]
      }
    ]
  },
  "art-shorts-13": {
    "title": "Recording Multi-Segment Shorts and Undoing the Last Clip",
    "summary": "Film multiple takes into one Short and undo your last take without losing earlier clips.",
    "steps": [
      {
        "title": "Tap or Hold Record for Each Segment",
        "description": "Record the first segment, pause, change camera angle, and record your next segment.",
        "keywords": [
          "Multi-Segment",
          "Clip Transition"
        ]
      },
      {
        "title": "Use Undo If a Take Goes Wrong",
        "description": "Tap the curved Undo arrow next to the record button to discard only the most recent segment.",
        "keywords": [
          "Undo Clip",
          "Previous Clip"
        ]
      }
    ]
  },
  "art-shorts-14": {
    "title": "Using the Align Tool for Seamless Cosplay Transitions",
    "summary": "The Align overlay displays a faint ghost of your previous clip’s last frame so outfit swaps line up seamlessly.",
    "steps": [
      {
        "title": "Record Your Opening Take First",
        "description": "Film your initial take in position, then pause recording.",
        "keywords": [
          "Align Tool",
          "Cosplay Transition"
        ]
      },
      {
        "title": "Toggle On the Align Ghost Overlay",
        "description": "Tap the Align icon on the camera toolbar to match your pose to the previous frame.",
        "keywords": [
          "Ghost Overlay",
          "Pose"
        ]
      }
    ]
  },
  "art-shorts-15": {
    "title": "Adding a Voiceover After Editing Your Shorts Clips",
    "summary": "Record commentary or narration over sakuga cuts once your visual timeline is assembled.",
    "steps": [
      {
        "title": "Open the Post-Capture Edit Screen",
        "description": "Confirm capture on the camera screen and tap the Microphone (Voiceover) icon at the bottom.",
        "keywords": [
          "Voiceover",
          "Narration"
        ]
      },
      {
        "title": "Record Voiceover Along the Timeline",
        "description": "Move the playhead where you want to speak and hold the microphone button to record.",
        "keywords": [
          "Timeline",
          "Voice Recording"
        ]
      }
    ]
  },
  "art-shorts-16": {
    "title": "Reading Performance & Retention Analytics for KuroShorts",
    "summary": "Track Viewed vs. Swiped Away metrics in Studio to measure how effectively your first 3 seconds hook viewers.",
    "steps": [
      {
        "title": "Open the Shorts Content Tab in Creator Studio",
        "description": "Go to Creator Studio > Content > Shorts and select a clip.",
        "keywords": [
          "Shorts Analytics",
          "Viewed vs Swiped"
        ]
      },
      {
        "title": "Evaluate Retention and Loop Rate",
        "description": "Check the percentage of viewers finishing the Short and average loop replays.",
        "keywords": [
          "Audience Retention",
          "Loop Rate"
        ]
      }
    ]
  },
  "art-shorts-17": {
    "title": "Giving Feedback When Shorts Recommendations Do Not Fit Your Interests",
    "summary": "Help the KuroShorts feed filter out off-topic clips so recommendations focus on your favorite anime genres.",
    "steps": [
      {
        "title": "Open Three Dots on the Short",
        "description": "Tap the three-dot menu icon while viewing the Short.",
        "keywords": [
          "Not Interested",
          "Shorts Personalization"
        ]
      },
      {
        "title": "Select Not Interested or Do Not Recommend Channel",
        "description": "The player skips the clip and immediately tunes your Shorts taste profile.",
        "keywords": [
          "Do Not Recommend",
          "Feed Algorithm"
        ]
      }
    ]
  },
  "art-shorts-18": {
    "title": "Turning On Auto Captions for KuroShorts Playback",
    "summary": "Follow spoken Shorts with automatic captions even while watching muted in public.",
    "steps": [
      {
        "title": "Tap Three Dots on the Shorts Screen",
        "description": "Inside the Shorts player, tap three dots and select Captions.",
        "keywords": [
          "Shorts Captions",
          "Muted Mode"
        ]
      },
      {
        "title": "Select an Available Caption Language",
        "description": "Select English or Bahasa Indonesia to show synchronized captions above the title area.",
        "keywords": [
          "Transcription",
          "Accessibility"
        ]
      }
    ]
  },
  "art-shorts-19": {
    "title": "Adding Interactive Poll Stickers Inside KuroShorts",
    "summary": "Ask viewers to vote on favorite characters or next episode ideas directly via interactive Shorts poll stickers.",
    "steps": [
      {
        "title": "Choose Poll or Q&A Sticker in Editor",
        "description": "Tap the Stickers icon on the Shorts edit screen after recording.",
        "keywords": [
          "Poll Sticker",
          "Viewer Interaction"
        ]
      },
      {
        "title": "Fill in Your Question and Answer Choices",
        "description": "Enter a short prompt with 2 to 4 choices and position it inside the safe screen area.",
        "keywords": [
          "Quick Poll",
          "Safe Area"
        ]
      }
    ]
  },
  "art-shorts-20": {
    "title": "Sharing KuroShorts Clips to Messaging Apps or Social Media",
    "summary": "Share direct links or export vertical clips with your channel watermark for cross-platform promotion.",
    "steps": [
      {
        "title": "Tap the Share Arrow on the Shorts Screen",
        "description": "Tap the Share arrow on the right-hand action column.",
        "keywords": [
          "Share Shorts",
          "Copy Link"
        ]
      },
      {
        "title": "Pick a Target App or Copy the Short Link",
        "description": "Choose any installed social app or tap Copy Link.",
        "keywords": [
          "Short URL",
          "Cross-Promotion"
        ]
      }
    ]
  },
  "art-shorts-21": {
    "title": "Syncing Clip Cuts Automatically to Music Beats",
    "summary": "Auto-Beat Sync trims a sequence of photos or anime cuts automatically to match the tempo of your chosen track.",
    "steps": [
      {
        "title": "Select Multiple Gallery Clips for Shorts",
        "description": "Tap Gallery in the Shorts camera and pick 3 to 10 clips or photos.",
        "keywords": [
          "Auto-Beat Sync",
          "AMV Shorts"
        ]
      },
      {
        "title": "Enable Auto Beat Sync",
        "description": "Pick your music track first, then toggle Sync to Beat so cuts snap cleanly to the rhythm.",
        "keywords": [
          "Song Beat",
          "Auto Transitions"
        ]
      }
    ]
  },
  "art-shorts-22": {
    "title": "Fixing Blurry KuroShorts Quality After Upload",
    "summary": "Avoid excessive recompression and wait for server-side HD/60FPS encoding to finish cleanly.",
    "steps": [
      {
        "title": "Export at 1080x1920 With Sufficient Bitrate",
        "description": "Export at 12–18 Mbps at 60FPS using MP4 H.264 before uploading to Shorts.",
        "keywords": [
          "Blurry Video",
          "18 Mbps Bitrate"
        ]
      },
      {
        "title": "Wait for HD Processing Before Publishing",
        "description": "Keep your upload Unlisted for 5–10 minutes until HD 60FPS transcoding finishes before switching to Public.",
        "keywords": [
          "HD Processing",
          "Public Visibility"
        ]
      }
    ]
  },
  "art-upload-1": {
    "title": "Supported Video File Formats and Specification Standards in KuroTube Studio",
    "summary": "KuroTube Studio supports a variety of modern video file formats with high compression efficiency to deliver the best visual quality for the community.",
    "notes": "The maximum file size per video uploaded via KuroCreator Studio is 10 GB per video.",
    "steps": [
      {
        "title": "Ensure Compatible Container Format",
        "description": "The system supports MP4, WebM, and MKV file containers. We strongly recommend using H.264, H.265 (HEVC), or AV1 video codecs for maximum streaming efficiency.",
        "keywords": [
          "MP4",
          "WebM",
          "MKV",
          "AV1 Codec",
          "H.264"
        ]
      },
      {
        "title": "Check Aspect Ratio and Resolution",
        "description": "Use a 16:9 (horizontal) aspect ratio for standard videos with a minimum resolution of 1280x720 (720p) up to 3840x2160 (4K).",
        "keywords": [
          "16:9 Ratio",
          "1080p Resolution",
          "4K Resolution"
        ]
      },
      {
        "title": "Adjust Frame Rate and Audio Settings",
        "description": "KuroTube supports constant frame rates up to 60 FPS. For audio tracks, use AAC Stereo or Opus codecs with a minimum bitrate of 192 kbps.",
        "keywords": [
          "Constant 60 FPS",
          "AAC Stereo",
          "Opus 192 kbps"
        ]
      }
    ]
  },
  "art-upload-2": {
    "title": "Guide to Producing and Uploading Vertical KuroShorts Videos",
    "summary": "KuroShorts is a powerful way for creators to share anime sakuga clips, meme compilations, or music snippets up to 60 seconds long in vertical format.",
    "notes": "KuroShorts automatically supports seamless looping playback with gapless music synchronization.",
    "steps": [
      {
        "title": "Prepare a Vertical Video",
        "description": "Make sure your video has a 9:16 vertical aspect ratio (1080x1920 resolution) and a duration not exceeding 60 seconds.",
        "keywords": [
          "9:16 Vertical Format",
          "1080x1920",
          "60 Second Limit"
        ]
      },
      {
        "title": "Upload via Create Shorts Menu",
        "description": "Tap the Add (+) button on the main navigation bar, then select Create KuroShorts.",
        "keywords": [
          "Add (+) Button",
          "KuroShorts"
        ]
      },
      {
        "title": "Include Relevant Hashtags",
        "description": "Include the #KuroShorts hashtag and anime category in the description so your video is recommended on viewers' Shorts feeds.",
        "keywords": [
          "#KuroShorts",
          "Shorts Feed",
          "Anime Category"
        ]
      }
    ]
  },
  "art-upload-3": {
    "title": "Guide to Creating and Setting Eye-Catching Anime Thumbnails",
    "summary": "The thumbnail is the first element prospective viewers see on the home feed. High-quality thumbnails are proven to boost your video's click-through rate (CTR).",
    "notes": "Avoid low-resolution images or overly small text so thumbnails remain crisp and legible on smartphone screens.",
    "steps": [
      {
        "title": "Prepare a High-Quality Image File",
        "description": "Create a 1280x720 pixel image (16:9 aspect ratio) under 5 MB in PNG or WebP format.",
        "keywords": [
          "1280x720",
          "16:9 Ratio",
          "PNG Format"
        ]
      },
      {
        "title": "Upload the Image in the Studio Form",
        "description": "In the video upload details step, tap the Upload Custom Thumbnail area and pick the image from your device storage.",
        "keywords": [
          "Custom Thumbnail",
          "Studio Form"
        ]
      }
    ]
  },
  "art-upload-4": {
    "title": "Optimization Strategy for Anime Video Titles, Category Tags, and Descriptions",
    "summary": "Using accurate anime keywords in titles and tags helps the KuroTube algorithm recommend your work to the right audience.",
    "notes": "Use the description to list creator social links, background music credits, and chapter timestamps.",
    "steps": [
      {
        "title": "Write an Informative Title",
        "description": "Include the anime title, episode number or video theme, and visual quality tags such as [60FPS] or [Anime MV].",
        "keywords": [
          "Informative Title",
          "[60FPS]",
          "[Anime MV]"
        ]
      },
      {
        "title": "Select a Relevant Category",
        "description": "Select the appropriate primary category (Music, Anime MV, Gaming, Tutorial, or Exploration) from the category dropdown menu.",
        "keywords": [
          "Primary Category",
          "Anime MV",
          "Music"
        ]
      }
    ]
  },
  "art-upload-5": {
    "title": "Anime Copyright Rules, Background Music Licensing, and the ContentID System",
    "summary": "KuroTube upholds intellectual property protection for anime studio licensors and music composers worldwide.",
    "notes": "A ContentID copyright claim will not restrict playback of your video unless the rights holder submits a specific takedown request.",
    "steps": [
      {
        "title": "Understand Fair Use Policy",
        "description": "AMVs (Anime Music Videos), reviews, and visual analyses are allowed as long as they contain creative transformation and do not re-upload full anime episodes without permission.",
        "keywords": [
          "Fair Use",
          "Creative Transformation",
          "Copyright"
        ]
      },
      {
        "title": "Automated ContentID Scan",
        "description": "When a video is uploaded, KuroTube's ContentID scanner matches audio against our licensing database. If officially licensed music is detected, an automatic copyright claim is shared with the rights holder.",
        "keywords": [
          "ContentID",
          "Copyright Claim",
          "Music License"
        ]
      }
    ]
  },
  "art-upload-6": {
    "title": "Automatically Scheduling Video Publish Dates and Times",
    "summary": "Upload multiple videos over the weekend and set automated release schedules so your channel stays consistent every day.",
    "steps": [
      {
        "title": "Open the Visibility Step While Uploading",
        "description": "In the Studio Upload Video form, proceed to the final Visibility stage.",
        "keywords": [
          "Publish Schedule",
          "Visibility"
        ]
      },
      {
        "title": "Set Date, Time, and Time Zone",
        "description": "Choose the Schedule option, set the date and optimal release hour for your audience, then tap Save Schedule.",
        "keywords": [
          "Auto Publish",
          "Studio Calendar"
        ]
      }
    ]
  },
  "art-upload-7": {
    "title": "Setting Up a Premiere for Music Video Releases or Special Episodes",
    "summary": "Premiere pairs a new video launch with live chat and a cinematic countdown, turning the release into a shared theater event with your community.",
    "steps": [
      {
        "title": "Schedule the Video and Check Set as Premiere",
        "description": "In the upload Visibility menu, select Schedule and check the Set as Premiere box.",
        "keywords": [
          "Set Premiere",
          "Countdown"
        ]
      },
      {
        "title": "Choose a Countdown Theme and Share the Link",
        "description": "Pick a 2-minute visual countdown theme and share the watch page link before the event begins.",
        "keywords": [
          "Countdown Theme",
          "Watch Page"
        ]
      }
    ]
  },
  "art-upload-8": {
    "title": "Uploading Multi-Language Subtitle Files in SRT, VTT, or ASS Format",
    "summary": "Support international audiences by attaching multiple subtitle files translated into different languages.",
    "steps": [
      {
        "title": "Open the Subtitles Menu in Studio Video Details",
        "description": "Go to Creator Studio > Content, select the desired video, and tap the Subtitles tab.",
        "keywords": [
          "Upload SRT",
          "ASS Subtitle",
          "VTT"
        ]
      },
      {
        "title": "Add Language and Upload Text File",
        "description": "Tap Add Language, select the target language, and upload the time-synced .srt or .vtt file.",
        "keywords": [
          "Multi-Language",
          "Time Sync"
        ]
      }
    ]
  },
  "art-upload-9": {
    "title": "Adding Video Chapters (Timestamps) in Descriptions for Easy Navigation",
    "summary": "Adding sequential timestamps in the video description automatically splits the player scrubber into clean chapter segments.",
    "steps": [
      {
        "title": "Start the Timestamp List at 00:00",
        "description": "In the Studio video description box, start the first list line with 00:00 followed by the opening chapter title.",
        "keywords": [
          "00:00",
          "Video Chapters"
        ]
      },
      {
        "title": "Include at Least Three Sequential Timestamps",
        "description": "Ensure each chapter is at least 10 seconds long and listed in ascending chronological order (e.g. 00:00, 01:25, 04:10).",
        "keywords": [
          "Chapter Order",
          "Video Description"
        ]
      }
    ]
  },
  "art-upload-10": {
    "title": "Configuring End Screens to Recommend Next Videos",
    "summary": "Use the final 5 to 20 seconds of a video to display a Subscribe button along with links to your other playlists or videos.",
    "steps": [
      {
        "title": "Open the End Screen Editor in Studio",
        "description": "Select a video at least 25 seconds long in Creator Studio, then open Editor > End Screen.",
        "keywords": [
          "End Screen",
          "Outro Cards"
        ]
      },
      {
        "title": "Add Video, Playlist, or Subscribe Elements",
        "description": "Pick an available template layout, adjust the card positions, and tap Save.",
        "keywords": [
          "Subscribe Element",
          "Card Templates"
        ]
      }
    ]
  },
  "art-upload-11": {
    "title": "Setting a Channel Trailer for New Visitors",
    "summary": "Automatically showcase an introduction video or your best work at the very top of your channel page.",
    "steps": [
      {
        "title": "Open Channel Customization in Studio",
        "description": "Go to Creator Studio > Customization > Layout.",
        "keywords": [
          "Channel Trailer",
          "Channel Layout"
        ]
      },
      {
        "title": "Choose Trailer and Featured Video for Subscribers",
        "description": "Assign one video for non-subscribed visitors and one recent highlight video for returning subscribers.",
        "keywords": [
          "New Visitors",
          "Returning Subscribers"
        ]
      }
    ]
  },
  "art-upload-12": {
    "title": "Managing Pending or Incomplete Video Upload Drafts",
    "summary": "Videos still uploading or missing required metadata are automatically saved as Drafts until you are ready to publish them.",
    "steps": [
      {
        "title": "Access the Drafts Filter in Content",
        "description": "Open Creator Studio > Content and filter the visibility status to Drafts.",
        "keywords": [
          "Upload Drafts",
          "Content Status"
        ]
      },
      {
        "title": "Resume Editing or Delete Drafts",
        "description": "Tap the draft title to finish filling in the description, thumbnail, and publication schedule.",
        "keywords": [
          "Complete Metadata",
          "Delete Draft"
        ]
      }
    ]
  },
  "art-upload-13": {
    "title": "Updating Titles, Descriptions, and Thumbnails After Publishing",
    "summary": "Optimize metadata or test updated thumbnails whenever a published video's click-through rate has room to grow.",
    "steps": [
      {
        "title": "Select the Video from Studio Content List",
        "description": "Open Creator Studio > Content and tap the Edit (pencil) icon on the target video.",
        "keywords": [
          "Edit Video",
          "CTR Optimization"
        ]
      },
      {
        "title": "Update Metadata and Tap Save",
        "description": "Swap the thumbnail image or refine the title, then tap Save in the top-right corner. Changes apply without resetting view counts.",
        "keywords": [
          "Change Thumbnail",
          "Save Changes"
        ]
      }
    ]
  },
  "art-upload-14": {
    "title": "Trimming Start, Middle, or End Video Segments via Studio Editor",
    "summary": "Remove overly long waiting screens or post-livestream mistakes without having to delete and re-upload your video.",
    "steps": [
      {
        "title": "Open Trim & Cut Tool in Studio",
        "description": "Go to video details in Creator Studio and choose Editor > Trim & Cut.",
        "keywords": [
          "Trim & Cut",
          "Video Editor"
        ]
      },
      {
        "title": "Mark Ranges to Remove and Process",
        "description": "Drag the blue trim handles or create middle splits, preview the result, and click Save to reprocess on the server.",
        "keywords": [
          "Middle Cut",
          "Server Processing"
        ]
      }
    ]
  },
  "art-upload-15": {
    "title": "Applying Age Restrictions (18+) and Audience Labeling",
    "summary": "Ensure mature-themed anime, intense horror, or graphic action scenes are labeled accurately for community compliance.",
    "steps": [
      {
        "title": "Open the Audience Section in Upload Details",
        "description": "In the Studio upload/edit form, scroll down to the Audience & Age Restriction section.",
        "keywords": [
          "Age Restriction",
          "18+ Content"
        ]
      },
      {
        "title": "Select Mature Audience Only",
        "description": "Enable the option to restrict your video to viewers aged 18 and over when appropriate.",
        "keywords": [
          "Community Compliance",
          "Age Filter"
        ]
      }
    ]
  },
  "art-upload-16": {
    "title": "Adding Paid Promotion and Sponsorship Disclosure Labels",
    "summary": "Viewer transparency is required whenever your video includes paid product reviews, game sponsorships, or endorsements.",
    "steps": [
      {
        "title": "Open Advanced Options in Video Details",
        "description": "Open the Edit Video page in Studio and tap Show More.",
        "keywords": [
          "Paid Promotion",
          "Sponsorship"
        ]
      },
      {
        "title": "Check My Video Contains Paid Promotion",
        "description": "Enable the disclosure checkbox so a brief notice banner appears at the start of playback.",
        "keywords": [
          "Sponsor Disclosure",
          "Transparency"
        ]
      }
    ]
  },
  "art-upload-17": {
    "title": "Understanding the Views, Watch Time, and Subscriber Growth Analytics Dashboard",
    "summary": "Track your channel growth in real time through key metric charts in the Creator Studio dashboard.",
    "steps": [
      {
        "title": "Open the Analytics Tab in Creator Studio",
        "description": "Tap the Analytics menu on your channel to view a 28-day performance overview.",
        "keywords": [
          "Channel Analytics",
          "Watch Hours"
        ]
      },
      {
        "title": "Compare 7, 28, or 90-Day Ranges",
        "description": "Use the date-range picker in the top-right corner to evaluate how each upload drives subscriber spikes.",
        "keywords": [
          "Key Metrics",
          "Subscriber Growth"
        ]
      }
    ]
  },
  "art-upload-18": {
    "title": "Reading Audience Retention Graphs and Drop-off Points",
    "summary": "The retention curve highlights the exact seconds where viewers skip ahead, replay, or leave your video.",
    "steps": [
      {
        "title": "Select a Specific Video in Analytics",
        "description": "Open Analytics > Content and choose a full-length video to inspect retention details.",
        "keywords": [
          "Retention Graph",
          "Drop-off"
        ]
      },
      {
        "title": "Identify Peaks and Valleys on the Chart",
        "description": "Tap spike points to spot the most replayed scenes and improve sections where viewers commonly drop off.",
        "keywords": [
          "Peak Moments",
          "Content Review"
        ]
      }
    ]
  },
  "art-upload-19": {
    "title": "Analyzing Audience Demographics and Active Viewer Hours",
    "summary": "Learn age brackets, geographic regions, and the peak hours when your subscribers are most active on KuroTube.",
    "steps": [
      {
        "title": "Open the Audience Sub-tab in Analytics",
        "description": "On the Creator Studio Analytics page, switch the top tab to Audience.",
        "keywords": [
          "Audience Demographics",
          "Active Hours"
        ]
      },
      {
        "title": "Review the Viewer Active Times Heatmap",
        "description": "Look at the darkest purple bars on the \"When Your Viewers Are on KuroTube\" chart to pick optimal upload times.",
        "keywords": [
          "Heatmap",
          "Optimal Upload Schedule"
        ]
      }
    ]
  },
  "art-upload-20": {
    "title": "Exporting Channel Analytics Reports as CSV and Spreadsheets",
    "summary": "Download complete video performance tables for sponsor decks or production team archives.",
    "steps": [
      {
        "title": "Enter Studio Analytics Advanced Mode",
        "description": "Open Analytics in Creator Studio and select View More / Advanced Mode.",
        "keywords": [
          "CSV Export",
          "Sponsor Report"
        ]
      },
      {
        "title": "Tap the Export Icon in the Top Right",
        "description": "Select CSV (.csv) format to download per-video metric breakdowns for your selected date range.",
        "keywords": [
          "Video Metrics",
          "Download Report"
        ]
      }
    ]
  },
  "art-upload-21": {
    "title": "Starting a Live Stream for Gameplay or Drawing Sessions",
    "summary": "Interact live with the anime fan community through live streams up to 1080p 60FPS.",
    "prerequisites": "Verified account with no active guideline strikes in the past 90 days.",
    "steps": [
      {
        "title": "Open Go Live from the Create (+) Button",
        "description": "Tap the Add (+) button and pick Go Live, or configure your Stream Key from the Studio dashboard.",
        "keywords": [
          "Live Streaming",
          "Stream Key"
        ]
      },
      {
        "title": "Configure Title, Category, and RTMP Software",
        "description": "Copy the Server URL and Stream Key into OBS Studio or select your mobile camera to go live immediately.",
        "keywords": [
          "OBS Studio",
          "RTMP",
          "60FPS Live"
        ]
      }
    ]
  },
  "art-upload-22": {
    "title": "Configuring Ultra-Low Latency for Live Streaming",
    "summary": "Minimize the delay between your mic audio and viewer responses in Live Chat to under 2 seconds.",
    "steps": [
      {
        "title": "Open the Live Control Room in Studio",
        "description": "Before pressing Go Live, scroll to Stream Settings in the Live Control Room.",
        "keywords": [
          "Ultra-Low Latency",
          "Live Control Room"
        ]
      },
      {
        "title": "Select the Ultra-Low Latency Option",
        "description": "Choose Ultra-Low Latency for snappy real-time chat interaction, or Normal Latency if prioritizing 4K visual sharpness.",
        "keywords": [
          "Fast Response",
          "Live Chat"
        ]
      }
    ]
  },
  "art-upload-23": {
    "title": "Managing Automatic VOD Archives After a Live Stream Ends",
    "summary": "Save live stream recordings as VOD videos so viewers who missed the broadcast can watch on demand.",
    "steps": [
      {
        "title": "Set Post-Stream Archive to Public or Unlisted",
        "description": "In the Live Control Room, set post-stream visibility to Unlisted if you plan to trim the intro before making it public.",
        "keywords": [
          "VOD Archive",
          "Post-Live"
        ]
      },
      {
        "title": "Wait for Chat Replay Processing",
        "description": "Live chat logs automatically sync with the VOD replay within a few minutes after the broadcast ends.",
        "keywords": [
          "Chat Replay",
          "VOD"
        ]
      }
    ]
  },
  "art-upload-24": {
    "title": "Disputing an Erroneous ContentID Copyright Claim",
    "summary": "If your video uses royalty-free or properly licensed audio yet receives an inaccurate claim, submit a dispute directly in Studio.",
    "steps": [
      {
        "title": "Open Claim Details on the Affected Video",
        "description": "In Creator Studio > Content, tap the Copyright Claim badge in the Restrictions column and choose View Details.",
        "keywords": [
          "ContentID Dispute",
          "Claim Appeal"
        ]
      },
      {
        "title": "Choose Dispute Reason and Attach License",
        "description": "Select \"I hold an official license\" or \"Original work\", attach your license proof code, and submit.",
        "keywords": [
          "License Proof",
          "Royalty-Free"
        ]
      }
    ]
  },
  "art-upload-25": {
    "title": "Understanding Copyright Strikes vs. Standard Claims",
    "summary": "Understand the legal implications and recovery steps if your channel receives a formal copyright takedown strike.",
    "steps": [
      {
        "title": "Check the Strikes Panel in Studio Dashboard",
        "description": "Open the Creator Studio Dashboard to check for any active strikes and their expiration dates.",
        "keywords": [
          "Copyright Strike",
          "Active Strike"
        ]
      },
      {
        "title": "Complete Copyright School or Request Retraction",
        "description": "Strikes last 90 days or can be cleared sooner if the claimant retracts the notice or an appeal is upheld.",
        "keywords": [
          "90 Days",
          "Claim Retraction"
        ]
      }
    ]
  },
  "art-upload-26": {
    "title": "Using the KuroTube Royalty-Free Audio Library (KuroAudio Library)",
    "summary": "Download hundreds of free lo-fi instrumentals, anime orchestral tracks, and sound effects with zero copyright claim worries.",
    "steps": [
      {
        "title": "Open Audio Library in Creator Studio",
        "description": "Open Creator Studio and select the music note icon (Audio Library) from the navigation menu.",
        "keywords": [
          "KuroAudio Library",
          "Royalty-Free"
        ]
      },
      {
        "title": "Filter by Mood and Download Tracks",
        "description": "Filter by genre, tempo, or mood, preview the track, and download high-quality WAV or MP3 audio files.",
        "keywords": [
          "Anime Lo-fi",
          "Sound Effects"
        ]
      }
    ]
  },
  "art-upload-27": {
    "title": "Using Default Description Templates to Speed Up Uploads",
    "summary": "Set default text such as donation links, gear credits, and standard hashtags to pre-fill on every new video upload.",
    "steps": [
      {
        "title": "Go to Studio Settings > Upload Defaults",
        "description": "Open Creator Studio > Settings (gear icon) and choose the Upload Defaults tab.",
        "keywords": [
          "Upload Defaults",
          "Description Template"
        ]
      },
      {
        "title": "Save Default Description and Visibility",
        "description": "Fill in your description boilerplate, select your default category and language, then tap Save.",
        "keywords": [
          "Default Hashtags",
          "Automation"
        ]
      }
    ]
  },
  "art-upload-28": {
    "title": "Adding Info Cards During Video Playback",
    "summary": "Show a subtle floating link in the top-right corner of the video whenever you reference a previous episode or related playlist.",
    "steps": [
      {
        "title": "Select Cards in the Studio Video Editor",
        "description": "Open video details > Editor > Info Cards.",
        "keywords": [
          "Info Cards",
          "Floating Links"
        ]
      },
      {
        "title": "Set Appearance Timestamp and Linked Content",
        "description": "Move the playhead to the exact moment you mention the reference, pick a Video or Playlist, and save.",
        "keywords": [
          "Trigger Timestamp",
          "Video Reference"
        ]
      }
    ]
  },
  "art-upload-29": {
    "title": "Creating Channel Sections to Organize Your Channel Home",
    "summary": "Keep your channel homepage neatly organized with dedicated shelves for Anime MVs, KuroShorts, Popular Series, and Latest Uploads.",
    "steps": [
      {
        "title": "Open Layout Customization in Studio",
        "description": "Navigate to Creator Studio > Customization > Layout > Featured Sections.",
        "keywords": [
          "Sections",
          "Channel Home"
        ]
      },
      {
        "title": "Add and Reorder Content Shelves",
        "description": "Tap Add Section, pick a category or playlist, then drag the handle to rearrange row order.",
        "keywords": [
          "Reorder Rows",
          "Featured Playlists"
        ]
      }
    ]
  },
  "art-upload-30": {
    "title": "Managing Video Visibility: Public, Unlisted, and Private",
    "summary": "Know when to use Unlisted for link-only previews versus Private for internal channel archives.",
    "steps": [
      {
        "title": "Choose Visibility Status When Uploading or Editing",
        "description": "Open the Visibility dropdown on the video details page inside Creator Studio.",
        "keywords": [
          "Public",
          "Unlisted",
          "Private"
        ]
      },
      {
        "title": "Apply the Visibility That Fits Your Needs",
        "description": "Choose Public for search discovery, Unlisted for link-shared client previews, or Private so only your account can view it.",
        "keywords": [
          "Unlisted",
          "Client Preview"
        ]
      }
    ]
  },
  "art-comments-1": {
    "title": "Guide to Using Danmaku (Real-Time Floating Screen Comments)",
    "summary": "Danmaku lets viewer comments glide directly across the video frame at exact timestamps, creating an exciting shared watch-party atmosphere.",
    "notes": "Danmaku comments are moderated automatically to prevent profanity or spam from obstructing the video.",
    "steps": [
      {
        "title": "Turn On Danmaku Screen Overlay",
        "description": "Tap the Danmaku speech-bubble icon on the bottom player bar to show or hide floating comments.",
        "keywords": [
          "Danmaku Toggle",
          "Floating Comments",
          "Player Bar"
        ]
      },
      {
        "title": "Send Your Danmaku Comment",
        "description": "Type your message or reaction in the Danmaku input field below the video and tap Send. Your comment scrolls across at that exact timestamp.",
        "keywords": [
          "Danmaku Input",
          "Real-Time Reaction",
          "Video Timestamp"
        ]
      },
      {
        "title": "Customize Danmaku Density and Speed",
        "description": "Go to Settings > Danmaku Settings to configure text opacity, scroll speed, and maximum visible rows.",
        "keywords": [
          "Text Opacity",
          "Scroll Speed",
          "Max Rows"
        ]
      }
    ]
  },
  "art-comments-2": {
    "title": "Comment Moderation, Spoiler Tags, and Profanity Filtering",
    "summary": "Creators have full control to keep comment sections clean, welcoming, and free from unwanted anime spoilers.",
    "notes": "Viewers can also hide [SPOILER]-tagged comments by enabling anti-spoiler protection in their profile settings.",
    "steps": [
      {
        "title": "Open Creator Community Settings",
        "description": "Go to KuroCreator Studio > Settings > Community Filters.",
        "keywords": [
          "KuroCreator Studio",
          "Community Filters"
        ]
      },
      {
        "title": "Add Blocked Words",
        "description": "Add character spoiler keywords or inappropriate terms to the automatic blocklist.",
        "keywords": [
          "Blocked Words",
          "Spoiler Filter",
          "Blocklist"
        ]
      }
    ]
  },
  "art-comments-3": {
    "title": "Reporting Negative Comments, Hate Speech, and Spam",
    "summary": "KuroTube is built on mutual respect. Users can report harassment, scams, or hate speech for prompt moderation.",
    "notes": "Reporter identities remain strictly confidential and are never disclosed to the reported account.",
    "steps": [
      {
        "title": "Open the Menu on the Target Comment",
        "description": "Tap the vertical three-dot icon beside the comment you want to report.",
        "keywords": [
          "Three Dots",
          "Comment Menu"
        ]
      },
      {
        "title": "Select a Report Reason",
        "description": "Pick an infringement category: Spam or Scam, Hate Speech, Unmarked Spoiler, or Harassment.",
        "keywords": [
          "Report Reason",
          "Spam",
          "Hate Speech"
        ]
      },
      {
        "title": "Submit Report to Moderators",
        "description": "Tap Submit Report. KuroTube moderators review and take action within 24 hours.",
        "keywords": [
          "Submit Report",
          "KuroTeam Moderation"
        ]
      }
    ]
  },
  "art-comments-4": {
    "title": "Pinning a Top Comment on Your Channel Video",
    "summary": "Creators can pin an important comment at the top of the thread for corrections, credit links, or announcements.",
    "steps": [
      {
        "title": "Locate the Comment to Pin",
        "description": "Open the comment thread on your channel video and tap the three-dot icon beside the comment.",
        "keywords": [
          "Pin Comment",
          "Top Comment"
        ]
      },
      {
        "title": "Select Pin",
        "description": "Confirm pinning. Only one comment can be pinned per video at a time.",
        "keywords": [
          "Top Comment",
          "Confirm"
        ]
      }
    ]
  },
  "art-comments-5": {
    "title": "Giving a Creator Heart and Replying to Viewers",
    "summary": "Highlight great viewer comments using the Creator Heart badge featuring your channel avatar.",
    "steps": [
      {
        "title": "Tap the Heart Icon Under a Viewer Comment",
        "description": "While signed in as the channel owner, tap the heart icon next to the thumbs-up button.",
        "keywords": [
          "Creator Heart",
          "Appreciation"
        ]
      },
      {
        "title": "Automatic Notification to the Viewer",
        "description": "The commenter receives a notification showing their comment was hearted by the creator.",
        "keywords": [
          "Heart Notification",
          "Interaction"
        ]
      }
    ]
  },
  "art-comments-6": {
    "title": "Creating Text, Image, and GIF Posts in Your Channel Community Tab",
    "summary": "Share behind-the-scenes updates, artwork sketches, or memes with subscribers without uploading a full video.",
    "steps": [
      {
        "title": "Open the Community Tab on Your Channel",
        "description": "Open Your Channel, switch to the Community tab, and tap Create Post.",
        "keywords": [
          "Community Tab",
          "GIF Posts"
        ]
      },
      {
        "title": "Attach Images or GIFs and Publish",
        "description": "Write your update, attach up to 5 images or animated GIFs, and tap Post.",
        "keywords": [
          "Community Images",
          "Channel Updates"
        ]
      }
    ]
  },
  "art-comments-7": {
    "title": "Running Text and Image Polls in the Community Tab",
    "summary": "Let your audience vote on which anime title you should review next with instant polls.",
    "steps": [
      {
        "title": "Choose Poll Mode in Community Composer",
        "description": "On your channel Community tab, tap the Poll icon in the bottom toolbar.",
        "keywords": [
          "Community Poll",
          "Voting"
        ]
      },
      {
        "title": "Add 2 to 5 Options and Publish",
        "description": "Enter your question and up to 5 choices (with optional images), then tap Post.",
        "keywords": [
          "Image Poll",
          "Answer Choices"
        ]
      }
    ]
  },
  "art-comments-8": {
    "title": "Enabling Slow Mode in Live Chat",
    "summary": "Prevent chat flooding when thousands of viewers talk simultaneously by adding a cooldown between messages.",
    "steps": [
      {
        "title": "Open Chat Settings in Live Control Room",
        "description": "In Live Streaming or Premiere controls, tap the gear icon inside the Live Chat panel.",
        "keywords": [
          "Slow Mode",
          "Live Chat"
        ]
      },
      {
        "title": "Select the Cooldown Interval in Seconds",
        "description": "Turn on Slow Mode and choose 5s, 15s, 30s, or 60s between messages.",
        "keywords": [
          "Message Interval",
          "Live Moderation"
        ]
      }
    ]
  },
  "art-comments-9": {
    "title": "Enabling Subscribers-Only Live Chat",
    "summary": "Keep live conversations focused and protected from spam bots by restricting chat to channel subscribers.",
    "steps": [
      {
        "title": "Open Live Chat Participant Settings",
        "description": "Tap the three-dot menu at the top of the live chat box during a stream.",
        "keywords": [
          "Subscribers Only",
          "Anti-Bot"
        ]
      },
      {
        "title": "Turn On Subscribers-Only Mode & Minimum Duration",
        "description": "Select Subscribers Only and set the minimum subscription age (such as 10 minutes or 1 day).",
        "keywords": [
          "Subscription Requirement",
          "Managed Chat"
        ]
      }
    ]
  },
  "art-comments-10": {
    "title": "Assigning Community Moderators to Supervise Live Chat",
    "summary": "Grant trusted community members permission to remove rule-breaking messages or timeout spammers.",
    "steps": [
      {
        "title": "Add a User Handle to the Moderator List",
        "description": "Go to Creator Studio > Settings > Community > Moderators.",
        "keywords": [
          "Chat Moderator",
          "Wrench Icon"
        ]
      },
      {
        "title": "Choose Standard or Managing Moderator",
        "description": "Paste their channel URL or @handle. Moderators display a special blue badge beside their name in live chat.",
        "keywords": [
          "Moderator Badge",
          "Timeout"
        ]
      }
    ]
  },
  "art-comments-11": {
    "title": "Using [SPOILER] Tags and Episode Discussion Etiquette",
    "summary": "Protect viewers who have not watched the latest episode yet by marking plot details with spoiler tags.",
    "steps": [
      {
        "title": "Start Comments with the [SPOILER] Tag",
        "description": "Type [SPOILER] at the beginning of your comment before writing recent anime or manga plot details.",
        "keywords": [
          "Spoiler Tag",
          "Community Etiquette"
        ]
      },
      {
        "title": "Text Automatically Blurs Until Tapped",
        "description": "Your comment renders behind a tap-to-reveal overlay so viewers are not spoiled accidentally.",
        "keywords": [
          "Blur Overlay",
          "Tap to Reveal"
        ]
      }
    ]
  },
  "art-comments-12": {
    "title": "Enabling Personal Anti-Spoiler Protection in Comments & Danmaku",
    "summary": "Automatically hide spoiler-tagged comments and blocked keywords while catching up on ongoing anime series.",
    "steps": [
      {
        "title": "Open Privacy & Community Settings",
        "description": "Go to Settings > Privacy & Data > Anti-Spoiler Filter.",
        "keywords": [
          "Anti-Spoiler",
          "Viewer Protection"
        ]
      },
      {
        "title": "Turn On Spoiler-Free Mode",
        "description": "Switch on Hide Spoiler Comments so risky remarks stay collapsed unless you choose to reveal them.",
        "keywords": [
          "Hide Spoilers",
          "Collapsed Comments"
        ]
      }
    ]
  },
  "art-comments-13": {
    "title": "Adding Interactive Timestamps Inside Comments",
    "summary": "Link exact scene times in your comments so readers can jump straight to that moment in one tap.",
    "steps": [
      {
        "title": "Type MM:SS Time Format in Your Comment",
        "description": "Write timestamps like 03:45 or 12:08 inside your comment text.",
        "keywords": [
          "Comment Timestamp",
          "Format 03:45"
        ]
      },
      {
        "title": "Post to Convert into Clickable Blue Links",
        "description": "KuroTube turns timestamps into clickable blue seek links for the video player.",
        "keywords": [
          "Blue Link",
          "Jump Scene"
        ]
      }
    ]
  },
  "art-comments-14": {
    "title": "Formatting Bold, Italic, and Strikethrough Text in Comments",
    "summary": "Highlight key points in anime reviews or dialogue quotes using simple text formatting syntax.",
    "steps": [
      {
        "title": "Wrap Words with Formatting Symbols",
        "description": "Wrap text with asterisks (*bold*), underscores (_italic_), or hyphens (-strikethrough-).",
        "keywords": [
          "Text Formatting",
          "Bold Italic"
        ]
      },
      {
        "title": "Post and Verify Rendered Style",
        "description": "Once posted, your comment displays with the applied formatting.",
        "keywords": [
          "Comment Style",
          "Review"
        ]
      }
    ]
  },
  "art-comments-15": {
    "title": "Timing Out and Hiding Users From Your Channel",
    "summary": "Keep discussions peaceful by hiding disruptive users so their comments no longer appear on your videos.",
    "steps": [
      {
        "title": "Tap Three Dots on the Disruptive Comment",
        "description": "Open the options next to the user sending spam or insults.",
        "keywords": [
          "Block User",
          "Hide User"
        ]
      },
      {
        "title": "Choose Hide User from Channel",
        "description": "Select Hide User from Channel. Their future comments stay invisible to other viewers on your videos.",
        "keywords": [
          "Channel Hide",
          "Community Safety"
        ]
      }
    ]
  },
  "art-comments-16": {
    "title": "Sending Tako Mascot Expression Stickers in Live Chat & Comments",
    "summary": "Show your enthusiasm using official animated stickers of Tako, the cute blue mascot, with 12 expressions.",
    "steps": [
      {
        "title": "Tap the Sticker Icon in the Message Input Box",
        "description": "Inside the comment or Live Chat bar, tap the sticker icon on the right side.",
        "keywords": [
          "Tako Stickers",
          "Mascot Expressions"
        ]
      },
      {
        "title": "Pick a Tako Sticker and Send",
        "description": "Choose expressions such as Love, Excited, Thumbs-Up, or Surprised to drop them into chat.",
        "keywords": [
          "Tako Chibi",
          "Live Chat"
        ]
      }
    ]
  },
  "art-comments-17": {
    "title": "Mentioning Creators or Users with @handle Tags",
    "summary": "Tag friends or creators in discussions so they receive direct reply notifications.",
    "steps": [
      {
        "title": "Type @ Followed by the Handle Name",
        "description": "While composing a comment or reply, type @ followed by the first letters of the username.",
        "keywords": [
          "Mention",
          "@handle"
        ]
      },
      {
        "title": "Select the Account from Autocomplete",
        "description": "Tap the matching account in the popup list to link the mention notification properly.",
        "keywords": [
          "Autocomplete",
          "Tag Notification"
        ]
      }
    ]
  },
  "art-comments-18": {
    "title": "Customizing Danmaku Colors and Screen Position (Top/Bottom)",
    "summary": "Style your Danmaku message as pinned top/bottom captions for translation notes or special reactions.",
    "steps": [
      {
        "title": "Tap the Palette Icon Beside Danmaku Input",
        "description": "When typing a Danmaku comment below the player, tap the color palette icon.",
        "keywords": [
          "Danmaku Colors",
          "Text Position"
        ]
      },
      {
        "title": "Choose Color and Display Mode",
        "description": "Pick a text color (white, cyan, sakura, gold) and choose Scroll, Fixed Top, or Fixed Bottom mode.",
        "keywords": [
          "Cyan",
          "Sakura",
          "Display Mode"
        ]
      }
    ]
  },
  "art-comments-19": {
    "title": "Reviewing Comments Held for Review in Creator Studio",
    "summary": "Comments containing suspicious links or sensitive terms are held until you approve or remove them.",
    "steps": [
      {
        "title": "Open Comments in Creator Studio",
        "description": "Go to Creator Studio > Community > Held for Review tab.",
        "keywords": [
          "Held for Review",
          "Moderation Queue"
        ]
      },
      {
        "title": "Approve, Delete, or Mark as Spam",
        "description": "Tap the checkmark to publish the comment or the trash icon to remove it permanently.",
        "keywords": [
          "Approve Comment",
          "Delete Spam"
        ]
      }
    ]
  },
  "art-comments-20": {
    "title": "Enabling or Disabling Comments on Specific Videos",
    "summary": "Creators can pause comments on an individual video or require approval before publishing.",
    "steps": [
      {
        "title": "Open Video Details in Studio",
        "description": "Select the target video in Creator Studio > Content and open Comments & Ratings.",
        "keywords": [
          "Disable Comments",
          "Strict Moderation"
        ]
      },
      {
        "title": "Select Comment Visibility Policy",
        "description": "Choose Allow All, Hold Potentially Inappropriate Comments, Hold All, or Disable Comments.",
        "keywords": [
          "Hold All",
          "Video Settings"
        ]
      }
    ]
  },
  "art-comments-21": {
    "title": "Sorting Comments by Top or Newest First",
    "summary": "Switch comment sorting to read top-voted discussions or monitor the freshest live reactions chronologically.",
    "steps": [
      {
        "title": "Tap Sort By in the Comment Header",
        "description": "Below the video player, tap the Sort icon beside the Comments heading.",
        "keywords": [
          "Sort Comments",
          "Top vs Newest"
        ]
      },
      {
        "title": "Choose Top Comments or Newest First",
        "description": "Select Newest First to view incoming comments in reverse chronological order.",
        "keywords": [
          "Chronological",
          "Top Discussions"
        ]
      }
    ]
  },
  "art-comments-22": {
    "title": "Creating and Sharing 5–60 Second Video Clips",
    "summary": "Turn funny moments or epic anime scenes into loopable 5–60 second shareable clips.",
    "steps": [
      {
        "title": "Tap the Scissors (Clip) Button Below the Player",
        "description": "While watching a video, scroll the action row beneath the title and tap Create Clip.",
        "keywords": [
          "Create Clip",
          "Epic Moment"
        ]
      },
      {
        "title": "Select Time Range, Add Title, and Share",
        "description": "Set a duration between 5 and 60 seconds, title your clip, and tap Share Clip.",
        "keywords": [
          "Clip Link",
          "60-Second Range"
        ]
      }
    ]
  },
  "art-comments-23": {
    "title": "How Like and Dislike Affect Recommendations",
    "summary": "Like and Dislike signals tune your Home recommendations while providing private creator feedback.",
    "steps": [
      {
        "title": "Tap Thumbs Up to Save to Liked Videos",
        "description": "Videos you like are automatically saved to your Liked Videos playlist in Library.",
        "keywords": [
          "Liked Videos",
          "Like Button"
        ]
      },
      {
        "title": "Dislike Counts Remain Private",
        "description": "Dislike counts remain private for creator evaluation in Studio and are hidden publicly.",
        "keywords": [
          "Private Feedback",
          "Dislike"
        ]
      }
    ]
  },
  "art-comments-24": {
    "title": "Managing Comment Reply and Community Activity Notifications",
    "summary": "Choose whether to receive alerts for replies, mentions, or community polls from subscribed channels.",
    "steps": [
      {
        "title": "Open App Notification Settings",
        "description": "Tap the bell icon, then tap the gear icon on the Notifications page.",
        "keywords": [
          "Reply Alerts",
          "Notification Bell"
        ]
      },
      {
        "title": "Toggle Notification Categories",
        "description": "Toggle Replies to my comments, Mentions, and Community Posts as desired.",
        "keywords": [
          "Mentions",
          "Community Posts"
        ]
      }
    ]
  },
  "art-comments-25": {
    "title": "Adding Custom Blocked Words for Live Chat Moderation",
    "summary": "Automatically filter external links, gambling spam, and profanity using channel-wide blocklists.",
    "steps": [
      {
        "title": "Open Blocked Words in Community Settings",
        "description": "Go to Creator Studio > Settings > Community > Automated Filters.",
        "keywords": [
          "Blocked Words",
          "Automated Filters"
        ]
      },
      {
        "title": "Separate Keywords by Commas and Enable Block Links",
        "description": "Enter comma-separated blocked terms and enable Block URLs in new comments.",
        "keywords": [
          "Block URLs",
          "Anti-Spam"
        ]
      }
    ]
  },
  "art-comments-26": {
    "title": "Requesting a Review If Your Comment Was Mistakenly Removed",
    "summary": "If a respectful anime comment was held due to false-positive keyword matching, you can submit it for review.",
    "steps": [
      {
        "title": "Check the Comment Removal Notice",
        "description": "Open the system notice regarding the held or removed comment and review the flagged part.",
        "keywords": [
          "Comment Review",
          "AI Filter"
        ]
      },
      {
        "title": "Submit a Text Appeal to Community Support",
        "description": "Use the Help Center contact form under Comments & Danmaku with a snippet of your message.",
        "keywords": [
          "Comment Appeal",
          "Help Center"
        ]
      }
    ]
  },
  "art-wallet-1": {
    "title": "Understanding My KuroCoin Digital Currency and Exchange Rate",
    "summary": "KuroCoin is KuroTube's official digital currency, fixed at 1 KuroCoin = Rp 1,000 (or $0.10) for creator support transactions.",
    "steps": [
      {
        "title": "Open My KuroCoin Wallet",
        "description": "Open the navigation Drawer or Sidebar and select My KuroCoin.",
        "keywords": [
          "My KuroCoin",
          "Exchange Rate"
        ]
      },
      {
        "title": "Monitor Active Balance and Monthly History",
        "description": "On the wallet dashboard, view Total KuroCoin, Withdrawable Balance, and Balance Under Review.",
        "keywords": [
          "Total KuroCoin",
          "Withdrawable Balance"
        ]
      }
    ]
  },
  "art-wallet-2": {
    "title": "How to Top Up KuroCoin Bundles from the Wallet Page",
    "summary": "Top up your KuroCoin balance with tiered bundles that include bonus coins for sending gifts and subscribing to VIP channels.",
    "steps": [
      {
        "title": "Tap Buy Coins in the Wallet",
        "description": "Open the My KuroCoin page and tap the Buy Coins button.",
        "keywords": [
          "Top Up",
          "Buy Coins"
        ]
      },
      {
        "title": "Choose Coin Bundle and Payment Method",
        "description": "Select your desired bundle, choose QRIS or an E-Wallet payment method, and confirm.",
        "keywords": [
          "Coin Bundle",
          "Bonus KuroCoin"
        ]
      }
    ]
  },
  "art-wallet-3": {
    "title": "Guide to Top-Up Payments Using Dynamic QRIS Codes",
    "summary": "KuroTube's Dynamic QRIS system generates a unique QR code per transaction compatible with Indonesian banking apps and e-wallets.",
    "steps": [
      {
        "title": "Choose QRIS at Checkout",
        "description": "In the Top Up payment modal, select QRIS to generate a dynamic QR code with the exact payable amount.",
        "keywords": [
          "Dynamic QRIS",
          "Scan QR"
        ]
      },
      {
        "title": "Scan or Save the QR Image Before Expiration",
        "description": "Scan the QR code using your mobile banking or e-wallet app within the displayed payment countdown.",
        "keywords": [
          "Mobile Banking",
          "Payment Window"
        ]
      }
    ]
  },
  "art-wallet-4": {
    "title": "How to Top Up Using GoPay Digital Wallet",
    "summary": "Complete KuroCoin top-ups quickly using the GoPay account linked on your Android phone.",
    "steps": [
      {
        "title": "Select GoPay from Payment Methods",
        "description": "On the KuroCoin checkout screen, choose GoPay and tap Continue to Payment.",
        "keywords": [
          "GoPay",
          "Instant Payment"
        ]
      },
      {
        "title": "Authorize with Your Gojek PIN",
        "description": "Confirm the invoice breakdown and enter your GoPay PIN until the transaction status updates to Completed.",
        "keywords": [
          "GoPay PIN",
          "Confirm Charge"
        ]
      }
    ]
  },
  "art-wallet-5": {
    "title": "How to Top Up Using DANA Digital Wallet",
    "summary": "Use your DANA balance or linked bank card inside DANA to buy KuroCoin bundles with zero hidden fees.",
    "steps": [
      {
        "title": "Choose DANA Payment Method",
        "description": "Tap DANA in the My KuroCoin payment selector.",
        "keywords": [
          "DANA",
          "Checkout"
        ]
      },
      {
        "title": "Verify Phone Number and DANA PIN",
        "description": "Follow the secure redirect to DANA checkout and confirm your PIN to receive coins instantly.",
        "keywords": [
          "DANA PIN",
          "Instant Coins"
        ]
      }
    ]
  },
  "art-wallet-6": {
    "title": "How to Top Up Using OVO Digital Wallet",
    "summary": "Pay for KuroCoin bundles using your OVO-registered phone number via OVO push notification approval.",
    "steps": [
      {
        "title": "Select OVO and Enter Registered Phone Number",
        "description": "Select OVO on the payment screen and enter the mobile number linked to your OVO account.",
        "keywords": [
          "OVO",
          "Push Notification"
        ]
      },
      {
        "title": "Approve Payment in the OVO App Within 60 Seconds",
        "description": "Open the incoming OVO push alert on your phone and tap Pay before the 60-second timer expires.",
        "keywords": [
          "Confirm OVO",
          "60 Seconds"
        ]
      }
    ]
  },
  "art-wallet-7": {
    "title": "How to Top Up Using ShopeePay and LinkAja",
    "summary": "Support your favorite anime creators seamlessly using your ShopeePay or LinkAja balance directly from the wallet.",
    "steps": [
      {
        "title": "Select ShopeePay or LinkAja Logo",
        "description": "In the KuroCoin Top Up form, tap ShopeePay or LinkAja and press Pay Now.",
        "keywords": [
          "ShopeePay",
          "LinkAja"
        ]
      },
      {
        "title": "Complete Payment in the Linked Wallet App",
        "description": "Enter your e-wallet security PIN and return to KuroTube to see your updated balance.",
        "keywords": [
          "Security PIN",
          "Balance Update"
        ]
      }
    ]
  },
  "art-wallet-8": {
    "title": "Sending Animated Gifts and Support Stickers During Live Streams",
    "summary": "Show direct appreciation to streamers and anime creators during live broadcasts with animated KuroCoin gifts.",
    "steps": [
      {
        "title": "Tap the Gift Box Icon in Live Chat",
        "description": "While watching a Live Stream or Premiere, tap the gift icon beside the live chat input.",
        "keywords": [
          "Animated Gift",
          "Live Chat"
        ]
      },
      {
        "title": "Pick a Gift and Confirm Send",
        "description": "Select a gift tier in KuroCoin and tap Send. A special animation plays on screen for everyone watching.",
        "keywords": [
          "Send Gift",
          "Creator Support"
        ]
      }
    ]
  },
  "art-wallet-9": {
    "title": "Sending Highlighted Super Danmaku Messages in Videos & Live",
    "summary": "Super Danmaku pins your question or shout-out to the top of chat with a vibrant highlighted background.",
    "steps": [
      {
        "title": "Choose Highlight Message in Support Menu",
        "description": "Tap the KuroCoin icon in the Live Chat bar and select Super Danmaku / Highlight Message.",
        "keywords": [
          "Super Danmaku",
          "Highlight Message"
        ]
      },
      {
        "title": "Write Message, Choose Color Tier, and Send",
        "description": "Higher KuroCoin tiers keep your highlighted message pinned at the top of chat for longer.",
        "keywords": [
          "Color Tier",
          "Pin Message"
        ]
      }
    ]
  },
  "art-wallet-10": {
    "title": "Subscribing to VIP Channel Memberships",
    "summary": "Unlock members-only videos, loyalty badges beside your name, and exclusive creator sticker packs through monthly memberships.",
    "steps": [
      {
        "title": "Tap the Join Button on a Channel Page",
        "description": "Visit your favorite creator's channel and tap Join next to the Subscribe button.",
        "keywords": [
          "VIP Membership",
          "Join Button"
        ]
      },
      {
        "title": "Select VIP Tier and Confirm with KuroCoin",
        "description": "Review each Tier's perks and confirm monthly billing using your KuroCoin balance.",
        "keywords": [
          "VIP Tier",
          "Members-Only Videos"
        ]
      }
    ]
  },
  "art-wallet-11": {
    "title": "Monetization Eligibility Requirements for KuroTube Creators",
    "summary": "Learn the subscriber thresholds, watch-hour targets, and policy requirements needed to enable KuroCoin monetization.",
    "steps": [
      {
        "title": "Meet the 1,000 Subscriber and Watch-Hour Threshold",
        "description": "Reach at least 1,000 subscribers along with 4,000 regular watch hours or 3 million KuroShorts views in 90 days.",
        "keywords": [
          "Monetization Requirements",
          "4,000 Watch Hours"
        ]
      },
      {
        "title": "Apply for Review in Studio Earn Tab",
        "description": "Enable 2FA, maintain zero active policy strikes, and tap Apply Now in the Studio Monetization tab.",
        "keywords": [
          "Monetization Review",
          "Creator Studio"
        ]
      }
    ]
  },
  "art-wallet-12": {
    "title": "Withdrawable Balance vs. Balance Under Review Explained",
    "summary": "Understand why newly received gifts or royalties temporarily show as Under Review before moving to Withdrawable Balance.",
    "steps": [
      {
        "title": "Check Balance Breakdown in My KuroCoin",
        "description": "Check the two main balance cards: Withdrawable KuroCoin and KuroCoin Under Review.",
        "keywords": [
          "Under Review",
          "Security Clearing"
        ]
      },
      {
        "title": "Wait for the 72-Hour Security Clearing Window",
        "description": "New creator earnings undergo anti-fraud verification for 1–3 business days before clearing into Withdrawable Balance.",
        "keywords": [
          "Royalty Verification",
          "Ready to Withdraw"
        ]
      }
    ]
  },
  "art-wallet-13": {
    "title": "Withdrawing KuroCoin Balance to a Local Bank Account",
    "summary": "Cash out your KuroCoin creator earnings directly into your bank account within 1 business day.",
    "prerequisites": "Withdrawable Balance meets the minimum payout threshold and KYC identity verification is complete.",
    "steps": [
      {
        "title": "Tap Withdraw in My KuroCoin",
        "description": "Open My KuroCoin and tap the Withdraw button.",
        "keywords": [
          "Withdrawal",
          "Cash Out"
        ]
      },
      {
        "title": "Enter Coin Amount and Destination Bank Account",
        "description": "Select your bank (BCA, Mandiri, BRI, BNI, etc.), enter an account registered under your own name, and confirm.",
        "keywords": [
          "Bank Account",
          "Payout Clearing"
        ]
      }
    ]
  },
  "art-wallet-14": {
    "title": "Withdrawing KuroCoin Balance to a Verified E-Wallet",
    "summary": "In addition to bank transfers, creators can cash out earnings directly to GoPay, DANA, or OVO.",
    "steps": [
      {
        "title": "Choose E-Wallet in the Withdrawal Form",
        "description": "On the My KuroCoin withdrawal screen, switch the payout method to E-Wallet.",
        "keywords": [
          "E-Wallet Payout",
          "GoPay DANA OVO"
        ]
      },
      {
        "title": "Verify Account Holder Phone Number",
        "description": "Ensure your e-wallet account is fully verified/upgraded so payout limits are not rejected.",
        "keywords": [
          "Verified Wallet",
          "Phone Number"
        ]
      }
    ]
  },
  "art-wallet-15": {
    "title": "Creator Identity Verification (KYC) Before First Payout",
    "summary": "Identity verification protects creator earnings against unauthorized withdrawals and complies with financial regulations.",
    "steps": [
      {
        "title": "Open the KYC Form in Wallet Settings",
        "description": "Go to My KuroCoin > Creator Identity Verification.",
        "keywords": [
          "Creator KYC",
          "Funds Security"
        ]
      },
      {
        "title": "Upload a Clear Government-Issued ID",
        "description": "Capture your ID card or passport in bright lighting along with a quick selfie check. Reviews complete within 24 hours.",
        "keywords": [
          "ID Verification",
          "Selfie Check"
        ]
      }
    ]
  },
  "art-wallet-16": {
    "title": "Viewing Monthly Transaction History and Official Invoices",
    "summary": "Track all incoming and outgoing KuroCoin activity by month and open digital invoices complete with order numbers.",
    "steps": [
      {
        "title": "Select a Month Under Monthly KuroCoin Summary",
        "description": "On the My KuroCoin page, tap the month selector or View All Months to inspect your complete ledger.",
        "keywords": [
          "Monthly History",
          "Income Filter"
        ]
      },
      {
        "title": "Tap Any Transaction Row to View Invoice",
        "description": "Tap any transaction row to open the Official Transaction Invoice modal with full order ID and status.",
        "keywords": [
          "Official Invoice",
          "Order Number"
        ]
      }
    ]
  },
  "art-wallet-17": {
    "title": "Resolving Pending KuroCoin Purchases or Missing Balance",
    "summary": "If your bank or e-wallet was debited but your KuroCoin balance hasn't updated yet, follow these sync checks.",
    "steps": [
      {
        "title": "Wait 5 Minutes and Refresh the Wallet Page",
        "description": "Reopen My KuroCoin and check whether the order number appears in your transaction history.",
        "keywords": [
          "Missing Balance",
          "Pending Order"
        ]
      },
      {
        "title": "Contact Support with Your Payment Receipt",
        "description": "If coins haven't arrived after 15 minutes, submit the order number and payment screenshot via Help Center.",
        "keywords": [
          "Payment Receipt",
          "Billing Support"
        ]
      }
    ]
  },
  "art-wallet-18": {
    "title": "Refund Policy and Unauthorized Transaction Disputes",
    "summary": "Learn which coin purchases qualify for refunds and how to report unauthorized account charges.",
    "steps": [
      {
        "title": "Confirm Coins Remain Unused",
        "description": "Refund requests may be filed within 48 hours of purchase provided the coin balance remains untouched.",
        "keywords": [
          "KuroCoin Refund",
          "48 Hours"
        ]
      },
      {
        "title": "Submit a Refund Ticket in Help Center",
        "description": "Include the Transaction ID and reason so our billing team can review refund eligibility.",
        "keywords": [
          "Transaction ID",
          "Billing Team"
        ]
      }
    ]
  },
  "art-wallet-19": {
    "title": "Understanding Minimum Payouts, Clearing Fees, and Withdrawal Taxes",
    "summary": "Review minimum withdrawal amounts and transparent clearing or bank fee breakdowns before initiating a payout.",
    "steps": [
      {
        "title": "Inspect the Summary Before Confirming Withdrawal",
        "description": "The Withdraw form clearly breaks down gross amount, clearing fee, and net payout before confirmation.",
        "keywords": [
          "Minimum Payout",
          "Clearing Fee"
        ]
      },
      {
        "title": "Meet the 50 KuroCoin Minimum Threshold",
        "description": "Ensure your Withdrawable Balance is at least 50 KuroCoin (Rp 50,000 / $5.00) to enable payout confirmation.",
        "keywords": [
          "50 KuroCoin",
          "Net Payout"
        ]
      }
    ]
  },
  "art-wallet-20": {
    "title": "Enabling a Dedicated Transaction Security PIN for My KuroCoin",
    "summary": "Add a 6-digit PIN requirement before sending high-value gifts, buying coins, or withdrawing creator payouts.",
    "steps": [
      {
        "title": "Open Wallet Security Settings",
        "description": "Tap the gear icon in My KuroCoin and select Set Wallet PIN.",
        "keywords": [
          "Wallet PIN",
          "Transaction Security"
        ]
      },
      {
        "title": "Set a Unique 6-Digit PIN",
        "description": "Choose a non-obvious 6-digit combination and avoid birthdates to keep your balance protected.",
        "keywords": [
          "6-Digit PIN",
          "Balance Protection"
        ]
      }
    ]
  },
  "art-wallet-21": {
    "title": "Understanding Ad Revenue Share and Fan Support Splits",
    "summary": "KuroTube offers creators a competitive revenue share across video ads, VIP memberships, and KuroCoin gifts.",
    "steps": [
      {
        "title": "Review Revenue Split Percentages in Studio",
        "description": "Open Creator Studio > Earn to inspect exact net revenue split ratios for each monetization stream.",
        "keywords": [
          "Revenue Share",
          "Ad Royalties"
        ]
      },
      {
        "title": "Monitor Daily Revenue Estimates",
        "description": "Estimated royalties update every 24 hours and finalize cleanly at the end of each calendar month.",
        "keywords": [
          "Monthly Reconciliation",
          "Net Earnings"
        ]
      }
    ]
  },
  "art-wallet-22": {
    "title": "Buying and Sending Exclusive Anime Sticker Packs from the Community Store",
    "summary": "Spend KuroCoin to unlock limited-edition anime sticker bundles usable across comment threads and live chats on KuroTube.",
    "steps": [
      {
        "title": "Open Sticker Catalog from the Sticker Picker",
        "description": "Tap the sticker icon in comments and press the cart (+) button to browse premium packs.",
        "keywords": [
          "Exclusive Stickers",
          "Community Store"
        ]
      },
      {
        "title": "Redeem with KuroCoin and Download Pack",
        "description": "Choose your favorite sticker pack, confirm the KuroCoin purchase, and start using them permanently.",
        "keywords": [
          "Sticker Bundle",
          "Redeem Coins"
        ]
      }
    ]
  },
  "art-wallet-23": {
    "title": "Managing Active VIP Memberships and Canceling Auto-Renewal",
    "summary": "Review all active channel memberships and turn off next-month auto-renewal anytime without penalty.",
    "steps": [
      {
        "title": "Open VIP Memberships in Your Wallet",
        "description": "Go to My KuroCoin > Active Memberships or open the Memberships tab on your Profile.",
        "keywords": [
          "Manage Memberships",
          "Auto-Renewal"
        ]
      },
      {
        "title": "Select Cancel Renewal",
        "description": "Tap the channel and choose Disable Auto-Renewal. Your VIP perks remain active through the end of the current billing cycle.",
        "keywords": [
          "Cancel VIP",
          "Billing Cycle"
        ]
      }
    ]
  },
  "art-wallet-24": {
    "title": "Switching Wallet Display Currency Between IDR and USD",
    "summary": "Estimated KuroCoin fiat equivalents automatically adapt to your app language and currency preference.",
    "steps": [
      {
        "title": "Check Rate Info in My KuroCoin",
        "description": "Tap the info (i) icon in the My KuroCoin header to view fixed equivalents of Rp 1,000 and $0.10 per coin.",
        "keywords": [
          "IDR USD Conversion",
          "Fixed Rate"
        ]
      },
      {
        "title": "Change Language or Currency Preference in Settings",
        "description": "Switch between English and Indonesian in Settings > Display & Language to update the primary display currency.",
        "keywords": [
          "Currency Format",
          "Region Settings"
        ]
      }
    ]
  },
  "art-wallet-25": {
    "title": "Claiming Seasonal Event Rewards and KuroCoin Bonus Vouchers",
    "summary": "Redeem official promo codes from KuroCon community events or creator giveaways to claim bonus KuroCoin.",
    "steps": [
      {
        "title": "Open Redeem Code in My KuroCoin",
        "description": "Scroll down My KuroCoin and tap Redeem Voucher Code.",
        "keywords": [
          "Voucher Code",
          "Event Bonus"
        ]
      },
      {
        "title": "Enter Official Promo Code and Claim",
        "description": "Enter the uppercase promo code accurately before the seasonal event window closes.",
        "keywords": [
          "KuroCon",
          "Claim Bonus"
        ]
      }
    ]
  },
  "art-wallet-26": {
    "title": "Recognizing Free KuroCoin Generator Scams and Phishing Links",
    "summary": "Protect your account by never entering passwords or OTP codes on third-party sites promising free KuroCoin.",
    "steps": [
      {
        "title": "Beware of Generator Sites and Suspicious DMs",
        "description": "KuroTeam never distributes KuroCoin through external websites asking for your login credentials or verification deposits.",
        "keywords": [
          "Anti-Phishing",
          "Coin Scam"
        ]
      },
      {
        "title": "Report Scam Accounts to Security",
        "description": "Immediately report spam comments promoting coin generators and change your password if you opened any suspicious link.",
        "keywords": [
          "Phishing Report",
          "Wallet Security"
        ]
      }
    ]
  },
  "art-library-1": {
    "title": "How to Create a New Anime Playlist and Add Videos",
    "summary": "Organize opening themes, favorite episodes, or animation tutorials into neat themed playlists.",
    "steps": [
      {
        "title": "Tap Save on the Player or Video Card",
        "description": "Choose the Save / Add to Playlist icon below the player or inside a video card three-dot menu.",
        "keywords": [
          "Create Playlist",
          "Save Video"
        ]
      },
      {
        "title": "Tap + New Playlist and Enter a Title",
        "description": "Enter a playlist name, pick a privacy level (Public, Unlisted, or Private), and tap Create.",
        "keywords": [
          "New Playlist",
          "Playlist Privacy"
        ]
      }
    ]
  },
  "art-library-2": {
    "title": "Reordering Playlist Videos and Setting a Custom Cover Thumbnail",
    "summary": "Order episodes sequentially or set your best video frame as the playlist cover thumbnail.",
    "steps": [
      {
        "title": "Open Playlist Details in Library",
        "description": "Go to Playlists from the sidebar and open the playlist you wish to edit.",
        "keywords": [
          "Video Order",
          "Playlist Details"
        ]
      },
      {
        "title": "Drag Handles Beside Videos to Reorder",
        "description": "Press and drag the two-line handle beside any item to reorder, or select Set as Playlist Thumbnail from the three-dot menu.",
        "keywords": [
          "Drag and Drop",
          "Playlist Thumbnail"
        ]
      }
    ]
  },
  "art-library-3": {
    "title": "Inviting Friends to Co-Manage a Collaborative Playlist",
    "summary": "Collaborative playlists allow multiple users to add music videos or anime recommendations to the same shared list.",
    "steps": [
      {
        "title": "Open Edit Playlist Settings and Enable Collaboration",
        "description": "Tap the pencil icon on your playlist and open Collaborators.",
        "keywords": [
          "Collaborative Playlist",
          "Invite Friends"
        ]
      },
      {
        "title": "Share the Collaborator Invite Link",
        "description": "Toggle Collaborators Can Add Videos on and copy the invite link to send to friends.",
        "keywords": [
          "Invite Link",
          "Collaborators"
        ]
      }
    ]
  },
  "art-library-4": {
    "title": "Using Watch Later to Save Videos for Your Queue",
    "summary": "Quickly bookmark interesting videos on Home to Watch Later so you do not lose track of them when busy.",
    "steps": [
      {
        "title": "Tap the Clock Icon or Three-Dot Menu",
        "description": "Open the three-dot menu on any video card and choose Save to Watch Later.",
        "keywords": [
          "Watch Later",
          "Save Queue"
        ]
      },
      {
        "title": "Clear Watched Videos",
        "description": "Open Watch Later and select Remove Watched Videos to keep your queue tidy.",
        "keywords": [
          "Remove Watched",
          "Watch Queue"
        ]
      }
    ]
  },
  "art-library-5": {
    "title": "Resuming Playback Automatically From Where You Left Off",
    "summary": "KuroTube remembers your last playback timestamp so videos resume right where you left off when reopened.",
    "steps": [
      {
        "title": "Check the Progress Bar on Video Thumbnails",
        "description": "Partially watched videos display a cyan progress bar along the bottom edge of the thumbnail.",
        "keywords": [
          "Resume Playback",
          "Last Position"
        ]
      },
      {
        "title": "Tap the Video to Resume Automatically",
        "description": "Reopen the video from Home or History to pick up immediately from the saved timestamp.",
        "keywords": [
          "Progress Bar",
          "Resume"
        ]
      }
    ]
  },
  "art-library-6": {
    "title": "Managing Your Liked Videos List and Filtering by Category",
    "summary": "Revisit every anime MV, OST, or review you liked in one organized library page.",
    "steps": [
      {
        "title": "Open Liked Videos in Library",
        "description": "Tap Liked Videos in the Sidebar or Navigation Drawer.",
        "keywords": [
          "Liked Videos",
          "Library"
        ]
      },
      {
        "title": "Play All Sequentially or Shuffle",
        "description": "Tap Play All or Shuffle to play through your favorites continuously.",
        "keywords": [
          "Play All",
          "Shuffle"
        ]
      }
    ]
  },
  "art-library-7": {
    "title": "Downloading an Entire Playlist Offline for Long Trips",
    "summary": "Save time before flights or train rides by downloading an entire playlist of episodes in a single tap.",
    "steps": [
      {
        "title": "Open the Playlist to Download",
        "description": "Open any playlist detail page containing offline-eligible videos.",
        "keywords": [
          "Download Playlist",
          "Travel"
        ]
      },
      {
        "title": "Tap Download in the Playlist Header",
        "description": "Tap the downward arrow icon at the top of the playlist and pick your preferred resolution.",
        "keywords": [
          "Offline Resolution",
          "Batch Download"
        ]
      }
    ]
  },
  "art-library-8": {
    "title": "Restricting Offline Downloads to Wi-Fi Only",
    "summary": "Prevent large episode downloads from draining cellular data by limiting downloads to Wi-Fi networks.",
    "steps": [
      {
        "title": "Open App Download Settings",
        "description": "Go to Profile > Downloads and tap the Gear icon in the top right.",
        "keywords": [
          "Wi-Fi Only",
          "Download Settings"
        ]
      },
      {
        "title": "Enable Download over Wi-Fi Only",
        "description": "Switch on Download over Wi-Fi Only so queues pause automatically on cellular data.",
        "keywords": [
          "Auto Pause",
          "Save Data"
        ]
      }
    ]
  },
  "art-library-9": {
    "title": "Using Smart Downloads Tailored to Your Interests",
    "summary": "Smart Downloads automatically saves upcoming episodes or curated picks while charging on Wi-Fi.",
    "steps": [
      {
        "title": "Enable Smart Downloads in Downloads",
        "description": "Open Downloads > Settings and turn on Smart Downloads.",
        "keywords": [
          "Smart Downloads",
          "Automatic"
        ]
      },
      {
        "title": "Set a Maximum Storage Cap",
        "description": "Set a storage cap (such as 2 GB or 5 GB) so your device storage never fills up unexpectedly.",
        "keywords": [
          "Storage Cap",
          "Device Storage"
        ]
      }
    ]
  },
  "art-library-10": {
    "title": "Renewing Offline Video Licenses After 30 Days",
    "summary": "Offline saved videos require a brief internet check every 30 days to verify license validity.",
    "steps": [
      {
        "title": "Connect to an Active Internet Connection",
        "description": "Connect your phone to Wi-Fi or mobile data for a few seconds and launch KuroTube.",
        "keywords": [
          "Offline License",
          "30 Days"
        ]
      },
      {
        "title": "Open Downloads for Automatic Renewal",
        "description": "Your downloads list automatically refreshes offline playback certificates for another 30 days.",
        "keywords": [
          "Renew Certificate",
          "Downloads"
        ]
      }
    ]
  },
  "art-library-11": {
    "title": "Deleting Specific Downloaded Videos or Freeing Offline Storage",
    "summary": "Free up Android storage space by removing downloaded videos you have already finished watching.",
    "steps": [
      {
        "title": "Open the Downloads Page",
        "description": "Go to Profile > Downloads to view the file size of each saved video.",
        "keywords": [
          "Delete Download",
          "Free Storage"
        ]
      },
      {
        "title": "Tap Three Dots and Choose Remove from Downloads",
        "description": "You can also tap Delete All Downloads in Download Settings to clear all saved files at once.",
        "keywords": [
          "File Size",
          "Delete All"
        ]
      }
    ]
  },
  "art-library-12": {
    "title": "Choosing Standard vs. HD Quality for Offline Downloads",
    "summary": "Balance download file size against available device storage before saving videos offline.",
    "steps": [
      {
        "title": "Open Download Quality Settings",
        "description": "Go to Downloads > Settings > Download Quality.",
        "keywords": [
          "Download Quality",
          "480p vs 720p"
        ]
      },
      {
        "title": "Select Ask Each Time or Set a Default Quality",
        "description": "Choose 480p for compact files (~120 MB per episode) or 720p/1080p for crisp HD playback.",
        "keywords": [
          "Compact Size",
          "Ask Each Time"
        ]
      }
    ]
  },
  "art-library-13": {
    "title": "Managing Subscribed Channels and Release Bell Notifications",
    "summary": "Manage the anime channels you follow and pick which ones send instant bell alerts on new uploads.",
    "steps": [
      {
        "title": "Open Subscriptions and Tap All",
        "description": "Open Subscriptions and tap All or Manage at the top right of your channel row.",
        "keywords": [
          "Subscriptions",
          "Bell Notification"
        ]
      },
      {
        "title": "Pick All, Personalized, or None on the Bell Icon",
        "description": "Tap the bell icon beside each channel to customize instant upload notifications.",
        "keywords": [
          "All Notifications",
          "Manage Channels"
        ]
      }
    ]
  },
  "art-library-14": {
    "title": "Filtering the Subscriptions Feed by Long Videos, Shorts, or Live",
    "summary": "Use filter chips on Subscriptions to focus on full episodes without mixing in short clips.",
    "steps": [
      {
        "title": "Open the Subscriptions Page",
        "description": "Tap Subscriptions in main navigation.",
        "keywords": [
          "Subscriptions Filter",
          "Long Videos"
        ]
      },
      {
        "title": "Tap a Filter Chip Above the Video Feed",
        "description": "Pick Today, Continue Watching, Unwatched, Live, or Posts.",
        "keywords": [
          "Unwatched",
          "Filter Chips"
        ]
      }
    ]
  },
  "art-library-15": {
    "title": "Removing a Single Video from Watch History Without Clearing Everything",
    "summary": "Remove accidentally clicked videos so they do not influence your Home anime recommendations.",
    "steps": [
      {
        "title": "Open Watch History",
        "description": "Open Profile or the sidebar and select History.",
        "keywords": [
          "Remove History",
          "Single Item"
        ]
      },
      {
        "title": "Tap Three Dots and Choose Remove from Watch History",
        "description": "The video is immediately removed from your history and excluded from future recommendations.",
        "keywords": [
          "Clean Recommendations",
          "Three-Dot Menu"
        ]
      }
    ]
  },
  "art-library-16": {
    "title": "Enabling Watch Break Reminders",
    "summary": "Protect your eyes during late-night anime marathons with automatic break prompts at chosen intervals.",
    "steps": [
      {
        "title": "Open Time Watched Settings in Profile",
        "description": "Go to Settings > Display & App > Remind Me to Take a Break.",
        "keywords": [
          "Watch Break",
          "Eye Health"
        ]
      },
      {
        "title": "Set the Break Reminder Frequency",
        "description": "Choose every 30, 60, or 90 minutes. Playback gently pauses to show a break reminder.",
        "keywords": [
          "Break Interval",
          "Healthy Marathon"
        ]
      }
    ]
  },
  "art-library-17": {
    "title": "Scheduling a Bedtime Reminder",
    "summary": "Set bedtime start and end times so KuroTube reminds you to wrap up late-night viewing.",
    "steps": [
      {
        "title": "Open Bedtime Reminder Settings",
        "description": "Go to Settings > Display & App > Remind Me When It Is Bedtime.",
        "keywords": [
          "Bedtime Reminder",
          "Sleep Schedule"
        ]
      },
      {
        "title": "Set Start Time and Wait Until Video Finishes",
        "description": "Enter your sleep hours and enable Wait until video finishes before displaying the reminder.",
        "keywords": [
          "Wait Until Finish",
          "Bedtime Hours"
        ]
      }
    ]
  },
  "art-library-18": {
    "title": "Adding a Single Video to Multiple Playlists at Once",
    "summary": "Assign one video to Favorite Music and Animation References simultaneously from a single dialog.",
    "steps": [
      {
        "title": "Open Save to Playlist Dialog",
        "description": "Tap Save below the player or in a video card menu.",
        "keywords": [
          "Multi-Playlist",
          "Checkboxes"
        ]
      },
      {
        "title": "Check All Target Playlists",
        "description": "Select the checkboxes beside every playlist you want, then close the modal.",
        "keywords": [
          "Select Playlists",
          "Quick Save"
        ]
      }
    ]
  },
  "art-library-19": {
    "title": "Searching for a Specific Video Inside a Long Watch History",
    "summary": "Find videos you watched weeks ago without manually scrolling through hundreds of entries.",
    "steps": [
      {
        "title": "Open History and Tap the Search History Bar",
        "description": "Go to History and tap Search watch history at the top.",
        "keywords": [
          "Search History",
          "Date Filter"
        ]
      },
      {
        "title": "Type Anime Title or Creator Keywords",
        "description": "The list filters dynamically to show matching past videos.",
        "keywords": [
          "History Keywords",
          "Find Video"
        ]
      }
    ]
  },
  "art-library-20": {
    "title": "Sharing Public Playlists to Communities and Social Media",
    "summary": "Share your curated list of best anime opening themes with friends via a single clean playlist link.",
    "steps": [
      {
        "title": "Set Playlist Privacy to Public or Unlisted",
        "description": "Open your playlist and verify it is not set to Private so others can view it.",
        "keywords": [
          "Share Playlist",
          "Public"
        ]
      },
      {
        "title": "Tap Share in the Playlist Header",
        "description": "Tap the Share icon and copy the link or send directly to messaging apps.",
        "keywords": [
          "Copy Link",
          "Anime Curation"
        ]
      }
    ]
  },
  "art-library-21": {
    "title": "Saving Another Creator’s Playlist to Your Library",
    "summary": "Follow curated playlists from other channels so new episodes appear automatically in your Library.",
    "steps": [
      {
        "title": "Open the Playlist on the Creator’s Channel",
        "description": "Select the Playlists tab on any channel page and open the playlist you want.",
        "keywords": [
          "Save External Playlist",
          "Library"
        ]
      },
      {
        "title": "Tap Add (+) Save to Library",
        "description": "Tap Save Playlist so it remains accessible in your Library menu.",
        "keywords": [
          "Library",
          "Auto Update"
        ]
      }
    ]
  },
  "art-library-22": {
    "title": "Fixing Offline Downloads Stuck at 0% or Paused",
    "summary": "If download queues stall despite an active connection, refresh the queue and check device storage and Wi-Fi settings.",
    "steps": [
      {
        "title": "Check Wi-Fi Only Settings and Free Storage",
        "description": "Make sure Wi-Fi Only is not blocking cellular downloads and verify at least 500 MB free space.",
        "keywords": [
          "Stalled Queue",
          "Download 0%"
        ]
      },
      {
        "title": "Pause and Resume the Download Queue",
        "description": "Tap the stalled item in Downloads, select Pause then Resume, or remove and re-download.",
        "keywords": [
          "Pause and Resume",
          "Re-download"
        ]
      }
    ]
  },
  "art-library-23": {
    "title": "Using the Time Watched Card to Track Viewing Activity",
    "summary": "View daily and weekly total watch duration metrics directly from your Profile menu.",
    "steps": [
      {
        "title": "Open Time Watched in the Profile Tab",
        "description": "Open the Profile tab and select Time Watched.",
        "keywords": [
          "Time Watched",
          "Daily Stats"
        ]
      },
      {
        "title": "Review the Last 7 Days Chart",
        "description": "Check your daily average watch minutes and adjust break reminders from the same screen.",
        "keywords": [
          "Weekly Chart",
          "Time Control"
        ]
      }
    ]
  },
  "art-library-24": {
    "title": "Accessing Local Downloads Quickly While Completely Offline",
    "summary": "Use quick shortcuts to reach your Downloads page even when your device has zero network connectivity.",
    "steps": [
      {
        "title": "Open KuroTube While Offline",
        "description": "When disconnected, the app shows an Offline banner with a direct shortcut button to Downloads.",
        "keywords": [
          "Airplane Mode",
          "Offline Shortcut"
        ]
      },
      {
        "title": "Tap Open Downloads",
        "description": "Pick any saved video to play immediately with HD quality and local subtitles.",
        "keywords": [
          "Play Offline",
          "Local Subtitles"
        ]
      }
    ]
  },
  "art-security-1": {
    "title": "How to Enable Two-Step Verification (2FA) with OTP",
    "summary": "Two-step verification protects your KuroTube account from unauthorized access by requiring an OTP code whenever signing in from a new device.",
    "prerequisites": "An authenticator app (Google Authenticator / Microsoft Authenticator) or an active mobile phone number.",
    "notes": "Store your emergency Backup Codes in a safe place in case you ever lose access to your device.",
    "steps": [
      {
        "title": "Open Privacy & Security Menu",
        "description": "Go to Settings > Account Security > Two-Step Verification.",
        "keywords": [
          "Settings",
          "Account Security",
          "2-Step Verification"
        ]
      },
      {
        "title": "Link Your Authenticator App",
        "description": "Scan the secret QR code or enter the setup key into your authenticator app.",
        "keywords": [
          "Secret QR Code",
          "Google Authenticator"
        ]
      },
      {
        "title": "Verify Your First 6-Digit Code",
        "description": "Enter the 6-digit code displayed in your authenticator app to confirm account protection activation.",
        "keywords": [
          "6-Digit OTP",
          "Confirm Activation"
        ]
      }
    ]
  },
  "art-security-2": {
    "title": "Managing Watch History, Search History, and Playlist Privacy",
    "summary": "KuroTube gives you complete control over your browsing history data to keep your personal anime watch activity private.",
    "notes": "Clearing your watch history resets personalized video recommendations on your Home feed.",
    "steps": [
      {
        "title": "Open History Settings",
        "description": "Open Watch History from your profile, then tap the Options button in the top-right corner.",
        "keywords": [
          "Watch History",
          "Options"
        ]
      },
      {
        "title": "Pause or Clear History",
        "description": "Select Pause Watch History to watch without recording entries, or Clear All History to wipe your viewing log.",
        "keywords": [
          "Pause History",
          "Clear All History"
        ]
      }
    ]
  },
  "art-security-3": {
    "title": "Managing Android Device Permissions (Camera, Microphone, and Storage)",
    "summary": "KuroTube adheres to the Least Privilege principle, requesting only permissions strictly required for specific user features.",
    "notes": "You can revoke optional permissions anytime without affecting core anime video playback in KuroTube.",
    "steps": [
      {
        "title": "Open App Permissions Settings",
        "description": "Go to Settings > App Permissions inside KuroTube, or open Android System Settings > Apps > KuroTube > Permissions.",
        "keywords": [
          "App Permissions",
          "System Settings"
        ]
      },
      {
        "title": "Manage Camera and Microphone Access",
        "description": "Camera and Microphone permissions are only needed when recording uploads in Creator Studio, taking a profile photo, or using Voice Search.",
        "keywords": [
          "Camera Permission",
          "Microphone Permission",
          "Creator Studio"
        ]
      },
      {
        "title": "Manage Media and Storage Access",
        "description": "Storage access is used solely for saving offline downloads and exporting user-requested captures.",
        "keywords": [
          "Storage Permission",
          "Offline Downloads"
        ]
      }
    ]
  },
  "art-security-4": {
    "title": "Monitoring and Ending Active Login Sessions on Other Devices",
    "summary": "Inspect every phone, tablet, or browser currently signed in to your account and revoke unfamiliar devices immediately.",
    "steps": [
      {
        "title": "Open Active Sessions List in Settings",
        "description": "Go to Settings > Account & Security and scroll to the Devices & Active Sessions panel.",
        "keywords": [
          "Active Sessions",
          "Unfamiliar Device"
        ]
      },
      {
        "title": "Tap Sign Out on Any Unrecognized Device",
        "description": "Tap the Logout/Remove icon next to any suspicious device, then update your account password right away.",
        "keywords": [
          "End Session",
          "Change Password"
        ]
      }
    ]
  },
  "art-security-5": {
    "title": "Using 2FA Backup Codes If You Lose Your Phone",
    "summary": "Sign in to your account even if your authenticator device is lost or broken by entering a single-use 8-digit backup recovery code.",
    "steps": [
      {
        "title": "Select Try Another Way on the OTP Screen",
        "description": "When prompted for a 6-digit 2FA code, tap the Use Emergency Backup Code link.",
        "keywords": [
          "Backup Codes",
          "Lost OTP"
        ]
      },
      {
        "title": "Enter One of Your Saved Backup Codes",
        "description": "Enter an unused backup code, then generate a fresh set inside Security Settings immediately.",
        "keywords": [
          "Emergency Code",
          "Generate New Codes"
        ]
      }
    ]
  },
  "art-security-6": {
    "title": "Turning On Incognito Mode While Watching",
    "summary": "Browse and watch videos without leaving traces in your watch history, search history, or recommendation profile.",
    "steps": [
      {
        "title": "Open Account Menu or Profile Tab",
        "description": "Tap your profile avatar and select Turn On Incognito Mode.",
        "keywords": [
          "Incognito Mode",
          "Private Browsing"
        ]
      },
      {
        "title": "Turn Off Incognito Mode When Done",
        "description": "The incognito hat icon stays visible in the top bar while active. Tap it anytime to end the private session.",
        "keywords": [
          "No History Trace",
          "Private Session"
        ]
      }
    ]
  },
  "art-security-7": {
    "title": "Setting Privacy for Subscriptions, Liked Videos, and Saved Playlists",
    "summary": "Hide your subscribed channels and favorite playlists so only you can view them.",
    "steps": [
      {
        "title": "Open Privacy & Data in Settings",
        "description": "Go to Settings > Privacy & Data and find the Public Visibility toggles.",
        "keywords": [
          "Subscription Privacy",
          "Private Playlists"
        ]
      },
      {
        "title": "Enable Keep My Lists Private Toggles",
        "description": "Toggle on Keep all my subscriptions private, Keep liked videos private, and Keep saved playlists private.",
        "keywords": [
          "Privacy Toggles",
          "Hide Lists"
        ]
      }
    ]
  },
  "art-security-8": {
    "title": "Enabling Restricted Mode for Family Viewing",
    "summary": "Filter out mature themes, intense violence, and sensitive comments when sharing your device with kids or family.",
    "steps": [
      {
        "title": "Go to Settings > Privacy & Data",
        "description": "Open Settings and look for the Restricted Mode option.",
        "keywords": [
          "Restricted Mode",
          "Family Safe"
        ]
      },
      {
        "title": "Turn On Restricted Mode and Lock with PIN",
        "description": "Turn on the Restricted Mode switch. You can also lock this setting on the device so it cannot be casually disabled.",
        "keywords": [
          "Content Filter",
          "PIN Lock"
        ]
      }
    ]
  },
  "art-security-9": {
    "title": "Managing Microphone Permission Exclusively for Voice Search",
    "summary": "KuroTube activates the microphone only when you press the Voice Search mic button and never records audio in the background.",
    "steps": [
      {
        "title": "Grant Microphone Permission When Prompted",
        "description": "The first time you tap the mic icon in the search bar, choose \"While using the app\" on the Android permission prompt.",
        "keywords": [
          "Microphone Permission",
          "Voice Search"
        ]
      },
      {
        "title": "Review or Revoke Permission Anytime",
        "description": "If previously denied, tap Open App Settings in the prompt or go through Settings > Privacy.",
        "keywords": [
          "Revoke Permission",
          "Android Permission"
        ]
      }
    ]
  },
  "art-security-10": {
    "title": "Using Android Photo Picker Without Broad Storage Permissions",
    "summary": "When picking profile avatars or screenshot attachments, KuroTube uses Android's built-in Photo Picker so the app only accesses the image you select.",
    "steps": [
      {
        "title": "Tap Image Upload in Profile or Help Center",
        "description": "Tap your profile avatar while editing or the screenshot upload box in a support ticket.",
        "keywords": [
          "Photo Picker",
          "Media Privacy"
        ]
      },
      {
        "title": "Select an Image from Android System Picker",
        "description": "Only the chosen photo is shared with the app without granting access to your entire gallery.",
        "keywords": [
          "Least Privilege",
          "Gallery Security"
        ]
      }
    ]
  },
  "art-security-11": {
    "title": "Handling Sign-In Alerts from Unknown Locations or Devices",
    "summary": "Emergency steps to take right away if you receive a security alert about a sign-in from a device you don't recognize.",
    "steps": [
      {
        "title": "Click Not Me in the Security Alert Email",
        "description": "Open the KuroTeam Security alert email and tap Secure My Account.",
        "keywords": [
          "Suspicious Login",
          "Secure Account"
        ]
      },
      {
        "title": "Revoke All Sessions, Change Password, and Verify 2FA",
        "description": "Set a new password, end all active device sessions in Settings, and review your authenticator setup.",
        "keywords": [
          "Revoke Sessions",
          "Verify 2FA"
        ]
      }
    ]
  },
  "art-security-12": {
    "title": "Reporting Channel Impersonation or Creator Identity Theft",
    "summary": "Report fake accounts pretending to use your channel name, avatar, and uploads to mislead viewers.",
    "steps": [
      {
        "title": "Open the Impersonator Channel and Tap Three Dots",
        "description": "Navigate to the impersonator's channel profile and choose Report User.",
        "keywords": [
          "Impersonation",
          "Fake Account"
        ]
      },
      {
        "title": "Choose Impersonation and Include Original Channel URL",
        "description": "Include your official channel URL so moderators can verify ownership and act against the fake account.",
        "keywords": [
          "Verify Ownership",
          "Impersonation Report"
        ]
      }
    ]
  },
  "art-security-13": {
    "title": "Requesting Video Removal for Privacy Violations or Doxxing",
    "summary": "If someone's video exposes your sensitive personal details without consent (home address, phone number, or face), file a privacy removal request.",
    "steps": [
      {
        "title": "Note Video URL and Violation Timestamps",
        "description": "Copy the video link and the exact timestamp range where your private information appears.",
        "keywords": [
          "Anti-Doxxing",
          "Privacy Violation"
        ]
      },
      {
        "title": "Submit Privacy Complaint via Help Center",
        "description": "Select Security & Privacy in the Contact Us form and specify which segments must be blurred or removed.",
        "keywords": [
          "Remove Personal Info",
          "Privacy Complaint"
        ]
      }
    ]
  },
  "art-security-14": {
    "title": "Verifying Authentic Official Emails from KuroTeam Security",
    "summary": "Confirm that password reset messages or account notices truly originate from KuroTube's official domain before clicking any link.",
    "steps": [
      {
        "title": "Check Full Sender Address and SPF/DKIM Verification",
        "description": "Official KuroTube emails are always sent from verified domains and will never ask for your password.",
        "keywords": [
          "Email Authenticity",
          "Official Domain"
        ]
      },
      {
        "title": "Check In-App Security Center When Unsure",
        "description": "Avoid clicking suspicious links; open Settings directly inside the app to verify account status.",
        "keywords": [
          "Anti-Phishing",
          "Account Status"
        ]
      }
    ]
  },
  "art-security-15": {
    "title": "Managing Optional Regional Location Preferences",
    "summary": "Location permission is strictly optional and only used if you enable regional trend discovery and localized payment methods.",
    "steps": [
      {
        "title": "Review Location Request in Permission Settings",
        "description": "Go to Settings > Privacy & Data > App Permissions and inspect Location status.",
        "keywords": [
          "Location Permission",
          "Regional Trends"
        ]
      },
      {
        "title": "Select Content Region Manually Without GPS",
        "description": "You can always select your content region manually in Settings without granting device GPS access.",
        "keywords": [
          "Manual Region",
          "No GPS Needed"
        ]
      }
    ]
  },
  "art-security-16": {
    "title": "Managing Local Device Storage (LocalStorage & IndexedDB)",
    "summary": "Learn what data is stored locally on your device and how to clear it anytime for complete privacy.",
    "steps": [
      {
        "title": "Understand What Data Is Stored Locally",
        "description": "Local storage holds theme preferences, playback resume timestamps, and profile caches so the app opens fast offline.",
        "keywords": [
          "IndexedDB",
          "Local Data"
        ]
      },
      {
        "title": "Clear Local Browsing Data in Settings",
        "description": "Open Settings > Storage & Data and choose Clear Local Data to reset WebView/browser session storage.",
        "keywords": [
          "Clear Data",
          "WebView"
        ]
      }
    ]
  },
  "art-security-17": {
    "title": "Protecting Kids with Parental Controls",
    "summary": "Combine Restricted Mode, history pause, and PIN locks to keep kid-friendly anime viewing safe.",
    "steps": [
      {
        "title": "Enable Restricted Mode and Device Lock",
        "description": "Go to Settings > Privacy & Data, enable Restricted Mode, and lock it with device verification.",
        "keywords": [
          "Parental Control",
          "Kid Friendly"
        ]
      },
      {
        "title": "Disable Autoplay and Set Daily Screen Limits",
        "description": "Turn off Autoplay and set a Break Reminder every 30 minutes to manage daily screen time.",
        "keywords": [
          "Screen Time",
          "Daily Limit"
        ]
      }
    ]
  },
  "art-security-18": {
    "title": "Disabling Personalized Ads Based on Watch History",
    "summary": "Configure your privacy settings so promotional recommendations never rely on your personal search or watch history.",
    "steps": [
      {
        "title": "Open Settings > Privacy & Data",
        "description": "Scroll to the Personalization & Analytics section on the Privacy & Data page.",
        "keywords": [
          "Ad Personalization",
          "Data Privacy"
        ]
      },
      {
        "title": "Turn Off Promotional Personalization",
        "description": "Toggle the switch Off to receive only generic promotions with zero interest tracking.",
        "keywords": [
          "Disable Tracking",
          "Privacy"
        ]
      }
    ]
  },
  "art-security-19": {
    "title": "Evaluating Safety of External Links in Creator Video Descriptions",
    "summary": "KuroTube shows an interstitial warning screen whenever you tap potentially risky external links in descriptions or comments.",
    "steps": [
      {
        "title": "Inspect Target Domain on the Link Confirmation Screen",
        "description": "When tapping an external URL, check the full destination domain shown in KuroTube's redirect prompt.",
        "keywords": [
          "External Link",
          "Warning Dialog"
        ]
      },
      {
        "title": "Cancel If the Domain Looks Unfamiliar or Mimics Official Sites",
        "description": "Tap Return to KuroTube if the destination uses lookalike spelling or a suspicious domain extension.",
        "keywords": [
          "Prevent Malware",
          "Spoofed URL"
        ]
      }
    ]
  },
  "art-security-20": {
    "title": "Reviewing Account Security Activity Logs for the Last 30 Days",
    "summary": "Audit password changes, email link updates, and sensitive sign-in events over the past month.",
    "steps": [
      {
        "title": "Go to Settings > Account & Security",
        "description": "Open Recent Security Activity under the Account & Security tab.",
        "keywords": [
          "Security Log",
          "Account Audit"
        ]
      },
      {
        "title": "Check Timestamp, Device Type, and Action",
        "description": "Verify that every logged security event matches your own actions.",
        "keywords": [
          "Security Events",
          "Login History"
        ]
      }
    ]
  },
  "art-security-21": {
    "title": "Submitting an Official Copyright Removal Notice (DMCA Takedown)",
    "summary": "Rights holders can submit a formal takedown notice if their original video work was re-uploaded in full without authorization.",
    "steps": [
      {
        "title": "Prepare Proof of Original Ownership",
        "description": "Record your original video URL, the infringing re-upload URL, and supporting copyright documentation.",
        "keywords": [
          "DMCA Takedown",
          "Copyright"
        ]
      },
      {
        "title": "Submit the Copyright Infringement Form",
        "description": "Use Report on the video > Infringes My Rights > Copyright Issue so our legal team can review it.",
        "keywords": [
          "Legal Team",
          "Re-upload"
        ]
      }
    ]
  },
  "art-security-22": {
    "title": "Protecting Creator Accounts Against Hijacking",
    "summary": "Follow this advanced security checklist for channels with large subscriber bases and active KuroCoin balances.",
    "steps": [
      {
        "title": "Require App-Based 2FA Instead of SMS",
        "description": "Authenticator apps are far more resilient against SIM-swapping attacks than SMS OTP.",
        "keywords": [
          "Anti-Hijacking",
          "Authenticator App"
        ]
      },
      {
        "title": "Use a Separate Dedicated Email for Studio Management",
        "description": "Never list your primary sign-in email as your public business inquiry email on your channel page.",
        "keywords": [
          "Business Email",
          "Creator Security"
        ]
      }
    ]
  },
  "art-security-23": {
    "title": "Clearing Search History Automatically and Manually",
    "summary": "Remove past keyword suggestions you typed into the KuroTube search bar.",
    "steps": [
      {
        "title": "Tap the Search Bar to View Recent Queries",
        "description": "Tap the Search box at the top of the screen and long-press any recent keyword to remove it individually.",
        "keywords": [
          "Search History",
          "Remove Keyword"
        ]
      },
      {
        "title": "Clear All Search History in Settings",
        "description": "Go to Settings > Privacy & Data and tap Clear Search History to wipe the entire log instantly.",
        "keywords": [
          "Clear Search",
          "Search Log"
        ]
      }
    ]
  },
  "art-security-24": {
    "title": "Understanding Data Encryption and Connection Security in KuroTube",
    "summary": "All authentication traffic, KuroCoin transactions, and support messages are encrypted using modern TLS protocols.",
    "steps": [
      {
        "title": "Encrypted Login & Payment Sessions",
        "description": "Password credentials are never stored in plain text and all token exchanges occur over encrypted channels.",
        "keywords": [
          "TLS Encryption",
          "Password Hashing"
        ]
      },
      {
        "title": "Keep Your App Version Up to Date",
        "description": "Keep KuroTube updated to receive the latest security certificate renewals and system patches.",
        "keywords": [
          "Security Patch",
          "Latest Version"
        ]
      }
    ]
  },
  "art-security-25": {
    "title": "Managing Android App Notifications and System Alert Channels",
    "summary": "Configure POST_NOTIFICATIONS on Android 13+ so you only receive the notification channels that matter to you.",
    "steps": [
      {
        "title": "Open Android Notification Settings for KuroTube",
        "description": "Open Device Settings > Apps > KuroTube > Notifications.",
        "keywords": [
          "Android Notifications",
          "Notification Channels"
        ]
      },
      {
        "title": "Turn Off Unneeded Channels",
        "description": "Toggle channels such as Subscription Uploads, Comment Replies, or Security Alerts independently.",
        "keywords": [
          "Notification Categories",
          "Android 13+"
        ]
      }
    ]
  },
  "art-security-26": {
    "title": "Reporting Technical Security Vulnerabilities (Responsible Disclosure)",
    "summary": "Security researchers or users who discover a privacy gap or security bug can report it responsibly to KuroTeam.",
    "steps": [
      {
        "title": "Document Reproduction Steps Safely",
        "description": "Record technical findings without accessing or altering other users' data or running aggressive load tests.",
        "keywords": [
          "Bug Bounty",
          "Security Vulnerability"
        ]
      },
      {
        "title": "Submit Report Under Security & Privacy",
        "description": "Send full details via Help Center > Contact Us so our security team can investigate promptly.",
        "keywords": [
          "Security Team",
          "Responsible Disclosure"
        ]
      }
    ]
  },
  "art-search-1": {
    "title": "Tips for Finding Anime Titles, OSTs, and Creators With Specific Keywords",
    "summary": "Use KuroTube’s smart search bar to locate videos by song title, character name, voice actor, or creator channel.",
    "steps": [
      {
        "title": "Tap the Magnifying Glass in the Top Header",
        "description": "Enter an anime title or creator name in the KuroTube Search bar and pick from instant suggestions.",
        "keywords": [
          "Search KuroTube",
          "Keywords"
        ]
      },
      {
        "title": "Use Quotes for Exact Phrase Matching",
        "description": "Wrap phrases in double quotes (e.g., \"Opening 60FPS\") to find exact word sequences.",
        "keywords": [
          "Exact Phrase",
          "Search Operators"
        ]
      }
    ]
  },
  "art-search-2": {
    "title": "Using Voice Search in English and Indonesian",
    "summary": "Find favorite anime videos hands-free by speaking titles through built-in Android speech recognition.",
    "prerequisites": "Microphone permission granted and Google speech recognition enabled.",
    "steps": [
      {
        "title": "Tap the Microphone Icon Beside the Search Bar",
        "description": "Tap the microphone icon to launch Tako’s listening indicator.",
        "keywords": [
          "Voice Search",
          "Microphone Icon"
        ]
      },
      {
        "title": "Speak Your Keywords Clearly",
        "description": "Say the anime title or creator name aloud. Live transcription populates search results automatically.",
        "keywords": [
          "Voice Transcription",
          "Real-Time"
        ]
      }
    ]
  },
  "art-search-3": {
    "title": "Filtering Search Results by Category, Duration, and 60FPS Quality",
    "summary": "Narrow search results to full-length videos, Shorts clips, or verified 60FPS and 4K uploads.",
    "steps": [
      {
        "title": "Open the Filter Panel on Search Results",
        "description": "After running a search, tap Filter below the search bar.",
        "keywords": [
          "Search Filters",
          "60FPS"
        ]
      },
      {
        "title": "Apply Combined Criteria",
        "description": "Choose upload date (This Week/This Month), type (Video/Channel/Playlist), and HD/60FPS badges.",
        "keywords": [
          "Upload Date",
          "Filter Criteria"
        ]
      }
    ]
  },
  "art-search-4": {
    "title": "Finding Channels Directly With @handle Search",
    "summary": "Typing @ followed by a creator handle surfaces their official channel card right at the top.",
    "steps": [
      {
        "title": "Start Your Search With @",
        "description": "Type for example @kuroteam or @creator_name into the search bar.",
        "keywords": [
          "@handle Search",
          "Official Channel"
        ]
      },
      {
        "title": "Tap the Channel Card at the Top",
        "description": "The matching channel card with subscriber count and Subscribe button appears first.",
        "keywords": [
          "Channel Card",
          "Top Result"
        ]
      }
    ]
  },
  "art-search-5": {
    "title": "Exploring Content by Community Trending #Hashtags",
    "summary": "Tap blue hashtags above titles or inside descriptions to browse curated feeds of matching anime topics.",
    "steps": [
      {
        "title": "Tap a Hashtag on Watch or Search Pages",
        "description": "Tap tags like #AnimeMV, #Sakuga, or #KuroShorts beneath the video player.",
        "keywords": [
          "#Tag",
          "Hashtag"
        ]
      },
      {
        "title": "Explore the Curated Hashtag Page",
        "description": "The hashtag page showcases the most popular and newest uploads using that tag.",
        "keywords": [
          "Tag Curation",
          "Trending"
        ]
      }
    ]
  },
  "art-search-6": {
    "title": "Meeting Tako the Interactive Mascot in App Menus",
    "summary": "Tako the cute chibi blue octopus is KuroTube’s official mascot featuring 12 animated expressions and sound effects.",
    "steps": [
      {
        "title": "Tap Tako in the Header or Navigation Drawer",
        "description": "Tap Tako at the top bar or inside the mascot stage in the Navigation Drawer.",
        "keywords": [
          "Tako Mascot",
          "12 Expressions"
        ]
      },
      {
        "title": "Cycle Expressions and Playful Sound Effects",
        "description": "Each tap cycles through animated reactions like Happy, Winking, Love, and Excited.",
        "keywords": [
          "Tako Animation",
          "Mascot SFX"
        ]
      }
    ]
  },
  "art-search-7": {
    "title": "Toggling Tako Mascot Animations to Save Battery",
    "summary": "If you prefer a static interface without mascot motion in menus, turn Tako animations off in one tap.",
    "steps": [
      {
        "title": "Open Settings > Display & App",
        "description": "Open Settings and go to Display & App.",
        "keywords": [
          "Mascot Animation",
          "Save Battery"
        ]
      },
      {
        "title": "Toggle Mascot Animations",
        "description": "Switch Mascot Animations on or off anytime according to your visual preference.",
        "keywords": [
          "Animation Toggle",
          "Display Preference"
        ]
      }
    ]
  },
  "art-search-8": {
    "title": "Using Home Category Chips to Switch Topics Quickly",
    "summary": "The category bar at the top of Home lets you filter your feed into Anime MV, Gaming, Music Covers, or Vlogs instantly.",
    "steps": [
      {
        "title": "Scroll the Category Bar at the Top of Home",
        "description": "On Home, swipe horizontally across chips like All, Anime MV, Gaming, Music Covers, and Tutorials.",
        "keywords": [
          "Category Chips",
          "Home Feed"
        ]
      },
      {
        "title": "Tap Your Desired Category",
        "description": "The video feed updates right away; tap All to return to your blended Home feed.",
        "keywords": [
          "Home Filter",
          "Anime MV"
        ]
      }
    ]
  },
  "art-search-9": {
    "title": "Hiding Unwanted Videos With Not Interested",
    "summary": "Tell Home recommendations when you dislike a suggested topic so future suggestions become sharper.",
    "steps": [
      {
        "title": "Tap Three Dots on a Home Video Card",
        "description": "Open the three-dot menu on any video card you want to remove from Home.",
        "keywords": [
          "Not Interested",
          "Home Feed"
        ]
      },
      {
        "title": "Choose Not Interested and Optional Reason",
        "description": "The video disappears immediately and you can provide feedback like Already watched or Not my interest.",
        "keywords": [
          "Recommendation Reason",
          "Tune Feed"
        ]
      }
    ]
  },
  "art-search-10": {
    "title": "Stopping Recommendations From a Specific Channel",
    "summary": "If an unfollowed channel keeps appearing in your suggestions, mute its recommendations easily.",
    "steps": [
      {
        "title": "Open Three Dots on Any Video From That Channel",
        "description": "Tap the three-dot icon on the card in Home or Up Next.",
        "keywords": [
          "Do Not Recommend",
          "Mute Channel"
        ]
      },
      {
        "title": "Select Don’t Recommend Channel",
        "description": "Videos from that channel stop appearing in Home suggestions unless you search for them.",
        "keywords": [
          "Clean Feed",
          "Preferences"
        ]
      }
    ]
  },
  "art-search-11": {
    "title": "How KuroTube Home Recommendations Work and How to Reset Them",
    "summary": "Learn what signals shape your Home feed and how to reset your recommendation profile from scratch.",
    "steps": [
      {
        "title": "Understand Key Recommendation Signals",
        "description": "Suggestions reflect watch history, subscribed channels, watch completion rate, and liked videos.",
        "keywords": [
          "Home Algorithm",
          "Interest Signals"
        ]
      },
      {
        "title": "Reset Recommendations by Clearing History",
        "description": "Open Settings > Privacy & Data and clear Watch & Search History to start fresh.",
        "keywords": [
          "Reset Algorithm",
          "Refresh Feed"
        ]
      }
    ]
  },
  "art-search-12": {
    "title": "Enabling and Customizing the OLED Dark Theme (#00040C)",
    "summary": "KuroTube features a deep OLED dark theme with cyan accents (#2596be) for comfortable night viewing and AMOLED power savings.",
    "steps": [
      {
        "title": "Open Theme in Display Settings",
        "description": "Go to Settings > Display & App > App Theme.",
        "keywords": [
          "OLED Dark Theme",
          "AMOLED"
        ]
      },
      {
        "title": "Choose Dark, Light, or Follow System",
        "description": "Select Dark Mode for ultra-deep #00040C OLED contrast on compatible screens.",
        "keywords": [
          "Dark Mode",
          "Comfortable Contrast"
        ]
      }
    ]
  },
  "art-search-13": {
    "title": "Using KuroTube With Android TalkBack Screen Reader",
    "summary": "All navigation items, action icons, and video cards include descriptive labels for Android screen-reader users.",
    "steps": [
      {
        "title": "Enable TalkBack in Android Accessibility Settings",
        "description": "Turn on Android’s screen reader in your device system accessibility settings.",
        "keywords": [
          "TalkBack",
          "Accessibility"
        ]
      },
      {
        "title": "Swipe Left or Right to Navigate Interactive Controls",
        "description": "TalkBack announces video titles, durations, channel names, and player control functions.",
        "keywords": [
          "Screen Reader",
          "Spoken Navigation"
        ]
      }
    ]
  },
  "art-search-14": {
    "title": "Adjusting System & In-App Font Scale for Easier Reading",
    "summary": "KuroTube respects system font scaling and provides dedicated caption sizing for effortless readability.",
    "steps": [
      {
        "title": "Adjust Font Size in Device Display Settings",
        "description": "Open Android Settings > Display > Font Size & Style to scale UI text.",
        "keywords": [
          "Font Scale",
          "Readability"
        ]
      },
      {
        "title": "Scale Player Captions Independently",
        "description": "Inside the player, tap Gear > Subtitles > Font Size to resize captions separately.",
        "keywords": [
          "Subtitle Size",
          "Large Text"
        ]
      }
    ]
  },
  "art-search-15": {
    "title": "Playing Cover Songs & Anime OSTs With Music Mode",
    "summary": "Music & Cover videos carry a note badge and support continuous playlist and background listening.",
    "steps": [
      {
        "title": "Select Music / Cover & Remix on Home",
        "description": "Tap the Cover & Remix chip at the top of Home or search for your favorite anisong.",
        "keywords": [
          "Music Mode",
          "Cover & Remix"
        ]
      },
      {
        "title": "Enable Background Play or Loop",
        "description": "Queue music videos sequentially or turn on background audio to listen while using other apps.",
        "keywords": [
          "Anisong",
          "Music Playlist"
        ]
      }
    ]
  },
  "art-search-16": {
    "title": "Discovering New Anime Releases via Featured & Trending",
    "summary": "Keep up with fresh sakuga cuts, weekly top AMVs, and trending discussions across the community.",
    "steps": [
      {
        "title": "Check Featured Videos at the Top of Home",
        "description": "Open Home to browse Featured Videos curated by visual quality and rising engagement.",
        "keywords": [
          "Featured Videos",
          "Trending Anime"
        ]
      },
      {
        "title": "Explore Category Trends",
        "description": "Use category chips to check trending picks across Music, Gaming, and Anime MV.",
        "keywords": [
          "Trending Charts",
          "Explore"
        ]
      }
    ]
  },
  "art-search-17": {
    "title": "Using Adaptive Navigation Layouts on Tablets and Foldables",
    "summary": "On wide screens, tablets, and foldables, KuroTube automatically adapts bottom navigation into a side Navigation Rail.",
    "steps": [
      {
        "title": "Rotate Tablet or Unfold Your Foldable Device",
        "description": "Once screen width crosses the tablet breakpoint, primary navigation moves cleanly to the left edge.",
        "keywords": [
          "Tablet Layout",
          "Foldable"
        ]
      },
      {
        "title": "Collapse or Expand the Sidebar to Fit",
        "description": "Tap the top-left menu icon to expand sidebar labels or compact them to icons.",
        "keywords": [
          "Compact Sidebar",
          "Large Screen"
        ]
      }
    ]
  },
  "art-search-18": {
    "title": "Configuring Content Language and Regional Recommendation Preferences",
    "summary": "Adjust your content region when you want trending feeds tailored to Indonesia, Japan, or Global creators.",
    "steps": [
      {
        "title": "Open Settings > Display & App",
        "description": "Scroll to Location & Content Language inside Display & App settings.",
        "keywords": [
          "Content Region",
          "Japanese Creators"
        ]
      },
      {
        "title": "Select Your Preferred Trending Region",
        "description": "Pick Indonesia, Japan, or Global so your Home feed reflects your chosen region.",
        "keywords": [
          "Indonesia",
          "Global"
        ]
      }
    ]
  },
  "art-search-19": {
    "title": "Using Fast Search Suggestions and Popular Keywords",
    "summary": "As you type just a word or two, autocomplete suggests matching anime series and trending topics.",
    "steps": [
      {
        "title": "Start Typing in the KuroTube Search Bar",
        "description": "Type the first few letters of an anime title before hitting Search.",
        "keywords": [
          "Search Suggestions",
          "Autocomplete"
        ]
      },
      {
        "title": "Tap a Suggestion or Use the Refine Arrow",
        "description": "Tap any suggestion to search right away, or tap the arrow icon to refine it further.",
        "keywords": [
          "Refine Query",
          "Fast Search"
        ]
      }
    ]
  },
  "art-search-20": {
    "title": "Disabling Search Suggestions Based on Past History",
    "summary": "Keep your search bar clean on shared screens by pausing past keyword history storage.",
    "steps": [
      {
        "title": "Go to Settings > Privacy & Data",
        "description": "Open Privacy & Data and scroll to Search History settings.",
        "keywords": [
          "Pause Search History",
          "Clean Search Bar"
        ]
      },
      {
        "title": "Enable Pause Search History",
        "description": "Turn on Pause Search History so future queries are not stored as suggestions.",
        "keywords": [
          "Search Privacy",
          "Pause"
        ]
      }
    ]
  },
  "art-search-21": {
    "title": "Enabling Distraction-Free Focus Mode on the Watch Page",
    "summary": "Hide side recommendations and comments temporarily while immersing yourself in dramatic episodes.",
    "steps": [
      {
        "title": "Select Theater Mode or Fullscreen in the Player",
        "description": "Tap Theater Mode to spotlight the wide video viewport.",
        "keywords": [
          "Focus Mode",
          "Distraction-Free"
        ]
      },
      {
        "title": "Toggle Off Danmaku Temporarily If Needed",
        "description": "Tap the Danmaku toggle to clear floating text during key emotional scenes.",
        "keywords": [
          "Hide Danmaku",
          "Cinematic Mode"
        ]
      }
    ]
  },
  "art-search-22": {
    "title": "Understanding Verified Badges and Music Labels on Video Cards",
    "summary": "Learn what verified checkmarks, music-note badges, and 60FPS/LIVE tags mean across video cards.",
    "steps": [
      {
        "title": "Identify Blue Checkmarks and Music Note Badges",
        "description": "A blue checkmark marks an official verified channel, while a music note marks official artist releases.",
        "keywords": [
          "Verified Badge",
          "Music Label"
        ]
      },
      {
        "title": "Check Resolution and Duration Badges on Thumbnails",
        "description": "The bottom-right thumbnail corner shows total duration, or red LIVE when streaming live.",
        "keywords": [
          "LIVE Badge",
          "Video Duration"
        ]
      }
    ]
  },
  "art-search-23": {
    "title": "Using Long-Press Quick Actions on Video Cards",
    "summary": "Save to Watch Later or copy links faster by pressing and holding any video card on Home.",
    "steps": [
      {
        "title": "Press and Hold Any Video Card for 1 Second",
        "description": "On Home or search feeds, press and hold the title or thumbnail.",
        "keywords": [
          "Long Press",
          "Context Menu"
        ]
      },
      {
        "title": "Choose a Quick Action From the Menu",
        "description": "Pick Save to Watch Later, Add to Queue, Save to Playlist, or Share.",
        "keywords": [
          "Quick Actions",
          "Queue"
        ]
      }
    ]
  },
  "art-search-24": {
    "title": "Reporting Inappropriate Search Results or Autocomplete Predictions",
    "summary": "Help keep search clean by reporting misleading or policy-violating autocomplete predictions.",
    "steps": [
      {
        "title": "Long-Press the Problematic Search Suggestion",
        "description": "Inside autocomplete suggestions, press and hold the inappropriate prediction row.",
        "keywords": [
          "Report Prediction",
          "Autocomplete"
        ]
      },
      {
        "title": "Select Report Search Prediction",
        "description": "Pick a report reason and submit so our search quality team can review and filter it.",
        "keywords": [
          "Search Quality",
          "Filter Suggestions"
        ]
      }
    ]
  },
  "art-technical-1": {
    "title": "Troubleshooting Video Buffering, Stuttering, or Slow Playback",
    "summary": "Stuttering or buffering is usually caused by fluctuating network bandwidth, accumulated app cache, or a video resolution that exceeds your connection speed.",
    "notes": "If buffering persists across all videos, check whether your device Battery Saver mode is throttling GPU performance.",
    "steps": [
      {
        "title": "Check Network Signal Stability",
        "description": "Ensure your Wi-Fi or 4G/5G signal is steady. You can test by opening another page to confirm active data availability.",
        "keywords": [
          "Network Stability",
          "Wi-Fi",
          "4G/5G Signal"
        ]
      },
      {
        "title": "Temporarily Lower Video Resolution",
        "description": "Tap the Gear icon on the player and step down resolution from 1080p 60FPS to 720p or 480p to lighten data loading.",
        "keywords": [
          "Gear Icon",
          "720p Resolution",
          "480p Resolution"
        ]
      },
      {
        "title": "Reload Player Session",
        "description": "Pull down on the screen to refresh the page, or close the player and reopen the video.",
        "keywords": [
          "Refresh Page",
          "Reload"
        ]
      }
    ]
  },
  "art-technical-2": {
    "title": "Fixing Missing Sound or Out-of-Sync Audio and Video",
    "summary": "Silent playback or audio lagging a few seconds behind character lip-sync can be resolved with a few quick audio calibration steps.",
    "notes": "KuroTube's opening sequence uses high-definition stereo audio directly integrated with your device audio hardware.",
    "steps": [
      {
        "title": "Check Physical Media Volume Level",
        "description": "Press your phone's physical Volume Up button. Ensure the media slider is above 50% and not muted or silenced by Do Not Disturb.",
        "keywords": [
          "Volume Up",
          "Media Slider",
          "Silent Mode"
        ]
      },
      {
        "title": "Check Bluetooth Audio Device Connection",
        "description": "If using wireless earbuds or speakers, make sure a low-latency codec (AAC/aptX) is enabled to minimize Bluetooth audio lag.",
        "keywords": [
          "Bluetooth Earphones",
          "Low Latency",
          "AAC Codec"
        ]
      },
      {
        "title": "Resync the Video Player",
        "description": "Rewind 5 seconds by double-tapping the left side of the screen to re-align the audio and video decoders.",
        "keywords": [
          "Rewind 5 Seconds",
          "Audio Decoder"
        ]
      }
    ]
  },
  "art-technical-3": {
    "title": "How to Clear App Cache and Update Your KuroTube Version",
    "summary": "Periodically clearing temporary cache files keeps KuroTube lightweight, snappy, and free of interface glitches.",
    "notes": "Clearing cache never deletes your account or Watch Later queue.",
    "steps": [
      {
        "title": "Open KuroTube Settings",
        "description": "Open Settings from the application navigation sidebar.",
        "keywords": [
          "Settings",
          "App Cache"
        ]
      },
      {
        "title": "Select Clear Cache Option",
        "description": "Scroll to Storage & Data and tap Clear App Cache. Temporary files and thumbnails are removed without deleting your offline downloads.",
        "keywords": [
          "Clear Cache",
          "Storage & Data",
          "Temporary Files"
        ]
      },
      {
        "title": "Check for Latest Version Updates",
        "description": "Under About KuroTube, tap Check for Updates to verify you are running the latest bug fixes and 60FPS stability improvements.",
        "keywords": [
          "About KuroTube",
          "Check Updates",
          "60FPS Stability"
        ]
      }
    ]
  },
  "art-technical-4": {
    "title": "Fixing Black Video Screen While Audio Keeps Playing",
    "summary": "A black picture with working audio is typically caused by a hardware video decoder initialization hiccup or a PiP window transition.",
    "steps": [
      {
        "title": "Switch Resolution One Step to Reset Decoder",
        "description": "Tap Gear Icon > Video Quality, select a different resolution (e.g., 1080p to 720p), then switch back.",
        "keywords": [
          "Black Screen",
          "Decoder Reset"
        ]
      },
      {
        "title": "Update Android System WebView and Restart App",
        "description": "Ensure Android System WebView is up to date, then swipe KuroTube closed from Recent Apps and relaunch.",
        "keywords": [
          "System WebView",
          "Restart App"
        ]
      }
    ]
  },
  "art-technical-5": {
    "title": "Handling Unexpected App Crashes (Force Close)",
    "summary": "Prevent sudden crashes by freeing up background RAM and clearing corrupted WebView cache files.",
    "steps": [
      {
        "title": "Close Heavy Background Apps",
        "description": "Leave adequate free RAM and at least 1 GB of free internal storage before playing 4K 60FPS streams.",
        "keywords": [
          "Force Close",
          "Device RAM"
        ]
      },
      {
        "title": "Clear App Cache in Android Settings",
        "description": "Go to Device Settings > Apps > KuroTube > Storage > Clear Cache (avoid Clear Data if you have offline downloads).",
        "keywords": [
          "Android Clear Cache",
          "Stability"
        ]
      }
    ]
  },
  "art-technical-6": {
    "title": "Fixing Fullscreen Not Rotating Automatically to Landscape",
    "summary": "If pressing fullscreen or tilting your phone fails to switch orientation, check your Android system rotation lock.",
    "steps": [
      {
        "title": "Check Auto-Rotate Toggle in Android Quick Settings",
        "description": "Swipe down your status bar and verify that Auto-Rotate is turned on.",
        "keywords": [
          "Auto-Rotate",
          "Fullscreen"
        ]
      },
      {
        "title": "Tap the Fullscreen Frame Icon Manually",
        "description": "Tap the corner-brackets fullscreen icon in the bottom-right player corner to force landscape without relying on the gyroscope.",
        "keywords": [
          "Landscape Orientation",
          "Gyroscope Sensor"
        ]
      }
    ]
  },
  "art-technical-7": {
    "title": "Syncing Physical Phone Volume Buttons with KuroTube Player Slider",
    "summary": "KuroTube integrates hardware AudioManager events so pressing your phone's side volume keys stays in sync with the in-player volume bar.",
    "steps": [
      {
        "title": "Ensure Volume Keys Control Media Stream",
        "description": "Inside the KuroTube player, Volume Up/Down keys automatically control the Android media audio stream.",
        "keywords": [
          "Physical Volume",
          "Media Stream"
        ]
      },
      {
        "title": "Check Do Not Disturb or Safe Volume Limits",
        "description": "If volume stops increasing past 70%, check for Android's Safe Headphone Volume Limit warning prompt.",
        "keywords": [
          "Volume Limit",
          "Sync"
        ]
      }
    ]
  },
  "art-technical-8": {
    "title": "Handling Stalled or Slow App Opening Intro Animation",
    "summary": "The KuropeningH/KuropeningV launch intro adapts automatically to screen orientation with a 7.5-second safety timeout.",
    "steps": [
      {
        "title": "Wait for Automatic Transition to Home",
        "description": "If CPU load is high at startup, the app automatically skips past the intro after a few seconds into Home.",
        "keywords": [
          "App Intro",
          "Home Transition"
        ]
      },
      {
        "title": "Keep Device Orientation Steady for the First 3 Seconds",
        "description": "Avoid rotating your device repeatedly during the opening animation so the native player does not reload the asset.",
        "keywords": [
          "Initial Orientation",
          "MediaPlayer"
        ]
      }
    ]
  },
  "art-technical-9": {
    "title": "Resolving Video Uploads Stuck at a Certain Percentage",
    "summary": "Resume large video uploads interrupted by network switches or device sleep mode.",
    "steps": [
      {
        "title": "Temporarily Keep Screen On / Unrestrict Battery While Uploading",
        "description": "Keep the screen active or exempt KuroTube from background battery throttling when uploading files over 1 GB.",
        "keywords": [
          "Upload Stuck",
          "Battery"
        ]
      },
      {
        "title": "Resume from Creator Studio Drafts",
        "description": "Re-select the same video file in Studio; uploads automatically resume from the last completed chunk when supported.",
        "keywords": [
          "Resume Upload",
          "Studio Drafts"
        ]
      }
    ]
  },
  "art-technical-10": {
    "title": "Fixing Thumbnails and Channel Avatars Failing to Load on Home",
    "summary": "Fix gray placeholder boxes or broken image icons by checking DNS filters and refreshing the image cache.",
    "steps": [
      {
        "title": "Check Whether Private DNS or Ad-Blockers Block Assets",
        "description": "Aggressive DNS rules can block external image CDNs. Try temporarily switching off custom Private DNS.",
        "keywords": [
          "Missing Thumbnails",
          "Private DNS"
        ]
      },
      {
        "title": "Pull Down Home Screen to Reload",
        "description": "Pull to refresh or clear image cache under Settings > Storage & Data.",
        "keywords": [
          "Pull to Refresh",
          "Image Cache"
        ]
      }
    ]
  },
  "art-technical-11": {
    "title": "Reducing Battery Drain While Watching 60FPS Anime",
    "summary": "60FPS and 4K decoding demand higher GPU throughput; follow these tips to preserve battery during long viewing sessions.",
    "steps": [
      {
        "title": "Use 720p or Standard 1080p Below 25% Battery",
        "description": "Stepping down from 4K to 1080p or 720p cuts hardware video decoding power usage substantially.",
        "keywords": [
          "Save Battery",
          "60FPS"
        ]
      },
      {
        "title": "Use OLED Dark Theme and Moderate Brightness",
        "description": "The #00040C dark theme turns off black OLED pixels and keeps your phone running cooler.",
        "keywords": [
          "OLED Display",
          "Device Temperature"
        ]
      }
    ]
  },
  "art-technical-12": {
    "title": "Preventing Phone Overheating During Live Streams or 4K Playback",
    "summary": "Prevent thermal throttling and frame drops caused by device heat buildup during extended viewing sessions.",
    "steps": [
      {
        "title": "Remove Thick Cases and Avoid Fast Charging While Watching",
        "description": "Fast charging simultaneously with 60FPS streaming dramatically increases battery heat.",
        "keywords": [
          "Overheating",
          "Thermal Throttling"
        ]
      },
      {
        "title": "Turn Off Ambient Mode and Step Down to 720p60",
        "description": "Give your phone a 5-minute cooldown or reduce GPU workload by disabling extra visual shaders.",
        "keywords": [
          "Reduce GPU Load",
          "720p60"
        ]
      }
    ]
  },
  "art-technical-13": {
    "title": "Fixing Bluetooth Audio Delay on TWS Earbuds and Headphones",
    "summary": "If audio lags a fraction of a second behind video on wireless headphones, enable low-latency mode on your audio gear.",
    "steps": [
      {
        "title": "Turn On Game / Low Latency Mode in Your Earbuds App",
        "description": "Most modern TWS earbuds include a Game Mode that drops Bluetooth latency from ~250ms to under 60ms.",
        "keywords": [
          "Bluetooth TWS",
          "Game Mode"
        ]
      },
      {
        "title": "Switch Audio Codec in Android Settings If Needed",
        "description": "Use AAC or aptX Adaptive codecs where supported and reduce 2.4GHz wireless interference.",
        "keywords": [
          "AAC Codec",
          "aptX"
        ]
      }
    ]
  },
  "art-technical-14": {
    "title": "Adjusting Display Fit for Notches, Punch-Holes & Edge-to-Edge Screens",
    "summary": "KuroTube fully supports Android Edge-to-Edge insets so status bars and navigation gestures never obscure interactive controls.",
    "steps": [
      {
        "title": "Use Native 16:9 Fit If a Camera Cutout Covers Subtitles",
        "description": "Pinch inward during fullscreen playback to return the video inside safe margins away from the front camera cutout.",
        "keywords": [
          "Camera Cutout",
          "Edge-to-Edge"
        ]
      },
      {
        "title": "Check Android Fullscreen App Cutout Setting",
        "description": "Under Android Settings > Display > Camera Cutout / Fullscreen Apps, ensure KuroTube is set to Auto.",
        "keywords": [
          "Punch-Hole",
          "Status Bar"
        ]
      }
    ]
  },
  "art-technical-15": {
    "title": "Using KuroTube in Split-Screen and Multi-Window Mode",
    "summary": "Watch anime in the top half of your screen while taking notes or replying to messages in the bottom half on Android.",
    "steps": [
      {
        "title": "Open Recent Apps and Tap the KuroTube App Icon",
        "description": "Tap the KuroTube icon above its preview card in the Android Recent Apps switcher.",
        "keywords": [
          "Split Screen",
          "Multi-Window"
        ]
      },
      {
        "title": "Choose Split Screen and Pick a Second App",
        "description": "KuroTube's responsive UI automatically adapts to narrow container dimensions.",
        "keywords": [
          "Responsive Layout",
          "Multitasking"
        ]
      }
    ]
  },
  "art-technical-16": {
    "title": "Fixing Virtual Keyboard Covering Comment or Danmaku Input Fields",
    "summary": "If the on-screen keyboard obscures the comment input box while typing, adjust scroll focus or switch orientation temporarily.",
    "steps": [
      {
        "title": "Scroll the Comment Drawer Up Slightly Before Typing",
        "description": "Tap the comment box so the viewport scrolls the input cleanly above the soft keyboard.",
        "keywords": [
          "Soft Keyboard",
          "Comment Box"
        ]
      },
      {
        "title": "Use Portrait Mode for Long Comments",
        "description": "Hold the phone vertically when composing longer replies for maximum reading space above the keyboard.",
        "keywords": [
          "Portrait Mode",
          "Typing"
        ]
      }
    ]
  },
  "art-technical-17": {
    "title": "Troubleshooting Player Error Messages or Unsupported Format Warnings",
    "summary": "Resolve playback errors caused by expired media stream tokens or sudden connection drops.",
    "steps": [
      {
        "title": "Tap Retry on the Player Error Overlay",
        "description": "Tap Reload in the center of the player to request a fresh, valid stream URL.",
        "keywords": [
          "Player Error",
          "Reload"
        ]
      },
      {
        "title": "Check Your Android System Date & Time",
        "description": "An out-of-sync device clock can cause HTTPS streaming certificate checks to fail.",
        "keywords": [
          "Automatic Time",
          "HTTPS Certificate"
        ]
      }
    ]
  },
  "art-technical-18": {
    "title": "Fixing Delayed Push Notifications for New Uploads",
    "summary": "Ensure Android battery optimization is not putting KuroTube's background notification listener to sleep.",
    "steps": [
      {
        "title": "Set KuroTube Battery Usage to Unrestricted",
        "description": "Open Device Settings > Apps > KuroTube > Battery and select Unrestricted.",
        "keywords": [
          "Delayed Notifications",
          "Unrestricted Battery"
        ]
      },
      {
        "title": "Allow Background Data Usage",
        "description": "Verify system Data Saver is not blocking background network data for KuroTube.",
        "keywords": [
          "Background Data",
          "Push Notification"
        ]
      }
    ]
  },
  "art-technical-19": {
    "title": "Checking VPN, Proxy, and Private DNS Compatibility While Streaming",
    "summary": "Distant VPN tunnels can bottleneck 60FPS streaming throughput or trigger extra security challenges.",
    "steps": [
      {
        "title": "Pause VPN Temporarily During Heavy Buffering",
        "description": "Connect directly through your local ISP to reach the nearest low-latency CDN edge server.",
        "keywords": [
          "VPN",
          "Nearest CDN"
        ]
      },
      {
        "title": "Use Split Tunneling If VPN Is Required",
        "description": "Bypass KuroTube in your VPN app's Split Tunneling list so video streams run at full speed.",
        "keywords": [
          "Split Tunneling",
          "Full Speed"
        ]
      }
    ]
  },
  "art-technical-20": {
    "title": "Fixing Visual Glitches or UI Stutter on Older GPUs",
    "summary": "Optimize scrolling and animation smoothness on budget or older Android hardware.",
    "steps": [
      {
        "title": "Turn Off Mascot Animations and Reduce Motion",
        "description": "Open Settings > Appearance & App and disable Tako Mascot Animations / Reduce Motion to ease UI rendering.",
        "keywords": [
          "Visual Glitch",
          "Legacy GPU"
        ]
      },
      {
        "title": "Update Android System WebView from Play Store",
        "description": "Updating WebView installs the latest Chromium hardware acceleration fixes.",
        "keywords": [
          "Update WebView",
          "Hardware Acceleration"
        ]
      }
    ]
  },
  "art-technical-21": {
    "title": "Recovering the App If a Blank Screen Appears on Navigation",
    "summary": "Use the built-in Reload button or Error Boundary recovery whenever a page module fails to load.",
    "steps": [
      {
        "title": "Tap Reload on the Recovery Overlay",
        "description": "Every view is protected by an ErrorBoundary offering Retry and Back to Home recovery actions.",
        "keywords": [
          "Blank Screen",
          "ErrorBoundary"
        ]
      },
      {
        "title": "Close App from Recent Apps and Relaunch",
        "description": "Closing and reopening spawns a fresh WebView renderer process.",
        "keywords": [
          "Fresh Renderer",
          "Recent Apps"
        ]
      }
    ]
  },
  "art-technical-22": {
    "title": "Minimum Android OS Requirements and Device Specifications",
    "summary": "Check that your phone or tablet meets baseline requirements for smooth 60FPS playback, Voice Search, and KuroShorts.",
    "steps": [
      {
        "title": "Verify Minimum Android Version (Android 7.0 / API 24)",
        "description": "KuroTube supports Android 7.0 Nougat and newer, with peak performance on Android 10 through Android 16.",
        "keywords": [
          "Android 7.0",
          "API 24"
        ]
      },
      {
        "title": "Ensure Adequate RAM and Free Storage",
        "description": "At least 3 GB of RAM and 500 MB of free storage are recommended for caching and offline downloads.",
        "keywords": [
          "3 GB RAM",
          "Minimum Specs"
        ]
      }
    ]
  },
  "art-technical-23": {
    "title": "Troubleshooting Screenshot Attachment Uploads in Help Center",
    "summary": "If a screenshot fails to attach on the Contact Us form, verify the image format and the 5 MB file size limit.",
    "steps": [
      {
        "title": "Use PNG, JPG, or WebP Image Formats",
        "description": "Avoid selecting RAW camera files or PDFs in the Help Center screenshot picker.",
        "keywords": [
          "Screenshot Attachment",
          "5MB Limit"
        ]
      },
      {
        "title": "Resize or Crop Images Larger Than 5 MB",
        "description": "Standard phone screenshots are typically 300 KB–2 MB; crop to the relevant area if oversized.",
        "keywords": [
          "Compress Image",
          "PNG JPG"
        ]
      }
    ]
  },
  "art-technical-24": {
    "title": "Using the Android Back Button to Dismiss Modals and Drawers",
    "summary": "Pressing the Android Back button or edge gesture cleanly exits fullscreen mode, closes open drawers, or navigates back to Home.",
    "steps": [
      {
        "title": "Press Back Once to Exit Fullscreen Video",
        "description": "While watching in landscape fullscreen, a back gesture exits smoothly back to the standard watch page.",
        "keywords": [
          "Back Button",
          "Gesture Navigation"
        ]
      },
      {
        "title": "Press Back to Return to the Previous Page",
        "description": "In-app HashRouter navigation history integrates seamlessly with Android's system Back handling.",
        "keywords": [
          "HashRouter",
          "Back Navigation"
        ]
      }
    ]
  },
  "art-technical-25": {
    "title": "Including Complete Diagnostic Info When Contacting Support",
    "summary": "Help KuroTeam engineers resolve bugs faster by including your app version, device model, and reproduction steps.",
    "steps": [
      {
        "title": "Check App Version in Settings > About",
        "description": "Note the KuroTube build number (e.g., v1.1.8+Stable.202611292200) and your Android phone model.",
        "keywords": [
          "Diagnostic Info",
          "App Version"
        ]
      },
      {
        "title": "Submit Details in the Contact Us Form",
        "description": "Describe the steps leading up to the error, the exact error text shown, and attach a screenshot if available.",
        "keywords": [
          "Contact Us",
          "Bug Report"
        ]
      }
    ]
  },
  "art-technical-26": {
    "title": "Recovering Corrupted Local Storage Database (IndexedDB)",
    "summary": "If local watch history or guest session data fails to save due to storage corruption, safely re-initialize the local database.",
    "steps": [
      {
        "title": "Sync or Note Important Items First",
        "description": "If signed in to an account, your synced data remains preserved safely.",
        "keywords": [
          "Corrupted IndexedDB",
          "Local Reset"
        ]
      },
      {
        "title": "Run Cache & Local Session Cleanup in Settings",
        "description": "Go to Settings > Storage & Data, choose Reset Local Cache, and relaunch the app.",
        "keywords": [
          "Reset Database",
          "Relaunch"
        ]
      }
    ]
  },
  "help-s17-getting-started-tour": {
    "title": "How to Get Started and Navigate the KuroTube Home Page",
    "summary": "A quick guide to using the navigation bar, instant search, and the Shorts, Subscriptions, and Library tabs.",
    "steps": [
      {
        "title": "Select a Content Zone on Home",
        "description": "Use category tabs such as Anime, Donghua, Music, or Gaming at the top of Home to filter the feed in real time.",
        "keywords": [
          "home",
          "navigation",
          "getting started",
          "zones"
        ]
      },
      {
        "title": "Use the \"?\" Keyboard Shortcut",
        "description": "Press the question mark (?) key at any time to view all player and navigation shortcuts.",
        "keywords": [
          "shortcut",
          "keyboard",
          "hotkeys"
        ]
      }
    ]
  },
  "help-s17-getting-started-pwa": {
    "title": "Installing KuroTube as a Home Screen App (PWA)",
    "summary": "Install KuroTube to your Android or desktop home screen for a fullscreen experience and offline downloads access.",
    "steps": [
      {
        "title": "Go to Settings -> Help & Policy -> About KuroTube",
        "description": "Tap the Install KuroTube App button or use the Install icon in your browser address bar.",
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
    "title": "Managing Channel Subscriptions and Latest Feed Filters",
    "summary": "Organize your favorite channels, sort the latest uploads, and import/export OPML subscription lists.",
    "steps": [
      {
        "title": "Open the Subscriptions Menu",
        "description": "Tap the Subscriptions icon in navigation to view the newest releases exclusively from channels you follow.",
        "keywords": [
          "subscriptions",
          "subscribe",
          "feed"
        ]
      },
      {
        "title": "OPML Portability",
        "description": "Go to Settings -> Advanced -> Storage & Data to export or import OPML subscription lists.",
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
    "title": "Subscribing to Public Channel RSS 2.0 and Atom 1.0 Feeds",
    "summary": "Every creator channel provides an official RSS/Atom feed link that automatically excludes private and Vault videos.",
    "steps": [
      {
        "title": "Copy the RSS Link from the Channel Profile",
        "description": "Open a creator channel page and select the RSS / Atom Feed option to copy it into an external feed reader.",
        "keywords": [
          "rss",
          "atom",
          "feed"
        ]
      }
    ]
  },
  "help-s17-time-wellbeing-stats": {
    "title": "Reading Watch Time Statistics Charts (Daily, Weekly, Monthly)",
    "summary": "Track total minutes watched, daily averages, and category breakdowns via Settings -> Time Management.",
    "steps": [
      {
        "title": "Choose Day, Week, or Month Range",
        "description": "Go to Settings -> 2) Time Management and tap Day, Week, or Month on the Statistics Chart card.",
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
    "title": "Enabling Bedtime Reminders, Break Alerts, and Daily Shorts Limits",
    "summary": "Set a bedtime reminder schedule (HH:MM), periodic break reminders, and a daily Shorts feed limit with unlock PIN.",
    "steps": [
      {
        "title": "Configure Bedtime Hours and Break Interval",
        "description": "Toggle on Bedtime Reminder and choose start/end times. If the Shorts limit is reached, unlock it with your Parental Control PIN when enabled.",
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
    "title": "Differences Between Device Master Toggle, Do Not Disturb (DND), and Account Security",
    "summary": "The Master Toggle manages device OS notification permission, while Account Security Alerts remain active even when DND is on.",
    "steps": [
      {
        "title": "Open Settings -> 3) Notifications",
        "description": "Tap the top row to manage OS permissions. Use DND to silence regular notifications without blocking critical account security alerts.",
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
    "title": "Configuring Scheduled Digests and Quiet Hours",
    "summary": "Bundle daily or weekly channel alerts into one smart digest and enable automatic Quiet Hours.",
    "steps": [
      {
        "title": "Enable Scheduled Digest & Channel Rules",
        "description": "Go to Settings -> Notifications -> Scheduled Digest or configure Quiet Hours in Advanced Settings -> Notifications.",
        "keywords": [
          "digest",
          "summary",
          "quiet hours"
        ]
      }
    ]
  },
  "help-s17-safety-antiharassment": {
    "title": "Controlling Who Can Comment, Reply, and Send Direct Messages",
    "summary": "Restrict interactions to Everyone or Followed Users Only independently through Message Settings.",
    "steps": [
      {
        "title": "Open the Anti-Harassment Controls Submenu",
        "description": "Go to Settings -> 4) Message Settings -> Anti-Harassment Alerts and configure each interaction group independently.",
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
    "title": "Managing Blocked Keywords and Account Blocklists",
    "summary": "Filter spam phrases automatically, add custom blocked words, or search and unblock accounts from your blocklist.",
    "steps": [
      {
        "title": "Manage Keywords & Blocklist",
        "description": "In Message Settings, open Manage Default Blocklist Keywords to edit filters or Blocklist Management to unblock accounts.",
        "keywords": [
          "keywords",
          "spam",
          "blocklist"
        ]
      }
    ]
  },
  "help-s17-a11y-player-contrast": {
    "title": "Enabling Accessibility Player, AAA High Contrast, and AMOLED Mode",
    "summary": "Customize High Contrast themes, font scaling up to 150%, 56px touch targets, and reduced motion.",
    "steps": [
      {
        "title": "Enable Accessibility Player & Theme Studio",
        "description": "Go to Settings -> 11) Accessibility or Advanced Settings -> Display & Theme to customize contrast, font scale, and motion mode.",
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
    "title": "Using Audio Description (AD), SDH Captions, and Sign Language Overlays",
    "summary": "The player supports background audio ducking when AD is active, caption scaling, and a sign language overlay window.",
    "steps": [
      {
        "title": "Configure Accessibility Track Preferences",
        "description": "Go to Settings -> Advanced -> Subtitles & Accessibility Tracks to prioritize SDH, Audio Description, and caption font size.",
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
    "title": "Capturing Video Frames, Video Loops, and Image Watermarks",
    "summary": "Capture PNG/WebP frames or up to 5-second video loops with optional watermarks and quick share support.",
    "steps": [
      {
        "title": "Configure Watermarks & Quick Share",
        "description": "In Settings -> 5) Other Settings, choose your Image Watermark position (Off, Center, Bottom Right) before capturing frames in the player.",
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
    "title": "Adding Timestamp Notes, X-Ray Cards, and Time Capsules",
    "summary": "Bookmark key video moments with personal notes, browse character trivia via X-Ray, or schedule a Time Capsule.",
    "steps": [
      {
        "title": "Open the Notes or X-Ray Tab on the Watch Page",
        "description": "While watching a video, use the X-Ray & Notes panel to save timestamps or inspect episode trivia.",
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
    "title": "Learning Japanese & Anime Terms with Study Mode",
    "summary": "Display dual bilingual subtitles, repeat segments with A-B looping, and save new vocabulary to your study deck.",
    "steps": [
      {
        "title": "Open the Study Mode Page (/study)",
        "description": "Choose a subtitled video and enable dual subtitle display and sentence looping.",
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
    "title": "Tracking Series Release Schedules and Joining Circle Communities",
    "summary": "View the weekly episode release calendar and discuss the latest episode theories with fan Circles.",
    "steps": [
      {
        "title": "Open Release Calendar & Circles Pages",
        "description": "Use the Release Calendar menu to enable anime/series update reminders and the Circles page for discussion rooms.",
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

export const enCatalogs = {
  "costumeThemeLabels": {
    "all": "All Themes",
    "classic": "Classic & Iconic",
    "sports": "Sports Arena",
    "professions": "Professions",
    "fantasy": "Fantasy & RPG",
    "scifi": "Sci-Fi & Cyber",
    "matsuri": "Japan Matsuri",
    "music": "Music & Idol",
    "culinary": "Culinary & Cafe",
    "cozy": "Cozy & Animal",
    "adventure": "Adventure & Seasonal"
  },
  "costumes": {
    "sailor_cap": {
      "name": "Harbor Sailor Cap",
      "description": "Crisp navy-white sailor cap with joyful sea-breeze expression and kerchief."
    },
    "sakura_bow": {
      "name": "Sakura Festival Ribbon",
      "description": "Festive pink ribbon with blushing idol gaze and blossom smile."
    },
    "cyber_visor": {
      "name": "Neon Cyber Visor",
      "description": "Futuristic cyan AR visor with pixel-optic stare and cyber smirk."
    },
    "oni_mask": {
      "name": "Matsuri Kitsune Mask",
      "description": "Limited seasonal festival mask with mischievous grin and lantern prop."
    },
    "crown_aurora": {
      "name": "Sovereign Aurora Crown",
      "description": "Golden crystal crown crafted for Ocean Sovereigns with regal serene eyes."
    },
    "kuro_director": {
      "name": "Kuro Studio Director",
      "description": "Studio beret, clapperboard prop, and sharp creative director focus."
    },
    "classic_gent": {
      "name": "Dapper Gentleman Tako",
      "description": "Shiny golden monocle, dapper mustache grin, and bow tie."
    },
    "star_guardian": {
      "name": "Starlight Guardian Kuro",
      "description": "Celestial beret with glowing star glasses and magical wand."
    },
    "hero_red_scarf": {
      "name": "Justice Scarf Striker",
      "description": "Bold crimson scarf billowing with fiery justice eyes."
    },
    "football_striker": {
      "name": "Striker Ace Footballer",
      "description": "Fierce striker gaze, sweatband, jersey collar, and soccer ball ready for kickoff!"
    },
    "football_keeper": {
      "name": "Golden Glove Keeper",
      "description": "Focused goalkeeper squint, keeper cap, and outstretched ball save."
    },
    "football_referee": {
      "name": "Match Referee Whistle",
      "description": "Strict referee eyes with whistle blown and yellow/red card ready."
    },
    "basketball_mvp": {
      "name": "Slam Dunk MVP",
      "description": "Hyped buzzer-beater grin with court headband and spinning basketball."
    },
    "tennis_ace": {
      "name": "Grand Slam Tennis Ace",
      "description": "Cool wink beneath a crisp sun visor while swinging a tennis racket."
    },
    "badminton_smash": {
      "name": "Shuttlecock Smash Pro",
      "description": "Lightning-fast badminton focus with sweatdrop and feather shuttle racket."
    },
    "baseball_batter": {
      "name": "Home Run Slugger",
      "description": "Cheeky slugger wink with batting cap and wooden home-run bat."
    },
    "boxing_champ": {
      "name": "Heavyweight Champ",
      "description": "Fierce ring warrior eyes, band-aid grit, padded headgear & red boxing glove."
    },
    "karate_blackbelt": {
      "name": "Dojo Blackbelt Master",
      "description": "Calm martial arts focus, white-red hachimaki, and championship gold medal."
    },
    "swimmer_splash": {
      "name": "Ocean Butterfly Swimmer",
      "description": "Cheerful splash eyes behind tinted swim goggles and swim cap."
    },
    "cyclist_aero": {
      "name": "Tour Sprint Cyclist",
      "description": "Aerodynamic cycling helmet, sleek sport visor, and energetic grin."
    },
    "racer_f1": {
      "name": "Apex Formula Racer",
      "description": "Pro racing helmet with tinted visor and checkered victory flag!"
    },
    "surfer_wave": {
      "name": "Tidal Wave Surfer",
      "description": "Laid-back shades, tropical lei collar, and bright surfboard."
    },
    "skater_street": {
      "name": "Street Kickflip Skater",
      "description": "Backwards skate cap, toothy grin, hoodie, and street skateboard."
    },
    "archery_ranger": {
      "name": "Precision Bow Archer",
      "description": "Laser-sharp single-eye aim with quiver collar and wooden bow."
    },
    "gym_lifter": {
      "name": "Iron Tentacle Lifter",
      "description": "Sweating determined face lifting a heavy steel dumbbell!"
    },
    "fencer_duelist": {
      "name": "Royal Fencing Duelist",
      "description": "Aristocratic focused gaze with crisp fencing foil and victory stance."
    },
    "master_chef": {
      "name": "Five-Star Master Chef",
      "description": "Happy rosy smile under a tall white chef toque while whisking up soup."
    },
    "detective_noir": {
      "name": "Mystery Clue Detective",
      "description": "Inquisitive eyebrow, monocle stare, deerstalker hat, and magnifying glass."
    },
    "astronaut_cosmos": {
      "name": "Deep Space Astronaut",
      "description": "Wide starry eyes inside a gleaming space helmet holding a laser beacon."
    },
    "doctor_care": {
      "name": "Dr. Tako Medical Hero",
      "description": "Kind reassuring smile with head-mirror reflector, stethoscope, and care kit."
    },
    "firefighter_rescue": {
      "name": "Blaze Rescue Firefighter",
      "description": "Fearless firefighter stare under yellow rescue helmet with water hose."
    },
    "police_patrol": {
      "name": "Harbor Patrol Officer",
      "description": "Sharp patrol eyes behind cool aviators, peaked cap, and whistle."
    },
    "pilot_sky": {
      "name": "Sky Captain Aviator",
      "description": "Dashing aviator goggles on flight cap with golden wing badge and compass."
    },
    "scholar_grad": {
      "name": "Top Honor Graduate",
      "description": "Studious round glasses, mortarboard cap, crimson tie, and stacked books."
    },
    "painter_atelier": {
      "name": "Atelier Canvas Painter",
      "description": "Dreamy artistic eyes, velvet beret, and colorful paintbrush."
    },
    "engineer_mech": {
      "name": "Mecha Pit Mechanic",
      "description": "Oil-smudged grin with welding goggles, safety helmet, and wrench."
    },
    "photo_journalist": {
      "name": "Scoop Camera Reporter",
      "description": "Alert camera-flash smile with press cap and DSLR camera ready."
    },
    "plumber_tako": {
      "name": "Pipe Fixer Craftsman",
      "description": "Goofy cheerful grin with thick mustache and trusty plunger prop."
    },
    "arcane_wizard": {
      "name": "Arcane Star Wizard",
      "description": "Glowing mystical eyes under a starry pointed hat holding an arcane wand."
    },
    "paladin_knight": {
      "name": "Silver Crest Paladin",
      "description": "Noble determined eyes behind steel helm crest with sword & shield."
    },
    "viking_raider": {
      "name": "Nordic Storm Viking",
      "description": "Roaring fang grin beneath curved horned helmet and wooden battle shield."
    },
    "celestial_angel": {
      "name": "Seraphim Halo Angel",
      "description": "Pure blissful eyes beneath a floating golden halo with healing glow."
    },
    "imp_rascal": {
      "name": "Crimson Cheeky Imp",
      "description": "Playful sharp grin with cute crimson horns and glowing potion flask."
    },
    "potion_witch": {
      "name": "Midnight Brew Witch",
      "description": "Sly cat-like wink under wide witch hat brewing bubbly elixirs."
    },
    "alchemist_sage": {
      "name": "Grand Tome Alchemist",
      "description": "Curious spectacles scanning an open ancient spellbook of glowing runes."
    },
    "elven_oracle": {
      "name": "Moonlight Elven Oracle",
      "description": "Serene cosmic eyes framed by a golden circlet and floating crystal orb."
    },
    "royal_jester": {
      "name": "Carnival Court Jester",
      "description": "Silly spiral-dizzy eyes, playful tongue blep, and twin-bell jester hat!"
    },
    "dragon_tamer": {
      "name": "Ember Dragon Tamer",
      "description": "Blazing dragon-slit eyes with fiery scarf and crystal flame orb."
    },
    "unicorn_dreamer": {
      "name": "Pastel Unicorn Dreamer",
      "description": "Heart-sparkling eyes beneath a pearlescent unicorn horn and flower scarf."
    },
    "pirate_corsair": {
      "name": "Seven Seas Captain",
      "description": "Daring pirate grin with tricorne hat, gold trim, and shiny treasure coin!"
    },
    "esports_pro": {
      "name": "Esports Arena Champion",
      "description": "Hyper-focused gamer eyes with RGB neon headset and wireless pro controller."
    },
    "mecha_pilot": {
      "name": "Gundam Frame Mecha Pilot",
      "description": "Zero-G combat gaze wearing a V-fin mecha crest and tactical collar."
    },
    "vr_metaverse": {
      "name": "VR Metaverse Diver",
      "description": "Sleek futuristic VR headset glowing neon pink with amazed open mouth."
    },
    "android_ai": {
      "name": "Holo-Core Android Unit",
      "description": "Digital pixel optics, twin cyber antennae, and floating holo tablet."
    },
    "pixel_arcade": {
      "name": "Retro 8-Bit Arcade Kid",
      "description": "Cheeky pixel shades, cap, and retro console controller ready for high score."
    },
    "cyber_hacker": {
      "name": "Neon Grid Netrunner",
      "description": "Mysterious night-vision optics cracking firewalls on holographic deck."
    },
    "galactic_ranger": {
      "name": "Starfleet Laser Ranger",
      "description": "Daring cosmic smirk, floating holo-halo, and plasma blaster!"
    },
    "alien_ufo": {
      "name": "Cosmic UFO Visitor",
      "description": "Giant sparkling alien curiosity eyes, glowing antennae, and space orb."
    },
    "steampunk_inventor": {
      "name": "Brass Gear Inventor",
      "description": "Eccentric monocle-goggle inventor clutching a gleaming brass wrench."
    },
    "cyber_idol_v2": {
      "name": "Vocaloid Hologram Star",
      "description": "Twin glowing neon cyber headphones with sparkling star idol gaze."
    },
    "time_traveler": {
      "name": "Chrono Portal Traveler",
      "description": "Shocked spiral gaze watching time bend through a golden pocket compass."
    },
    "shogun_kabuto": {
      "name": "Crimson Kabuto Shogun",
      "description": "Commanding samurai gaze under golden crescent kabuto and katana."
    },
    "shinobi_shadow": {
      "name": "Midnight Shadow Ninja",
      "description": "Sharp shinobi eyes beneath metal headband protector and spinning shuriken."
    },
    "kitsune_shrine": {
      "name": "Inari Shrine Fox",
      "description": "Sly playful fox-slit eyes with white-red fox ears and lucky omikuji."
    },
    "ronin_wandering": {
      "name": "Wandering Straw Ronin",
      "description": "Cool half-lidded stoic stare shaded by a wide bamboo kasa hat."
    },
    "taiko_drummer": {
      "name": "Matsuri Taiko Beat",
      "description": "Bursting festival hype with twisted matsuri headband and twin drumsticks!"
    },
    "maiko_sakura": {
      "name": "Kyoto Kanzashi Dancer",
      "description": "Graceful kimono collar, floral kanzashi hairpins, and painted folding fan."
    },
    "onsen_relax": {
      "name": "Hot Spring Onsen Towel",
      "description": "Blissful steamed-out sleepy smile with folded white towel on head and matcha."
    },
    "ramen_yatai": {
      "name": "Yatai Ramen Master",
      "description": "Mouthwatering starry gaze wearing an adorable ramen bowl crest & chopsticks!"
    },
    "daruma_luck": {
      "name": "Golden Luck Daruma",
      "description": "Fierce lucky-charm brows bringing good fortune with festival lantern."
    },
    "tengu_wind": {
      "name": "Mountain Tengu Spirit",
      "description": "Mischievous mountain spirit with red oni mask charm and sacred wind fan."
    },
    "sushi_chef_edo": {
      "name": "Edo Sushi Artisan",
      "description": "Crisp twisted headband, kimono collar, and fresh salmon sushi platter!"
    },
    "idol_center": {
      "name": "Stage Center Star Idol",
      "description": "Dazzling starlight eyes, sparkling tiara, ribbon, and glowing concert mic!"
    },
    "rock_shredder": {
      "name": "Electric Rock Shredder",
      "description": "Wild rockstar wink with star shades and blazing crimson electric guitar!"
    },
    "dj_club_spin": {
      "name": "Neon Turntable DJ",
      "description": "Groovy beat-dropping smile wearing studio DJ cans and holding vinyl disc."
    },
    "symphony_maestro": {
      "name": "Grand Orchestra Maestro",
      "description": "Refined musical poise with conductor hat, bow tie, and baton wand."
    },
    "violin_virtuoso": {
      "name": "Moonlight Violinist",
      "description": "Soulful closed-eye expression playing a polished wooden violin."
    },
    "jazz_trumpeter": {
      "name": "Midnight Jazz Brass",
      "description": "Smooth soulful groove with dark shades, beret, and golden trumpet!"
    },
    "fan_wotagei": {
      "name": "Super Fan Lightstick",
      "description": "Heart-eyes idol supporter cheering loudly with glowing dual-color lightstick!"
    },
    "karaoke_diva": {
      "name": "Pop Karaoke Superstar",
      "description": "Singing heart out with heart-shaped glasses and wireless microphone!"
    },
    "lofi_chill": {
      "name": "Lo-Fi Study Beats",
      "description": "Drowsy peaceful vibe under cozy headphones with steaming coffee mug."
    },
    "drum_punk": {
      "name": "Garage Punk Drummer",
      "description": "Rebellious fang grin, band-aid cheek, spiked clip, and drumsticks."
    },
    "boba_lover": {
      "name": "Brown Sugar Boba Fan",
      "description": "Cheeks puffed sipping pearl boba tea beneath an adorable boba cup hat!"
    },
    "french_baker": {
      "name": "Parisian Croissant Baker",
      "description": "Warm delighted smile, berry beret, apron, and crispy golden baguette!"
    },
    "cafe_barista": {
      "name": "Latte Art Barista",
      "description": "Charming café wink with green barista visor, apron, and latte mug."
    },
    "patissier_sweet": {
      "name": "Strawberry Cake Patissier",
      "description": "Heart-filled eyes decorating sweet pastries with cream ribbon & whisk."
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
      "name": "Ceremonial Matcha Host",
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
      "description": "Proud sizzling chef squint with frying pan flipping hot octopus balls!"
    },
    "neko_black_cat": {
      "name": "Midnight Neko Ears",
      "description": "Mischievous cat-slit eyes, whiskers, bell collar, and yarn ball toy!"
    },
    "usagi_bunny": {
      "name": "Fluffy Pastel Bunny",
      "description": "Adorable floppy bunny ears, shy rosy blush, and strawberry ribbon."
    },
    "panda_bamboo": {
      "name": "Sleepy Bamboo Panda",
      "description": "Drowsy adorable eyes inside a round panda hoodie hugging a cozy pillow."
    },
    "frog_rainy": {
      "name": "Rainy Day Froggy",
      "description": "Cheerful round frog hoodie keeping dry with a giant green leaf umbrella!"
    },
    "shiba_inu": {
      "name": "Loyal Shiba Inu Hoodie",
      "description": "Excited bouncy puppy eyes inside a fluffy golden Shiba hoodie!"
    },
    "bear_honey": {
      "name": "Warm Honey Teddy Bear",
      "description": "Sweet teddy-bear hoodie, soft freckles, and a dripping jar of honey!"
    },
    "penguin_chilly": {
      "name": "Polar Chilly Penguin",
      "description": "Round cute penguin hood with winter scarf and squeaky yellow rubber duck!"
    },
    "dino_chomp": {
      "name": "Little Chomp Dino",
      "description": "Fierce yet cute toothy dino rawr inside a spiked green dinosaur onesie!"
    },
    "bumble_bee": {
      "name": "Buzzy Honey Bee",
      "description": "Glowing curiosity eyes, twin bobble antennae, and sweet golden honey jar."
    },
    "sleepy_pajama": {
      "name": "Midnight Star Pajamas",
      "description": "Cozy half-asleep smile with cloud sleep mask pushed up & fluffy pillow!"
    },
    "sprout_chill": {
      "name": "Peaceful Leaf Sprout",
      "description": "Zen serene closed smile with a fresh little green leaf sprout atop head."
    },
    "arctic_parka": {
      "name": "Arctic Explorer Parka",
      "description": "Snow goggles on a fur-trimmed explorer hood holding brass binoculars."
    },
    "safari_ranger": {
      "name": "Jungle Safari Scout",
      "description": "Curious scouting eyes under pith helmet peeking through binoculars."
    },
    "cowboy_sheriff": {
      "name": "Wild West Sheriff Tako",
      "description": "Sly squinting standoff stare with wide cowboy hat and golden star badge!"
    },
    "deep_diver": {
      "name": "Abyssal Scuba Diver",
      "description": "Bubbly wide-eyed underwater wonder with scuba mask and treasure coin!"
    },
    "angler_fisher": {
      "name": "Harbor Dock Angler",
      "description": "Patient peaceful grin with straw sun hat and fishing rod cast to sea!"
    },
    "santa_holiday": {
      "name": "Winter Santa Kuro",
      "description": "Jolly rosy-cheeked Santa smile with fluffy beard-mustache & gift box!"
    },
    "halloween_pumpkin": {
      "name": "Spooky Pumpkin Lantern",
      "description": "Playful spooky-cute jack-o-lantern grin carrying a trick-or-treat bucket!"
    },
    "spring_botanist": {
      "name": "Spring Meadow Florist",
      "description": "Gentle beaming smile under braided flower crown holding fresh bouquet."
    },
    "autumn_cozy": {
      "name": "Autumn Maple Knit",
      "description": "Warm snuggly wink in a knitted beanie clutching a steaming pumpkin latte!"
    },
    "mountaineer_peak": {
      "name": "Summit Peak Climber",
      "description": "Wind-kissed victory grin on high mountain summit with expedition compass."
    },
    "campfire_camper": {
      "name": "Starry Night Camper",
      "description": "Awestruck eyes watching fireflies with warm beanie and glowing lantern."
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
        "Up to 30 Virtual Coins/day earn cap",
        "2 Danmaku colors (White, Sky Blue)",
        "150-char comment limit"
      ]
    },
    "1": {
      "name": "Wavewalker",
      "perks": [
        "50 Virtual Coins/day earn cap",
        "3 Danmaku colors + 300-char comments",
        "Unlocks Avatar Frames in Kuro Shop"
      ]
    },
    "2": {
      "name": "Reef Scholar",
      "perks": [
        "80 Virtual Coins/day earn cap",
        "4 Danmaku colors + Neon Glow style",
        "500-char comment limit"
      ]
    },
    "3": {
      "name": "Deep Explorer",
      "perks": [
        "120 Virtual Coins/day earn cap",
        "5 Danmaku colors + Pixel Retro style",
        "800-char comments & extra Mascot outfits"
      ]
    },
    "4": {
      "name": "Abyssal Artisan",
      "perks": [
        "175 Virtual Coins/day earn cap",
        "6 Danmaku colors + Sakura Gradient style",
        "1,200-char comments + Prestige badge aura"
      ]
    },
    "5": {
      "name": "Luminary Maestro",
      "perks": [
        "250 Virtual Coins/day earn cap",
        "All 7 Danmaku colors + Gold Aurora style",
        "1,600-char comments + All Kuro Shop tiers unlocked"
      ]
    },
    "6": {
      "name": "Ocean Sovereign",
      "perks": [
        "Maximum 400 Virtual Coins/day earn cap",
        "Sovereign Lv6 Crown Badge & 2,000-char comments",
        "Exclusive Crown Aurora mascot outfit eligibility"
      ]
    }
  },
  "checkinRewards": {
    "1": "Day 1",
    "2": "Day 2",
    "3": "Day 3 + Freeze",
    "4": "Day 4",
    "5": "Day 5",
    "6": "Day 6",
    "7": "Day 7 Grand"
  },
  "seasonalEvents": {
    "evt_sakura_wave_2026": {
      "title": "Kuro Matsuri: Sakura Wave",
      "description": "Celebrate the autumn anime premiere festival with seasonal missions and a limited Sakura Wave badge!",
      "badgeText": "LIMITED EVENT"
    }
  },
  "missions": {
    "mis_daily_checkin": {
      "title": "Daily Harbor Check-In",
      "description": "Complete your daily check-in streak once today."
    },
    "mis_daily_watch3": {
      "title": "Watch 3 Videos",
      "description": "Watch 3 unique videos or Shorts today."
    },
    "mis_daily_comment1": {
      "title": "Leave a Thoughtful Comment",
      "description": "Post at least 1 comment on any video today."
    },
    "mis_daily_share1": {
      "title": "Share a Video",
      "description": "Share 1 video via chat or link today."
    },
    "mis_weekly_watch10": {
      "title": "Weekly Binge Explorer",
      "description": "Watch 10 videos during the current week."
    },
    "mis_weekly_comments5": {
      "title": "Weekly Community Voice",
      "description": "Leave 5 comments across KuroTube this week."
    },
    "mis_weekly_follow2": {
      "title": "Discover New Creators",
      "description": "Follow 2 channels this week."
    },
    "mis_once_first_follow": {
      "title": "First Crew Ally",
      "description": "Follow your first KuroTube creator channel."
    },
    "mis_once_first_upload": {
      "title": "Creator Debut",
      "description": "Upload your first video or Short in Studio."
    },
    "mis_seasonal_matsuri_watch": {
      "title": "Matsuri Viewing Marathon",
      "description": "Watch 5 videos during the Kuro Matsuri seasonal festival."
    }
  },
  "achievements": {
    "ach_watch_1": {
      "title": "First Splash",
      "description": "Watch your first video."
    },
    "ach_watch_10": {
      "title": "Anime Enthusiast",
      "description": "Watch 10 videos total."
    },
    "ach_watch_25": {
      "title": "Series Marathoner",
      "description": "Watch 25 videos total."
    },
    "ach_watch_50": {
      "title": "Otaku Archivist",
      "description": "Watch 50 videos total."
    },
    "ach_min_30": {
      "title": "Half-Hour Diver",
      "description": "Accumulate 30 minutes watched."
    },
    "ach_min_120": {
      "title": "Deep Stream Voyager",
      "description": "Accumulate 120 minutes watched."
    },
    "ach_cmt_1": {
      "title": "First Ripple",
      "description": "Post your first comment."
    },
    "ach_cmt_10": {
      "title": "Active Commentator",
      "description": "Post 10 comments."
    },
    "ach_cmt_30": {
      "title": "Lorekeeper",
      "description": "Post 30 comments."
    },
    "ach_follow_1": {
      "title": "Crew Recruit",
      "description": "Follow 1 channel."
    },
    "ach_follow_5": {
      "title": "Circle Supporter",
      "description": "Follow 5 channels."
    },
    "ach_follow_12": {
      "title": "Patron of Creators",
      "description": "Follow 12 channels."
    },
    "ach_share_1": {
      "title": "Signal Flare",
      "description": "Share 1 video."
    },
    "ach_share_10": {
      "title": "Wave Broadcaster",
      "description": "Share 10 videos."
    },
    "ach_contrib_1": {
      "title": "Voice & Verse Ally",
      "description": "Have 1 community subtitle or dub approved."
    },
    "ach_contrib_5": {
      "title": "Master Localization Guild",
      "description": "Have 5 community subtitles or dubs approved."
    },
    "ach_up_1": {
      "title": "First Premiere",
      "description": "Upload 1 video to Studio."
    },
    "ach_up_5": {
      "title": "Rising Director",
      "description": "Upload 5 videos."
    },
    "ach_up_15": {
      "title": "Studio Legend",
      "description": "Upload 15 videos."
    },
    "ach_like_5": {
      "title": "Spark of Applause",
      "description": "Receive 5 likes on your videos."
    },
    "ach_like_25": {
      "title": "Crowd Favorite",
      "description": "Receive 25 likes on your videos."
    },
    "ach_like_100": {
      "title": "Acclaimed Auteur",
      "description": "Receive 100 likes on your videos."
    },
    "ach_str_3": {
      "title": "Steady Tide",
      "description": "Reach a 3-day check-in streak."
    },
    "ach_str_7": {
      "title": "Weekly Anchor",
      "description": "Reach a 7-day check-in streak."
    },
    "ach_str_14": {
      "title": "Unbroken Current",
      "description": "Reach a 14-day check-in streak."
    },
    "ach_str_30": {
      "title": "Eternal Voyager",
      "description": "Reach a 30-day check-in streak."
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
      "title": "Ocean Sovereign",
      "description": "Reach Maximum Level 6."
    },
    "ach_mis_1": {
      "title": "Bounty Beginner",
      "description": "Claim 1 mission reward."
    },
    "ach_mis_10": {
      "title": "Taskmaster",
      "description": "Claim 10 mission rewards."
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
      "title": "First Cosmetic",
      "description": "Own 1 cosmetic item from Kuro Shop."
    },
    "ach_cos_5": {
      "title": "Kuro Fashionista",
      "description": "Own 5 cosmetic items."
    },
    "ach_seasonal_sakura_wave": {
      "title": "Sakura Wave Herald",
      "description": "Limited badge earned during Kuro Matsuri: Sakura Wave."
    }
  },
  "shopBaseItems": {
    "frame_ocean": {
      "name": "Tidal Cyan Frame",
      "description": "Glowing deep-sea cyan border for your avatar."
    },
    "frame_sakura": {
      "name": "Sakura Blossom Frame",
      "description": "Soft sakura pink-indigo gradient avatar ring."
    },
    "frame_cyber_gold": {
      "name": "Solar Sovereign Frame",
      "description": "Prestige golden cyber halo frame."
    },
    "frame_aurora": {
      "name": "Aurora Matrix Frame",
      "description": "Emerald and electric cyan aurora shimmer."
    },
    "theme_obsidian": {
      "name": "Obsidian Wave Theme",
      "description": "Crisp deep-blue accent backdrop on your profile."
    },
    "theme_sakura_night": {
      "name": "Sakura Nightfall Theme",
      "description": "Cherry-blossom twilight card accent."
    },
    "theme_abyss_neon": {
      "name": "Abyssal Neon Grid",
      "description": "Electric aqua-violet horizon glow."
    },
    "danmu_neon_glow": {
      "name": "Neon Glow Danmaku",
      "description": "Adds crisp cyber glow around your flying danmaku."
    },
    "danmu_pixel_retro": {
      "name": "Pixel Arcade Danmaku",
      "description": "Sharp retro arcade bordered danmaku style."
    },
    "danmu_sakura_gradient": {
      "name": "Sakura Gradient Danmaku",
      "description": "Two-tone pink-sky danmaku calligraphy."
    },
    "danmu_gold_aurora": {
      "name": "Gold Aurora Danmaku",
      "description": "Prestigious radiant gold danmaku style."
    },
    "pack_kuro_party": {
      "name": "Kuro Party Sticker Pack",
      "description": "Unlocks Party & Starlight comment stickers."
    },
    "pack_sakura_chibi": {
      "name": "Sakura Chibi Stickers",
      "description": "Unlocks Blossom & Encore comment stickers."
    },
    "item_streak_freeze": {
      "name": "Streak Freeze Crystal",
      "description": "Protects your daily check-in streak if you miss 1 day."
    }
  },
  "shopCarousel": {
    "mascot_outfit": {
      "title": "Custom Mascots",
      "subtitle": "Dress Tako in 115 unique themed outfits & expressions.",
      "badge": "MASCOT"
    },
    "sticker_pack": {
      "title": "Sticker Packs",
      "subtitle": "110 expressive sticker packs for video comment threads.",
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
      "title": "Profile Themes",
      "subtitle": "120 atmospheric profile card backdrops & glow palettes.",
      "badge": "THEMES"
    },
    "avatar_frame": {
      "title": "Avatar Frames",
      "subtitle": "105 radiant ring borders for your profile & leaderboard.",
      "badge": "FRAMES"
    }
  },
  "consumableFamilies": {
    "exp_elixir": {
      "name": "EXP Elixir",
      "effect": "Accelerates watch and mission EXP gain"
    },
    "coin_magnet": {
      "name": "Coin Magnet",
      "effect": "Draws bonus Virtual Coins from daily activities"
    },
    "streak_charm": {
      "name": "Streak Charm",
      "effect": "Reinforces check-in momentum with Ember heat"
    },
    "danmu_boost": {
      "name": "Danmaku Booster",
      "effect": "Energizes live comment visibility along video streams"
    },
    "upload_turbo": {
      "name": "Creator Turbo",
      "effect": "Supercharges Studio release rewards on premieres"
    },
    "premiere_pass": {
      "name": "Premiere Ticket",
      "effect": "Grants front-row premiere excitement in live rooms"
    },
    "live_beacon": {
      "name": "Stage Beacon",
      "effect": "Broadcasts energetic live support ripples to hosts"
    },
    "quest_scroll": {
      "name": "Quest Scroll",
      "effect": "Unlocks crisp guidance notes for daily tasks"
    },
    "badge_polish": {
      "name": "Crest Polish",
      "effect": "Adds ceremonial luster to showcased profile badges"
    },
    "aegis_core": {
      "name": "Aegis Core",
      "effect": "Buffers consecutive harbor check-ins against delays"
    },
    "echo_amp": {
      "name": "Acoustic Amp",
      "effect": "Tunes soundtrack clarity vibes inside listening rooms"
    },
    "archive_key": {
      "name": "Vault Key",
      "effect": "Opens curated collector vaults for seasonal keepsakes"
    },
    "lucky_pearl": {
      "name": "Harbor Pearl",
      "effect": "Radiates rare oceanic fortune across reward chests"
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
      "duration": "4h block"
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
      "duration": "1 full day"
    },
    "nova": {
      "name": "Nova",
      "duration": "2 days"
    },
    "aurora": {
      "name": "Aurora",
      "duration": "3 days"
    },
    "sovereign": {
      "name": "Sovereign",
      "duration": "7 days"
    }
  },
  "consumableNameTemplate": "{famName} {tierName} ({roman})",
  "consumableDescriptionTemplate": "{effect} by +{powerPct}% across a {duration}.",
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
      "name": "Starburst Gold",
      "phrase": "ENCORE MAX"
    },
    "mech": {
      "name": "Mecha HUD",
      "phrase": "UNIT-01 READY"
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
      "desc": "Clean high-contrast pill glide for"
    },
    "surge": {
      "name": "Surge",
      "desc": "Crisp energized border streak tuned for"
    },
    "wave": {
      "name": "Wave",
      "desc": "Silky dual-tone ocean sweep carrying"
    },
    "dash": {
      "name": "Dash",
      "desc": "Aerodynamic speed-line trail highlighting"
    },
    "burst": {
      "name": "Burst",
      "desc": "Radiant center-bloom badge amplifying"
    },
    "spark": {
      "name": "Spark",
      "desc": "Spark-edged live commentary banner in"
    },
    "ribbon": {
      "name": "Ribbon",
      "desc": "Luminous festival ribbon calligraphy in"
    },
    "flash": {
      "name": "Flash",
      "desc": "Strobe-sharp premiere highlight capsule in"
    },
    "drift": {
      "name": "Drift",
      "desc": "Atmospheric cinema marquee frame crafted in"
    },
    "echo": {
      "name": "Sovereign Echo",
      "desc": "Prestige twin-aura broadcast nameplate in"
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
      "desc": "Unlocks animated comment chips for the"
    },
    "moods": {
      "name": "Daily Moods",
      "editionWords": [
        "Sip",
        "Relax",
        "Note"
      ],
      "desc": "Everyday viewer reactions inspired by"
    },
    "trio": {
      "name": "Chibi Trio",
      "editionWords": [
        "Trio",
        "Wave",
        "Cutie"
      ],
      "desc": "Cute three-badge collector sticker sheet in"
    },
    "party": {
      "name": "Watch Party",
      "editionWords": [
        "Popcorn",
        "Watch",
        "Join!"
      ],
      "desc": "Premiere & watch-together cheers featuring"
    },
    "emotes": {
      "name": "Live Emotes",
      "editionWords": [
        "Live!",
        "Chat",
        "Echo"
      ],
      "desc": "Crisp live-chat style reaction stamps for"
    },
    "stamps": {
      "name": "Artisan Stamps",
      "editionWords": [
        "Stamp",
        "Seal",
        "Ink"
      ],
      "desc": "Stylized creator approval badges crafted for"
    },
    "cheers": {
      "name": "Cheer Squad",
      "editionWords": [
        "Cheer!",
        "Wave",
        "Raise"
      ],
      "desc": "High-energy fandom support stickers from"
    },
    "drops": {
      "name": "Encore Drops",
      "editionWords": [
        "Drop!",
        "Flash",
        "Encore"
      ],
      "desc": "Collector encore edition comment stickers for"
    },
    "deluxe": {
      "name": "Deluxe Box",
      "editionWords": [
        "Crown",
        "Foil",
        "VIP"
      ],
      "desc": "Signature foil-trimmed deluxe sticker kit of"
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
      "hue": "midnight sapphire tide"
    }
  },
  "frameCrafts": {
    "crest": {
      "name": "Crest",
      "desc": "Sculpted emblem ring crafted with"
    },
    "orbit": {
      "name": "Orbit",
      "desc": "Dual-track orbital bezel layered in"
    },
    "prism": {
      "name": "Prism",
      "desc": "Refractive crystal-cut border radiating"
    },
    "halo": {
      "name": "Halo",
      "desc": "Soft-diffused luminous halo glazed in"
    },
    "vortex": {
      "name": "Vortex",
      "desc": "Swirling deep-current rim spinning with"
    },
    "filigree": {
      "name": "Filigree",
      "desc": "Fine artisan filigree trim inlaid with"
    },
    "beacon": {
      "name": "Beacon",
      "desc": "Harbor lighthouse beacon ring pulsing"
    },
    "lattice": {
      "name": "Lattice",
      "desc": "Precision geometric lattice band woven from"
    },
    "sigil": {
      "name": "Sigil",
      "desc": "Archivist arcane sigil ring sealed in"
    },
    "crown": {
      "name": "Diadem",
      "desc": "Sovereign tiered diadem frame forged with"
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
      "region": "amber festival shrine steps"
    },
    "vault": {
      "name": "Obsidian Vault",
      "region": "faceted dark basalt chambers"
    }
  },
  "themeMoods": {
    "dusk": {
      "name": "Dusk",
      "mood": "warm sunset amber glow"
    },
    "midnight": {
      "name": "Midnight",
      "mood": "calm midnight azure sheen"
    },
    "aurora": {
      "name": "Aurora",
      "mood": "shifting emerald sky ribbons"
    },
    "horizon": {
      "name": "Horizon",
      "mood": "crisp wide-screen dawn gradient"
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
      "mood": "spectrum-split light refraction"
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
  "themeItemNameTemplate": "{biomeName} {moodName} Theme",
  "themeItemDescTemplate": "Profile backdrop blending {region} with {mood}.",
  "checkinDayVisuals": {
    "1": "Harbor Dawn • First step of your weekly streak",
    "2": "Open Sky Meadow • Daily coin & EXP boost",
    "3": "Arctic Glacier • Day 3 coin & EXP reward",
    "4": "Prism Lens Lab • Escalating Virtual Coin reward",
    "5": "Holo Symphony Stage • Creator & viewer EXP boost",
    "6": "Aurora Night Horizon • One step from Grand Day",
    "7": "Ocean Aurora • Grand Reward +90 Coins & +100 EXP"
  },
  "levelTierVisuals": {
    "0": "Open surf waters of the starting horizon",
    "1": "Exploring bright skies with your crew",
    "2": "Luminous geometric reef architecture",
    "3": "Diving deep into crystalline polar trenches",
    "4": "Abyssal hologram symphony chamber",
    "5": "Curator precision optical star chamber",
    "6": "Ocean Sovereign beneath the Aurora Borealis"
  },
  "shopVisualMap": {
    "frame_ocean": "Crisp deep-sea cyan crest glow",
    "frame_sakura": "Soft twilight blossom ring",
    "frame_cyber_gold": "Precision golden optical halo",
    "frame_aurora": "Emerald polar aurora shimmer",
    "theme_obsidian": "Deep obsidian glacial blue card",
    "theme_sakura_night": "Violet nightfall horizon theme",
    "theme_abyss_neon": "Luminous abyssal geometric matrix",
    "danmu_neon_glow": "Hologram neon danmaku glow",
    "danmu_pixel_retro": "Classic arcade bordered danmaku style",
    "danmu_sakura_gradient": "Smooth blossom-to-sky danmaku calligraphy",
    "danmu_gold_aurora": "Radiant gold aura over polar skies",
    "pack_kuro_party": "Cheerful party stickers for comments",
    "pack_sakura_chibi": "Festival chibi stickers for comments",
    "outfit_sailor_cap": "Ready to sail across open waters",
    "outfit_sakura_bow": "Autumn blossom ribbon styling",
    "outfit_cyber_visor": "Futuristic AR optics from Vektor Lab",
    "outfit_oni_mask": "Limited Kuro Matsuri stage mask",
    "outfit_crown_aurora": "Royal aurora crystal sovereign crown",
    "item_streak_freeze": "Glacial shield protecting your daily streak"
  },
  "shopCategoryFallbacks": {
    "avatar_frame": "Glowing avatar border",
    "profile_theme": "Profile card scene theme",
    "danmaku_style": "Live Danmaku text effect",
    "sticker_pack": "Community comment sticker pack",
    "mascot_outfit": "Exclusive Kuro mascot accessory",
    "default": "Daily progression utility item"
  }
};

export const enServices = {
  "moods": {
    "chill": {
      "label": "Chill",
      "tagline": "Easygoing pace to unwind"
    },
    "hype": {
      "label": "Hype",
      "tagline": "High-energy action and momentum"
    },
    "focus": {
      "label": "Focus",
      "tagline": "Deep work and steady concentration"
    },
    "cozy": {
      "label": "Cozy",
      "tagline": "Warm, comforting atmosphere"
    },
    "emotional": {
      "label": "Emotional",
      "tagline": "Heartfelt stories and moving arcs"
    },
    "funny": {
      "label": "Funny",
      "tagline": "Lighthearted comedy and laughs"
    },
    "dark": {
      "label": "Dark",
      "tagline": "Mystery, thriller, and late-night intrigue"
    },
    "educational": {
      "label": "Educational",
      "tagline": "Insights, science, and deep dives"
    }
  },
  "moodPeriods": {
    "morning": "Focused Morning",
    "midday": "Midday Discovery",
    "evening": "Evening Unwind",
    "night": "Late Night"
  },
  "xrayCategories": {
    "character": "Character",
    "voice_actor": "Voice Actor",
    "music_track": "Music Track",
    "location": "Location",
    "trivia": "Trivia"
  },
  "contrastPresets": {
    "high_contrast_dark": "High Contrast Dark",
    "high_contrast_yellow": "High Contrast Yellow",
    "light_box": "Light Box",
    "default": "Default"
  },
  "duetSupport": {
    "noMediaDevices": "This browser does not expose camera/microphone capture (getUserMedia).",
    "noMediaRecorder": "This browser does not support MediaRecorder for duet recording.",
    "noCaptureStream": "This browser does not support canvas.captureStream for duet composition."
  },
  "policyAntiHarassment": {
    "blocked": "You cannot interact with this creator because your account is on their blocklist.",
    "mentionDisabled": "This user has enabled One-click Anti-Harassment and is not receiving @ mentions.",
    "oneClickFollowedOnly": "Protected by One-click Anti-Harassment (followed accounts only).",
    "disabledAll": "This user has disabled this interaction in their Message Settings.",
    "followedOnly": "Restricted to accounts followed by this user (Anti-Harassment setting)."
  },
  "security": {
    "webAuthn": {
      "insecureContext": "WebAuthn Passkeys require a secure HTTPS or localhost origin.",
      "unsupported": "WebAuthn is not available in this WebView or browser.",
      "supported": "WebAuthn Passkeys are supported on this device."
    },
    "appCheck": {
      "configuredLabel": "reCAPTCHA Key Present (Local Client Runtime)",
      "localLabel": "Local-Only IndexedDB Mode; No Server App Check Enforcement",
      "configuredDetail": "VITE_RECAPTCHA_SITE_KEY is configured, while active persistence runs in local IndexedDB without a remote Firebase server enforcement endpoint.",
      "localDetail": "KuroTube runs in local IndexedDB / WebView mode; Firebase App Check tokens are not server-enforced here."
    },
    "checkup": {
      "passwordTitle": "Password Credential",
      "passwordDescHasPwd": "Account password is protected with PBKDF2 SHA-256.",
      "passwordDescGoogle": "Account signs in via Google without a local password.",
      "passwordVerified": "Verified",
      "passwordReview": "Review",
      "mfaTitle": "Two-Step Verification (TOTP / Passkey)",
      "mfaDesc": "Protects sign-in and sensitive actions with 6-digit codes or a device Passkey.",
      "statusEnabled": "Enabled",
      "statusDisabled": "Disabled",
      "recoveryTitle": "Backup Recovery Codes",
      "recoveryDesc": "Keep single-use backup codes in case your authenticator is lost.",
      "recoveryRemaining": "{count} Remaining",
      "sessionsTitle": "Active Session Hygiene",
      "sessionsDesc": "Revoke stale or unfamiliar devices not used in over 30 days.",
      "sessionsClean": "Clean",
      "sessionsStale": "{count} Stale",
      "appLockTitle": "Local App Lock (PIN)",
      "appLockDesc": "Locks the app screen when backgrounded or after inactivity."
    }
  },
  "demoChannelTaglines": {
    "demo_ch_1": "Open 3D Cinema, Cel-Shading & Rigging",
    "demo_ch_2": "Synth Sessions, OST & Acoustic Performances",
    "demo_ch_3": "4K Wildlife, Aurora Borealis & Space Docs",
    "demo_ch_4": "4K UHD, 240 FPS Slow-Mo & Precision Motion Lab",
    "demo_ch_5": "4K Sci-Fi, Scenic Journeys & World Docs"
  }
};

export const enAnalytics = {
  "cards": {
    "geography": {
      "title": "Geography",
      "subtitle": "Share of viewers by region",
      "expandLabel": "View all countries",
      "collapseLabel": "Show fewer countries",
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
      "label": "Antigua and Barbuda"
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
      "label": "Bosnia and Herzegovina"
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
      "label": "Central African Republic"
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
      "label": "Democratic Republic of the Congo"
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
      "label": "Federated States of Micronesia"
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
      "label": "Holy See"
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
      "label": "Republic of the Congo"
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
      "label": "Saint Kitts and Nevis"
   },
   "lc": {
      "label": "Saint Lucia"
   },
   "vc": {
      "label": "Saint Vincent and the Grenadines"
   },
   "ws": {
      "label": "Samoa"
   },
   "sm": {
      "label": "San Marino"
   },
   "st": {
      "label": "Sao Tome and Principe"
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
      "label": "Trinidad and Tobago"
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
          "label": "Other countries"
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
      "title": "Gender",
      "subtitle": "Viewer gender distribution",
      "rows": {
        "male": {
          "label": "Male"
        },
        "female": {
          "label": "Female"
        },
        "user_specified": {
          "label": "User-specified"
        }
      }
    },
    "traffic_sources": {
      "title": "How Viewers Find This Channel",
      "subtitle": "Primary traffic acquisition sources",
      "rows": {
        "yt_search": {
          "label": "YouTube Search"
        },
        "suggested": {
          "label": "Suggested Videos"
        },
        "browse": {
          "label": "Browse Features"
        },
        "external": {
          "label": "External Sources"
        },
        "channel_pages": {
          "label": "Channel Pages"
        },
        "playlists": {
          "label": "Playlists"
        },
        "notifications": {
          "label": "Notifications"
        },
        "other_sources": {
          "label": "Other Sources"
        }
      }
    },
    "device_type": {
      "title": "Device Type",
      "subtitle": "Devices used to watch your channel",
      "rows": {
        "phone": {
          "label": "Phone"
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
      "subtitle": "Audience age group breakdown",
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
      "title": "Top Subtitle/CC Languages",
      "subtitle": "Most frequently enabled caption tracks",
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
          "label": "New Zealand Sign Language"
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
          "label": "Zimbabwean Sign Language"
     },
     "cc_zu": {
          "label": "Zulu"
        },
        "cc_other": {
          "label": "Other Languages"
        }
      }
    },
    "subscriber_watch_time": {
      "title": "Follower Watch Time",
      "subtitle": "Watch time split by follow status",
      "rows": {
        "subscribed": {
          "label": "Following"
        },
        "not_subscribed": {
          "label": "Not following"
        }
      }
    },
    "returning_vs_new": {
      "title": "Returning vs. New Viewers",
      "subtitle": "Loyal audience retention vs. new reach",
      "rows": {
        "returning": {
          "label": "Returning Viewers"
        },
        "new": {
          "label": "New Viewers"
        }
      }
    },
    "viewer_activity": {
      "title": "Viewer Activity",
      "subtitle": "Relative daily activity index (0–100 scale)",
      "peakBadge": "Peak: Saturday (96)",
      "rows": {
        "mon": {
          "label": "Monday",
          "shortLabel": "Mon"
        },
        "tue": {
          "label": "Tuesday",
          "shortLabel": "Tue"
        },
        "wed": {
          "label": "Wednesday",
          "shortLabel": "Wed"
        },
        "thu": {
          "label": "Thursday",
          "shortLabel": "Thu"
        },
        "fri": {
          "label": "Friday",
          "shortLabel": "Fri"
        },
        "sat": {
          "label": "Saturday",
          "shortLabel": "Sat"
        },
        "sun": {
          "label": "Sunday",
          "shortLabel": "Sun"
        }
      }
    },
    "active_hours": {
      "title": "Most Active Viewing Hours",
      "subtitle": "Relative viewing density index per 4-hour block",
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
      "title": "Viewer Interests",
      "subtitle": "Most popular content categories among viewers",
      "rows": {
        "gaming": {
          "label": "Gaming"
        },
        "technology": {
          "label": "Technology"
        },
        "entertainment": {
          "label": "Entertainment"
        },
        "animation": {
          "label": "Animation"
        },
        "music": {
          "label": "Music"
        },
        "education": {
          "label": "Education"
        }
      }
    },
    "operating_systems": {
      "title": "Operating Systems",
      "subtitle": "Platforms used across viewer sessions",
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
          "label": "Other"
        }
      }
    },
    "average_duration": {
      "title": "Average Viewing Duration",
      "subtitle": "Distribution of audience session lengths",
      "peakBadge": "Sweet spot: 5–10 min",
      "rows": {
        "under_1": {
          "label": "Under 1 minute",
          "shortLabel": "<1m"
        },
        "1_3": {
          "label": "1–3 minutes",
          "shortLabel": "1-3m"
        },
        "3_5": {
          "label": "3–5 minutes",
          "shortLabel": "3-5m"
        },
        "5_10": {
          "label": "5–10 minutes",
          "shortLabel": "5-10m"
        },
        "10_20": {
          "label": "10–20 minutes",
          "shortLabel": "10-20m"
        },
        "over_20": {
          "label": "Over 20 minutes",
          "shortLabel": ">20m"
        }
      }
    },
    "viewing_frequency": {
      "title": "Viewing Frequency",
      "subtitle": "How often viewers return to watch",
      "rows": {
        "daily": {
          "label": "Daily"
        },
        "several_week": {
          "label": "Several times a week"
        },
        "weekly": {
          "label": "Weekly"
        },
        "several_month": {
          "label": "Several times a month"
        },
        "rarely": {
          "label": "Rarely"
        }
      }
    },
    "content_discovery": {
      "title": "Content Discovery",
      "subtitle": "How viewers discover individual videos",
      "rows": {
        "search_results": {
          "label": "Search Results"
        },
        "recommendations": {
          "label": "Recommendations"
        },
        "home_feed": {
          "label": "Home Feed"
        },
        "shared_links": {
          "label": "Shared Links"
        },
        "disc_playlists": {
          "label": "Playlists"
        },
        "channel_profile": {
          "label": "Channel Profile"
        }
      }
    },
    "audience_engagement": {
      "title": "Audience Engagement",
      "subtitle": "Breakdown of viewer interaction actions",
      "rows": {
        "likes": {
          "label": "Likes"
        },
        "comments": {
          "label": "Comments"
        },
        "shares": {
          "label": "Shares"
        },
        "playlist_saves": {
          "label": "Playlist Saves"
        },
        "other_interactions": {
          "label": "Other Interactions"
        }
      }
    },
    "location_type": {
      "title": "Viewer Location Type",
      "subtitle": "Geographical environment of viewers",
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
      "title": "Audience Language",
      "subtitle": "Primary spoken/selected language (independent of captions)",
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
          "label": "New Zealand Sign Language"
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
          "label": "Zimbabwean Sign Language"
     },
     "lang_zu": {
          "label": "Zulu"
     },
        "lang_other": {
          "label": "Other"
        }
      }
    }
  },
  "peakActivityBadgeTemplate": "Peak: {label} ({value})",
  "peakHourBadgeTemplate": "Peak: {range}"
};

export const enUi = {
  onboardingInterests: {
    Anime: "Seasonal Anime",
    Gaming: "Gaming & Esports",
    Music: "Music & J-Pop",
    VTuber: "Virtual YouTuber",
    Tech: "Tech & Coding",
    Art: "Illustration & Design",
    Cosplay: "Cosplay & Events",
    Tutorial: "Tips & Tutorials",
  },
  channelVideoFilters: {
    latest: "Latest",
    popular: "Popular",
    oldest: "Oldest",
    public: "Public",
    private: "Private",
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
    gamer: "Gamer Tako",
    music: "Music Tako",
    artist: "Artist Tako",
    idol: "Idol Tako",
    mecha: "Mecha Tako",
  },
  settingsFeedbackCategories: {
    other: "General",
    playback: "Player & Danmaku",
    accessibility: "Subtitles & UI",
    bug: "Bug & Crash",
    feature: "Feature Suggestion",
    safety: "Safety & Privacy",
  },
  postComposer: {
    vibes: {
      update: "Update",
      sakuga: "Sakuga",
      music: "Music",
      discussion: "Discussion",
      bts: "Behind the Scenes",
    },
    templates: {
      release: {
        label: "Release Announcement",
        text: "The latest episode is out now! Which scene gave you chills the most? #newrelease #anime",
      },
      tanya: {
        label: "Ask Fans",
        text: "Who gets your vote for best moment or character this week? Share your thoughts in the comments! #anime",
      },
      sakuga: {
        label: "Sakuga Spotlight",
        text: "Frame-by-frame animation breakdown of our favorite climax scene. The motion detail is unreal! #sakuga",
      },
      bts: {
        label: "Behind the Scenes",
        text: "A sneak peek of this week’s production process before heading into final render! #behindthescenes",
      },
    },
  },
  preflightQa: {
    capability: {
      confirmed: "Confirmed",
      estimated: "Estimated",
      unsupported: "Unsupported",
    },
    severity: {
      critical: "Critical (Blocks Publish)",
      warning: "Warning (Dismissible)",
      informational: "Informational",
    },
  },
  studioGalleryClips: {
    clip_spring_opener: "KuroTube Horizontal Cinematic Opener",
    clip_synth_session: "Synth & Live Studio Audio Session",
    clip_elephants_reel: "Mecha Animation & 3D Render Reel",
    clip_sakura_concert: "Kuro Matsuri Night Festival Highlight",
    clip_glacier_expedition: "Ocean & Arctic Pole Documentary",
    clip_vertical_short: "KuroTube Vertical Shorts Clip",
    clip_moon_tycho: "Tycho Lunar Crater HD Timelapse",
    clip_fractal_cube: "60FPS Fractal Cube Shader Simulation",
    clip_ocean_splash: "120FPS Ocean Waves Slow Motion",
    clip_short_cosplay: "KuroTube Character Costume Teaser",
    clip_bbb_nest: "Classic Morning Animation Cutscene",
    clip_kangaroo_wild: "Australian Wildlife & Nature Clip",
  },
  studioPostingPicks: {
    pick_1: "Kuro Matsuri Festival",
    pick_2: "Studio Animation Clip",
    pick_3: "Sakura Short Spotlight",
  },
  studioShortsMode: {
    audioSakuraBeat: "Sakura Wave Lo-Fi",
    backdrops: {
      none: "No Backdrop",
      stage_sakura: "Festival Stage",
      stage_glacier: "Nordic Glacier",
      stage_aurora: "Aurora Borealis",
    },
  },
  playerFeedbackIssues: {
    endless_buffering: "Endless buffering",
    playback_stuttering: "Playback stuttering",
    page_hijacking: "Page hijacking",
    progress_not_working: "Progress bar not working",
    black_screen: "Black screen",
    av_out_of_sync: "Audio/video out of sync",
    danmu_not_displayed: "Danmu not displayed",
    poor_quality: "Poor video quality",
  },
  reportReasons: {
    spam: "Spam or misleading content",
    copyright: "Copyright infringement / re-upload",
    harassment: "Hate speech or harassment",
    inappropriate: "Adult content / explicit violence",
    other: "Other",
  },
  timelineReactions: {
    hype: "Hype",
    funny: "Funny",
    amazed: "Amazed",
    moved: "Moved",
    love: "Love",
    awesome: "Awesome",
  },
  channelTabs: {
    home: "Home",
    video: "Videos",
    short: "Shorts",
    live: "Live",
    playlist: "Playlists",
    posts: "Posts",
  },
  downloadFilterTabs: {
    all: "All",
    anime: "Anime",
    original: "Originals",
    mv: "MV & Music",
  },
  helpCenter: {
    quickTags: {
      Danmaku: "Danmaku",
      Subtitle: "Subtitle",
      "60FPS": "60FPS",
      Download: "Download",
      PiP: "PiP",
      Account: "Account",
    },
    categories: {
      "Account" : "Account & Profile",
      "Watching videos": "Playback & 60FPS",
      "Uploading videos": "Creator Studio",
      "Comments" : "Comments & Danmaku",
      "Security & privacy": "Security & Privacy",
      "Technical issues": "Bugs & Technical",
      " Other" : "Other",
    },
    topicSettingsMap: {
      "Video Playback": "Playback Settings",
      "Accessibility & Display": "Accessibility Settings",
      "Library & Offline": "Download Settings",
      "Notifications & Digest": "Notification Settings",
      "Security & Privacy": "Security & Privacy",
      "Anti-Harassment & Safety": "Comment Safety",
      "Time Management & Wellbeing": "Digital Wellbeing",
      "Interaction & Community": "Interaction Settings",
      "Account & Profile": "Account Settings",
      "Subscriptions & Feed": "Feed Settings",
      "Creator Studio": "Open Creator Studio",
      "KuroShorts" : "Open KuroShorts",
      "Technical Support": "Help & Diagnostics",
    },
  },
  homeFeedTabs: {
    recommended: "Recommended",
    popular: "Popular",
    latest: "Latest",
    following: "Following",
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
    all: "All",
    comments: "Comments",
    mentions: "Mentions",
    subscriptions: "Following",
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
      all: "All",
      mascot_outfit: "Outfits",
      avatar_frame: "Frames",
      profile_theme: "Themes",
      danmaku_style: "Danmaku",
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
      love: "Love",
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
    audioSync: "Audio out of sync",
    blurry: "Blurry video quality",
    subtitles: "Mismatched subtitles",
    buttons: "Buttons not responding",
    layout: "Screen layout issue",
  },
} as const;

export const enSeed = {
  notifications: {
    n1: {
      author: "Kagero Renderworks",
      title: "Kagero Renderworks",
      message: "Uploaded: Big Buck Bunny 4K 60fps — Blender Open-Source Animated Film.",
      timeAgo: "16 hours ago",
    },
    n2: {
      author: "Vektor Optik Lab",
      title: "Vektor Optik Lab",
      message: "Uploaded: Fast Motion Test 240 FPS & Native 120 FPS Benchmark.",
      timeAgo: "5 hours ago",
    },
    n3: {
      author: "For You",
      title: "For You",
      message: "Aurora Borealis Time-Lapse — Northern Lights Green Sky 1080p",
      timeAgo: "35 mins ago",
    },
    n4: {
      author: "For You",
      title: "For You",
      message: "Hyperbubble — A Synthesizer for Christmas [Official MV HD]",
      timeAgo: "7 hours ago",
    },
    n5: {
      author: "You received 6 likes",
      title: "You received 6 likes",
      message: "\"The 60 FPS animation detail is super crisp!\" on Big Buck Bunny 4K",
      timeAgo: "2 hours ago",
    },
    n6: {
      author: "KuroTube System",
      title: "KuroTube Update v1.1.7",
      message: "4K & 240 FPS video catalog and multi-window support are now active!",
      timeAgo: "4 hours ago",
    },
    n7: {
      author: "Nadia Kirana",
      title: "Nadia Kirana",
      message: "Replied to your comment: \"Totally agree, the Spring forest scene is stunning!\"",
      timeAgo: "1 day ago",
    },
    n8: {
      author: "Bagas Prakoso",
      title: "Bagas Prakoso",
      message: "Mentioned you in a comment: \"@takokuro check out this 240 FPS demo\"",
      timeAgo: "2 days ago",
    },
    welcome: {
      senderName: "KuroTube System",
      title: "Welcome to KuroTube!",
      message: "Your creator account is ready. Explore profile features, analytics, and upload your best work.",
    },
  },
  simulatedNotifications: {
    justNow: "Just now",
    uploadSintel: "Uploaded: Sintel 1080p Blender Open Movie Review!",
    mentionFractal: "Mentioned you in a comment: \"@takokuro check out this new 4K 50fps fractal!\"",
    premiereWildlife: "Started 4K 60FPS Premiere: World Wildlife Documentary",
    likedSynth: "Liked your comment: \"Hyperbubble analog synth sounds amazing\"",
  },
  relativeTime: {
    justNow: "Just now",
    yesterday: "Yesterday",
    lastWeek: "Last week",
    lastMonth: "Last month",
    today: "Today",
    secondsAgo: "{count}s ago",
    minutesAgo: "{count} mins ago",
    hoursAgo: "{count} hours ago",
    daysAgo: "{count} days ago",
    weeksAgo: "{count} weeks ago",
    monthsAgo: "{count} months ago",
    yearsAgo: "{count} years ago",
  },
  notificationDigest: {
    forYou: "For You",
    receivedLikes: "You received {count} likes",
    dailyDigest: "Daily Digest",
    weeklyDigest: "Weekly Digest",
    digestSummary: "Digest Summary",
    digestSuffix: "Digest",
    digestCount: "{cadence} Digest: {count} updates",
    updatesFromChannels: "{count} updates from {channels} channels ({cadence}).",
    noNewUpdates: "No new updates for {cadence} digest ({period}).",
    uploadedPrefix: "Uploaded: ",
    mentionedPrefix: "Mentioned you in a comment: ",
    repliedPrefix: "Replied to your comment: ",
    likedPrefix: "Liked your comment: ",
    premierePrefix: "Started 4K 60FPS Premiere: ",
    summaryUpdates: "You have {count} updates in this summary.",
  },
  eqPresets: {
    flat: "Flat",
    anime_ost: "Anime OST",
    anime_vocals: "Anime Vocals",
    voice: "Voice Boost",
    bass_boost: "Bass Boost",
    concert: "Concert",
    night: "Night Mode",
  },
  shortcutActions: {
    play_pause: "Play / Pause",
    seek_back: "Seek Backward",
    seek_forward: "Seek Forward",
    mute: "Mute Audio",
    fullscreen: "Fullscreen",
    theater: "Theater Mode",
    captions: "Captions / Subtitles",
    danmaku: "Toggle Danmaku",
    pip: "Picture-in-Picture",
    volume_up: "Volume Up",
    volume_down: "Volume Down",
    help: "Keyboard Shortcuts",
  },
  helpCategories: {
    All: "All",
    "Accessibility & Display": "Accessibility & Display",
    "Account & Profile": "Account & Profile",
    "Anti-Harassment & Safety": "Anti-Harassment & Safety",
    "Technical Support": "Technical Support",
    "Interaction & Community": "Interaction & Community",
    "Security & Privacy": "Security & Privacy",
    "Clips" : "Clips",
    "Clips, Notes & X-Ray": "Clips, Notes & X-Ray",
    "Library & Offline": "Library & Offline",
    "KuroShorts" : "KuroShorts",
    "Subscriptions & Feed": "Subscriptions & Feed",
    "Time Management & Wellbeing": "Time Management & Wellbeing",
    "Getting Started & Navigation": "Getting Started & Navigation",
    "Study Mode": "Study Mode",
    "Study Mode, Series & Circles": "Study Mode, Series & Circles",
    "My KuroCoin & Monetization": "My KuroCoin & Monetization",
    "Notifications & Digest": "Notifications & Digest",
    "Video Playback": "Video Playback",
    "Search & Personalization": "Search & Personalization",
    "Creator Studio": "Creator Studio",
  },
  seedUsers: {
    adminBio: "Official KuroTube Platform administrator. Overseeing community safety and stability.",
    creatorBio: "Official KuroTube Creator channel. Releasing quality content every Saturday!",
    modBio: "KuroTube community moderator.",
    viewerBio: "Hardcore anime fan & loyal KuroTube viewer.",
  },
  demoSeed: {
    deletingProgress: "Removing demo documents in {collection}...",
    deletingMediaProgress: "Cleaning up media files in Storage /demo/...",
    deletingDone: "Done! Removed {deletedDocs} documents and {deletedFiles} /demo/ files.",
    chapterIntro: "Opening & Intro",
    chapterMain: "Main Scene",
    chapterOutro: "Summary & Outro",
    danmakuSmooth: "Native {quality} • {fps} FPS stream is silky smooth!",
    danmakuSync: "Audio and visuals are perfectly synced!",
    pinnedComment: "Official open-licensed {quality} ({fps} FPS) stream — plays smoothly right away!",
    demoGenerationAborted: "Demo data generation was canceled.",
    preparingUsers: "Preparing demo viewer account {index}/{total}: {name}",
    preparingChannels: "Preparing demo channel {index}/{total}: {name}",
    preparingVideos: "Preparing video {index}/{total}: {title}...",
    preparingShorts: "Preparing Short {index}/{total}: {title}...",
    preparingBanners: "Preparing featured banners & demo playlist...",
    fillDone: "Done! {videos} 16:9 open-source videos & {shorts} Shorts are ready to watch.",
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
    welcome: "Welcome to KuroTube: {title}",
    opening: "Opening sequence featuring crisp visual framing and balanced audio.",
    mainScene: "Presenting the main scene synchronized accurately with playback.",
    motionClarity: "Notice the motion clarity, color grading, and smooth scene transitions.",
    adaptivePlayback: "Adaptive playback keeps subtitles tightly aligned with every timestamp.",
    switchTracks: "Switch between Demo tracks or AI translations anytime from the subtitle menu.",
    closing: "Approaching the closing segment and summary highlights.",
    thanks: "Thank you for watching {title} on KuroTube.",
  },
  stage11Seed: {
    serAzureSynopsis: "A cyberpunk ocean explorer's expedition through sunken tower ruins to recover lost fragments of world memory.",
    serSakuraSynopsis: "A musical anime series about an electronic synth producer duo blending traditional melodies with modern beats.",
    ssnAzure1Synopsis: "The beginning of the descent into the first abyssal zone.",
    ssnAzure2Synopsis: "Confrontation at the tower core at 8,000 meters depth.",
    epAz101Title: "Gate of the Blue Ocean",
    epAz101Synopsis: "Kuro unseals the first ocean tower and discovers a mysterious vocal signal.",
    epAz102Title: "Echoes in the Glass Corridor",
    epAz102Synopsis: "First encounter with the guardian of the underwater corridor.",
    epAz201Title: "Awakening of the Neon Reactor",
    epAz201Synopsis: "Entering the second season with a new navigation system and twin challenges.",
    epSk101Title: "First Note in Shibuya",
    epSk101Synopsis: "Debut rooftop stage performance at dusk.",
    relAzEp3Title: "Symphony of the Deep Current",
    relSkEp2Title: "Spring Night Resonance",
    relAzEp4Title: "Light at the Trench's End",
    reqJaNote: "Full Japanese subtitles needed with opening dialogue timing.",
    reqIdNote: "Indonesian voiceover dubbing for episode 2 lore narration.",
    ievDecisionTitle: "Azure Tower Crossroads",
    ievDecisionPrompt: "Choose the dive route for the next scene:",
    ievChoiceCorridor: "Enter Glass Corridor (0:14)",
    ievChoiceReactor: "Dive into Neon Reactor (0:02)",
    ievQuizTitle: "Ocean Lore Quiz",
    ievQuizPrompt: "What is the main energy source inside Deep Azure Tower?",
    ievQuizExplanation: "The Blue Resonance Core maintains deep-sea pressure stability.",
    ievQuizChoiceA: "Blue Resonance Core",
    ievQuizChoiceB: "Red Volcanic Crystal",
    ievQuizChoiceC: "South Cloud Turbine",
  },
  communityDemoPosts: [
    {
      id: "demo_c1",
      text: "Behind the scenes of Episode 02 \"Starlight Journey\": sunset sky coloring and neon glow lighting have now entered final compositing. Thank you all for your patience!",
      createdAt: "2h ago",
      likes: 428,
      commentsCount: 36,
      imageUrl: "./thumbnails/demo_vid_01.jpg",
      sampleReplies: [
        {
          id: "r1",
          author: "Renji Animation",
          text: "The lighting gradients look so alive! Cannot wait for the release.",
          time: "1h ago",
        },
        {
          id: "r2",
          author: "Mika_Ch",
          text: "Will there be a behind-the-scenes breakdown from the compositing team too?",
          time: "42m ago",
        },
      ],
    },
    {
      id: "demo_c2",
      text: "Help us pick the end-of-month special on KuroTube! The winning option will go straight into production with the studio team next week.",
      createdAt: "1d ago",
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
          text: "Voted for Acoustic Remix MV! Have had the original on repeat.",
          time: "18h ago",
        },
      ],
    },
    {
      id: "demo_c3",
      text: "The background score and opening theme archive for \"Neo Tokyo Dream\" is now available in master audio quality directly inside the channel playlists.",
      createdAt: "4d ago",
      likes: 319,
      commentsCount: 27,
      imageUrl: "./thumbnails/demo_vid_08.jpg",
      sampleReplies: [
        {
          id: "r4",
          author: "SoraSynth",
          text: "The bass mastering and ambient pads sound crystal clear on headphones.",
          time: "3d ago",
        },
      ],
    },
    {
      id: "demo_c4",
      text: "Passed 1,000 followers together with the community! Every comment, piece of feedback, and show of support fuels our commitment to independent animation quality.",
      createdAt: "1w ago",
      likes: 894,
      commentsCount: 112,
      sampleReplies: [
        {
          id: "r5",
          author: "Hana_Art",
          text: "Congrats on the milestone! Keep creating for the animation community.",
          time: "5d ago",
        },
      ],
    },
    {
      id: "demo_c5",
      text: "We are preparing new multi-language subtitle support for our classic episode archive. Drop any language requests or glossary fixes you want added below.",
      createdAt: "2w ago",
      likes: 245,
      commentsCount: 63,
      imageUrl: "./thumbnails/demo_vid_09.jpg",
      sampleReplies: [
        {
          id: "r6",
          author: "Natsume_Sub",
          text: "Dual-line Indonesian and Japanese subtitles would be super helpful for studying!",
          time: "1w ago",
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
      happy: "Happy! (≧▽≦)♡",
      sad: "Sad... (╥﹏╥)",
      scared: "Spooked! (⊙д⊙)",
      angry: "Feisty! (ง •̀_•́)ง",
      jealous: "Jealous! (¬_¬')",
      love: "Full of love! ᥫ᭡(˶ᵔ ᵕ ᵔ˶)",
      excited: "Super hyped! ヽ(>∀<☆)ノ",
      winking: "Winking! (｡•̀ᴗ-)✧",
      thinking: "Pondering anime... (￣ω￣;)",
      "thumbs-up": "Awesome! (๑˃ᴗ˂)ﻭ",
    },
  },
  studioShorts: {
    effectLabelsEn: ["No Effect", "Kuro HUD", "Sakura Frame", "Studio Vignette"],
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
  welcomeUser: "Welcome, {username}",
  videosAvailable: "{count} videos available",
  downloadedFile: "Downloaded {fileName}",
  externalLinkWarning: "You are leaving {brand} for a third-party site. Make sure you trust this domain before entering personal information or passwords.",
  channelNoVideosInCategory: "No videos found in \"{category}\".",
  memoriesWatchedYearsAgoOne: "{channelName} • Watched {yearsAgo} year ago",
  memoriesWatchedYearsAgoOther: "{channelName} • Watched {yearsAgo} years ago",
  memoriesYearsAgoGroupOne: "{yearsAgo} Year Ago ({year})",
  memoriesYearsAgoGroupOther: "{yearsAgo} Years Ago ({year})",
  memoriesYearsAgoHeaderOne: "{yearsAgo} Year Ago • {year}",
  memoriesYearsAgoHeaderOther: "{yearsAgo} Years Ago • {year}",
  memoriesItemCountOne: "{count} memory",
  memoriesItemCountOther: "{count} memories",
  wantTo: "Want to {resolvedAction}?",
  stepOf3AccountPersonalization: "Step {step} of 3: Account Personalization",
  copiedToClipboard: "{label} copied to clipboard",
  views: "{formattedViews} views",
  followers: "{formattedSubs} followers",
  posts: "{channelTitle} Posts",
  postsBy: "Posts by {channelTitle}",
  voted: "Voted: {label}",
  inviteCodeCopied: "Invite code {inviteCode} copied!",
  approved: "{displayName} approved.",
  roleChangedTo: "Role changed to {nextRole}.",
  feedUrlCopied: "{format} feed URL copied",
  xmlFileDownloaded: "{format} XML file downloaded",
  subscribeRssOrAtomFor: "Subscribe RSS or Atom for {targetTitle}",
  rssAtomFeed: "RSS & Atom Feed {targetTitle}",
  totalPublicItems: "Total public items: {totalItems}",
  xmlPreview: "XML Preview ({format})",
  downloadXml: "Download .{format}.xml",
  opmlImportFollowedDuplicateFailed: "OPML Import: +{subscribedCount} followed, {duplicateCount} duplicate, {failedCount} failed",
  xxeAntiSsrfValidationActiveMax: "XXE & anti-SSRF validation active • Max {value1} outlines per import",
  extraOutlinesExceededTheLimitAnd: "{truncatedCount} extra outlines exceeded the {maxLimit} limit and were skipped.",
  confirmImportChannels: "Confirm Import ({readyCount} Channels)",
  importResultSucceededDuplicateFailed: "Import Result: {subscribedCount} succeeded • {duplicateCount} duplicate • {failedCount} failed",
  retryFailedItems: "Retry {retryableFailedItemsCount} Failed Items",
  guides: "{helpTopicsCount} Guides",
  searchFromHelpGuidesEG: "Search from {helpTopicsCount} help guides (e.g. 4K, subtitle, account, download)...",
  tryChangingYourSearchKeywordOr: "Try changing your search keyword or choose another category from the {helpTopicsCount} available topics.",
  showAll: "Show All ({helpTopicsCount})",
  steps: "{stepsCount} steps",
  loadMoreRemaining: "Load More ({visibleCount} remaining)",
  kidsProfileCreated: "Kids profile \"{kidsName}\" created!",
  uploading: "Uploading {bannerProgress}%",
  links: "{linksCount} links",
  swappedWith: "Swapped \"{keyName}\" with \"{conflictLabel}\".",
  shortcutUpdatedTo: "Shortcut updated to \"{keyName}\"",
  lowContrast1451: "Low contrast ({contrast}:1 < 4.5:1 WCAG AA).",
  securityScore100: "Security Score: {score}/100",
  activeSessions: "Active Sessions ({sessionsCount})",
  youCanChangeYourNicknameAgain: "You can change your nickname again in {cooldownDaysLeft} day(s).",
  cooldownNoteD: "Cooldown note: {cooldownDaysLeft}d",
  saveDateOfBirthAs: "Save date of birth as \"{value1}\"?",
  avgMinDaily: "Avg {avgMinutes} min daily",
  everyMin: "Every {breakIntervalMinutes} min",
  getAllYourNotificationsAsA: "Get all your notifications as a daily digest at {value1}. Tap to customize delivery time.",
  silenceNotificationsDuringTapToCustomize: "Silence notifications during {value1} – {value2}. Tap to customize time.",
  currentBrowserPermission: "Current Browser Permission: {notifPerm}",
  browserNotificationPermission: "Browser notification permission: {res}",
  cleared: "Cleared {value1}",
  thisClearsTemporaryThumbnailsSearchCache: "This clears temporary thumbnails, search cache, and runtime caches (~{value1}). Your saved offline downloads and account login stay intact.",
  effectiveCapP: "Effective cap: {effectiveRes}p",
  removeDownloadedVideoSFromThis: "Remove {count} downloaded video(s) ({value2}) from this device? Online bookmarks and playlists stay intact.",
  feedbackReceivedRefThankYouFor: "Feedback received (Ref: {feedbackSubmittedRef}). Thank you for helping improve KuroTube!",
  updated: "Updated {name}",
  muted: "{authorName} muted.",
  blocked: "{authorName} blocked.",
  postIn: "Post in {circleName}",
  imageAttachments9: "Image Attachments ({totalImages}/9)",
  pollOptions5: "Poll Options ({pollOptionsCount}/5)",
  option: "Option {value1}",
  attachScene: "Attach scene {value1}",
  scene: "Scene {value1}",
  startAt: "Start at {formattedTs}",
  experimentStatusUpdated: "Experiment status updated ({action}).",
  passedWithNoCriticalIssuesWarning: "Passed with no critical issues ({warning} warning(s))",
  aspectResolutionContrastHeuristicsOverlapCps: "Aspect/resolution/contrast heuristics + overlap & {subtitleMaxCpsWarn} CPS limit",
  contributionApprovedAddedAsAnOfficial: "Contribution \"{label}\" approved & added as an official track! (+50 EXP for {contributorName})",
  xRayCardApprovedPublished: "X-Ray Card \"{title}\" approved & published.",
  editDetails: "Edit details {title}",
  play: "Play {title}",
  searchLanguagesEnglishIndonesian: "Search {WORLD_LANGUAGESCount}+ languages (English, Indonesian, 日本語, العربية...)",
  close: "Close {title}",
  videos: "{value1} videos",
  originalVideoLanguageLanguages: "Original Video Language ({WORLD_LANGUAGESCount}+ Languages)",
  lyrics: "Lyrics ({value1})",
  dubbing: "{value1} Dubbing",
  version: "{value1} Version",
  supports1UpToGlobalLanguages: "Supports >1 up to {WORLD_LANGUAGESCount}+ global languages",
  lyrics_2: "Lyrics ({lyricsCount})",
  languages: "{WORLD_LANGUAGESCount}+ languages",
  captionValidationCuesMaxChSec: "Caption Validation: {cuesCount} cues • Max {maxCps} ch/sec",
  orAutoGenerateAiSubtitlesIn: "Or auto-generate AI Subtitles in any of {WORLD_LANGUAGESCount}+ languages:",
  generateAiSubtitles: "Generate AI Subtitles ({value1})",
  lines: "{linesCount} lines",
  previewS: "Preview @ {value1}s",
  tipUploadRepeatedlyToAddUp: "Tip: Upload repeatedly to add up to {WORLD_LANGUAGESCount}+ languages, or select multiple files at once (suffixes like ",
  tipAddVideoVersionsInUp: "Tip: Add video versions in up to {WORLD_LANGUAGESCount}+ languages or upload multiple files at once.",
  attachedTracks: "Attached Tracks ({tracksCount})",
  deleteTrack: "Delete track {label}",
  uploadThumbnailsForUpToViewer: "Upload thumbnails for up to {WORLD_LANGUAGESCount}+ viewer languages (Optional)",
  uploadYourOwnCustomThumbnailImages: "Upload your own custom thumbnail images per language (up to {WORLD_LANGUAGESCount}+ global languages). Thumbnails in the feed & player automatically match the viewer's app or device language.",
  addLanguageThumbnailAttached: "Add Language Thumbnail ({entriesCount} attached)",
  replaceThumbnailImage: "Replace Thumbnail Image ({selectedLang})",
  thumbnailTranslations: "Thumbnail Translations ({entriesCount})",
  replaceImage: "Replace {langCode} image",
  deleteThumbnailTranslation: "Delete thumbnail translation {langCode}",
  noActiveWebhookIsSubscribedTo: "No active webhook is subscribed to {eventType}.",
  webhookSDelivered: "{delivered} webhook(s) delivered.",
  uploading_2: "Uploading {value1}%...",
  isLiveNow: "{hostName} is live now!",
  visibilityUpdatedForVideos: "Visibility updated for {selectedIdsCount} videos",
  zoneUpdatedForVideos: "Zone updated for {selectedIdsCount} videos",
  videosDeleted: "{selectedIdsCount} videos deleted",
  select: "Select {title}",
  deleteText: "Delete {title}",
  commentsOnYourVideos: "Comments on Your Videos ({commentsCount})",
  danmakuOnYourVideos: "Danmaku on Your Videos ({danmakuListCount})",
  yourPlaylists: "Your Playlists ({playlistsCount})",
  deletePlaylist: "Delete playlist {title}",
  communityPosts: "Community Posts ({postsCount})",
  seriesCreated: "Series \"{title}\" created!",
  seasonAdded: "Season {nextNum} added!",
  seasonTitle: "Season {value1} title",
  remixFrom: "Remix from {value1}{title}{value3}",
  audioSpeedX: "Audio: {selectedAudioTitle} ({artist}) • Speed {speedMultiplier}x",
  remixOf: "Remix of {title}",
  shortsDurationSeconds15To180: "Shorts duration {durationLimitSec} seconds (15 to 180 seconds)",
  uploadIsReadyToEditDetails: "Upload \"{title}\" is ready to edit details",
  uploadSPausedTapResumeTo: "{interruptedCount} upload(s) paused. Tap Resume to continue saved chunks.",
  languageThumbnailReadyToSave: "Language thumbnail ({langCode}) ready to save",
  languageThumbnailsReadyToSave: "{addedCount} language thumbnails ready to save",
  thumbnailTranslationRemoved: "Thumbnail translation ({langCode}) removed",
  playlistCreated: "Playlist \"{title}\" created",
  trackAdded: "{type} track \"{label}\" added",
  lyricsTrackSaved: "Lyrics track \"{label}\" saved!",
  audioDescription: "Audio Description {langDisplay}",
  signLanguage: "Sign Language {langDisplay}",
  multiLanguageTracksAdded: "{createdListCount} multi-language {type} tracks added",
  aiSubtitlesGenerated: "AI subtitles ({label}) generated",
  more: "{value1} (+{value2} more)",
  tags: "Tags ({parsedTagCount})",
  mentioning: "Mentioning {value1}",
  sponsoredBy: "Sponsored by {paidPromotionBrand}",
  multiLanguage: "Multi-language ({WORLD_LANGUAGESCount}+)",
  subtitles: "{subtitleTracksListCount} subtitles ({value2})",
  tracks: "{audioTracksListCount} tracks ({value2})",
  videos_2: "{videoTracksListCount} videos ({value2})",
  languages_2: "{localizedLangCodesCount} languages ({value2})",
  chapters: "{chaptersCount} chapters • {title}",
  cardsEndScreens: "{videoCardsCount} cards • {endScreensCount} end screens",
  criticalIssuesBlockingPublish: "{criticalCount} critical issues blocking publish",
  warnings: "{warningCount} warnings {value2}",
  cardPublishedToXRay: "Card \"{title}\" published to X-Ray!",
  endSecondsMaxS: "End (seconds, max {value1}s)",
  activeChapters: "Active Chapters ({mergedChaptersCount})",
  communitySuggestions: "Community Suggestions ({pendingOrOtherCount})",
  playlistCreatedVideoSaved: "Playlist \"{title}\" created & video saved!",
  scanWithAPhoneCameraTo: "Scan with a phone camera to open the video directly{value1}.",
  sendReaction: "Send {label} reaction",
  capacityParticipantsMinToTalk: "Capacity {previewCount}/{VOICE_ROOM_MAX_PEERS} participants (min {VOICE_ROOM_MIN_PEERS} to talk)",
  microphone: "Microphone {value1}",
  waitingForOtherParticipantsToJoin: "Waiting for other participants to join (min {VOICE_ROOM_MIN_PEERS} participants for active call).",
  doneDemoVideosShortsCreated: "Done! {createdVideos} demo videos & {createdShorts} Shorts created.",
  demoDocsFilesDeleted: "{deletedDocs} demo docs & {deletedFiles} files deleted.",
  feedbackStatusUpdatedTo: "Feedback status updated to \"{nextStatus}\".",
  videoPublished: "Video \"{title}\" published!",
  olderDemoVideosDetectedPress: "{demoStatus} older demo videos detected. Press ",
  filterShopItems: "Filter {gShopItemsCount} shop items...",
  unfollowed: "Unfollowed {channelTitleText}",
  following: "Following {channelTitleText}",
  playing: "Playing: {title}",
  playingShort: "Playing Short: {title}",
  videoDownloadedPToOfflineLibrary: "Video downloaded ({effectivePx}p) to Offline library!",
  membersOwner: "{membersCount} members • #{topicTag} • Owner: {ownerName}",
  shareAPostIn: "Share a post in {name}...",
  writeAMessageSlowModeS: "Write a message (slow mode {slowModeSec}s)...",
  roomCreated: "Room #{name} created!",
  circleCreated: "Circle \"{name}\" created!",
  membersPosts: "{membersCount} members • {postsCount} posts • #{topicTag}",
  likeClip: "Like clip {title}",
  shareClip: "Share clip {title}",
  deleteClip: "Delete clip {title}",
  removedFromOfflineStorage: "\"{title}\" removed from offline storage",
  playingAllOfflineVideosVideos: "Playing all offline videos ({filteredVideosCount} videos)",
  offlineSuggestionsMatchingYourQualityPreference: "Offline suggestions matching your quality preference ({effectiveDownloadPx}p)",
  allOfflineVideosWillBeRemoved: "All {videosCount} offline videos ({totalUsedFormatted}) will be removed from local storage on this device.",
  noTopicsMatchedTryAnotherKeyword: "No topics matched \"{searchQuery}\". Try another keyword, browse all guides, or use the contact form below.",
  browseAllTopics: "Browse All Topics ({helpTopicsCount})",
  browseAllKurotubeHelpGuides: "Browse All {helpTopicsCount} KuroTube Help Guides",
  exploreFullscreenDirectoryWithCategoryFilters: "Explore fullscreen directory with {helpCategoriesCount} category filters and instant search",
  reportSavedRefThankYou: "Report saved (Ref: {submittedTicketRef}). Thank you!",
  guideSteps: "{stepsCount} guide steps",
  step: "Step {step}: {title}",
  relatedTopicsIn: "Related Topics in {value1}",
  noNonDemoActivityHistoryYet: "No non-demo activity history yet in {year}. Watch original uploaded videos, create clips, or save notes to automatically fill your KuroWrapped.",
  versionUpdated: "Version {value1} · Updated {value2}",
  memoriesFromPastYearS: "{totalItems} memories from {groupsCount} past year(s)",
  noMemoriesForYet: "No memories for {monthDayLabel} yet",
  noMemoriesInThisCategoryFor: "No memories in this category for {monthDayLabel}.",
  memoryCardPreview: "Memory Card Preview {year}",
  blocked_2: "{name} blocked.",
  notificationsFromMuted: "Notifications from \"{author}\" muted",
  channelRuleForUpdated: "Channel rule for {author} updated.",
  noNotificationsFoundFor: "No notifications found for \"{searchKeyword}\".",
  muteNotifications: "Mute {author} notifications",
  hiddenVideos: "Hidden Videos ({vaultVideoIdsCount})",
  hiddenPlaylists: "Hidden Playlists ({vaultPlaylistIdsCount})",
  backTo: "Back to {backLabel}",
  duetFrom: "Duet from {originalChannelName}",
  comments: "Comments ({commentsCount})",
  maximumSourceResolution: "Maximum source resolution ({sourceWidth}×{sourceHeight})",
  selectVideoFor: "Select video for {label}",
  pause: "Pause {label}",
  unmute: "Unmute {label}",
  speed: "Speed {label}",
  mascotAnimation: "Mascot Animation {value1}",
  expressionSelected: "Expression selected: {expr}",
  postsDiscussingThisTopic: "{postsCount} posts discussing this topic",
  noPostsYetFor: "No posts yet for #{cleanTag}",
  beTheFirstToStartA: "Be the first to start a discussion with #{cleanTag}.",
  limitM: "Limit {dailyLimitMinutes}m",
  dailyLimitOfMinutesReachedToday: "Daily limit of {dailyLimitMinutes} minutes reached today. Consider taking a short break.",
  gentleReminderAfterExceedingDailyDuration: "Gentle reminder after exceeding daily duration ({dailyLimitMinutes} min)",
  kuroBreakReminderMin: "Kuro Break Reminder ({breakIntervalMinutes} min)",
  switchedTo: "Switched to @{username} ({role})",
  role: "Role @{username} -> {newRole}",
  deleteDocument: "Delete document {path}?",
  collectionIsEmpty: "Collection \"{activeCollection}\" is empty.",
  inbox: "Inbox ({emailsCount})",
  invalidTimestampOnLine: "Invalid timestamp on line \"{line}\".",
  linesExceedTheReadingSpeedThreshold: "{fastCuesCount} lines exceed the reading speed threshold of {maxCpsThreshold} chars/sec (max {maxCps} chars/sec).",
  aRequestForThisVideoAlready: "A {type} request ({cleanLang}) for this video already exists on the board.",
  thisRequestIsCurrentlyBeingWorked: "This request is currently being worked on by {value1}.",
  requestTimedOutAfterMs: "Request timed out after {timeoutMs}ms",
  attemptLimitReachedDeliveryMovedTo: "Attempt limit ({maxAttempts}/{maxAttempts2}) reached — delivery moved to Dead Letter status.",
  requiresAtLeastLevelToUnlock: "Requires at least Level {minLevel} to unlock this item.",
  accountTemporarilyLockedDueToToo: "Account temporarily locked due to too many failed attempts. Please try again in {remainingMinutes} minutes.",
  tooManyFailedAttemptsAccountLocked: "Too many failed attempts. Account locked for {LOCKOUT_MINUTES} minutes.",
  incorrectPasswordRemainingAttempts: "Incorrect password. Remaining attempts: {attempts}",
  usernameIsAlreadyTakenPleaseChoose: "Username @{username} is already taken. Please choose another username.",
  emailIsAlreadyRegisteredPleaseSign: "Email {email} is already registered. Please sign in or use another email.",
  usernameIsAlreadyTaken: "Username @{cleanUsername} is already taken.",
  securityPolicyAccessDeniedOn: "[Security Policy] Access denied on {collection}:{action} - {message}",
  documentSizeKbExceedsTheKb: "Document size ({value1} KB) exceeds the {maxDocumentSizeKb} KB limit",
  roleDoesNotHavePermissionFor: "Role '{currentRole}' does not have permission for action '{action}'",
  totpVerificationTemporarilyLockedMinUse: "TOTP verification temporarily locked ({mins} min). Use a Passkey or Recovery Code.",
  kurotubeReleaseScheduleForEpisode: "KuroTube release schedule for {seriesTitle} Episode {episodeNumber}",
  repostedSPost: "Reposted @{authorName}'s post",
  officialCommunityForFans: "Official community for {cleanName} fans.",
  youAreMutedInThisCircle: "You are muted in this Circle ({mins} min remaining).",
  messageContainsABlockedWordIn: "Message contains a blocked word in this Circle ({value1}).",
  slowModeEnabledSWaitS: "Slow mode enabled ({slowModeSec}s). Wait {waitSec}s more.",
  yourAppealWasApproved: "Your appeal was approved ({value1}).",
  yourAccountIsCurrentlySuspendedSubmit: "Your account is currently suspended ({value1}). Submit an appeal in the Appeals tab.",
  pleaseSelectAValidFile: "Please select a valid {value1} file.",
  invalidTimezone: "Invalid timezone: {timezone}",
  uploadedBy: "{cleanTitle} — Uploaded by {title}.",
  commentExceedsTheLevelCharacterLimit: "Comment exceeds the Level {realLevel} character limit ({cleanCount}/{maxChars} chars). Increase your EXP Level for longer comments.",
  multiPartSeriesParts: "Multi-Part Series ({partDocsCount} Parts)",
  endTimeSExceedsVideoDuration: "End time ({value1}s) exceeds video duration ({value2}s).",
  timeRangeOverlapsWithOtherCard: "Time range overlaps with {overlappingCount} other card(s) ({value2}).",
  viewAllDetails: "View all {totalCount} details",
  playingAllVideos: "Playing all ({displayedVideosCount} videos)",
  videoDownloadedPToOfflineCollection: "Video downloaded ({effectivePx}p) to Offline collection!",
  m: "{val}M",
  k: "{val}K",
  hrs: "{formatted} hrs",
  mAgo: "{mins}m ago",
  hAgo: "{hrs}h ago",
  dAgo: "{days}d ago",
  wAgo: "{weeks}w ago",
  moAgo: "{months}mo ago",
  helloEveryoneWelcomeToTheOfficial: "Hello everyone! Welcome to the official {channelTitle} community space. Share your episode ideas or favorite topics here!",
  seekS: "Seek -/+ {doubleTapSeekSeconds}s",
  unlocked: "{unlockedCount}/{achievementsCount} Unlocked",
  all: "All ({achievementsCount})",
  unlocked_2: "Unlocked ({unlockedCount})",
  unlockedOn: "Unlocked on {unlockedDateText}",
  pinToProfileShowcase3: "Pin to Profile Showcase ({showcasedIdsCount}/3)",
  day: "DAY {day}",
  d: "D{day}",
  claimDayReward: "Claim Day {activeDayNumber} Reward",
  lvDanmaku: "Lv.{level} Danmaku!",
  previewColor: "Preview color {hex}",
  missions: "{filteredMissionsCount} Missions",
  switchedTo_2: "Switched to {displayName}!",
  switchedToProfile: "Switched to profile: {value1}",
  profilesInThisAccount: "Profiles in This Account ({displayName})",
  kuroRecommends: "Kuro recommends: \"{title}\"!",
  kuroMood: "Kuro mood: {next}",
  activeWatchSessionM: "Active watch session: {value1}m",
  pet: "Pet ({petCount})",
  levelExp: "Level {level} EXP",
  enterPinForToUnlock: "Enter PIN for {displayName} to unlock",
  sLoopReadyToSave: "{durationSec}s loop ({extension}) ready to save!",
  sMax5s: "{loopDuration}s (max 5s)",
  recordingLoop: "Recording Loop... {value1}%",
  recordSLoop: "Record {loopDuration}s Loop",
  save: "Save {extension}",
  sClipIsReadyToShare: "{spanSec}s clip ({value2} - {value3}) is ready to share!",
  imageAttached: "{extBadge} Image Attached",
  revealAll: "Reveal All ({hiddenSpoilerCount})",
  scheduledTimeCapsules: "Scheduled Time Capsules ({timeCapsulesCount})",
  totalReplies: "Total {totalReplyCount} Replies",
  contributionSubmittedForCreatorReview: "{trackType} contribution ({language}) submitted for creator review!",
  votedFor: "Voted for \"{title}\"",
  playReel: "Play Reel ({playableClipsCount})",
  clipByLikes: "Clip by {creatorName} • {value2} likes",
  step_2: "Step {value1}",
  switchedToInstrumentalTrack: "Switched to instrumental track: {label}",
  totalEpisodes: "Total {episodesCount} episodes",
  bookmarkLabelAt: "Bookmark label at {value1}",
  selectColor: "Select color {hex}",
  writeMarkdownNoteAtBoldCode: "Write Markdown note at {value1}... (**bold**, `code`, - list)",
  qrCodeFor: "QR Code for {title}",
  by: "by {creatorName}",
  showingInfoAt: "Showing info at {value1}",
  infoCardsAcrossThisVideo: "{publishedCardsCount} info cards across this video",
  all_2: "All ({publishedCardsCount})",
  kFollowers: "{value1}K followers",
  resume: "Resume {resumeLabel}",
  watched: "{progressPct}% watched",
  importCompletePlaylistsChannels: "Import complete: +{importedPlaylists} playlists, +{res} channels",
  playlistCreated_2: "Playlist \"{clean}\" created!",
  releases: "{dayItemsCount} Releases • {value2}",
  noScheduledEpisodesFor: "No scheduled episodes for {value1}.",
  frameOwnedBonusCoins: " (Frame owned: +{value1} bonus Coins)",
  dayCheckInCoinsExp: "Day {streakDays} Check-In! +{rewardCoins} Coins, +{rewardExp} EXP{freezeNote}{fallbackNote}",
  missionClaimedCoinsExp: "Mission claimed! +{rewardCoins} Coins & +{rewardExp} EXP",
  showcaseUpdated3: "Showcase updated ({nextCount}/3)",
  searchResults: "Search results: \"{query}\"",
  resultsFoundAcrossTitleDescriptionTags: "{totalCount} results found (across title, description, tags, and channel name)",
  rated10: "Rated {score}/10!",
  watchEp: "Watch Ep {episodeNumber}",
  yourCurrentRating10: "Your current rating: {score}/10",
  purchasedWithVirtualCoins: "Purchased \"{name}\" with Virtual Coins!",
  activated: "Activated \"{itemTitle}\"!{bonusSuffix}",
  collectionItems: "Collection: {size} / {all} items",
  streakShieldXArmed: "Streak Shield: {freezeReserveCount}x Armed",
  activeX: "Active x{consumableQty}",
  armedX: "Armed x{consumableQty}",
  buyMoreX: "Buy More ({consumableQty}x)",
  loadMoreRemaining_2: "Load More ({displayedItemsCount} remaining)",
  sentStickerX: "Sent \"{selectedLabel}\" sticker ({value2}x)",
  ownedX: "Owned: {itemQty}x",
  active: "Active ({badgeTag})",
  useX: "Use ({itemQty}x)",
  youVeWatchedMinutesOfShorts: "You've watched {value1} minutes of Shorts today (limit: {tmSettings} min).",
  mobileDataActiveCappedAtP: "Mobile data active · Capped at {maxResolutionPx}p",
  intervalDEf: "Interval {value1}d • EF {value2}",
  mViews: "{val}M views",
  kViews: "{val}K views",
  views_2: "{n} views",
  following_2: "Following {title}!",
  unfollowed_2: "Unfollowed {title}",
  manage: "Manage {title}",
  dailyLimitOfMinReachedMin: "Daily limit of {dailyLimitMinutes} min reached ({todayMinutes} min today). Consider taking a short break.",
  playbackPreferencesRememberedFor: "Playback preferences remembered for {channelName}",
  remotePlaybackReadyTapBelowTo: "Remote Playback ready ({value1}). Tap below to pick a target screen.",
  savedOffline: "Saved offline ({fileSizeFormatted})",
  spoilerDanmakuHiddenShow: "{hiddenDanmuCount} Spoiler Danmaku hidden • Show",
  fastReadCps: "Fast read • {cueCps} cps",
  skipped: "Skipped {label}",
  resumedFrom: "Resumed from {value1}",
  sleepTimerSetForMin: "Sleep timer set for {val} min",
  kuroAudioFxProfileSavedWeb: "Kuro Audio FX: {preset} (profile saved; Web Audio EQ active on local streams)",
  kuroAudioFx: "Kuro Audio FX: {preset}",
  subtitles_2: "Subtitles: {value1}",
  aiSubtitles: "AI Subtitles: {code}",
  pathMap: "Path Map ({stepsCount})",
  sendDanmuAt: "Send danmu at {value1}...",
  blocked_3: "{authorName} blocked",
  muted_2: "{authorName} muted",
  clippedByFromOriginalVideo: "clipped by {creatorName} from original video",
  following_3: "Following {title}",
  streamingOverCellularPEnableData: "Streaming over cellular ({maxResolutionPx}p). Enable Data Saving in Settings to conserve mobile data.",
  messagesHeldForModeratorReviewS10: "{heldPremiereChatsCount} messages held for moderator review (S10-01).",
  by_2: "by {contributorName}",
  reportTrack: "Report track {label}",
  allZones: "All Zones ({ZONESCount})",
  topZone: "Top {nameEn} Zone",
  zone: "{nameEn} Zone",
  seriesInZone: "Series in {nameEn} Zone",
  circlesInZone: "Circles in {nameEn} Zone",
  twoStepVerificationPassedWelcomeBack: "Two-step verification passed. Welcome back, {displayName}!",
  signedInWithGoogleAs: "Signed in with Google as {displayName}!",
  welcomeBackToKurotube: "Welcome back to KuroTube, {displayName}!",
  clipYouMadeFrom: "Clip you made from {videoTitle}",
  favoriteClipFrom: "Favorite clip from {videoTitle}",
  badgeExp: "Badge +{rewardExp} EXP",
  totalMemoriesSavedOnKurotube: "Total {itemsCount} memories saved on KuroTube",
  invalidIanaTimeZoneValidExample: "Invalid IANA time zone: \"{nextTz}\". Valid example: Asia/Jakarta.",
  from: "{uniqueItemsCount} {noun} from {author}",
  noNewUpdatesForDigest: "No new updates for {value1} digest ({periodKey}).",
  updatesFromChannels: "{entriesCount} updates from {size} channels ({value3}).",
  digestUpdates: "{value1} Digest: {entriesCount} updates",
  dHM: "{days}d {hours}h {mins}m",
  hMS: "{hours}h {mins}m {secs}s",
  mS: "{mins}m {secs}s",
  mAgo_2: "{diffMin}m ago",
  hAgo_2: "{diffHour}h ago",
  dAgo_2: "{diffDay}d ago",
  wAgo_2: "{diffWeek}w ago",
  moAgo_2: "{diffMonth}mo ago",
  yAgo: "{diffYear}y ago",
  minsHrs: "{totalMinutes} mins ({totalHours} hrs)",
  daysVideos: "{activeDays} days • {videosCount} videos",
  clipsNotes: "{clipsCreatedCount} clips • {notesSavedCount} notes",
  views_3: "{views} views",
  mSubscribers: "{val}M subscribers",
  kSubscribers: "{val}K subscribers",
  subscribers: "{count} subscribers",
  formatNotSupportedMedia: "Format \"{name}\" is not supported. Use MP4, WebM, MOV, MKV, or M4V.",
  fileZeroBytesMedia: "File \"{name}\" is 0 bytes or corrupted.",
  fileSizeExceedsLimitMedia: "Size of \"{name}\" ({size}) exceeds the {maxSize} upload limit.",
  fileAlreadyInQueueMedia: "File \"{name}\" with the same size is already in the queue.",
  etaSecondsLeft: "{secs}s left",
  etaMinsSecs: "{mins}m {secs}s",
  etaHoursMins: "{hours}h {mins}m",
  studyVocabAlreadyExists: "\"{word}\" already exists — notes & context updated!",
  studyVocabSaved: "\"{word}\" saved to Vocabulary & Flashcards!",
};

export const enPhrases = {
  navigation: {
    msg_1Champion: "#1 Champion",
    msg_12ZoneCategories: "12 Zone Categories",
    adminDashboard: "Admin Dashboard",
    adminPanel: "Admin Panel",
    adminPanelUpload: "Admin Panel & Upload",
    allCircles: "All Circles →",
    allSeries: "All Series →",
    allZones: "All Zones",
    antiCheatVerifiedRespectsPrivacyOpt: "Anti-cheat verified & respects privacy opt-out settings.",
    backFromSearch: "Back from search",
    bedtimeMode: "Bedtime Mode",
    bottomNavigationError: "Bottom Navigation Error",
    channelProfile: "Channel & Profile",
    closeIncognitoInfo: "Close incognito info",
    creatorStudio: "Creator Studio",
    creatorsLikes: "Creators (Likes)",
    creatorsViews: "Creators (Views)",
    demoSeederModerationBanners: "Demo Seeder, Moderation & Banners",
    drawerMenuError: "Drawer Menu Error",
    exitIncognitoMode: "Exit Incognito Mode",
    exitedIncognitoMode: "Exited Incognito Mode",
    explore: "Explore",
    explore12CuratedContentCategoriesTop: "Explore 12 curated content categories & top leaderboards.",
    failedToLoadPage: "Failed to Load Page",
    gamificationOverlayError: "Gamification Overlay Error",
    guest: "Guest",
    guestMode: "Guest Mode",
    headerError: "Header Error",
    incognito: "Incognito",
    incognitoModeActive: "Incognito Mode Active",
    incognitoModeStatus: "Incognito Mode Status",
    introSplashError: "Intro Splash Error",
    kurotubeAnimeMusicCreativeVideo: "KuroTube — Anime, Music & Creative Video",
    kurotubeHome: "KuroTube Home",
    leaderboard: "Leaderboard",
    localDataEmailInspector: "Local data & email inspector",
    mainNavigation: "Main Navigation",
    manageVideosBranding: "Manage videos & branding",
    memories: "Memories",
    messages: "Messages",
    miniplayerError: "Miniplayer Error",
    monthly: "Monthly",
    mostCommented: "Most Commented",
    multiAccountKidsProfile: "Multi-account & Kids Profile",
    myNotes: "My Notes",
    navigationDrawer: "Navigation Drawer",
    noVerifiedLeaderboardEntriesForThis: "No verified leaderboard entries for this filter yet.",
    noVideosAvailableToRankIn: "No videos available to rank in this category yet.",
    noVideosFoundInThisSub: "No videos found in this sub-category yet.",
    openMessages: "Open Messages",
    openNavigationDrawer: "Open Navigation Drawer",
    openNotifications: "Open Notifications",
    openZone: "Open Zone",
    privacySettings: "Privacy Settings",
    profile: "Profile",
    rankings: "Rankings",
    releaseSchedule: "Release Schedule",
    removeHistory: "Remove history",
    searchHistory: "Search History",
    searchSuggestions: "Search Suggestions",
    skipToMainContent: "Skip to main content",
    subCategories: "sub-categories",
    switchText: "Switch",
    system: "System",
    timeManagement: "Time Management",
    topVideos: "Top Videos",
    topZoneSeries: "Top Zone Series",
    trackContributions: "Track Contributions",
    trackTopScoringVideosAcrossAll: "Track top scoring videos across all 12 zones",
    trendingSearches: "Trending Searches",
    uploadAiSubtitlesAnalytics: "Upload, AI subtitles & analytics",
    userProfileMenu: "User Profile Menu",
    videosFound: "videos found",
    viewHub: "View Hub",
    viewWeeklyTopRankings: "View Weekly Top Rankings",
    viewersExp: "Viewers (EXP)",
    youHaveSignedOutOfYour: "You have signed out of your account.",
    yourCollection: "Your Collection",
    zonesRankings: "Zones & Rankings",
  },
  settings: {
    current: "(Current)",
    msg_2faSessionsPin: "2FA, sessions, PIN",
    msg_48DigitPin: "4–8 digit PIN",
    msg_5BandCustomEqualizerDb: "5-Band Custom Equalizer (dB)",
    msg_6DigitCode: "6-digit code",
    msg_7Days: "7 Days",
    msg_7DayWatchActivity: "7-Day Watch Activity",
    aboutAiDubbing: "About AI Dubbing",
    aboutAiTranslation: "About AI Translation",
    aboutKurotube: "About KuroTube",
    accentColor: "Accent Color",
    accessibility: "Accessibility",
    accessibilityPlayer: "Accessibility player",
    accountSubProfiles: "Account & Sub-Profiles",
    accountWellbeing: "Account & Wellbeing",
    accountDataExported: "Account data exported",
    accountSecurity: "Account Security",
    accountSecurityNotification: "Account security notification",
    accountUnblocked: "Account unblocked",
    activeDaysVideos: "ACTIVE DAYS & VIDEOS",
    activeMode: "Active mode:",
    activityOnMyChannel: "Activity on my channel",
    activityOnMyComments: "Activity on my comments",
    add: "Add",
    addAShortBio: "Add a short bio...",
    addBlockedKeyword: "Add blocked keyword...",
    addPasskey: "Add Passkey",
    addToVault: "Add to Vault",
    admin: "Admin",
    advancedSettings: "Advanced Settings",
    advancedSettingsHdrFps: "Advanced Settings (HDR & FPS)",
    after10Seconds: "After 10 seconds",
    after30Seconds: "After 30 seconds",
    after5Seconds: "After 5 seconds",
    afterAddingMessagesContainingBlockedWords: "After adding, messages containing blocked words will no longer be accepted",
    afterEnablingMessagesFromNonFollowers: "After enabling, messages from non-followers will be folded into the non-follower messages folder",
    afterEnablingOnlyReceivePrivateMessages: "After enabling, only receive private messages, danmu, and comments from followed users, and no longer receive @ mentions.",
    afterTurningOffTheAppHomepage: "After turning off, the APP homepage will no longer display numeric reminders.",
    aiTranslation: "AI Translation",
    all: "All",
    allBlockedAccountsUnblocked: "All blocked accounts unblocked",
    allNotes: "All Notes",
    allOfflineDownloadsDeleted: "All offline downloads deleted.",
    allResolutions: "All Resolutions",
    allVideosAreAlreadyInThe: "All videos are already in the Vault.",
    allowTimelineReactionsAndStickerResponses: "Allow timeline reactions and sticker responses on your comments",
    alwaysAutoPlay: "Always Auto-Play",
    alwaysShowCaptionsWhenAvailable: "Always show captions when available",
    alwaysTranslatePosts: "Always translate posts",
    alwaysZoomSoThatVideosFill: "Always zoom so that videos fill the screen in full screen",
    animeDramaUpdateReminders: "Anime/drama update reminders",
    antiHarassmentInteraction: "Anti-Harassment & Interaction",
    appSharingPreferences: "App & Sharing Preferences",
    appLanguage: "App Language",
    appLockPin: "App Lock PIN",
    appLockPinSaved: "App Lock PIN saved",
    appearanceThemeStudio: "Appearance & Theme Studio",
    appliesToDoubleTapLeftRight: "Applies to double-tap left/right gestures and keyboard seek arrows (5–60 seconds).",
    applyForCertification: "Apply for Certification",
    asc: "Asc",
    aspectRatio: "Aspect Ratio",
    attachDiagnosticLogSummary: "Attach diagnostic log summary",
    attachScreenshot: "Attach Screenshot",
    attachedScreenshotPreview: "Attached screenshot preview",
    audioSoundEffects: "Audio & Sound Effects",
    audioDescription: "Audio Description",
    audioMode: "Audio Mode",
    audioQuality: "Audio quality",
    audioOnlyBandwidthMode: "Audio-Only Bandwidth Mode",
    auditEntries: "Audit entries",
    autoHighQualityOnWiFi: "Auto (High quality on Wi-Fi, normal on mobile data)",
    autoFpsWatchdogGuard: "Auto FPS Watchdog Guard",
    autoFixContrast: "Auto-fix Contrast",
    autoFullscreenOnVideoPage: "Auto-fullscreen on video page",
    autoFullscreenPlaybackOnVideoPage: "Auto-fullscreen playback on video page",
    autoPlayNext: "Auto-play Next",
    autoPlayOnVideoPage: "Auto-play on video page",
    autoPlaySingleColumnVideosIn: "Auto-play single-column videos in dynamic/activity pages",
    autoPlayUnderMobileData: "Auto-Play under mobile data",
    autoPrepareInstallationPackagesOnWi: "Auto-Prepare Installation Packages on Wi-Fi",
    automaticallyAdjustsSettingsToSaveMobile: "Automatically adjusts settings to save mobile data",
    automaticallyOpensAMiniWindowWhen: "Automatically opens a mini window when switching out of the app to continue playing videos/live streams",
    automaticallyTranslatesVideoTitlesDescriptionsAnd: "Automatically translates video titles, descriptions, and posts into your chosen App Language when supported.",
    autoplayNextVideo: "Autoplay next video",
    autoplaySettings: "Autoplay Settings",
    availableStorage: "Available storage",
    availableStorageUsed: "Available storage used",
    avatar: "Avatar",
    avatarCroppedAndUpdated: "Avatar cropped and updated",
    avatarRemoved: "Avatar removed",
    back: "Back",
    backToHelpPolicy: "Back to Help & Policy",
    backToResolution: "Back to resolution",
    backToSettings: "Back to settings",
    backToSettings_2: "Back to Settings",
    backgroundPlay: "Background Play",
    backgroundPlayback: "Background Playback",
    backspace: "Backspace",
    bedtimeModeDimUiPauseAutoplay: "Bedtime Mode (Dim UI & Pause Autoplay)",
    bedtimeScheduleSaved: "Bedtime schedule saved",
    bedtimeSnoozedFor10Minutes: "Bedtime snoozed for 10 minutes",
    bilingualSubtitles: "Bilingual Subtitles",
    bio: "Bio",
    bioSaved: "Bio saved",
    blocked: "Blocked",
    blocklist: "Blocklist",
    blueYellowFilter: "Blue/Yellow filter",
    blurEpisodeSpoilersDanmakuPlotLeaks: "Blur episode spoilers & danmaku plot leaks automatically.",
    breakTimeLimits: "Break & time limits",
    breakReminderInterval: "Break reminder interval",
    breakReminderUpdated: "Break reminder updated",
    buildLoyaltyPointsDuringBroadcastsTo: "Build loyalty points during broadcasts to climb the channel supporter board and show tier badges. Disabling this hides your rank and unlocked badges.",
    bypassesDnd: "Bypasses DND",
    cacheDownloads: "Cache & downloads",
    cancel: "Cancel",
    canvasIsUnavailable: "Canvas is unavailable.",
    captionFileContentIsEmpty: "Caption file content is empty.",
    captionFontSize: "Caption Font Size",
    capture: "Capture",
    castExternalPlayback: "Cast & External Playback",
    castToTvExternalDisplay: "Cast to TV / External Display",
    category: "Category",
    centerOfImage: "Center of image",
    certificationRequestSubmittedForReview: "Certification request submitted for review.",
    changePassword: "Change Password",
    channel: "Channel",
    channelSettings: "Channel settings",
    charging: "Charging",
    chartRange: "Chart range",
    chatMessages: "Chat messages",
    checkForUpdates: "Check for Updates",
    checkingAppLockStatus: "Checking App Lock status...",
    chooseDemoDubbingEmbeddedAudioTrack: "Choose Demo dubbing (embedded audio track) or AI Dubbing (live translated voiceover). Dubbing selections never alter subtitle settings.",
    choosePhoto: "Choose Photo",
    clearCache: "Clear Cache",
    clearStorageSpace: "Clear Storage Space",
    clip: "Clip",
    clipboardAutoJump: "Clipboard Auto-Jump",
    clipsNotes: "CLIPS & NOTES",
    close: "Close",
    closeOpenModalOrMenu: "Close open modal or menu",
    collapseUnfollowedUserMessages: "Collapse unfollowed user messages",
    collectSteadyAccountExpBonusesWhile: "Collect steady account EXP bonuses while tuned in to active KuroTube streams.",
    colorBookmarks: "Color Bookmarks",
    colorFilters: "Color Filters",
    colorTheme: "Color Theme",
    comment: "Comment",
    communityChaptersSkip: "Community Chapters & Skip",
    communityGuidelines: "Community Guidelines",
    compact: "Compact",
    completedKurotubeProfileNickname: "Completed KuroTube profile & nickname",
    confirm: "Confirm",
    confirmDateOfBirth: "Confirm Date of Birth",
    contactEmailOptional: "Contact Email (optional)",
    contacts: "Contacts",
    contentRecommendation: "Content Recommendation",
    continueAudioWhenSwitchingTabsMinimizing: "Continue audio when switching tabs/minimizing",
    continuePlayingVideoAudioWhenThe: "Continue playing video audio when the screen is locked or the app is in the background",
    continuousCare: "Continuous Care",
    copied: "Copied",
    copyLink: "Copy Link",
    copyLinkForExternalPlayer: "Copy Link for External Player",
    copyVideoLink: "Copy Video Link",
    cornerCompanionBuddy: "Corner Companion Buddy",
    couldNotAccessClipboard: "Could not access clipboard.",
    couldNotCheckUpdatesRightNow: "Could not check updates right now.",
    creator: "Creator",
    creatorAssistant: "Creator Assistant",
    cropProfileAvatar: "Crop Profile Avatar",
    currentPassword: "Current password",
    currentlyActive: "Currently Active",
    custom: "Custom",
    customMinutes: "custom minutes",
    customMinutes1600: "Custom minutes (1–600):",
    customSpeed: "Custom Speed",
    custom_2: "Custom:",
    customizePlaybackKeysAnytimeUnderSettings: "Customize playback keys anytime under Settings → Playback → Player.",
    customizeQuietSoundsWindow: "Customize Quiet Sounds Window",
    customizeScheduledDigestTime: "Customize Scheduled Digest Time",
    dailyDeliveryTime: "Daily Delivery Time",
    dailyLimit: "Daily limit",
    dailyLimitDuration: "Daily limit duration",
    dailyLimitSettingsSaved: "Daily limit settings saved",
    dailyWatchLimit: "Daily Watch Limit",
    danmakuOpacity: "Danmaku Opacity",
    danmuQuickSelectFeature: "Danmu Quick Select Feature",
    danmuSettings: "Danmu Settings",
    danmuToggleStatusChangesWillSync: "Danmu toggle status changes will sync to all videos on this device",
    dataMonitoringControl: "Data monitoring & control",
    dataSavingMode: "Data saving mode",
    dateOfBirth: "Date of Birth",
    dateOfBirthUpdated: "Date of birth updated",
    day: "Day",
    defaultImageQuality: "Default Image Quality",
    defaultKidsProfileRatingLimit: "Default Kids Profile Rating Limit",
    defaultPipSize: "Default PiP size",
    defaultPlaybackSpeed: "Default Playback Speed",
    defaultSettings: "Default settings",
    deleteAllDownloads: "Delete all downloads",
    deleteAllDownloads_2: "Delete All Downloads?",
    deleteNote: "Delete note",
    desc: "Desc",
    describeWhatHappenedOrWhatYou: "Describe what happened or what you suggest...",
    details: "Details",
    deuteranopiaGreenWeak: "Deuteranopia (Green-Weak)",
    deviceLabel: "Device label",
    deviceNotificationSettings: "Device Notification Settings",
    diagnosticSnapshotCopiedToClipboard: "Diagnostic snapshot copied to clipboard.",
    digest: "Digest",
    digestGenerated: "Digest generated",
    digitalWellbeing: "Digital Wellbeing",
    directMessageReadReceipts: "Direct Message Read Receipts",
    directMessageSmartFilter: "Direct Message Smart Filter",
    disable: "Disable",
    disableSoundsVibrations: "Disable sounds & vibrations",
    disableTotp: "Disable TOTP",
    disabled: "Disabled",
    dismiss: "Dismiss",
    dismissNotification: "Dismiss notification",
    display: "Display",
    displayAccessibilityControlsInThePlayer: "Display accessibility controls in the player",
    displayArea: "Display Area",
    displayQuickMediaPlaybackStatusIn: "Display quick media playback status in the notification bar.",
    doNotDisturb: "Do Not Disturb",
    doNotRemind: "Do Not Remind",
    done: "Done",
    doubleClickThePipToAdjust: "Double-click the PiP to adjust its size",
    doubleTapToSeek: "Double-tap to seek",
    download: "Download",
    downloadHelp: "Download help",
    downloadOverWiFiOnly: "Download over Wi-Fi only",
    downloadQuality: "Download quality",
    downloadVideosToSdCard: "Download videos to SD card",
    dynamicRangeSdrHdr: "Dynamic Range (SDR / HDR)",
    editPlayer: "Edit Player",
    editShortcuts: "Edit shortcuts",
    eligibilityChecklist: "Eligibility Checklist",
    enableAppLockPinFirst: "Enable App Lock PIN First",
    enableBedtimeSchedule: "Enable bedtime schedule",
    enableBreakReminder: "Enable break reminder",
    enableClickableSubtitlesForFeedback: "Enable clickable subtitles for feedback",
    enableDailyLimit: "Enable daily limit",
    enableDanmu: "Enable Danmu",
    enableEnhancedSecurity: "Enable Enhanced Security",
    enableGyroscopeRotation: "Enable gyroscope rotation",
    enableHttpsPlayback: "Enable HTTPS Playback",
    enableKeywordFilter: "Enable keyword filter",
    enableLiveDanmakuByDefault: "Enable live Danmaku by default",
    enableToMoveSubtitles: "Enable to move subtitles",
    enableWebPush: "Enable Web Push",
    enabled: "Enabled",
    endOfEpisode: "End of episode",
    endOfEps: "End of Eps",
    endTime: "End Time",
    endTimeHhMm: "End Time (HH:MM)",
    enhancedStageWidthClarity: "Enhanced stage width & clarity",
    enterAppLockPin: "Enter App Lock PIN",
    enterParentalAppLockPin: "Enter Parental / App Lock PIN",
    enterYourAppLockPin: "Enter your App Lock PIN...",
    episodes: "Episodes",
    equalizerPreset: "Equalizer Preset",
    error: "Error",
    everyone: "Everyone",
    exportJson: "Export JSON",
    exportOpml: "Export OPML",
    externalAutoPip: "External Auto PiP",
    eyeProtectionMode: "Eye Protection Mode",
    failedProcessingAvatarImage: "Failed processing avatar image.",
    failedSubmittingFeedback: "Failed submitting feedback.",
    failedToGenerateKurowrappedCard: "Failed to generate KuroWrapped card.",
    failedToVerifyPin: "Failed to verify PIN.",
    fast: "Fast",
    favoriteCreators: "FAVORITE CREATORS",
    feedbackCategory: "Feedback category",
    feedbackSavedAdminsCanReviewIt: "Feedback saved! Admins can review it in Admin Panel.",
    female: "Female",
    fill: "Fill",
    filterHoldSuspiciousMessages: "Filter & hold suspicious messages",
    filterBlockedUsers: "Filter blocked users",
    filterBlockedUsers_2: "Filter blocked users...",
    filterOpenSourceLicenses: "Filter open-source licenses",
    filterPackages: "Filter packages...",
    findAnswersToYourQuestionsAbout: "Find answers to your questions about downloading videos",
    fineTuneSpeed01x80x: "Fine-tune Speed (0.1x–8.0x)",
    fit: "Fit",
    focusedMidRangeDialogueClarity: "Focused mid-range dialogue clarity",
    followed: "Followed",
    followedUsers: "Followed Users",
    followingNotifications: "Following notifications",
    fontSize: "Font Size",
    forColorBlindness: "For color-blindness",
    forConsistentSecurityPrivateVaultShares: "For consistent security, Private Vault shares your App Lock PIN — there is no separate PIN. Enable App Lock PIN in Account & Security Settings before opening the Vault.",
    frameRateFps: "Frame Rate (FPS)",
    free: "free",
    full: "Full",
    fullShareTimestampQrEmbed: "Full Share, Timestamp QR & Embed",
    gender: "Gender",
    generateDigestNow: "Generate Digest Now",
    gotIt: "Got it",
    grayscale: "Grayscale",
    greenRedFilter: "Green/Red filter",
    half: "Half",
    helpCenterFaq: "Help Center (FAQ)",
    hideGuide: "Hide \"?\" Guide",
    hideFineTune01x80x: "Hide Fine-tune (0.1x–8.0x)",
    hidePlayerControls: "Hide player controls",
    high: "High",
    historyAutoDelete: "History Auto-Delete",
    homepageAutoPlay: "Homepage Auto-play",
    horizontal: "Horizontal",
    ignore: "Ignore",
    imageWatermarkSettings: "Image watermark settings",
    importOpml: "Import OPML",
    inReview: "In Review",
    inAppMini: "In-App Mini",
    inAppNotificationBanner: "In-app notification banner",
    inAppTopBannerReminders: "In-app top banner reminders",
    inPlayerShortcutCheatSheet: "In-Player Shortcut Cheat Sheet",
    incognitoActive: "Incognito active",
    incognitoBrowsingMode: "Incognito Browsing Mode",
    incorrectAppLockPin: "Incorrect App Lock PIN.",
    incorrectPinOrDoesNotMatch: "Incorrect PIN or does not match App Lock.",
    incorrectPin: "Incorrect PIN.",
    informationCenter: "Information Center",
    installKurotubeApp: "Install KuroTube App",
    interactionNotification: "Interaction Notification",
    interactionNotifications: "Interaction Notifications",
    internalAutoPip: "Internal Auto PiP",
    invalidCode: "Invalid code",
    invalidDate: "Invalid date",
    ipLocationDisplay: "IP Location Display",
    issueDescription: "Issue Description",
    keepEnabled: "Keep Enabled",
    keepLikedVideosPrivate: "Keep liked videos private",
    keepSavedPlaylistsPrivate: "Keep saved playlists private",
    keepSubscriptionsPrivate: "Keep subscriptions private",
    keyboardShortcuts: "Keyboard Shortcuts",
    kidsProfileWeeklyReport: "Kids Profile Weekly Report",
    kurotubeRealStatsNoDemoData: "KuroTube • Real Stats (No Demo Data)",
    kurotubeCertification: "KuroTube Certification",
    kurotubeCertificationConfirmsAuthenticCreatorsOriginal: "KuroTube Certification confirms authentic creators, original channels, and trusted partners.",
    kurotubeLinkDetected: "KuroTube link detected",
    kurotubeLocked: "KuroTube Locked",
    kurotubeViewer: "KuroTube Viewer",
    language: "Language",
    large: "Large",
    largeSubtitles: "Large Subtitles",
    last7Days: "Last 7 days",
    layoutDensity: "Layout Density",
    legalHelpAppInfo: "Legal, Help & App Info",
    like: "Like",
    likes: "Likes",
    listLoop: "List loop",
    liveChat: "Live chat",
    liveGiftStickerHighlights: "Live gift & sticker highlights",
    liveSensorActive: "Live Sensor Active",
    liveWatchExpBonus: "Live watch EXP bonus",
    loadingYourSavedPreferences: "Loading your saved preferences...",
    lock: "Lock",
    lockNow: "Lock Now",
    longPressToSpeedUp: "Long press to speed up",
    loopPlayback: "Loop playback",
    low: "Low",
    male: "Male",
    manageNotificationDeliveryForEachSubscribed: "Manage notification delivery for each subscribed channel.",
    manageSubProfilesAccount: "Manage Sub-Profiles & Account",
    manualBedtimeModeTurnedOff: "Manual Bedtime Mode turned off",
    markerColor: "Marker color:",
    masterSwitchForReceivingNotifications: "Master switch for receiving notifications",
    maxAvatarSizeIs5Mb: "Max avatar size is 5 MB.",
    medium: "Medium",
    mentions: "Mentions",
    messageBlocklistKeywords: "Message Blocklist Keywords",
    messageReceptionSettings: "Message Reception Settings",
    min: "min",
    minDay: "min/day",
    minutes: "minutes",
    minutes_2: "Minutes",
    mirrorFlip: "Mirror Flip",
    mobileDataUsageReminder: "Mobile data usage reminder",
    morePlaybackSettings: "More playback settings",
    motionAnimations: "Motion & Animations",
    motionActive: "Motion Active",
    mutedPlaybackInFeedsOverWi: "Muted playback in feeds over Wi-Fi only",
    never: "Never",
    neverMind: "Never Mind",
    newBadges: "New badges",
    newFollowers: "New Followers",
    newPasswordMin8Chars: "New password (min 8 chars)",
    newVersionAvailable: "New version available",
    nickname: "Nickname",
    nicknameMustBe224Characters: "Nickname must be 2–24 characters.",
    nicknameSaved: "Nickname saved",
    no: "No",
    noAdditionalPlaylistsAvailable: "No additional playlists available.",
    noBlockedAccountsYet: "No blocked accounts yet.",
    noKidsProfileConfiguredYetCreate: "No Kids profile configured yet. Create a Kids sub-profile in the Profile page to monitor child-specific weekly reports.",
    noLoop: "No loop",
    noMatchingSettingsFound: "No matching settings found.",
    noNotesOrBookmarksSavedYet: "No notes or bookmarks saved yet.",
    noPlaylistsInsidePrivateVaultYet: "No playlists inside Private Vault yet.",
    noRealActivityYet: "No real activity yet",
    noValidWebvttSrtTimestampCues: "No valid WebVTT/SRT timestamp cues found (format: HH:MM:SS.mmm --> HH:MM:SS.mmm).",
    noVideosInsidePrivateVaultYet: "No videos inside Private Vault yet.",
    nonBinary: "Non-binary",
    normal: "Normal",
    normalLessDataFasterLoading: "Normal (Less data, faster loading)",
    notInterested: "Not Interested",
    notesMarkdown: "Notes (Markdown)",
    notesBookmarks: "Notes & Bookmarks",
    notifications: "Notifications",
    notifyMeAboutActivityFromThe: "Notify me about activity from the channels I'm subscribed to",
    notifyMeAboutCommentsAndOther: "Notify me about comments and other activity on my channel or videos",
    notifyMeAboutRepliesLikesAnd: "Notify me about replies, likes, and other activity on my comments, and activity on my posts on other channels",
    notifyMeOfNewProductUpdates: "Notify me of new product updates and announcements",
    notifyMeOfPromotionalContentAnd: "Notify me of promotional content and offerings, like members-only perks",
    notifyMeOfSuggestedPostsFor: "Notify me of suggested posts for my channel",
    notifyMeOfVideosIMight: "Notify me of videos I might like based on what I watch",
    notifyMeWhenIReceiveA: "Notify me when I receive a new badge",
    notifyMeWhenOthersMentionMy: "Notify me when others mention my channel",
    notifyMeWhenOthersShareRemix: "Notify me when others share, remix, or respond to my content on their channels",
    notifyMeWithRecommendedTrendsAnd: "Notify me with recommended trends and ways to create",
    nowPlaying: "Now playing",
    off: "Off",
    offerAQuickPromptToOpen: "Offer a quick prompt to open KuroTube video links detected in your clipboard.",
    offlineStorage: "Offline Storage",
    onAndroidThisActionLaunchesOs: "On Android, this action launches OS App Notification Settings directly. In a web browser, request permission below or use site settings.",
    onVaultItemsAreHiddenFrom: "On: Vault items are hidden from Home, Search, History, Playlists, Subtitle Index & Miniplayer.",
    onceEnabledYourCommentsAndReplies: "Once enabled, your comments and replies in the comment section will display your IP location",
    oneClickAntiHarassment: "One-click Anti-Harassment",
    ongoingSafeguarding: "Ongoing Safeguarding",
    onlyDownloadOverWiFiAnd: "Only download over Wi-Fi and unrestricted mobile data",
    opacity: "Opacity",
    open: "Open",
    openCreatorStudio: "Open Creator Studio",
    openKeyboardShortcuts: "Open Keyboard Shortcuts",
    openKidsWeeklyReportWellbeing: "Open Kids Weekly Report & Wellbeing",
    openPrivateVault: "Open Private Vault",
    openStudyModeBilingualAudioSubs: "Open Study Mode (Bilingual Audio/Subs)",
    openSourceLicenses: "Open-Source Licenses",
    opensAMiniWindowWhenNavigating: "Opens a mini window when navigating to other in-app pages to continue video playback",
    opmlImported: "OPML imported",
    optOutOfPublicLeaderboards: "Opt out of public leaderboards",
    originalBalancedAudioOutput: "Original balanced audio output",
    other: "Other",
    otherNotifications: "Other Notifications",
    otherSettings: "Other Settings",
    otherSubscriptionScheduledReminders: "Other subscription/scheduled reminders",
    othersReusingMyContent: "Others reusing my content",
    parentalControlsKidsMode: "Parental Controls & Kids Mode",
    parentalPinProtectionIsEnabledEnter: "Parental PIN protection is enabled. Enter your PIN to reduce or disable time limits.",
    parentalPinRequirementDisabled: "Parental PIN requirement disabled.",
    passkeyAdded: "Passkey added",
    passkeyUnavailable: "Passkey unavailable.",
    passkeyVerificationCancelled: "Passkey verification cancelled.",
    passkeys: "Passkeys",
    passwordChanged: "Password changed",
    pauseLocalWatchSearchHistoryWhile: "Pause local watch & search history while browsing",
    performanceEngineDataExportImport: "Performance Engine & Data Export/Import",
    pictureInPicture: "Picture-in-picture",
    pictureInPicture_2: "Picture-in-Picture",
    pinProtectionKidsWeeklySummaryAnd: "PIN protection, Kids weekly summary, and bedtime enforcement",
    pinToDisable: "PIN to disable",
    pinchToRotateOrZoom: "Pinch to rotate or zoom",
    pipPlayback: "PiP Playback",
    pipSubtitlesAudio: "PiP, subtitles, audio",
    playPauseVideo: "Play / Pause video",
    playbackFeedback: "Playback Feedback",
    playbackSettings: "Playback Settings",
    playbackSpeed: "Playback Speed",
    playerDanmaku: "Player & Danmaku",
    playerRemappableKeyboardShortcuts: "Player & Remappable Keyboard Shortcuts",
    playlistAddedToPrivateVault: "Playlist added to Private Vault.",
    playlistRemovedFromVault: "Playlist removed from Vault.",
    playlists: "Playlists",
    pleaseEnterADetailedMessageMin: "Please enter a detailed message (min 8 characters).",
    pleaseEnterASubjectMin3: "Please enter a subject (min 3 characters).",
    pleaseModifyNotificationSettingsForKurotube: "Please modify notification settings for KuroTube in your device's Settings - Notifications",
    pleaseSelectAJpegPngOr: "Please select a JPEG, PNG, or WebP image.",
    postSuggestions: "Post suggestions",
    postsWillBeTranslatedIntoYour: "Posts will be translated into your selected language when possible.",
    preCacheAppUpdatesAndOffline: "Pre-cache app updates and offline worker bundles only on unmetered Wi-Fi.",
    predictiveFeedPrefetch: "Predictive Feed Prefetch",
    preferAudioDescriptionTrack: "Prefer Audio Description Track",
    preferSdhCaptionsDeafHardOf: "Prefer SDH Captions (Deaf/Hard-of-Hearing)",
    pressAnytimeInTheVideoPlayer: "Press \"?\" anytime in the video player to open all shortcuts. Click any row below and press a new key to remap (conflicts automatically swap).",
    pressKey: "Press key...",
    privacyVault: "Privacy & Vault",
    privacyPolicy: "Privacy Policy",
    privateMessageNotifications: "Private message notifications",
    privateVault: "Private Vault",
    privateVaultIsTiedToYour: "Private Vault is tied to your account and protected by your App Lock PIN.",
    privateVaultLocked: "Private Vault locked.",
    productUpdates: "Product updates",
    profileAvatar: "Profile avatar",
    profileLinkCopied: "Profile link copied",
    profilePhoto: "Profile Photo",
    profileQrCode: "Profile QR Code",
    promotionalContentAndOfferings: "Promotional content and offerings",
    promotions: "Promotions",
    promptRemotePlaybackDevice: "Prompt Remote Playback Device",
    protanopiaRedWeak: "Protanopia (Red-Weak)",
    protectAndHideYourSelectedVideos: "Protect and hide your selected videos and playlists",
    qrCodeProfile: "QR Code Profile",
    queueFlaggedOrSpammyLiveChat: "Queue flagged or spammy live chat messages for host approval before they appear on stream",
    quickHideFromAllFeeds: "Quick-Hide from All Feeds",
    quietHoursOn: "Quiet Hours: ON",
    reactionManagement: "Reaction Management",
    ready: "Ready",
    realTimeActivityPulse1sInterval: "Real-Time Activity Pulse (1s Interval)",
    realTimeDeviceScreenSensors: "Real-Time Device & Screen Sensors",
    receiveNotifications: "Receive Notifications",
    receiveNotificationsForNewFollowers: "Receive notifications for new followers?",
    recommendPotentiallyInterestingContent: "Recommend potentially interesting content",
    recommendationsForYou: "Recommendations for you",
    recommendedDownloads: "Recommended downloads",
    recommendedVideos: "Recommended videos",
    recommendedWaysToCreate: "Recommended ways to create",
    redGreenFilter: "Red/Green filter",
    reduceDownloadQuality: "Reduce download quality",
    reduceSmartDownloadsQuality: "Reduce Smart downloads quality",
    reduceVideoQuality: "Reduce video quality",
    refresh: "Refresh",
    regenerateRecoveryCodes: "Regenerate Recovery Codes",
    remappablePlayerShortcuts: "Remappable Player Shortcuts",
    rememberDanmuToggleStatus: "Remember danmu toggle status",
    rememberPrefsForChannel: "Remember Prefs for Channel",
    remindMeToTakeABreak: "Remind me to take a break",
    remindMeWhenItSTime: "Remind me when it's time to sleep",
    reminders: "Reminders",
    remindersBedtimeMode: "Reminders & Bedtime Mode",
    remove: "Remove",
    replies: "Replies & @",
    report: "Report",
    reportCommunityAudioTrack: "Report community audio track",
    reportCommunitySubtitleTrack: "Report community subtitle track",
    reportThisCommunitySubtitle: "Report this community subtitle",
    reportThisCommunityTrack: "Report this community track",
    requestBrowserNotificationPermission: "Request Browser Notification Permission",
    requireAppPinForTimeContent: "Require App PIN for time/content overrides",
    reset: "Reset",
    resolution: "Resolution",
    restoreDefaultKeywords: "Restore Default Keywords",
    revoke: "Revoke",
    revokeOthers: "Revoke Others",
    rightBottomOfImage: "Right bottom of image",
    role: "Role",
    sample: "Sample",
    save: "Save",
    saveQr: "Save QR",
    saved: "Saved",
    saving: "Saving...",
    schedule: "Schedule",
    scheduledDigest: "Scheduled digest",
    screen: "Screen",
    screenshotAttached: "Screenshot attached",
    screenshotMustBe5MbOr: "Screenshot must be 5 MB or smaller.",
    screenshotQuickSharing: "Screenshot Quick Sharing",
    scrollSpeed: "Scroll Speed",
    sdCard: "SD Card",
    sdCardStorageUsed: "SD card storage used",
    sdhTracksShouldIncludeSoundEffect: "SDH tracks should include sound effect tags [like this] or speaker names (NAME:).",
    searchContentUpdateReminder: "Search content update reminder",
    searchSettings: "Search settings",
    searchSettings_2: "Search settings...",
    seconds: "seconds",
    secret: "Secret",
    securityAlertsWarnYouAboutUnrecognized: "Security alerts warn you about unrecognized logins, password changes, and 2FA changes even when Do Not Disturb is active. Are you sure?",
    securityCenter: "Security Center",
    seeOriginal: "See Original",
    seekDuration: "Seek duration",
    selectFilter: "Select filter",
    selectQualityForEveryVideo: "Select quality for every video",
    selfServiceTools: "Self-Service Tools",
    sendDanmu: "Send danmu",
    sending: "Sending...",
    sensorsWatch: "Sensors & Watch",
    sent: "Sent",
    series: "Series",
    seriesUpdateReminders: "Series update reminders",
    serviceNotifications: "Service notifications",
    session: "Session",
    set: "Set",
    setAppLockPinInSettings: "Set App Lock PIN in Settings",
    setHowLongYouCanScroll: "Set how long you can scroll the Shorts video feed each day",
    setPin: "Set PIN",
    setUpTotp2fa: "Set Up TOTP 2FA",
    settings: "Settings",
    settingsCategories: "Settings categories",
    settingsCategoryNotFound: "Settings Category Not Found",
    sfxMasterVolume: "SFX Master Volume",
    share: "Share",
    shortBookmarkDescriptionOptional: "Short bookmark description (optional)...",
    shortSummaryOfYourFeedback: "Short summary of your feedback",
    shortTermProtection: "Short-term Protection",
    shortsFeedLimit: "Shorts feed limit",
    showAQuickShareBarAfter: "Show a quick share bar after capturing an in-player video frame.",
    showHighlightedChatNoticesWhenViewers: "Show highlighted chat notices when viewers reach KuroCoin gift or animated sticker milestones.",
    showSignLanguagePipOverlayWhen: "Show Sign Language PIP Overlay when available",
    signIn: "Sign In",
    signInRequired: "Sign In Required",
    signInToAccount: "Sign In to Account",
    signInToCustomizePerChannel: "Sign in to customize per-channel notification alerts.",
    signInToImportSubscriptionsOr: "Sign in to import subscriptions or playlists.",
    signInToManage2faPasskeys: "Sign in to manage 2FA, passkeys, and active device sessions.",
    signInToManageLinkedIdentities: "Sign in to manage linked identities and sub-profiles.",
    signInToOpenPrivateVault: "Sign in to open Private Vault.",
    signLanguage: "Sign Language",
    signOut: "Sign Out",
    signOutAccount: "Sign out account",
    signedInKurotubeAccountInGood: "Signed-in KuroTube account in good standing",
    singleEpisode: "Single Episode",
    singleColumnVideoAutoplay: "Single-column Video Autoplay",
    singleTapDanmuToLikeOr: "Single-tap danmu to like or report",
    sleepReminder: "Sleep Reminder",
    sleepTimer: "Sleep Timer",
    sleepTimerEndedPlaybackPaused: "Sleep timer ended — playback paused.",
    slow: "Slow",
    small: "Small",
    smartDigestQuietHoursWebPush: "Smart Digest, Quiet Hours & Web Push",
    snooze10m: "Snooze 10m",
    social: "Social",
    someFeaturesMayNotDisplayOn: "Some features may not display on screen due to different video properties",
    source: "Source",
    speed: "Speed",
    spoilerGuard: "Spoiler Guard",
    startPlaybackWhenEnteringVideoDetails: "Start playback when entering video details",
    startTime: "Start Time",
    startTimeHhMm: "Start Time (HH:MM)",
    stretch: "Stretch",
    subject: "Subject",
    submit: "Submit",
    submitEncounteredPlaybackIssuesWeLl: "Submit encountered playback issues, we'll fix them ASAP meow~",
    subscriptionReservationNotifications: "Subscription/reservation notifications",
    subscriptions: "Subscriptions",
    subscriptionsExportedAsOpml: "Subscriptions exported as OPML",
    subtitleAiDubbing: "Subtitle & AI Dubbing",
    subtitleFeedbackMode: "Subtitle Feedback Mode",
    subtitleRepositioning: "Subtitle repositioning",
    subtitleSettings: "Subtitle Settings",
    subtitles: "Subtitles",
    subtitlesSdhAccessibilityTracks: "Subtitles, SDH & Accessibility Tracks",
    suggestVideosIMightLikeTo: "Suggest videos I might like to watch on TV.",
    supporterRanksLevelBadges: "Supporter ranks & level badges",
    surfaceColor: "Surface Color",
    switchBetweenHalfFullScreenPlayer: "Switch between half/full screen player via gyroscope",
    switchProfileVerifyIdentityOrManage: "Switch profile, verify identity, or manage account status",
    takoMascotAnimations: "Tako Mascot Animations",
    tapDanmuToLikeCopyEtc: "Tap danmu to like, copy, etc.",
    tapHereToManageNotificationSettings: "Tap here to manage notification settings for each subscribed channel",
    tappingHomeButtonWhileWatchingContinues: "Tapping Home button while watching continues playback in a miniature player on top of other apps",
    termsOfService: "Terms of Service",
    textSizeScaling: "Text Size Scaling",
    thatNicknameIsAlreadyTaken: "That nickname is already taken.",
    themeStudioAa451: "Theme Studio (AA 4.5:1 Contrast Guard)",
    timer: "Timer",
    today: "Today",
    todaySScreenWatchTime24: "Today's Screen & Watch Time (24 Hours)",
    toggleCaptions: "Toggle Captions",
    toggleDanmaku: "Toggle Danmaku",
    toggleDanmu: "Toggle Danmu",
    toggleFullscreen: "Toggle Fullscreen",
    toggleMute: "Toggle Mute",
    toggleTheaterMode: "Toggle Theater Mode",
    top: "Top",
    topSafeZones: "Top safe zones",
    topZones: "TOP ZONES",
    totalWatchTimeReal: "TOTAL WATCH TIME (REAL)",
    totpCodeToDisable: "TOTP code to disable",
    totpDisabled: "TOTP disabled.",
    totpEnabled: "TOTP enabled!",
    touchTargetSize: "Touch Target Size",
    translationSubtitles: "Translation & Subtitles",
    triggersKuroMascotBreakSuggestionsDuring: "Triggers Kuro mascot break suggestions during continuous watching",
    tritanopiaBlueWeak: "Tritanopia (Blue-Weak)",
    turnOff: "Turn Off",
    turnOffAccountSecurityNotification: "Turn off Account Security Notification?",
    turnOffBedtimeModeNow: "Turn Off Bedtime Mode Now",
    twoFingerDoubleTapToToggle: "Two-finger double-tap to toggle danmu",
    uiSoundEffectsKawaiiSfx: "UI Sound Effects (Kawaii SFX)",
    uidCopied: "UID copied",
    ultraHd: "Ultra HD",
    unblock: "Unblock",
    unblockAll: "Unblock All",
    unfollowedUserMessageAlerts: "Unfollowed User Message Alerts",
    unlockWithPasskey: "Unlock with Passkey",
    unset: "Unset",
    untitledPlaylist: "Untitled Playlist",
    updatePassword: "Update Password",
    updateReadyReloadToApply: "Update ready — reload to apply!",
    updateRemindersForFollowedCreators: "Update reminders for followed creators",
    updates: "Updates",
    uploadAJpegPngOrWebp: "Upload a JPEG, PNG, or WebP photo (max 5 MB). You can crop it before saving.",
    uploadOverWiFiOnly: "Upload over Wi-Fi only",
    uploadServiceNotification: "Upload Service Notification",
    useJpegPngOrWebpScreenshot: "Use JPEG, PNG, or WebP screenshot.",
    useSdCard: "Use SD card",
    used: "used",
    usedForAgeRestrictedContentVerification: "Used for age-restricted content verification.",
    valueAddedServiceNotifications: "Value-added service notifications",
    vaultQuickHideEnabled: "Vault Quick-Hide enabled",
    vaultWillAutomaticallyRelockWhenYou: "Vault will automatically relock when you leave this page or switch apps.",
    verificationUnderReview: "Verification Under Review",
    verified: "Verified",
    verifiedCreatorAccount: "Verified Creator Account",
    verify: "Verify",
    verifyParentalAppLockPin: "Verify Parental / App Lock PIN",
    verifying: "Verifying...",
    vertical: "Vertical",
    videoAddedToPrivateVault: "Video added to Private Vault.",
    videoNotes: "Video Notes",
    videoQualityOnMobileNetworks: "Video quality on mobile networks",
    videoQualityOnWiFi: "Video quality on Wi-Fi",
    videoRemovedFromVault: "Video removed from Vault.",
    videoShareCode: "Video Share Code",
    videoSourceDisplaySupportCheck: "Video Source & Display Support Check",
    videos: "videos",
    videos_2: "Videos",
    volumeNormalization: "Volume Normalization",
    warmLowFrequencyPunch: "Warm low-frequency punch",
    watch: "Watch",
    watchLater: "Watch Later",
    watchOnTv: "Watch on TV",
    watchOnTvAlerts: "Watch on TV Alerts",
    watchTimeStatistics: "Watch time statistics",
    watched: "Watched",
    watchedThisWeek: "Watched this week",
    watchedToday: "Watched today",
    watermarkLivePreview: "Watermark Live Preview",
    week: "Week",
    weeklyTotal: "Weekly total",
    whenAutoplayIsEnabledASuggested: "When autoplay is enabled, a suggested video will automatically play next.",
    whenEnabledNoPushNotificationsWill: "When enabled, no push notifications will be received during Do Not Disturb hours",
    whenEnabledSuspectedHarassmentAndInappropriate: "When enabled, suspected harassment and inappropriate conversations will be automatically blocked",
    whenEnabledWatermarksWillBeAdded: "When enabled, watermarks will be added to images posted in dynamics and comments",
    whenEnabledYouWillReceivePush: "When enabled, you will receive push notifications while using the app",
    whetherToReceiveNotificationsForLikes: "Whether to receive notifications for likes and similar actions",
    whoCanPostComments: "Who can post comments",
    whoCanPostDanmu: "Who can post danmu",
    whoCanSendPrivateMessages: "Who can send private messages",
    wiFiOnly: "Wi-Fi Only",
    writeAShortBioOrAnime: "Write a short bio or anime quote...",
    yes: "Yes",
    youAppearOfflineChangesAreSaved: "You appear offline. Changes are saved locally and queued for sync when you reconnect.",
    youAreOnTheLatestVersion: "You are on the latest version (v1.1.8+Stable.202611292200).",
    youHaveNotSubscribedToAny: "You have not subscribed to any channels yet.",
    youWillReceiveNotificationsForComments: "You will receive notifications for comments, danmu (bullet comment), etc. from these people",
    yourChannel: "Your channel",
    yourScheduledDailyDigestIsReady: "Your scheduled daily digest is ready in Notifications.",
    zoom: "Zoom",
    zoomToFillScreen: "Zoom to fill screen",
  },
  actions: {
  },
  dialogs: {
    actionConfirmed: "Action confirmed!",
    audioEchoWarning: "Audio Echo Warning",
    closeContributionModal: "Close contribution modal",
    closeFeedDialog: "Close feed dialog",
    closeModal: "Close modal",
    closeOpmlImportModal: "Close OPML import modal",
    closeShareDialog: "Close share dialog",
    confirmKurotubeAction: "Confirm KuroTube Action",
    deleteDocument: "Delete document",
    deleteEmail: "Delete email",
    deleteVocabulary: "Delete vocabulary",
    deviceStorageQuotaIsFullDelete: "Device storage quota is full. Delete local videos or old downloads and try again.",
    dialog: "Dialog",
    documentDeleted: "Document deleted",
    emailDeleted: "Email deleted",
    externalLinkWarning: "External Link Warning",
    failedToRemoveVideo: "Failed to remove video.",
    highlightVoteRemoved: "Highlight vote removed.",
    noteDeleted: "Note deleted",
    openDemoModal: "Open Demo Modal",
    overlaysModalDrawerToastSystem: "Overlays, Modal, Drawer & Toast System:",
    passkeyRegistrationWasCancelledOrFailed: "Passkey registration was cancelled or failed.",
    removeFromPlaylist: "Remove from playlist",
    removedFromSaved: "Removed from saved",
    signInToCancelATime: "Sign in to cancel a time capsule.",
    signInToDeleteClips: "Sign in to delete clips.",
    signInToDeleteComments: "Sign in to delete comments.",
    signInToRemoveYourVote: "Sign in to remove your vote.",
    takoAlwaysMakesSureDialogsLook: "Tako always makes sure dialogs look clean on mobile and tablet devices!",
    takoNoticedAnUnexpectedIssueLoading: "Tako noticed an unexpected issue loading this view. Use the actions below to recover.",
    thisIsAKurotubeModalDialog: "This is a KuroTube modal dialog with smooth 60FPS spring animation, scroll locking, and consistent button layout.",
    videoRemovedFromPlaylist: "Video removed from playlist.",
    vocabularyDeleted: "Vocabulary deleted.",
    warningQualityLoweredDueToNetwork: "Warning: Quality lowered due to network!",
    youDoNotHavePermissionTo: "You do not have permission to cancel this time capsule.",
    youDoNotHavePermissionTo_2: "You do not have permission to delete this comment.",
  },
  notifications: {
    simulate: "+ Simulate",
    allNotificationsCleared: "All notifications cleared",
    allNotificationsMarkedAsRead: "All notifications marked as read",
    allWatchActivityAndCreatorUpdates: "All watch activity and creator updates will appear here.",
    browserNotificationPermissionIsDeniedEnable: "Browser notification permission is denied. Enable it in your browser site settings.",
    building: "Building...",
    bundleIntoDigest: "Bundle into Digest",
    clearAll: "Clear All",
    clearNotifications: "Clear notifications",
    clearSearch: "Clear Search",
    digestIsCurrentlyPausedOrSnoozed: "Digest is currently paused or snoozed.",
    digestSnoozedFor2Hours: "Digest snoozed for 2 hours.",
    hideThisNotification: "Hide this notification",
    items: "items",
    justNow: "Just now",
    loadingMoreNotifications: "Loading more notifications...",
    localNotificationPermissionIsAvailableBut: "Local notification permission is available, but VAPID / FCM background push is not configured in this local runtime — remote background push when closed requires server deployment.",
    markAllAsRead: "Mark all as read",
    markAsUnread: "Mark as unread",
    moveToDigest: "Move to Digest",
    muteChannel: "Mute Channel",
    newText: "new",
    newEpisodes: "new episodes",
    newNotificationReceived: "New notification received!",
    newVideos: "new videos",
    noMatchingResults: "No matching results",
    noUnreadNotifications: "No unread notifications",
    notificationHidden: "Notification hidden",
    notificationOptions: "Notification Options",
    notificationRemoved: "Notification removed",
    notificationSettings: "Notification settings",
    notificationsCleared: "Notifications cleared",
    openFull: "Open Full →",
    optionsMenu: "Options Menu",
    priority: "Priority",
    priority_2: "Priority: ",
    quietHoursActive: "Quiet Hours Active",
    quietHoursFormatMustBeHh: "Quiet hours format must be HH:mm (00:00 - 23:59).",
    readAll: "Read All",
    removeChannelPriority: "Remove Channel Priority",
    removePriority: "Remove Priority",
    searchNotifications: "Search Notifications",
    searchNotifications_2: "Search notifications...",
    signInToSaveChannelRules: "Sign in to save channel rules.",
    signInToYourAccountTo: "Sign in to your account to save notification preferences.",
    simulateIncomingNotification: "Simulate incoming notification",
    smartDigest: "Smart Digest",
    snooze2h: "Snooze 2h",
    tapToCollapse: "Tap to collapse",
    thisBrowserAndroidWebviewDoesNot: "This browser / Android WebView does not support the Web Notification API. Alerts will still be delivered to your in-app notifications.",
    unread: "Unread",
    viewAllNotifications: "View All Notifications",
    watchNow: "Watch Now",
    webPushIsReadyToReceive: "Web Push is ready to receive notifications when permitted.",
  },
  states: {
    aBExperimentNotFound: "A/B experiment not found.",
    aBVariantNotFound: "A/B variant not found.",
    clipNotFoundOrHiddenBy: "Clip not found or hidden by moderation.",
    commentOrPhotoCannotBeEmpty: "Comment or photo cannot be empty.",
    componentFailedToLoad: "Component failed to load",
    danmakuTextCannotBeEmpty: "Danmaku text cannot be empty.",
    deviceIsStillOfflineCheckWi: "Device is still offline. Check Wi-Fi or airplane mode.",
    duetRecordingFileIsEmptyOr: "Duet recording file is empty or has not been recorded yet.",
    emptyFile0BytesPleaseChoose: "Empty file (0 bytes). Please choose a valid video file.",
    failedToChangeRole: "Failed to change role",
    failedToCopyJson: "Failed to copy JSON",
    failedToDownloadFeed: "Failed to download feed.",
    failedToExportData: "Failed to export data: ",
    failedToJoinVoiceChat: "Failed to join voice chat.",
    failedToLoadBundledDemoVideo: "Failed to load bundled demo video asset",
    failedToLoadImageForCompression: "Failed to load image for compression",
    failedToLoadVideoSegment: "Failed to load video segment!",
    failedToLoadXmlFeed: "Failed to load XML feed.",
    failedToOpenMicrophone: "Failed to open microphone.",
    failedToPublishReactionDuet: "Failed to publish Reaction Duet.",
    failedToReadOpmlFile: "Failed to read OPML file.",
    failedToRecordCardReview: "Failed to record card review.",
    failedToRunOpmlImport: "Failed to run OPML import.",
    failedToSubmitContribution: "Failed to submit contribution.",
    failedToSubmitHighlightVote: "Failed to submit highlight vote.",
    failedToSubmitReportPleaseSign: "Failed to submit report. Please sign in first.",
    failedToSubmitSuggestion: "Failed to submit suggestion.",
    failedToUpdatePlaylist: "Failed to update playlist",
    failedToVote: "Failed to vote.",
    inboxEmpty: "Inbox Empty",
    inputWithError: "Input with Error",
    interactiveEventNotFoundForThis: "Interactive event not found for this video.",
    kurotubeIsEngineeredWith60fpsPerformance: "KuroTube is engineered with 60FPS performance, Error Boundary isolation, multi-language support, and responsive layouts across phones, tablets, desktops, and ultrawide screens.",
    loadingOembed: "Loading oEmbed...",
    loadingPlaylists: "Loading playlists...",
    loadingTopicPosts: "Loading topic posts...",
    loadingXmlFeed: "Loading XML feed...",
    loadingYourStudyDeck: "Loading your study deck...",
    loading: "Loading...",
    noCommunityMarkerSuggestionsForThis: "No community marker suggestions for this video yet.",
    noMomentClipsForThisEpisode: "No moment clips for this episode yet",
    noNotesOrBookmarksYet: "No notes or bookmarks yet",
    noPasskeysRegisteredOnThisAccount: "No Passkeys registered on this account yet.",
    noPublicItemsAvailableForThis: "No public items available for this feed yet.",
    noSavedPlaylistsYetCreateYour: "No saved playlists yet. Create your first playlist below.",
    noSavedVocabularyYet: "No Saved Vocabulary Yet",
    noVideosFromFollowedChannelsYet: "No Videos from Followed Channels Yet",
    noVideosInDatabaseYet: "No Videos in Database Yet",
    noteContentOrBookmarkLabelCannot: "Note content or bookmark label cannot be empty.",
    offlineModeNoInternetConnectionShowing: "Offline Mode — No internet connection. Showing saved local data.",
    originalSourceVideoNotFound: "Original source video not found.",
    playlistNameCannotBeEmpty: "Playlist name cannot be empty.",
    playlistNotFound: "Playlist not found.",
    schemaValidationFailed: "Schema validation failed",
    sourceVideoNotFound: "Source video not found.",
    studyCardNotFound: "Study card not found.",
    suggestionNotFound: "Suggestion not found.",
    thisPlaylistHasNoVideosYet: "This playlist has no videos yet.",
    timeCapsuleCommentCannotBeEmpty: "Time capsule comment cannot be empty.",
    timeCapsuleNotFound: "Time capsule not found.",
    uploadingContribution: "Uploading contribution...",
    useVideoOptionsToDownloadOffline: "Use video options to download offline.",
    userSessionNotFound: "User session not found.",
    vocabularyEntryNotFound: "Vocabulary entry not found.",
    wordOrPhraseCannotBeEmpty: "Word or phrase cannot be empty.",
  },
  player: {
    follow: "+ Follow",
    msg_1DayAgo: "1 day ago",
    about: "About",
    active: "active",
    adaptsToVideoSourceResolutionScreen: "Adapts to video source resolution & screen",
    advanceLyrics025Seconds: "Advance lyrics 0.25 seconds",
    audioDubbingTrack: "Audio Dubbing Track",
    audioModeActive: "Audio Mode Active",
    audioTrackChanged: "Audio track changed.",
    authenticationRequired: "Authentication required.",
    backToHome: "Back to Home",
    backToMenu: "Back to menu",
    backgroundPlay: "Background play",
    backgroundPlayDisabled: "Background play disabled",
    backgroundPlayEnabled: "Background play enabled",
    beTheFirstToComment: "Be the first to comment!",
    beTheFirstToSuggest: "Be the first to suggest",
    bedtimeModeActiveAutoplayPaused: "Bedtime mode active — autoplay paused.",
    best560SecondHighlightMomentsStraight: "Best 5–60 second highlight moments straight from the native player",
    bookmarkSaved: "Bookmark saved!",
    brightness: "Brightness",
    browserWirelessDisplayPickerAvailable: "Browser wireless display picker available.",
    bufferingVideo: "Buffering video",
    by: "by",
    canvasStreamIsNotSupportedOn: "Canvas stream is not supported on this device.",
    captionFileIsInvalidAndCould: "Caption file is invalid and could not be fully parsed.",
    cardTitleEGCharacterName: "Card title (e.g. Character name, OST title...)",
    castTargetPromptCompleted: "Cast target prompt completed.",
    cellularNetworkDetectedChoosePlaybackQuality: "Cellular network detected — choose playback quality.",
    character: "Character",
    checkingAudioDubbingTracks: "Checking audio dubbing tracks...",
    clearScreen: "Clear Screen",
    clearSearch: "Clear search",
    clearXRaySearch: "Clear X-Ray search",
    clipContainsSpoilers: "Clip Contains Spoilers",
    clipDeleted: "Clip deleted.",
    clipLinkCopiedToClipboard: "Clip link copied to clipboard!",
    clip: "Clip:",
    clippedBy: "Clipped by",
    closeCard: "Close card",
    closeComments: "Close comments",
    closeDescription: "Close description",
    closeDetails: "Close details",
    closeEndScreen: "Close End Screen",
    closeFeedback: "Close feedback",
    closeLyricsPanel: "Close lyrics panel",
    closeMenu: "Close menu",
    closeMiniplayer: "Close miniplayer",
    closeSignLanguageWindow: "Close sign language window",
    closeXRay: "Close X-Ray",
    commentDeleted: "Comment deleted",
    commentPosted: "Comment posted!",
    commentReported: "Comment reported",
    communityClips: "Community Clips",
    communityTrackContributors: "Community Track Contributors",
    containsSpoiler: "Contains Spoiler",
    containsSpoilers: "Contains Spoilers",
    contributionsHub: "Contributions Hub →",
    copyFailed: "Copy failed",
    createShortNow: "Create Short Now",
    creatorAuthenticationRequired: "Creator authentication required.",
    creatorsCanUploadLrcEnhancedLrc: "Creators can upload .LRC, Enhanced LRC (<mm:ss.xx>), or .VTT files via Studio Track Manager.",
    dailyShortsLimitReached: "Daily Shorts Limit Reached",
    danmakuIsDisabledByTheCreator: "Danmaku is disabled by the creator.",
    danmuColor: "Danmu Color:",
    danmuCopied: "Danmu copied",
    danmuDisabled: "Danmu Disabled",
    danmuLiked: "Danmu liked",
    danmuPosted: "Danmu posted!",
    danmuReported: "Danmu reported",
    danmuSent: "Danmu sent!",
    danmuUnliked: "Danmu unliked",
    defaultView: "Default View",
    delayLyrics025Seconds: "Delay lyrics 0.25 seconds",
    describeTypoTranslationFixOrTiming: "Describe typo, translation fix, or timing offset...",
    describeYourFeedbackOrIssue: "Describe your feedback or issue...",
    dislike: "Dislike",
    dismissReminder: "Dismiss reminder",
    donTRecommendThisChannel: "Don't recommend this channel",
    downloadBlockedWiFiOnlyDownload: "Download blocked: Wi-Fi-only download policy is active on cellular.",
    editedApprovedByOwner: "Edited & approved by owner.",
    embedUnavailable: "Embed Unavailable",
    embeddingIsNotAllowedForThis: "Embedding is not allowed for this video.",
    endS: "End (s)",
    endSeconds: "End (seconds)",
    endScreenRecommendations: "End Screen Recommendations",
    endTimeMustBeGreaterThan: "End time must be greater than start time.",
    enterParentalPin: "Enter Parental PIN",
    errorLoadingMedia: "Error loading media.",
    exitFullscreen: "Exit fullscreen",
    exitFullscreenKaraokeView: "Exit fullscreen karaoke view",
    expandPlayer: "Expand player",
    factDescriptionOrContextForThis: "Fact description or context for this timestamp...",
    failedSendingFeedback: "Failed sending feedback",
    failedToCancelTimeCapsule: "Failed to cancel time capsule.",
    failedToCaptureVideoFrame: "Failed to capture video frame.",
    failedToCreateScreenshotImageFile: "Failed to create screenshot image file.",
    failedToDeleteClip: "Failed to delete clip.",
    failedToLoadEmbedPlayer: "Failed to load embed player.",
    failedToLoadLyricsFile: "Failed to load lyrics file.",
    failedToLoadLyricsTrack: "Failed to load lyrics track.",
    failedToLoadShortVideo: "Failed to load Short video",
    failedToPostComment: "Failed to post comment",
    failedToRecordVideoLoop: "Failed to record video loop.",
    failedToRestartInteractiveStoryPath: "Failed to restart interactive story path.",
    failedToSaveNote: "Failed to save note.",
    failedToSaveOffline: "Failed to save offline",
    failedToScheduleTimeCapsule: "Failed to schedule time capsule.",
    failedToSendXRaySuggestion: "Failed to send X-Ray suggestion.",
    failedToUpdateTimeCapsule: "Failed to update time capsule.",
    featuredClip: "Featured Clip",
    follow_2: "Follow",
    followYourFavoriteCreatorsSoTheir: "Follow your favorite creators so their short videos appear in this tab.",
    followers: "Followers",
    following: "Following",
    frameSavedToDevice: "Frame saved to device.",
    fullscreen: "Fullscreen",
    fullscreenKaraokeMode: "Fullscreen karaoke mode",
    fullscreenKaraokeMode_2: "Fullscreen Karaoke Mode",
    hiddenFromRecommendations: "Hidden from recommendations",
    highlights: "Highlights",
    highlightsReelFinishedPlaying: "Highlights Reel finished playing.",
    includeActiveSubtitleOverlay: "Include active subtitle overlay",
    instrumentalMode: "Instrumental Mode",
    instrumentalUnavailable: "Instrumental Unavailable",
    invalidCaptionFile: "Invalid caption file:",
    invalidVideoId: "Invalid video ID.",
    invalidXRayCardCategory: "Invalid X-Ray card category.",
    invalidXRayCardImageUrl: "Invalid X-Ray card image URL.",
    jumpTo: "Jump to",
    kurotubeClip: "KuroTube Clip",
    likeClip: "Like clip",
    likeShort: "Like Short",
    linkCopiedToClipboard: "Link copied to clipboard",
    linkMustBeAValidHttp: "Link must be a valid http(s) URL or internal route (/watch/...).",
    loadingAndParsingLyrics: "Loading and parsing lyrics...",
    loadingKurotubeEmbedPlayer: "Loading KuroTube embed player...",
    loadingKurotubeShorts916: "Loading KuroTube Shorts 9:16...",
    loadingSubtitleLanguages: "Loading subtitle languages...",
    loadingVideo: "Loading video...",
    locationSetting: "Location / Setting",
    lockScreen: "Lock screen",
    lockedTapLock: "Locked • Tap lock",
    loopMax5s: "Loop (Max 5s)",
    loopDuration: "Loop Duration",
    loopThisLine: "Loop This Line:",
    lyrics: "Lyrics",
    lyricsFileContentIsEmptyOr: "Lyrics file content is empty or unreadable.",
    lyricsFormatWarnings: "Lyrics Format Warnings",
    manageTimeSettings: "Manage Time Settings",
    markDanmuAsSpoiler: "Mark Danmu as Spoiler",
    markdownNoteSaved: "Markdown note saved!",
    markedAsNotInterested: "Marked as Not Interested",
    mediarecorderRecordingIsNotSupportedOn: "MediaRecorder recording is not supported on this browser.",
    minimizeToMiniplayer: "Minimize to Miniplayer",
    musicOst: "Music / OST",
    newText: "New",
    nextEpisode: "Next episode",
    noCastDevicesFoundOnCurrent: "No Cast devices found on current network.",
    noClipsPublishedYet: "No clips published yet",
    noInstrumentalAudioTrackProvidedBy: "No instrumental audio track provided by the creator.",
    noLiveShortsRightNow: "No Live Shorts Right Now",
    noLyricsTrackYet: "No lyrics track yet",
    noMessagesInTheWaitingRoom: "No messages in the waiting room yet. Say hello to the creator and other viewers!",
    noNativeCastReceiverAvailableIn: "No native Cast receiver available in this WebView.",
    noShortsFromFollowedChannelsYet: "No Shorts from Followed Channels Yet",
    noSyncedLyricsHaveBeenAdded: "No synced lyrics have been added to this video yet.",
    noValidTimestampedLyricLinesFound: "No valid timestamped lyric lines found in this track.",
    noXRayCardsMatchYour: "No X-Ray cards match your filter.",
    notInterested: "Not interested",
    noteTheCreatorHasNotUploaded: "Note: The creator has not uploaded a dedicated instrumental audio track for this video yet.",
    nowShowing: "NOW SHOWING",
    onlyTheVideoOwnerCanEdit: "Only the video owner can edit official X-Ray cards.",
    onlyTheVideoOwnerCanModerate: "Only the video owner can moderate X-Ray card suggestions.",
    openAnyVideoAndPressThe: "Open any video and press the Clip button in the player to trim a 5–60 second segment.",
    openSourceVideo: "Open Source Video",
    original: "Original",
    originalAudio: "Original audio",
    originalAudio_2: "Original Audio",
    originalBy: "Original by ",
    originalVideo: "Original Video",
    originalVideoResolutionStream: "Original video resolution stream",
    ownerDisabledCapturesForThisVideo: "Owner disabled captures for this video.",
    pauseVideo: "Pause video",
    pictureInPictureIsDisabledIn: "Picture-in-Picture is disabled in Playback Settings.",
    pictureInPictureUnavailable: "Picture-in-Picture unavailable",
    playClipSegment: "Play Clip Segment",
    playShort: "Play Short",
    playVideo: "Play video",
    playbackEnded: "Playback ended.",
    playbackFeedbackSubmitted: "Playback feedback submitted!",
    playbackPosition: "Playback position",
    playerSettings: "Player settings",
    playingVideo: "Playing video.",
    position: "Position",
    premiereLive: "Premiere Live",
    premiereWaitingRoom: "PREMIERE WAITING ROOM",
    preparingMedia: "Preparing media...",
    quickShare: "Quick Share",
    readyToScanForRemotePlayback: "Ready to scan for Remote Playback / external display.",
    recordedLoopOutputIsEmptyEnsure: "Recorded loop output is empty. Ensure the video is playing and supports CORS.",
    reference: "Reference",
    rejectedByVideoOwner: "Rejected by video owner.",
    releaseToMinimize: "Release to Minimize",
    resetLyricsOffset: "Reset lyrics offset",
    resizeSignLanguageWindow: "Resize sign language window",
    restart: "Restart",
    retakeFrame: "Retake Frame",
    revealClip: "Reveal Clip",
    revealVideo: "Reveal Video",
    sceneXRay: "Scene X-Ray",
    scheduledPremiere: "Scheduled premiere:",
    screenLockedTapLockToUnlock: "Screen locked. Tap lock to unlock.",
    screenshotFrame: "Screenshot frame",
    screenshotQuickSharingIsActive: "Screenshot Quick Sharing is active",
    searchCharactersVoiceActorsMusicOr: "Search characters, voice actors, music, or trivia...",
    searchClipTitleSourceVideoOr: "Search clip title, source video, or creator...",
    searchClips: "Search clips",
    searchShorts: "Search Shorts",
    searchTitleCreatorOrTag: "Search title, creator, or #tag...",
    segments: "Segments",
    selectAudioTrack: "Select Audio Track",
    selectLyricsTrack: "Select lyrics track",
    selectSubtitles: "Select Subtitles",
    send: "Send",
    sendComment: "Send comment",
    sendFeedback: "Send feedback",
    sendShortsFeedback: "Send Shorts Feedback",
    sent: "Sent!",
    settingsMenu: "Settings menu",
    shareClip: "Share clip",
    shortDescription: "Short Description",
    shortNotFound: "Short Not Found",
    shortSubtitleOptionalEGCv: "Short subtitle (optional, e.g. CV: Hiroshi Kamiya)",
    shortXRayCardDescriptionIs: "Short X-Ray card description is required.",
    shortsOptions: "Shorts options",
    shortsVideoOptions: "Shorts Video Options",
    showAllShorts: "Show All Shorts",
    showScreenUi: "Show Screen UI",
    showShort: "Show Short",
    showUi: "Show UI",
    sign: "Sign",
    signInToBlock: "Sign in to block",
    signInToFollow: "Sign in to follow",
    signInToLikeClips: "Sign in to like clips.",
    signInToReact: "Sign in to react",
    signInToReport: "Sign in to report",
    signInToSaveStoryChoices: "Sign in to save story choices.",
    signInToSendPremiereChat: "Sign in to send Premiere chat.",
    signInWithAnActiveAccount: "Sign in with an active account to manage X-Ray cards.",
    signInWithAnActiveAccount_2: "Sign in with an active account to submit an X-Ray card suggestion.",
    signLanguageInterpreter: "Sign Language Interpreter",
    signLanguageWindowUseArrowKeys: "Sign Language window (use arrow keys to move)",
    skip: "Skip",
    sleepModeActiveAutoPlayPaused: "Sleep Mode active — auto-play paused.",
    sleepTimerFinishedPlaybackPaused: "Sleep timer finished, playback paused.",
    spoilerGuardActiveTapToReveal: "Spoiler Guard active — tap video to reveal",
    spoilerGuardIsHidingThisShort: "Spoiler Guard is hiding this Short to protect your viewing experience.",
    spoilerHeavyVideo: "Spoiler-Heavy Video",
    startS: "Start (s)",
    startAndEndTimesMustBe: "Start and end times must be non-negative numbers.",
    stopLoop: "Stop Loop",
    style: "Style:",
    subOff: "Sub Off",
    submitToModerationQueue: "Submit to Moderation Queue",
    submittingSuggestion: "Submitting Suggestion...",
    subtitleFeedback: "Subtitle Feedback",
    subtitleFeedbackSent: "Subtitle feedback sent!",
    subtitlesChanged: "Subtitles changed.",
    subtitlesOff: "Subtitles off",
    suggestCard: "Suggest Card",
    suggestXRayCardToCreator: "Suggest X-Ray Card to Creator",
    switchToVideo: "Switch to Video",
    switchedBackToOriginalVocals: "Switched back to original vocals",
    switchedToOriginalAudioText: "Switched to original audio & text",
    syncAdjustment: "Sync Adjustment",
    syncedLyricsKaraoke: "Synced Lyrics & Karaoke",
    syncedLyricsKaraokeMode: "Synced Lyrics & Karaoke Mode",
    tapPlayToStartPlayback: "Tap Play to start playback",
    tapToReveal: "Tap to reveal",
    tapToRevealClip: "Tap to Reveal Clip",
    tapToRevealThisXRay: "Tap to reveal this X-Ray info",
    theVideoOwnerDisabledFrameLoop: "The video owner disabled frame & loop capture for this video.",
    theaterMode: "Theater Mode",
    thisSdhSubtitleTrackHasA: "This SDH subtitle track has a corrupted or invalid timestamp format.",
    thisVideoDoesNotHaveAny: "This video does not have any subtitle language tracks yet.",
    thisVideoIsMarkedAsSpoiler: "This video is marked as spoiler-heavy by its creator.",
    thisVideoOnlyProvidesOriginalAudio: "This video only provides original audio with no extra dubbing audio tracks.",
    thisWebviewDoesNotExposeNative: "This WebView does not expose native Remote Playback API. Copy the link below to open on a TV or external player.",
    timeCapsuleCancelled: "Time capsule cancelled.",
    timeCapsuleScheduled: "Time capsule scheduled!",
    timeCapsuleUpdated: "Time capsule updated.",
    toChat: "To Chat",
    toggleSignLanguagePip: "Toggle Sign Language PiP",
    toggleSubtitles: "Toggle subtitles",
    translation: "Translation",
    trending: "Trending",
    tryAgain: "Try Again",
    unavailable: "Unavailable",
    unlockScreen: "Unlock screen",
    unlockViaLevelOrCoinShop: "Unlock via Level or Coin Shop",
    unlockWithPin: "Unlock with PIN",
    unmute: "Unmute",
    upNext: "Up Next",
    uploaded: "Uploaded",
    verifiedCreator: "Verified Creator",
    verifyPinExtend: "Verify PIN & Extend",
    videoEnded: "Video ended",
    videoFailedToLoadCheckConnection: "Video failed to load. Check connection or reload.",
    videoFramePreview: "Video frame preview",
    videoIsNotReadyToCapture: "Video is not ready to capture.",
    videoLoopSaved: "Video loop saved.",
    videoMiniplayer: "Video miniplayer",
    videoPaused: "Video paused",
    videoPaused_2: "Video paused.",
    videoPlaying: "Video playing",
    videoQuality: "Video quality",
    videoSceneXRay: "Video Scene X-Ray",
    videoSourceDoesNotAllowCanvas: "Video source does not allow canvas recording (CORS).",
    videoSourceIsRestrictedByCors: "Video source is restricted by CORS so the frame cannot be exported.",
    viewOriginal: "View Original",
    viewReset: "View Reset",
    vocalsOffInstrumental: "Vocals: Off (Instrumental)",
    voiceActor: "Voice Actor",
    volume: "Volume",
    waitingRoomActive: "Waiting Room Active",
    watchFull: "Watch Full",
    watchLater: "Watch later",
    watchOnKurotube: "Watch on KuroTube",
    watchPartyRoom: "Watch Party Room",
    watching: "watching",
    webpCompact: "WebP (Compact)",
    willPauseAtEndOfEpisode: "Will pause at end of episode",
    writeAComment: "Write a comment...",
    writeALiveChatMessage: "Write a live chat message...",
    xRayCardSuggestionNotFound: "X-Ray card suggestion not found.",
    xRayCardSuggestionSentTo: "X-Ray card suggestion sent to creator review queue.",
    xRayCardTitleIsRequired: "X-Ray card title is required.",
    xRayCardTitleMustBe: "X-Ray card title must be 80 characters or fewer.",
    xRayVideoInfo: "X-Ray Video Info",
  },
  downloads: {
    allOfflineVideosRemoved: "All offline videos removed",
    allOfflineVideosWereRemovedDownload: "All offline videos were removed. Download your favorite videos to watch without mobile data.",
    deleteAllDownloadedVideos: "Delete all downloaded videos?",
    downloadPausedBecauseDownloadOverWi: "Download paused because \"Download over Wi-Fi only\" is enabled on a cellular connection.",
    downloaded: "Downloaded",
    downloads: "Downloads",
    fileSize: "File Size",
    formatCodec: "Format & Codec",
    free: "Free",
    internalAppStorage: "Internal App Storage",
    loadingMoreDownloadedVideos: "Loading more downloaded videos...",
    manage: "Manage",
    noDownloadedVideosYet: "No Downloaded Videos Yet",
    noOfflineVideosToPlay: "No offline videos to play",
    offlineDemoDownloadsRestored: "Offline demo downloads restored",
    offlineFileDetails: "Offline File Details",
    offlineVideoOptions: "Offline video options",
    playAll: "Play All",
    playOfflineVideo: "Play Offline Video",
    playingOffline: "Playing offline",
    removeFromOfflineStorage: "Remove from Offline Storage",
    restoreOfflineDemoCollection: "Restore Offline Demo Collection",
    smartRecommendedDownloads: "Smart Recommended Downloads",
    storage: "Storage",
    targetQuality: "Target Quality",
    title: "Title",
    videosBelowCanBePlayedAnytime: "Videos below can be played anytime without internet connection or mobile data.",
    wiFiOnlyOn: "Wi-Fi Only On",
    yesDeleteAll: "Yes, Delete All",
  },
  community: {
    attachment: "[Attachment]",
    add: "+ Add",
    addWatchlist: "+ Add Watchlist",
    msg_1Hour: "+1 Hour",
    msg_30Coins: "+30 Coins",
    msg_1TapFill: "1-Tap Fill",
    msg_100Completed: "100% completed",
    msg_15Seconds: "15 seconds",
    msg_2DaysAgo: "2 days ago",
    msg_25VotingOptions: "2–5 voting options",
    msg_30Seconds: "30 seconds",
    msg_5DaysAgo: "5 days ago",
    msg_5Seconds: "5 seconds",
    msg_60Seconds: "60 seconds",
    accept: "Accept",
    acceptRequest: "Accept request",
    accountIsRestricted: "Account is restricted.",
    activeTitles: "Active Titles",
    addAShortNoteOptional: "Add a short note (optional)...",
    addChannels: "Add Channels",
    addPoll: "Add poll",
    addToCategory: "Add to category",
    addToPlaylist: "Add to Playlist",
    addYourQuoteComment: "Add your quote comment...",
    addedToWatchLater: "Added to Watch Later",
    airing: "AIRING",
    airingNow: "Airing Now",
    allHours: "All Hours",
    allSubscriptions: "All subscriptions",
    allowFollowersToParticipateBySending: "Allow followers to participate by sending posts and replies",
    allowFollowersToSubmitPostsIn: "Allow followers to submit posts in your Posts tab",
    analytics: "Analytics",
    animatedGifBannerUploaded: "Animated GIF banner uploaded!",
    animationAndSeriesCollectionsCuratedBy: "Animation and series collections curated by the creator.",
    animeSeries: "Anime / Series",
    animeFanClubsCuratedTopicsChat: "Anime fan clubs, curated topics, chat rooms & watch party events.",
    appearanceIdentityStudioLinks: "Appearance, identity & studio links",
    approved50Exp: "Approved (+50 EXP)",
    archiveChat: "Archive chat",
    attachImage: "Attach image",
    attachKurotubeVideo: "Attach KuroTube video",
    attachPhoto: "Attach photo",
    attachVideo: "Attach video",
    attachedVideo: "Attached video",
    attachment_2: "Attachment",
    audioDubbing: "Audio Dubbing",
    autoPublish: "Auto-publish",
    autoPublishSchedule: "Auto-Publish Schedule",
    automaticallySyncedForEveryVideoAnd: "Automatically synced for every video and Short you watch.",
    avatarUpdated: "Avatar updated!",
    backToCircleDirectory: "Back to Circle Directory",
    backToMessagesList: "Back to messages list",
    backToProfileMenu: "Back to Profile Menu",
    backToSeriesHub: "Back to Series Hub",
    backToToday: "Back to Today",
    banFromCircle: "Ban from Circle",
    bannedMembers: "Banned Members",
    bannerSafeArea: "Banner Safe Area",
    beFriendlyRespectFellowMembersNo: "Be friendly & respect fellow members\nNo untagged spoilers",
    beFriendlyAndRespectFellowMembers: "Be friendly and respect fellow members.",
    blockUser: "Block user",
    bookmarkFavoriteTimestamp: "Bookmark favorite timestamp",
    bookmarkMomentStartSec: "Bookmark Moment Start (sec)",
    braveSoulGoForgeThoseTrending: "Brave soul! Go forge those trending comments!",
    broadcasts: "broadcasts",
    byPopularity: "By popularity",
    calendar: "Calendar",
    cannotSanctionTheCircleOwner: "Cannot sanction the Circle owner.",
    cannotSendMessageDueToAn: "Cannot send message due to an active block.",
    cannotStartAConversationBecauseOne: "Cannot start a conversation because one party blocked the other.",
    canvasIsUnavailableInNonBrowser: "Canvas is unavailable in non-browser environment.",
    capsuleTimezone: "Capsule timezone",
    categories: "Categories",
    categoriesMenu: "Categories menu",
    categoriesOfChannels: "Categories of channels",
    categorizeThisChannelForEasierAccess: "Categorize this channel for easier access",
    categoryDeleted: "Category deleted.",
    categoryFilter: "Category filter:",
    categoryNameCannotBeEmpty: "Category name cannot be empty.",
    categoryOptions: "Category options",
    categoryTitle: "Category title...",
    categoryUpdated: "Category updated!",
    ch: "ch",
    changeBanner: "Change Banner",
    changeWatchlistStatus: "Change watchlist status",
    channelBannerUpdated: "Channel banner updated!",
    channelBio: "Channel Bio",
    channelBioMax3000Words: "Channel bio max 3000 words",
    channelCategoriesUpdated: "Channel categories updated!",
    channelClub: "Channel Club",
    channelCommunityLinkCopiedToClipboard: "Channel community link copied to clipboard!",
    channelDisplayName: "Channel display name",
    channelIdentity: "Channel Identity",
    channelLinkCopiedToClipboard: "Channel link copied to clipboard!",
    channelName: "Channel Name",
    channelNameCannotBeEmpty: "Channel name cannot be empty",
    channelNotFound: "Channel Not Found",
    channelSavedToCategory: "Channel saved to category!",
    channelUrl: "Channel URL",
    channels: "channels",
    channelsSelected: "channels selected",
    channelsYouFollowAreHiddenFrom: "Channels you follow are hidden from visitors",
    chatAttachment: "Chat attachment",
    chatRoomIsQuietSayHello: "Chat room is quiet. Say hello to members!",
    chatRoomModerationRules: "Chat Room Moderation & Rules",
    chatRooms: "Chat Rooms",
    choosePhotoFromDevice: "Choose photo from device",
    chooseVideoToSend: "Choose Video to Send",
    circleBanRemoved: "Circle ban removed.",
    circleCategory: "Circle Category",
    circleInviteCode: "Circle Invite Code",
    circleModerationSettingsSaved: "Circle moderation settings saved!",
    circleName: "Circle Name",
    circleNameIsRequired: "Circle name is required.",
    circleNotFound: "Circle not found.",
    circleOwnerCannotLeaveBeforeDeleting: "Circle owner cannot leave before deleting or transferring ownership.",
    circleRules: "Circle Rules",
    circleRules1PerLine: "Circle Rules (1 per line)",
    circlesCommunities: "Circles & Communities",
    claimEpisodeTranslationOrVoiceDubbing: "Claim episode translation or voice-dubbing quests, upload your track, and earn guild bounties upon creator approval.",
    claimedBy: "Claimed by",
    classicBroadcastAlmanac: "Classic Broadcast Almanac",
    clipsMoments: "Clips & Moments",
    closeComposer: "Close composer",
    closeForm: "Close form",
    closeImage: "Close image",
    closeOptions: "Close options",
    closePreview: "Close Preview",
    collapseReplies: "Collapse replies",
    collectionOfVideosYouHaveLiked: "Collection of videos you have liked.",
    commentCannotBeEmpty: "Comment cannot be empty.",
    commentOptions: "Comment options",
    commentsDanmaku: "Comments / Danmaku",
    commentsAreTurnedOffByThe: "Comments are turned off by the creator for this video.",
    communityRequested: "Community requested",
    communityScoreDistribution: "Community Score Distribution",
    communitySettings: "Community settings",
    completed: "Completed",
    connectedLinks: "Connected Links",
    contextNoteOrTranslationStyle: "Context note or translation style...",
    contributionNotFound: "Contribution not found.",
    contributionsAreDisabledByTheVideo: "Contributions are disabled by the video owner.",
    conversationArchived: "Conversation archived.",
    conversationNotFound: "Conversation not found.",
    conversations: "Conversations",
    copyInviteCode: "Copy invite code",
    create: "Create",
    createCategory: "Create category",
    createCircle: "Create Circle",
    createGroup: "Create Group",
    createGroupChat: "Create group chat",
    createGroupChatMax50: "Create Group Chat (Max 50)",
    createNewChatRoom: "Create New Chat Room",
    createNewCommunityCircle: "Create New Community Circle",
    createNewPlaylist: "Create new playlist",
    createPoll: "Create poll",
    createPoll_2: "Create Poll",
    createPost: "Create post",
    createTrackQuest: "Create Track Quest",
    createYourFirstCircleForAnime: "Create your first Circle for anime, discussion topics, or channel fan clubs!",
    creatorViewerOnKurotube: "Creator & viewer on KuroTube.",
    creatorLiveStreamsWillAppearHere: "Creator live streams will appear here automatically.",
    creatorQuickTemplates: "Creator Quick Templates",
    curatedMultiSeasonEpisodesAutoTracked: "Curated multi-season episodes, auto-tracked progress, and watchlist management.",
    curatedVideoAndAnimationCreatorOn: "Curated video and animation creator on KuroTube.",
    daytime: "Daytime",
    decline: "Decline",
    declineRequest: "Decline request",
    deleteCategory: "Delete category",
    deleteComment: "Delete comment",
    deleteMessage: "Delete message",
    deletePost: "Delete Post",
    demoteToMember: "Demote to member",
    describeTheFocusOfThisCircle: "Describe the focus of this circle...",
    directMessages: "Direct Messages",
    discoverSeries: "Discover Series",
    discussion: "Discussion",
    discussionPosted: "Discussion posted!",
    dislikeComment: "Dislike comment",
    dismissCard: "Dismiss card",
    doesNotMeetSyncOrAudio: "Does not meet sync or audio quality standards yet.",
    downloadPausedBecauseDownloadOverWi: "Download paused because \"Download over Wi-Fi only\" is enabled on cellular network.",
    downloadPausedBecauseDownloadOverWi_2: "Download paused because \"Download over Wi-Fi only\" mode is active on cellular network.",
    downloadPngMemoryCard: "Download PNG memory card",
    downloadVideoSaveOffline: "Download Video (Save Offline)",
    dropped: "Dropped",
    dubbingAudioFormatMustBeMp3: "Dubbing audio format must be .mp3, .wav, .ogg, .webm, .m4a, or .mp4.",
    dynamicPost: "Dynamic Post",
    earlier: "Earlier",
    editCategory: "Edit category",
    editCategory_2: "Edit Category",
    editChannel: "Edit Channel",
    editMessage: "Edit message",
    editPost: "Edit post",
    editPost_2: "Edit Post",
    editTimeCapsule: "Edit Time Capsule",
    edited: "edited",
    editingMessage: "Editing message...",
    emojiReaction: "Emoji reaction",
    enterACircleInviteCode: "Enter a Circle invite code.",
    episodeTitleAndReferenceVideoAre: "Episode title and reference video are required.",
    episodes: "episodes",
    episodesWatched: "episodes watched",
    eventNotFound: "Event not found.",
    eventTitle: "Event Title",
    exampleMangaSpoilers: "example: manga-spoilers",
    exampleMechaAnimeFanClub: "Example: Mecha Anime Fan Club",
    exampleSpecialEpisodeWatchParty: "Example: Special Episode Watch Party",
    exploreCircles: "Explore Circles",
    exploreVideos: "Explore Videos",
    failedToCreateCircle: "Failed to create Circle.",
    failedToCreateEvent: "Failed to create event.",
    failedToCreateGroup: "Failed to create group.",
    failedToCreateQuestRequest: "Failed to create quest request.",
    failedToCreateRoom: "Failed to create room.",
    failedToExportMemoryCard: "Failed to export memory card.",
    failedToGenerateMemoryPng: "Failed to generate memory PNG.",
    failedToImportPlaylistsJson: "Failed to import playlists JSON.",
    failedToInitialize2dCanvasContext: "Failed to initialize 2D Canvas context.",
    failedToPostSeriesDiscussion: "Failed to post series discussion.",
    failedToProcessAvatar: "Failed to process avatar: ",
    failedToProcessBanner: "Failed to process banner: ",
    failedToProcessQuestClaim: "Failed to process quest claim.",
    failedToQuoteRepost: "Failed to quote repost.",
    failedToRenderMemoryCardPreview: "Failed to render memory card preview.",
    failedToRepost: "Failed to repost.",
    failedToSavePost: "Failed to save post.",
    failedToSaveProfile: "Failed to save profile",
    failedToSaveSettings: "Failed to save settings.",
    failedToSendChatRoomMessage: "Failed to send chat room message.",
    failedToSendComment: "Failed to send comment.",
    failedToSendMessage: "Failed to send message.",
    failedToSendToThisUser: "Failed to send to this user.",
    failedToShareVideoToChat: "Failed to share video to chat.",
    failedToUnfollow: "Failed to unfollow",
    failedToUpdateFollowStatus: "Failed to update follow status",
    failedToUpdateMembership: "Failed to update membership.",
    failedToUpdateWatchlist: "Failed to update watchlist.",
    fanForum: "Fan Forum",
    fanForumOpenFollowersCanAlso: "Fan Forum Open — followers can also create posts.",
    featuredAnimatedSeriesOnKurotube: "Featured animated series on KuroTube.",
    featuredPostPinnedToTop: "Featured post pinned to top",
    flashbackOfWatchedVideosMomentClips: "Flashback of watched videos, moment clips & badges from previous years",
    followAtLeast1SeriesFirst: "Follow at least 1 series first to export schedules to your calendar (.ics).",
    followCreatorsFirstToAddThem: "Follow creators first to add them to a category.",
    followThisChannel: "follow this channel",
    followYourFavoriteCreatorsBelowSo: "Follow your favorite creators below so they appear right in your subscriptions list and categories.",
    followedChannelsHaveNoVideoUploads: "Followed channels have no video uploads yet.",
    followerDiscussionForum: "Follower Discussion Forum",
    followerPostsEnabled: "Follower posts enabled",
    followersFollowingListIsPrivatePer: "Followers & following list is private per privacy settings.",
    followingSeries: "Following series!",
    fullSchedule: "Full Schedule",
    gallery: "Gallery",
    generalTopic: "General Topic",
    generateNewCode: "Generate new code",
    group: "Group",
    groupChat: "Group Chat",
    groupChatNameIsRequired: "Group chat name is required.",
    groupChatName: "Group chat name...",
    groupChatsSupportUpTo50: "Group chats support up to 50 members.",
    haveAnInviteCodeEnterCode: "Have an invite code? Enter code...",
    hideFollowingList: "Hide Following List",
    hideSceneStrip: "Hide Scene Strip",
    hideSpoilers: "Hide Spoilers",
    highQualityAnimationMusicVideoAnd: "High-quality animation, music video, and independent documentary channel.",
    history: "History",
    historyOptions: "History options",
    image: "Image",
    imagePreview: "Image preview",
    importJson: "Import JSON",
    inProgress: "In Progress",
    incognitoModeIsActiveCurrentWatches: "Incognito Mode is active: current watches and Private Vault items are never added to Memories.",
    incomingMessageRequests: "Incoming Message Requests",
    independentCreativeChannelOnKurotubeShowcasing: "Independent creative channel on KuroTube showcasing original animation, J-pop music videos, behind-the-scenes documentaries, and exclusive visual works.",
    interactionVisibility: "Interaction & Visibility",
    invalidChatRoomName: "Invalid chat room name.",
    invalidReleaseTime: "Invalid release time.",
    invalidSeasonForThisSeries: "Invalid season for this series.",
    inviteCodeIsInvalidOrExpired: "Invite code is invalid or expired.",
    inviteCodeUpdated: "Invite code updated.",
    isNotSomeoneYouFollowAccept: "is not someone you follow. Accept message request?",
    isTyping: "is typing...",
    join: "Join",
    joinRequestSentToModerators: "Join request sent to moderators!",
    joinRequests: "Join Requests",
    joinRoom: "Join Room",
    joinThisCircleFirstToSend: "Join this Circle first to send messages.",
    joinedOnOct142025: "Joined on Oct 14, 2025",
    k: "K",
    kickMember: "Kick member",
    kidsProfileName: "Kids profile name...",
    kurotubeStickers: "KuroTube Stickers",
    kurotubeUser: "KuroTube User",
    languageAndSubtitleSupportIsAvailable: "Language and subtitle support is available in Indonesian, English (US), English (UK), Japanese, Korean, Mandarin, Español, Français, Deutsch, Português, Arabic, Thai, Tiếng Việt, and Russian.",
    languageAndTrackLabelAreRequired: "Language and track label are required.",
    languageCodeIsRequired: "Language code is required.",
    latest: "Latest",
    latestAnimation: "Latest Animation",
    levelTier: "Level Tier",
    library: "Library",
    liked: "Liked",
    likedClip: "Liked Clip",
    likedVideos: "Liked videos",
    likedVideos_2: "Liked Videos",
    linkCopied: "Link copied!",
    linkVideo: "Link video",
    links: "Links",
    loadingChannel: "Loading Channel...",
    loadingCircle: "Loading Circle...",
    loadingCircles: "Loading Circles...",
    loadingComments: "Loading comments...",
    loadingMemoriesArchive: "Loading memories archive...",
    loadingQuestBoard: "Loading quest board...",
    loadingSchedule: "Loading schedule...",
    loadingSeries: "Loading series...",
    m: "M",
    managePlaylistsInStudio: "Manage Playlists in Studio",
    markAsSpoiler: "Mark as Spoiler",
    markCommentAsSpoiler: "Mark comment as spoiler",
    markWatched: "Mark Watched",
    maximum9ImagesPerPost: "Maximum 9 images per post.",
    maximumGifFileSizeIs15: "Maximum GIF file size is 15 MB",
    member: "Member",
    memberBannedFromCircle: "Member banned from Circle.",
    memberKicked: "Member kicked.",
    members: "Members",
    membersList: "Members List",
    memoriesCategoryFilter: "Memories category filter",
    memoriesTimezone: "Memories timezone",
    memoryCardIsReadyToShare: "Memory card is ready to share!",
    memoryCardSharingCancelled: "Memory card sharing cancelled.",
    message: "Message",
    messageFilteredSmartFilterBlockedWords: "Message filtered (Smart Filter / Blocked Words) — Tap to show",
    messageRequestAccepted: "Message request accepted!",
    messageRequestDeclined: "Message request declined.",
    messageUpdated: "Message updated.",
    more: "more",
    moreInfo: "More Info",
    moreOptions: "More options",
    mostRelevant: "Most relevant",
    mostVideos: "Most videos",
    mostViewed: "Most viewed",
    music: "Music",
    muteChatNotifications: "Mute chat notifications",
    muteRemoved: "Mute removed.",
    muteUser: "Mute User",
    myCircles: "My Circles",
    myClip: "My Clip",
    mySubmissions: "My Submissions",
    new1On1Chat: "New 1-on-1 chat",
    newCategory: "New category",
    newCategory_2: "New Category",
    newCategoryCreated: "New category created!",
    newPlaylist: "New Playlist",
    newPost: "New Post",
    newRoom: "New Room",
    newestReleases: "Newest releases",
    next: "Next",
    nextDate: "Next date",
    nextDay: "Next day",
    nextMonth: "Next month",
    next_2: "Next:",
    night: "Night",
    noCategoriesYetTapNewCategory: "No categories yet. Tap \"+ New category\" to create one.",
    noChannelCategoriesYet: "No channel categories yet.",
    noChannelsInThisCategoryYet: "No channels in this category yet.",
    noCirclesFoundYet: "No Circles found yet",
    noCommentsYetBeTheFirst: "No comments yet. Be the first to comment!",
    noCommentsYetBeTheFirst_2: "No comments yet. Be the first!",
    noConversationsInThisTabYet: "No conversations in this tab yet.",
    noDiscussionsYet: "No discussions yet.",
    noEpisodesAddedToThisSeason: "No episodes added to this season yet.",
    noFollowedChannelsYet: "No Followed Channels Yet",
    noHistoryMatchesYourFilters: "No history matches your filters.",
    noLiveStreamsRightNow: "No Live Streams Right Now",
    noMatchingCategories: "No matching categories.",
    noMatchingSeriesFound: "No matching series found.",
    noMessagesYet: "No messages yet",
    noMessagesYetStartAConversation: "No messages yet. Start a conversation or share your favorite video!",
    noPostsInThisCategoryYet: "No posts in this category yet.",
    noPostsInThisCircleYet: "No posts in this Circle yet.",
    noRequestsMatchingThisFilter: "No requests matching this filter.",
    noScheduledEpisodesMatchThisFilter: "No scheduled episodes match this filter.",
    noSpamHarmfulLinksOrUnmarked: "No spam, harmful links, or unmarked spoilers.",
    noVideos: "No Videos",
    noVideosInThisCollectionYet: "No videos in this collection yet.",
    noVideosToPlay: "No videos to play",
    noWatchActivityYet: "No watch activity yet.",
    noWatchPartyEventsScheduledYet: "No Watch Party events scheduled yet.",
    noWatchlistItemsInThisStatus: "No watchlist items in this status.",
    none: "None",
    notAuthorizedToDeleteThisMessage: "Not authorized to delete this message.",
    notAuthorizedToEditThisPost: "Not authorized to edit this post.",
    notificationPreferenceUpdated: "Notification preference updated.",
    off0s: "Off (0s)",
    offAir: "Off-Air",
    oldestReleases: "Oldest releases",
    onKurotube: "on KuroTube",
    onAir: "ON-AIR",
    ongoing: "Ongoing",
    onlyCreatorsOrAdminsCanManage: "Only creators or admins can manage series.",
    onlyTheCircleOwnerCanChange: "Only the Circle owner can change moderator roles.",
    onlyTheCircleOwnerOrModerators: "Only the Circle owner or moderators can perform this action.",
    onlyTheClaimerOrAnAdmin: "Only the claimer or an admin can release this claim.",
    onlyTheVideoOwnerCanChange: "Only the video owner can change contribution permissions.",
    onlyTheVideoOwnerOrAn: "Only the video owner or an admin can approve/reject this contribution.",
    openHistory: "Open History",
    openVideoDetails: "Open Video Details",
    originalPostNotFound: "Original post not found.",
    pauseHistory: "Pause History",
    pendingApproval: "Pending Approval",
    personalized: "Personalized",
    photo: "Photo",
    photoGallery: "Photo Gallery",
    pin: "Pin",
    pinChat: "Pin chat",
    pinPost: "Pin post",
    planToWatch: "Plan to Watch",
    playAll: "Play all",
    playInShorts: "Play in Shorts",
    playNow: "Play now",
    playlistMenu: "Playlist menu",
    playlistName: "Playlist name...",
    playlistOptions: "Playlist options",
    playlistTitle: "Playlist Title",
    playlistsExportedToJson: "Playlists exported to JSON!",
    pleaseSignInFirstToSave: "Please sign in first to save to watchlist.",
    pleaseSignInFirstToSubmit: "Please sign in first to submit a contribution.",
    pleaseSignInFirst: "Please sign in first.",
    pleaseSignInToFollowThis: "Please sign in to follow this series.",
    pleaseSignInToMarkEpisodes: "Please sign in to mark episodes.",
    pleaseSignInToSubmitA: "Please sign in to submit a rating.",
    pollNotFound: "Poll not found.",
    postContainsSpoilers: "Post Contains Spoilers",
    postContentCannotBeEmpty: "Post content cannot be empty.",
    postDeleted: "Post deleted.",
    postLinkCopiedToClipboard: "Post link copied to clipboard",
    postLinkCopied: "Post link copied!",
    postNewQuest: "Post New Quest",
    postNotFound: "Post not found.",
    postOptions: "Post options",
    postPinnedToTopOfFeed: "Post pinned to top of feed",
    postPinned: "Post pinned.",
    postScheduledForAutomaticPublishing: "Post scheduled for automatic publishing.",
    postUpdated: "Post updated.",
    posting: "Posting...",
    posts: "Posts",
    prev: "Prev",
    previousDate: "Previous date",
    previousDay: "Previous day",
    previousMonth: "Previous month",
    privateApprovalCode: "Private (Approval / Code)",
    privateFollowingList: "Private Following List",
    privateVideos: "Private videos",
    profileAndChannelUpdated: "Profile and channel updated!",
    publicInstantJoin: "Public (Instant Join)",
    publicOpenForum: "Public • Open Forum",
    publicVideos: "Public videos",
    publish: "Publish",
    publishEvent: "Publish Event",
    publishFailed: "Publish Failed",
    publishRequest: "Publish Request",
    questBoard: "Quest Board",
    questClaimReleased: "Quest claim released.",
    questClaimedSubmitYourTrack: "Quest claimed! Submit your track.",
    questRequestPublished: "Quest request published!",
    quoteRepostPublished: "Quote repost published!",
    ratingScoreMustBeBetween1: "Rating score must be between 1 and 10.",
    ratings: "ratings",
    recentConversations: "Recent Conversations",
    recentlyAdded: "Recently added",
    recentlyFollowed: "Recently followed",
    recentlySubscribed: "Recently subscribed",
    referenceVideoNotFoundInDatabase: "Reference video not found in database.",
    refreshMemories: "Refresh memories",
    rejectionNote: "Rejection note:",
    relatedZone: "Related Zone",
    releaseCalendar: "Release Calendar",
    releaseScheduleNotFound: "Release schedule not found.",
    release: "Release:",
    released: "Released",
    remind: "Remind",
    remindMe: "Remind Me",
    reminded: "Reminded",
    reminderEnabledYouWillBeNotified: "Reminder enabled! You will be notified when it releases.",
    reminderRemoved: "Reminder removed.",
    reminderTurnedOff: "Reminder turned off.",
    removeAttachedVideo: "Remove attached video",
    removeFromHistory: "Remove from history",
    removeFromHistory_2: "Remove from History",
    removeLink: "Remove link",
    removeNewImage: "Remove new image",
    removeOption: "Remove option",
    removedFromWatchHistory: "Removed from watch history",
    removedFromWatchLater: "Removed from Watch Later",
    reply: "Reply",
    replyAdded: "Reply added",
    replyToMessage: "Reply to message",
    replyingTo: "Replying to",
    reportCircle: "Report Circle",
    reportMessage: "Report message",
    reportPost: "Report Post",
    repost: "Repost",
    repostPreview: "Repost preview",
    repostedToFeed: "Reposted to feed!",
    requestDeclined: "Request declined.",
    requestNotFound: "Request not found.",
    requestToJoin: "Request to Join",
    resetDraft: "Reset draft",
    resetDraft_2: "Reset Draft",
    resumeHistory: "Resume History",
    rsvpCancelled: "RSVP cancelled.",
    rules1PerLine: "Rules (1 per line)",
    saveChanges: "Save Changes",
    saveChannelToCategory: "Save channel to category",
    saveChannelTo: "Save channel to...",
    saveToWatchLater: "Save to Watch Later",
    savedOffline: "Saved offline",
    savedPlaylistsArePrivate: "Saved Playlists Are Private",
    savedTitles: "Saved Titles",
    savedToWatchLater: "Saved to Watch Later",
    scheduleAsTimeCapsuleConfidentialUntil: "Schedule as Time Capsule (Confidential until unlock)",
    schedulePost: "Schedule post",
    scheduleRelease: "Schedule Release",
    scheduleWatchParty: "Schedule Watch Party",
    searchCategories: "Search categories",
    searchCategories_2: "Search categories...",
    searchCategory: "Search category",
    searchCircleNameOrTopic: "Search circle name or #topic...",
    searchConversations: "Search conversations",
    searchConversations_2: "Search conversations...",
    searchInChat: "Search in chat",
    searchKurotubeVideosToAttach: "Search KuroTube videos to attach...",
    searchMessagesOrVideoTitles: "Search messages or video titles...",
    searchNameOrUsername: "Search name or @username...",
    searchPosts: "Search posts",
    searchPostsOrTopics: "Search posts or topics...",
    searchSeriesOrTag: "Search series or #tag...",
    searchUsersToDm: "Search users to DM...",
    searchVideoOrLanguage: "Search video or language...",
    searchVideoTitle: "Search video title...",
    searchVideoTitlesOrCreatorsIn: "Search video titles or creators in history...",
    seasonNotFound: "Season not found.",
    seasonTitleIsRequired: "Season title is required.",
    seasonsArchiveWatchlist: "Seasons Archive & Watchlist",
    selectAVideoForWatchParty: "Select a video for Watch Party.",
    selectAtLeast1OtherMember: "Select at least 1 other member to create a group chat.",
    selectOrStartAChat: "Select or Start a Chat",
    selectVideo: "Select Video",
    sendMessage: "Send message",
    sendRealTime1On1: "Send real-time 1-on-1 messages or create groups of up to 50 members with KuroTube video sharing.",
    sendRoomMessage: "Send room message",
    seriesCatalog: "Series Catalog",
    seriesNotFound: "Series not found.",
    seriesSpotlight: "SERIES SPOTLIGHT",
    seriesTitleIsRequired: "Series title is required.",
    seriesLevelDiscussionIsSeparateFrom: "Series-level discussion is separate from individual episode comments and danmaku.",
    shareAClipAnimeTheoryOr: "Share a clip, anime theory, or your next update...",
    shareAPreviewTheoryOrNext: "Share a preview, theory, or next update...",
    shareAnnouncementsProductionClipsOrQuestions: "Share announcements, production clips, or questions...",
    shareLink: "Share Link",
    shareMemoryCard: "Share memory card",
    sharePost: "Share post",
    shareTheoriesOrSeriesLevelReview: "Share theories or series-level review...",
    shareToDynamicPostsFeed: "Share to Dynamic Posts Feed",
    shareVideoLink: "Share Video Link",
    shareVideoToChatPost: "Share Video to Chat / Post",
    showAllCategories: "Show All Categories",
    showOrHideSceneStrip: "Show or hide scene strip",
    shows: "Shows",
    signInToClaimRequests: "Sign in to claim requests.",
    signInToCreateAPlaylist: "Sign in to create a playlist.",
    signInToCreateASubtitle: "Sign in to create a subtitle/dubbing request.",
    signInToDiscussThisSeries: "Sign in to discuss this series.",
    signInToEnableReleaseReminders: "Sign in to enable release reminders.",
    signInToExportFollowedSeries: "Sign in to export followed series calendar.",
    signInToFollowThisSeries: "Sign in to follow this series.",
    signInToLikePosts: "Sign in to like posts.",
    signInToManageYourWatchlist: "Sign in to manage your Watchlist",
    signInToMarkEpisodeProgress: "Sign in to mark episode progress.",
    signInToRateThisSeries: "Sign in to rate this series.",
    signInToReviewContributions: "Sign in to review contributions.",
    signInToSave: "Sign in to save",
    signInToSaveToWatch: "Sign in to save to Watch Later",
    signInToSaveToYour: "Sign in to save to your watchlist.",
    signInToSendVideosTo: "Sign in to send videos to direct or group chats.",
    signInToSharePosts: "Sign in to share posts.",
    signInToUpvoteRequests: "Sign in to upvote requests.",
    signInToUpvote: "Sign in to upvote.",
    signInToViewFollowedChannels: "Sign In to View Followed Channels",
    signInToVoteInPolls: "Sign in to vote in polls.",
    signInToYourKurotubeAccount: "Sign in to your KuroTube account to send direct messages and join real-time group chats.",
    simulcastReleaseCalendar: "Simulcast Release Calendar",
    slowModeSeconds: "Slow Mode (seconds)",
    sortBy: "Sort by",
    start1On1Chat: "Start 1-on-1 Chat",
    startWatchingAnyVideoOrShort: "Start watching any video or Short — your activity will appear right here.",
    startsAt: "Starts at",
    subProfileWithKidFriendlyContent: "Sub-profile with kid-friendly content filter",
    submitTrack: "Submit Track",
    subscriptionOptions: "Subscription options",
    subscriptionsExportedToOpml: "Subscriptions exported to OPML",
    subscriptionsFeed: "Subscriptions Feed",
    subtitleDubbingQuestBoard: "Subtitle & Dubbing Quest Board",
    subtitleFileHasNoValidDialogue: "Subtitle file has no valid dialogue cues.",
    subtitleFormatMustBeVttSrt: "Subtitle format must be .vtt, .srt, or .ass/.ssa.",
    tapAnyHighlightedDateToInspect: "Tap any highlighted date to inspect releases",
    tapCardForProfileFullCatalog: "Tap card for profile & full catalog",
    targetEpisode: "Target Episode",
    targetUserNotFound: "Target user not found.",
    targetVideo: "Target Video",
    targetVideoNotFound: "Target video not found.",
    tellViewersAboutYourChannelAnd: "Tell viewers about your channel and upload schedule...",
    the15MinutePostEditWindow: "The 15-minute post edit window has expired.",
    theAccountOwnerHasHiddenSaved: "The account owner has hidden saved playlists per their privacy preferences.",
    theChannelOwnerHasTemporarilyDisabled: "The channel owner has temporarily disabled posts from followers.",
    theCreatorDisabledCommunityContributionsFor: "The creator disabled community contributions for this video.",
    thisRequestHasAlreadyBeenFulfilled: "This request has already been fulfilled.",
    thisUserDoesNotAcceptIncoming: "This user does not accept incoming messages.",
    timeCapsule: "Time Capsule",
    timeCapsuleMode: "Time Capsule Mode",
    timeCapsuleUnlockTime: "Time capsule unlock time",
    timeCapsuleCommentContentIsLocked: "Time-capsule comment content is locked until unlock time.",
    today: "TODAY",
    toggleWatchlist: "Toggle Watchlist",
    tomorrow1200: "Tomorrow 12:00",
    tonight1900: "Tonight 19:00",
    topComments: "Top Comments",
    topRated: "Top Rated",
    topic: "Topic",
    topicTag: "Topic Tag",
    totalEpisodes: "Total Episodes",
    trackType: "Track Type",
    translateComment: "Translate comment",
    tryChangingYourSearchKeywordsOr: "Try changing your search keywords or selecting the \"All\" filter.",
    unableToOpenConversation: "Unable to open conversation.",
    unableToOpenDmConversation: "Unable to open DM conversation.",
    unclaim: "Unclaim",
    unfollow: "Unfollow",
    unfollowedSeries: "Unfollowed series.",
    unsupportedFormatChoosePngJpgJpeg: "Unsupported format. Choose .png, .jpg, .jpeg, .heic, or .gif",
    upTo9Images: "Up to 9 images",
    uploadImage: "Upload image",
    user: "User",
    videoFeed: "Video Feed",
    videoLinkCopied: "Video link copied!",
    videoOptions: "Video options",
    videoRemovedFromWatchHistory: "Video removed from watch history.",
    videoSentToNewChat: "Video sent to new chat!",
    videoSharedToConversation: "Video shared to conversation!",
    videoSharedToDynamicPostsFeed: "Video shared to Dynamic Posts feed!",
    videosYouSavedToWatchLater: "Videos you saved to watch later.",
    videosYouWatchWillAutomaticallyAppear: "Videos you watch will automatically appear here.",
    viewChannel: "View Channel →",
    viewFullWeeklySchedule: "View Full Weekly Schedule",
    viewKurowrapped: "View KuroWrapped",
    viewPlaylist: "View playlist",
    viewPlaylistDetails: "View playlist details",
    viewSeries: "View Series",
    viewVideo: "View Video",
    viewVideoFeed: "View Video Feed",
    viewer: "viewer",
    viewingFollowersList: "Viewing followers list",
    visual: "Visual:",
    vote: "Vote",
    votes: "votes",
    votes_2: "Votes",
    watchHistory: "Watch History",
    watchHistoryIsEmpty: "Watch history is empty",
    watchHistoryRecordingPaused: "Watch history recording paused.",
    watchHistoryRecordingResumed: "Watch history recording resumed.",
    watchParty: "Watch Party",
    watchPartyEventTitleIsRequired: "Watch Party event title is required.",
    watchPartyScheduleCreated: "Watch Party schedule created!",
    watchSeries: "Watch Series",
    watching: "Watching",
    watchlist: "Watchlist",
    watchlistCompletion: "Watchlist Completion",
    watchlistStatus: "Watchlist status",
    watchlistStatus_2: "Watchlist Status",
    watchlistUpdated: "Watchlist updated",
    whenYouWatchAnimeCreateHighlight: "When you watch anime, create highlight clips, or unlock badges today, those moments will reappear on this date next year.",
    wordFilterCommaSeparated: "Word Filter (comma-separated)",
    words: "words",
    writeAConfidentialMessageForThe: "Write a confidential message for the future...",
    writeAMessageOrAttachMedia: "Write a message or attach media first.",
    writeAMessageAttachAnImage: "Write a message, attach an image, or pick a video to send.",
    writeAMessage: "Write a message...",
    writeAReply: "Write a reply...",
    writeYourPostContentFirst: "Write your post content first",
    yesterday: "Yesterday",
    you: "You",
    youAreBannedFromThisCircle: "You are banned from this Circle.",
    youAreNotAMemberOf: "You are not a member of this conversation.",
    youCannotBlockOrMuteYour: "You cannot block or mute your own account.",
    youCannotEditThisMessage: "You cannot edit this message.",
    youCannotMessageYourOwnAccount: "You cannot message your own account.",
    youDoNotHavePermissionTo: "You do not have permission to edit series owned by another creator.",
    youHaveNotSubmittedAnyContributions: "You have not submitted any contributions yet.",
    youLeftTheCircle: "You left the Circle.",
    yourAccountIsCurrentlyRestricted: "Your account is currently restricted.",
    yourAccountIsSuspendedAndCannot: "Your account is suspended and cannot perform social interactions.",
    yourCategory: "Your category",
    yourCustomPlaylistsAndWatchLater: "Your custom playlists and Watch Later collection.",
    yourRating110: "Your Rating (1–10)",
  },
  studio: {
    sfxDetected: " • [SFX] detected",
    speakerLabelsDetected: " • Speaker labels detected",
    areAutoDetected: " are auto-detected).",
    atOnce: " at once.",
    selectChannelVideo: "-- Select Channel Video --",
    optional: "(Optional)",
    addEpisodeToSeason: "+ Add Episode to Season",
    addOption: "+ Add Option",
    msg_1LivekitCloudRunWebrtcSfu: "1. LiveKit / Cloud Run WebRTC SFU: low-latency live broadcasting straight from camera with per-creator room tokens.",
    msg_100Standard: "100 (Standard)",
    msg_2MuxLiveOrLivepeerStudio: "2. Mux Live or Livepeer Studio: ingests RTMP streams from OBS/mobile apps and distributes HLS (.m3u8) URLs to the KuroTube player.",
    msg_250Strict: "250 (Strict)",
    msg_3MeanwhileUseThePremiereFeature: "3. Meanwhile, use the Premiere feature above for synchronized watch parties with a waiting room and real live chat.",
    msg_30QuickTest: "30 (Quick Test)",
    aRevokedApiKeyCannotBe: "A revoked API key cannot be rotated. Create a new key.",
    aRevokedWebhookCannotBeRe: "A revoked webhook cannot be re-enabled.",
    aBExperimentStarted: "A/B experiment started!",
    aBExperiments: "A/B Experiments",
    aBExperimentsTitleThumbnail: "A/B Experiments (Title & Thumbnail)",
    aVDurationDelta: "A/V Duration Delta",
    accountSuspensionBan: "Account Suspension (Ban)",
    activeEventsOnVideo: "Active Events on Video",
    activeThumbnailPreview: "Active thumbnail preview",
    addCard: "Add Card",
    addChapter: "Add Chapter",
    addCharacterVoiceActorMusicLocation: "Add character, voice actor, music, location & trivia details on the timeline",
    addDescription: "Add description",
    addDetails: "Add details",
    addEndScreen: "Add End Screen",
    addEventToTimeline: "Add Event to Timeline",
    addFromGallery: "Add from gallery",
    addOption_2: "Add Option",
    addRecordingLocationAndChooseA: "Add recording location and choose a KuroTube category zone",
    addShortsAudio: "Add Shorts Audio",
    addToPlaylist: "Add to playlist",
    addVideoInfoTrivia: "Add video info & trivia",
    addVideoInteractions: "Add video interactions",
    addWebhookSubscription: "Add Webhook Subscription",
    additionalEvidenceNoteOptional: "Additional Evidence Note (Optional)",
    adminOnly: "Admin only.",
    ageRestriction18Only: "Age restriction (18+ only)",
    aiContentDisclosed: "AI content disclosed",
    allAlbums: "All albums",
    allChannelVideos: "All Channel Videos",
    allInteractionsDisabled: "All interactions disabled",
    allTime: "All Time",
    allVisibility: "All Visibility",
    allowCamera: "Allow Camera",
    allowCameraAndMicrophoneAccessTo: "Allow camera and microphone access to start recording Shorts.",
    allowCameraAndMicrophoneSoLive: "Allow camera and microphone so Live preview stays active.",
    allowEmbeddingEmbedOembed: "Allow Embedding (Embed & oEmbed)",
    allowOtherCreatorsToUseAudio: "Allow other creators to use audio or clips for Shorts remixes.",
    allowPartnerCreatorsToCollaborateAnd: "Allow partner creators to collaborate and link this video.",
    allowReactionBarAndFloatingReactions: "Allow reaction bar and floating reactions along the video timeline.",
    allowReactionDuets: "Allow Reaction Duets",
    allowTheDislikeFeedbackButtonTo: "Allow the dislike feedback button to appear below the player.",
    allowThisVideoToBeEmbedded: "Allow this video to be embedded on external sites via chromeless embed, oEmbed, and RSS.",
    allowViewersToCapturePngWebp: "Allow viewers to capture PNG/WebP frames or record short loops from this video.",
    allowViewersToClip560s: "Allow viewers to clip 5-60s segments to share on a Clip page.",
    allowViewersToRecordSideBy: "Allow viewers to record side-by-side or Picture-in-Picture reaction videos with original source credit.",
    allowViewersToSubmitCommunitySubtitles: "Allow viewers to submit community subtitles or dubbing tracks for this video.",
    allowViewersToWriteAndDiscuss: "Allow viewers to write and discuss in the comments section.",
    alreadyLiveAiredNow: "Already Live / Aired Now",
    alteredOrSyntheticAiContent: "Altered or synthetic AI content",
    alternativeVideoResolution: "Alternative video resolution",
    alternativeVideoTrackLabel: "Alternative video track label",
    anAiUsageDisclosureLabelWill: "An AI Usage disclosure label will be attached to video details.",
    anIssueOccurredWhileLoadingThe: "An issue occurred while loading the KuroTube Studio panel.",
    analyticsTimeRange: "Analytics time range",
    analyzingVideo: "Analyzing video...",
    anyoneCanDiscover: "Anyone can discover",
    apiWebhookUsageMetricsLiveData: "API & Webhook Usage Metrics (Live Data)",
    apiKeyCreatedSaveItNow: "API key created. Save it now because it is only shown once.",
    apiKeyName: "API Key Name",
    apiKeyNameCannotBeEmpty: "API key name cannot be empty.",
    apiKeyNotFoundOrDoes: "API key not found or does not belong to you.",
    apiKeyPermanentlyRevoked: "API key permanently revoked.",
    apiKeyRotatedThePreviousKey: "API key rotated. The previous key was deactivated immediately.",
    appealApproved: "Appeal Approved",
    appealReason: "Appeal Reason",
    appealReasonIsRequired: "Appeal reason is required.",
    appealRecordNotFound: "Appeal record not found.",
    appealSentToAdminModerationTeam: "Appeal sent to Admin moderation team",
    appears: "Appears",
    applyVisibility: "Apply Visibility",
    applyWinner: "Apply Winner",
    approvePublishCard: "Approve & Publish Card",
    approveShow: "Approve & show",
    asset: "Asset:",
    attachYourChannelVideoOptional: "Attach Your Channel Video (optional)",
    attributes: "Attributes",
    audience: "Audience",
    audienceRetentionCurvePerSecond: "Audience Retention Curve (Per Second)",
    audioDescriptionAd: "Audio Description (AD)",
    audioDescriptionAdTracksMustBe: "Audio Description (AD) tracks must be of type audio.",
    audioDubbingInstrumentalTrack: "Audio Dubbing / Instrumental Track",
    audioDubbingLanguage: "Audio dubbing language",
    audioDubbingTracks: "Audio Dubbing Tracks",
    audioSyncOffsetMilliseconds: "Audio sync offset milliseconds",
    audioTrackLabel: "Audio track label",
    audioTrackLabelEGEnglish: "Audio track label (e.g., English Dub / Audio Description)",
    audio: "Audio:",
    auditHistory: "Audit History",
    authenticationScopes: "Authentication & Scopes",
    authenticationIsRequiredToManageThe: "Authentication is required to manage the Creator API.",
    autoSelectTimerSeconds: "Auto-Select Timer (Seconds)",
    avgLatency: "Avg Latency",
    avgViews: "avg views",
    avgWatch: "Avg Watch:",
    back1Second: "Back 1 second",
    backFromDescription: "Back from description",
    backToStudioCameraGallery: "Back to Studio Camera & Gallery",
    backdrop: "Backdrop",
    bearerApiKeyForEndpointTest: "Bearer API Key for endpoint test",
    bestPublishingHours: "Best Publishing Hours",
    blockDanmakuSender: "Block danmaku sender",
    blockUser: "Block User",
    brandSponsorPartnerNameOptional: "Brand / Sponsor Partner Name (Optional)",
    broadcastPremiereDetails: "Broadcast & Premiere Details",
    broadcastTitle: "Broadcast Title",
    broadcastTitleCannotBeEmpty: "Broadcast title cannot be empty.",
    broadcastVisibility: "Broadcast Visibility",
    browserWebviewWebrtcSupport: "Browser/WebView WebRTC Support:",
    bulkChangeVisibility: "Bulk change visibility",
    bulkChangeZone: "Bulk change zone",
    by: "By",
    calloutText: "Callout text",
    calls: "calls",
    cameraHidden: "Camera hidden",
    cameraIsNotReadyEnableCamera: "Camera is not ready. Enable camera permission to record.",
    camera: "Camera:",
    cancelCheck: "Cancel Check",
    cancelEdit: "Cancel Edit",
    cancelTimer: "Cancel Timer",
    cannotRotateTheSecretOnA: "Cannot rotate the secret on a revoked webhook.",
    cardTargetVideo: "Card target video",
    cardsEndScreens: "Cards & End Screens",
    changeSchedule: "Change Schedule",
    channelAnalytics: "Channel Analytics",
    chapter: "Chapter",
    chapterEditorTimeline: "Chapter Editor (Timeline)",
    chapterMarker: "Chapter marker",
    chapterName: "Chapter name",
    chapterTitle: "Chapter title",
    checkCancelledYouCanRetryAnytime: "Check cancelled. You can retry anytime without losing draft changes.",
    checkVideoQualityBeforePublishing: "Check video quality before publishing",
    checksMetadataThumbnailSubtitleOverlapSpeed: "Checks metadata, thumbnail, subtitle overlap/speed, dark video frames, and audio levels on-device before publishing. Only critical issues block publishing; private drafts can always be saved.",
    choiceOptions24Options: "Choice Options (2–4 options)",
    chooseARecordingLimitFrom15: "Choose a recording limit from 15 to 180 seconds",
    chooseAVideoFrameOrUpload: "Choose a video frame or upload a custom image",
    chooseFileFromDevice: "Choose file from device...",
    chooseMp3AudioFromDevice: "Choose MP3 / Audio from Device",
    chunkedUploadQueue: "Chunked Upload Queue",
    cleanChannelStatus: "Clean Channel Status",
    clearLanguageSearch: "Clear language search",
    clearLocation: "Clear Location",
    clicks: "Clicks:",
    clipLinkCopied: "Clip link copied!",
    clipPublished: "Clip published!",
    clipTitle: "Clip Title",
    closeAudioPicker: "Close audio picker",
    closeBroadcastDetails: "Close Broadcast Details",
    closeDurationModal: "Close duration modal",
    closeKurotubeStudio: "Close KuroTube Studio",
    closeLiveBroadcast: "Close Live Broadcast",
    closeLiveModal: "Close live modal",
    closePost: "Close Post",
    closeShortsCamera: "Close Shorts Camera",
    collaboration: "Collaboration",
    collaborationCommentsClipsReactionDuetRemix: "Collaboration, Comments, Clips, Reaction Duet, Remix & Danmaku",
    commaSeparatedTagsAnimeAction: "Comma-separated tags (Anime, Action...)",
    commentModerationUpdated: "Comment moderation updated",
    comments: "comments",
    comments_2: "Comments",
    community: "Community",
    communityViewerPermissions: "Community & Viewer Permissions",
    communityContributionReviewQueue: "Community Contribution Review Queue",
    communityContributionsSubDub: "Community Contributions (Sub & Dub)",
    communityGuidelinesViolation: "Community guidelines violation",
    communityPostPublished: "Community post published",
    communityPostPublished_2: "Community post published!",
    confirmReject: "Confirm Reject",
    connectingDeviceCamera: "Connecting device camera...",
    connectingLiveCamera: "Connecting Live camera...",
    contentIsIntendedForGeneralAudiences: "Content is intended for general audiences, teens, or adults.",
    contributionRejectedWithReasonSentTo: "Contribution rejected with reason sent to submitter.",
    contributor: "Contributor:",
    controlWhoCanSeeThisVideo: "Control who can see this video",
    copiedToClipboard: "Copied to clipboard",
    copy: "Copy",
    copyClipLink: "Copy Clip Link",
    copyCurl: "Copy cURL",
    copyTheLinkAboveManually: "Copy the link above manually.",
    correct: "Correct",
    couldNotDecodeInThisBrowser: "Could not decode in this browser",
    coverImageUrl: "Cover image URL",
    createATitleTypeToMention: "Create a title (type @ to mention a channel)",
    createAVertical916Upload: "Create a vertical 9:16 upload",
    createClip: "Create Clip",
    createClip560s: "Create Clip (5–60s)",
    createCommunityPost: "Create Community Post",
    createNewApiKey: "Create New API Key",
    createNewPlaylist: "Create New Playlist",
    createNewSeries: "Create New Series",
    createPost: "Create Post",
    creating: "Creating...",
    creatorApiRestEndpointTester: "Creator API REST Endpoint Tester",
    creatorApiWebhooksIntegrationAnalytics: "Creator API, Webhooks & Integration Analytics",
    creatorChannelNotFoundForThis: "Creator channel not found for this account.",
    creatorOriginalWork: "Creator Original Work",
    creatorStudioMenu: "Creator Studio Menu",
    critical: "Critical",
    criticalIssuesFoundDuringPreFlight: "Critical issues found during Pre-Flight QA check.",
    customThumbnailPngJpgWebp: "Custom thumbnail (PNG / JPG / WebP)",
    d: "d",
    danmakuModerationUpdated: "Danmaku moderation updated",
    decisionPointBranch: "Decision Point (Branch)",
    decisionTypeToAppeal: "Decision Type to Appeal",
    declarePaidSponsorshipsOrBrandPartnerships: "Declare paid sponsorships or brand partnerships",
    defaultPublicationZone: "Default Publication Zone",
    deleteCard: "Delete card",
    deleteChapter: "Delete chapter",
    deleteCommunityPost: "Delete community post",
    deleteEndScreen: "Delete end screen",
    deletePlaylist: "Delete playlist",
    deletePost: "Delete post",
    deleteSelected: "Delete Selected",
    deleteSeries: "Delete Series",
    deleteVideo: "Delete video",
    delta: "Delta",
    devicePhoto: "Device Photo",
    directViewersToOtherEpisodesOr: "Direct viewers to other episodes or videos on your channel",
    disableC: "Disable C",
    displayFloatingLiveCommentsDirectlyOver: "Display floating live comments directly over the video player.",
    doNotAttachAVideo: "Do not attach a video",
    doesNotMeetTrackQualityStandards: "Does not meet track quality standards.",
    donTShowThisVideoTo: "Don't show this video to viewers under 18.",
    draft: "DRAFT",
    draftHidden: "Draft (Hidden)",
    draftSaved: "Draft saved",
    dragClipEnd: "Drag clip end",
    dragClipStart: "Drag clip start",
    dragTheScrubberToPreviewLyrics: "Drag the scrubber to preview lyrics timing...",
    dubbedAlternativeVersion: "Dubbed / Alternative Version",
    eGOriginalWorkLicensePermission: "e.g. original work license permission or clip context",
    edit: "Edit",
    editApprove: "Edit & Approve",
    editApproveXRaySuggestion: "Edit & Approve X-Ray Suggestion",
    editTracks: "Edit & Tracks",
    editStreamDetails: "Edit stream details",
    editThumbnail: "Edit thumbnail",
    editVideoThumbnail: "Edit video thumbnail",
    editXRayCard: "Edit X-Ray Card",
    effects: "Effects",
    enableADisclosureLabelIfVisuals: "Enable a disclosure label if visuals, voices, or realistic scenes were generated using AI.",
    enableCameraMicrophone: "Enable Camera & Microphone",
    enableIfTheVideoCoversPlot: "Enable if the video covers plot endings; viewers with Spoiler Guard enabled will get a warning before seeing previews/comments.",
    end: "End",
    endScreenTargetVideo: "End screen target video",
    endScreens: "End Screens",
    endpointsCopyExamples: "Endpoints & Copy Examples",
    enterAtLeast2PollOptions: "Enter at least 2 poll options.",
    enterBroadcastOrPremiereTitle: "Enter broadcast or Premiere title...",
    episodeAddedToSeason: "Episode added to season!",
    episodeTitle: "Episode Title",
    errorsRateLimit: "Errors / Rate Limit",
    eventType: "Event Type",
    events: "Events:",
    exampleEpicClimaxBattleMoment: "Example: Epic climax battle moment!",
    exampleNewEpisodeQACasual: "Example: New Episode Q&A, Casual Chat...",
    exampleStudioAnimediaId: "Example: Studio Animedia ID",
    experiments: "experiments",
    explainWhyThisModerationDecisionShould: "Explain why this moderation decision should be reconsidered...",
    failedToAddEpisode: "Failed to add episode.",
    failedToAddSeason: "Failed to add season.",
    failedToApplyBulkAction: "Failed to apply bulk action.",
    failedToApplyWinner: "Failed to apply winner.",
    failedToApproveContribution: "Failed to approve contribution.",
    failedToCopyText: "Failed to copy text.",
    failedToCreateApiKey: "Failed to create API key.",
    failedToCreateClip: "Failed to create clip.",
    failedToCreatePlaylist: "Failed to create playlist.",
    failedToCreateSeries: "Failed to create series.",
    failedToCreateWebhook: "Failed to create webhook.",
    failedToDeletePlaylist: "Failed to delete playlist.",
    failedToDeletePost: "Failed to delete post.",
    failedToDeleteSeries: "Failed to delete series.",
    failedToDeleteTrack: "Failed to delete track.",
    failedToDeleteXRayCard: "Failed to delete X-Ray card.",
    failedToGenerateAiSubtitles: "Failed to generate AI subtitles.",
    failedToImportShortVideo: "Failed to import Short video.",
    failedToLoadStudioApiData: "Failed to load Studio API data.",
    failedToLoadStudioManagementData: "Failed to load studio management data.",
    failedToModerateComment: "Failed to moderate comment.",
    failedToModerateDanmaku: "Failed to moderate danmaku.",
    failedToPrepareVideoDraft: "Failed to prepare video draft.",
    failedToProcessGalleryVideo: "Failed to process gallery video.",
    failedToProcessSuggestion: "Failed to process suggestion.",
    failedToProcessXRaySuggestion: "Failed to process X-Ray suggestion.",
    failedToPublishPost: "Failed to publish post.",
    failedToReachWebhookEndpointCheck: "Failed to reach webhook endpoint (check CORS / server connectivity).",
    failedToReadVideoFileMetadata: "Failed to read video file metadata.",
    failedToRejectContribution: "Failed to reject contribution.",
    failedToReorderCards: "Failed to reorder cards.",
    failedToRevokeApiKey: "Failed to revoke API key.",
    failedToRevokeWebhook: "Failed to revoke webhook.",
    failedToRollbackToBaseline: "Failed to rollback to baseline.",
    failedToRotateApiKey: "Failed to rotate API key.",
    failedToRotateWebhookSecret: "Failed to rotate webhook secret.",
    failedToRunPreFlightQa: "Failed to run Pre-Flight QA media analysis.",
    failedToSaveABExperiment: "Failed to save A/B experiment.",
    failedToSaveInteractiveEvent: "Failed to save interactive event.",
    failedToSaveLyrics: "Failed to save lyrics.",
    failedToSaveReleaseSchedule: "Failed to save release schedule.",
    failedToSaveShortRecording: "Failed to save Short recording.",
    failedToSaveVideoChanges: "Failed to save video changes.",
    failedToSaveXRayCard: "Failed to save X-Ray card.",
    failedToSaveXRayEdit: "Failed to save X-Ray edit.",
    failedToSubmitAppeal: "Failed to submit appeal.",
    failedToTriggerWebhookEvent: "Failed to trigger webhook event.",
    failedToUpdateExperimentStatus: "Failed to update experiment status.",
    failedToUpdateStatus: "Failed to update status.",
    failedToUpdateWebhookStatus: "Failed to update webhook status.",
    failedToUploadTrack: "Failed to upload track.",
    failedToUploadVideoFile: "Failed to upload video file.",
    filterAnalyticsVideo: "Filter analytics video",
    filterAttachedTracksList: "Filter attached tracks list",
    filterLanguages: "Filter languages...",
    filterThumbnailTranslationsList: "Filter thumbnail translations list",
    filterTracks: "Filter tracks...",
    filterVideoType: "Filter video type",
    filterVisibility: "Filter visibility",
    filters: "Filters",
    fixSuggestion: "Fix suggestion:",
    flip: "Flip",
    forward1Second: "Forward 1 second",
    frameLoopCapture: "Frame & Loop Capture",
    frameSamplingUnsupportedCorsBlocked: "Frame sampling unsupported / CORS blocked",
    generatingThumbnailSprite: "Generating thumbnail & sprite...",
    goLive: "Go Live",
    h: "h",
    heart: "Heart",
    hidden: "Hidden",
    hideDraft: "Hide draft",
    homeCardPreview: "Home Card Preview",
    httpsYourDomainComWebhook: "https://your-domain.com/webhook",
    iHaveReviewedTheNonCritical: "I have reviewed the non-critical warnings below and still want to allow publishing this video.",
    importLrcVttFileToPreview: "Import .LRC / .VTT File to Preview",
    impressions: "Impressions:",
    inClientWebviewSpaModeHttp: "In client WebView/SPA mode, HTTP POST deliveries to external endpoints use direct fetch and are subject to the destination endpoint CORS policy. In Cloud Functions deployments, deliveries run server-to-server without CORS limits.",
    inVideoCards: "In-Video Cards",
    indonesianDubbing: "Indonesian Dubbing",
    integrationNameEGObsAutomation: "Integration name (e.g. OBS Automation)",
    interactiveEventSaved: "Interactive event saved!",
    interactiveTimelineEditor: "Interactive Timeline Editor",
    interactiveVideoBranchingQuizPoll: "Interactive Video (Branching, Quiz, Poll)",
    interactiveVideoAnalytics: "Interactive Video Analytics",
    intro: "Intro",
    invalidFile: "Invalid file.",
    invalidShortVideoFormat: "Invalid Short video format.",
    isThisVideoMadeForKids: "Is this video made for kids? (Required)",
    issueApiKey: "Issue API Key",
    jumpSec: "Jump (sec)",
    kuroAnalytics: "Kuro Analytics",
    kurotubeCreator: "KuroTube Creator",
    kurotubeCreatorChannel: "KuroTube creator channel.",
    kurotubeGuest: "KuroTube Guest",
    kurotubeStudioEncounteredAnError: "KuroTube Studio Encountered an Error",
    kurotubeStudioManagementTools: "KuroTube Studio Management Tools",
    kurotubeStudioModes: "KuroTube Studio Modes",
    kurotubeStudioOnlyDisplaysRealMetrics: "KuroTube Studio only displays real metrics from your views, watch time, comments, and subscriptions. Upload and watch your videos to start recording telemetry.",
    kurotubeZoneCategory: "KuroTube Zone / Category",
    last30Days: "Last 30 Days",
    last7Days: "Last 7 Days",
    last90Days: "Last 90 Days",
    lastUsed: "Last used:",
    licenseDistributionRights: "License & Distribution Rights",
    lighting: "Lighting",
    likes: "likes",
    limit: "Limit",
    liveAudio: "Live Audio",
    liveInteractionModerationSyncedSettings: "Live Interaction & Moderation (Synced Settings)",
    liveReadinessPremiereSchedule: "Live Readiness & Premiere Schedule",
    liveStreamingStatus: "Live Streaming Status",
    liveTelemetryStatisticalVerdict: "Live Telemetry & Statistical Verdict",
    location: "Location",
    locationContentZone: "Location & Content Zone",
    locationZone: "Location • Zone",
    lyricsJapanese: "Lyrics (Japanese)",
    lyricsContentOrFileIsEmpty: "Lyrics content or file is empty.",
    lyricsLabelEGRomajiEnglish: "Lyrics label (e.g., Romaji + English Translation)",
    lyricsLanguage: "Lyrics language",
    lyricsTrackLabel: "Lyrics track label",
    madeForKids: "Made for Kids",
    madeSpecificallyForKids: "Made specifically for Kids",
    mainThumbnail: "Main Thumbnail",
    manageContentPlaylists: "Manage Content & Playlists",
    manageInteractionsCollaboration: "Manage Interactions & Collaboration",
    manageSha256HashedApiKeys: "Manage SHA-256 hashed API keys, rate-limited REST endpoints, and HMAC-SHA256 signed webhooks.",
    manageStudio: "Manage Studio",
    markAsInstrumentalTrackFor1: "Mark as Instrumental Track (for 1-tap Karaoke mode)",
    markAsSpoilerFollowsSpoilerGuard: "Mark as Spoiler (follows Spoiler Guard rules)",
    markClipAsSpoiler: "Mark Clip as Spoiler",
    markThisVideoAsGreatFor: "Mark this video as great for language practice with Study Mode, subtitle vocab capture & line looping.",
    markVideoAsSpoilerHeavy: "Mark Video as Spoiler Heavy",
    max3ThumbnailVariants2Title: "Max 3 thumbnail variants & 2 title variants • 95% Z-test significance + retention guardrail",
    maxRetries: "Max retries:",
    mediaMetadataCheckBeforePublishing: "Media & metadata check before publishing",
    mentionChannel: "Mention channel",
    messageCannotBeEmpty: "Message cannot be empty.",
    mic: "Mic",
    microphoneMuted: "Microphone muted",
    minSamplesVariant: "Min Samples/Variant:",
    moderationWarning: "Moderation Warning",
    more: "More",
    moveDown: "Move down",
    moveUp: "Move up",
    moveZone: "Move Zone",
    mp4WebmMovOrMkvAutomatically: "MP4, WEBM, MOV, or MKV • Automatically opens Add details screen",
    multiPartSeries: "Multi-Part Series",
    mute: "Mute",
    muted: "Muted",
    myVideoContainsPaidPromotion: "My video contains paid promotion",
    newApiKeyShownOnceOnly: "New API Key (Shown Once Only)",
    newEpisodeDraftViaApi: "New Episode Draft via API",
    newPlaylistName: "New playlist name",
    newPlaylistVisibility: "New playlist visibility",
    newSeries: "New Series",
    newShort: "New Short",
    newUpdateFromKurotubeStudio: "New update from KuroTube Studio!",
    newUpload: "New Upload",
    newUploadsAndInteractionsAreDisabled: "New uploads and interactions are disabled until an Admin approves your appeal.",
    newVideo: "New Video",
    noActiveABExperimentsYet: "No active A/B experiments yet. Open the video editor in My Videos to start variant testing.",
    noApiKeysYetCreateYour: "No API keys yet. Create your first key above to access Creator REST endpoints.",
    noChaptersYetClickAddChapter: "No chapters yet. Click Add Chapter to split video segments.",
    noCommentsOnYourVideosYet: "No comments on your videos yet.",
    noCommunityPostsForYourChannel: "No community posts for your channel yet.",
    noCommunityXRaySuggestionsAwaiting: "No community X-Ray suggestions awaiting review.",
    noCompletePlaybackSessionsYetTo: "No complete playback sessions yet to build a retention curve. Watch one of your videos on the Watch page for a few seconds to record real samples.",
    noDanmakuOnYourVideosYet: "No danmaku on your videos yet.",
    noEndScreenVideoRecommendationsYet: "No end screen video recommendations yet.",
    noIncomingContributionsForYourVideos: "No incoming contributions for your videos yet.",
    noInteractiveCardsScheduledAtAny: "No interactive cards scheduled at any timestamp yet.",
    noInteractiveEventsDecisionQuizPoll: "No interactive events (Decision/Quiz/Poll) or viewer responses recorded yet.",
    noInteractiveEventsYet: "No interactive events yet.",
    noMatchingChannelsFound: "No matching channels found.",
    noPlaylistsYetCreateYourFirst: "No playlists yet. Create your first playlist below.",
    noPremiereSchedulesYet: "No Premiere Schedules Yet",
    noRealAnalyticsDataYet: "No Real Analytics Data Yet",
    noSavedPlaylistsYet: "No saved playlists yet.",
    noSessionRecordsInThisCategory: "No session records in this category yet.",
    noValidLyricsTimestampsFoundUse: "No valid lyrics timestamps found (use LRC [mm:ss.xx] or VTT format).",
    noValidSubtitleTimeCuesFound: "No valid subtitle time cues found (supports VTT, SRT, ASS).",
    noVideosInThisFilter: "No Videos in This Filter",
    noVideosOnThisChannelYet: "No videos on this channel yet",
    noWebhookEventDeliveriesYet: "No webhook event deliveries yet.",
    noXRayCardSuggestionsSubmitted: "No X-Ray Card suggestions submitted for your videos yet.",
    noXRayCardsForThis: "No X-Ray cards for this video yet.",
    noItIsNotMadeFor: "No, it is not made for kids",
    nodeJsExpressWebhookHmacSha256: "Node.js / Express webhook HMAC-SHA256 verification",
    nonCriticalWarningsAcknowledgedVideoIs: "Non-critical warnings acknowledged. Video is ready to publish.",
    officialAnimatedSeries: "Official animated series.",
    on: "ON",
    onlyAdminsOrModeratorsCanExecute: "Only Admins or Moderators can execute moderation actions.",
    onlyAdminsOrModeratorsCanProcess: "Only Admins or Moderators can process appeals.",
    onlyTheSha256HashIs: "Only the SHA-256 hash is stored in the database. Rotate the key if lost.",
    openAnyVideoInTheContent: "Open any video in the Content or Edit & Tracks tab, then set Visibility to Scheduled / Premiere.",
    openQa: "Open QA",
    openWaitingRoom: "Open Waiting Room",
    option: "Option",
    optionalImageUrlHttpsOr: "Optional image URL (https://... or ./...)",
    optionalLinkHttpsOrWatch: "Optional link (https://... or /watch/...)",
    orient: "Orient",
    originalVideoLanguage: "Original Video Language",
    paidPromotionBrand: "Paid promotion & brand",
    pasteYourBearerApiKeyKrt: "Paste your Bearer API key (krt_live_...)",
    pathsCompleted: "paths completed",
    pause: "Pause",
    paused: "Paused",
    percentageOfViewersRetainedUpTo: "Percentage of viewers retained up to each timestamp based on real playback samples.",
    personalizedAdsCertainFeaturesWillBe: "Personalized ads & certain features will be restricted for child safety.",
    pick: "Pick",
    pickAQuickPhotoOrUpload: "Pick a quick photo or upload from gallery:",
    pickDeviceVideo: "Pick Device Video",
    pickVideoFromGalleryDeviceStorage: "Pick video from gallery / device storage",
    playlistCreated: "Playlist created",
    playlistDeleted: "Playlist deleted",
    playlistNameEGEpisodes1: "Playlist name (e.g. Episodes 1-12 Collection)",
    playlistNameEGFavoriteAnime: "Playlist name (e.g., Favorite Anime 2026)",
    playlistTitleCannotBeEmpty: "Playlist title cannot be empty.",
    playlistVisibility: "Playlist visibility",
    pleaseSignInFirstToAccess: "Please sign in first to access KuroTube Studio.",
    pleaseWriteYourAppealReasonFirst: "Please write your appeal reason first.",
    poll: "Poll",
    pollOptions: "Poll Options",
    popularChoicePaths: "Popular Choice Paths:",
    post: "Post",
    postAttachment: "Post attachment",
    postDeleted: "Post deleted",
    practice: "Practice",
    practiceMode: "PRACTICE MODE",
    preFlightQaAnalysisCancelledVideo: "Pre-Flight QA analysis cancelled. Video draft stays safe.",
    preFlightQaCompletedWithSome: "Pre-Flight QA completed with some non-critical warnings.",
    preFlightQaReady: "Pre-Flight QA Ready",
    prePublishPreFlightQa: "Pre-Publish Pre-Flight QA",
    premiereVideosFeatureACountdownWaiting: "Premiere videos feature a countdown waiting room and real-time live chat before playback begins.",
    premieresScheduledReleases: "Premieres & Scheduled Releases",
    preparingAddDetailsScreen: "Preparing Add details screen...",
    preparingThumbnails: "Preparing thumbnails...",
    preview: "Preview",
    previewFrom: "Preview from",
    primaryThumbnailDefault: "Primary Thumbnail (Default)",
    private: "Private",
    privateVideoDraftTitle: "Private video draft title",
    privateDraft: "private/draft",
    proposer: "Proposer:",
    public: "public",
    public_2: "Public",
    publicCommunityCircleFeed: "Public • Community & Circle Feed",
    publishClip: "Publish Clip",
    publishPost: "Publish Post",
    publishVideosToCompareReleaseHour: "Publish videos to compare release hour performance.",
    published: "Published",
    publishing: "Publishing...",
    qaReportIsStaleReRun: "QA report is stale • Re-run before publishing",
    questionOrInteractiveChoicePrompt: "Question or interactive choice prompt...",
    queueHistory: "Queue & History",
    quizAccuracy: "Quiz Accuracy:",
    quizAnswerExplanationShownAfterViewer: "Quiz answer explanation shown after viewer answers...",
    quotaOnDeviceProcessing: "Quota & On-Device Processing",
    range: "range",
    range15180Seconds: "range 15–180 seconds",
    rateLimitErrorSchemaWebhookHmac: "Rate Limit, Error Schema & Webhook HMAC Verification",
    reRunQa: "Re-run QA",
    readyToEditDetails: "Ready to edit details",
    readyToSaveOnUploadSave: "Ready to save on Upload/Save",
    realMultiViewerLiveStreamingIs: "Real multi-viewer live streaming is not simulated or faked in this local WebView environment because RTMP/HLS or WebRTC broadcasting requires an external ingest server and SFU/CDN.",
    realTimeAnalytics: "Real-Time Analytics",
    realTimeDanmaku: "Real-Time Danmaku",
    realTimeTimelineReactions: "Real-Time Timeline Reactions",
    reason: "Reason:",
    recentContent: "Recent Content",
    recommendedProductionIntegrationOptions: "Recommended Production Integration Options:",
    recordingOutputIsEmptyMakeSure: "Recording output is empty. Make sure the camera is active or import a video from gallery.",
    redeliverySucceeded: "Redelivery succeeded!",
    refreshAnalytics: "Refresh analytics",
    regardlessOfYourLocationYouAre: "Regardless of your location, you are legally required to comply with the Children's Online Privacy Protection Act (COPPA) & KuroTube Community Guidelines.",
    regardlessOfYourLocationYouRe: "Regardless of your location, you're legally required to comply with the Children's Online Privacy Protection Act (COPPA). Tell us whether your content is made for kids.",
    regularVideo: "Regular Video",
    releaseScheduleAddedToCalendar: "Release schedule added to Calendar!",
    reload: "Reload",
    reloadStudio: "Reload Studio",
    remixCreation: "Remix creation",
    removeAudio: "Remove Audio",
    removeFromQueue: "Remove from queue",
    removeImage: "Remove image",
    removePoll: "Remove Poll",
    replace: "Replace",
    reportNotFound: "Report not found.",
    reselectFile: "Reselect file",
    responses: "responses",
    restrictCertainChatFeaturesPerCoppa: "Restrict certain chat features per COPPA policy",
    resume: "Resume",
    retouch: "Retouch",
    retry: "Retry",
    retryFailed: "Retry failed.",
    retryAfterWaitSecondsWhenHttp: "Retry-After: Wait seconds when HTTP 429 RATE_LIMITED is returned",
    reviewCommunitySubtitlesDubbingAndX: "Review community subtitles, dubbing, and X-Ray Info Card suggestions before publishing to the watch page.",
    reviewerNote: "Reviewer Note:",
    revoked: "Revoked",
    rollbackBaseline: "Rollback Baseline",
    rotate: "Rotate",
    rotateSecret: "Rotate Secret",
    rtcpeerconnectionAvailable: "RTCPeerConnection Available",
    runABTest: "Run A/B Test",
    running: "Running...",
    s: "s",
    savePublishCard: "Save & Publish Card",
    savePublishLyricsTrack: "Save & Publish Lyrics Track",
    saveCardChanges: "Save Card Changes",
    saveDraft: "Save Draft",
    saveNewSeries: "Save New Series",
    savePlaylist: "Save Playlist",
    savePrivateDraft: "Save Private Draft",
    saveSchedule: "Save Schedule",
    saveSettings: "Save Settings",
    saveThisVideoToYourChannel: "Save this video to your channel playlist collection or series",
    saveWebhook: "Save Webhook",
    sceneContextDescription: "Scene context description...",
    schedulePremiere: "Schedule & Premiere",
    scheduleEpisodeRelease: "Schedule Episode Release",
    scheduleLatestVideoAsPremiere: "Schedule Latest Video as Premiere",
    scheduleNotSet: "Schedule not set",
    scheduled: "Scheduled",
    scheduledReleaseTime: "Scheduled release time",
    scheduledReleaseTime_2: "Scheduled Release Time",
    sdhDeafHohSfxSpeakers: "SDH (Deaf/HoH: [SFX] & Speakers)",
    sdhTracksMustBeOfType: "SDH tracks must be of type subtitle.",
    searchAiCaptionTargetLanguage: "Search AI caption target language...",
    searchOrTypeCityCountryE: "Search or type city / country (e.g. Tokyo, Japan)",
    searchVideoTitleOrZone: "Search video title or zone...",
    searchingChannels: "Searching channels...",
    seasonsFor: "Seasons for",
    sec: "sec",
    second: "Second",
    secondsBeforeEnd: "Seconds before end",
    select916ShortsVideo: "Select 9:16 Shorts Video",
    selectASeasonAndVideoFirst: "Select a season and video first.",
    selectAValidScheduledBroadcastTime: "Select a valid scheduled broadcast time.",
    selectAnImageFilePngJpg: "Select an image file (PNG/JPG/WebP) for the thumbnail.",
    selectAnImageFilePngJpg_2: "Select an image file (PNG/JPG/WebP) for thumbnail translation.",
    selectAtLeastOneValidApi: "Select at least one valid API permission scope.",
    selectAtLeastOneWebhookEvent: "Select at least one webhook event type.",
    selectAudience: "Select audience",
    selectFiles: "Select Files",
    selectHd169VideoFile: "Select HD / 16:9 video file from device",
    selectLanguageForThumbnailTranslation: "Select language for thumbnail translation",
    selectManually: "Select Manually",
    selectMultiPartEpisodes: "Select Multi-Part Episodes",
    selectRemovedVideo: "Select Removed Video",
    selectRestEndpoint: "Select REST Endpoint",
    selectVideoFile: "Select video file",
    selectVideoFilesToUpload: "Select video files to upload",
    selected: "selected",
    seriesDeleted: "Series deleted.",
    seriesId: "Series ID",
    seriesTitleEGAzureHorizon: "Series title (e.g. Azure Horizon)",
    sessions: "sessions",
    setAsPremiere: "Set as Premiere",
    setTitleVisibilityAndAudienceCompliance: "Set title, visibility, and audience compliance",
    setUpPremiereCountdown: "Set up premiere countdown",
    shareLatestEpisodeAnnouncementsOrGreet: "Share latest episode announcements or greet your fans...",
    shareStreamLink: "Share Stream Link",
    shortSeriesSynopsis: "Short series synopsis...",
    shortsVertical916: "Shorts (Vertical 9:16)",
    shortsVideoDuration: "Shorts Video Duration",
    shortsVideoDurationSlider15To: "Shorts video duration slider 15 to 180 seconds",
    show: "Show",
    showComment: "Show comment",
    showCountdownLiveChatRoomBefore: "Show countdown & live chat room before the video plays.",
    showDanmaku: "Show danmaku",
    showDislikeCount: "Show dislike count",
    showLess: "Show less",
    shownWhenAViewerSLanguage: "Shown when a viewer's language doesn't have a localized thumbnail.",
    sign: "SIGN",
    signInNow: "Sign In Now",
    signInToDeleteVideos: "Sign in to delete videos.",
    signInToKurotubeStudio: "Sign in to KuroTube Studio",
    signInToManageUploadQueues: "Sign in to manage upload queues, video content, retention analytics, and channel Premieres.",
    signInToSubmitAnAppeal: "Sign in to submit an appeal.",
    signLanguageInterpreterPip: "Sign Language Interpreter (PiP)",
    signLanguageTracksMustBeOf: "Sign Language tracks must be of type video.",
    someTracksFailedToUpload: "Some tracks failed to upload.",
    splitEpisodeSegmentsSoViewersCan: "Split episode segments so viewers can jump to key moments",
    standardDubbingAudio: "Standard Dubbing / Audio",
    standardKurotubeLicense: "Standard KuroTube License",
    standardSubtitles: "Standard Subtitles",
    standardVideoVersion: "Standard Video Version",
    start: "Start",
    startSeconds: "Start (seconds)",
    startPart: "Start Part",
    startTimeForChapter: "Start time for chapter",
    stop: "Stop",
    stopPracticeMode: "Stop practice mode",
    stopShortsRecording: "Stop Shorts recording",
    storageUsed: "Storage used:",
    studioComplianceQuality: "Studio Compliance & Quality",
    studyFriendly: "Study Friendly",
    studyFriendly_2: "Study-Friendly",
    submitModerationAppeal: "Submit Moderation Appeal",
    subtitleFileIsEmpty: "Subtitle file is empty.",
    subtitleLabel: "Subtitle label",
    subtitleLabelAutoFilledByLanguage: "Subtitle label (auto-filled by language)",
    subtitleLanguage: "Subtitle language",
    subtitlesVttSrtAssAiCaptions: "Subtitles (VTT / SRT / ASS) & AI Captions",
    subtitlesAudio: "Subtitles & Audio",
    subtitlesLyricsAudioVideo: "Subtitles, Lyrics, Audio & Video",
    suchAsPaidProductPlacementSponsorships: "Such as paid product placement, sponsorships, or endorsements.",
    syncedLyricsKaraokeLrcEnhancedLrc: "Synced Lyrics & Karaoke (LRC / Enhanced LRC / VTT)",
    tapUploadAboveToSelectA: "Tap Upload above to select a video and complete its publishing details.",
    targetAiSubtitleLanguage: "Target AI subtitle language",
    tellViewersAboutYourVideoTimestamps: "Tell viewers about your video, timestamps, credits, or #tags",
    testNewUploadEvent: "Test new_upload Event",
    testThumbnailsTitlesWithStatisticalSignificance: "Test thumbnails & titles with statistical significance",
    testTitlesAndThumbnails: "Test titles and thumbnails",
    theVideoOwnerDisabledClipCreation: "The video owner disabled clip creation for this video.",
    thereAreNoActiveWarningsOr: "There are no active warnings or moderation sanctions on your account.",
    thumbnailSubtitles: "Thumbnail & Subtitles",
    thumbnailBUrlData: "Thumbnail B URL / data",
    thumbnailCUrlData: "Thumbnail C URL / data",
    thumbnailTranslations: "Thumbnail Translations",
    thumbnailVariantC: "Thumbnail Variant C",
    time: "Time:",
    timestampSeconds: "Timestamp (Seconds)",
    titleEGFrierenSawanoHiroyuki: "Title (e.g. Frieren, Sawano Hiroyuki — OST)",
    titleThumbnailABExperiment: "Title & Thumbnail A/B Experiment",
    titleThumbnailABExperiments: "Title & Thumbnail A/B Experiments",
    titleThumbnailRolledBackToBaseline: "Title & thumbnail rolled back to baseline.",
    titleThumbnailOrTrackListChanged: "Title, thumbnail, or track list changed since the last QA report. Re-run QA before publishing to keep results accurate.",
    to: "to",
    toHelpViewersDiscoverYourVideo: "to help viewers discover your video.",
    topicBroadcastNote: "Topic / Broadcast Note",
    totalCalls: "Total Calls",
    totalDuration: "Total Duration:",
    totalViews: "total views",
    trackRemoved: "Track removed",
    trackVersionHistory: "Track Version History",
    unlisted: "unlisted",
    unlisted_2: "Unlisted",
    unpin: "Unpin",
    unsupportedVideoFormat: "Unsupported video format.",
    upcomingEpisodeTitle: "Upcoming Episode Title",
    upload: "Upload",
    upload1OrMultipleAudioDubs: "Upload 1 or Multiple Audio Dubs",
    upload1OrMultipleVideoDub: "Upload 1 or Multiple Video Dub Tracks",
    upload1OrMultipleVttSrt: "Upload 1 or Multiple VTT / SRT / ASS Files",
    uploadFailed: "Upload failed",
    uploadFormat: "Upload Format",
    uploadFromGallery: "Upload from gallery",
    uploadNow: "Upload Now",
    uploadSequentialAnimeTutorialEpisodes: "Upload sequential anime / tutorial episodes",
    uploadVideosViaTheUploadTab: "Upload videos via the Upload tab to manage details, subtitles, and release schedules here.",
    uploadingDetails: "Uploading details...",
    uploadingVideo: "Uploading video...",
    uploadsAreAutomaticallyPausedBecauseUpload: "Uploads are automatically paused because \"Upload over Wi-Fi only\" mode is active.",
    uploadsAreSplitInto256Kb: "Uploads are split into 256 KB chunks so they can safely resume if disconnected. Thumbnail candidates and seek sprites are extracted directly on-device before opening the Add details screen.",
    usage: "Usage:",
    useTheEditButtonOnEach: "Use the edit button on each video to manage Visibility, Audience COPPA, title @channel mentions, Paid Promotions, Timeline Chapters, AI Subtitles, and End Screens.",
    useTheSliderOrLeftRight: "Use the slider or left/right arrow keys on a marker to shift seconds.",
    userIsNotAuthenticated: "User is not authenticated.",
    userNotFound: "User not found.",
    variantBThumbnail: "Variant B Thumbnail",
    variantBTitleMax2Title: "Variant B Title (Max 2 title variants total)",
    versionHistory: "Version History",
    viaInviteLinkOnly: "Via invite link only",
    videoCards: "Video Cards",
    videoChapters: "Video Chapters",
    videoDeleted: "Video deleted",
    videoDescriptionUpTo10000Characters: "Video description up to 10000 characters",
    videoDetailsUploadedSaved: "Video details uploaded & saved",
    videoDubbingTrackLanguageVersion: "Video Dubbing Track / Language Version",
    videoDubbingTrackLanguage: "Video dubbing track language",
    videoDubbingTracks: "Video Dubbing Tracks",
    videoFrameOptions: "Video Frame Options",
    videoFrameSampling: "Video Frame Sampling",
    videoLocation: "Video Location",
    videoMoodVibeMoodDiscovery: "Video Mood / Vibe (Mood Discovery)",
    videoMoodSpoilerProtectionAiLanguage: "Video Mood, Spoiler Protection, AI, Language & Tags",
    videoNotFound: "Video not found.",
    videoPassedAllPreFlightQa: "Video passed all Pre-Flight QA checks!",
    videoPreview: "Video Preview",
    videoReadyCompleteDetailsBeforePublishing: "Video ready! Complete details before publishing.",
    videoRemoval: "Video Removal",
    videoSyncOffsetMilliseconds: "Video sync offset milliseconds",
    videoTagsCommaSeparatedMax20: "Video Tags (Comma-separated, max 20)",
    videoTitleIsRequired: "Video title is required.",
    videoTitleMustBe100Characters: "Video title must be 100 characters or fewer.",
    videoTrackLabel: "Video track label",
    videosCommentsCommunityPosts: "videos, comments & community posts",
    viewAll: "View all",
    viewerClipping: "Viewer Clipping",
    viewerSuggestions: "Viewer Suggestions",
    viewers: "viewers",
    views: "views",
    visibility: "Visibility",
    warningHistoryAppealStatus: "Warning History & Appeal Status",
    warnings: "Warnings",
    webhookCreatedCopyYourHmacSigning: "Webhook created. Copy your HMAC signing secret now.",
    webhookDeliveryLogNotFound: "Webhook delivery log not found.",
    webhookDeliveryLogsMax5Retries: "Webhook Delivery Logs (Max 5 Retries + Dead Letter)",
    webhookEnabled: "Webhook enabled.",
    webhookEndpointUrl: "Webhook Endpoint URL",
    webhookEndpointUrlIsInvalidOr: "Webhook endpoint URL is invalid or blocked.",
    webhookHmacSigningSecretShownOnce: "Webhook HMAC Signing Secret (Shown Once Only)",
    webhookName: "Webhook Name",
    webhookNameEGDiscordRelay: "Webhook name (e.g. Discord Relay)",
    webhookNameCannotBeEmpty: "Webhook name cannot be empty.",
    webhookNotFound: "Webhook not found.",
    webhookRevoked: "Webhook revoked.",
    webhookSigningSecretRotated: "Webhook signing secret rotated.",
    webhooksOkDlq: "Webhooks (OK / DLQ)",
    webvttStoredInBlob: "WebVTT stored in blob.",
    whatAreYouWorkingOnShare: "What are you working on? Share clips, polls, or your latest release...",
    winningVariantAppliedToVideo: "Winning variant applied to video!",
    writeAClearRejectionReasonFor: "Write a clear rejection reason for the contributor...",
    writeAMessageOrAttachA: "Write a message or attach a photo/video first.",
    writeFullEpisodeSynopsisKeyChapter: "Write full episode synopsis, key chapter timestamps, music credits, reference links, or @mention collaborator channels...",
    xKurotubeDeliveryEventIdUse: "X-KuroTube-Delivery: <event_id> (use as idempotency key)",
    xRatelimitLimitMaximumRequestsPer: "X-RateLimit-Limit: Maximum requests per minute for the API key",
    xRatelimitRemainingRemainingQuotaIn: "X-RateLimit-Remaining: Remaining quota in the active window",
    xRatelimitResetEpochSecondsWhen: "X-RateLimit-Reset: Epoch seconds when the quota resets",
    xRayCardCategory: "X-Ray card category",
    xRayCardEditedPublished: "X-Ray Card edited & published.",
    xRayCardUpdated: "X-Ray card updated.",
    xRayInfoCards: "X-Ray Info Cards",
    xRayInfoCardsCommunitySuggestions: "X-Ray Info Cards & Community Suggestions",
    xRayPublishStatus: "X-Ray publish status",
    xRaySuggestionEditedPublished: "X-Ray suggestion edited & published.",
    xRaySuggestions: "X-Ray Suggestions",
    yesItIsMadeForKids: "Yes, it is made for kids",
    youCanChoose1ImageFor: "You can choose 1 image for the selected language, or select multiple files named ",
    youDoNotHaveAnySeries: "You do not have any series yet. Create your first series above!",
    youDoNotHavePermissionTo: "You do not have permission to delete this video.",
    youDoNotHavePermissionTo_2: "You do not have permission to edit this video.",
    yourAccountIsSuspendedBanned: "Your Account is Suspended (Banned)",
    zone: "Zone:",
  },
  moderation: {
    accountsToManageDemoSeederModeration: " accounts to manage demo seeder, moderation, user feedback, and security.",
    demoBadgeOnCards: "\"DEMO\" Badge on Cards",
    demoBadgeShown: "\"DEMO\" badge shown.",
    demoFiles: "/demo/ Files",
    accessDeniedAdminOnly: "Access Denied • Admin Only",
    accountAppeal: "Account Appeal",
    accountBanLifted: "Account ban lifted.",
    actionReasonNoteForWarningBan: "Action reason note (for warning / ban)...",
    active: "Active",
    actor: "Actor:",
    addHomeBanner: "Add Home Banner",
    addShopItemVirtualCoins: "Add Shop Item (Virtual Coins)",
    adminConsole: "Admin Console",
    adminPermissionRequired: "Admin Permission Required",
    allDemoDocuments: "All demo documents",
    andThe: "and the",
    appealApprovedAccountContentRestored: "Appeal approved & account/content restored.",
    appealRejected: "Appeal rejected.",
    approve: "Approve",
    approvedByAdmin: "Approved by admin",
    auto: "Auto",
    avatarFrame: "Avatar Frame",
    badgeEGNew: "Badge (e.g. NEW)",
    badgeLabel: "Badge Label",
    banAccount: "Ban Account",
    banned: "BANNED",
    bannerDeleted: "Banner deleted.",
    banners: "Banners",
    bannersList: "Banners List",
    browser: "Browser:",
    coinPrice: "Coin Price",
    coinReward: "Coin Reward",
    coinShopItemAdded: "Coin Shop item added!",
    coins: "Coins",
    consumableItem: "Consumable Item",
    cosmeticItemName: "Cosmetic item name...",
    create5FeaturedCreatorChannelsKagero: "Create 5 featured creator channels (Kagero Renderworks, Hibiki Soundcraft, Pelagic & Polar, Vektor Optik Lab, Sinema Senja Archive), 14 original videos (360p–4K, 24–240 FPS), 12 Shorts, optional dubbing, VTT subtitles, chapters & danmaku.",
    createSeasonalEvent: "Create Seasonal Event",
    daily: "Daily",
    dailyCheckIn: "Daily Check-in",
    danmakuStyle: "Danmaku Style",
    deleteText: "Delete",
    deleteAll: "Delete All",
    deleteAllDemo: "Delete all demo",
    deleteAllDemoData: "Delete All Demo Data?",
    deleteDemo: "DELETE DEMO",
    demoChannels: "Demo Channels",
    demoDataGenerationCancelled: "Demo data generation cancelled.",
    demoDataStatus: "Demo Data Status",
    demoSeederQuickUploadModerationFeedback: "Demo seeder, quick upload, moderation, feedback & security.",
    demoVideos: "demo videos",
    description: "Description",
    device: "Device:",
    durationDays: "Duration (days)",
    eventAccentColor: "Event accent color",
    eventDeleted: "Event deleted.",
    event: "Event:",
    evidence: "Evidence:",
    exampleKurotubeEpisode1Teaser: "Example: KuroTube Episode 1 Teaser",
    excluded: "excluded.",
    expReward: "EXP Reward",
    failedToAddShopItem: "Failed to add shop item.",
    failedToApproveAppeal: "Failed to approve appeal.",
    failedToApproveVideo: "Failed to approve video.",
    failedToBanTargetAccount: "Failed to ban target account.",
    failedToDeleteBanner: "Failed to delete banner.",
    failedToDeleteDemoData: "Failed to delete demo data.",
    failedToDeleteEvent: "Failed to delete event.",
    failedToDeleteMission: "Failed to delete mission.",
    failedToDeleteReportTarget: "Failed to delete report target.",
    failedToDeleteShopItem: "Failed to delete shop item.",
    failedToDeleteVideo: "Failed to delete video.",
    failedToDismissReport: "Failed to dismiss report.",
    failedToHideVideo: "Failed to hide video.",
    failedToPopulateDemoData: "Failed to populate demo data.",
    failedToRejectAppeal: "Failed to reject appeal.",
    failedToSaveBanner: "Failed to save banner.",
    failedToSaveEvent: "Failed to save event.",
    failedToSaveMission: "Failed to save mission.",
    failedToSendWarning: "Failed to send warning.",
    failedToUpdateBadgeSetting: "Failed to update badge setting.",
    failedToUpdateBannerStatus: "Failed to update banner status.",
    failedToUpdateEventStatus: "Failed to update event status.",
    failedToUpdateFeedbackStatus: "Failed to update feedback status.",
    failedToUpdateItemStatus: "Failed to update item status.",
    failedToUpdateMissionStatus: "Failed to update mission status.",
    failedToUpdateUserBanStatus: "Failed to update user ban status.",
    failedToUploadVideo: "Failed to upload video.",
    featured: "FEATURED",
    featuredContentCuratedByKurotubeAdmins: "Featured content curated by KuroTube admins.",
    feedback: "Feedback",
    feedbackBugReportsInbox: "Feedback & Bug Reports Inbox",
    feedbackScreenshotAttachment: "Feedback screenshot attachment",
    fillDemoData: "Fill demo data",
    folderWillBeDeletedYourReal: "folder will be deleted. Your real videos remain safe.",
    followChannel: "Follow Channel",
    hide: "Hide",
    highlightTitle: "Highlight title...",
    home: "Home",
    homeBannerAdded: "Home banner added.",
    ifEmptyAFrameIsAutomatically: "If empty, a frame is automatically captured from the video.",
    imageUrlOptional: "Image URL (optional)",
    items: "Items",
    kuroOutfit: "Kuro Outfit",
    kurotubeAdminPanel: "KuroTube Admin Panel",
    limitedSeasonalEvents: "Limited Seasonal Events",
    loadingAnalyticsSummary: "Loading analytics summary...",
    manageMissions: "Manage Missions",
    markAsShort916: "Mark as Short (9:16)",
    markAsSpoilerHeavy: "Mark as Spoiler-Heavy",
    markDemoVideosOnTheFeed: "Mark demo videos on the feed.",
    markResolved: "Mark Resolved",
    markReviewed: "Mark Reviewed",
    mediaSize: "Media Size",
    minLevel: "Min Level",
    missionDeleted: "Mission deleted.",
    missionTitleEGWatch5: "Mission title (e.g. Watch 5 Anime Videos)...",
    moderation: "Moderation",
    newMissionAdded: "New mission added!",
    noAppealsSubmittedYet: "No appeals submitted yet.",
    noBannersSavedYet: "No banners saved yet.",
    noMatchingAuditLogEntriesYet: "No matching audit log entries yet.",
    noNonDemoAccountsRegisteredYet: "No non-demo accounts registered yet.",
    noReportsMatchThisFilter: "No reports match this filter.",
    noSeasonalEventLinkGeneral: "No seasonal event link (General)",
    noUserFeedbackMatchesTheFilter: "No user feedback matches the filter.",
    noVideosInDatabaseYet: "No videos in database yet.",
    oneTime: "One-Time",
    openOnly: "Open Only",
    openReports: "Open Reports",
    or: "or",
    originalVideoSourcesOfflineFallback: "Original Video Sources & Offline Fallback",
    password: "Password:",
    pending: "pending",
    phase: "Phase:",
    play: "Play",
    postComment: "Post Comment",
    previewToken: "Preview Token",
    profileTheme: "Profile Theme",
    publishVideo: "Publish Video",
    quickInitial1VideoTitleUpload: "Quick initial 1 video + title upload before Studio Stage 7.",
    quickUploadAdmin: "Quick Upload (Admin)",
    readOnlyChronologicalTrailForSign: "Read-only chronological trail for sign-ins, 2FA, session revocations, and rate limits.",
    realAnalyticsNonDemo: "Real Analytics (Non-Demo)",
    realChannels: "Real Channels",
    realVideos: "Real Videos",
    reject: "Reject",
    rejectedByAdmin: "Rejected by admin",
    reloadAnalytics: "Reload Analytics",
    reportDismissed: "Report dismissed.",
    reportsQueue: "Reports Queue",
    reviewAppeals: "Review Appeals",
    reviewerNote: "Reviewer note...",
    role: "Role:",
    routeZonesAnime: "Route (/zones/anime)",
    route: "Route:",
    royaltyFreeVideoCatalog: "Royalty-Free Video Catalog",
    safeToReRunWithoutDuplicates: "Safe to re-run without duplicates. Delete demo data after real videos are uploaded in Studio (Stage 7).",
    saveBanner: "Save Banner",
    saveMission: "Save Mission",
    searchActionUidUsernameOrSummary: "Search action, UID, username, or summary...",
    seasonal: "Seasonal",
    seasonalEventNameEGWinter: "Seasonal Event Name (e.g. Winter Reef Gala)...",
    seasonalEventSaved: "Seasonal event saved!",
    security: "Security",
    securityAuditLogImmutable: "Security Audit Log (Immutable)",
    selectAVideoAndEnterA: "Select a video and enter a title first.",
    sender: "Sender:",
    shareVideo: "Share Video",
    shopItemDeleted: "Shop item deleted.",
    shortEventDescription: "Short event description...",
    shortSubtitle: "Short subtitle...",
    shortVideoSummary: "Short video summary...",
    showingUserFeedbackSubmittedFromSettings: "Showing user feedback submitted from Settings (S12-04) and Help Center.",
    stickerPack: "Sticker Pack",
    subCategory: "Sub-Category",
    switchAccount: "Switch Account",
    tagsCommaSeparated: "Tags (comma separated)",
    target: "Target",
    targetAccountBanned: "Target account banned.",
    targetDeletedTakenDown: "Target deleted/taken down.",
    testAccount: "Test account:",
    thisPageIsOnlyAvailableFor: "This page is only available for ",
    thumbnailOptional: "Thumbnail (Optional)",
    toContinue: "to continue:",
    toUpdateToTheLatestSeekable: "to update to the latest seekable format.",
    total: "total",
    type: "Type",
    typeDeleteDemoToConfirm: "Type DELETE DEMO to confirm.",
    unban: "Unban",
    until: "until",
    uploadVideo: "Upload Video",
    userModeration: "User Moderation",
    usesOfficialRoyaltyFreeHttpsStreaming: "Uses official royalty-free HTTPS streaming sources (Wikimedia Commons, Internet Archive, Blender Foundation, Video.js) with automatic fallback to local clips when offline.",
    videoApproved: "Video approved.",
    videoDeleted: "Video deleted.",
    videoFileMp4Webm: "Video File (MP4/WebM) *",
    videoHidden: "Video hidden.",
    videoMoodOptional: "Video Mood (Optional)",
    videoTitle: "Video Title *",
    videosShorts: "Videos & Shorts",
    videosList: "Videos List",
    views: "Views",
    virtualCoinShop: "Virtual Coin Shop",
    warn: "Warn",
    warningSentToUser: "Warning sent to user.",
    warnings: "Warnings:",
    watchMinutes: "Watch Minutes",
    watchVideos: "Watch Videos",
    weekly: "Weekly",
    zone: "Zone",
  },
  accessibility: {
    poseExpressionVariants: "(Pose/Expression Variants)",
    aBExperimentsRequire2To: "A/B experiments require 2 to 3 variants.",
    buttonsButtonRippleEffect: "Buttons (Button & Ripple Effect):",
    closeDrawer: "Close drawer",
    closeDrawer_2: "Close Drawer",
    closeReactionDuet: "Close Reaction Duet",
    closeVoting: "Close Voting",
    dangerButtonClicked: "Danger button clicked!",
    ghostButtonClicked: "Ghost button clicked!",
    iconbuttonClicked: "IconButton clicked",
    localAccountVerificationEmailUseThe: "Local account verification email. Use the token or button below to continue.",
    maximum2TitleVariants: "Maximum 2 title variants.",
    maximum3ThumbnailVariants: "Maximum 3 thumbnail variants.",
    openAdminPanel: "Open Admin Panel",
    openAnyVideoAndTapThe: "Open any video and tap the Study button below the player to capture words from subtitles.",
    openAnyVideoPlayerToCreate: "Open any video player to create Markdown timestamp notes or color bookmarks on the seek bar.",
    openSlideDrawerDemo: "Open Slide Drawer Demo",
    openVoting: "Open Voting",
    outlineButtonClicked: "Outline button clicked!",
    primaryButtonClicked: "Primary button clicked!",
    secondaryButtonClicked: "Secondary button clicked!",
    toggle: "Toggle",
    toggleAllIcons: "Toggle All Icons",
    uploadedSintel1080pBlenderOpenMovie: "Uploaded: Sintel 1080p Blender Open Movie Review!",
  },
  routes: {
    applicationError: "Application Error",
    failedToLoadAdminPanel: "Failed to Load Admin Panel",
    failedToLoadChannel: "Failed to Load Channel",
    failedToLoadCircleDetails: "Failed to Load Circle Details",
    failedToLoadClipDetails: "Failed to Load Clip Details",
    failedToLoadClips: "Failed to Load Clips",
    failedToLoadCommunityCircles: "Failed to Load Community Circles",
    failedToLoadCommunityGuidelines: "Failed to Load Community Guidelines",
    failedToLoadContributionsHub: "Failed to Load Contributions Hub",
    failedToLoadConversation: "Failed to Load Conversation",
    failedToLoadDataInspector: "Failed to Load Data Inspector",
    failedToLoadDevMailbox: "Failed to Load Dev Mailbox",
    failedToLoadDigitalWellbeing: "Failed to Load Digital Wellbeing",
    failedToLoadDownloads: "Failed to Load Downloads",
    failedToLoadEmbedPlayer: "Failed to Load Embed Player",
    failedToLoadFollowing: "Failed to Load Following",
    failedToLoadHelpCenter: "Failed to Load Help Center",
    failedToLoadHelpTopic: "Failed to Load Help Topic",
    failedToLoadHistory: "Failed to Load History",
    failedToLoadHome: "Failed to Load Home",
    failedToLoadKuroReward: "Failed to Load Kuro Reward",
    failedToLoadKuroShop: "Failed to Load Kuro Shop",
    failedToLoadKurotubeStudio: "Failed to Load KuroTube Studio",
    failedToLoadKurowrapped: "Failed to Load KuroWrapped",
    failedToLoadLikedVideos: "Failed to Load Liked Videos",
    failedToLoadMessages: "Failed to Load Messages",
    failedToLoadMyNotes: "Failed to Load My Notes",
    failedToLoadNotifications: "Failed to Load Notifications",
    failedToLoadOnThisDay: "Failed to Load On This Day Memories",
    failedToLoadPasswordRecovery: "Failed to Load Password Recovery",
    failedToLoadPasswordReset: "Failed to Load Password Reset",
    failedToLoadPlaylists: "Failed to Load Playlists",
    failedToLoadPrivacyPolicy: "Failed to Load Privacy Policy",
    failedToLoadPrivateVault: "Failed to Load Private Vault",
    failedToLoadProfile: "Failed to Load Profile",
    failedToLoadRegistrationPage: "Failed to Load Registration Page",
    failedToLoadReleaseSchedule: "Failed to Load Release Schedule",
    failedToLoadSearchResults: "Failed to Load Search Results",
    failedToLoadSeriesDetails: "Failed to Load Series Details",
    failedToLoadSeriesHub: "Failed to Load Series Hub",
    failedToLoadSettings: "Failed to Load Settings",
    failedToLoadShorts: "Failed to Load Shorts",
    failedToLoadSignInPage: "Failed to Load Sign In Page",
    failedToLoadSplitView: "Failed to Load Split View",
    failedToLoadStudyMode: "Failed to Load Study Mode",
    failedToLoadStyleGuide: "Failed to Load Style Guide",
    failedToLoadTermsOfService: "Failed to Load Terms of Service",
    failedToLoadTopic: "Failed to Load Topic",
    failedToLoadVideoPlayer: "Failed to Load Video Player",
    failedToLoadVirtualCoinAccount: "Failed to Load Virtual Coin Account",
    failedToLoadWatchLater: "Failed to Load Watch Later",
    failedToLoadZones: "Failed to Load Zones",
    pageNotFound: "Page Not Found",
  },
  gamification: {
    msg_1StreakShield: " (+1 Streak Shield)",
    streakFreezeActive: " (Streak Freeze active!)",
    buy: "+ Buy",
    buyMore: "+ Buy More",
    msg_1StreakFreezeCrystal: "+1 Streak Freeze Crystal",
    avatarFrame: "+Avatar Frame",
    msg_1DayMissed1StreakFreeze: "1 day missed — 1 Streak Freeze will auto-protect your streak today.",
    accountIsInactiveOrRestricted: "Account is inactive or restricted.",
    activeBoostsNone: "Active boosts: None",
    activity: "Activity",
    allLevels: "All Levels",
    alreadyCheckedInToday: "Already checked in today.",
    angry: "Angry",
    autoArmed: "Auto-Armed",
    avatarPreview: "Avatar Preview",
    awesome: "Awesome!",
    badgeUnlocked: "BADGE UNLOCKED!",
    best: "Best",
    bonusTidalCyanFrame: "Bonus: Tidal Cyan Frame",
    buy_2: "Buy",
    buyNow: "Buy Now",
    cancelChangeMethod: "Cancel & Change Method",
    categorySpotlight: "Category Spotlight",
    checkStatusSimulatePaymentSuccess: "Check Status / Simulate Payment Success",
    checkInFailed: "Check-in failed",
    checkedInToday: "Checked In Today",
    claim: "Claim",
    claimed: "Claimed",
    claiming: "Claiming...",
    closeBadgeDetails: "Close badge details",
    closeCelebration: "Close celebration",
    closeDialog: "Close dialog",
    closePreview: "Close preview",
    coinsDayCap: "Coins/Day Cap",
    common: "Common",
    completeTargetToUnlock: "Complete Target to Unlock",
    copied: "Copied!",
    current: "Current",
    d7Grand: "D7 • Grand",
    dailyCheckIn: "Daily Check-In",
    dailyCoinCap: "Daily Coin Cap",
    date: "Date",
    detail: "Detail",
    downloadQr: "Download QR",
    epic: "Epic",
    equip: "Equip",
    equipNow: "Equip Now",
    equipped: "Equipped",
    equippedCosmeticUpdated: "Equipped cosmetic updated!",
    excited: "Excited",
    failedToClaimMission: "Failed to claim mission",
    failedToEquipItem: "Failed to equip item",
    failedToUpdateProfileShowcase: "Failed to update profile showcase",
    failedToUseItem: "Failed to use item",
    filterMonth: "Filter month",
    fireShot: "Fire Shot",
    frame: "Frame",
    framePreview: "Frame Preview",
    happy: "Happy",
    instantQrisAllEWallets: "Instant QRIS (All E-Wallets)",
    insufficientVirtualCoinsBalance: "Insufficient Virtual Coins balance.",
    itemIsNotAvailableInThe: "Item is not available in the shop.",
    itemNotOwnedInInventory: "Item not owned in inventory.",
    jealous: "Jealous",
    kuroInteractive: "Kuro (Interactive)",
    kuroCostume: "Kuro Costume",
    kuroMascot: "Kuro Mascot",
    kuroRewardNavigation: "Kuro Reward Navigation",
    kuroShop: "Kuro Shop",
    kuroShopCategories: "Kuro Shop Categories",
    kuroShopCategoryCarousel: "Kuro Shop Category Carousel",
    kyuuuTapKuroToChat: "Kyuuu~! Tap Kuro to chat!",
    ledger: "Ledger",
    ledgerEntryDetails: "Ledger Entry Details",
    legendary: "Legendary",
    levelUp: "LEVEL UP!",
    levels06Roadmap: "Levels 0–6 Roadmap",
    limited: "Limited",
    limitedEvent: "LIMITED EVENT",
    list: "List",
    locked: "Locked",
    love: "Love",
    maxLevel: "Max Level",
    minimize: "Minimize",
    missed2DaysCheckInRestarts: "Missed 2+ days — check-in restarts from Day 1.",
    missionNotFound: "Mission not found.",
    missionProgressHasNotReachedThe: "Mission progress has not reached the target yet.",
    missionRewardHasAlreadyBeenClaimed: "Mission reward has already been claimed for this period.",
    mood: "Mood",
    needCoins: "Need Coins",
    newPerksUnlocked: "New Perks Unlocked:",
    nextItem: "Next item",
    noActiveMissions: "No Active Missions",
    noBadgesInThisCategory: "No Badges in This Category",
    noMatchingOutfitsOrItemsFound: "No matching outfits or items found.",
    noPublicCatalogVideosFoundYet: "No public catalog videos found yet.",
    noUnlockedBadgesYet: "No Unlocked Badges Yet",
    notOwned0x: "Not owned (0x)",
    on: "On",
    onlyAdminsCanDeleteCatalogItems: "Only Admins can delete catalog items.",
    onlyAdminsCanManageSeasonalEvents: "Only Admins can manage seasonal events.",
    onlyAdminsCanModifyMissions: "Only Admins can modify missions.",
    onlyAdminsCanModifyShopItems: "Only Admins can modify shop items.",
    openKuroBuddy: "Open Kuro Buddy",
    outOfStockPurchaseOneFirst: "Out of stock. Purchase one first in the Kuro Shop.",
    owned: "Owned",
    pet: "Pet",
    pinned: "Pinned",
    pressFireShotToPreviewLive: "Press \"Fire Shot\" to preview live flying danmaku",
    previewOnProfileCardBackdrop: "Preview on profile card backdrop",
    previousItem: "Previous item",
    progress: "Progress",
    purchaseFailed: "Purchase failed",
    rare: "Rare",
    readyToday: "Ready Today",
    recommend: "Recommend",
    removeFromShowcase: "Remove from Showcase",
    rest: "Rest",
    rewardsOutfits: "Rewards & Outfits",
    sad: "Sad",
    scared: "Scared",
    searchLedger: "Search ledger...",
    searchOutfitsFramesDanmakuStickers: "Search outfits, frames, danmaku, stickers...",
    selectKuroMood: "Select Kuro Mood:",
    serverVerified: "Server Verified",
    shopItemNotFound: "Shop item not found.",
    showAll: "Show All",
    showAllBadges: "Show All Badges",
    signInIsRequired: "Sign in is required.",
    signInToEarnLevel06: "Sign in to earn Level 0–6 EXP, Daily Check-In streaks, missions, and 34 illustrated badges.",
    signInToEquipItems: "Sign in to equip items.",
    signInToPreviewAndUnlock: "Sign in to preview and unlock Kuro outfits, avatar frames, profile themes, and utility items with Virtual Coins.",
    signInToTrackYourVirtual: "Sign in to track your Virtual Coin & EXP balance.",
    signInWithAnActiveAccount: "Sign in with an active account to claim missions.",
    signInWithAnActiveAccount_2: "Sign in with an active account to perform daily check-in.",
    signInWithAnActiveAccount_3: "Sign in with an active account to shop.",
    signInWithAnActiveAccount_4: "Sign in with an active account to use utility items.",
    sort: "Sort:",
    statusUnlocked: "Status: Unlocked!",
    streakFreezeCrystalWorksAutomaticallyTo: "Streak Freeze Crystal works automatically to protect your streak if you miss 1 day.",
    streakFreezeCrystals: "Streak Freeze Crystals",
    supportedByAllEWalletsMobile: "Supported by All E-Wallets & Mobile Banking",
    table: "Table",
    tapKuroToSeeReactions: "Tap Kuro to see reactions!",
    tapKuro: "Tap Kuro!",
    tapLevel: "Tap level",
    tapTakoOrPickAnExpression: "Tap Tako or pick an expression below!",
    theme: "THEME",
    thisSeasonalEditionItemIsNo: "This seasonal edition item is no longer active.",
    tickle: "Tickle",
    timestamp: "Timestamp",
    toggleKuroBuddyPanel: "Toggle Kuro Buddy panel",
    totalPayment: "Total Payment",
    tryText: "Try",
    trySelectingAnotherMissionFilter: "Try selecting another mission filter.",
    unlockThisBadgeFirstToShowcase: "Unlock this badge first to showcase it.",
    unlocked: "Unlocked",
    upcoming: "Upcoming",
    use: "Use",
    utilityItemNotFound: "Utility item not found.",
    validFor: "Valid for:",
    verifiedLedgerEntries: "verified ledger entries",
    verifyingBankIndonesiaQris: "Verifying Bank Indonesia QRIS...",
    viewEventMissions: "View Event Missions",
    virtualCoins: "Virtual Coins",
    watchVideosPostCommentsOrCheck: "Watch videos, post comments, or check in daily to unlock your first badges.",
    yaaawnKuroIsTakingA5: "Yaaawn... Kuro is taking a 5-minute nap... Zzz",
    youAlreadyOwnThisCosmeticItem: "You already own this cosmetic item.",
  },
  auth: {
    msg: ".",
    msg_127001Local: "127.0.0.1 (Local)",
    accountCreatedPleasePersonalizeYourProfile: "Account created! Please personalize your profile.",
    accountEmailAddress: "Account Email Address",
    accountNotFoundToComplete2fa: "Account not found to complete 2FA verification.",
    addAnotherAccount: "Add Another Account",
    alreadyHaveAnAccount: "Already have an account?",
    anErrorOccurredWhileProcessingThe: "An error occurred while processing the request.",
    and: "and",
    animeFanContentCreatorOnKurotube: "Anime fan & content creator on KuroTube!",
    appTheme: "App Theme",
    appearanceLanguage: "Appearance & Language",
    available: "Available",
    backToSignIn: "Back to Sign In",
    becauseKurotubeRunsOnALocal: "Because KuroTube runs on a local Stage 2 backend, a simulated email has been sent to ",
    checkingAvailability: "Checking availability...",
    chooseAGoogleAccount: "Choose a Google account",
    chooseAnActiveKurotubeAccount: "Choose an active KuroTube account",
    chooseYourProfileAvatar: "Choose Your Profile Avatar",
    chooseYourVisualThemeAndApp: "Choose your visual theme and app language",
    closeAccountSwitcher: "Close account switcher",
    closeSignIn: "Close sign in",
    confirmNewPassword: "Confirm New Password",
    connecting: "Connecting...",
    continue: "Continue",
    continueThisAction: "continue this action",
    continueToKurotubeWithOneTap: "Continue to KuroTube with one tap:",
    continueWatchingAsGuest: "Continue Watching as Guest",
    continueWithThisEmail: "Continue with this email",
    createAStrongNewPasswordFor: "Create a strong new password for your KuroTube account",
    createKurotubeAccount: "Create KuroTube Account",
    createNewAccount: "Create New Account",
    creatingAccount: "Creating account...",
    currentPasswordIsIncorrect: "Current password is incorrect",
    darkTheme: "Dark Theme",
    dateOfBirthMin13Years: "Date of Birth (Min. 13 years old)",
    demoAccountsAreForInteractionSimulation: "Demo accounts are for interaction simulation only and cannot be used to sign in.",
    demoAccountsCannotBeUsedTo: "Demo accounts cannot be used to sign in.",
    devMailboxDevMailbox: "Dev Mailbox (/dev/mailbox)",
    displayName: "Display Name",
    emailAddress: "Email Address",
    emailOrUsername: "Email or username",
    emailOrUsernameNotFound: "Email or username not found",
    enterOneOfYourUnusedSingle: "Enter one of your unused single-use recovery codes (e.g. ABCD-1234).",
    enterThe6DigitCodeFrom: "Enter the 6-digit code from your authenticator app.",
    enterYourEmailOrUsername: "Enter your email or username...",
    enterYourPassword: "Enter your password...",
    enterYourRegisteredEmailToReceive: "Enter your registered email to receive a recovery link",
    exampleSakuraHaruka: "Example: Sakura Haruka",
    failedToResetPassword: "Failed to reset password",
    failedToSwitchAccount: "Failed to switch account",
    failedToSwitchProfile: "Failed to switch profile",
    fair: "Fair",
    finishEnterHome: "Finish & Enter Home",
    forgotPassword: "Forgot password?",
    forgotPassword_2: "Forgot Password?",
    googleSignInFailedPleaseTry: "Google sign-in failed. Please try again.",
    hidePassword: "Hide password",
    iAgreeToKurotube: "I agree to KuroTube",
    invalidAuthenticatorCode: "Invalid authenticator code.",
    invalidEmailAddressFormat: "Invalid email address format",
    invalidOrAlreadyUsedRecoveryCode: "Invalid or already used recovery code.",
    joinTheLargestCommunityOfAnime: "Join the largest community of anime creators and viewers",
    kidsProfile: "Kids Profile",
    kurotubeUsersMustBeAtLeast: "KuroTube users must be at least 13 years old.",
    kurotubeWillTailorVideoRecommendationsOn: "KuroTube will tailor video recommendations on your home feed",
    lightTheme: "Light Theme",
    minimum8Characters: "Minimum 8 characters...",
    mustBeSignedIn: "Must be signed in",
    mustBeSignedInToChange: "Must be signed in to change password",
    mustBeSignedInToUpdate: "Must be signed in to update profile",
    nameEmailCom: "name@email.com",
    nameGmailCom: "name@gmail.com",
    newPassword: "New Password",
    newPasswordMustBeAtLeast: "New password must be at least 8 characters",
    newToKurotubeCommunity: "New to KuroTube Community?",
    noSavedAccountsYetSignIn: "No saved accounts yet. Sign in to add an account.",
    openDevMailbox: "Open Dev Mailbox",
    or: "OR",
    password: "Password",
    passwordConfirmationDoesNotMatch: "Password confirmation does not match",
    passwordMustBeAtLeast8: "Password must be at least 8 characters",
    passwordResetLinkSentToDev: "Password reset link sent to /dev/mailbox!",
    passwordResetTokenIsInvalidOr: "Password reset token is invalid or expired.",
    passwordStrength: "Password strength:",
    passwordUpdatedPleaseSignIn: "Password updated! Please sign in.",
    pickAFavoritePresetCharacterOr: "Pick a favorite preset character or upload your own photo",
    pleaseEnterAValidEmailAddress: "Please enter a valid email address",
    pleaseEnterYourDateOfBirth: "Please enter your date of birth (Age Policy)",
    pleaseEnterYourDisplayName: "Please enter your display name",
    pleaseEnterYourKurotubeAccountDetails: "Please enter your KuroTube account details.",
    pleaseEnterYourKurotubeEmailOr: "Please enter your KuroTube email or username",
    pleaseEnterYourPassword: "Please enter your password",
    primaryLanguage: "Primary Language",
    profileNotFound: "Profile not found",
    quickSignInAsNakamaGoogle: "Quick Sign in as Nakama Google",
    recovery: "Recovery",
    recoveryLinkSent: "Recovery Link Sent!",
    registrationFailedPleaseTryAgain: "Registration failed. Please try again.",
    rememberMe: "Remember me",
    repeatNewPassword: "Repeat new password...",
    resetPassword: "Reset Password",
    resetTokenNotFoundPleaseCheck: "Reset token not found. Please check your link again.",
    savedAccounts: "Saved Accounts",
    selectedAccountWasNotFound: "Selected account was not found",
    showPassword: "Show password",
    signIn: "Sign in",
    signInFailedPleaseVerifyYour: "Sign in failed. Please verify your credentials.",
    signInHere: "Sign in here",
    signInToKurotube: "Sign in to KuroTube",
    signInWithGoogle: "Sign in with Google",
    signInWithYourKurotubeAccount: "Sign in with your KuroTube account to interact, save watch history, and support your favorite creators!",
    signOutOfAllAccounts: "Sign Out of All Accounts",
    signUp: "Sign Up",
    signUpNow: "Sign Up Now",
    signedOutOfAllAccounts: "Signed out of all accounts",
    signingIn: "Signing in...",
    strong: "Strong",
    switchAccountProfile: "Switch Account & Profile",
    termsOfServiceV10: "Terms of Service v1.0",
    twoStepVerification: "Two-Step Verification",
    twoStepVerification2faIsRequired: "Two-step verification (2FA) is required for this account.",
    uniqueUsername: "Unique Username",
    updating: "Updating...",
    uploadCustomPhoto: "Upload Custom Photo",
    userNotFound: "User not found",
    usernameIsInvalidOrAlreadyTaken: "Username is invalid or already taken",
    verificationFailedPleaseCheckYourCode: "Verification failed. Please check your code.",
    verificationToken: "Verification Token",
    verificationTokenIsInvalidOrExpired: "Verification token is invalid or expired.",
    verifySignIn: "Verify & Sign In",
    verifyUsingYourRegisteredWebauthnPasskey: "Verify using your registered WebAuthn passkey or device biometrics.",
    verifyWithPasskey: "Verify with Passkey",
    verifyingPasskey: "Verifying Passkey...",
    veryStrongSecure: "Very Strong (Secure)",
    veryWeak: "Very Weak",
    welcomeToKurotube: "Welcome to KuroTube!",
    whatAreYourInterests: "What Are Your Interests?",
    youMustAgreeToTheKurotube: "You must agree to the KuroTube Terms of Service.",
    yourEmailHasBeenVerifiedPlease: "Your email has been verified! Please sign in.",
  },
  analytics: {
    activeDays: "active days",
    activityIndex0100: "Activity Index (0–100)",
    additionalCountriesBreakdown: "Additional Countries Breakdown",
    audienceAnalyticsCards: "Audience analytics cards",
    backToYourAudience: "Back to Your Audience",
    clipsCreated: "Clips created",
    completeBreakdown: "Complete Breakdown",
    downloadPngCard: "Download PNG Card",
    failedToRenderKurowrappedCard: "Failed to render KuroWrapped card.",
    favoriteChannels: "Favorite Channels",
    hourlyViewingDensity: "Hourly Viewing Density",
    hrs: "hrs",
    index0100: "Index 0–100",
    kurowrappedCardIsReadyToShare: "KuroWrapped card is ready to share!",
    latestCreation: "Latest Creation",
    latestRelease: "Latest Release",
    nextAudienceCard: "Next audience card",
    notesSaved: "Notes saved",
    onThisDayMemories: "On This Day Memories",
    openFullBreakdown: "Open full breakdown",
    peak: "Peak",
    previousAudienceCard: "Previous audience card",
    recentActivity: "Recent Activity",
    selectKurowrappedYear: "Select KuroWrapped year",
    selected: "Selected",
    sessionDurationDistribution: "Session Duration Distribution",
    shareCard: "Share Card",
    shares: "Shares",
    swipeTapAnyCardForFull: "Swipe & tap any card for full details",
    topVideosLiveStreams: "Top Videos & Live Streams",
    topZones: "Top Zones",
    totalFollowers: "Total Followers",
    videosDays: "Videos & Days",
    viewCategoryDetails: "View category details",
    viewWatchesClipsAchievementsFromThis: "View watches, clips & achievements from this day in past years",
    watchTime: "Watch time",
    watchTime_2: "Watch Time",
    weeklyActivityDistribution: "Weekly Activity Distribution",
    window: "Window",
    yourAudience: "Your Audience",
  },
  search: {
    allDurations: "All Durations",
    allQualities: "All Qualities",
    allTypes: "All Types",
    anytime: "Anytime",
    channels: "Channels",
    communityCircles: "Community Circles",
    contentChannels: "Content & Channels",
    duration: "Duration",
    episode: "Episode",
    exploreSearchContent: "Explore & Search Content",
    followers: "followers",
    hasSubtitlesVtt: "Has Subtitles (VTT)",
    highestRated: "Highest Rated",
    insideVideoSubtitles: "Inside Video (Subtitles)",
    long10Min: "Long (> 10 min)",
    medium110Min: "Medium (1 - 10 min)",
    members: "members",
    mostPopular: "Most Popular",
    mostRelevant: "Most Relevant",
    multiAudioDubbed: "Multi-Audio / Dubbed",
    newest: "Newest",
    noMatchingResults: "No Matching Results",
    quality: "Quality",
    resetFilters: "Reset Filters",
    season: "Season",
    seasons: "Seasons",
    seriesSeasons: "Series & Seasons",
    short1Min: "Short (< 1 min)",
    showAllContent: "Show All Content",
    sortResults: "Sort results",
    thisMonth: "This Month",
    thisWeek: "This Week",
    thisYear: "This Year",
    tryDifferentKeywordsOrAdjustDuration: "Try different keywords or adjust duration, quality, and upload date filters.",
    typeWordsOrDialogueSpokenInside: "Type words or dialogue spoken inside videos in the search bar above to jump straight to that moment.",
    uploadDate: "Upload Date",
    videoMood: "Video Mood",
    videos: "VIDEOS",
    visitChannel: "Visit Channel",
  },
  legalAndHelp: {
    activeSessions2faPrivacy: "Active sessions, 2FA & privacy",
    allTopics: "All Topics",
    backToHelpCenter: "Back to Help Center",
    clickToUploadScreenshot: "Click to upload screenshot",
    closeTopicExplorer: "Close Topic Explorer",
    configurePipCaptionsDanmaku: "Configure PiP, captions & danmaku",
    contactUs: "Contact Us",
    describeYourIssueInDetailIncluding: "Describe your issue in detail, including when it occurred or any error messages...",
    didThisOfficialGuideHelpResolve: "Did this official guide help resolve your issue?",
    documentTableOfContents: "Document table of contents",
    expandAllSteps: "Expand All Steps",
    failedToSendSupportMessage: "Failed to send support message.",
    findGuidesFor60fpsPlaybackDanmaku: "Find guides for 60FPS playback, danmaku, captions, account settings, and offline storage.",
    guideCategories: "Guide Categories",
    guideStepsCopiedToClipboard: "Guide steps copied to clipboard.",
    guideSummary: "Guide Summary",
    guidelines: "Guidelines",
    help: "Help",
    helpPolicySettings: "Help & Policy Settings",
    helpCategories: "Help Categories",
    helpCenter: "Help Center",
    helpSettings: "Help Settings",
    helpTopicExplorer: "Help Topic Explorer",
    helpTopicSearchResults: "Help Topic Search Results",
    howCanWeHelp: "How can we help?",
    issueCategory: "Issue Category:",
    issueDescription: "Issue Description:",
    kurotubeHelpCenter: "KuroTube Help Center",
    kurotubeHelpTopicExplorer: "KuroTube Help Topic Explorer",
    loadingMoreTopics: "Loading more topics...",
    manageCacheResolution: "Manage cache & resolution",
    maximumScreenshotSizeIs5mb: "Maximum screenshot size is 5MB",
    noMatchingTopicsFound: "No Matching Topics Found",
    notHelpful: "Not Helpful",
    of: "of",
    officialGuide: "Official Guide",
    officialNotesKuroteamTips: "Official Notes & KuroTeam Tips",
    officialPolicyLegalDocuments: "Official Policy & Legal Documents",
    offlineDownloads: "Offline Downloads",
    openHelpTopicExplorer: "Open Help Topic Explorer",
    openTopicExplorer: "Open Topic Explorer",
    playerAudio: "Player & Audio",
    pleaseDescribeYourIssueMin8: "Please describe your issue (min 8 characters)",
    pngJpgUpTo5mb: "PNG, JPG up to 5MB",
    popular: "Popular",
    popularSearches: "Popular searches:",
    prerequisitesRequirements: "Prerequisites & Requirements",
    print: "Print",
    privacy: "Privacy",
    questionsAboutThisPolicyContactKurotube: "Questions about this policy? Contact KuroTube Support.",
    quickJump: "Quick Jump",
    quickSelfService: "Quick Self-Service",
    readGuide: "Read Guide",
    removeScreenshot: "Remove screenshot",
    reportAnIssue: "Report an Issue",
    screenshotAttachmentOptional: "Screenshot Attachment (Optional):",
    screenshotPreview: "Screenshot Preview",
    searchHelpTopics: "Search help topics",
    searchTopicsDanmakuSubtitlesPip: "Search topics (danmaku, subtitles, PiP)...",
    selectACategoryOrSearchStep: "Select a category or search step-by-step guides",
    sendHelpMessage: "Send Help Message",
    sendTicketScreenshots: "Send ticket & screenshots",
    sendingReport: "Sending Report...",
    show8PopularTopics: "Show 8 Popular Topics",
    showing: "Showing",
    stepByStepProcedure: "Step-by-Step Procedure",
    stillNeedHelpSendAnIssue: "Still need help? Send an issue report to the official KuroTube support team.",
    supportMessageSavedTheKurotubeSupport: "Support message saved! The KuroTube support & Admin team can review it.",
    terms: "Terms",
    thankYouForYourFeedback: "Thank you for your feedback!",
    thankYouForYourFeedbackOur: "Thank you for your feedback! Our team continues improving our guides.",
    theHelpTopicYouAreLooking: "The help topic you are looking for may have been updated or moved.",
    topicNotFound: "Topic Not Found",
    topics: "topics",
    topics_2: "Topics",
    unableToCopyGuideRightNow: "Unable to copy guide right now.",
    viewGuide: "View Guide",
    yesHelpful: "Yes, Helpful",
  },
  misc: {
    more: "...more",
    clickToTestActiveStateMicro: "(Click to test active state & micro-animation)",
    noManualMeaningAdded: "(No manual meaning added)",
    you: "(You)",
    importFontsCssActive: "@import fonts.css active",
    msg_1ColorPaletteDesignTokens: "1. Color Palette & Design Tokens",
    msg_2TypographyKurofontShowcase: "2. Typography & KuroFont Showcase",
    msg_3TakoMascotChibiBlueOctopus: "3. Tako Mascot (Chibi Blue Octopus)",
    msg_4CustomSvgIconSet26: "4. Custom SVG Icon Set (26 Uniform Icons)",
    msg_5ReusableBaseUiComponents: "5. Reusable Base UI Components",
    msg_6DigitCodeDoesNotMatch: "6-digit code does not match. Ensure device clock is accurate and try again.",
    accountIsRestrictedFromCreatingTime: "Account is restricted from creating time capsules.",
    addedToPlaylist: "Added to playlist!",
    additionalDetailsOptional: "Additional Details (Optional)",
    allAnimeModernColorTokensKurofont: "All anime-modern color tokens, KuroFont typography, Tako mascot (6 poses), 26 uniform SVG icons with micro-animations, and reusable base components for upcoming stages.",
    animation: "Animation",
    animeVideoTitle: "Anime Video Title",
    appLockPinMustBe4: "App Lock PIN must be 4 to 8 digits.",
    approveSuggestion: "Approve suggestion",
    approved: "Approved",
    approvedSkipSegments: "Approved Skip Segments",
    audioSyncCalibration: "Audio Sync Calibration",
    audioVolumeLevel: "Audio Volume Level",
    authenticationIsRequiredForThisAction: "Authentication is required for this action.",
    autoCommunity: "Auto Community",
    autoSync: "Auto-sync",
    autoplayMustBeMutedMuted1: "Autoplay (must be muted / muted=1)",
    autoplayNextVideo: "Autoplay Next Video",
    avatarsBadgesChipsVideoCard: "Avatars, Badges, Chips & Video Card:",
    backToFullEpisode: "Back to Full Episode",
    blockedUrl: "Blocked URL",
    browserDoesNotSupportDuetRecording: "Browser Does Not Support Duet Recording",
    canvas2dContextIsUnavailable: "Canvas 2D context is unavailable",
    canvasCapturestreamIsNotSupportedIn: "canvas.captureStream is not supported in this WebView",
    cardRescheduledForTomorrow1Day: "Card rescheduled for tomorrow (1-day interval).",
    changesSavedSuccessfully: "Changes saved successfully!",
    chapterOrSkipMarkerLabelIs: "Chapter or skip marker label is required.",
    chapterTitleEGMainDiscussion: "Chapter title (e.g., Main Discussion)",
    checkbox: "Checkbox",
    chooseOpmlXmlFile: "Choose .opml / .xml File",
    clear: "Clear",
    clearMailbox: "Clear mailbox",
    clipTitleIsRequired: "Clip title is required.",
    clipsHighlightsAreDisabledByThe: "Clips & Highlights are disabled by the creator on this video.",
    commentsAreDisabledOnThisVideo: "Comments are disabled on this video.",
    communityChaptersSkipMarkers: "Community Chapters & Skip Markers",
    communityCircle: "Community Circle",
    communityContribution: "Community Contribution",
    communityHighlights: "Community Highlights",
    communityHighlightsAreTurnedOffBy: "Community Highlights are turned off by the creator for this video.",
    communityTrack: "Community Track",
    compareTwoVideosSideBySide: "Compare two videos side by side with optional Master Clock synchronization",
    configureIceStunTurn: "Configure ICE STUN TURN",
    contentCategory: "Content Category",
    contentIsLoadedDirectlyFromThe: "Content is loaded directly from the local database. Sign in as Admin to upload videos or seed demo data.",
    continueOpening: "Continue Opening",
    continuePlayback: "Continue Playback",
    continueWatchingSeries: "Continue Watching Series",
    contribute: "Contribute",
    contributeSubtitleAudioDub: "Contribute Subtitle / Audio Dub",
    contributionsAreDisabledForThisVideo: "Contributions are disabled for this video.",
    controlOriginal: "Control (Original)",
    copyHtmlTags: "Copy HTML Tags",
    copyIframe: "Copy Iframe",
    copyJson: "Copy JSON",
    copyUrlManuallyFromTheField: "Copy URL manually from the field.",
    createFirstClip: "Create First Clip",
    createYourFavoriteMomentClipFirst: "Create your favorite moment clip first so the community can vote and build a Highlights Reel.",
    creatorCurated: "Creator Curated",
    dataExportedToJson: "Data exported to JSON",
    databaseResetToDemoData: "Database reset to demo data",
    decisionPoint: "Decision Point",
    defaultAudio: "Default Audio",
    defaultEmbedAudioTrack: "Default embed audio track",
    defaultEmbedSubtitle: "Default embed subtitle",
    defaultMicrophone: "Default Microphone",
    describeTheContextOrTimestampOf: "Describe the context or timestamp of the issue...",
    describeThisEpisodeOrSongLyrics: "Describe this episode or song lyrics...",
    destinationDomain: "Destination Domain",
    devMailbox: "Dev Mailbox",
    disableHighlightsTab: "Disable Highlights Tab",
    documentId: "Document ID",
    documents: "Documents",
    downloadQrSvg: "Download QR SVG",
    dueDate: "Due Date",
    dueNow: "Due Now",
    duplicate: "Duplicate",
    editPlaylist: "Edit playlist",
    editVocabulary: "Edit vocabulary",
    embedDisabledRestricted: "Embed Disabled / Restricted",
    embedUrl: "Embed URL",
    enableDefaultSubtitles: "Enable Default Subtitles",
    endSec: "End (sec)",
    enterAValidPinToDisable: "Enter a valid PIN to disable App Lock.",
    exampleCyberSakuraEpisode01: "Example: Cyber Sakura Episode 01...",
    exampleEnglishFansub: "Example: English (Fansub)",
    experimentConfigurationSavedAndStarted: "Experiment configuration saved and started.",
    exploreRecommended: "Explore Recommended",
    exported: "Exported:",
    feedIsUnavailable: "Feed is unavailable.",
    feedUrl: "Feed URL",
    followYourFavoriteCreatorsSoTheir: "Follow your favorite creators so their latest uploads appear in the Following tab.",
    formInputsTextControls: "Form Inputs & Text Controls:",
    from: "From:",
    gearClicked: "Gear clicked",
    goHome: "Go Home",
    heightPx: "Height (px)",
    hoverForTooltip: "Hover for Tooltip",
    iceServerConfigurationPublicStunOptional: "ICE Server Configuration (Public STUN & Optional TURN)",
    iframeHtmlCode: "Iframe HTML Code",
    importOpml20SubscriptionsWith: "Import OPML 2.0 Subscriptions (With Preview)",
    indexeddbIsNotSupportedInThis: "IndexedDB is not supported in this environment",
    infoNotificationDisplayed: "Info notification displayed!",
    interactiveDrawer: "Interactive Drawer",
    interactiveEventsMustHaveBetween2: "Interactive events must have between 2 and 4 choices.",
    internetConnectionRestored: "Internet connection restored!",
    invalidChoice: "Invalid choice.",
    invalidClipTimeRange: "Invalid clip time range.",
    invalidDateTimeFormatUseYyyy: "Invalid date/time format. Use YYYY-MM-DDTHH:mm",
    invalidEventTimestamp: "Invalid event timestamp.",
    invalidIanaTimezone: "Invalid IANA timezone.",
    invalidMoodSelection: "Invalid mood selection.",
    invalidOpmlFileOrBlockedBy: "Invalid OPML file or blocked by security check.",
    invalidSettingsValue: "Invalid settings value.",
    invalidUrlFormat: "Invalid URL format",
    jsonCopied: "JSON copied",
    kurotubeFeaturedHighlights: "KuroTube Featured Highlights",
    kurotubeFeedRefreshed: "KuroTube feed refreshed!",
    kurotubeMyNotesBookmarks: "KuroTube My Notes & Bookmarks",
    kurotubeNeedsCameraAndMicrophonePermission: "KuroTube needs camera and microphone permission to record your reaction alongside the original video. The camera will not record automatically until you press Record.",
    kurotubeShareLink: "KuroTube share link",
    kurotubeOriginal60fpsAnimeVideoStreaming: "KuroTube: Original 60FPS Anime Video Streaming",
    learning: "Learning",
    leave: "Leave",
    leftPanel: "Left Panel",
    less: "less",
    lightMode: "Light Mode",
    likedYourCommentHyperbubbleAnalogSynth: "Liked your comment: \"Hyperbubble analog synth sounds amazing\"",
    link: "Link:",
    localDbRoleSimulationJsonExport: "Local DB, role simulation & JSON export",
    localVerificationOrPasswordResetEmails: "Local verification or password reset emails will appear here.",
    m: "m",
    mailboxCleared: "Mailbox cleared",
    markerAppliedDirectlyToVideo: "Marker applied directly to video!",
    markerApprovedMergedIntoVideo: "Marker approved & merged into video!",
    masterClockSynced: "Master Clock: Synced",
    mastered: "Mastered",
    meaning: "Meaning",
    mediarecorderIsUnavailableInThisBrowser: "MediaRecorder is unavailable in this browser",
    mentionedYouInACommentTakokuro: "Mentioned you in a comment: \"@takokuro check out this new 4K 50fps fractal!\"",
    micMuted: "Mic Muted",
    microphonePermissionDeniedEnableRecordAudio: "Microphone permission denied. Enable RECORD_AUDIO in Android/browser settings.",
    millisecondSyncCalibration: "Millisecond sync calibration",
    moveHighlightDown: "Move highlight down",
    moveHighlightUp: "Move highlight up",
    myNotesBookmarks: "My Notes & Bookmarks",
    newPlaylistName: "New playlist name...",
    nextEp: "Next Ep",
    nextSlide: "Next slide",
    noDefaultSubtitle: "No Default Subtitle",
    noMatchingVocabularyFound: "No matching vocabulary found.",
    noVideoSegmentsToStitch: "No video segments to stitch",
    noVideosInThisCategory: "No Videos in This Category",
    notAuthorizedToApplyWinner: "Not authorized to apply winner.",
    notAuthorizedToModifyThisExperiment: "Not authorized to modify this experiment.",
    notAuthorizedToRollBackExperiment: "Not authorized to roll back experiment.",
    notesExportedToJsonJson: "Notes exported to JSON (.json)",
    notesExportedToMarkdownMd: "Notes exported to Markdown (.md)",
    notesForCreatorOptional: "Notes for Creator (Optional)",
    notification: "Notification",
    now: "Now",
    oembed10EndpointResponse: "oEmbed 1.0 Endpoint Response",
    officialKurotubeChannel: "Official KuroTube channel.",
    onlyAdminAccountsAreAllowedTo: "Only Admin accounts are allowed to use this quick upload feature.",
    onlyScheduledTimeCapsulesCanBe: "Only scheduled time capsules can be edited.",
    onlyTheVideoCreatorCanManage: "Only the video creator can manage Highlights.",
    onlyTheVideoOwnerCanCreate: "Only the video owner can create A/B experiments.",
    onlyTheVideoOwnerCanManage: "Only the video owner can manage timeline reactions.",
    onlyTheVideoOwnerOrAdmin: "Only the video owner or admin can approve suggestions.",
    onlyTheVideoOwnerOrAdmin_2: "Only the video owner or admin can manage interactive events.",
    oopsSomethingWentWrong: "Oops! Something went wrong",
    opml20SubscriptionImport: "OPML 2.0 Subscription Import",
    opmlXmlContents: "OPML XML Contents",
    options: "Options",
    originalVideo: "Original video",
    pasteOpml20FileContents: "Paste OPML 2.0 file contents here (e.g. <opml version=\"2.0\"><body><outline ... /></body></opml>)",
    personalMarkdownNotesTimestampMarkersSaved: "Personal Markdown notes & timestamp markers saved locally and search-indexed",
    playAt: "Play at",
    playBoth: "Play Both",
    playlistLinkCopied: "Playlist link copied!",
    playlistSavedToYourLibrary: "Playlist saved to your library",
    pleaseSelectATrackFileFirst: "Please select a track file first.",
    pleaseSignInFirstToReport: "Please sign in first to report content.",
    previewXml: "Preview XML",
    previousSlide: "Previous slide",
    privateFeed: "Private Feed",
    privateOrScheduledVideosCannotBe: "Private or scheduled videos cannot be embedded or shared via embed.",
    proposeNewMarker: "Propose New Marker",
    publicFeedUrl: "Public Feed URL",
    publicModerationApprovedContentOnly: "Public moderation-approved content only",
    publishReactionDuet: "Publish Reaction Duet",
    pullDownToRefreshFeed: "Pull down to refresh feed",
    questionOrPromptTextIsRequired: "Question or prompt text is required.",
    reEnableHighlights: "Re-enable Highlights",
    reaction: "Reaction",
    reactionDuetNotAllowed: "Reaction Duet Not Allowed",
    reactionDuetPublishedWithOriginalVideo: "Reaction Duet published with original video attribution!",
    reactionDuetStudio: "Reaction Duet Studio",
    reactionDuetTitle: "Reaction Duet Title",
    reactions: "reactions",
    readingRomaji: "Reading / Romaji",
    readyToAdd: "Ready to add",
    readyToTalk: "Ready to talk",
    reconnect: "Reconnect",
    reedSolomonQrCode: "Reed-Solomon QR Code",
    refreshingVideosFromDatabase: "Refreshing videos from database...",
    rejectSuggestion: "Reject suggestion",
    releaseToRefreshFeed: "Release to refresh feed",
    reportContent: "Report Content",
    requestingCameraPermission: "Requesting Camera Permission...",
    resetTheEntireLocalDatabaseAnd: "Reset the entire local database and reload demo data?",
    restartHere: "Restart here",
    restoreAutomaticSelection: "Restore Automatic Selection",
    retake: "Retake",
    rightPanel: "Right Panel",
    rss20Atom10: "RSS 2.0 & Atom 1.0 Feed",
    rssAtomFeedsAreOnlyAvailable: "RSS/Atom feeds are only available for public collections",
    rtcpeerconnectionIsUnavailableInThisWebview: "RTCPeerConnection is unavailable in this WebView environment.",
    saveConfiguration: "Save Configuration",
    savePlaylist: "Save playlist",
    saveToPlaylist: "Save to Playlist",
    saveVocabularyFromTheVideoPlayer: "Save vocabulary from the video player, practice with SM-2 Flashcards, and export your Anki CSV deck.",
    searchLanguageEnglishIndonesia: "Search language (English, Indonesia, 日本語...)",
    searchMyNotes: "Search my notes",
    searchNoteTextBookmarkLabelsOr: "Search note text, bookmark labels, or video titles...",
    searchWordReadingMeaning: "Search word, reading, meaning...",
    selectADocumentToViewJson: "Select a document to view JSON details.",
    selectAVideoToPlay: "Select a video to play",
    selectAnEmailToRead: "Select an email to read",
    selectAnOpmlFileOrPaste: "Select an OPML file or paste OPML XML contents first.",
    selectMicrophone: "Select microphone",
    selectReportReason: "Select Report Reason",
    selectRole: "Select role",
    shareEmbedVideo: "Share & Embed Video",
    shareLink: "Share link",
    sharePlaylist: "Share playlist",
    shareQrEmbed: "Share, QR & Embed",
    showAnswer: "Show Answer",
    showPlayerControls: "Show player controls",
    sideBySide: "Side-by-Side",
    signInAsOwnerOrAdmin: "Sign in as owner or admin to review suggestions.",
    signInFirst: "Sign in first.",
    signInForStudyMode: "Sign In for Study Mode",
    signInToApplyTheExperiment: "Sign in to apply the experiment winner.",
    signInToChooseABranch: "Sign in to choose a branch or interactive quiz.",
    signInToConfigure2faAuthenticator: "Sign in to configure 2FA authenticator.",
    signInToConfigureVideoHighlights: "Sign in to configure Video Highlights.",
    signInToCreateAPlaylist: "Sign in to create a playlist",
    signInToCreateAndPublish: "Sign in to create and publish clips.",
    signInToEditATime: "Sign in to edit a time capsule.",
    signInToEnableAppLock: "Sign in to enable App Lock.",
    signInToFollowChannels: "Sign in to follow channels.",
    signInToLikeThisVideo: "Sign in to like this video.",
    signInToManageAB: "Sign in to manage A/B Experiments.",
    signInToPostAComment: "Sign in to post a comment.",
    signInToReactToComments: "Sign in to react to comments.",
    signInToRegisterAPasskey: "Sign in to register a Passkey.",
    signInToRollBack: "Sign in to roll back.",
    signInToSaveToWatch: "Sign in to save to Watch Later.",
    signInToScheduleATime: "Sign in to schedule a time capsule.",
    signInToSendDanmaku: "Sign in to send danmaku.",
    signInToSendTimelineReactions: "Sign in to send timeline reactions.",
    signInToSuggestChaptersOr: "Sign in to suggest chapters or skip markers.",
    signInToUpdateExperimentStatus: "Sign in to update experiment status.",
    signInToVoteForThe: "Sign in to vote for the best moment.",
    signInToVoteOnThis: "Sign in to vote on this video mood.",
    signInWithAnActiveAccount: "Sign in with an active account to publish a Reaction Duet.",
    signInWithAnActiveAccount_2: "Sign in with an active account to save Study Mode vocabulary.",
    simulatedVerificationPasswordResetEmails: "Simulated verification & password reset emails",
    slider: "Slider",
    sm2Flashcards: "SM-2 Flashcards",
    sortVocabulary: "Sort vocabulary",
    speaking: "Speaking",
    speakingReleaseToMute: "Speaking (Release to mute)",
    splitComparisonView: "Split Comparison View",
    spoilerGuardAheadOfYourWatch: "Spoiler Guard: ahead of your watch progress (Tap to reveal)",
    startSec: "Start (sec)",
    startAtSpecificTimeT: "Start at specific time (?t=)",
    startDuetRecording: "Start Duet Recording",
    startRecommendedVideosAutomatically: "Start recommended videos automatically",
    startSeconds: "Start seconds",
    started4k60fpsPremiereWorldWildlife: "Started 4K 60FPS Premiere: World Wildlife Documentary",
    stopReviewDuet: "Stop & Review Duet",
    storageFullWhileAssemblingVideoFree: "Storage full while assembling video. Free up local space and retry.",
    studyModeStudySm2: "Study Mode (Study & SM-2)",
    submitContribution: "Submit Contribution",
    submitReport: "Submit Report",
    submitTrackContribution: "Submit Track Contribution",
    subscribeChannel: "SUBSCRIBE CHANNEL",
    subtitleCapturedVocabularySpacedRepetitionFlashcards: "Subtitle-captured vocabulary & spaced repetition flashcards",
    successToast: "Success Toast",
    suggestChaptersSkipIntroOutroVote: "Suggest chapters, skip intro/outro, vote, or approve as owner",
    suggestionRejected: "Suggestion rejected.",
    switchTestAccount: "Switch Test Account",
    switchToAdminDemoAccount: "Switch to Admin / Demo Account",
    tabs: "Tabs",
    takoMascotKawaiiModernComponents: "Tako Mascot & Kawaii-Modern Components",
    tapCardToRevealMeaningReading: "Tap card to reveal meaning, reading & context sentence",
    targetLanguage: "Target Language",
    technicalDetails: "Technical details",
    theCreatorHasDisabledCommunityContributions: "The creator has disabled community contributions for this video.",
    theHighlightsTabIsDisabledFor: "The Highlights tab is disabled for this video.",
    theOriginalCreatorDisabledReactionDuet: "The original creator disabled Reaction Duet permissions for this video.",
    theOriginalVideoCreatorDisabledReaction: "The original video creator disabled Reaction Duet permissions for this video.",
    theVideoOwnerHasDisabledEmbedding: "The video owner has disabled embedding for this content.",
    theVotingPeriodForBestMoments: "The voting period for best moments on this video is closed.",
    thisDeviceBrowserDoesNotSupport: "This device/browser does not support WebRTC microphone input.",
    thisIsAFriendlyAnimeTooltip: "This is a friendly anime tooltip!",
    thisSideDrawerCanBeUsed: "This side drawer can be used for playlists, watch-later queues, or quick settings.",
    thisTotpCodeHasAlreadyBeen: "This TOTP code has already been used. Wait for the next 30-second code.",
    thisVideoIsUnavailableForEmbedding: "This video is unavailable for embedding due to moderation status.",
    tied: "Tied",
    timeCapsuleIsNoLongerIn: "Time capsule is no longer in scheduled status.",
    timeCapsuleLengthMustBe1500: "Time capsule length must be 1500 characters or less.",
    timeCapsuleTextMustBe1: "Time capsule text must be 1 to 1500 characters.",
    timeCapsuleUnlockTimeMustBe: "Time capsule unlock time must be in the future.",
    timedOutReadingVideoMetadataOr: "Timed out reading video metadata or file is corrupted.",
    timelineReactionsAreDisabledByThe: "Timeline reactions are disabled by the video owner.",
    timingSyncNotesTranslationGlossaryOr: "Timing sync notes, translation glossary, or credits...",
    to: "To:",
    tokenCode: "Token Code",
    totpAuthenticatorIsNotActiveOn: "TOTP authenticator is not active on this account.",
    totpCodeOrPasswordVerificationIs: "TOTP code or password verification is required to disable 2FA.",
    trackLabel: "Track Label",
    trendingTopics: "Trending Topics",
    trimClipBeforePublishing: "Trim Clip Before Publishing",
    tryPickingAnotherCategoryOrReset: "Try picking another category or reset the filter to All.",
    turnTurnYourdomainCom3478Optional: "turn:turn.yourdomain.com:3478 (optional)",
    unknownLimitedContainerMetadataInBrowser: "Unknown (limited container metadata in browser)",
    unlockTimeMustBeInThe: "Unlock time must be in the future.",
    unlockingNow: "Unlocking now",
    unmatched: "Unmatched",
    unrecognizedEncryptedTotpKeyFormat: "Unrecognized encrypted TOTP key format.",
    unsupportedPhotoFormatUsePngJpg: "Unsupported photo format. Use .png, .jpg, .jpeg, .heic, or .gif.",
    unsupportedReactionEmoji: "Unsupported reaction emoji.",
    uploadAudioDubFileMp3Wav: "Upload Audio Dub File (.mp3, .wav, .ogg, .m4a, .webm)",
    uploadSubtitleFileVttSrtAss: "Upload Subtitle File (.vtt, .srt, .ass)",
    useHeadphonesEarphonesWhileRecordingSo: "Use headphones/earphones while recording so the original video sound does not feed back into your microphone.",
    userAvatar: "User Avatar",
    usesPublicStunByDefaultFor: "Uses public STUN by default for P2P. For strict NAT across networks, enter your own TURN credentials (never hardcoded in the app).",
    validationGoesHere: "Validation goes here...",
    verification: "Verification",
    verifyAccount: "Verify Account",
    video: "video",
    videoCardClicked: "Video Card clicked!",
    videoDescriptionSynopsis: "Video Description & Synopsis",
    videoFileCouldNotBeDecoded: "Video file could not be decoded by the browser player.",
    videoIsUnavailableForHighlightVoting: "Video is unavailable for highlight voting.",
    videoIsUnavailableForTimeCapsules: "Video is unavailable for time capsules.",
    videoLinkQrCode: "Video link QR code",
    viewAllCategories: "View All Categories",
    viewerReactionDensityMapOnTimeline: "Viewer reaction density map on timeline",
    vocabulary: "Vocabulary",
    vocabularyUpdated: "Vocabulary updated.",
    voiceRoomAccessDenied: "Voice room access denied.",
    voteForTopMomentClipsFrom: "Vote for top moment clips from this episode to feature in the Highlights Reel.",
    votingClosed: "Voting Closed",
    votingOpen: "Voting Open",
    watchNow: "WATCH NOW",
    watchRoomVoiceChat: "Watch Room Voice Chat",
    widthPx: "Width (px)",
    word: "Word",
    youDoNotHavePermissionTo: "You do not have permission to edit this time capsule.",
    yourAccountIsRestrictedFromVoting: "Your account is restricted from voting.",
    yourReportHasBeenSentTo: "Your report has been sent to the KuroTube moderation team.",
    yourStoryPathMap: "Your Story Path Map",
    daySun: "Sun",
    dayMon: "Mon",
    dayTue: "Tue",
    dayWed: "Wed",
    dayThu: "Thu",
    dayFri: "Fri",
    daySat: "Sat",
    sleepModeActiveAutoplayPaused: "Sleep mode active — autoplay paused.",
    loopRecordingEmptyCors: "Loop recording is empty. Make sure the video is playing and supports CORS.",
    noEffect: "No Effect",
    kuroHud: "Kuro HUD",
    sakuraFrame: "Sakura Frame",
    studioVignette: "Studio Vignette",
    calculating: "Calculating...",
    fileWord: "file",
    msg_28Days: "28 Days",
    welcomeYourCommunity: "Welcome Your Community",
    inviteFollowersToStartADiscussion: "Invite followers to start a discussion by posting a ready-to-use studio welcome message.",
    useTemplate: "Use Template",
    pinFeaturedPost: "Pin Featured Post",
    highlightReleaseSchedulesOrYourLatest: "Highlight release schedules or your latest poll at the very top of the community feed.",
    managePin: "Manage Pin",
    growYourCommunity: "Grow Your Community",
    inviteMoreFansToJoinBy: "Invite more fans to join by sharing your channel community hub link.",
    publicCreatorOnly: "Public • Creator Only",
    creatorOnlyPostsModeActive: "Creator-only posts mode active",
    creatorOnly: "Creator Only",
    myPosts: "My posts",
    saveModerationSettings: "Save Moderation Settings",
    promoteToModerator: "Promote to Moderator",
    memberMutedFor15Minutes: "Member muted for 15 minutes.",
    mute15Minutes: "Mute 15 minutes",
    notFound: "Not Found",
    noNotifications: "No notifications",
    tapToExpand: "Tap to expand",
    mentionMessageCollapsedTapToShow: "Mention (@) message collapsed — Tap to show",
    kidsProfile: "+ Kids Profile",
    darkDefault: "Dark (Default)",
    light: "Light",
    amoledPureBlack: "AMOLED Pure Black",
    highContrastWcagAaa: "High Contrast (WCAG AAA)",
    fullAnimations: "Full Animations",
    reducedMotion: "Reduced Motion",
    offNoTransitions: "Off (No Transitions)",
    msg_56pxLarge: "56px (Large)",
    comfortableDefault: "Comfortable (Default)",
    shortcutGuide: "Shortcut \"?\" Guide",
    smooth60fps: "Smooth 60fps",
    batterySaver: "Battery Saver",
    maxQuality: "Max Quality",
    quietHoursOff: "Quiet Hours: OFF",
    viewer: "Viewer",
    incognitoOff: "Incognito off",
    msg_2faTotpPasskeysAppLockPin: "2FA/TOTP, Passkeys, App Lock PIN & Sessions",
    preferNotToSay: "Prefer not to say",
    apply: "Apply",
    thatNicknameIsReservedOrDisallowed: "That nickname is reserved or disallowed.",
    saveAvatar: "Save Avatar",
    month: "Month",
    standby: "Standby",
    deviceSettings: "Device Settings",
    disabledAll: "Disabled All",
    highBetterQualityClearerImages: "High (Better quality, clearer images)",
    autoRecommended: "Auto (recommended)",
    adjustsToGiveYouTheBest: "Adjusts to give you the best experience for your conditions",
    higherPictureQuality: "Higher picture quality",
    usesMoreData: "Uses more data",
    dataSaver: "Data saver",
    lowerPictureQuality: "Lower picture quality",
    higherAudioQuality: "Higher audio quality",
    availableForSomeVideosWithKurotube: "Available for some videos with KuroTube Premium. Uses more data.",
    usesLessData: "Uses less data",
    enableAutoPlay: "Enable Auto-Play",
    autoPlayOnWiFiData: "Auto-Play on Wi-Fi/Data-Free/Mobile",
    default: "Default",
    browserPictureInPictureApiIs: "Browser Picture-in-Picture API is unavailable on this browser; fallback mini-player stays active.",
    standardMode: "Standard Mode",
    autoBalanceVolumeBetweenDifferentVideos: "Auto-balance volume between different videos",
    highDynamicMode: "High Dynamic Mode",
    retainMoreSoundDetailsButVolume: "Retain more sound details, but volume is smaller",
    downloadVideosToSdCardNo: "Download videos to SD card (no removable SD card detected on this device)",
    supporterRanksTierBadges: "Supporter Ranks & Tier Badges",
    activeViewersBuildChannelLoyaltyPoints: "Active viewers build channel loyalty points during KuroTube live broadcasts to appear on the top supporter board and display channel tier badges. Turning this off hides your rank on the board and disables tier badges.",
    liveWatchExpBonus: "Live Watch EXP Bonus",
    yourKurotubeAccountSteadilyEarnsBonus: "Your KuroTube account steadily earns bonus EXP while actively watching ongoing live streams.",
    liveGiftStickerHighlights: "Live Gift & Sticker Highlights",
    animatedStickerMilestonesAndKurocoinSupport: "Animated sticker milestones and KuroCoin support gifts sent during a broadcast appear as highlighted notices in the stream chat feed.",
    copyDiagnosticInfo: "Copy Diagnostic Info",
    submitFeedback: "Submit Feedback",
    notYetCertified: "Not Yet Certified",
    msg_15Minutes: "15 minutes",
    msg_30Minutes: "30 minutes",
    msg_60Minutes: "60 minutes",
    msg_120Minutes: "120 minutes",
    postUnpinned: "Post unpinned.",
    readMore: "...Read more",
    postPublishedSuccessfully: "Post published successfully!",
    showSceneStrip: "Show Scene Strip",
    controlA: "Control (A)",
    variantB: "Variant B",
    variantC: "Variant C",
    aBExperimentDraftSaved: "A/B experiment draft saved.",
    addVariantC: "+ Add Variant C",
    optionAExploreNorthCorridor: "Option A — Explore North Corridor",
    optionBReturnToMainDeck: "Option B — Return to Main Deck",
    startingPreFlightQa: "Starting Pre-Flight QA...",
    startPreFlightQa: "Start Pre-Flight QA",
    allChecksPassedWithNoWarnings: "All checks passed with no warnings",
    requiresAudioDecodeVideoMetadata: "Requires audio decode + video metadata",
    totalViews: "Total Views",
    avgWatchTime: "Avg Watch Time",
    interactionsReactions: "Interactions & Reactions",
    channelFollowers: "Channel Followers",
    trafficSources: "Traffic Sources",
    viewerDevices: "Viewer Devices",
    estimatedRegionCountryLocale: "Estimated Region / Country (Locale)",
    submitAppealRequest: "Submit Appeal Request",
    showMore: "Show more",
    anyoneCanSearchForAndView: "Anyone can search for and view",
    anyoneWithTheLinkCanView: "Anyone with the link can view",
    onlyYouAndPeopleYouChoose: "Only you and people you choose can view",
    pickADateAndTimeTo: "Pick a date and time to make your video public or Premiere",
    private: "private",
    createAdd: "Create & Add",
    webhookPaused: "Webhook paused.",
    deliveryAttemptedAndLoggedCheckEndpoint: "Delivery attempted and logged (check endpoint CORS/server if status is retrying).",
    usageTester: "Usage & Tester",
    documentation: "Documentation",
    neverUsed: "Never used",
    enable: "Enable",
    sendRequest: "Send Request",
    localAudioReady: "Local audio ready",
    cameraUnavailable: "Camera Unavailable",
    less_2: "Less",
    notMadeForKids: "Not Made for Kids",
    practiceMode: "Practice mode",
    holdRiskyChatMessagesForReview: "Hold risky chat messages for review",
    showTopFansLeaderboardDuringLive: "Show Top Fans leaderboard during live",
    grantWatchTimeExpToViewers: "Grant watch-time EXP to viewers",
    showLiveMilestoneCelebrations: "Show live milestone celebrations",
    permissionRequired: "Permission required",
    reviewContributions: "Review Contributions",
    commentsDanmaku: "Comments & Danmaku",
    communityPosts: "Community Posts",
    hideComment: "Hide comment",
    hideDanmaku: "Hide danmaku",
    attachImageOptional: "Attach Image (Optional)",
    shortsVideo: "Shorts Video",
    manageContent: "Manage Content",
    retentionViewsPerformance: "Retention, views & performance",
    uploadQueue: "Upload Queue",
    chunkedMultiPartUploads: "Chunked & multi-part uploads",
    premiereSchedule: "Premiere Schedule",
    configureCountdownWaitingRoom: "Configure countdown & waiting room",
    statusAppeals: "Status & Appeals",
    policyAccountReviews: "Policy & account reviews",
    deviceAudio: "Device Audio",
    addSound: "Add sound",
    startShortsRecording: "Start Shorts recording",
    heldWiFiOnlyUploadIs: "Held (Wi-Fi-only upload is enabled in Data Saving Settings)",
    auto169HdRatioDetection: "Auto (16:9 HD / Ratio Detection)",
    selectVideosToUpload: "Select videos to upload",
    recommendedForRegularVideosAutoShorts: "Recommended for regular videos & auto-Shorts",
    publishedDirectlyToTheKurotubeShorts: "Published directly to the KuroTube Shorts feed",
    groupSequentialEpisodesP1P2Etc: "Group sequential episodes (P1, P2, etc.)",
    watchRelatedEpisode: "Watch related episode",
    aiDisclosure: "AI disclosure",
    tags: "Tags",
    includesPaidPromotion: "Includes paid promotion",
    uploadSubtitlesOrAutoGenerate: "Upload Subtitles or Auto-generate",
    manageMultiLanguageDubbing: "Manage multi-language dubbing",
    manageVideoVersions: "Manage video versions",
    thumbnailsPerLanguage: "Thumbnails per language",
    manageVideoChapters: "Manage video chapters",
    passedAllPreFlightQaChecks: "Passed all Pre-Flight QA checks",
    xRayCardAdded: "X-Ray card added.",
    addNewXRayCard: "Add New X-Ray Card",
    addXRayCard: "Add X-Ray Card",
    suggestionSubmittedForCommunityVotingOwner: "Suggestion submitted for community voting & owner approval.",
    labelEGAnimeIntroEnd: "Label (e.g., Anime Intro / End Credits)",
    pending: "Pending",
    removedFromPlaylist: "Removed from playlist",
    linkQr: "Link & QR",
    embed: "Embed",
    signInToSaveStudyVocabulary: "Sign in to save study vocabulary.",
    captureVocabularyLoopLine: "Capture Vocabulary & Loop Line",
    saveVocabularyStudyMode: "Save Vocabulary (Study Mode)",
    moment: "Moment",
    closeVocabularyForm: "Close vocabulary form",
    loopThisLine: "Loop This Line",
    repeatSegment: "Repeat segment",
    loopActive: "Loop Active",
    loopLine: "Loop Line",
    tapAWordFromTheActive: "Tap a word from the active subtitle or edit directly:",
    wordPhrase: "Word / Phrase",
    eGNakama: "e.g. ありがとう / nakama...",
    readingOptional: "Reading (Optional)",
    eGArigatou: "e.g. arigatou",
    meaningTranslation: "Meaning / Translation",
    eGThankYou: "e.g. Thank you",
    additionalNotesOptional: "Additional Notes (Optional)",
    usageContextOrGrammarNotes: "Usage context or grammar notes...",
    openStudy: "Open /study",
    saveToFlashcards: "Save to Flashcards",
    signInToUseWatchLater: "Sign in to use Watch Later",
    videoLinkCopiedToClipboard: "Video link copied to clipboard!",
    unableToCopyLink: "Unable to copy link",
    videoHiddenFromYourRecommendations: "Video hidden from your recommendations",
    reportVideo: "Report Video",
    study: "Study",
    joinVoice: "Join Voice",
    holdPttOrVKey: "Hold PTT (or V key)",
    micActive: "Mic Active",
    listen: "Listen",
    copyOrderNo: "Copy Order No.",
    demoBadgeHidden: "\"DEMO\" badge hidden.",
    startingDemoDataGeneration: "Starting demo data generation...",
    seeder: "Seeder",
    gamification: "Gamification",
    allStatuses: "All Statuses",
    video_2: "Video",
    removedVideo: "Removed Video",
    accountBanned: "Account banned.",
    info: "Info",
    warning: "Warning",
    thankYouForSupportingThisWeek: "Thank you for supporting this week's special episode release! Stay tuned for behind-the-scenes clips in the Videos & Shorts tab.",
    msg_2HoursAgo: "2 hours ago",
    openAnimationCollection1BigBuck: "Open Animation Collection #1 — Big Buck Bunny 4K",
    openAnimationCollection2Sintel4k: "Open Animation Collection #2 — Sintel 4K Fantasy",
    openAnimationCollection3CaminandesLlamigos: "Open Animation Collection #3 — Caminandes Llamigos",
    openAnimationCollection4SpringMountain: "Open Animation Collection #4 — Spring Mountain Prelude",
    msg_240FpsFastMotionVerticalTest: "240 FPS Fast Motion Vertical Test — High Frame Precision",
    msg_482k: "48.2K",
    msg_120FpsExtremeActionSlowMotion: "120 FPS Extreme Action — Slow Motion Clarity",
    msg_317k: "31.7K",
    msg_3DaysAgo: "3 days ago",
    verticalOceanWavesHdTropicalScenery: "Vertical Ocean Waves — HD Tropical Scenery",
    msg_194k: "19.4K",
    msg_6DaysAgo: "6 days ago",
    polls: "Polls",
    writeAPostOrDiscussionFor: "Write a post or discussion for this channel...",
    joinCircle: "Join Circle",
    sendAMessageToTheChat: "Send a message to the chat room...",
    joinCircleToSendMessages: "Join Circle to send messages",
    rsvpConfirmed: "RSVP confirmed!",
    watchPartyReminderEnabled: "Watch Party reminder enabled!",
    wiFiCellular: "Wi-Fi & Cellular",
    popularTopics: "Popular Topics",
    yourFeedbackHasBeenNotedTo: "Your feedback has been noted to improve this guide.",
    copySteps: "Copy Steps",
    collapseAllSteps: "Collapse All Steps",
    kurowrappedCardDownloaded: "KuroWrapped card downloaded!",
    memoryCardDownloaded: "Memory card downloaded.",
    clips: "Clips",
    badges: "Badges",
    tapArrowsToBrowseOtherDates: "Tap arrows to browse other dates",
    allActive: "All Active",
    archive: "Archive",
    personal: "Personal",
    directChat: "Direct Chat",
    unarchived: "Unarchived.",
    notes: "Notes",
    note: "Note",
    importantPriority: "Important & Priority",
    readyToPreview: "Ready to Preview",
    buildDigest: "Build Digest",
    newVideoAlertsFromChannelsYou: "New video alerts from channels you follow, comment replies, and interactions will appear here in real time.",
    setPriority: "Set Priority",
    markAsRead: "Mark as read",
    markChannelPriority: "Mark Channel Priority",
    unlockPrivateVault: "Unlock Private Vault",
    offItemsRemainInThisVault: "Off: Items remain in this vault list but stay visible in main feeds.",
    vaultQuickHideDisabled: "Vault Quick-Hide disabled",
    wellbeing: "Wellbeing",
    lockedByAppLockPin: "Locked by App Lock PIN",
    playVideo: "Play Video",
    pauseShort: "Pause Short",
    youGuest: "You (Guest)",
    noShortsVideos916Yet: "No Shorts Videos (9:16) Yet",
    resetFiltersToGetBackTo: "Reset filters to get back to enjoying all KuroTube Shorts.",
    sendFeedback: "Send Feedback",
    masterClockFree: "Master Clock: Free",
    content: "Content",
    premiere: "Premiere",
    appeals: "Appeals",
    allDueCardsCompleted: "All Due Cards Completed!",
    theSm2AlgorithmHasScheduled: "The SM-2 algorithm has scheduled your next review session based on your mastery.",
    again: "Again",
    msg_1Day: "1 day",
    hard: "Hard",
    good: "Good",
    easy: "Easy",
    msg_1TokensColors: "1. Tokens & Colors",
    msg_2TypographyKurofont: "2. Typography (KuroFont)",
    msg_3TakoMascot6Poses: "3. Tako Mascot (6 Poses)",
    msg_426SvgIconSet: "4. 26 SVG Icon Set",
    msg_5BaseUiComponents: "5. Base UI Components",
    darkMode: "Dark Mode",
    sensorReady: "Sensor Ready",
    network: "Network",
    power: "Power",
    bedtimeModeActiveNow: "Bedtime Mode active now",
    enableBedtimeModeNowTestUi: "Enable Bedtime Mode Now (Test UI Dim)",
    kidsProfileAvailable: "Kids Profile Available",
    sendRecoveryLink: "Send Recovery Link",
    saveNewPassword: "Save New Password",
    passwordReset: "Password Reset",
    localAccountPasswordResetRequestClick: "Local account password reset request. Click the button below to reset your password.",
    experimentConfigurationSaved: "Experiment configuration saved.",
    videoTitleAndThumbnailRestoredTo: "Video title and thumbnail restored to pre-experiment baseline.",
    newTrackContributionPendingReview: "New Track Contribution Pending Review",
    trackContributionRejected: "Track Contribution Rejected",
    trackContributionApproved50Exp: "Track Contribution Approved! (+50 EXP)",
    channelNotFound: "Channel not found.",
    privateOrUnlistedPlaylistsAreNot: "Private or unlisted playlists are not exposed via public feeds.",
    kurotubePlaylist: "KuroTube Playlist",
    channelNotFoundInLocalKurotube: "Channel not found in local KuroTube directory.",
    alreadySubscribed: "Already subscribed.",
    signInToImportOpmlSubscriptions: "Sign in to import OPML subscriptions.",
    simulatedTemporaryFailureWhileWritingSubscription: "Simulated temporary failure while writing subscription.",
    channelIsNoLongerAvailable: "Channel is no longer available.",
    failedToSubscribeToThisChannel: "Failed to subscribe to this channel.",
    dailyCheckIn: "daily check-in",
    missionRewardClaim: "mission reward claim",
    highlightVote: "highlight vote",
    msg_127001Local2fa: "127.0.0.1 (Local + 2FA)",
    verifyYourKurotubeAccount: "Verify Your KuroTube Account",
    ifTheEmailIsRegisteredA: "If the email is registered, a reset link has been sent to your inbox (check /dev/mailbox).",
    resetYourKurotubePassword: "Reset Your KuroTube Password",
    passwordResetLinkHasBeenSent: "Password reset link has been sent to /dev/mailbox!",
    autoSummaryHighQualityAnimeAnd: "Auto-summary: High-quality anime and gaming content presented by KuroTube.",
    usernameMustBe330Characters: "Username must be 3-30 characters (lowercase letters, numbers, _, ., -)",
    invalidEmailFormat: "Invalid email format",
    videoTitleCannotBeEmpty: "Video title cannot be empty",
    videoTitleMax100Characters: "Video title max 100 characters",
    commentCannotBeEmpty: "Comment cannot be empty",
    commentMax2000Characters: "Comment max 2,000 characters",
    clipTitleIsRequired_2: "Clip title is required",
    clipDurationMustBeBetween5: "Clip duration must be between 5 and 60 seconds",
    seriesTitleIsRequired: "Series title is required",
    seasonTitleIsRequired: "Season title is required",
    episodeTitleAndVideoReferenceAre: "Episode title and video reference are required",
    invalidWatchlistStatus: "Invalid watchlist status",
    seriesRatingMustBeBetween1: "Series rating must be between 1 and 10",
    releaseScheduleMustHaveATitle: "Release schedule must have a title and valid UTC ISO time",
    subtitleAudioContributionDataIsIncomplete: "Subtitle/audio contribution data is incomplete",
    contributionRequestMustIncludeVideoType: "Contribution request must include video, type, and language",
    interactiveEventMustHaveAPrompt: "Interactive event must have a prompt and 2-4 choices",
    invalidTimelineReactionEmojiOrTimestamp: "Invalid timeline reaction emoji or timestamp",
    securityAuditLogRequiresUidAction: "Security audit log requires uid, action, and summary.",
    sensitiveDataCannotBeStoredIn: "Sensitive data cannot be stored in audit logs.",
    mfaCredentialsRequireOwnerUid: "MFA credentials require owner uid.",
    mfaSecretsPinsOrRecoveryCodes: "MFA secrets, PINs, or recovery codes must not be stored in plaintext.",
    invalidSpoilerProgress: "Invalid spoiler progress.",
    xRayCardRequiresVideoidAnd: "X-Ray card requires videoId and title.",
    xRayCardTimeRangeMust: "X-Ray card time range must satisfy 0 <= startSec < endSec.",
    xRaySuggestionRequiresATitle: "X-Ray suggestion requires a title.",
    invalidXRaySuggestionCategory: "Invalid X-Ray suggestion category.",
    invalidXRaySuggestionTimeRange: "Invalid X-Ray suggestion time range.",
    vocabularyEntryRequiresAWordAnd: "Vocabulary entry requires a word and video reference.",
    invalidVocabularyTimestamp: "Invalid vocabulary timestamp.",
    sm2StudyCardMustLink: "SM-2 study card must link to a vocabulary entry.",
    sm2EaseFactorMinimumIs: "SM-2 ease factor minimum is 1.3.",
    invalidSm2Interval: "Invalid SM-2 interval.",
    invalidPrivateVaultStructure: "Invalid Private Vault structure.",
    timeCapsuleRequiresVideoAuthorUnlock: "Time capsule requires video, author, unlock time, and timezone.",
    timeCapsuleContentMustBe1: "Time capsule content must be 1 to 1500 characters.",
    invalidTimeCapsuleUnlockTimeFormat: "Invalid time capsule unlock time format.",
    invalidWatchRoomVoiceParticipantData: "Invalid Watch Room voice participant data.",
    incompleteWebrtcSignal: "Incomplete WebRTC signal.",
    aBExperimentRequiresAtLeast: "A/B experiment requires at least 2 variants and a video reference.",
    maximum3ThumbnailVariantsAnd2: "Maximum 3 thumbnail variants and 2 title variants per A/B experiment.",
    invalidABExperimentTelemetry: "Invalid A/B experiment telemetry.",
    invalidABEventType: "Invalid A/B event type.",
    invalidCommunityHighlightVote: "Invalid community highlight vote.",
    invalidVideoHighlightConfiguration: "Invalid video highlight configuration.",
    invalidHighlightMode: "Invalid highlight mode.",
    invalidPreFlightQaReport: "Invalid Pre-Flight QA report.",
    settingsDocumentRequiresUidAndGroupid: "Settings document requires uid and groupId.",
    unsupportedSettingsSchemaVersion: "Unsupported settings schema version.",
    feedbackCategoryIsRequired: "Feedback category is required.",
    feedbackMessageMustBeBetween5: "Feedback message must be between 5 and 4000 characters.",
    kurotubeSecurity: "KuroTube Security",
    newDeviceLoginDetected: "New Device Login Detected",
    totp2faAuthenticatorEnabledOnAccount: "TOTP 2FA authenticator enabled on account.",
    totp2faAuthenticatorDisabled: "TOTP 2FA authenticator disabled.",
    totpChallengeVerifiedSuccessfully: "TOTP challenge verified successfully.",
    msg_10NewSingleUseRecoveryCodes: "10 new single-use recovery codes were generated.",
    invalidOrAlreadyUsedRecoveryCode: "Invalid or already-used recovery code.",
    webauthnPasskeyVerificationSucceeded: "WebAuthn Passkey verification succeeded.",
    passkeyRemovedFromAccount: "Passkey removed from account.",
    appLockDisabled: "App Lock disabled.",
    appLockUnlockedWithPin: "App Lock unlocked with PIN.",
    appLockPinAttemptFailed: "App Lock PIN attempt failed.",
    directMessage: "direct message",
    image: "[Image]",
    messageDeleted: "Message deleted",
    dynamicsPost: "dynamics post",
    postComment: "post comment",
    casualHangoutForCircleMembers: "Casual hangout for circle members",
    episodeTheoriesLoreRecommendations: "Episode theories, lore & recommendations",
    yourCircleMembershipRequestHasBeen: "Your Circle membership request has been accepted.",
    circleRoomMessage: "circle room message",
    messageDeletedByModerator: "Message deleted by moderator",
    messageRemovedByModerator: "Message removed by moderator",
    kurotubeModeration: "KuroTube Moderation",
    accountWarning: "Account Warning",
    accountSuspended: "Account Suspended",
    kurotubeAppealsTeam: "KuroTube Appeals Team",
    appealRejected: "Appeal Rejected",
    timeCapsule: "time capsule",
    timeCapsuleUnlocked: "Time Capsule Unlocked",
    videoWasRemovedOrHiddenBy: "Video was removed or hidden by moderation before capsule unlocked.",
    videoCommentsWereDisabledByThe: "Video comments were disabled by the creator when the unlock time arrived.",
    timelineReactions: "timeline reactions",
    directMessage_2: "Direct Message",
    videoReaction: "video reaction",
    videoComment: "video comment",
    commentReaction: "comment reaction",
    videosSavedToWatchLater: "Videos saved to watch later.",
    signInToJoinWatchRoom: "Sign in to join Watch Room Voice Chat.",
    yourAccountIsRestrictedFromAccessing: "Your account is restricted from accessing voice chat.",
    thisPrivateCircleWatchPartyRoom: "This private Circle Watch Party room can only be accessed by Circle members.",
    approvedByOwner: "Approved by owner.",
    xmlDocumentsWithExternalDoctypeEntity: "XML documents with external DOCTYPE/ENTITY are rejected for security (XXE guard).",
    unsafeXmlurl: "Unsafe xmlUrl.",
    unsafeHtmlurl: "Unsafe htmlUrl.",
    unrecognizedFileFormatUseAValid: "Unrecognized file format. Use a valid JSON or OPML file.",
  },
};
