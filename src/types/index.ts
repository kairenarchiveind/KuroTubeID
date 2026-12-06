export type { AuthUser, UserRole, UserSession, UserSubProfile, AppLanguage } from '../services/types';

export type Language =
  | 'en'
  | 'id'
  | 'ar'
  | 'es'
  | 'hi'
  | 'ja'
  | 'ko'
  | 'nl'
  | 'pt'
  | 'ru'
  | 'th'
  | 'zh';

export type Theme = 'dark' | 'light';

export type MascotExpression =
  | 'happy'
  | 'sad'
  | 'scared'
  | 'angry'
  | 'jealous'
  | 'thinking'
  | 'surprised'
  | 'sleeping'
  | 'thumbs-up'
  | 'winking'
  | 'love'
  | 'excited';

export type NavTabId = 'home' | 'shorts' | 'subscriptions' | 'profile';

export interface UserProfile {
  id: string;
  name: string;
  handle: string;
  avatar: string;
  subscribersCount: number;
  isLoggedIn: boolean;
}

export interface VideoItem {
  id: string;
  title: string;
  channelName: string;
  channelAvatar: string;
  views: number;
  timestamp: string;
  duration: string;
  thumbnailUrl: string;
  thumbnailFallbackUrl?: string;
  localizedThumbnails?: Record<string, string>;
  previewVideoUrl?: string;
  category: string;
  isVerified?: boolean;
  isMusic?: boolean;
  // Stage 3 fields (optional for backwards compatibility with Stage 1/2 helpers)
  channelId?: string;
  channelHandle?: string;
  ownerUid?: string;
  description?: string;
  durationSeconds?: number;
  zone?: string;
  subCategory?: string;
  tags?: string[];
  keywords?: string[];
  visibility?: 'public' | 'unlisted' | 'private' | 'scheduled';
  scheduledAt?: string;
  isPremiere?: boolean;
  language?: string;
  license?: 'standard' | 'cc-by' | 'original';
  allowComments?: boolean;
  allowDanmaku?: boolean;
  allowDislikes?: boolean;
  allowCollaboration?: boolean;
  allowRemix?: boolean;
  allowClipping?: boolean;
  allowCapture?: boolean;
  location?: string;
  paidPromotion?: boolean;
  paidPromotionBrand?: string;
  isMadeForKids?: boolean;
  usesAiContent?: boolean;
  mentionedChannels?: string[];
  seriesId?: string;
  partNumber?: number;
  contributionsDisabled?: boolean;
  timelineReactionsDisabled?: boolean;
  codec?: string;
  resolutionWidth?: number;
  resolutionHeight?: number;
  fileSizeBytes?: number;
  blockedCommentUserIds?: string[];
  endScreens?: EndScreenElement[];
  videoCards?: VideoCardOverlay[];
  moderationStatus?: 'approved' | 'pending' | 'flagged' | 'removed';
  type?: 'video' | 'short';
  isShort?: boolean;
  videoUrl?: string;
  spriteUrl?: string;
  spriteMeta?: SpriteSheetMeta;
  qualities?: VideoQuality[];
  maxQuality?: VideoQuality;
  fps?: number;
  hasHdr?: boolean;
  hasSubtitles?: boolean;
  hasDubbing?: boolean;
  likesCount?: number;
  dislikesCount?: number;
  commentsCount?: number;
  isAgeRestricted?: boolean;
  isKidsSafe?: boolean;
  status?: 'processing' | 'ready' | 'failed';
  spoilerHeavy?: boolean;
  mood?: MoodId;
  moodCounts?: Partial<Record<MoodId, number>>;
  // Stage 14 fields
  allowDuets?: boolean;
  isStudyFriendly?: boolean;
  duetSource?: DuetSourceMeta;
  // Stage 16 fields
  allowEmbeds?: boolean;
  hasAudioDescription?: boolean;
  hasSignLanguage?: boolean;
  hasSdh?: boolean;
  isDemo?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export type VideoQuality =
  | '144p'
  | '240p'
  | '360p'
  | '480p'
  | '540p'
  | '720p'
  | '768p'
  | '1080p'
  | '1440p'
  | '2160p'
  | '4230p'
  | '4k';

export interface SpriteSheetMeta {
  cols: number;
  rows: number;
  frameWidth: number;
  frameHeight: number;
  intervalSec: number;
  totalFrames: number;
}

export interface EndScreenElement {
  id: string;
  type: 'video' | 'playlist' | 'channel';
  targetId: string;
  title: string;
  subtitle?: string;
  thumbnailUrl?: string;
  startBeforeEndSec: number; // e.g., last 15s
}

export interface VideoCardOverlay {
  id: string;
  timeSec: number;
  durationSec: number;
  type: 'video' | 'playlist' | 'channel';
  targetId: string;
  title: string;
  teaserText?: string;
}

export interface VideoDoc {
  id: string;
  channelId: string;
  ownerUid: string;
  channelName: string;
  channelHandle?: string;
  channelAvatar: string;
  isVerified?: boolean;
  title: string;
  description: string;
  thumbnailUrl: string;
  thumbnailFallbackUrl?: string;
  localizedThumbnails?: Record<string, string>;
  previewUrl?: string;
  videoUrl: string;
  spriteUrl?: string;
  spriteMeta?: SpriteSheetMeta;
  duration: number; // seconds
  durationFormatted: string; // '01:24'
  category: string;
  zone: string;
  subCategory: string;
  tags: string[];
  keywords: string[]; // lowercased tokenized search index
  visibility: 'public' | 'unlisted' | 'private' | 'scheduled';
  scheduledAt?: string;
  isPremiere?: boolean;
  language?: string;
  license?: 'standard' | 'cc-by' | 'original';
  allowComments?: boolean;
  allowDanmaku?: boolean;
  allowDislikes?: boolean;
  allowCollaboration?: boolean;
  allowRemix?: boolean;
  allowClipping?: boolean;
  allowCapture?: boolean;
  location?: string;
  paidPromotion?: boolean;
  paidPromotionBrand?: string;
  isMadeForKids?: boolean;
  usesAiContent?: boolean;
  mentionedChannels?: string[];
  seriesId?: string;
  partNumber?: number;
  contributionsDisabled?: boolean;
  timelineReactionsDisabled?: boolean;
  codec?: string;
  resolutionWidth?: number;
  resolutionHeight?: number;
  fileSizeBytes?: number;
  blockedCommentUserIds?: string[];
  endScreens?: EndScreenElement[];
  videoCards?: VideoCardOverlay[];
  moderationStatus: 'approved' | 'pending' | 'flagged' | 'removed';
  type: 'video' | 'short';
  qualities: VideoQuality[];
  maxQuality: VideoQuality;
  fps?: number;
  hasHdr: boolean;
  hasSubtitles: boolean;
  hasDubbing: boolean;
  isMusic?: boolean;
  viewsCount: number;
  likesCount: number;
  dislikesCount: number;
  commentsCount: number;
  isAgeRestricted: boolean;
  isKidsSafe: boolean;
  status: 'processing' | 'ready' | 'failed';
  spoilerHeavy?: boolean;
  mood?: MoodId;
  moodCounts?: Partial<Record<MoodId, number>>;
  // Stage 14 fields
  allowDuets?: boolean;
  isStudyFriendly?: boolean;
  duetSource?: DuetSourceMeta;
  // Stage 16 fields
  allowEmbeds?: boolean;
  hasAudioDescription?: boolean;
  hasSignLanguage?: boolean;
  hasSdh?: boolean;
  isDemo: boolean;
  demoVersion?: number;
  storagePaths?: string[];
  createdAt: string;
  updatedAt: string;
}

export interface ChannelDoc {
  id: string;
  ownerUid: string;
  handle: string;
  title: string;
  description: string;
  avatarUrl: string;
  bannerUrl: string;
  subscribersCount: number;
  videosCount: number;
  viewsCount: number;
  verified: boolean;
  badge?: 'official' | 'partner' | 'artist';
  links: { title: string; url: string }[];
  allowEmbedsDefault?: boolean;
  isDemo?: boolean;
  storagePaths?: string[];
  createdAt: string;
  updatedAt: string;
}

export type TrackAccessibilityRole = 'standard' | 'audio_description' | 'sign_language' | 'sdh';

export interface TrackDoc {
  id: string;
  videoId: string;
  type: 'audio' | 'video' | 'subtitle' | 'lyrics';
  accessibilityRole?: TrackAccessibilityRole;
  language: string;
  label: string;
  quality?: VideoQuality | 'alt';
  fps?: number;
  srcUrl: string;
  isDefault: boolean;
  format?: 'vtt' | 'srt' | 'ass' | 'lrc' | 'elrc' | 'mp4' | 'webm' | 'wav' | 'm3u8';
  isInstrumental?: boolean;
  secondaryLanguage?: string;
  rawText?: string;
  syncOffsetMs?: number;
  durationSec?: number;
  validationStatus?: 'valid' | 'warning' | 'malformed';
  validationError?: string;
  isAiGenerated?: boolean;
  isDemo?: boolean;
  isCommunityContributed?: boolean;
  contributorUid?: string;
  contributorName?: string;
  contributionId?: string;
  version?: number;
  storagePath?: string;
  createdAt: string;
}

export interface ChapterDoc {
  id: string;
  videoId: string;
  title: string;
  startSec: number;
  endSec?: number;
  isDemo?: boolean;
}

export type DanmakuStyleId =
  | 'classic'
  | 'neon_glow'
  | 'sakura_gradient'
  | 'gold_aurora'
  | 'pixel_retro'
  | (string & {});

export interface DanmakuDoc {
  id: string;
  videoId: string;
  timeSec: number;
  text: string;
  color: string;
  style?: DanmakuStyleId;
  authorUid: string;
  authorName?: string;
  isHidden?: boolean;
  isSpoiler?: boolean;
  isDemo?: boolean;
  createdAt: string;
}

export interface CommentDoc {
  id: string;
  videoId: string;
  channelId: string;
  authorUid: string;
  authorName: string;
  authorAvatar: string;
  authorHandle: string;
  authorLevel?: number;
  region?: string;
  text: string;
  imageUrl?: string;
  imageName?: string;
  imageMime?: string;
  parentId: string | null;
  likesCount: number;
  dislikesCount?: number;
  replyCount: number;
  pinned: boolean;
  isHeartedByCreator: boolean;
  isHidden?: boolean;
  isSpoiler?: boolean;
  moderationStatus?: 'approved' | 'pending' | 'hidden';
  isDemo?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface PlaylistDoc {
  id: string;
  ownerUid: string;
  channelId?: string;
  title: string;
  description?: string;
  visibility: 'public' | 'unlisted' | 'private';
  videoIds: string[];
  thumbnailUrl?: string;
  isDemo?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface SharedVideoSnapshot {
  videoId: string;
  title: string;
  thumbnailUrl: string;
  channelId: string;
  channelName: string;
  durationFormatted?: string;
  startAtSec?: number;
}

export interface CommunityPostDoc {
  id: string;
  channelId: string;
  ownerUid: string;
  authorName: string;
  authorUsername?: string;
  authorAvatar: string;
  content: string;
  imageUrl?: string;
  imageUrls?: string[];
  pollOptions?: { id: string; text: string; votes: number }[];
  sharedVideo?: SharedVideoSnapshot;
  repostOfId?: string;
  repostAuthorName?: string;
  repostAuthorUsername?: string;
  repostContentPreview?: string;
  repostImagePreview?: string;
  quoteComment?: string;
  hashtags?: string[];
  mentions?: string[];
  circleId?: string;
  circleName?: string;
  status?: 'published' | 'scheduled';
  scheduledAt?: string;
  editExpiresAt?: string;
  editedAt?: string;
  likesCount: number;
  commentsCount: number;
  repostCount?: number;
  pinned?: boolean;
  isSpoiler?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ReportDoc {
  id: string;
  targetType: 'video' | 'comment' | 'channel' | 'user' | 'post' | 'message' | 'circle' | 'track' | 'contribution';
  targetId: string;
  targetOwnerUid?: string;
  targetTitle?: string;
  reporterUid: string;
  reporterName?: string;
  reason: string;
  detail?: string;
  status: 'open' | 'reviewed' | 'resolved' | 'dismissed';
  resolutionAction?: 'deleted' | 'warned' | 'banned' | 'dismissed';
  resolvedBy?: string;
  resolvedAt?: string;
  createdAt: string;
}

export interface UserWarningDoc {
  id: string;
  userUid: string;
  issuedByUid: string;
  reason: string;
  reportId?: string;
  targetType?: 'video' | 'comment' | 'user';
  targetId?: string;
  acknowledged?: boolean;
  createdAt: string;
}

export interface AppealDoc {
  id: string;
  userUid: string;
  userName: string;
  targetType: 'ban' | 'warning' | 'video_removal';
  targetId: string;
  reason: string;
  evidenceNote?: string;
  status: 'pending' | 'approved' | 'rejected';
  reviewerUid?: string;
  reviewerNote?: string;
  reviewedAt?: string;
  createdAt: string;
}

export interface AnalyticsEventDoc {
  id: string;
  videoId: string;
  ownerUid: string;
  viewerUid?: string;
  eventType: 'view' | 'watch_progress' | 'reaction' | 'comment' | 'danmaku' | 'subscribe';
  watchedSec: number;
  videoDurationSec: number;
  maxReachedSec: number;
  source: 'home' | 'search' | 'shorts' | 'channel' | 'direct' | 'playlist' | 'external';
  device: 'mobile' | 'tablet' | 'desktop';
  countryCode: string; // Derived from real Intl / navigator.language telemetry
  publishedHour?: number;
  isDemoVideo?: boolean;
  createdAt: string;
}

export interface PremiereChatDoc {
  id: string;
  videoId: string;
  authorUid: string;
  authorName: string;
  authorAvatar: string;
  text: string;
  createdAt: string;
}

export interface UploadQueueItem {
  id: string;
  fileName: string;
  fileSizeBytes: number;
  mimeType: string;
  status: 'queued' | 'uploading' | 'paused' | 'processing' | 'ready' | 'error' | 'cancelled' | 'needs_reselect';
  bytesUploaded: number;
  totalBytes: number;
  progressPercent: number;
  speedBps: number;
  etaSeconds: number;
  chunkIndex: number;
  totalChunks: number;
  storagePath: string;
  videoId?: string;
  errorMessage?: string;
  detectedType: 'video' | 'short';
  seriesId?: string;
  partNumber?: number;
  durationSec?: number;
  resolutionWidth?: number;
  resolutionHeight?: number;
  codec?: string;
  fps?: number;
  createdAt: string;
  updatedAt: string;
}

export interface FeaturedBannerDoc {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  badgeText: string;
  targetUrl: string;
  videoId?: string;
  order: number;
  enabled: boolean;
  isDemo?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AppConfigDoc {
  id: string; // 'global'
  showDemoBadge: boolean;
  updatedAt: string;
  updatedBy?: string;
}

export interface SearchHistoryDoc {
  id: string;
  uid: string;
  query: string;
  createdAt: string;
}

export interface ZoneSubCategory {
  id: string;
  label: string;
  labelEn: string;
}

export type ZoneMoodGroup = 'hiburan' | 'kreatif' | 'gaya';

export interface ZoneDefinition {
  id: string;
  name: string;
  nameEn: string;
  description: string;
  descriptionEn?: string;
  tagline?: string;
  taglineEn?: string;
  coverImage: string;
  mood?: ZoneMoodGroup;
  icon: string;
  accentColor: string;
  gradient: string;
  subCategories: ZoneSubCategory[];
}

export interface DemoSeedProgress {
  phase: 'idle' | 'users' | 'channels' | 'videos' | 'shorts' | 'extras' | 'banners' | 'deleting' | 'done' | 'error' | 'cancelled';
  current: number;
  total: number;
  percent: number;
  message: string;
}

export interface NotificationItem {
  id: string;
  author: string;
  channelId?: string;
  seriesId?: string;
  title: string;
  message: string;
  timeAgo: string;
  read: boolean;
  avatar?: string;
  thumbnailUrl?: string;
  type: 'upload' | 'system' | 'comment' | 'like' | 'mention' | 'dm' | 'circle' | 'repost' | 'release_reminder' | 'contribution' | 'digest';
  section: 'important' | 'today' | 'older';
  videoId?: string;
  targetUrl?: string;
  isSpoiler?: boolean;
  videoSpoilerHeavy?: boolean;
  digestGroupKey?: string;
  dedupeKey?: string;
  isPriority?: boolean;
  createdAt?: string;
}

export interface ToastMessage {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error';
  message: string;
  duration?: number;
}

export type TransactionType = 'income' | 'withdrawal' | 'topup' | 'gift' | 'reward';

export interface ShellTransaction {
  id: string;
  date: string;
  monthKey: string; // e.g. '2026-11'
  title: string;
  type: 'income' | 'expenditure';
  subType: TransactionType;
  amount: number; // in KuroCoins
  fiatAmount: number; // e.g. Rp 1.000 / KuroCoin or USD
  status: 'completed' | 'in_review' | 'failed';
  paymentMethod?: string;
  orderNumber?: string;
  note?: string;
}

export type KuroCoinTransaction = ShellTransaction;

export interface HelpCategory {
  id: string;
  title: string;
  iconName: string;
  description: string;
}

export interface HelpArticle {
  id: string;
  categoryId: string;
  title: string;
  content: string;
  popular?: boolean;
}

export type PermissionKey =
  | 'camera'
  | 'microphone'
  | 'storage'
  | 'phone'
  | 'contacts'
  | 'location'
  | 'calendar'
  | 'sensors';

export interface PermissionDefinition {
  key: PermissionKey;
  name: string;
  category: 'primary' | 'optional';
  badge: string;
  description: string;
  detail: string;
  reason: string;
}

// =========================================================================
// Stage 8: Social Hub (Direct Messages, Dynamics Feed, Circles & Safety)
// =========================================================================

export type WhoCanMessageSetting = 'everyone' | 'followers' | 'nobody';

export interface ConversationMemberInfo {
  uid: string;
  displayName: string;
  username: string;
  avatarUrl: string;
}

export interface ConversationDoc {
  id: string;
  type: 'direct' | 'group';
  title?: string;
  avatarUrl?: string;
  participantUids: string[];
  participants: ConversationMemberInfo[];
  createdByUid: string;
  status: 'active' | 'request';
  requestedByUid?: string;
  recipientUid?: string;
  lastMessageText?: string;
  lastMessageSenderUid?: string;
  lastMessageAt: string;
  unreadCounts: Record<string, number>;
  lastReadAt?: Record<string, string>;
  mutedBy?: Record<string, boolean>;
  archivedBy?: Record<string, boolean>;
  pinnedBy?: Record<string, boolean>;
  createdAt: string;
  updatedAt: string;
}

export interface DirectMessageDoc {
  id: string;
  conversationId: string;
  participantUids: string[];
  senderUid: string;
  senderName: string;
  senderAvatar: string;
  text: string;
  imageUrl?: string;
  sharedVideo?: SharedVideoSnapshot;
  replyTo?: {
    messageId: string;
    senderName: string;
    textPreview: string;
  };
  reactions?: Record<string, string[]>;
  isEdited?: boolean;
  editedAt?: string;
  isDeleted?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface TypingStatusDoc {
  id: string; // `${conversationId}_${uid}`
  conversationId: string;
  uid: string;
  displayName: string;
  expiresAt: string;
}

export interface PostCommentDoc {
  id: string;
  postId: string;
  authorUid: string;
  authorName: string;
  authorUsername?: string;
  authorAvatar: string;
  text: string;
  createdAt: string;
}

export type CircleType = 'anime' | 'topic' | 'channel';
export type CircleRole = 'owner' | 'moderator' | 'member';
export type CircleMemberStatus = 'active' | 'pending' | 'banned';

export interface CircleDoc {
  id: string;
  name: string;
  description: string;
  rules: string[];
  type: CircleType;
  topicTag: string;
  zoneId?: string;
  linkedChannelId?: string;
  avatarUrl: string;
  bannerUrl: string;
  visibility: 'public' | 'private';
  inviteCode: string;
  ownerUid: string;
  ownerName: string;
  membersCount: number;
  postsCount: number;
  slowModeSec: number;
  wordFilter: string[];
  pinnedPostId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CircleMemberDoc {
  id: string; // `${circleId}_${uid}`
  circleId: string;
  uid: string;
  displayName: string;
  username: string;
  avatarUrl: string;
  role: CircleRole;
  status: CircleMemberStatus;
  mutedUntil?: string;
  managedByOwner?: boolean;
  joinedAt: string;
  updatedAt: string;
}

export interface CircleRoomDoc {
  id: string;
  circleId: string;
  name: string;
  description?: string;
  createdByUid: string;
  order: number;
  createdAt: string;
}

export interface CircleMessageDoc {
  id: string;
  circleId: string;
  roomId: string;
  senderUid: string;
  senderName: string;
  senderAvatar: string;
  text: string;
  imageUrl?: string;
  sharedVideo?: SharedVideoSnapshot;
  isDeleted?: boolean;
  createdAt: string;
}

export interface CircleEventDoc {
  id: string;
  circleId: string;
  circleName: string;
  title: string;
  description?: string;
  videoId: string;
  videoTitle: string;
  videoThumbnailUrl: string;
  scheduledAt: string;
  hostUid: string;
  hostName: string;
  rsvpUids: string[];
  reminderUids: string[];
  createdAt: string;
  updatedAt: string;
}

export interface UserBlockDoc {
  id: string; // `${ownerUid}_${targetUid}`
  ownerUid: string;
  targetUid: string;
  targetName: string;
  targetUsername: string;
  targetAvatar: string;
  mode: 'block' | 'mute';
  createdAt: string;
}

export interface TrendingHashtag {
  tag: string;
  count: number;
}

// ==========================================
// Stage 9: Gamification & Rewards
// ==========================================
export type GamificationLevelId = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export interface LevelConfig {
  level: GamificationLevelId;
  name: string;
  nameId: string;
  minExp: number;
  dailyCoinCap: number;
  commentMaxChars: number;
  unlockedDanmuColors: string[];
  unlockedDanmuStyles: DanmakuStyleId[];
  perks: string[];
  perksId: string[];
}

export interface GamificationDailyCaps {
  dateKey: string; // YYYY-MM-DD
  watchExp: number;
  commentExp: number;
  uploadExp: number;
  likeReceivedExp: number;
  checkInExp: number;
  totalExp: number;
  dailyCoins: number;
}

export interface GamificationStats {
  watchMinutes: number;
  videosWatchedCount: number;
  commentsPosted: number;
  videosUploaded: number;
  likesReceived: number;
  channelsFollowed: number;
  videosShared: number;
  missionsClaimed: number;
  contributionsApproved?: number;
}

export type MascotOutfitId =
  | 'none'
  | 'sailor_cap'
  | 'cyber_visor'
  | 'sakura_bow'
  | 'crown_aurora'
  | 'oni_mask'
  | (string & {});

export interface GamificationProfileDoc {
  id: string; // uid
  uid: string;
  exp: number;
  level: GamificationLevelId;
  virtualCoins: number;
  lifetimeCoinsEarned: number;
  lifetimeCoinsSpent: number;
  streakDays: number;
  longestStreak: number;
  lastCheckInDate: string | null; // YYYY-MM-DD
  streakFreezeCount: number;
  streakFrozenDates: string[];
  dailyCaps: GamificationDailyCaps;
  stats: GamificationStats;
  equippedFrameId: string | null;
  equippedThemeId: string | null;
  equippedDanmakuStyleId: DanmakuStyleId;
  equippedDanmakuColor: string;
  equippedMascotOutfitId: MascotOutfitId;
  equippedStickerPackIds: string[];
  showcasedBadgeIds: string[]; // max 3
  optOutLeaderboard: boolean;
  watchedVideoIdsToday: string[];
  activeUtilityBoosts?: Record<string, ActiveUtilityBoost>;
  createdAt: string;
  updatedAt: string;
}

export interface ActiveUtilityBoost {
  itemId: string;
  familySlug: string;
  badgeTag: string;
  powerPct: number;
  activatedAt: string;
  expiresAt: string;
}

export interface CoinExpLedgerDoc {
  id: string;
  uid: string;
  type: 'exp' | 'coin' | 'both' | 'freeze' | 'spend';
  action: string;
  expDelta: number;
  coinDelta: number;
  title: string;
  titleId: string;
  note?: string;
  createdAt: string;
}

export type MissionPeriod = 'daily' | 'weekly' | 'one_time' | 'seasonal';

export type MissionActionType =
  | 'watch_videos'
  | 'watch_minutes'
  | 'post_comment'
  | 'follow_channel'
  | 'share_video'
  | 'upload_video'
  | 'receive_like'
  | 'daily_checkin';

export interface MissionDefinitionDoc {
  id: string;
  title: string;
  titleId: string;
  description: string;
  descriptionId: string;
  period: MissionPeriod;
  actionType: MissionActionType;
  targetCount: number;
  rewardExp: number;
  rewardCoins: number;
  seasonalEventId?: string;
  enabled: boolean;
  order: number;
  createdAt: string;
  updatedAt: string;
}

export interface UserMissionProgressDoc {
  id: string; // `${uid}_${missionId}_${periodKey}`
  uid: string;
  missionId: string;
  periodKey: string;
  progress: number;
  completed: boolean;
  claimed: boolean;
  claimedAt?: string;
  updatedAt: string;
}

export type BadgeRarity = 'common' | 'rare' | 'epic' | 'legendary' | 'limited';

export type BadgeConditionType =
  | 'level'
  | 'watch_minutes'
  | 'videos_watched'
  | 'comments_posted'
  | 'videos_uploaded'
  | 'likes_received'
  | 'channels_followed'
  | 'videos_shared'
  | 'streak_days'
  | 'missions_claimed'
  | 'coins_earned'
  | 'cosmetics_owned'
  | 'contributions_approved'
  | 'seasonal_event';

export interface AchievementDoc {
  id: string;
  code: string;
  title: string;
  titleId: string;
  description: string;
  descriptionId: string;
  category: 'watching' | 'community' | 'creator' | 'streak' | 'collector' | 'seasonal';
  rarity: BadgeRarity;
  difficulty: import('../config/sfxConfig').Difficulty;
  iconKey: string;
  conditionType: BadgeConditionType;
  targetValue: number;
  rewardExp: number;
  rewardCoins: number;
  seasonalEventId?: string;
  enabled: boolean;
}

export interface UserAchievementDoc {
  id: string; // `${uid}_${achievementId}`
  uid: string;
  achievementId: string;
  unlockedAt: string;
  progress: number;
}

export type ShopCategory =
  | 'avatar_frame'
  | 'profile_theme'
  | 'danmaku_style'
  | 'sticker_pack'
  | 'mascot_outfit'
  | 'consumable';

export interface ShopItemDoc {
  id: string;
  name: string;
  nameId: string;
  description: string;
  descriptionId: string;
  category: ShopCategory;
  priceCoins: number;
  rarity: BadgeRarity;
  previewToken: string;
  minLevel: GamificationLevelId;
  seasonalEventId?: string;
  enabled: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface UserInventoryDoc {
  id: string; // `${uid}_${itemId}`
  uid: string;
  itemId: string;
  quantity: number;
  acquiredAt: string;
  source: 'shop' | 'checkin' | 'event' | 'reward';
}

export interface SeasonalEventDoc {
  id: string;
  title: string;
  titleId: string;
  description: string;
  descriptionId: string;
  badgeText: string;
  accentColor: string;
  startAt: string;
  endAt: string;
  enabled: boolean;
  featuredBadgeId?: string;
  createdAt: string;
  updatedAt: string;
}

export type LeaderboardMetric = 'viewer_exp' | 'creator_views' | 'creator_likes';
export type LeaderboardPeriod = 'weekly' | 'monthly';

export interface LeaderboardEntry {
  rank: number;
  uid: string;
  displayName: string;
  username: string;
  avatarUrl: string;
  level: number;
  score: number;
  zone: string;
  equippedFrameId?: string | null;
  verified?: boolean;
}

export interface KuroMascotEvent {
  id: string;
  kind: 'level_up' | 'achievement' | 'checkin' | 'break_reminder' | 'mission_claim' | 'utility_use';
  title: string;
  message: string;
  mood: MascotExpression;
  badgeId?: string;
  level?: number;
  timestamp: number;
}

// =========================================================================
// Stage 10: Viewer Power Tools
// =========================================================================

export interface ClipDoc {
  id: string;
  videoId: string;
  videoTitle: string;
  videoThumbnailUrl: string;
  channelId: string;
  channelName: string;
  creatorUid: string;
  creatorName: string;
  creatorAvatar?: string;
  title: string;
  startSec: number;
  endSec: number;
  durationSec: number;
  viewsCount: number;
  likesCount: number;
  likedByUids?: string[];
  isSpoiler?: boolean;
  isDemo?: boolean;
  createdAt: string;
  updatedAt: string;
}

export type ViewerNoteKind = 'note' | 'bookmark';

export interface ViewerNoteDoc {
  id: string;
  uid: string;
  videoId: string;
  videoTitle?: string;
  videoThumbnailUrl?: string;
  timeSec: number;
  kind: ViewerNoteKind;
  title?: string;
  color?: string;
  text: string;
  createdAt: string;
  updatedAt: string;
}

export type CommunitySuggestionType = 'chapter' | 'skip_intro' | 'skip_outro';
export type CommunitySuggestionStatus = 'pending' | 'approved' | 'rejected';

export interface CommunitySuggestionDoc {
  id: string;
  videoId: string;
  type: CommunitySuggestionType;
  label: string;
  startSec: number;
  endSec?: number;
  proposerUid: string;
  proposerName: string;
  upvoterUids: string[];
  upvotes: number;
  status: CommunitySuggestionStatus;
  reviewedByUid?: string;
  reviewedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface SubtitleIndexPosting {
  videoId: string;
  trackId: string;
  language: string;
  startSec: number;
  endSec: number;
  text: string;
}

export interface SubtitleIndexDoc {
  id: string; // normalized lowercase token
  token: string;
  postings: SubtitleIndexPosting[];
  updatedAt: string;
}

export interface ChannelPlaybackPrefDoc {
  id: string; // `${uid}_${channelId}`
  uid: string;
  channelId: string;
  channelName: string;
  speed: number;
  subtitleLanguage?: string;
  audioLanguage?: string;
  updatedAt: string;
}

export interface WellbeingLogDoc {
  id: string; // `${uid}_${dateKey}` (YYYY-MM-DD)
  uid: string;
  dateKey: string;
  totalSec: number;
  byZoneSec: Record<string, number>;
  byChannel: Record<string, { channelName: string; sec: number }>;
  videosCount: number;
  watchedVideoIds: string[];
  updatedAt: string;
}

export interface WellbeingSettings {
  dailyLimitEnabled: boolean;
  dailyLimitMinutes: number;
  breakReminderEnabled: boolean;
  breakIntervalMinutes: number;
  bedtimeEnabled: boolean;
  bedtimeStartHour: number; // 0..23
  bedtimeStartMinute?: number; // 0..59
  bedtimeEndHour: number; // 0..23
  bedtimeEndMinute?: number; // 0..59
  bedtimeManualOverride?: boolean;
}

// =========================================================================
// Stage 11: Animation Platform Expansion
// =========================================================================

export type WatchlistStatus = 'watching' | 'plan_to_watch' | 'completed' | 'dropped';

export interface SeriesDoc {
  id: string;
  ownerUid: string;
  channelId: string;
  channelName: string;
  channelHandle?: string;
  channelAvatar: string;
  title: string;
  synopsis: string;
  coverUrl: string;
  tags: string[];
  zone: string;
  status: 'ongoing' | 'completed' | 'upcoming';
  releaseDayOfWeek?: number; // 0 (Sun) .. 6 (Sat)
  releaseTimeUtc?: string; // HH:mm
  followersCount: number;
  ratingAvg: number;
  ratingCount: number;
  seasonsCount?: number;
  episodesCount?: number;
  isDemo?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface SeriesSeasonDoc {
  id: string;
  seriesId: string;
  ownerUid: string;
  seasonNumber: number;
  title: string;
  synopsis?: string;
  releaseYear?: number;
  order: number;
  createdAt: string;
  updatedAt: string;
}

export interface SeriesEpisodeDoc {
  id: string;
  seriesId: string;
  seasonId: string;
  ownerUid: string;
  episodeNumber: number;
  title: string;
  coverUrl: string;
  synopsis: string;
  releaseDate: string; // ISO 8601 UTC timestamp
  videoId: string;
  durationSec?: number;
  spoilerHeavy?: boolean;
  order: number;
  createdAt: string;
  updatedAt: string;
}

export interface SeriesWatchlistDoc {
  id: string; // `${uid}_${seriesId}`
  uid: string;
  seriesId: string;
  status: WatchlistStatus;
  updatedAt: string;
}

export interface SeriesFollowDoc {
  id: string; // `${uid}_${seriesId}`
  uid: string;
  seriesId: string;
  createdAt: string;
}

export interface SeriesRatingDoc {
  id: string; // `${uid}_${seriesId}`
  uid: string;
  seriesId: string;
  score: number; // 1..10
  review?: string;
  updatedAt: string;
}

export interface EpisodeProgressDoc {
  id: string; // `${uid}_${videoId}`
  uid: string;
  videoId: string;
  seriesId?: string;
  seasonId?: string;
  episodeId?: string;
  currentTimeSec: number;
  durationSec: number;
  progress: number; // 0..1
  watched: boolean; // Auto true at >= 0.90
  updatedAt: string;
}

export interface ReleaseScheduleDoc {
  id: string;
  seriesId: string;
  seasonId?: string;
  episodeId?: string;
  ownerUid: string;
  seriesTitle: string;
  episodeNumber: number;
  episodeTitle: string;
  coverUrl: string;
  zone: string;
  releaseAtIso: string; // Stored strictly in UTC ISO-8601
  videoId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface EpisodeReminderDoc {
  id: string; // `${uid}_${scheduleId}`
  uid: string;
  scheduleId: string;
  seriesId: string;
  seriesTitle: string;
  episodeTitle: string;
  releaseAtIso: string;
  notifiedAt?: string;
  pushSentAt?: string;
  createdAt: string;
}

export type ContributionType = 'subtitle' | 'audio';
export type ContributionStatus = 'pending' | 'approved' | 'rejected';

export interface ContributionSubmissionDoc {
  id: string;
  videoId: string;
  videoTitle: string;
  videoOwnerUid: string;
  contributorUid: string;
  contributorName: string;
  contributorAvatar?: string;
  type: ContributionType;
  language: string;
  label: string;
  format: 'vtt' | 'srt' | 'ass' | 'mp3' | 'wav' | 'webm' | 'mp4' | 'm4a' | 'ogg';
  storagePath: string;
  srcUrl: string;
  rawText?: string; // Previewable converted WebVTT for subtitle submissions
  notes?: string;
  version: number;
  status: ContributionStatus;
  rejectionReason?: string;
  reviewedByUid?: string;
  reviewedAt?: string;
  approvedTrackId?: string;
  requestId?: string;
  expAwardedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ContributionRequestDoc {
  id: string;
  videoId: string;
  videoTitle: string;
  type: ContributionType;
  language: string;
  requesterUid: string;
  requesterName: string;
  note?: string;
  upvoterUids: string[];
  upvotes: number;
  claimedByUid?: string;
  claimedByName?: string;
  claimedAt?: string;
  status: 'open' | 'claimed' | 'fulfilled';
  submissionId?: string;
  createdAt: string;
  updatedAt: string;
}

export type InteractiveEventType = 'decision' | 'quiz' | 'poll';

export interface InteractiveChoice {
  id: string;
  label: string;
  targetTimestampSec?: number;
  targetVideoId?: string;
  isCorrect?: boolean;
}

export interface InteractiveEventDoc {
  id: string;
  videoId: string;
  ownerUid: string;
  type: InteractiveEventType;
  timestampSec: number;
  title: string;
  prompt: string;
  explanation?: string;
  countdownSec?: number;
  choices: InteractiveChoice[];
  createdAt: string;
  updatedAt: string;
}

export interface InteractiveResponseDoc {
  id: string; // `${uid}_${eventId}`
  uid: string;
  videoId: string;
  eventId: string;
  eventType: InteractiveEventType;
  choiceId: string;
  createdAt: string;
}

export interface InteractivePathStep {
  eventId: string;
  eventTitle: string;
  choiceId: string;
  choiceLabel: string;
  timestampSec: number;
  chosenAt: string;
}

export interface InteractivePathDoc {
  id: string; // `${uid}_${videoId}`
  uid: string;
  videoId: string;
  steps: InteractivePathStep[];
  completed: boolean;
  updatedAt: string;
}

export type TimelineReactionEmoji = '🔥' | '😂' | '😮' | '😭' | '💖' | '👏';

export interface TimelineReactionDoc {
  id: string;
  videoId: string;
  uid: string;
  emoji: TimelineReactionEmoji;
  timeSec: number;
  bucketSec: number; // Math.floor(timeSec / bucketSize)
  createdAt: string;
}

// =========================================================================
// Stage 13: Adaptive Performance, Security Center, Spoiler Guard & Mood Discovery
// =========================================================================

export type PerformanceTier = 'low' | 'mid' | 'high';
export type PerformanceMode = 'auto' | 'smooth' | 'battery_saver' | 'max_quality';
export type PreviewQualityLevel = 'full' | 'sprite' | 'off';
export type AnimationBudgetLevel = 'full' | 'balanced' | 'minimal';

export interface PerformanceSettings {
  mode: PerformanceMode;
  autoDegradeEnabled: boolean;
  prefetchEnabled: boolean;
}

export type SecurityAuditActionType =
  | 'login_success'
  | 'login_failed'
  | 'login_mfa_challenge'
  | 'login_mfa_failed'
  | 'new_device_login'
  | 'session_revoked'
  | 'sessions_revoked_all_other'
  | 'password_changed'
  | 'mfa_totp_enabled'
  | 'mfa_totp_disabled'
  | 'mfa_totp_verified'
  | 'mfa_totp_failed'
  | 'mfa_passkey_added'
  | 'mfa_passkey_removed'
  | 'mfa_passkey_verified'
  | 'recovery_codes_generated'
  | 'recovery_code_used'
  | 'app_lock_updated'
  | 'app_lock_unlocked'
  | 'app_lock_failed'
  | 'rate_limit_triggered';

export interface SecurityAuditLogDoc {
  id: string;
  uid: string;
  actorName?: string;
  action: SecurityAuditActionType;
  severity: 'info' | 'warning' | 'critical';
  summary: string;
  sessionId?: string;
  deviceName?: string;
  browser?: string;
  metadata?: Record<string, string | number | boolean>;
  createdAt: string;
}

export interface WebAuthnCredentialRecord {
  credentialId: string;
  label: string;
  transports?: string[];
  createdAt: string;
  lastUsedAt?: string;
}

export interface RecoveryCodeEntry {
  id: string;
  hashHex: string; // SHA-256 hex digest only (never plaintext)
  usedAt?: string;
}

export interface MfaCredentialDoc {
  id: string; // user uid
  uid: string;
  totpEnabled: boolean;
  totpLabel?: string;
  totpVerifierKey?: string; // PBKDF2 + AES-GCM encrypted payload (never plaintext)
  totpIvHex?: string;
  totpSaltHex?: string;
  totpLastUsedStep?: number;
  totpFailedAttempts?: number;
  totpLockoutUntil?: string;
  webauthnCredentials: WebAuthnCredentialRecord[];
  recoveryCodes: RecoveryCodeEntry[];
  recoveryGeneratedAt?: string;
  appLockEnabled: boolean;
  appLockPinHash?: string;
  appLockPinSalt?: string;
  appLockAutoMinutes: 0 | 1 | 5 | 15;
  appLockHideOnBackground: boolean;
  updatedAt: string;
}

export type SpoilerStrictness = 'strict' | 'balanced' | 'spoiler_only';

export interface SpoilerGuardSettings {
  enabled: boolean;
  strictness: SpoilerStrictness;
  revealAllTemporary: boolean;
  perSeriesOverrides: Record<string, boolean>; // seriesId -> true (protect) / false (allow spoilers)
}

export interface SpoilerProgressDoc {
  id: string; // `${uid}_${videoId}`
  uid: string;
  videoId: string;
  maxReachedSec: number;
  updatedAt: string;
}

export type MoodId =
  | 'chill'
  | 'hype'
  | 'focus'
  | 'cozy'
  | 'emotional'
  | 'funny'
  | 'dark'
  | 'educational';

export interface MoodVoteDoc {
  id: string; // `${videoId}_${uid}`
  videoId: string;
  uid: string;
  mood: MoodId;
  createdAt: string;
  updatedAt: string;
}

// =========================================================================
// Stage 14: Interactive & Community Tools (X-Ray, Synced Lyrics, Duet,
// Incognito/Vault/Auto-Delete, Study Mode & Deterministic SM-2)
// =========================================================================

export type XRayCardCategory =
  | 'character'
  | 'voice_actor'
  | 'music_track'
  | 'location'
  | 'trivia';

export type XRayCardStatus = 'published' | 'draft' | 'pending' | 'rejected';

export interface XRayCardDoc {
  id: string;
  videoId: string;
  ownerUid: string;
  category: XRayCardCategory;
  title: string;
  description: string;
  imageUrl?: string;
  storagePath?: string;
  linkUrl?: string;
  startSec: number;
  endSec: number;
  isSpoiler?: boolean;
  status: XRayCardStatus;
  order: number;
  contributorUid?: string;
  contributorName?: string;
  createdAt: string;
  updatedAt: string;
}

export interface XRaySuggestionDoc {
  id: string;
  videoId: string;
  videoTitle: string;
  videoOwnerUid: string;
  proposerUid: string;
  proposerName: string;
  category: XRayCardCategory;
  title: string;
  description: string;
  imageUrl?: string;
  linkUrl?: string;
  startSec: number;
  endSec: number;
  isSpoiler?: boolean;
  status: 'pending' | 'approved' | 'rejected';
  reviewerUid?: string;
  reviewerNote?: string;
  reviewedAt?: string;
  publishedCardId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface LyricWordSegment {
  text: string;
  startSec: number;
  endSec: number;
}

export interface LyricLine {
  id: string;
  startSec: number;
  endSec: number;
  text: string;
  secondaryText?: string; // romanization / secondary translation
  words?: LyricWordSegment[];
}

export interface ParsedLyricsTrack {
  format: 'lrc' | 'elrc' | 'vtt';
  lines: LyricLine[];
  hasWordTiming: boolean;
  errors: string[];
  warnings: string[];
}

export type DuetLayoutMode = 'side_by_side' | 'pip' | 'vertical';

export interface DuetSourceMeta {
  originalVideoId: string;
  originalTitle: string;
  originalChannelName: string;
  originalChannelId?: string;
  originalThumbnailUrl?: string;
  layout: DuetLayoutMode;
  syncOffsetMs: number;
  trimStartSec: number;
  trimEndSec: number;
}

export type HistoryAutoDeletePeriod = '3m' | '18m' | '36m' | 'never';

export interface PrivateVaultDoc {
  id: string; // uid
  uid: string;
  quickHide: boolean;
  videoIds: string[];
  playlistIds: string[];
  updatedAt: string;
}

export interface VocabularyEntryDoc {
  id: string;
  uid: string;
  word: string;
  normalizedWord: string;
  reading?: string;
  meaning: string;
  contextLine: string;
  language: string;
  videoId: string;
  videoTitle: string;
  timestampSec: number;
  lineStartSec?: number;
  lineEndSec?: number;
  tags?: string[];
  createdAt: string;
  updatedAt: string;
}

export type Sm2QualityRating = 0 | 1 | 2 | 3 | 4 | 5;

export interface StudyReviewLogEntry {
  reviewedAt: string;
  quality: Sm2QualityRating;
  intervalDays: number;
  easeFactor: number;
}

export interface StudyCardDoc {
  id: string;
  uid: string;
  vocabularyId: string;
  repetitions: number;
  intervalDays: number;
  easeFactor: number;
  dueDate: string; // ISO UTC date/timestamp
  lastReviewedAt?: string;
  reviewHistory: StudyReviewLogEntry[];
  createdAt: string;
  updatedAt: string;
}

// ==================== STAGE 15: TIME CAPSULE & MEMORIES, VOICE CHAT, A/B TESTING, HIGHLIGHTS, PRE-FLIGHT QA ====================

export type TimeCapsuleStatus = 'scheduled' | 'published' | 'cancelled' | 'failed';

export interface TimeCapsuleDoc {
  id: string;
  videoId: string;
  authorUid: string;
  authorName: string;
  authorAvatar?: string;
  parentId?: string | null;
  text: string;
  imageUrl?: string;
  imageName?: string;
  isSpoiler?: boolean;
  unlockAtUtc: string;
  timezone: string;
  status: TimeCapsuleStatus;
  publishedCommentId?: string;
  publishedAt?: string;
  lastError?: string;
  notificationRetryCount?: number;
  notificationDelivered?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface TimeCapsulePublicDto {
  id: string;
  videoId: string;
  authorUid: string;
  authorName: string;
  authorAvatar?: string;
  parentId?: string | null;
  unlockAtUtc: string;
  timezone: string;
  status: TimeCapsuleStatus;
  isLocked: boolean;
  canManage: boolean;
  text?: string;
  imageUrl?: string;
  imageName?: string;
  isSpoiler?: boolean;
  publishedCommentId?: string;
  publishedAt?: string;
  lastError?: string;
  createdAt: string;
  updatedAt: string;
}

export type MemoryItemKind = 'history' | 'clip_created' | 'clip_liked' | 'achievement';

export interface MemoryItem {
  id: string;
  kind: MemoryItemKind;
  year: number;
  occurredAt: string;
  title: string;
  subtitle: string;
  thumbnailUrl?: string;
  targetPath: string;
  videoId?: string;
  clipId?: string;
  achievementId?: string;
  badgeText?: string;
}

export interface MemoryDayGroup {
  year: number;
  yearsAgo: number;
  items: MemoryItem[];
}

export interface MemoriesFeedResult {
  monthDayKey: string;
  timezone: string;
  incognitoPaused: boolean;
  totalItems: number;
  groups: MemoryDayGroup[];
}

export interface VoiceIceServerConfig {
  stunUrls: string[];
  turnUrl?: string;
  turnUsername?: string;
  turnCredential?: string;
  updatedAt?: string;
}

export interface WatchRoomVoicePeerDoc {
  id: string; // `${roomId}_${uid}`
  roomId: string;
  videoId: string;
  uid: string;
  displayName: string;
  avatarUrl?: string;
  muted: boolean;
  deafened: boolean;
  speaking: boolean;
  micMode: 'ptt' | 'open';
  joinedAt: string;
  lastHeartbeatAt: string;
}

export interface WatchRoomVoiceSignalDoc {
  id: string;
  roomId: string;
  fromUid: string;
  toUid: string;
  kind: 'offer' | 'answer' | 'ice' | 'leave';
  payload: string;
  createdAt: string;
}

export type AbExperimentStatus = 'draft' | 'running' | 'paused' | 'completed' | 'rolled_back';
export type AbExperimentDecisionStatus =
  | 'insufficient_sample'
  | 'inconclusive'
  | 'guardrail_blocked'
  | 'winner_found'
  | 'manual_override';

export interface AbVariantConfig {
  id: string; // 'control' | 'v2' | 'v3'
  label: string;
  title: string;
  thumbnailUrl: string;
  isControl: boolean;
}

export interface AbVariantMetric {
  variantId: string;
  impressions: number;
  clicks: number;
  ctr: number; // 0..1
  totalWatchSec: number;
  avgWatchSec: number;
}

export interface AbExperimentAuditEntry {
  at: string;
  actorUid: string;
  action: string;
  note: string;
}

export interface AbExperimentDoc {
  id: string;
  videoId: string;
  ownerUid: string;
  status: AbExperimentStatus;
  baselineTitle: string;
  baselineThumbnailUrl: string;
  variants: AbVariantConfig[];
  minImpressionsPerVariant: number;
  minWatchRatioVsControl: number;
  winningVariantId?: string;
  appliedVariantId?: string;
  auditLog: AbExperimentAuditEntry[];
  startedAt?: string;
  endedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AbExperimentEventDoc {
  id: string;
  experimentId: string;
  videoId: string;
  ownerUid: string;
  variantId: string;
  viewerKey: string;
  eventType: 'impression' | 'click' | 'watch_time';
  watchSecDelta?: number;
  sessionKey: string;
  createdAt: string;
}

export interface AbDecisionResult {
  status: AbExperimentDecisionStatus;
  leaderVariantId: string | null;
  controlVariantId: string;
  zScore: number;
  pValue: number;
  isSignificant95: boolean;
  guardrailPassed: boolean;
  reason: string;
  metrics: AbVariantMetric[];
}

export interface HighlightVoteDoc {
  id: string; // `${videoId}_${uid}`
  videoId: string;
  clipId: string;
  uid: string;
  createdAt: string;
  updatedAt: string;
}

export type HighlightVotingWindowState = 'open' | 'closed' | 'always';

export interface HighlightConfigDoc {
  id: string; // videoId
  videoId: string;
  ownerUid: string;
  enabled: boolean;
  mode: 'auto' | 'curated';
  votingWindow: HighlightVotingWindowState;
  votingEndsAt?: string;
  pinnedClipIds: string[];
  curatedClipIds: string[];
  updatedAt: string;
}

export interface HighlightLeaderboardEntry {
  clip: ClipDoc;
  votesCount: number;
  rank: number;
  isTied: boolean;
  isPinned: boolean;
  sourceMode: 'auto' | 'curated';
  hasViewerVoted: boolean;
  spoilerMasked: boolean;
}

export type PreflightSeverity = 'critical' | 'warning' | 'informational';
export type PreflightCapabilityStatus = 'confirmed' | 'estimated' | 'unsupported';

export interface PreflightFinding {
  id: string;
  category: 'audio' | 'video' | 'subtitle' | 'thumbnail' | 'metadata';
  severity: PreflightSeverity;
  title: string;
  description: string;
  affectedAsset: string;
  timeRangeSec?: [number, number];
  fixHint: string;
}

export interface PreflightMetricSummary {
  audioLoudnessStatus: PreflightCapabilityStatus;
  estimatedRmsDbfs?: number;
  peakDbfs?: number;
  clippedSampleRatio?: number;
  silenceSegmentsCount?: number;
  videoBlackFrameStatus: PreflightCapabilityStatus;
  blackFrameRatio?: number;
  durationDeltaStatus: PreflightCapabilityStatus;
  audioDurationSec?: number;
  videoDurationSec?: number;
  durationDeltaSec?: number;
  subtitleChecksStatus: PreflightCapabilityStatus;
  thumbnailChecksStatus: PreflightCapabilityStatus;
}

export interface PreflightReportDoc {
  id: string; // videoId
  videoId: string;
  ownerUid: string;
  fingerprint: string;
  status: 'passed' | 'warnings' | 'failed' | 'cancelled';
  findings: PreflightFinding[];
  metrics: PreflightMetricSummary;
  acknowledgedWarnings: boolean;
  analyzedAt: string;
}

// =========================================================================
// Stage 16: Ecosystem Features (API, Webhooks, Embeds, RSS/OPML, Digest, A11y)
// =========================================================================

export type CreatorApiScope = 'channel:read' | 'videos:read' | 'videos:write_draft';

export interface ApiRateLimitProfile {
  requestsPerMinute: number;
  burstLimit: number;
}

export interface ApiKeyDoc {
  id: string;
  ownerUid: string;
  channelId: string;
  name: string;
  keyPrefix: string; // e.g. 'krt_live_a1b2c3d4'
  keyHashSha256: string; // SHA-256 hex digest only
  scopes: CreatorApiScope[];
  status: 'active' | 'revoked' | 'rotated';
  rateLimit: ApiRateLimitProfile;
  usageCount: number;
  lastUsedAt?: string;
  lastUsedEndpoint?: string;
  rotatedFromKeyId?: string;
  revokedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ApiUsageLogDoc {
  id: string;
  keyId: string;
  keyPrefix: string;
  ownerUid: string;
  endpoint: string;
  method: 'GET' | 'POST';
  statusCode: number;
  latencyMs: number;
  rateLimited: boolean;
  errorCode?: string;
  createdAt: string;
}

export type WebhookEventType = 'new_comment' | 'new_upload' | 'new_follower';

export interface WebhookSubscriptionDoc {
  id: string;
  ownerUid: string;
  channelId: string;
  name: string;
  endpointUrl: string;
  events: WebhookEventType[];
  enabled: boolean;
  revokedAt?: string;
  signingSecretRef: string; // HMAC secret reference/encrypted value (masked in UI after creation/rotation)
  signingSecretHint: string; // Last 4 chars preview e.g. '••••9a2f'
  secretRotatedAt?: string;
  maxAttempts: number; // Bounded retries (default 5)
  timeoutMs: number; // AbortController timeout (default 5000ms)
  lastDeliveredAt?: string;
  lastStatus?: 'delivered' | 'retrying' | 'dead_letter';
  createdAt: string;
  updatedAt: string;
}

export type WebhookDeliveryStatus = 'pending' | 'retrying' | 'delivered' | 'dead_letter' | 'failed';

export interface WebhookDeliveryAttempt {
  attempt: number;
  at: string;
  httpStatus?: number;
  latencyMs: number;
  error?: string;
  nextBackoffMs?: number;
}

export interface WebhookDeliveryDoc {
  id: string;
  webhookId: string;
  ownerUid: string;
  eventId: string; // Stable idempotency identifier
  eventType: WebhookEventType;
  endpointUrl: string;
  payloadJson: string;
  signatureHeader: string;
  timestampSec: number;
  attemptCount: number;
  maxAttempts: number;
  status: WebhookDeliveryStatus;
  nextRetryAt?: string;
  lastError?: string;
  lastHttpStatus?: number;
  attempts: WebhookDeliveryAttempt[];
  createdAt: string;
  updatedAt: string;
}

export interface EmbedConfigOptions {
  videoId: string;
  startSec?: number;
  autoplay?: boolean; // MUST force muted=true when true
  muted?: boolean;
  controls?: boolean;
  audioLang?: string;
  subLang?: string;
  width?: number;
  height?: number;
}

export interface OEmbedResponseDto {
  type: 'video';
  version: '1.0';
  title: string;
  author_name: string;
  author_url: string;
  provider_name: 'KuroTube';
  provider_url: string;
  cache_age: number;
  thumbnail_url: string;
  thumbnail_width: number;
  thumbnail_height: number;
  width: number;
  height: number;
  html: string;
  canonical_url: string;
}

export interface SocialMetaBundleDto {
  videoId: string;
  canonicalUrl: string;
  embedUrl: string;
  title: string;
  description: string;
  imageUrl: string;
  siteName: string;
  twitterCard: 'player' | 'summary_large_image';
  metaTagsHtml: string;
  crawlerLimitationNote: string;
}

export type RssFeedTargetType = 'channel' | 'series' | 'playlist';
export type RssFeedFormat = 'rss' | 'atom';

export interface OpmlImportPreviewItem {
  index: number;
  title: string;
  channelId?: string;
  handle?: string;
  feedUrl?: string;
  htmlUrl?: string;
  resolvedChannelId?: string;
  resolvedChannelName?: string;
  status: 'ready' | 'duplicate' | 'invalid_url' | 'unresolved';
  reason?: string;
}

export type ChannelNotificationRuleMode = 'all' | 'digest' | 'mute';

export interface ChannelNotificationRule {
  channelId: string;
  channelName: string;
  rule: ChannelNotificationRuleMode;
  isPriority: boolean;
  updatedAt: string;
}

export interface NotificationPreferencesDoc {
  id: string; // uid
  uid: string;
  quietHoursEnabled: boolean;
  quietHoursStart: string; // HH:mm e.g. '22:00'
  quietHoursEnd: string;   // HH:mm e.g. '07:00'
  timezone: string;        // Validated IANA zone e.g. 'Asia/Jakarta'
  digestCadence: 'off' | 'daily' | 'weekly';
  digestHourLocal: number; // 0..23
  digestWeeklyDay: number; // 0 (Sun) .. 6 (Sat)
  digestPausedUntil?: string;
  digestSnoozedUntil?: string;
  channelRules: Record<string, ChannelNotificationRule>;
  webPushEnabled: boolean;
  updatedAt: string;
}

export interface DigestEntryItem {
  notificationId: string;
  channelId?: string;
  channelName: string;
  videoId?: string;
  seriesId?: string;
  title: string;
  kind: 'video' | 'episode' | 'comment' | 'system';
  isPriority: boolean;
  targetUrl?: string;
  createdAt: string;
}

export interface NotificationDigestDoc {
  id: string;
  uid: string;
  cadence: 'daily' | 'weekly';
  periodKey: string;
  totalItems: number;
  channelGroupsCount: number;
  summaryText: string;
  items: DigestEntryItem[];
  deliveredInAppAt?: string;
  deliveredPushAt?: string;
  createdAt: string;
}

export interface PushSubscriptionDoc {
  id: string; // `${uid}_${deviceId}`
  uid: string;
  endpoint?: string;
  p256dh?: string;
  auth?: string;
  permissionState: 'default' | 'granted' | 'denied' | 'unsupported';
  serverConfigured: boolean;
  updatedAt: string;
}

export type SubtitleContrastPreset = 'default' | 'high_contrast_dark' | 'high_contrast_yellow' | 'light_box';

export interface SubtitleReadabilityPrefs {
  letterSpacingEm: number; // 0 .. 0.16
  lineHeight: number; // 1.1 .. 2.0
  readingSpeedHints: boolean;
  maxCpsThreshold: number; // default 20 chars/sec
  contrastPreset: SubtitleContrastPreset;
  duckOriginalAudioOnAd: boolean;
  adDuckLevel: number; // 0.1 .. 0.8 (multiplier applied against baseline volume)
  signLanguagePipEnabled: boolean;
  signLanguagePipCorner: 'top_left' | 'top_right' | 'bottom_left' | 'bottom_right';
  signLanguagePipSize: 'sm' | 'md' | 'lg';
}




