import { create } from 'zustand';
import { Language, Theme, NavTabId, UserProfile, NotificationItem, MascotExpression, PermissionKey } from '../types';
import { lt } from '../i18n/langHelper';
import { getLocaleNative, isRtlLanguage, normalizeLanguage } from '../i18n/localeRegistry';
import { enSeed } from '../i18n/locales/en';

interface AppState {
  theme: Theme;
  language: Language;
  isSidebarOpen: boolean;
  isMobileDrawerOpen: boolean;
  activeNavTab: NavTabId;
  mascotAnimationEnabled: boolean;
  companionEnabled: boolean;
  reducedMotion: boolean;
  isFullscreen: boolean;
  isAuthModalOpen: boolean;
  searchQuery: string;
  user: UserProfile;
  notifications: NotificationItem[];
  mascotMood: MascotExpression;
  setMascotMood: (mood: MascotExpression) => void;
  mascotPetCount: number;
  incrementMascotPetCount: () => void;
  mascotAction: { type: 'elus' | 'gelitik' | 'snack'; timestamp: number } | null;
  triggerMascotAction: (type: 'elus' | 'gelitik' | 'snack') => void;

  // Permissions
  isPermissionModalOpen: boolean;
  hasCompletedPermissionOnboarding: boolean;
  permissionsState: Record<PermissionKey, boolean>;
  setIsPermissionModalOpen: (open: boolean) => void;
  setPermissionState: (key: PermissionKey, enabled: boolean) => void;
  setAllPermissions: (enabled: boolean) => void;
  completePermissionOnboarding: () => void;

  // Actions
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  setLanguage: (lang: Language) => void;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  setMobileDrawerOpen: (open: boolean) => void;
  setActiveNavTab: (tab: NavTabId) => void;
  setMascotAnimationEnabled: (enabled: boolean) => void;
  toggleMascotAnimation: () => void;
  setCompanionEnabled: (enabled: boolean) => void;
  toggleCompanionEnabled: () => void;
  setReducedMotion: (enabled: boolean) => void;
  toggleReducedMotion: () => void;
  setIsFullscreen: (fullscreen: boolean) => void;
  setIsAuthModalOpen: (open: boolean) => void;
  setSearchQuery: (query: string) => void;
  toggleLoginState: () => void;
  isIntroPlaying: boolean;
  introPhase: 'waiting' | 'playing' | 'holding' | 'fading' | 'done';
  introReplayCount: number;
  openingBg: string;
  setIsIntroPlaying: (playing: boolean) => void;
  setIntroPhase: (phase: 'waiting' | 'playing' | 'holding' | 'fading' | 'done') => void;
  setOpeningBg: (bg: string) => void;
  replayIntroAnimation: () => void;
  isOnline: boolean;
  setIsOnline: (online: boolean) => void;
  markNotificationAsRead: (id: string) => void;
  toggleNotificationRead: (id: string) => void;
  markAllNotificationsAsRead: () => void;
  deleteNotification: (id: string) => void;
  muteChannelNotifications: (author: string) => void;
  clearAllNotifications: () => void;
  simulateIncomingNotification: () => void;
  audienceCarouselIndex: number;
  setAudienceCarouselIndex: (index: number) => void;
  bedtimeActive: boolean;
  setBedtimeActive: (active: boolean) => void;
}

const initialUser: UserProfile = {
  id: 'usr_tako_01',
  name: 'Tako Otaku',
  handle: '@takokuro',
  avatar: './thumbnails/avatar_crest.jpg',
  subscribersCount: 1420,
  isLoggedIn: true,
};

const safeGet = (key: string, fallback: string = ''): string => {
  try {
    return localStorage.getItem(key) || fallback;
  } catch {
    return fallback;
  }
};

const safeSet = (key: string, value: string) => {
  try {
    localStorage.setItem(key, value);
  } catch {}
};

const bootLang: Language = normalizeLanguage(safeGet('kurotube_lang', 'en'));
const isBootEn = bootLang === 'en';

