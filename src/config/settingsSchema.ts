/**
 * KuroTube Stage 17 — Canonical Settings Schema & Single Source of Truth
 * Covers all 12 sketch categories (82 binding checklist items S01-01 .. S12-05)
 * plus the 14 Advanced tabs and Stage 8–16 settings.
 */

import { enSeed } from '../i18n/locales/en';
import { formatMessage } from '../i18n/phraseIndex';
import { isSupportedLanguage } from '../i18n/localeRegistry';
import type { Language } from '../types';

export const SETTINGS_SCHEMA_VERSION = 1;

export type SketchCategorySlug =
  | 'account-profile'
  | 'time-management'
  | 'notification'
  | 'message-settings'
  | 'other-settings'
  | 'quality'
  | 'playback'
  | 'data-saving'
  | 'downloads'
  | 'livestream'
  | 'accessibility'
  | 'help-and-policy';

export type AdvancedTabSlug =
  | 'adv-account'
  | 'adv-appearance'
  | 'adv-language-region'
  | 'adv-player'
  | 'adv-audio'
  | 'adv-subtitles'
  | 'adv-danmaku'
  | 'adv-background-playback'
  | 'adv-data-storage'
  | 'adv-notifications'
  | 'adv-privacy'
  | 'adv-security'
  | 'adv-parental-controls'
  | 'adv-about';

export type SettingsGroupId = SketchCategorySlug | 'advanced' | 'device';

export type GenderOption = 'male' | 'female' | 'non_binary' | 'prefer_not_to_say';
export type ReplyLikeAudience = 'everyone' | 'followed_users' | 'disabled_all';
export type NewFollowerNotice = 'recent_notification' | 'never' | 'remind_me';
export type AntiHarassmentAudience = 'everyone' | 'followed';
export type WatermarkPlacement = 'disabled' | 'center' | 'right_bottom';
export type PlaybackTimerOption = 'disabled' | '15' | '30' | '60' | '120' | 'custom';
export type NetworkQualityMode = 'auto' | 'higher' | 'data_saver';
export type AudioQualityMode = 'higher' | 'normal';
export type DownloadResolution = 144 | 240 | 360 | 480 | 720 | 1080 | 1440;
export type MotionPreference = 'full' | 'reduced' | 'off';
export type ThemeMode = 'dark' | 'light' | 'amoled' | 'high_contrast';
export type DensityMode = 'comfortable' | 'compact';
export type TouchTargetSize = '44px' | '56px';
export type DefaultImageQuality = 'high' | 'normal' | 'auto';
export type SingleColumnAutoplayMode = 'enable' | 'wifi_only' | 'off';
export type HomepageAutoplayMode = 'wifi_only' | 'always' | 'off';
export type PipSizeOption = 'default' | 'compact' | 'large';
export type AudioDynamicMode = 'standard' | 'high_dynamic';
export type ColorFilterMode = 'off' | 'grayscale' | 'protanopia' | 'deuteranopia' | 'tritanopia';
export type HideControlsDelay = 'never' | '5s' | '10s' | '30s';

export const DEVICE_BOUND_SETTING_IDS = new Set<string>([
  'S03-01',
  'S05-01',
  'S09-04',
  'S09-06',
]);

export const DEFAULT_MESSAGE_BLOCKLIST_KEYWORDS: string[] = [
  'spam',
  'scam',
  'phishing',
  'slot',
  'judol',
  'pinjol',
  'crypto giveaway',
  'free nitro',
];

export interface AccountProfileGroupSettings {
  avatarUrl: string;
  nickname: string;
  nicknameLastChangedAt: string;
  gender: GenderOption;
  dob: string;
  personalSignature: string;
  creatorCertificationStatus: 'unverified' | 'pending' | 'verified';
}

export interface TimeManagementGroupSettings {
  bedtimeReminderEnabled: boolean;
  bedtimeStartHour: number;
  bedtimeStartMinute: number;
  bedtimeEndHour: number;
  bedtimeEndMinute: number;
  breakReminderEnabled: boolean;
  breakIntervalMinutes: number; // 15 | 30 | 45 | 60 | 90
  shortsFeedLimitEnabled: boolean;
  shortsFeedLimitMinutes: number; // 15 | 30 | 60 | custom
}

export interface NotificationGroupSettings {
  doNotDisturb: boolean; // S03-02 default ON (security alerts bypass DND)
  interactionNotification: boolean; // S03-03
  interactionLike: boolean;
  interactionComment: boolean;
  interactionMention: boolean;
  followedCreatorsUpdates: boolean;
  potentiallyInterestingContent: boolean;
  scheduledDigest: boolean; // S03-04
  scheduledDigestTime: string;
  subscriptions: boolean; // S03-05
  animeDramaUpdates: boolean; // S03-06
  seriesUpdates: boolean; // S03-07
  searchContentUpdates: boolean; // S03-08
  otherSubscriptionReminders: boolean; // S03-09
  recommendedVideos: boolean; // S03-10
  recommendedWaysToCreate: boolean; // S03-11
  activityOnMyChannel: boolean; // S03-12
  activityOnMyComments: boolean; // S03-13
  promotionalContentAndOffers: boolean; // S03-14 MUST default false
  mentions: boolean; // S03-15
  productUpdates: boolean; // S03-16
  watchOnTv: boolean; // S03-17
  disableSoundsAndVibrations: boolean; // S03-18
  quietSoundsStart: string;
  quietSoundsEnd: string;
  nowPlaying: boolean; // S03-19
  othersReusingMyContent: boolean; // S03-20
  uploadServiceNotifications: boolean; // S03-21
  valueAddedServiceNotifications: boolean; // S03-22
  accountSecurityNotification: boolean; // S03-23 default true (warn before turning off)
  inAppTopBannerReminder: boolean; // S03-24
  newBadgesNotification: boolean;
  postSuggestions: boolean;
  otherNotifications: boolean;
}

export interface MessageSettingsGroupSettings {
  messageNotifications: boolean; // S04-01
  directMessagesSmartFilter: boolean; // S04-02
  blocklistKeywords: string[]; // S04-03
  blocklistKeywordsEnabled: boolean; // S04-03 toggle
  repliesAndMentions: ReplyLikeAudience; // S04-04 (separate from S04-05)
  likesNotification: ReplyLikeAudience; // S04-05 (separate from S04-04)
  newFollowers: NewFollowerNotice; // S04-06
  collapseMentionedUserMessages: boolean; // S04-07
  whoCanPostComments: AntiHarassmentAudience; // S04-09a
  whoCanPostOpinion: AntiHarassmentAudience; // S04-09b
  whoCanSendPrivateMessages: AntiHarassmentAudience; // S04-09c
  oneClickAntiHarassment: boolean;
  reactionManagementEnabled: boolean;
}

export interface OtherSettingsGroupSettings {
  imageWatermarkPlacement: WatermarkPlacement; // S05-02
  defaultImageQuality: DefaultImageQuality;
  ipLocationDisplayEnabled: boolean;
  autoPreparePackagesOnWifi: boolean; // S05-03
  clipboardAutoJump: boolean; // S05-04
  screenshotQuickSharing: boolean; // S05-05
  playbackTimerOption: PlaybackTimerOption; // S05-06
  playbackTimerCustomMinutes: number; // S05-06 custom minutes
  sleepReminderOption: 'disabled' | '21:00' | '22:00' | '23:00' | '00:00';
}

export interface QualityGroupSettings {
  mobileNetworkQuality: NetworkQualityMode; // S06-01
  wifiQuality: NetworkQualityMode; // S06-02
  audioQuality: AudioQualityMode; // S06-03
}

export interface PlaybackGroupSettings {
  autoplayNextVideo: boolean; // S07-01
  doubleTapSeekSeconds: number; // S07-02 (5..60 step 5)
  zoomToFitScreen: boolean; // S07-03
  pictureInPictureEnabled: boolean; // S07-04
  autoplayUnderMobileData: boolean;
  autoplayOnVideoPage: boolean;
  autoFullscreenOnVideoPage: boolean;
  singleColumnFeedAutoplay: SingleColumnAutoplayMode;
  homepageAutoplayMode: HomepageAutoplayMode;
  externalAutoPip: boolean;
  internalAutoPip: boolean;
  defaultPipSize: PipSizeOption;
  rememberDanmuStatus: boolean;
  danmuQuickSelect: boolean;
  subtitleFeedbackMode: boolean;
  subtitleRepositioning: boolean;
  gyroscopeRotation: boolean;
  audioDynamicMode: AudioDynamicMode;
  eyeProtectionMode: boolean;
  colorFiltersMode: ColorFilterMode;
  httpsPlaybackEnabled: boolean;
}

export interface DataSavingGroupSettings {
  dataSavingMode: boolean; // S08-01
  reduceSmartDownloadQuality: boolean; // S08-02
  reduceDownloadQuality: boolean; // S08-03
  onlyDownloadOverWifiOrUnrestricted: boolean; // S08-04
  uploadOverWifiOnly: boolean; // S08-05
  mutedPlaybackIfFeedsOverWifiOnly: boolean; // S08-06
  selectQualityForEveryVideo: boolean; // S08-07
  mobileDataUsageReminder: boolean; // S08-08
  reduceVideoQuality: boolean; // S08-09
}

export interface DownloadsGroupSettings {
  downloadQuality: DownloadResolution; // S09-01
  downloadOverWifiOnly: boolean; // S09-02
  recommendedDownloads: boolean; // S09-03
}

export interface LivestreamGroupSettings {
  holdForReview: boolean; // S10-01
  topFansLeaderboard: boolean; // S10-02
  watchTimeXp: boolean; // S10-03
  superchatAndStickerCelebrations: boolean; // S10-04
}

export interface AccessibilityGroupSettings {
  accessibilityPlayer: boolean; // S11-01
  hidePlayerControlsDelay: HideControlsDelay;
}

export interface HelpAndPolicyGroupSettings {
  lastFeedbackSubmittedAt: string;
}

export interface ShortcutBinding {
  action:
    | 'play_pause'
    | 'seek_back'
    | 'seek_forward'
    | 'mute'
    | 'fullscreen'
    | 'theater'
    | 'captions'
    | 'danmaku'
    | 'pip'
    | 'help';
  key: string;
}

export interface AdvancedGroupSettings {
  theme: ThemeMode;
  fontScalePercent: number; // 100 | 115 | 130 | 150
  density: DensityMode;
  accentColor: string;
  surfaceColor: string;
  motionMode: MotionPreference;
  touchTargetSize: TouchTargetSize;
  language: Language;
  alwaysTranslatePosts: boolean;
  contentRegion: string;
  defaultPlaybackSpeed: number;
  loopDefault: 'off' | 'single' | 'playlist';
  audioNormalization: boolean;
  audioEqualizerPreset: 'flat' | 'anime_vocals' | 'bass_boost' | 'concert' | 'night';
  audioEqualizerCustomBands: number[];
  subtitlesAutoEnable: boolean;
  subtitleFontSizePercent: number;
  subtitleBgOpacity: number;
  subtitleBilingualDefault: boolean;
  audioDescriptionPreferred: boolean;
  signLanguageOverlayPreferred: boolean;
  sdhCaptionsPreferred: boolean;
  danmakuDefaultEnabled: boolean;
  danmakuOpacity: number;
  danmakuSpeed: 'slow' | 'normal' | 'fast';
  backgroundPlayback: boolean;
  audioOnlyMode: boolean;
  subscriptionsPrivate: boolean;
  likedVideosPrivate: boolean;
  savedPlaylistsPrivate: boolean;
  readReceiptsEnabled: boolean;
  optOutLeaderboard: boolean;
  parentalPinEnabled: boolean;
  kidsProfileDefaultLimit: 'all' | 'pg13' | 'kids';
  keyboardShortcuts: ShortcutBinding[];
}

export interface DeviceLocalSettings {
  useSdCard: boolean; // S09-04 device-bound
  lastCacheClearedAt: string;
  lastCacheFreedBytes: number;
}

export interface FieldMetaMap {
  [fieldKey: string]: {
    updatedAt: number;
  };
}

export interface SettingsDocumentEnvelope<T = Record<string, any>> {
  id: string;
  uid: string;
  groupId: SettingsGroupId;
  schemaVersion: number;
  data: T;
  _meta: FieldMetaMap;
  updatedAt: string;
}

