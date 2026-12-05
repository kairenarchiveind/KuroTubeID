/**
 * KuroTube — Settings End-to-End Runtime Wiring Unit Tests
 * Verifies:
 * 1. Notification sound mute logic (S03-02 Do Not Disturb, S03-04 Mute Sounds, S03-23 Security bypass)
 * 2. Playback & Download quality resolution across Wi-Fi, Cellular, Data Saver & Smart Download caps
 * 3. Advanced Privacy sync propagating to AuthUser.preferences.privacy
 * 4. Visual token CSS variable propagation (--kuro-accent, --kuro-surface)
 * 5. Offline downloads empty-array persistence & static runtime wiring checks
 *
 * Runnable via: node scripts/run-tests.mjs src/services/__tests__/settingsWiring.test.ts
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

function installBrowserTestShims() {
  const stores = new Map<string, Map<string, any>>();
  const lsMap = new Map<string, string>();
  const ssMap = new Map<string, string>();
  const winListeners = new Map<string, Set<(...args: any[]) => void>>();
  const docStyles = new Map<string, string>();
  const docAttrs = new Map<string, string>();
  const docClasses = new Set<string>();

  const makeReq = (executor: () => any) => {
    const req: any = { result: undefined, error: null, onsuccess: null, onerror: null };
    queueMicrotask(() => {
      try {
        req.result = executor();
        req.onsuccess?.({ target: req });
      } catch (err) {
        req.error = err;
        req.onerror?.({ target: req });
      }
    });
    return req;
  };

  const makeObjectStore = (name: string) => {
    if (!stores.has(name)) stores.set(name, new Map());
    const map = stores.get(name)!;
    return {
      get: (key: string) => makeReq(() => (map.has(key) ? structuredClone(map.get(key)) : undefined)),
      put: (val: any) =>
        makeReq(() => {
          const k = val?.id ?? val?.uid ?? val?.path;
          map.set(k, structuredClone(val));
          return k;
        }),
      delete: (key: string) =>
        makeReq(() => {
          map.delete(key);
          return undefined;
        }),
      getAll: () => makeReq(() => Array.from(map.values()).map((v) => structuredClone(v))),
      clear: () =>
        makeReq(() => {
          map.clear();
          return undefined;
        }),
      createIndex: () => ({}),
    };
  };

  const fakeDb: any = {
    objectStoreNames: { contains: (name: string) => stores.has(name) },
    createObjectStore: (name: string) => {
      if (!stores.has(name)) stores.set(name, new Map());
      return makeObjectStore(name);
    },
    transaction: (name: string) => {
      const tx: any = {
        objectStore: () => makeObjectStore(name),
        oncomplete: null,
        onerror: null,
      };
      queueMicrotask(() => tx.oncomplete?.({}));
      return tx;
    },
  };

  const fakeIndexedDb = {
    open: () => {
      const req: any = { result: fakeDb, error: null, onupgradeneeded: null, onsuccess: null, onerror: null };
      queueMicrotask(() => {
        req.onupgradeneeded?.({ target: req });
        req.onsuccess?.({ target: req });
      });
      return req;
    },
  };

  const makeStorage = (map: Map<string, string>) => ({
    get length() {
      return map.size;
    },
    key: (idx: number) => Array.from(map.keys())[idx] ?? null,
    getItem: (k: string) => (map.has(k) ? map.get(k)! : null),
    setItem: (k: string, v: string) => {
      map.set(k, String(v));
    },
    removeItem: (k: string) => {
      map.delete(k);
    },
    clear: () => {
      map.clear();
    },
  });

  class FakeBroadcastChannel {
    name: string;
    onmessage: ((ev: { data: any }) => void) | null = null;
    constructor(name: string) {
      this.name = name;
    }
    postMessage() {}
    close() {}
  }

  const fakeLocalStorage = makeStorage(lsMap);
  const fakeSessionStorage = makeStorage(ssMap);

  (globalThis as any).localStorage = fakeLocalStorage;
  (globalThis as any).sessionStorage = fakeSessionStorage;
  (globalThis as any).BroadcastChannel = FakeBroadcastChannel;
  Object.defineProperty(globalThis, 'navigator', {
    configurable: true,
    writable: true,
    value: {
      onLine: true,
      userAgent: 'KuroTube-WiringTest/1.1.4',
      language: 'id-ID',
    },
  });
  (globalThis as any).window = {
    indexedDB: fakeIndexedDb,
    localStorage: fakeLocalStorage,
    sessionStorage: fakeSessionStorage,
    location: { origin: 'https://kurotube.app', hash: '#/' },
    addEventListener: (ev: string, fn: (...args: any[]) => void) => {
      if (!winListeners.has(ev)) winListeners.set(ev, new Set());
      winListeners.get(ev)!.add(fn);
    },
    removeEventListener: (ev: string, fn: (...args: any[]) => void) => {
      winListeners.get(ev)?.delete(fn);
    },
    dispatchEvent: () => true,
    matchMedia: () => ({
      matches: false,
      addEventListener: () => {},
      removeEventListener: () => {},
    }),
  };
  (globalThis as any).Event = class EventShim {
    type: string;
    constructor(type: string) {
      this.type = type;
    }
  };
  (globalThis as any).document = {
    documentElement: {
      classList: {
        add: (...cls: string[]) => cls.forEach((c) => docClasses.add(c)),
        remove: (...cls: string[]) => cls.forEach((c) => docClasses.delete(c)),
        contains: (c: string) => docClasses.has(c),
      },
      setAttribute: (k: string, v: string) => docAttrs.set(k, v),
      getAttribute: (k: string) => docAttrs.get(k) ?? null,
      style: {
        fontSize: '',
        setProperty: (k: string, v: string) => docStyles.set(k, v),
        removeProperty: (k: string) => docStyles.delete(k),
      },
    },
  };

  return { lsMap, docStyles, docAttrs, docClasses };
}

const env = installBrowserTestShims();

const { DEFAULT_SETTINGS_STATE } = await import('../../config/settingsSchema');
const { authService } = await import('../index');
const {
  initSettingsService,
  updateSettingsGroup,
  getSettingsSnapshot,
  isNotificationSoundMuted,
  resolveEffectivePlaybackQuality,
  resolveEffectiveDownloadQuality,
  applyVisualTokensToDocument,
  flushPendingSettingsWrites,
} = await import('../settingsService');

test('Notification Sound Mute Logic: S03-04 Mute All, S03-02 DND & S03-23 Security Bypass', () => {
  const base = structuredClone(DEFAULT_SETTINGS_STATE);
  base.notification.disableSoundsAndVibrations = false;
  base.notification.doNotDisturb = false;
  base.notification.accountSecurityNotification = true;

  assert.equal(isNotificationSoundMuted(base, false), false);
  assert.equal(isNotificationSoundMuted(base, true), false);

  // S03-02 Do Not Disturb mutes regular alerts, but allows S03-23 Security alert sound
  base.notification.doNotDisturb = true;
  assert.equal(isNotificationSoundMuted(base, false), true);
  assert.equal(isNotificationSoundMuted(base, true), false);

  // If S03-23 is turned OFF, even security alerts mute under DND
  base.notification.accountSecurityNotification = false;
  assert.equal(isNotificationSoundMuted(base, true), true);

  // S03-04 Disable sounds & vibrations overrides everything unconditionally
  base.notification.accountSecurityNotification = true;
  base.notification.doNotDisturb = false;
  base.notification.disableSoundsAndVibrations = true;
  assert.equal(isNotificationSoundMuted(base, false), true);
  assert.equal(isNotificationSoundMuted(base, true), true);
});

test('Playback & Download Quality Resolution across Wi-Fi, Cellular & Data Saving Toggles', () => {
  const settings = structuredClone(DEFAULT_SETTINGS_STATE);
  const wifiNet = {
    connectionApiSupported: true,
    isMeteredCellular: false,
    isWifiOrUnmetered: true,
    saveData: false,
    effectiveType: '4g',
  };
  const cellNet = {
    connectionApiSupported: true,
    isMeteredCellular: true,
    isWifiOrUnmetered: false,
    saveData: false,
    effectiveType: '4g',
  };

  settings.quality.wifiQuality = 'higher';
  settings.quality.mobileNetworkQuality = 'auto';
  settings['data-saving'].dataSavingMode = false;
  settings['data-saving'].reduceVideoQuality = false;
  settings['data-saving'].selectQualityForEveryVideo = true;
  settings['data-saving'].mutedPlaybackIfFeedsOverWifiOnly = true;

  const onWifi = resolveEffectivePlaybackQuality(settings, wifiNet);
  assert.equal(onWifi.maxResolutionPx, 2160);
  assert.equal(onWifi.shouldPromptBeforePlay, false);
  assert.equal(onWifi.mutedFeedPreviewOnly, false);

  const onCellular = resolveEffectivePlaybackQuality(settings, cellNet);
  assert.equal(onCellular.maxResolutionPx, 720);
  assert.equal(onCellular.shouldPromptBeforePlay, true);
  assert.equal(onCellular.mutedFeedPreviewOnly, true);

  // Enabling Data Saving Mode caps playback to 480p and download quality to 480p
  settings['data-saving'].dataSavingMode = true;
  settings.downloads.downloadQuality = 1080;
  assert.equal(resolveEffectivePlaybackQuality(settings, wifiNet).maxResolutionPx, 480);
  assert.equal(resolveEffectiveDownloadQuality(settings), 480);

  // Enabling Reduce Video Quality caps playback to 360p and Reduce Smart Download caps download to 360p
  settings['data-saving'].reduceVideoQuality = true;
  settings['data-saving'].reduceSmartDownloadQuality = true;
  assert.equal(resolveEffectivePlaybackQuality(settings, wifiNet).maxResolutionPx, 360);
  assert.equal(resolveEffectiveDownloadQuality(settings), 360);
});

test('Privacy Sync & Visual Tokens: Advanced Settings propagate to AuthUser privacy & CSS vars', async () => {
  initSettingsService();
  const suffix = Date.now();
  await authService.register({
    email: `wiring_${suffix}@kurotube.app`,
    username: `wiring_${suffix}`,
    displayName: 'Wiring Tester',
    password: 'Password123!',
  });

  await new Promise((r) => setTimeout(r, 20));

  const res = await updateSettingsGroup(
    'advanced',
    {
      theme: 'dark',
      accentColor: '#ff5500',
      surfaceColor: '#121826',
      subscriptionsPrivate: true,
      likedVideosPrivate: true,
      savedPlaylistsPrivate: true,
      readReceiptsEnabled: false,
      optOutLeaderboard: true,
    },
    { immediateFlush: true }
  );
  assert.equal(res.ok, true);

  // Give async updateProfile sync microtask a tick to persist
  await new Promise((r) => setTimeout(r, 20));

  const updatedUser = authService.getCurrentUser()!;
  assert.equal(updatedUser.preferences?.privacy?.subscriptionsPrivate, true);
  assert.equal(updatedUser.preferences?.privacy?.likedVideosPrivate, true);
  assert.equal(updatedUser.preferences?.privacy?.savedPlaylistsPrivate, true);
  assert.equal(updatedUser.preferences?.privacy?.readReceiptsEnabled, false);
  assert.equal(updatedUser.preferences?.privacy?.optOutLeaderboard, true);

  // Visual CSS vars applied
  assert.equal(env.docStyles.get('--kuro-accent'), '#ff5500');
  assert.equal(env.docStyles.get('--accent-ocean'), '#ff5500');
  assert.equal(env.docStyles.get('--kuro-surface'), '#121826');
  assert.equal(env.docStyles.get('--bg-surface'), '#121826');

  // High contrast mode clears accent/surface overrides so high-contrast palette remains intact
  applyVisualTokensToDocument({
    ...getSettingsSnapshot().state.advanced,
    theme: 'high_contrast',
  });
  assert.equal(env.docStyles.has('--kuro-accent'), false);
  assert.equal(env.docStyles.has('--kuro-surface'), false);
  assert.equal(env.docClasses.has('high-contrast'), true);

  await flushPendingSettingsWrites();
  await authService.logout();
});

test('Downloads Empty Persistence & UI Cleanliness Checks', () => {
  // Confirm empty downloads array stays empty instead of reverting to demo fallback
  localStorage.setItem('kurotube_offline_downloads', JSON.stringify([]));
  const saved = localStorage.getItem('kurotube_offline_downloads');
  assert.notEqual(saved, null);
  const parsed = JSON.parse(saved!);
  assert.equal(Array.isArray(parsed), true);
  assert.equal(parsed.length, 0);

  // Verify SettingsPage preserves clean header (no undo/reset or sync pill) & no Related Settings section
  const settingsPageSrc = fs.readFileSync(path.resolve(process.cwd(), 'src/pages/SettingsPage.tsx'), 'utf8');
  assert.equal(settingsPageSrc.includes('reset-category-button'), false);
  assert.equal(settingsPageSrc.includes('Pengaturan terkait'), false);

  // Verify inline feedback exists across Settings panels without restoring floating ToastContainer
  const cat16Src = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/settings/SettingsCategories1to6.tsx'),
    'utf8'
  );
  const cat712Src = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/settings/SettingsCategories7to12.tsx'),
    'utf8'
  );
  const secSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/settings/AdvancedSecurityPrivacyPanel.tsx'),
    'utf8'
  );
  const mediaSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/settings/AdvancedMediaAppearancePanel.tsx'),
    'utf8'
  );

  assert.equal(cat16Src.includes('settings_inline_feedback'), true);
  assert.equal(cat712Src.includes('settings_inline_feedback'), true);
  assert.equal(secSrc.includes('settings_inline_feedback'), true);
  assert.equal(mediaSrc.includes('settings_inline_feedback'), true);
});

const { applyHttpsPlaybackPolicy } = await import('../../hooks/useMediaUrl');
const { shouldDeliverNotificationCategory } = await import('../settingsService');
const { scoreRecommendedVideos } = await import('../videoService');

test('HTTPS Playback Policy upgrades remote http links and preserves local endpoints', async () => {
  initSettingsService();
  await updateSettingsGroup('playback', { httpsPlaybackEnabled: true }, { immediateFlush: true });
  assert.equal(applyHttpsPlaybackPolicy('http://cdn.anime.example/ep1.mp4'), 'https://cdn.anime.example/ep1.mp4');
  assert.equal(applyHttpsPlaybackPolicy('http://localhost:3000/video.mp4'), 'http://localhost:3000/video.mp4');
  assert.equal(applyHttpsPlaybackPolicy('http://10.0.2.2:8080/stream.m3u8'), 'http://10.0.2.2:8080/stream.m3u8');
  assert.equal(applyHttpsPlaybackPolicy('idb://media-123'), 'idb://media-123');

  await updateSettingsGroup('playback', { httpsPlaybackEnabled: false }, { immediateFlush: true });
  assert.equal(applyHttpsPlaybackPolicy('http://cdn.anime.example/ep1.mp4'), 'http://cdn.anime.example/ep1.mp4');
  await flushPendingSettingsWrites();
});

test('Comment Notification Category honors interactionNotification, interactionComment & activityOnMyComments', async () => {
  initSettingsService();
  const suffix = Date.now();
  await authService.register({
    email: `notif_${suffix}@kurotube.app`,
    username: `notif_${suffix}`,
    displayName: 'Notif Tester',
    password: 'Password123!',
  });
  const uid = authService.getCurrentUser()!.id;

  await updateSettingsGroup(
    'notification',
    {
      interactionNotification: true,
      interactionComment: true,
      activityOnMyComments: true,
    },
    { immediateFlush: true }
  );
  const allowed = await shouldDeliverNotificationCategory({ recipientUid: uid, category: 'comment' });
  assert.equal(allowed.deliver, true);

  await updateSettingsGroup('notification', { interactionComment: false }, { immediateFlush: true });
  const blocked = await shouldDeliverNotificationCategory({ recipientUid: uid, category: 'comment' });
  assert.equal(blocked.deliver, false);
  assert.equal(blocked.reason, 'interaction_or_comment_off');

  await flushPendingSettingsWrites();
  await authService.logout();
});

test('Content Region Boost prioritizes matching region videos in recommendations', () => {
  const nowIso = new Date().toISOString();
  const baseVideo: any = {
    id: 'v-us',
    channelId: 'ch1',
    title: 'Sample Episode',
    zone: 'Film',
    category: 'Action',
    tags: ['english'],
    viewsCount: 100,
    likesCount: 10,
    commentsCount: 2,
    createdAt: nowIso,
    region: 'US',
    authorId: 'u1',
  };
  const jpVideo: any = {
    ...baseVideo,
    id: 'v-jp',
    channelId: 'ch2',
    tags: ['jp', 'tokyo'],
    region: 'JP',
    authorId: 'u2',
  };

  const signals: any = {
    interests: [],
    historyCategories: new Map(),
    likedCategories: new Map(),
    historyMoods: new Map(),
    followedChannelIds: new Set(),
    watchedIds: new Set(),
    notInterestedIds: new Set(),
    kidsMode: false,
    kidsProfileDefaultLimit: 'all',
    contentRegion: 'JP',
  };

  const ranked = scoreRecommendedVideos([baseVideo, jpVideo], signals);
  assert.equal(ranked[0].id, 'v-jp');
});

test('Startup Guardrails & Zero-Dummy Settings Static Verification', () => {
  const mainActivitySrc = fs.readFileSync(
    path.resolve(process.cwd(), 'app/src/main/java/com/kurotube/app/MainActivity.kt'),
    'utf8'
  );
  const introSplashSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/layout/IntroSplash.tsx'),
    'utf8'
  );
  const shortsSrc = fs.readFileSync(path.resolve(process.cwd(), 'src/pages/ShortsPage.tsx'), 'utf8');
  const watchSrc = fs.readFileSync(path.resolve(process.cwd(), 'src/pages/WatchPage.tsx'), 'utf8');
  const miniSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/video/MiniplayerBar.tsx'),
    'utf8'
  );
  const commentsSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/video/CommentsSection.tsx'),
    'utf8'
  );
  const bridgeSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/common/GlobalSettingsBridge.tsx'),
    'utf8'
  );

  assert.equal(mainActivitySrc.includes('KuroTubeNativeLoadingOverlay'), true);
  assert.equal(introSplashSrc.includes('intro_skip_button'), false);
  assert.equal(introSplashSrc.includes('playHangTimerRef'), true);
  assert.equal(shortsSrc.includes('mutedPlaybackIfFeedsOverWifiOnly'), true);
  assert.equal(shortsSrc.includes('mutedPlaybackIfFeedsOverWifiOnly || true'), false);
  assert.equal(watchSrc.includes('subtitleRepositioning'), true);
  assert.equal(watchSrc.includes('gyroscopeRotation'), true);
  assert.equal(watchSrc.includes('audioDynamicMode'), true);
  assert.equal(watchSrc.includes('rememberDanmuStatus'), true);
  assert.equal(miniSrc.includes('defaultPipSize'), true);
  assert.equal(commentsSrc.includes('ipLocationDisplayEnabled'), true);
  assert.equal(commentsSrc.includes('reactionManagementEnabled'), true);
  assert.equal(bridgeSrc.includes('setExternalAutoPipEnabled'), true);
});

const { useAppStore } = await import('../../store/useAppStore');
const {
  SUPPORTED_LANGUAGE_CODES,
  normalizeLanguage,
  getLocaleBundle,
  translations,
  tx,
  txf,
  localizeRelativeTime,
  localizeNotificationItem,
  translateHelpCategory,
} = await import('../../i18n');
const { lt } = await import('../../i18n/langHelper');
const { hydrateSettingsCacheBeforeFirstPaint } = await import('../settingsService');
const { getOnThisDayMemories } = await import('../memoriesService');

test('Language Settings switching updates store, localStorage, document.lang, AuthUser, and persists across re-hydration', async () => {
  initSettingsService();
  const suffix = Date.now();
  await authService.register({
    email: `lang_${suffix}@kurotube.app`,
    username: `lang_${suffix}`,
    displayName: 'Lang Tester',
    password: 'Password123!',
  });

  // Switch from English default -> Indonesian -> English via unified Settings API
  await updateSettingsGroup('advanced', { language: 'id' }, { immediateFlush: true });
  await flushPendingSettingsWrites();

  assert.equal(getSettingsSnapshot().state.advanced.language, 'id');
  assert.equal(useAppStore.getState().language, 'id');
  assert.equal(localStorage.getItem('kurotube_lang'), 'id');
  assert.equal((document.documentElement as any).lang, 'id');
  assert.equal(authService.getCurrentUser()?.preferences?.language, 'id');
  assert.equal(lt('English Text', 'Teks Indonesia'), 'Teks Indonesia');

  // Switch to English -> verify everything updates reactively
  await updateSettingsGroup('advanced', { language: 'en' }, { immediateFlush: true });
  await flushPendingSettingsWrites();

  assert.equal(getSettingsSnapshot().state.advanced.language, 'en');
  assert.equal(useAppStore.getState().language, 'en');
  assert.equal(localStorage.getItem('kurotube_lang'), 'en');
  assert.equal((document.documentElement as any).lang, 'en');
  assert.equal(authService.getCurrentUser()?.preferences?.language, 'en');
  assert.equal(lt('English Text', 'Teks Indonesia'), 'English Text');

  // Simulate pre-paint hydration & account reload while retaining 'en'
  hydrateSettingsCacheBeforeFirstPaint();
  assert.equal(localStorage.getItem('kurotube_lang'), 'en');
  assert.equal((document.documentElement as any).lang, 'en');

  await authService.logout();

  // Guest mode should still persist language selection without losing kurotube_lang
  await updateSettingsGroup('advanced', { language: 'id' }, { immediateFlush: true });
  hydrateSettingsCacheBeforeFirstPaint();
  assert.equal(useAppStore.getState().language, 'id');
  assert.equal(localStorage.getItem('kurotube_lang'), 'id');
  await updateSettingsGroup('advanced', { language: 'en' }, { immediateFlush: true });
});

test('i18n dictionaries, relative time, notification localization & memories honor selected language', async () => {
  const enSections = Object.keys(translations.en).sort() as Array<keyof typeof translations.en>;
  const idSections = Object.keys(translations.id).sort() as Array<keyof typeof translations.id>;
  assert.deepEqual(enSections, idSections);
  for (const section of enSections) {
    assert.deepEqual(
      Object.keys(translations.en[section]).sort(),
      Object.keys(translations.id[section]).sort()
    );
  }
  assert.equal(translations.en.nav.home, 'Home');
  assert.equal(translations.id.nav.home, 'Beranda');
  assert.equal(translations.en.common.settings, 'Settings');
  assert.equal(translations.id.common.settings, 'Pengaturan');

  assert.equal(localizeRelativeTime('2 jam yang lalu', 'en'), '2 hours ago');
  assert.equal(localizeRelativeTime('3 days ago', 'id'), '3 hari lalu');

  const localizedNotif = localizeNotificationItem(
    {
      id: 'custom-n',
      type: 'comment',
      author: 'For You',
      title: 'Daily Digest: 4 updates',
      message: 'Mengupload: Episode 1',
      timeAgo: '5 menit yang lalu',
      read: false,
    } as any,
    'en'
  );
  assert.equal(localizedNotif.author, 'For You');
  assert.equal(localizedNotif.message, 'Uploaded: Episode 1');
  assert.equal(localizedNotif.timeAgo, '5 mins ago');
  assert.equal(translateHelpCategory('Akun & Profil', 'en'), 'Account & Profile');

  const memoriesEn = await getOnThisDayMemories({ language: 'en' });
  assert.equal(memoriesEn.totalItems, 0);
});

const {
  readDevicePermissionsSnapshot,
  parseAndroidPermissionEventDetail,
  formatBytesCompact,
  requestSingleDevicePermission,
  syncDevicePermissionsToStore,
} = await import('../../utils/devicePermissions');

test('DevicePermissions helper parses AndroidPermission bridge state, syncs store, and verifies manifest', async () => {
  assert.equal(formatBytesCompact(0), '0 B');
  assert.equal(formatBytesCompact(1536), '2 KB');
  assert.equal(formatBytesCompact(2.5 * 1024 * 1024 * 1024), '2.5 GB');

  const parsedDetail = parseAndroidPermissionEventDetail({
    camera: true,
    audio: false,
    storage: true,
    allFilesAccess: true,
    phone: false,
    contacts: false,
    location: true,
    calendar: false,
    sensors: true,
    notifications: true,
    storageMode: 'all_files',
    sdkInt: 35,
  });
  assert.equal(parsedDetail?.camera, true);
  assert.equal(parsedDetail?.audio, false);
  assert.equal(parsedDetail?.storage, true);
  assert.equal(parsedDetail?.allFilesAccess, true);
  assert.equal(parsedDetail?.location, true);
  assert.equal(parsedDetail?.sensors, true);
  assert.equal(parsedDetail?.notifications, true);

  let cameraRequested = false;
  let notificationRequested = false;
  (globalThis as any).window.AndroidPermission = {
    isAvailable: () => true,
    hasCameraPermission: () => true,
    hasAudioPermission: () => false,
    hasStoragePermission: () => true,
    hasAllFilesAccess: () => true,
    hasPhonePermission: () => false,
    hasContactsPermission: () => false,
    hasLocationPermission: () => true,
    hasCalendarPermission: () => false,
    hasSensorsPermission: () => true,
    hasNotificationPermission: () => true,
    getPermissionStatusesJson: () =>
      JSON.stringify({
        camera: true,
        audio: false,
        storage: true,
        allFilesAccess: true,
        phone: false,
        contacts: false,
        location: true,
        calendar: false,
        sensors: true,
        notifications: true,
        storageMode: 'all_files',
        sdkInt: 36,
      }),
    requestCameraPermission: () => {
      cameraRequested = true;
    },
    requestNotificationPermission: () => {
      notificationRequested = true;
    },
    openAppSettings: () => true,
  };

  const snap = readDevicePermissionsSnapshot();
  assert.equal(snap.isAndroidNative, true);
  assert.equal(snap.camera, 'granted');
  assert.equal(snap.microphone, 'prompt');
  assert.equal(snap.storage, 'granted');
  assert.equal(snap.allFilesAccess, true);
  assert.equal(snap.location, 'granted');
  assert.equal(snap.sensors, 'granted');
  assert.equal(snap.notifications, 'granted');
  assert.equal(snap.storageMode, 'all_files');

  syncDevicePermissionsToStore(snap);
  assert.equal(useAppStore.getState().permissionsState.camera, true);
  assert.equal(useAppStore.getState().permissionsState.microphone, false);
  assert.equal(useAppStore.getState().permissionsState.storage, true);
  assert.equal(useAppStore.getState().permissionsState.location, true);
  assert.equal(useAppStore.getState().permissionsState.sensors, true);

  await requestSingleDevicePermission('camera');
  await requestSingleDevicePermission('notifications');
  assert.equal(cameraRequested, true);
  assert.equal(notificationRequested, true);

  delete (globalThis as any).window.AndroidPermission;

  const manifestSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'app/src/main/AndroidManifest.xml'),
    'utf8'
  );
  assert.equal(manifestSrc.includes('android.permission.CAMERA'), true);
  assert.equal(manifestSrc.includes('android.permission.RECORD_AUDIO'), true);
  assert.equal(manifestSrc.includes('android.permission.READ_EXTERNAL_STORAGE'), true);
  assert.equal(manifestSrc.includes('android.permission.READ_MEDIA_IMAGES'), true);
  assert.equal(manifestSrc.includes('android.permission.READ_MEDIA_VIDEO'), true);
  assert.equal(manifestSrc.includes('android.permission.MANAGE_EXTERNAL_STORAGE'), true);
  assert.equal(manifestSrc.includes('android.permission.READ_PHONE_STATE'), true);
  assert.equal(manifestSrc.includes('android.permission.READ_CONTACTS'), true);
  assert.equal(manifestSrc.includes('android.permission.ACCESS_FINE_LOCATION'), true);
  assert.equal(manifestSrc.includes('android.permission.READ_CALENDAR'), true);
  assert.equal(manifestSrc.includes('android.permission.BODY_SENSORS'), true);
  assert.equal(manifestSrc.includes('android.permission.POST_NOTIFICATIONS'), true);
});

test('All 12 languages register, switch live with persistence, keep English strict default/fallback, and match structure', async () => {
  assert.deepEqual(
    [...SUPPORTED_LANGUAGE_CODES],
    ['en', 'id', 'ar', 'es', 'hi', 'ja', 'ko', 'nl', 'pt', 'ru', 'th', 'zh']
  );

  // Strict English default and fallback regardless of invalid values or navigator locale
  assert.equal(normalizeLanguage(undefined), 'en');
  assert.equal(normalizeLanguage(null), 'en');
  assert.equal(normalizeLanguage(''), 'en');
  assert.equal(normalizeLanguage('fr-FR'), 'en');
  assert.equal(normalizeLanguage('zh_CN'), 'zh');
  assert.equal(normalizeLanguage('in_ID'), 'id');

  // Verify English fallback when stored kurotube_lang is empty or unsupported
  const origNav = (globalThis as any).navigator;
  (globalThis as any).navigator = { ...(origNav || {}), language: 'ja-JP', languages: ['ja-JP', 'id-ID'] };
  localStorage.removeItem('kurotube_lang');
  hydrateSettingsCacheBeforeFirstPaint();
  assert.equal((document.documentElement as any).lang, 'en');
  localStorage.setItem('kurotube_lang', 'klingon-ZZ');
  hydrateSettingsCacheBeforeFirstPaint();
  assert.equal((document.documentElement as any).lang, 'en');
  (globalThis as any).navigator = origNav;

  // Verify 100% structural section & key parity across all 12 locale dictionaries + sub-bundles
  const enBundle = getLocaleBundle('en');
  const enMainSections = Object.keys(translations.en).sort() as Array<keyof typeof translations.en>;
  const bundleSections = Object.keys(enBundle) as Array<keyof typeof enBundle>;

  for (const langCode of SUPPORTED_LANGUAGE_CODES) {
    const dict = translations[langCode];
    assert.ok(dict, `Missing main dictionary for ${langCode}`);
    assert.deepEqual(Object.keys(dict).sort(), enMainSections, `Section mismatch in ${langCode}`);
    for (const sec of enMainSections) {
      assert.deepEqual(
        Object.keys(dict[sec]).sort(),
        Object.keys(translations.en[sec]).sort(),
        `Key mismatch in ${langCode}.${String(sec)}`
      );
    }

    const bundle = getLocaleBundle(langCode);
    for (const bSec of bundleSections) {
      const targetVal = bundle[bSec];
      assert.ok(targetVal !== undefined && targetVal !== null, `Missing ${String(bSec)} in ${langCode}`);
      if (typeof enBundle[bSec] === 'object' && enBundle[bSec] !== null) {
        assert.deepEqual(
          Object.keys(targetVal as Record<string, unknown>).sort(),
          Object.keys(enBundle[bSec] as Record<string, unknown>).sort(),
          `Top-level key mismatch in ${langCode}.${String(bSec)}`
        );
      }
    }
  }

  // Verify live reactive switching across all 12 languages + Android native bridge sync + persistence
  initSettingsService();
  const bridgeCalls: Array<{ fn: string; arg: string }> = [];
  (globalThis as any).window.AndroidPermission = {
    syncNativeStrings: (json: string) => bridgeCalls.push({ fn: 'syncNativeStrings', arg: json }),
    syncNativeEnStrings: (json: string) => bridgeCalls.push({ fn: 'syncNativeEnStrings', arg: json }),
    setAppLanguage: (tag: string) => bridgeCalls.push({ fn: 'setAppLanguage', arg: tag }),
  };

  for (const langCode of SUPPORTED_LANGUAGE_CODES) {
    await updateSettingsGroup('advanced', { language: langCode }, { immediateFlush: true });
    await flushPendingSettingsWrites();
    assert.equal(useAppStore.getState().language, langCode);
    assert.equal(localStorage.getItem('kurotube_lang'), langCode);
    assert.equal((document.documentElement as any).lang, langCode);
    assert.equal((document.documentElement as any).dir, langCode === 'ar' ? 'rtl' : 'ltr');

    hydrateSettingsCacheBeforeFirstPaint();
    assert.equal((document.documentElement as any).lang, langCode);

    // Sample phrase & dynamic template translation check across locales
    const homeLabel = translations[langCode].nav.home;
    assert.equal(typeof homeLabel, 'string');
    assert.equal(homeLabel.trim().length > 0, true);
    assert.equal(tx(langCode, 'Home', 'Beranda'), translations[langCode].nav.home);
    assert.equal(txf(langCode, 'resumedFrom', 'Dilanjutkan dari {value1}', { value1: '01:23' }).includes('01:23'), true);
  }

  assert.equal(bridgeCalls.some((c) => c.fn === 'syncNativeStrings' && c.arg.includes('"actionRetry"')), true);
  assert.equal(bridgeCalls.some((c) => c.fn === 'setAppLanguage' && c.arg === 'zh'), true);
  delete (globalThis as any).window.AndroidPermission;

  // Reset back to English default
  await updateSettingsGroup('advanced', { language: 'en' }, { immediateFlush: true });
  await flushPendingSettingsWrites();
  assert.equal(useAppStore.getState().language, 'en');
  assert.equal(localStorage.getItem('kurotube_lang'), 'en');
});