const initialNotifications: NotificationItem[] = [
  {
    id: 'n1',
    author: isBootEn ? enSeed.notifications.n1.author : 'Kagero Renderworks',
    avatar: './thumbnails/avatar_ch_1.jpg',
    title: isBootEn ? enSeed.notifications.n1.title : 'Kagero Renderworks',
    message: isBootEn
      ? enSeed.notifications.n1.message
      : 'Mengupload: Big Buck Bunny 4K 60fps — Film Animasi Open-Source Blender.',
    timeAgo: isBootEn ? enSeed.notifications.n1.timeAgo : '16 jam yang lalu',
    read: false,
    type: 'upload',
    section: 'important',
    thumbnailUrl: './thumbnails/demo_vid_01.jpg',
    videoId: 'demo_vid_01',
  },
  {
    id: 'n2',
    author: isBootEn ? enSeed.notifications.n2.author : 'Vektor Optik Lab',
    avatar: './thumbnails/avatar_ch_4.jpg',
    title: isBootEn ? enSeed.notifications.n2.title : 'Vektor Optik Lab',
    message: isBootEn
      ? enSeed.notifications.n2.message
      : 'Mengupload: Uji Gerak Cepat 240 FPS & 120 FPS Asli Benchmark.',
    timeAgo: isBootEn ? enSeed.notifications.n2.timeAgo : '5 jam yang lalu',
    read: false,
    type: 'upload',
    section: 'important',
    thumbnailUrl: './thumbnails/vid_fallback_3.jpg',
    videoId: 'demo_vid_02',
  },
  {
    id: 'n3',
    author: isBootEn ? enSeed.notifications.n3.author : 'Untuk Anda',
    avatar: './thumbnails/avatar_ch_3.jpg',
    title: isBootEn ? enSeed.notifications.n3.title : 'Untuk Anda',
    message: isBootEn
      ? enSeed.notifications.n3.message
      : 'Aurora Borealis Time-Lapse — Cahaya Hijau Langit Kutub Utara 1080p',
    timeAgo: isBootEn ? enSeed.notifications.n3.timeAgo : '35 menit yang lalu',
    read: false,
    type: 'upload',
    section: 'important',
    thumbnailUrl: './thumbnails/demo_vid_13.jpg',
    videoId: 'demo_vid_13',
  },
  {
    id: 'n4',
    author: isBootEn ? enSeed.notifications.n4.author : 'Untuk Anda',
    avatar: './thumbnails/avatar_ch_2.jpg',
    title: isBootEn ? enSeed.notifications.n4.title : 'Untuk Anda',
    message: isBootEn
      ? enSeed.notifications.n4.message
      : 'Hyperbubble — A Synthesizer for Christmas [Official MV HD]',
    timeAgo: isBootEn ? enSeed.notifications.n4.timeAgo : '7 jam yang lalu',
    read: false,
    type: 'upload',
    section: 'important',
    thumbnailUrl: './thumbnails/demo_vid_05.jpg',
    videoId: 'demo_vid_05',
  },
  {
    id: 'n5',
    author: isBootEn ? enSeed.notifications.n5.author : 'Anda mendapatkan 6 suka',
    avatar: '',
    title: isBootEn ? enSeed.notifications.n5.title : 'Anda mendapatkan 6 suka',
    message: isBootEn
      ? enSeed.notifications.n5.message
      : '"Detail animasi 60 FPS-nya bening banget!" pada Big Buck Bunny 4K',
    timeAgo: isBootEn ? enSeed.notifications.n5.timeAgo : '2 jam yang lalu',
    read: false,
    type: 'like',
    section: 'today',
    thumbnailUrl: './thumbnails/demo_vid_01.jpg',
    videoId: 'demo_vid_01',
  },
  {
    id: 'n6',
    author: isBootEn ? enSeed.notifications.n6.author : 'KuroTube System',
    avatar: './thumbnails/avatar_crest.jpg',
    title: isBootEn ? enSeed.notifications.n6.title : 'Pembaruan KuroTube v1.1.7',
    message: isBootEn
      ? enSeed.notifications.n6.message
      : 'Katalog video 4K & 240 FPS serta dukungan multi-window kini aktif!',
    timeAgo: isBootEn ? enSeed.notifications.n6.timeAgo : '4 jam yang lalu',
    read: true,
    type: 'system',
    section: 'today',
    thumbnailUrl: './thumbnails/vid_fallback_1.jpg',
  },
  {
    id: 'n7',
    author: isBootEn ? enSeed.notifications.n7.author : 'Nadia Kirana',
    avatar: './thumbnails/avatar_u_1.jpg',
    title: isBootEn ? enSeed.notifications.n7.title : 'Nadia Kirana',
    message: isBootEn
      ? enSeed.notifications.n7.message
      : 'Membalas komentar Anda: "Setuju banget, adegan hutan Spring memukau!"',
    timeAgo: isBootEn ? enSeed.notifications.n7.timeAgo : '1 hari yang lalu',
    read: true,
    type: 'comment',
    section: 'older',
    thumbnailUrl: './thumbnails/demo_vid_06.jpg',
    videoId: 'demo_vid_06',
  },
  {
    id: 'n8',
    author: isBootEn ? enSeed.notifications.n8.author : 'Bagas Prakoso',
    avatar: './thumbnails/avatar_u_2.jpg',
    title: isBootEn ? enSeed.notifications.n8.title : 'Bagas Prakoso',
    message: isBootEn
      ? enSeed.notifications.n8.message
      : 'Menyebut Anda dalam komentar: "@takokuro coba cek demo 240 FPS ini deh"',
    timeAgo: isBootEn ? enSeed.notifications.n8.timeAgo : '2 hari yang lalu',
    read: true,
    type: 'mention',
    section: 'older',
    thumbnailUrl: './thumbnails/vid_fallback_3.jpg',
    videoId: 'demo_vid_02',
  },
];