export interface FullUserSettingsState {
  'account-profile': AccountProfileGroupSettings;
  'time-management': TimeManagementGroupSettings;
  notification: NotificationGroupSettings;
  'message-settings': MessageSettingsGroupSettings;
  'other-settings': OtherSettingsGroupSettings;
  quality: QualityGroupSettings;
  playback: PlaybackGroupSettings;
  'data-saving': DataSavingGroupSettings;
  downloads: DownloadsGroupSettings;
  livestream: LivestreamGroupSettings;
  accessibility: AccessibilityGroupSettings;
  'help-and-policy': HelpAndPolicyGroupSettings;
  advanced: AdvancedGroupSettings;
  device: DeviceLocalSettings;
}

export const DEFAULT_SHORTCUTS: ShortcutBinding[] = [
  { action: 'play_pause', key: 'k' },
  { action: 'seek_back', key: 'j' },
  { action: 'seek_forward', key: 'l' },
  { action: 'mute', key: 'm' },
  { action: 'fullscreen', key: 'f' },
  { action: 'theater', key: 't' },
  { action: 'captions', key: 'c' },
  { action: 'danmaku', key: 'd' },
  { action: 'pip', key: 'i' },
  { action: 'help', key: '?' },
];

export const DEFAULT_SETTINGS_STATE: FullUserSettingsState = {
  'account-profile': {
    avatarUrl: '',
    nickname: 'Tako Otaku',
    nicknameLastChangedAt: '',
    gender: 'prefer_not_to_say',
    dob: '',
    personalSignature: '',
    creatorCertificationStatus: 'unverified',
  },
  'time-management': {
    bedtimeReminderEnabled: false,
    bedtimeStartHour: 22,
    bedtimeStartMinute: 0,
    bedtimeEndHour: 6,
    bedtimeEndMinute: 0,
    breakReminderEnabled: false,
    breakIntervalMinutes: 45,
    shortsFeedLimitEnabled: false,
    shortsFeedLimitMinutes: 30,
  },
  notification: {
    doNotDisturb: true,
    interactionNotification: true,
    interactionLike: true,
    interactionComment: true,
    interactionMention: true,
    followedCreatorsUpdates: true,
    potentiallyInterestingContent: true,
    scheduledDigest: false,
    scheduledDigestTime: '19:00',
    subscriptions: true,
    animeDramaUpdates: true,
    seriesUpdates: true,
    searchContentUpdates: false,
    otherSubscriptionReminders: true,
    recommendedVideos: false,
    recommendedWaysToCreate: false,
    activityOnMyChannel: true,
    activityOnMyComments: true,
    promotionalContentAndOffers: false, // S03-14 MUST default false
    mentions: true,
    productUpdates: true,
    watchOnTv: true,
    disableSoundsAndVibrations: false,
    quietSoundsStart: '22:00',
    quietSoundsEnd: '07:00',
    nowPlaying: true,
    othersReusingMyContent: true,
    uploadServiceNotifications: true,
    valueAddedServiceNotifications: true,
    accountSecurityNotification: true,
    inAppTopBannerReminder: true,
    newBadgesNotification: true,
    postSuggestions: true,
    otherNotifications: true,
  },
  'message-settings': {
    messageNotifications: true,
    directMessagesSmartFilter: true,
    blocklistKeywords: [...DEFAULT_MESSAGE_BLOCKLIST_KEYWORDS],
    blocklistKeywordsEnabled: true,
    repliesAndMentions: 'everyone',
    likesNotification: 'everyone',
    newFollowers: 'recent_notification',
    collapseMentionedUserMessages: false,
    whoCanPostComments: 'everyone',
    whoCanPostOpinion: 'everyone',
    whoCanSendPrivateMessages: 'everyone',
    oneClickAntiHarassment: false,
    reactionManagementEnabled: true,
  },
  'other-settings': {
    imageWatermarkPlacement: 'disabled',
    defaultImageQuality: 'high',
    ipLocationDisplayEnabled: false,
    autoPreparePackagesOnWifi: true,
    clipboardAutoJump: false,
    screenshotQuickSharing: false,
    playbackTimerOption: 'disabled',
    playbackTimerCustomMinutes: 45,
    sleepReminderOption: 'disabled',
  },
  quality: {
    mobileNetworkQuality: 'auto',
    wifiQuality: 'auto',
    audioQuality: 'normal',
  },
  playback: {
    autoplayNextVideo: true,
    doubleTapSeekSeconds: 10,
    zoomToFitScreen: false,
    pictureInPictureEnabled: true,
    autoplayUnderMobileData: false,
    autoplayOnVideoPage: true,
    autoFullscreenOnVideoPage: false,
    singleColumnFeedAutoplay: 'enable',
    homepageAutoplayMode: 'wifi_only',
    externalAutoPip: true,
    internalAutoPip: false,
    defaultPipSize: 'default',
    rememberDanmuStatus: true,
    danmuQuickSelect: true,
    subtitleFeedbackMode: false,
    subtitleRepositioning: false,
    gyroscopeRotation: true,
    audioDynamicMode: 'standard',
    eyeProtectionMode: false,
    colorFiltersMode: 'off',
    httpsPlaybackEnabled: false,
  },
  'data-saving': {
    dataSavingMode: false,
    reduceSmartDownloadQuality: false,
    reduceDownloadQuality: false,
    onlyDownloadOverWifiOrUnrestricted: true,
    uploadOverWifiOnly: false,
    mutedPlaybackIfFeedsOverWifiOnly: false,
    selectQualityForEveryVideo: false,
    mobileDataUsageReminder: true,
    reduceVideoQuality: false,
  },
  downloads: {
    downloadQuality: 720,
    downloadOverWifiOnly: true,
    recommendedDownloads: false,
  },
  livestream: {
    holdForReview: false,
    topFansLeaderboard: true,
    watchTimeXp: true,
    superchatAndStickerCelebrations: true,
  },
  accessibility: {
    accessibilityPlayer: false,
    hidePlayerControlsDelay: 'never',
  },
  'help-and-policy': {
    lastFeedbackSubmittedAt: '',
  },
  advanced: {
    theme: 'dark',
    fontScalePercent: 100,
    density: 'comfortable',
    accentColor: '#38bdf8',
    surfaceColor: '#141824',
    motionMode: 'full',
    touchTargetSize: '44px',
    language: 'en',
    alwaysTranslatePosts: true,
    contentRegion: 'ID',
    defaultPlaybackSpeed: 1,
    loopDefault: 'off',
    audioNormalization: true,
    audioEqualizerPreset: 'flat',
    audioEqualizerCustomBands: [0, 0, 0, 0, 0],
    subtitlesAutoEnable: false,
    subtitleFontSizePercent: 100,
    subtitleBgOpacity: 0.72,
    subtitleBilingualDefault: false,
    audioDescriptionPreferred: false,
    signLanguageOverlayPreferred: false,
    sdhCaptionsPreferred: false,
    danmakuDefaultEnabled: true,
    danmakuOpacity: 0.85,
    danmakuSpeed: 'normal',
    backgroundPlayback: false,
    audioOnlyMode: false,
    subscriptionsPrivate: false,
    likedVideosPrivate: false,
    savedPlaylistsPrivate: false,
    readReceiptsEnabled: true,
    optOutLeaderboard: false,
    parentalPinEnabled: false,
    kidsProfileDefaultLimit: 'kids',
    keyboardShortcuts: DEFAULT_SHORTCUTS.map((s) => ({ ...s })),
  },
  device: {
    useSdCard: false,
    lastCacheClearedAt: '',
    lastCacheFreedBytes: 0,
  },
};

export type ControlKind =
  | 'profile_avatar'
  | 'profile_text'
  | 'profile_radio'
  | 'profile_date'
  | 'profile_multiline'
  | 'profile_readonly_copy'
  | 'profile_qrcode'
  | 'chart'
  | 'toggle'
  | 'toggle_with_config'
  | 'action_link'
  | 'submenu_chips'
  | 'radio'
  | 'submenu_radio'
  | 'submenu_anti_harassment'
  | 'submenu_blocklist'
  | 'action_dialog'
  | 'slider'
  | 'select'
  | 'storage_bar'
  | 'route_link'
  | 'feedback_form'
  | 'about_dialog';

export interface ChecklistSettingItem {
  id: string; // e.g. 'S01-01'
  groupId: SketchCategorySlug;
  fieldKey?: string;
  orderIndex: number; // 1-based within group
  labelEn: string;
  labelId: string;
  descriptionEn: string;
  descriptionId: string;
  controlKind: ControlKind;
  deviceBound?: boolean;
  submenuGroupLabelEn?: string;
  defaultValueText: string;
  wiredTargets: string[];
  keywords: string[];
}

export interface SketchCategoryMeta {
  slug: SketchCategorySlug;
  number: number; // 1..12 exact sketch order
  titleEn: string;
  titleId: string;
  iconName: string;
}

export const SKETCH_CATEGORIES: SketchCategoryMeta[] = [
  { slug: 'account-profile', number: 1, titleEn: enSeed.settingsSchema.categories['account-profile'], titleId: 'Profil Akun', iconName: 'User' },
  { slug: 'time-management', number: 2, titleEn: enSeed.settingsSchema.categories['time-management'], titleId: 'Manajemen Waktu', iconName: 'Clock' },
  { slug: 'notification', number: 3, titleEn: enSeed.settingsSchema.categories['notification'], titleId: 'Notifikasi', iconName: 'Bell' },
  { slug: 'message-settings', number: 4, titleEn: enSeed.settingsSchema.categories['message-settings'], titleId: 'Pengaturan Pesan', iconName: 'MessageSquare' },
  { slug: 'other-settings', number: 5, titleEn: enSeed.settingsSchema.categories['other-settings'], titleId: 'Pengaturan Lainnya', iconName: 'SlidersHorizontal' },
  { slug: 'quality', number: 6, titleEn: enSeed.settingsSchema.categories['quality'], titleId: 'Kualitas', iconName: 'Sparkles' },
  { slug: 'playback', number: 7, titleEn: enSeed.settingsSchema.categories['playback'], titleId: 'Pemutaran', iconName: 'Play' },
  { slug: 'data-saving', number: 8, titleEn: enSeed.settingsSchema.categories['data-saving'], titleId: 'Hemat Kuota', iconName: 'Wifi' },
  { slug: 'downloads', number: 9, titleEn: enSeed.settingsSchema.categories['downloads'], titleId: 'Download', iconName: 'Download' },
  { slug: 'livestream', number: 10, titleEn: enSeed.settingsSchema.categories['livestream'], titleId: 'Siaran Langsung', iconName: 'Radio' },
  { slug: 'accessibility', number: 11, titleEn: enSeed.settingsSchema.categories['accessibility'], titleId: 'Aksesibilitas', iconName: 'Accessibility' },
  { slug: 'help-and-policy', number: 12, titleEn: enSeed.settingsSchema.categories['help-and-policy'], titleId: 'Bantuan & Kebijakan', iconName: 'HelpCircle' },
];

export const CHECKLIST_ITEMS: ChecklistSettingItem[] = [
  // Category 1: Account Profile (7)
  {
    id: 'S01-01',
    groupId: 'account-profile',
    fieldKey: 'avatarUrl',
    orderIndex: 1,
    labelEn: enSeed.settingsSchema.checklist['S01-01'].label,
    labelId: 'Avatar',
    descriptionEn: enSeed.settingsSchema.checklist['S01-01'].description,
    descriptionId: 'Unggah, potong persegi, atau hapus foto profil (maks 5 MB JPG/PNG/WebP).',
    controlKind: 'profile_avatar',
    defaultValueText: 'User avatar',
    wiredTargets: ['authService.updateProfile', 'ProfilePage', 'Header'],
    keywords: ['avatar', 'photo', 'crop', 'foto profil'],
  },
  {
    id: 'S01-02',
    groupId: 'account-profile',
    fieldKey: 'nickname',
    orderIndex: 2,
    labelEn: enSeed.settingsSchema.checklist['S01-02'].label,
    labelId: 'Nama Panggilan',
    descriptionEn: enSeed.settingsSchema.checklist['S01-02'].description,
    descriptionId: '2–24 karakter, filter kata kasar, jeda 7 hari antar perubahan.',
    controlKind: 'profile_text',
    defaultValueText: 'Tako Otaku',
    wiredTargets: ['authService.updateProfile', 'Header', 'WatchPage', 'ChannelDetailPage'],
    keywords: ['nickname', 'display name', 'nama panggilan'],
  },
  {
    id: 'S01-03',
    groupId: 'account-profile',
    fieldKey: 'gender',
    orderIndex: 3,
    labelEn: enSeed.settingsSchema.checklist['S01-03'].label,
    labelId: 'Jenis Kelamin',
    descriptionEn: enSeed.settingsSchema.checklist['S01-03'].description,
    descriptionId: 'Pilih Laki-laki, Perempuan, Non-biner, atau Memilih tidak menyebutkan.',
    controlKind: 'profile_radio',
    defaultValueText: 'Prefer not to say',
    wiredTargets: ['settingsService', 'user_settings'],
    keywords: ['gender', 'jenis kelamin'],
  },
  {
    id: 'S01-04',
    groupId: 'account-profile',
    fieldKey: 'dob',
    orderIndex: 4,
    labelEn: enSeed.settingsSchema.checklist['S01-04'].label,
    labelId: 'Tanggal Lahir',
    descriptionEn: enSeed.settingsSchema.checklist['S01-04'].description,
    descriptionId: 'Pemilih tanggal aksesibel; tanpa tanggal masa depan; konfirmasi saat ubah.',
    controlKind: 'profile_date',
    defaultValueText: 'Unset',
    wiredTargets: ['settingsService', 'AuthUser.dob', 'Age-gating check'],
    keywords: ['dob', 'birthday', 'date of birth', 'tanggal lahir'],
  },
  {
    id: 'S01-05',
    groupId: 'account-profile',
    fieldKey: 'personalSignature',
    orderIndex: 5,
    labelEn: enSeed.settingsSchema.checklist['S01-05'].label,
    labelId: 'Tanda Tangan Pribadi',
    descriptionEn: enSeed.settingsSchema.checklist['S01-05'].description,
    descriptionId: 'Bio multibaris hingga 120 karakter dengan penghitung langsung.',
    controlKind: 'profile_multiline',
    defaultValueText: 'Empty',
    wiredTargets: ['authService.updateProfile', 'ProfilePage', 'ChannelDetailPage'],
    keywords: ['signature', 'bio', 'tanda tangan'],
  },
  {
    id: 'S01-06',
    groupId: 'account-profile',
    orderIndex: 6,
    labelEn: enSeed.settingsSchema.checklist['S01-06'].label,
    labelId: 'UID (Identifikasi Unik)',
    descriptionEn: enSeed.settingsSchema.checklist['S01-06'].description,
    descriptionId: 'ID akun baca-saja dengan tombol salin satu ketuk.',
    controlKind: 'profile_readonly_copy',
    defaultValueText: 'Account UID',
    wiredTargets: ['authService.getCurrentUser', 'clipboard'],
    keywords: ['uid', 'user id', 'copy uid'],
  },
  {
    id: 'S01-07',
    groupId: 'account-profile',
    orderIndex: 7,
    labelEn: enSeed.settingsSchema.checklist['S01-07'].label,
    labelId: 'Kode QR Profil',
    descriptionEn: enSeed.settingsSchema.checklist['S01-07'].description,
    descriptionId: 'Kode QR profil offline dengan simpan gambar, bagikan, dan salin tautan.',
    controlKind: 'profile_qrcode',
    defaultValueText: 'Generated offline',
    wiredTargets: ['qrSvg', 'ChannelDetailPage'],
    keywords: ['qr', 'qr code', 'kode qr', 'share profile'],
  },

  // Category 2: Time Management (4)
  {
    id: 'S02-01',
    groupId: 'time-management',
    orderIndex: 1,
    labelEn: enSeed.settingsSchema.checklist['S02-01'].label,
    labelId: 'Statistik Grafik',
    descriptionEn: enSeed.settingsSchema.checklist['S02-01'].description,
    descriptionId: 'Grafik waktu tonton harian, mingguan, bulanan dengan tabel aksesibel.',
    controlKind: 'chart',
    defaultValueText: 'Live watch metrics',
    wiredTargets: ['wellbeingService.getWellbeingDashboardSummary', 'WellbeingDashboardPage'],
    keywords: ['graph', 'statistic', 'chart', 'watch time', 'grafik'],
  },
  {
    id: 'S02-02',
    groupId: 'time-management',
    fieldKey: 'bedtimeReminderEnabled',
    orderIndex: 2,
    labelEn: enSeed.settingsSchema.checklist['S02-02'].label,
    labelId: 'Ingatkan saat waktu tidur',
    descriptionEn: enSeed.settingsSchema.checklist['S02-02'].description,
    descriptionId: 'Pengingat halus saat jadwal tidur dengan tunda 10 menit dan tutup.',
    controlKind: 'toggle_with_config',
    defaultValueText: 'OFF (22:00 - 06:00)',
    wiredTargets: ['wellbeingService', 'AppShell'],
    keywords: ['bedtime', 'sleep', 'waktu tidur'],
  },
  {
    id: 'S02-03',
    groupId: 'time-management',
    fieldKey: 'breakReminderEnabled',
    orderIndex: 3,
    labelEn: enSeed.settingsSchema.checklist['S02-03'].label,
    labelId: 'Ingatkan untuk beristirahat',
    descriptionEn: enSeed.settingsSchema.checklist['S02-03'].description,
    descriptionId: 'Menjeda pemutaran pada interval pilihan (15–90 mnt) dengan Lanjut atau Tutup.',
    controlKind: 'toggle_with_config',
    defaultValueText: 'OFF (45 min)',
    wiredTargets: ['wellbeingService', 'AppShell', 'WatchPage'],
    keywords: ['break', 'rest', 'istirahat'],
  },
  {
    id: 'S02-04',
    groupId: 'time-management',
    fieldKey: 'shortsFeedLimitEnabled',
    orderIndex: 4,
    labelEn: enSeed.settingsSchema.checklist['S02-04'].label,
    labelId: 'Batas Feed Shorts',
    descriptionEn: enSeed.settingsSchema.checklist['S02-04'].description,
    descriptionId: 'Menampilkan kartu berhenti Tako saat batas harian Shorts tercapai.',
    controlKind: 'toggle_with_config',
    defaultValueText: 'OFF (30 min)',
    wiredTargets: ['ShortsPage', 'AppShell', 'wellbeingService'],
    keywords: ['shorts limit', 'batas shorts', 'daily limit'],
  },

  // Category 3: Notification (24 — A-ORD-01: Master Switch MUST be row 1!)
  {
    id: 'S03-01',
    groupId: 'notification',
    orderIndex: 1,
    labelEn: enSeed.settingsSchema.checklist['S03-01'].label,
    labelId: 'Sakelar Utama',
    descriptionEn: enSeed.settingsSchema.checklist['S03-01'].description,
    descriptionId: 'Membuka pengaturan izin notifikasi perangkat atau browser.',
    controlKind: 'action_link',
    deviceBound: true,
    defaultValueText: 'Device setting',
    wiredTargets: ['AndroidPermission.openNotificationSettings', 'Notification.requestPermission'],
    keywords: ['master switch', 'device notification', 'sakelar utama'],
  },
  {
    id: 'S03-02',
    groupId: 'notification',
    fieldKey: 'doNotDisturb',
    orderIndex: 2,
    labelEn: enSeed.settingsSchema.checklist['S03-02'].label,
    labelId: 'Jangan Ganggu',
    descriptionEn: enSeed.settingsSchema.checklist['S03-02'].description,
    descriptionId: 'Membisukan notifikasi non-kritis namun menjaga peringatan keamanan tetap aktif.',
    controlKind: 'toggle',
    defaultValueText: 'ON',
    wiredTargets: ['notificationDigestService', 'useAppStore'],
    keywords: ['dnd', 'do not disturb', 'jangan ganggu'],
  },
  {
    id: 'S03-03',
    groupId: 'notification',
    fieldKey: 'interactionNotification',
    orderIndex: 3,
    labelEn: enSeed.settingsSchema.checklist['S03-03'].label,
    labelId: 'Notifikasi Interaksi [suka, komentar, @]',
    descriptionEn: enSeed.settingsSchema.checklist['S03-03'].description,
    descriptionId: 'Terima notifikasi saat pengguna menyukai, berkomentar, atau menyebut Anda.',
    controlKind: 'toggle',
    defaultValueText: 'ON',
    wiredTargets: ['notificationDigestService'],
    keywords: ['interaction', 'like', 'comment', 'interaksi'],
  },
  {
    id: 'S03-04',
    groupId: 'notification',
    fieldKey: 'scheduledDigest',
    orderIndex: 4,
    labelEn: enSeed.settingsSchema.checklist['S03-04'].label,
    labelId: 'Ringkasan Terjadwal',
    descriptionEn: enSeed.settingsSchema.checklist['S03-04'].description,
    descriptionId: 'Gabungkan pembaruan ke dalam ringkasan notifikasi terjadwal.',
    controlKind: 'toggle',
    defaultValueText: 'OFF',
    wiredTargets: ['notificationDigestService'],
    keywords: ['digest', 'scheduled', 'ringkasan'],
  },
  {
    id: 'S03-05',
    groupId: 'notification',
    fieldKey: 'subscriptions',
    orderIndex: 5,
    labelEn: enSeed.settingsSchema.checklist['S03-05'].label,
    labelId: 'Langganan',
    descriptionEn: enSeed.settingsSchema.checklist['S03-05'].description,
    descriptionId: 'Beri tahu saat kreator langganan mengunggah video atau premiere baru.',
    controlKind: 'toggle',
    defaultValueText: 'ON',
    wiredTargets: ['notificationDigestService'],
    keywords: ['subscriptions', 'langganan', 'following'],
  },
  {
    id: 'S03-06',
    groupId: 'notification',
    fieldKey: 'animeDramaUpdates',
    orderIndex: 6,
    labelEn: enSeed.settingsSchema.checklist['S03-06'].label,
    labelId: 'Pengingat Update Anime/Drama',
    descriptionEn: enSeed.settingsSchema.checklist['S03-06'].description,
    descriptionId: 'Beri tahu saat episode baru anime atau drama yang diikuti tayang.',
    controlKind: 'toggle',
    defaultValueText: 'ON',
    wiredTargets: ['seriesService', 'notificationDigestService'],
    keywords: ['anime', 'drama', 'update'],
  },
  {
    id: 'S03-07',
    groupId: 'notification',
    fieldKey: 'seriesUpdates',
    orderIndex: 7,
    labelEn: enSeed.settingsSchema.checklist['S03-07'].label,
    labelId: 'Pengingat Update Serial',
    descriptionEn: enSeed.settingsSchema.checklist['S03-07'].description,
    descriptionId: 'Beri tahu saat ada episode atau musim baru untuk serial yang diikuti.',
    controlKind: 'toggle',
    defaultValueText: 'ON',
    wiredTargets: ['seriesService'],
    keywords: ['series', 'serial', 'episode'],
  },
  {
    id: 'S03-08',
    groupId: 'notification',
    fieldKey: 'searchContentUpdates',
    orderIndex: 8,
    labelEn: enSeed.settingsSchema.checklist['S03-08'].label,
    labelId: 'Pengingat Update Konten Pencarian',
    descriptionEn: enSeed.settingsSchema.checklist['S03-08'].description,
    descriptionId: 'Peringatan untuk topik pencarian tersimpan dan unggahan baru yang cocok.',
    controlKind: 'toggle',
    defaultValueText: 'OFF',
    wiredTargets: ['notificationDigestService'],
    keywords: ['search', 'pencarian', 'topic'],
  },
  {
    id: 'S03-09',
    groupId: 'notification',
    fieldKey: 'otherSubscriptionReminders',
    orderIndex: 9,
    labelEn: enSeed.settingsSchema.checklist['S03-09'].label,
    labelId: 'Pengingat Langganan/Terjadwal Lainnya',
    descriptionEn: enSeed.settingsSchema.checklist['S03-09'].description,
    descriptionId: 'Pengingat tambahan dari kanal yang diikuti dan penayangan perdana.',
    controlKind: 'toggle',
    defaultValueText: 'ON',
    wiredTargets: ['notificationDigestService'],
    keywords: ['scheduled', 'premiere', 'reminders'],
  },
  {
    id: 'S03-10',
    groupId: 'notification',
    fieldKey: 'recommendedVideos',
    orderIndex: 10,
    labelEn: enSeed.settingsSchema.checklist['S03-10'].label,
    labelId: 'Video yang Direkomendasikan',
    descriptionEn: enSeed.settingsSchema.checklist['S03-10'].description,
    descriptionId: 'Rekomendasi video pilihan sesuai minat tontonan Anda.',
    controlKind: 'toggle',
    defaultValueText: 'OFF',
    wiredTargets: ['notificationDigestService'],
    keywords: ['recommended', 'rekomendasi'],
  },
  {
    id: 'S03-11',
    groupId: 'notification',
    fieldKey: 'recommendedWaysToCreate',
    orderIndex: 11,
    labelEn: enSeed.settingsSchema.checklist['S03-11'].label,
    labelId: 'Cara yang Direkomendasikan untuk Berkreasi',
    descriptionEn: enSeed.settingsSchema.checklist['S03-11'].description,
    descriptionId: 'Inspirasi kreator, templat tren, dan tantangan remix.',
    controlKind: 'toggle',
    defaultValueText: 'OFF',
    wiredTargets: ['notificationDigestService', 'StudioPage'],
    keywords: ['create', 'creator', 'berkreasi'],
  },
  {
    id: 'S03-12',
    groupId: 'notification',
    fieldKey: 'activityOnMyChannel',
    orderIndex: 12,
    labelEn: enSeed.settingsSchema.checklist['S03-12'].label,
    labelId: 'Aktivitas di Channel Saya',
    descriptionEn: enSeed.settingsSchema.checklist['S03-12'].description,
    descriptionId: 'Pencapaian pengikut, interaksi komunitas, dan sebutan kanal.',
    controlKind: 'toggle',
    defaultValueText: 'ON',
    wiredTargets: ['notificationDigestService'],
    keywords: ['channel', 'activity', 'aktivitas'],
  },
  {
    id: 'S03-13',
    groupId: 'notification',
    fieldKey: 'activityOnMyComments',
    orderIndex: 13,
    labelEn: enSeed.settingsSchema.checklist['S03-13'].label,
    labelId: 'Aktivitas di Komentar Saya',
    descriptionEn: enSeed.settingsSchema.checklist['S03-13'].description,
    descriptionId: 'Balasan, hati kreator, dan suka pada komentar yang Anda tulis.',
    controlKind: 'toggle',
    defaultValueText: 'ON',
    wiredTargets: ['notificationDigestService', 'videoService'],
    keywords: ['comments', 'komentar', 'replies'],
  },
  {
    id: 'S03-14',
    groupId: 'notification',
    fieldKey: 'promotionalContentAndOffers',
    orderIndex: 14,
    labelEn: enSeed.settingsSchema.checklist['S03-14'].label,
    labelId: 'Konten Promosi dan Penawaran',
    descriptionEn: enSeed.settingsSchema.checklist['S03-14'].description,
    descriptionId: 'Pengumuman opsional untuk acara musiman dan kampanye unggulan.',
    controlKind: 'toggle',
    defaultValueText: 'OFF',
    wiredTargets: ['notificationDigestService'],
    keywords: ['promo', 'offers', 'promosi'],
  },
  {
    id: 'S03-15',
    groupId: 'notification',
    fieldKey: 'mentions',
    orderIndex: 15,
    labelEn: enSeed.settingsSchema.checklist['S03-15'].label,
    labelId: 'Sebutan',
    descriptionEn: enSeed.settingsSchema.checklist['S03-15'].description,
    descriptionId: 'Beri tahu saat pengguna atau kreator lain menyebut @handle Anda.',
    controlKind: 'toggle',
    defaultValueText: 'ON',
    wiredTargets: ['notificationDigestService'],
    keywords: ['mentions', 'sebutan', '@'],
  },
  {
    id: 'S03-16',
    groupId: 'notification',
    fieldKey: 'productUpdates',
    orderIndex: 16,
    labelEn: enSeed.settingsSchema.checklist['S03-16'].label,
    labelId: 'Pembaruan Produk',
    descriptionEn: enSeed.settingsSchema.checklist['S03-16'].description,
    descriptionId: 'Rilis fitur baru, peningkatan aplikasi, dan pengumuman platform.',
    controlKind: 'toggle',
    defaultValueText: 'ON',
    wiredTargets: ['notificationDigestService'],
    keywords: ['product updates', 'changelog', 'pembaruan'],
  },
  {
    id: 'S03-17',
    groupId: 'notification',
    fieldKey: 'watchOnTv',
    orderIndex: 17,
    labelEn: enSeed.settingsSchema.checklist['S03-17'].label,
    labelId: 'Tonton di TV',
    descriptionEn: enSeed.settingsSchema.checklist['S03-17'].description,
    descriptionId: 'Notifikasi saat melakukan cast atau terhubung dengan perangkat Smart TV.',
    controlKind: 'toggle',
    defaultValueText: 'ON',
    wiredTargets: ['WatchPage'],
    keywords: ['tv', 'cast', 'remote'],
  },
  {
    id: 'S03-18',
    groupId: 'notification',
    fieldKey: 'disableSoundsAndVibrations',
    orderIndex: 18,
    labelEn: enSeed.settingsSchema.checklist['S03-18'].label,
    labelId: 'Nonaktifkan Suara & Getar',
    descriptionEn: enSeed.settingsSchema.checklist['S03-18'].description,
    descriptionId: 'Tampilkan notifikasi senyap tanpa suara atau getaran.',
    controlKind: 'toggle',
    defaultValueText: 'OFF',
    wiredTargets: ['soundManager', 'NotificationsPage'],
    keywords: ['sounds', 'vibrations', 'silent', 'getar'],
  },
  {
    id: 'S03-19',
    groupId: 'notification',
    fieldKey: 'nowPlaying',
    orderIndex: 19,
    labelEn: enSeed.settingsSchema.checklist['S03-19'].label,
    labelId: 'Sedang Diputar',
    descriptionEn: enSeed.settingsSchema.checklist['S03-19'].description,
    descriptionId: 'Tampilkan kontrol media saat pemutaran di latar belakang.',
    controlKind: 'toggle',
    defaultValueText: 'ON',
    wiredTargets: ['WatchPage'],
    keywords: ['now playing', 'media control', 'sedang diputar'],
  },
  {
    id: 'S03-20',
    groupId: 'notification',
    fieldKey: 'othersReusingMyContent',
    orderIndex: 20,
    labelEn: enSeed.settingsSchema.checklist['S03-20'].label,
    labelId: 'Orang Lain Menggunakan Ulang Konten Saya',
    descriptionEn: enSeed.settingsSchema.checklist['S03-20'].description,
    descriptionId: 'Beri tahu saat pengguna membuat klip, reaksi, atau duet dari video Anda.',
    controlKind: 'toggle',
    defaultValueText: 'ON',
    wiredTargets: ['duetService', 'powerToolsService'],
    keywords: ['reuse', 'duet', 'clip', 'remix'],
  },
  {
    id: 'S03-21',
    groupId: 'notification',
    fieldKey: 'uploadServiceNotifications',
    orderIndex: 21,
    labelEn: enSeed.settingsSchema.checklist['S03-21'].label,
    labelId: 'Notifikasi Layanan Unggahan',
    descriptionEn: enSeed.settingsSchema.checklist['S03-21'].description,
    descriptionId: 'Peringatan saat unggahan selesai, encoding siap, dan hasil QA.',
    controlKind: 'toggle',
    defaultValueText: 'ON',
    wiredTargets: ['StudioPage', 'UploadQueueManager'],
    keywords: ['upload', 'unggulan', 'encoding'],
  },
  {
    id: 'S03-22',
    groupId: 'notification',
    fieldKey: 'valueAddedServiceNotifications',
    orderIndex: 22,
    labelEn: enSeed.settingsSchema.checklist['S03-22'].label,
    labelId: 'Notifikasi Layanan Nilai Tambah',
    descriptionEn: enSeed.settingsSchema.checklist['S03-22'].description,
    descriptionId: 'Lencana kreator, hadiah misi musiman, dan info koin virtual.',
    controlKind: 'toggle',
    defaultValueText: 'ON',
    wiredTargets: ['gamificationService'],
    keywords: ['value-added', 'rewards', 'badges'],
  },
  {
    id: 'S03-23',
    groupId: 'notification',
    fieldKey: 'accountSecurityNotification',
    orderIndex: 23,
    labelEn: enSeed.settingsSchema.checklist['S03-23'].label,
    labelId: 'Notifikasi Keamanan Akun',
    descriptionEn: enSeed.settingsSchema.checklist['S03-23'].description,
    descriptionId: 'Peringatan kritis untuk login perangkat baru, ubah sandi/PIN, dan MFA.',
    controlKind: 'toggle',
    defaultValueText: 'ON',
    wiredTargets: ['securityService', 'notificationDigestService'],
    keywords: ['security', 'keamanan', 'alert', 'login'],
  },
  {
    id: 'S03-24',
    groupId: 'notification',
    fieldKey: 'inAppTopBannerReminder',
    orderIndex: 24,
    labelEn: enSeed.settingsSchema.checklist['S03-24'].label,
    labelId: 'Pengingat Banner Atas Dalam Aplikasi',
    descriptionEn: enSeed.settingsSchema.checklist['S03-24'].description,
    descriptionId: 'Tampilkan banner notifikasi di bagian atas saat menjelajah KuroTube.',
    controlKind: 'toggle',
    defaultValueText: 'ON',
    wiredTargets: ['useToastStore', 'AppShell'],
    keywords: ['banner', 'toast', 'in-app'],
  },

  // Category 4: Message Settings (9)
  {
    id: 'S04-01',
    groupId: 'message-settings',
    fieldKey: 'messageNotifications',
    orderIndex: 1,
    labelEn: enSeed.settingsSchema.checklist['S04-01'].label,
    labelId: 'Notifikasi Pesan',
    descriptionEn: enSeed.settingsSchema.checklist['S04-01'].description,
    descriptionId: 'Aktifkan atau bisukan notifikasi pesan langsung dan ruang obrolan.',
    controlKind: 'toggle',
    defaultValueText: 'ON',
    wiredTargets: ['socialService', 'MessagesPage'],
    keywords: ['message notification', 'dm alert', 'notifikasi pesan'],
  },
  {
    id: 'S04-02',
    groupId: 'message-settings',
    fieldKey: 'directMessagesSmartFilter',
    orderIndex: 2,
    labelEn: enSeed.settingsSchema.checklist['S04-02'].label,
    labelId: 'Filter Cerdas Pesan Langsung',
    descriptionEn: enSeed.settingsSchema.checklist['S04-02'].description,
    descriptionId: 'Saring spam, tautan mencurigakan, dan pesan beruntun dari pengirim tak dikenal.',
    controlKind: 'toggle',
    defaultValueText: 'ON',
    wiredTargets: ['socialService.sendDirectMessage', 'MessagesPage'],
    keywords: ['smart filter', 'spam filter', 'direct messages'],
  },
  {
    id: 'S04-03',
    groupId: 'message-settings',
    fieldKey: 'blocklistKeywords',
    orderIndex: 3,
    labelEn: enSeed.settingsSchema.checklist['S04-03'].label,
    labelId: 'Kelola Kata Kunci Blokir Pesan Default',
    descriptionEn: enSeed.settingsSchema.checklist['S04-03'].description,
    descriptionId: 'Tambah, aktif/nonaktifkan, hapus, atau reset kata kunci penyaring pesan.',
    controlKind: 'submenu_chips',
    defaultValueText: 'Default list enabled',
    wiredTargets: ['socialService', 'MessagesPage', 'CommentsSection'],
    keywords: ['keywords', 'blocklist', 'kata kunci', 'filter'],
  },
  {
    id: 'S04-04',
    groupId: 'message-settings',
    fieldKey: 'repliesAndMentions',
    orderIndex: 4,
    labelEn: enSeed.settingsSchema.checklist['S04-04'].label,
    labelId: 'Balasan & @',
    descriptionEn: enSeed.settingsSchema.checklist['S04-04'].description,
    descriptionId: 'Pilih siapa yang dapat memicu notifikasi balasan dan @sebutan.',
    controlKind: 'radio',
    defaultValueText: 'Everyone',
    wiredTargets: ['policy.ts', 'videoService.addComment'],
    keywords: ['replies', '@', 'mentions', 'balasan'],
  },
  {
    id: 'S04-05',
    groupId: 'message-settings',
    fieldKey: 'likesNotification',
    orderIndex: 5,
    labelEn: enSeed.settingsSchema.checklist['S04-05'].label,
    labelId: 'Suka',
    descriptionEn: enSeed.settingsSchema.checklist['S04-05'].description,
    descriptionId: 'Pilih siapa yang memicu notifikasi suka pada video dan komentar Anda.',
    controlKind: 'radio',
    defaultValueText: 'Everyone',
    wiredTargets: ['policy.ts', 'videoService'],
    keywords: ['likes', 'suka', 'reactions'],
  },
  {
    id: 'S04-06',
    groupId: 'message-settings',
    fieldKey: 'newFollowers',
    orderIndex: 6,
    labelEn: enSeed.settingsSchema.checklist['S04-06'].label,
    labelId: 'Pengikut Baru',
    descriptionEn: enSeed.settingsSchema.checklist['S04-06'].description,
    descriptionId: 'Notifikasi Terbaru, Tidak Pernah, atau Ingatkan Saya untuk pengikut baru.',
    controlKind: 'radio',
    defaultValueText: 'Recent Notification',
    wiredTargets: ['notificationDigestService', 'videoService'],
    keywords: ['followers', 'pengikut baru'],
  },
  {
    id: 'S04-07',
    groupId: 'message-settings',
    fieldKey: 'collapseMentionedUserMessages',
    orderIndex: 7,
    labelEn: enSeed.settingsSchema.checklist['S04-07'].label,
    labelId: 'Ciutkan Pesan Pengguna yang Disebut',
    descriptionEn: enSeed.settingsSchema.checklist['S04-07'].description,
    descriptionId: 'Ciutkan pesan berutas dengan banyak sebutan menjadi pratinjau ringkas.',
    controlKind: 'toggle',
    defaultValueText: 'OFF',
    wiredTargets: ['MessagesPage'],
    keywords: ['collapse', 'ciutkan', 'mentioned'],
  },
  {
    id: 'S04-08',
    groupId: 'message-settings',
    orderIndex: 8,
    labelEn: enSeed.settingsSchema.checklist['S04-08'].label,
    labelId: 'Manajemen Daftar Blokir',
    descriptionEn: enSeed.settingsSchema.checklist['S04-08'].description,
    descriptionId: 'Lihat dan buka blokir pengguna; tersinkron langsung dengan Privasi.',
    controlKind: 'submenu_blocklist',
    defaultValueText: 'Manage list',
    wiredTargets: ['socialService.getBlockedUserDocs', 'policy.ts'],
    keywords: ['blocklist', 'blocked users', 'daftar blokir'],
  },
  {
    id: 'S04-09',
    groupId: 'message-settings',
    orderIndex: 9,
    labelEn: enSeed.settingsSchema.checklist['S04-09'].label,
    labelId: 'Perlindungan Anti-Pelecehan',
    descriptionEn: enSeed.settingsSchema.checklist['S04-09'].description,
    descriptionId: 'Batasi secara terpisah siapa yang dapat berkomentar, beropini, atau mengirim DM.',
    controlKind: 'submenu_anti_harassment',
    defaultValueText: 'Everyone / Everyone / Everyone',
    wiredTargets: ['policy.ts', 'videoService', 'socialService', 'WatchPage', 'MessagesPage'],
    keywords: ['anti-harassment', 'harassment', 'comments', 'opinion', 'private messages'],
  },

  // Category 5: Other Settings (6)
  {
    id: 'S05-01',
    groupId: 'other-settings',
    orderIndex: 1,
    labelEn: enSeed.settingsSchema.checklist['S05-01'].label,
    labelId: 'Bersihkan Ruang Penyimpanan',
    descriptionEn: enSeed.settingsSchema.checklist['S05-01'].description,
    descriptionId: 'Bersihkan cache dan data sementara tanpa menghapus unduhan atau akun.',
    controlKind: 'action_dialog',
    deviceBound: true,
    defaultValueText: 'Action',
    wiredTargets: ['caches API', 'settingsService.clearAppCache'],
    keywords: ['clear cache', 'storage', 'bersihkan', 'memori'],
  },
  {
    id: 'S05-02',
    groupId: 'other-settings',
    fieldKey: 'imageWatermarkPlacement',
    orderIndex: 2,
    labelEn: enSeed.settingsSchema.checklist['S05-02'].label,
    labelId: 'Pengaturan Tanda Air Gambar',
    descriptionEn: enSeed.settingsSchema.checklist['S05-02'].description,
    descriptionId: 'Pilih Nonaktif, Tengah Gambar, atau Kanan Bawah untuk gambar yang diekspor.',
    controlKind: 'radio',
    defaultValueText: 'Disabled',
    wiredTargets: ['watermarkHelper', 'wellbeingService'],
    keywords: ['watermark', 'tanda air', 'export'],
  },
  {
    id: 'S05-03',
    groupId: 'other-settings',
    fieldKey: 'autoPreparePackagesOnWifi',
    orderIndex: 3,
    labelEn: enSeed.settingsSchema.checklist['S05-03'].label,
    labelId: 'Siapkan Paket Pembaruan Otomatis di Wi-Fi',
    descriptionEn: enSeed.settingsSchema.checklist['S05-03'].description,
    descriptionId: 'Siapkan pembaruan aplikasi otomatis hanya saat terhubung Wi-Fi.',
    controlKind: 'toggle',
    defaultValueText: 'ON',
    wiredTargets: ['sw.js', 'settingsService'],
    keywords: ['update package', 'wifi', 'pembaruan'],
  },
  {
    id: 'S05-04',
    groupId: 'other-settings',
    fieldKey: 'clipboardAutoJump',
    orderIndex: 4,
    labelEn: enSeed.settingsSchema.checklist['S05-04'].label,
    labelId: 'Lompat Otomatis Papan Klip',
    descriptionEn: enSeed.settingsSchema.checklist['S05-04'].description,
    descriptionId: 'Tampilkan prompt konfirmasi saat tautan KuroTube terdeteksi atas tindakan Anda.',
    controlKind: 'toggle',
    defaultValueText: 'OFF',
    wiredTargets: ['AppShell'],
    keywords: ['clipboard', 'auto-jump', 'papan klip'],
  },
  {
    id: 'S05-05',
    groupId: 'other-settings',
    fieldKey: 'screenshotQuickSharing',
    orderIndex: 5,
    labelEn: enSeed.settingsSchema.checklist['S05-05'].label,
    labelId: 'Berbagi Cepat Tangkapan Layar',
    descriptionEn: enSeed.settingsSchema.checklist['S05-05'].description,
    descriptionId: 'Tombol berbagi cepat setelah tangkap layar pemutar (mematuhi Samaran/Brankas).',
    controlKind: 'toggle',
    defaultValueText: 'OFF',
    wiredTargets: ['WatchPage', 'privacyVaultService'],
    keywords: ['screenshot', 'quick sharing', 'tangkapan layar'],
  },
  {
    id: 'S05-06',
    groupId: 'other-settings',
    fieldKey: 'playbackTimerOption',
    orderIndex: 6,
    labelEn: enSeed.settingsSchema.checklist['S05-06'].label,
    labelId: 'Pengatur Waktu Tidur',
    descriptionEn: enSeed.settingsSchema.checklist['S05-06'].description,
    descriptionId: 'Jeda pemutaran otomatis setelah Nonaktif, 15, 30, 60, 120 mnt, atau Kustom.',
    controlKind: 'radio',
    defaultValueText: 'Disabled',
    wiredTargets: ['WatchPage', 'AppShell'],
    keywords: ['timer', 'sleep timer', 'pengatur waktu'],
  },

  // Category 6: Quality (3)
  {
    id: 'S06-01',
    groupId: 'quality',
    fieldKey: 'mobileNetworkQuality',
    orderIndex: 1,
    labelEn: enSeed.settingsSchema.checklist['S06-01'].label,
    labelId: 'Kualitas Video di Jaringan Seluler',
    descriptionEn: enSeed.settingsSchema.checklist['S06-01'].description,
    descriptionId: 'Otomatis (Disarankan), Kualitas Gambar Lebih Tinggi, atau Penghemat Kuota.',
    controlKind: 'radio',
    defaultValueText: 'Auto (Recommended)',
    wiredTargets: ['WatchPage', 'ShortsPage', 'settingsService.resolveEffectivePlaybackQuality'],
    keywords: ['mobile quality', 'cellular', 'video quality', 'seluler'],
  },
  {
    id: 'S06-02',
    groupId: 'quality',
    fieldKey: 'wifiQuality',
    orderIndex: 2,
    labelEn: enSeed.settingsSchema.checklist['S06-02'].label,
    labelId: 'Kualitas Video di Wi-Fi',
    descriptionEn: enSeed.settingsSchema.checklist['S06-02'].description,
    descriptionId: 'Submenu radio: Otomatis (Disarankan), Kualitas Gambar Lebih Tinggi, atau Penghemat Kuota.',
    controlKind: 'submenu_radio',
    defaultValueText: 'Auto (Recommended)',
    wiredTargets: ['WatchPage', 'ShortsPage', 'settingsService.resolveEffectivePlaybackQuality'],
    keywords: ['wifi quality', 'wi-fi', 'video quality'],
  },
  {
    id: 'S06-03',
    groupId: 'quality',
    fieldKey: 'audioQuality',
    orderIndex: 3,
    labelEn: enSeed.settingsSchema.checklist['S06-03'].label,
    labelId: 'Kualitas Audio',
    descriptionEn: enSeed.settingsSchema.checklist['S06-03'].description,
    descriptionId: 'Pilih Kualitas Audio Lebih Tinggi atau Normal untuk pemutaran audio.',
    controlKind: 'radio',
    defaultValueText: 'Normal',
    wiredTargets: ['WatchPage', 'soundManager'],
    keywords: ['audio quality', 'kualitas audio'],
  },

  // Category 7: Playback (4)
  {
    id: 'S07-01',
    groupId: 'playback',
    fieldKey: 'autoplayNextVideo',
    orderIndex: 1,
    labelEn: enSeed.settingsSchema.checklist['S07-01'].label,
    labelId: 'Putar Otomatis Video Berikutnya',
    descriptionEn: enSeed.settingsSchema.checklist['S07-01'].description,
    descriptionId: 'Lanjutkan otomatis ke video atau episode berikutnya saat video selesai.',
    controlKind: 'toggle',
    defaultValueText: 'ON',
    wiredTargets: ['WatchPage', 'AuthUser.preferences.autoPlay'],
    keywords: ['autoplay', 'next video', 'putar otomatis'],
  },
  {
    id: 'S07-02',
    groupId: 'playback',
    fieldKey: 'doubleTapSeekSeconds',
    orderIndex: 2,
    labelEn: enSeed.settingsSchema.checklist['S07-02'].label,
    labelId: 'Ketuk Dua Kali untuk Lewati',
    descriptionEn: enSeed.settingsSchema.checklist['S07-02'].description,
    descriptionId: 'Rentang lompat dari 5 hingga 60 detik (langkah 5d) untuk ketuk ganda & tombol panah.',
    controlKind: 'slider',
    defaultValueText: '10 seconds',
    wiredTargets: ['WatchPage'],
    keywords: ['double tap', 'seek', 'skip', 'ketuk dua kali'],
  },
  {
    id: 'S07-03',
    groupId: 'playback',
    fieldKey: 'zoomToFitScreen',
    orderIndex: 3,
    labelEn: enSeed.settingsSchema.checklist['S07-03'].label,
    labelId: 'Perbesar Sesuai Layar',
    descriptionEn: enSeed.settingsSchema.checklist['S07-03'].description,
    descriptionId: 'Mode aspek default mengisi layar penuh tanpa bilah hitam.',
    controlKind: 'toggle',
    defaultValueText: 'OFF',
    wiredTargets: ['WatchPage'],
    keywords: ['zoom', 'fit screen', 'aspect ratio'],
  },
  {
    id: 'S07-04',
    groupId: 'playback',
    fieldKey: 'pictureInPictureEnabled',
    orderIndex: 4,
    labelEn: enSeed.settingsSchema.checklist['S07-04'].label,
    labelId: 'Gambar-dalam-Gambar (PiP)',
    descriptionEn: enSeed.settingsSchema.checklist['S07-04'].description,
    descriptionId: 'Izinkan pemutaran Picture-in-Picture mengambang bila didukung perangkat.',
    controlKind: 'toggle',
    defaultValueText: 'ON',
    wiredTargets: ['WatchPage'],
    keywords: ['pip', 'picture in picture', 'gambar dalam gambar'],
  },

  // Category 8: Data Saving (9)
  {
    id: 'S08-01',
    groupId: 'data-saving',
    fieldKey: 'dataSavingMode',
    orderIndex: 1,
    labelEn: enSeed.settingsSchema.checklist['S08-01'].label,
    labelId: 'Mode Penghemat Kuota',
    descriptionEn: enSeed.settingsSchema.checklist['S08-01'].description,
    descriptionId: 'Sakelar utama untuk menghemat kuota di streaming, feed, dan unduhan.',
    controlKind: 'toggle',
    defaultValueText: 'OFF',
    wiredTargets: ['settingsService.resolveEffectivePlaybackQuality', 'PerformanceContext'],
    keywords: ['data saving', 'hemat kuota'],
  },
  {
    id: 'S08-02',
    groupId: 'data-saving',
    fieldKey: 'reduceSmartDownloadQuality',
    orderIndex: 2,
    labelEn: enSeed.settingsSchema.checklist['S08-02'].label,
    labelId: 'Turunkan Kualitas Download Cerdas',
    descriptionEn: enSeed.settingsSchema.checklist['S08-02'].description,
    descriptionId: 'Batasi kualitas download cerdas rekomendasi ke 360p.',
    controlKind: 'toggle',
    defaultValueText: 'OFF',
    wiredTargets: ['DownloadsPage'],
    keywords: ['smart download', 'reduce quality'],
  },
  {
    id: 'S08-03',
    groupId: 'data-saving',
    fieldKey: 'reduceDownloadQuality',
    orderIndex: 3,
    labelEn: enSeed.settingsSchema.checklist['S08-03'].label,
    labelId: 'Turunkan Kualitas Download',
    descriptionEn: enSeed.settingsSchema.checklist['S08-03'].description,
    descriptionId: 'Batasi otomatis unduhan offline maksimal 480p.',
    controlKind: 'toggle',
    defaultValueText: 'OFF',
    wiredTargets: ['DownloadsPage', 'WatchPage'],
    keywords: ['download quality', 'data saver'],
  },
  {
    id: 'S08-04',
    groupId: 'data-saving',
    fieldKey: 'onlyDownloadOverWifiOrUnrestricted',
    orderIndex: 4,
    labelEn: enSeed.settingsSchema.checklist['S08-04'].label,
    labelId: 'Download Hanya via Wi-Fi atau Kuota Tanpa Batas',
    descriptionEn: enSeed.settingsSchema.checklist['S08-04'].description,
    descriptionId: 'Jeda unduhan di jaringan seluler terbatas kecuali diizinkan manual.',
    controlKind: 'toggle',
    defaultValueText: 'ON',
    wiredTargets: ['DownloadsPage', 'WatchPage'],
    keywords: ['wifi download', 'unrestricted data'],
  },
  {
    id: 'S08-05',
    groupId: 'data-saving',
    fieldKey: 'uploadOverWifiOnly',
    orderIndex: 5,
    labelEn: enSeed.settingsSchema.checklist['S08-05'].label,
    labelId: 'Unggah Hanya melalui Wi-Fi',
    descriptionEn: enSeed.settingsSchema.checklist['S08-05'].description,
    descriptionId: 'Tunda unggahan video kreator di jaringan seluler hingga Wi-Fi tersedia.',
    controlKind: 'toggle',
    defaultValueText: 'OFF',
    wiredTargets: ['StudioPage', 'UploadQueueManager'],
    keywords: ['upload wifi', 'unggah wi-fi'],
  },
  {
    id: 'S08-06',
    groupId: 'data-saving',
    fieldKey: 'mutedPlaybackIfFeedsOverWifiOnly',
    orderIndex: 6,
    labelEn: enSeed.settingsSchema.checklist['S08-06'].label,
    labelId: 'Putar Bisu Pratinjau Feed Kecuali Wi-Fi',
    descriptionEn: enSeed.settingsSchema.checklist['S08-06'].description,
    descriptionId: 'Nonaktifkan pratinjau animasi feed di data seluler; muat hanya di Wi-Fi.',
    controlKind: 'toggle',
    defaultValueText: 'OFF',
    wiredTargets: ['VideoCard', 'HomePage'],
    keywords: ['feeds', 'muted playback', 'preview'],
  },
  {
    id: 'S08-07',
    groupId: 'data-saving',
    fieldKey: 'selectQualityForEveryVideo',
    orderIndex: 7,
    labelEn: enSeed.settingsSchema.checklist['S08-07'].label,
    labelId: 'Pilih Kualitas untuk Setiap Video',
    descriptionEn: enSeed.settingsSchema.checklist['S08-07'].description,
    descriptionId: 'Minta pilihan kualitas saat memutar video di jaringan seluler.',
    controlKind: 'toggle',
    defaultValueText: 'OFF',
    wiredTargets: ['WatchPage'],
    keywords: ['select quality', 'prompt'],
  },
  {
    id: 'S08-08',
    groupId: 'data-saving',
    fieldKey: 'mobileDataUsageReminder',
    orderIndex: 8,
    labelEn: enSeed.settingsSchema.checklist['S08-08'].label,
    labelId: 'Pengingat Pemakaian Data Seluler',
    descriptionEn: enSeed.settingsSchema.checklist['S08-08'].description,
    descriptionId: 'Beri peringatan saat streaming bitrate tinggi memakai banyak data seluler.',
    controlKind: 'toggle',
    defaultValueText: 'ON',
    wiredTargets: ['WatchPage', 'AppShell'],
    keywords: ['data reminder', 'mobile data'],
  },
  {
    id: 'S08-09',
    groupId: 'data-saving',
    fieldKey: 'reduceVideoQuality',
    orderIndex: 9,
    labelEn: enSeed.settingsSchema.checklist['S08-09'].label,
    labelId: 'Turunkan Kualitas Video',
    descriptionEn: enSeed.settingsSchema.checklist['S08-09'].description,
    descriptionId: 'Batasi resolusi pemutaran video otomatis untuk menghemat bandwidth.',
    controlKind: 'toggle',
    defaultValueText: 'OFF',
    wiredTargets: ['settingsService.resolveEffectivePlaybackQuality', 'WatchPage'],
    keywords: ['reduce video quality', 'bandwidth'],
  },

  // Category 9: Downloads (6 — A-ORD-02: Available Storage MUST be last after Delete All Downloads!)
  {
    id: 'S09-01',
    groupId: 'downloads',
    fieldKey: 'downloadQuality',
    orderIndex: 1,
    labelEn: enSeed.settingsSchema.checklist['S09-01'].label,
    labelId: 'Kualitas Download',
    descriptionEn: enSeed.settingsSchema.checklist['S09-01'].description,
    descriptionId: 'Resolusi unduhan default: 144p, 240p, 360p, 480p, 720p, 1080p, atau 1440p.',
    controlKind: 'select',
    defaultValueText: '720p',
    wiredTargets: ['DownloadsPage', 'WatchPage'],
    keywords: ['download quality', '144p', '720p', '1080p', '1440p'],
  },
  {
    id: 'S09-02',
    groupId: 'downloads',
    fieldKey: 'downloadOverWifiOnly',
    orderIndex: 2,
    labelEn: enSeed.settingsSchema.checklist['S09-02'].label,
    labelId: 'Download Hanya di Wi-Fi',
    descriptionEn: enSeed.settingsSchema.checklist['S09-02'].description,
    descriptionId: 'Wajibkan koneksi Wi-Fi sebelum memulai unduhan video baru.',
    controlKind: 'toggle',
    defaultValueText: 'ON',
    wiredTargets: ['DownloadsPage', 'WatchPage'],
    keywords: ['download wifi', 'wi-fi only'],
  },
  {
    id: 'S09-03',
    groupId: 'downloads',
    fieldKey: 'recommendedDownloads',
    orderIndex: 3,
    labelEn: enSeed.settingsSchema.checklist['S09-03'].label,
    labelId: 'Download yang Direkomendasikan',
    descriptionEn: enSeed.settingsSchema.checklist['S09-03'].description,
    descriptionId: 'Izinkan saran dan unduhan cerdas otomatis di jaringan Wi-Fi.',
    controlKind: 'toggle',
    defaultValueText: 'OFF',
    wiredTargets: ['DownloadsPage'],
    keywords: ['recommended downloads', 'smart downloads'],
  },
  {
    id: 'S09-04',
    groupId: 'downloads',
    fieldKey: 'useSdCard',
    orderIndex: 4,
    labelEn: enSeed.settingsSchema.checklist['S09-04'].label,
    labelId: 'Gunakan Kartu SD',
    descriptionEn: enSeed.settingsSchema.checklist['S09-04'].description,
    descriptionId: 'Simpan video offline ke Kartu SD eksternal bila tersedia di perangkat Android.',
    controlKind: 'toggle',
    deviceBound: true,
    defaultValueText: 'OFF (Device-local)',
    wiredTargets: ['DownloadsPage', 'AndroidPermission.getStorageSummaryJson'],
    keywords: ['sd card', 'kartu sd', 'external storage'],
  },
  {
    id: 'S09-05',
    groupId: 'downloads',
    orderIndex: 5,
    labelEn: enSeed.settingsSchema.checklist['S09-05'].label,
    labelId: 'Hapus Semua Download',
    descriptionEn: enSeed.settingsSchema.checklist['S09-05'].description,
    descriptionId: 'Hapus seluruh video offline dengan konfirmasi jumlah dan ukuran ruang bebas.',
    controlKind: 'action_dialog',
    defaultValueText: 'Yes/No confirmation',
    wiredTargets: ['DownloadsPage', 'storageService.deleteBlobsByPrefix'],
    keywords: ['delete downloads', 'hapus download'],
  },
  {
    id: 'S09-06',
    groupId: 'downloads',
    orderIndex: 6,
    labelEn: enSeed.settingsSchema.checklist['S09-06'].label,
    labelId: 'Penyimpanan Tersedia',
    descriptionEn: enSeed.settingsSchema.checklist['S09-06'].description,
    descriptionId: 'Grafik batang Penyimpanan Internal (dan Kartu SD jika ada) secara real-time.',
    controlKind: 'storage_bar',
    deviceBound: true,
    defaultValueText: 'navigator.storage.estimate()',
    wiredTargets: ['DownloadsPage', 'navigator.storage.estimate'],
    keywords: ['available storage', 'penyimpanan tersedia', 'free gb'],
  },

  // Category 10: Livestream (4)
  {
    id: 'S10-01',
    groupId: 'livestream',
    fieldKey: 'holdForReview',
    orderIndex: 1,
    labelEn: enSeed.settingsSchema.checklist['S10-01'].label,
    labelId: 'Tahan untuk Ditinjau',
    descriptionEn: enSeed.settingsSchema.checklist['S10-01'].description,
    descriptionId: 'Tahan otomatis pesan siaran langsung yang mencurigakan untuk ditinjau.',
    controlKind: 'toggle',
    defaultValueText: 'OFF',
    wiredTargets: ['StudioLiveMode', 'socialService'],
    keywords: ['hold for review', 'livestream', 'moderation'],
  },
  {
    id: 'S10-02',
    groupId: 'livestream',
    fieldKey: 'topFansLeaderboard',
    orderIndex: 2,
    labelEn: enSeed.settingsSchema.checklist['S10-02'].label,
    labelId: 'Penggemar Teratas (Papan Peringkat)',
    descriptionEn: enSeed.settingsSchema.checklist['S10-02'].description,
    descriptionId: 'Tampilkan papan peringkat Penggemar Teratas selama siaran langsung.',
    controlKind: 'toggle',
    defaultValueText: 'ON',
    wiredTargets: ['StudioLiveMode', 'RewardsPage'],
    keywords: ['top fans', 'leaderboard', 'peringkat'],
  },
  {
    id: 'S10-03',
    groupId: 'livestream',
    fieldKey: 'watchTimeXp',
    orderIndex: 3,
    labelEn: enSeed.settingsSchema.checklist['S10-03'].label,
    labelId: 'XP Waktu Tonton',
    descriptionEn: enSeed.settingsSchema.checklist['S10-03'].description,
    descriptionId: 'Aktifkan perolehan EXP waktu tonton saat menonton siaran langsung.',
    controlKind: 'toggle',
    defaultValueText: 'ON',
    wiredTargets: ['gamificationService', 'StudioLiveMode'],
    keywords: ['watch time xp', 'exp', 'livestream'],
  },
  {
    id: 'S10-04',
    groupId: 'livestream',
    fieldKey: 'superchatAndStickerCelebrations',
    orderIndex: 4,
    labelEn: enSeed.settingsSchema.checklist['S10-04'].label,
    labelId: 'Perayaan Superchat & Stiker',
    descriptionEn: enSeed.settingsSchema.checklist['S10-04'].description,
    descriptionId: 'Tampilkan animasi perayaan untuk stiker virtual di obrolan langsung.',
    controlKind: 'toggle',
    defaultValueText: 'ON',
    wiredTargets: ['StudioLiveMode', 'SfxLifecycleBridge'],
    keywords: ['superchat', 'sticker', 'celebrations'],
  },

  // Category 11: Accessibility (1)
  {
    id: 'S11-01',
    groupId: 'accessibility',
    fieldKey: 'accessibilityPlayer',
    orderIndex: 1,
    labelEn: enSeed.settingsSchema.checklist['S11-01'].label,
    labelId: 'Pemutar Aksesibilitas',
    descriptionEn: enSeed.settingsSchema.checklist['S11-01'].description,
    descriptionId: 'Pertahankan kontrol pemutar lebih lama dengan tombol lewati dan takarir jelas.',
    controlKind: 'toggle',
    defaultValueText: 'OFF',
    wiredTargets: ['WatchPage', 'ShortsPage'],
    keywords: ['accessibility player', 'pemutar aksesibilitas', 'wcag'],
  },

  // Category 12: Help and Policy (5 — A-ORD-03: Help row 1, S12-02..S12-05 under Information Center)
  {
    id: 'S12-01',
    groupId: 'help-and-policy',
    orderIndex: 1,
    labelEn: enSeed.settingsSchema.checklist['S12-01'].label,
    labelId: 'Bantuan',
    descriptionEn: enSeed.settingsSchema.checklist['S12-01'].description,
    descriptionId: 'Buka Pusat Bantuan FAQ lengkap dengan pencarian instan.',
    controlKind: 'route_link',
    defaultValueText: '/help',
    wiredTargets: ['HelpCenterPage'],
    keywords: ['help', 'faq', 'bantuan'],
  },
  {
    id: 'S12-02',
    groupId: 'help-and-policy',
    orderIndex: 2,
    submenuGroupLabelEn: enSeed.settingsSchema.checklist['S12-02'].submenuGroupLabel!,
    labelEn: enSeed.settingsSchema.checklist['S12-02'].label,
    labelId: 'Kebijakan Privasi KuroTube',
    descriptionEn: enSeed.settingsSchema.checklist['S12-02'].description,
    descriptionId: 'Baca bagaimana KuroTube melindungi akun, data lokal, dan kontrol privasi.',
    controlKind: 'route_link',
    defaultValueText: '/privacy',
    wiredTargets: ['LegalPage'],
    keywords: ['privacy policy', 'kebijakan privasi'],
  },
  {
    id: 'S12-03',
    groupId: 'help-and-policy',
    orderIndex: 3,
    submenuGroupLabelEn: enSeed.settingsSchema.checklist['S12-03'].submenuGroupLabel!,
    labelEn: enSeed.settingsSchema.checklist['S12-03'].label,
    labelId: 'Ketentuan Layanan KuroTube',
    descriptionEn: enSeed.settingsSchema.checklist['S12-03'].description,
    descriptionId: 'Tinjau aturan penggunaan, hak kreator, dan ketentuan koin virtual.',
    controlKind: 'route_link',
    defaultValueText: '/terms',
    wiredTargets: ['LegalPage'],
    keywords: ['terms', 'terms of service', 'ketentuan'],
  },
  {
    id: 'S12-04',
    groupId: 'help-and-policy',
    orderIndex: 4,
    submenuGroupLabelEn: enSeed.settingsSchema.checklist['S12-04'].submenuGroupLabel!,
    labelEn: enSeed.settingsSchema.checklist['S12-04'].label,
    labelId: 'Kirim Masukan',
    descriptionEn: enSeed.settingsSchema.checklist['S12-04'].description,
    descriptionId: 'Kirim laporan kendala atau saran langsung ke database untuk ditinjau Admin.',
    controlKind: 'feedback_form',
    defaultValueText: 'Form -> feedback store',
    wiredTargets: ['dataService (feedback)', 'AdminPage'],
    keywords: ['feedback', 'masukan', 'bug report'],
  },
  {
    id: 'S12-05',
    groupId: 'help-and-policy',
    orderIndex: 5,
    submenuGroupLabelEn: enSeed.settingsSchema.checklist['S12-05'].submenuGroupLabel!,
    labelEn: enSeed.settingsSchema.checklist['S12-05'].label,
    labelId: 'Tentang KuroTube',
    descriptionEn: enSeed.settingsSchema.checklist['S12-05'].description,
    descriptionId: 'Versi aplikasi, lisensi sumber terbuka, instal aplikasi, dan Pedoman Komunitas.',
    controlKind: 'about_dialog',
    defaultValueText: 'v1.1.8+Stable.202611292200 (com.kurotube.app)',
    wiredTargets: ['LegalPage', 'PWA Install'],
    keywords: ['about', 'licenses', 'version', 'tentang'],
  },
];