const initialPermissions: Record<PermissionKey, boolean> = (() => {
  const defaults: Record<PermissionKey, boolean> = {
    camera: false,
    microphone: false,
    storage: false,
    phone: false,
    contacts: false,
    location: false,
    calendar: false,
    sensors: false,
  };
  try {
    const saved = localStorage.getItem('kurotube_permissions_state');
    if (saved) {
      return { ...defaults, ...JSON.parse(saved) };
    }
  } catch {}
  return defaults;
})();

export const useAppStore = create<AppState>((set) => ({
  theme: (safeGet('kurotube_theme', 'dark') as Theme) || 'dark',
  language: bootLang,
  isSidebarOpen: true,
  isMobileDrawerOpen: false,
  activeNavTab: 'home',
  mascotAnimationEnabled: safeGet('kurotube_mascot_anim', 'true') !== 'false',
  companionEnabled: safeGet('kurotube_companion_enabled', 'true') !== 'false',
  reducedMotion: safeGet('kurotube_reduced_motion', 'false') === 'true',
  isFullscreen: false,
  isAuthModalOpen: false,
  searchQuery: '',
  user: initialUser,
  notifications: initialNotifications,
  mascotMood: (safeGet('kurotube_mascot_mood', 'happy') as MascotExpression) || 'happy',
  mascotPetCount: Number(safeGet('kurotube_mascot_pets', '0')) || 0,
  mascotAction: null,
  isIntroPlaying: true,
  introPhase: 'waiting',
  introReplayCount: 0,
  openingBg: '#00040C',
  isOnline: typeof navigator !== 'undefined' ? navigator.onLine : true,
  setIsOnline: (isOnline) => set({ isOnline }),
  audienceCarouselIndex: 0,
  setAudienceCarouselIndex: (audienceCarouselIndex) => set({ audienceCarouselIndex }),
  bedtimeActive: false,
  setBedtimeActive: (bedtimeActive) => set({ bedtimeActive }),

  // Permissions
  isPermissionModalOpen: false,
  hasCompletedPermissionOnboarding: safeGet('kurotube_permission_onboarding_completed', 'false') === 'true',
  permissionsState: initialPermissions,

  setIsPermissionModalOpen: (isPermissionModalOpen) => set({ isPermissionModalOpen }),

  setPermissionState: (key, enabled) =>
    set((state) => {
      const next = { ...state.permissionsState, [key]: enabled };
      safeSet('kurotube_permissions_state', JSON.stringify(next));
      return { permissionsState: next };
    }),

  setAllPermissions: (enabled) =>
    set(() => {
      const next: Record<PermissionKey, boolean> = {
        camera: enabled,
        microphone: enabled,
        storage: enabled,
        phone: enabled,
        contacts: enabled,
        location: enabled,
        calendar: enabled,
        sensors: enabled,
      };
      safeSet('kurotube_permissions_state', JSON.stringify(next));
      return { permissionsState: next };
    }),

  completePermissionOnboarding: () => {
    safeSet('kurotube_permission_onboarding_completed', 'true');
    set({
      hasCompletedPermissionOnboarding: true,
      isPermissionModalOpen: false,
    });
  },

  setMascotMood: (mascotMood) => {
    safeSet('kurotube_mascot_mood', mascotMood);
    set({ mascotMood });
  },
  incrementMascotPetCount: () =>
    set((state) => {
      const next = state.mascotPetCount + 1;
      safeSet('kurotube_mascot_pets', String(next));
      return { mascotPetCount: next };
    }),
  triggerMascotAction: (type) =>
    set({ mascotAction: { type, timestamp: Date.now() } }),

  setIsIntroPlaying: (isIntroPlaying) =>
    set({
      isIntroPlaying,
      introPhase: isIntroPlaying ? 'waiting' : 'done',
    }),
  setIntroPhase: (introPhase) =>
    set({
      introPhase,
      isIntroPlaying: introPhase !== 'done',
    }),
  setOpeningBg: (openingBg) => set({ openingBg }),
  replayIntroAnimation: () =>
    set((state) => ({
      isIntroPlaying: true,
      introPhase: 'waiting',
      introReplayCount: state.introReplayCount + 1,
    })),

  setTheme: (theme) => {
    safeSet('kurotube_theme', theme);
    try {
      if (theme === 'light') {
        document.documentElement.classList.add('light');
      } else {
        document.documentElement.classList.remove('light');
      }
    } catch {}
    set({ theme });
  },

  toggleTheme: () => {
    set((state) => {
      const nextTheme = state.theme === 'dark' ? 'light' : 'dark';
      safeSet('kurotube_theme', nextTheme);
      try {
        if (nextTheme === 'light') {
          document.documentElement.classList.add('light');
        } else {
          document.documentElement.classList.remove('light');
        }
      } catch {}
      return { theme: nextTheme };
    });
  },

  setLanguage: (language) => {
    const safeLang: Language = normalizeLanguage(language);
    safeSet('kurotube_lang', safeLang);
    try {
      document.documentElement.lang = safeLang;
      document.documentElement.dir = isRtlLanguage(safeLang) ? 'rtl' : 'ltr';
    } catch {}
    try {
      const nativeDict = JSON.stringify(getLocaleNative(safeLang));
      window.AndroidPermission?.syncNativeStrings?.(nativeDict);
      if (safeLang === 'en') {
        window.AndroidPermission?.syncNativeEnStrings?.(nativeDict);
      }
      window.AndroidPermission?.setAppLanguage?.(safeLang);
    } catch {}
    set({ language: safeLang });
  },

  toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
  setSidebarOpen: (isSidebarOpen) => set({ isSidebarOpen }),
  setMobileDrawerOpen: (isMobileDrawerOpen) =>
    set((state) => (state.isMobileDrawerOpen === isMobileDrawerOpen ? state : { isMobileDrawerOpen })),
  setActiveNavTab: (activeNavTab) => set({ activeNavTab }),
  setMascotAnimationEnabled: (mascotAnimationEnabled) => {
    safeSet('kurotube_mascot_anim', String(mascotAnimationEnabled));
    set({ mascotAnimationEnabled });
  },
  toggleMascotAnimation: () =>
    set((state) => {
      const next = !state.mascotAnimationEnabled;
      safeSet('kurotube_mascot_anim', String(next));
      return { mascotAnimationEnabled: next };
    }),
  setCompanionEnabled: (companionEnabled) => {
    safeSet('kurotube_companion_enabled', String(companionEnabled));
    set({ companionEnabled });
  },
  toggleCompanionEnabled: () =>
    set((state) => {
      const next = !state.companionEnabled;
      safeSet('kurotube_companion_enabled', String(next));
      return { companionEnabled: next };
    }),
  setReducedMotion: (reducedMotion) => {
    safeSet('kurotube_reduced_motion', String(reducedMotion));
    set({ reducedMotion });
  },
  toggleReducedMotion: () =>
    set((state) => {
      const next = !state.reducedMotion;
      safeSet('kurotube_reduced_motion', String(next));
      return { reducedMotion: next };
    }),
  setIsFullscreen: (isFullscreen) => set({ isFullscreen }),
  setIsAuthModalOpen: (isAuthModalOpen) => set({ isAuthModalOpen }),
  setSearchQuery: (searchQuery) => set({ searchQuery }),

  toggleLoginState: () =>
    set((state) => ({
      user: {
        ...state.user,
        isLoggedIn: !state.user.isLoggedIn,
      },
    })),

  markNotificationAsRead: (id) =>
    set((state) => ({
      notifications: state.notifications.map((n) =>
        n.id === id ? { ...n, read: true } : n
      ),
    })),

  toggleNotificationRead: (id) =>
    set((state) => ({
      notifications: state.notifications.map((n) =>
        n.id === id ? { ...n, read: !n.read } : n
      ),
    })),

  markAllNotificationsAsRead: () =>
    set((state) => ({
      notifications: state.notifications.map((n) => ({ ...n, read: true })),
    })),

  deleteNotification: (id) =>
    set((state) => ({
      notifications: state.notifications.filter((n) => n.id !== id),
    })),

  muteChannelNotifications: (author) =>
    set((state) => ({
      notifications: state.notifications.filter((n) => n.author !== author),
    })),

  clearAllNotifications: () =>
    set({ notifications: [] }),

  simulateIncomingNotification: () =>
    set((state) => {
      const id = `n_${Date.now()}`;
      const sampleNotifs: Array<{
        author: string;
        avatar: string;
        message: string;
        type: 'upload' | 'comment' | 'like' | 'mention';
        thumbnailUrl: string;
        videoId: string;
      }> = [
        {
          author: 'Nadia Kirana',
          avatar: './thumbnails/avatar_u_1.jpg',
          message: lt(enSeed.simulatedNotifications.uploadSintel, 'Mengupload: Review Sintel 1080p Blender Open Movie!', state.language),
          type: 'upload',
          thumbnailUrl: './thumbnails/demo_vid_04.jpg',
          videoId: 'demo_vid_04',
        },
        {
          author: 'Kagero Renderworks',
          avatar: './thumbnails/avatar_ch_1.jpg',
          message: lt(enSeed.simulatedNotifications.mentionFractal, 'Menyebut Anda dalam komentar: "@takokuro coba cek fraktal 4K 50fps baru ini!"', state.language),
          type: 'mention',
          thumbnailUrl: './thumbnails/demo_vid_08.jpg',
          videoId: 'demo_vid_08',
        },
        {
          author: 'Pelagic & Polar',
          avatar: './thumbnails/avatar_ch_3.jpg',
          message: lt(enSeed.simulatedNotifications.premiereWildlife, 'Memulai Pemutaran 4K 60FPS: Dokumenter Satwa Liar Dunia', state.language),
          type: 'upload',
          thumbnailUrl: './thumbnails/demo_vid_09.jpg',
          videoId: 'demo_vid_09',
        },
        {
          author: 'Hibiki Soundcraft',
          avatar: './thumbnails/avatar_ch_2.jpg',
          message: lt(enSeed.simulatedNotifications.likedSynth, 'Menyukai komentar Anda: "Synth analog Hyperbubble mantap banget"', state.language),
          type: 'like',
          thumbnailUrl: './thumbnails/demo_vid_05.jpg',
          videoId: 'demo_vid_05',
        },
      ];
      const randomItem = sampleNotifs[Math.floor(Math.random() * sampleNotifs.length)];
      const newNotification: NotificationItem = {
        id,
        author: randomItem.author,
        avatar: randomItem.avatar,
        title: randomItem.author,
        message: randomItem.message,
        timeAgo: lt(enSeed.simulatedNotifications.justNow, 'Baru saja', state.language),
        read: false,
        type: randomItem.type,
        section: 'today',
        thumbnailUrl: randomItem.thumbnailUrl,
        videoId: randomItem.videoId,
      };
      return { notifications: [newNotification, ...state.notifications] };
    }),
}));