export interface AdvancedTabMeta {
  slug: AdvancedTabSlug;
  titleEn: string;
  titleId: string;
  descriptionEn: string;
  descriptionId: string;
}

export const ADVANCED_TABS: AdvancedTabMeta[] = [
  { slug: 'adv-account', titleEn: enSeed.settingsSchema.advancedTabs['adv-account'].title, titleId: 'Akun', descriptionEn: enSeed.settingsSchema.advancedTabs['adv-account'].description, descriptionId: 'Sub-profil, identitas terhubung, dan status hapus akun' },
  { slug: 'adv-appearance', titleEn: enSeed.settingsSchema.advancedTabs['adv-appearance'].title, titleId: 'Tampilan & Tema', descriptionEn: enSeed.settingsSchema.advancedTabs['adv-appearance'].description, descriptionId: 'Tema Gelap, Terang, AMOLED, Kontras Tinggi, Studio Tema & gerak' },
  { slug: 'adv-language-region', titleEn: enSeed.settingsSchema.advancedTabs['adv-language-region'].title, titleId: 'Bahasa', descriptionEn: enSeed.settingsSchema.advancedTabs['adv-language-region'].description, descriptionId: 'Bahasa aplikasi dan terjemahan AI postingan' },
  { slug: 'adv-player', titleEn: enSeed.settingsSchema.advancedTabs['adv-player'].title, titleId: 'Pemutar Video', descriptionEn: enSeed.settingsSchema.advancedTabs['adv-player'].description, descriptionId: 'Kecepatan, ulangi, pintasan keyboard kustom, dan gestur' },
  { slug: 'adv-audio', titleEn: enSeed.settingsSchema.advancedTabs['adv-audio'].title, titleId: 'Audio & Suara', descriptionEn: enSeed.settingsSchema.advancedTabs['adv-audio'].description, descriptionId: 'Efek suara, preset equalizer, normalisasi volume, dan audio' },
  { slug: 'adv-subtitles', titleEn: enSeed.settingsSchema.advancedTabs['adv-subtitles'].title, titleId: 'Subtitle & Akses Video', descriptionEn: enSeed.settingsSchema.advancedTabs['adv-subtitles'].description, descriptionId: 'Ukuran takarir, opasitas latar, dwibahasa, SDH, AD & Bahasa Isyarat' },
  { slug: 'adv-danmaku', titleEn: enSeed.settingsSchema.advancedTabs['adv-danmaku'].title, titleId: 'Danmaku', descriptionEn: enSeed.settingsSchema.advancedTabs['adv-danmaku'].description, descriptionId: 'Kepadatan danmaku, opasitas, kecepatan, & Spoiler Guard' },
  { slug: 'adv-background-playback', titleEn: enSeed.settingsSchema.advancedTabs['adv-background-playback'].title, titleId: 'Pemutaran Latar', descriptionEn: enSeed.settingsSchema.advancedTabs['adv-background-playback'].description, descriptionId: 'Mode audio saja dan pemutaran di latar belakang' },
  { slug: 'adv-data-storage', titleEn: enSeed.settingsSchema.advancedTabs['adv-data-storage'].title, titleId: 'Data & Penyimpanan', descriptionEn: enSeed.settingsSchema.advancedTabs['adv-data-storage'].description, descriptionId: 'Hapus otomatis riwayat, cache, mesin performa, ekspor/impor data' },
  { slug: 'adv-notifications', titleEn: enSeed.settingsSchema.advancedTabs['adv-notifications'].title, titleId: 'Notifikasi Lanjutan', descriptionEn: enSeed.settingsSchema.advancedTabs['adv-notifications'].description, descriptionId: 'Jam hening, zona waktu, batas frekuensi, dan Ringkasan Cerdas' },
  { slug: 'adv-privacy', titleEn: enSeed.settingsSchema.advancedTabs['adv-privacy'].title, titleId: 'Privasi', descriptionEn: enSeed.settingsSchema.advancedTabs['adv-privacy'].description, descriptionId: 'Mode Samaran, Brankas Pribadi, visibilitas daftar, & blokir' },
  { slug: 'adv-security', titleEn: enSeed.settingsSchema.advancedTabs['adv-security'].title, titleId: 'Keamanan', descriptionEn: enSeed.settingsSchema.advancedTabs['adv-security'].description, descriptionId: 'Kata sandi, 2FA/TOTP, Passkey, PIN Kunci Aplikasi, & audit sesi' },
  { slug: 'adv-parental-controls', titleEn: enSeed.settingsSchema.advancedTabs['adv-parental-controls'].title, titleId: 'Kontrol Orang Tua', descriptionEn: enSeed.settingsSchema.advancedTabs['adv-parental-controls'].description, descriptionId: 'Mode Anak, laporan mingguan anak, dan kunci PIN batas waktu' },
  { slug: 'adv-about', titleEn: enSeed.settingsSchema.advancedTabs['adv-about'].title, titleId: 'Tentang & Legal', descriptionEn: enSeed.settingsSchema.advancedTabs['adv-about'].description, descriptionId: 'Ketentuan, Privasi, Pedoman Komunitas, Masukan, & Lisensi' },
];

export const CHECKLIST_ID_TO_META = new Map<string, ChecklistSettingItem>(
  CHECKLIST_ITEMS.map((item) => [item.id, item])
);

const VALID_GENDERS = new Set<GenderOption>(['male', 'female', 'non_binary', 'prefer_not_to_say']);
const VALID_AUDIENCES = new Set<ReplyLikeAudience>(['everyone', 'followed_users', 'disabled_all']);
const VALID_FOLLOWERS = new Set<NewFollowerNotice>(['recent_notification', 'never', 'remind_me']);
const VALID_ANTI_HARASSMENT = new Set<AntiHarassmentAudience>(['everyone', 'followed']);
const VALID_WATERMARKS = new Set<WatermarkPlacement>(['disabled', 'center', 'right_bottom']);
const VALID_TIMERS = new Set<PlaybackTimerOption>(['disabled', '15', '30', '60', '120', 'custom']);
const VALID_NET_QUALITY = new Set<NetworkQualityMode>(['auto', 'higher', 'data_saver']);
const VALID_AUDIO_QUALITY = new Set<AudioQualityMode>(['higher', 'normal']);
const VALID_DL_RES = new Set<DownloadResolution>([144, 240, 360, 480, 720, 1080, 1440]);
const VALID_MOTIONS = new Set<MotionPreference>(['full', 'reduced', 'off']);
const VALID_THEMES = new Set<ThemeMode>(['dark', 'light', 'amoled', 'high_contrast']);
const VALID_IMAGE_QUALITY = new Set<DefaultImageQuality>(['high', 'normal', 'auto']);
const VALID_SINGLE_COL_AUTOPLAY = new Set<SingleColumnAutoplayMode>(['enable', 'wifi_only', 'off']);
const VALID_HOME_AUTOPLAY = new Set<HomepageAutoplayMode>(['wifi_only', 'always', 'off']);
const VALID_PIP_SIZES = new Set<PipSizeOption>(['default', 'compact', 'large']);
const VALID_AUDIO_DYNAMICS = new Set<AudioDynamicMode>(['standard', 'high_dynamic']);
const VALID_COLOR_FILTERS = new Set<ColorFilterMode>([
  'off',
  'grayscale',
  'protanopia',
  'deuteranopia',
  'tritanopia',
]);
const VALID_HIDE_CONTROLS = new Set<HideControlsDelay>(['never', '5s', '10s', '30s']);
const VALID_SLEEP_REMINDER = new Set(['disabled', '21:00', '22:00', '23:00', '00:00']);

const NICKNAME_BLOCKLIST = [
  'admin',
  'administrator',
  'moderator',
  'kurotube official',
  'fuck',
  'shit',
  'bitch',
  'anjing',
  'bangsat',
  'kontol',
  'memek',
  'judol',
  'slot',
  'scam',
];

export function validateNicknameText(raw: string): { valid: boolean; error?: string } {
  const trimmed = String(raw || '').trim();
  if (trimmed.length < 2 || trimmed.length > 24) {
    return { valid: false, error: enSeed.settingsSchema.validation.nicknameLength };
  }
  const lower = trimmed.toLowerCase();
  if (NICKNAME_BLOCKLIST.some((w) => lower.includes(w))) {
    return { valid: false, error: enSeed.settingsSchema.validation.nicknameProhibited };
  }
  return { valid: true };
}

export function validateGroupPayload(
  groupId: string,
  payload: Record<string, any>
): { valid: boolean; error?: string } {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return { valid: false, error: enSeed.settingsSchema.validation.payloadObject };
  }

  switch (groupId) {
    case 'account-profile': {
      if (payload.nickname !== undefined) {
        const nick = String(payload.nickname).trim();
        if (nick.length < 2 || nick.length > 24) {
          return { valid: false, error: enSeed.settingsSchema.validation.nicknameLength };
        }
      }
      if (payload.gender !== undefined && !VALID_GENDERS.has(payload.gender)) {
        return { valid: false, error: enSeed.settingsSchema.validation.invalidGender };
      }
      if (payload.dob !== undefined && payload.dob !== '') {
        const ms = Date.parse(String(payload.dob));
        if (!Number.isFinite(ms) || ms > Date.now()) {
          return { valid: false, error: enSeed.settingsSchema.validation.futureDob };
        }
      }
      if (payload.personalSignature !== undefined && String(payload.personalSignature).length > 120) {
        return { valid: false, error: enSeed.settingsSchema.validation.signatureMax };
      }
      if (
        payload.creatorCertificationStatus !== undefined &&
        !['unverified', 'pending', 'verified'].includes(payload.creatorCertificationStatus)
      ) {
        return { valid: false, error: enSeed.settingsSchema.validation.invalidCertification };
      }
      return { valid: true };
    }
    case 'time-management': {
      if (payload.breakIntervalMinutes !== undefined) {
        const m = Number(payload.breakIntervalMinutes);
        if (!Number.isFinite(m) || m < 5 || m > 240) {
          return { valid: false, error: enSeed.settingsSchema.validation.breakIntervalRange };
        }
      }
      if (payload.shortsFeedLimitMinutes !== undefined) {
        const m = Number(payload.shortsFeedLimitMinutes);
        if (!Number.isFinite(m) || m < 5 || m > 360) {
          return { valid: false, error: enSeed.settingsSchema.validation.shortsLimitRange };
        }
      }
      return { valid: true };
    }
    case 'message-settings': {
      if (payload.repliesAndMentions !== undefined && !VALID_AUDIENCES.has(payload.repliesAndMentions)) {
        return { valid: false, error: enSeed.settingsSchema.validation.invalidRepliesAudience };
      }
      if (payload.likesNotification !== undefined && !VALID_AUDIENCES.has(payload.likesNotification)) {
        return { valid: false, error: enSeed.settingsSchema.validation.invalidLikesAudience };
      }
      if (payload.newFollowers !== undefined && !VALID_FOLLOWERS.has(payload.newFollowers)) {
        return { valid: false, error: enSeed.settingsSchema.validation.invalidFollowersOption };
      }
      for (const k of ['whoCanPostComments', 'whoCanPostOpinion', 'whoCanSendPrivateMessages'] as const) {
        if (payload[k] !== undefined && !VALID_ANTI_HARASSMENT.has(payload[k])) {
          return { valid: false, error: formatMessage(enSeed.settingsSchema.validation.invalidFieldAudience, { field: k }) };
        }
      }
      if (payload.blocklistKeywords !== undefined) {
        if (!Array.isArray(payload.blocklistKeywords) || payload.blocklistKeywords.length > 200) {
          return { valid: false, error: enSeed.settingsSchema.validation.invalidBlocklistArray };
        }
      }
      return { valid: true };
    }
    case 'other-settings': {
      if (payload.imageWatermarkPlacement !== undefined && !VALID_WATERMARKS.has(payload.imageWatermarkPlacement)) {
        return { valid: false, error: enSeed.settingsSchema.validation.invalidWatermark };
      }
      if (payload.defaultImageQuality !== undefined && !VALID_IMAGE_QUALITY.has(payload.defaultImageQuality)) {
        return { valid: false, error: enSeed.settingsSchema.validation.invalidDefaultImageQuality };
      }
      if (payload.playbackTimerOption !== undefined && !VALID_TIMERS.has(payload.playbackTimerOption)) {
        return { valid: false, error: enSeed.settingsSchema.validation.invalidTimerOption };
      }
      if (payload.playbackTimerCustomMinutes !== undefined) {
        const mins = Number(payload.playbackTimerCustomMinutes);
        if (!Number.isFinite(mins) || mins < 1 || mins > 600) {
          return { valid: false, error: enSeed.settingsSchema.validation.customTimerRange };
        }
      }
      if (payload.sleepReminderOption !== undefined && !VALID_SLEEP_REMINDER.has(payload.sleepReminderOption)) {
        return { valid: false, error: enSeed.settingsSchema.validation.invalidSleepReminder };
      }
      return { valid: true };
    }
    case 'quality': {
      if (payload.mobileNetworkQuality !== undefined && !VALID_NET_QUALITY.has(payload.mobileNetworkQuality)) {
        return { valid: false, error: enSeed.settingsSchema.validation.invalidMobileQuality };
      }
      if (payload.wifiQuality !== undefined && !VALID_NET_QUALITY.has(payload.wifiQuality)) {
        return { valid: false, error: enSeed.settingsSchema.validation.invalidWifiQuality };
      }
      if (payload.audioQuality !== undefined && !VALID_AUDIO_QUALITY.has(payload.audioQuality)) {
        return { valid: false, error: enSeed.settingsSchema.validation.invalidAudioQuality };
      }
      return { valid: true };
    }
    case 'playback': {
      if (payload.doubleTapSeekSeconds !== undefined) {
        const s = Number(payload.doubleTapSeekSeconds);
        if (!Number.isFinite(s) || s < 5 || s > 60 || s % 5 !== 0) {
          return { valid: false, error: enSeed.settingsSchema.validation.doubleTapRange };
        }
      }
      if (payload.singleColumnFeedAutoplay !== undefined && !VALID_SINGLE_COL_AUTOPLAY.has(payload.singleColumnFeedAutoplay)) {
        return { valid: false, error: enSeed.settingsSchema.validation.invalidSingleColAutoplay };
      }
      if (payload.homepageAutoplayMode !== undefined && !VALID_HOME_AUTOPLAY.has(payload.homepageAutoplayMode)) {
        return { valid: false, error: enSeed.settingsSchema.validation.invalidHomepageAutoplay };
      }
      if (payload.defaultPipSize !== undefined && !VALID_PIP_SIZES.has(payload.defaultPipSize)) {
        return { valid: false, error: enSeed.settingsSchema.validation.invalidPipSize };
      }
      if (payload.audioDynamicMode !== undefined && !VALID_AUDIO_DYNAMICS.has(payload.audioDynamicMode)) {
        return { valid: false, error: enSeed.settingsSchema.validation.invalidAudioDynamic };
      }
      if (payload.colorFiltersMode !== undefined && !VALID_COLOR_FILTERS.has(payload.colorFiltersMode)) {
        return { valid: false, error: enSeed.settingsSchema.validation.invalidColorFilter };
      }
      return { valid: true };
    }
    case 'downloads': {
      if (payload.downloadQuality !== undefined && !VALID_DL_RES.has(Number(payload.downloadQuality) as DownloadResolution)) {
        return { valid: false, error: enSeed.settingsSchema.validation.invalidDownloadRes };
      }
      return { valid: true };
    }
    case 'accessibility': {
      if (payload.hidePlayerControlsDelay !== undefined && !VALID_HIDE_CONTROLS.has(payload.hidePlayerControlsDelay)) {
        return { valid: false, error: enSeed.settingsSchema.validation.invalidHideControlsDelay };
      }
      return { valid: true };
    }
    case 'advanced': {
      if (payload.theme !== undefined && !VALID_THEMES.has(payload.theme)) {
        return { valid: false, error: enSeed.settingsSchema.validation.invalidThemeMode };
      }
      if (payload.motionMode !== undefined && !VALID_MOTIONS.has(payload.motionMode)) {
        return { valid: false, error: enSeed.settingsSchema.validation.invalidMotionMode };
      }
      if (payload.language !== undefined && !isSupportedLanguage(payload.language)) {
        return { valid: false, error: enSeed.settingsSchema.validation.invalidLanguage };
      }
      if (payload.alwaysTranslatePosts !== undefined && typeof payload.alwaysTranslatePosts !== 'boolean') {
        return { valid: false, error: enSeed.settingsSchema.validation.invalidAiTranslation };
      }
      if (payload.fontScalePercent !== undefined) {
        const p = Number(payload.fontScalePercent);
        if (!Number.isFinite(p) || p < 85 || p > 200) {
          return { valid: false, error: enSeed.settingsSchema.validation.fontScaleRange };
        }
      }
      return { valid: true };
    }
    case 'notification':
    case 'data-saving':
    case 'livestream':
    case 'help-and-policy':
    case 'device':
      return { valid: true };
    default:
      return { valid: false, error: formatMessage(enSeed.settingsSchema.validation.unknownGroup, { groupId }) };
  }
}

export function sanitizeGroupWithDefaults<K extends keyof FullUserSettingsState>(
  groupId: K,
  raw: Partial<FullUserSettingsState[K]> | null | undefined
): FullUserSettingsState[K] {
  const base = JSON.parse(JSON.stringify(DEFAULT_SETTINGS_STATE[groupId])) as FullUserSettingsState[K];
  if (!raw || typeof raw !== 'object') return base;
  const candidate = { ...base, ...raw } as Record<string, any>;
  for (const key of Object.keys(base as Record<string, any>)) {
    const check = validateGroupPayload(groupId, { [key]: candidate[key] });
    if (!check.valid) {
      candidate[key] = (base as Record<string, any>)[key];
    }
  }
  return candidate as FullUserSettingsState[K];
}

export function generateSettingsCoverageMarkdown(): string {
  const lines: string[] = [
    '# KuroTube Settings Coverage Matrix (82/82)',
    '',
    `Total binding checklist items: **${CHECKLIST_ITEMS.length}** (exact sketch order across 12 categories).`,
    '',
    '| ID | Category | Row # | Label | Control Type | Device-Bound | Default | TestID | Wired Targets |',
    '|---|---|---|---|---|---|---|---|---|',
  ];

  for (const item of CHECKLIST_ITEMS) {
    lines.push(
      `| ${item.id} | ${item.groupId} | ${item.orderIndex} | ${item.labelEn} | ${item.controlKind} | ${item.deviceBound ? 'Yes' : 'No'} | ${item.defaultValueText} | \`setting-${item.id}\` | ${item.wiredTargets.join(', ')} |`
    );
  }
  return lines.join('\n') + '\n';
}
