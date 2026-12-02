import { lt } from '../../i18n/langHelper';

const DB_NAME = 'kurotube_local_db';
const DB_VERSION = 12;

export const COLLECTIONS = [
  'users',
  'channels',
  'videos',
  'comments',
  'reactions',
  'subscriptions',
  'playlists',
  'history',
  'notifications',
  'tracks',
  'reports',
  'featured_banners',
  'search_history',
  'danmaku',
  'chapters',
  'app_config',
  'not_interested',
  'blobs',
  'upload_chunks',
  'analytics_events',
  'appeals',
  'user_warnings',
  'community_posts',
  'premiere_chats',
  'sessions',
  'dev_mailbox',
  // Stage 8: Social Hub
  'conversations',
  'direct_messages',
  'typing_statuses',
  'post_comments',
  'circles',
  'circle_members',
  'circle_rooms',
  'circle_messages',
  'circle_events',
  'user_blocks',
  // Stage 9: Gamification & Rewards
  'gamification_profiles',
  'gamification_ledgers',
  'mission_definitions',
  'user_missions',
  'achievement_definitions',
  'user_achievements',
  'shop_items',
  'user_inventory',
  'seasonal_events',
  // Stage 10: Viewer Power Tools
  'clips',
  'viewer_notes',
  'community_suggestions',
  'channel_prefs',
  'wellbeing_logs',
  'subtitle_index',
  // Stage 11: Animation Platform Expansion
  'series',
  'series_seasons',
  'series_episodes',
  'series_watchlist',
  'series_follows',
  'series_ratings',
  'episode_progress',
  'release_schedule',
  'episode_reminders',
  'contribution_submissions',
  'contribution_requests',
  'interactive_events',
  'interactive_responses',
  'interactive_paths',
  'timeline_reactions',
  // Stage 13: Security Center, Mood Discovery & Spoiler Guard
  'security_audit_logs',
  'mfa_credentials',
  'mood_votes',
  'spoiler_progress',
  // Stage 14: Interactive & Community Tools
  'xray_cards',
  'xray_suggestions',
  'vocabulary_entries',
  'study_cards',
  'private_vault',
  // Stage 15: Time Capsule, Voice Chat, A/B Testing, Highlights, Pre-Flight QA
  'time_capsules',
  'watch_room_voice_peers',
  'watch_room_voice_signals',
  'ab_experiments',
  'ab_experiment_events',
  'highlight_votes',
  'highlight_configs',
  'preflight_reports',
  // Stage 16: Ecosystem Features (API, Webhooks, Digest & Push)
  'api_keys',
  'api_usage_logs',
  'webhooks',
  'webhook_deliveries',
  'notification_preferences',
  'notification_digests',
  'push_subscriptions',
  // Stage 17: Unified Settings & User Feedback
  'user_settings',
  'feedback',
] as const;

export type CollectionName = typeof COLLECTIONS[number];

let dbPromise: Promise<IDBDatabase> | null = null;

export function getDb(): Promise<IDBDatabase> {
  if (dbPromise) return dbPromise;

  dbPromise = new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !window.indexedDB) {
      reject(new Error(lt('IndexedDB is not supported in this environment', 'IndexedDB tidak didukung pada lingkungan ini')));
      return;
    }

    const request = window.indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;

      // 1. users
      if (!db.objectStoreNames.contains('users')) {
        const store = db.createObjectStore('users', { keyPath: 'id' });
        store.createIndex('username', 'username', { unique: true });
        store.createIndex('email', 'email', { unique: true });
      }

      // 2. channels
      if (!db.objectStoreNames.contains('channels')) {
        const store = db.createObjectStore('channels', { keyPath: 'id' });
        store.createIndex('ownerUid', 'ownerUid', { unique: false });
        store.createIndex('handle', 'handle', { unique: true });
      }

      // 3. videos
      if (!db.objectStoreNames.contains('videos')) {
        const store = db.createObjectStore('videos', { keyPath: 'id' });
        store.createIndex('channelId', 'channelId', { unique: false });
        store.createIndex('ownerUid', 'ownerUid', { unique: false });
        store.createIndex('category', 'category', { unique: false });
        store.createIndex('createdAt', 'createdAt', { unique: false });
      }

      // 4. comments
      if (!db.objectStoreNames.contains('comments')) {
        const store = db.createObjectStore('comments', { keyPath: 'id' });
        store.createIndex('videoId', 'videoId', { unique: false });
        store.createIndex('parentId', 'parentId', { unique: false });
        store.createIndex('createdAt', 'createdAt', { unique: false });
      }

      // 5. reactions
      if (!db.objectStoreNames.contains('reactions')) {
        const store = db.createObjectStore('reactions', { keyPath: 'id' });
        store.createIndex('targetId', 'targetId', { unique: false });
        store.createIndex('uid', 'uid', { unique: false });
      }

      // 6. subscriptions
      if (!db.objectStoreNames.contains('subscriptions')) {
        const store = db.createObjectStore('subscriptions', { keyPath: 'id' });
        store.createIndex('subscriberId', 'subscriberId', { unique: false });
        store.createIndex('channelId', 'channelId', { unique: false });
      }

      // 7. playlists
      if (!db.objectStoreNames.contains('playlists')) {
        const store = db.createObjectStore('playlists', { keyPath: 'id' });
        store.createIndex('ownerUid', 'ownerUid', { unique: false });
      }

      // 8. history
      if (!db.objectStoreNames.contains('history')) {
        const store = db.createObjectStore('history', { keyPath: 'id' });
        store.createIndex('uid', 'uid', { unique: false });
        store.createIndex('watchedAt', 'watchedAt', { unique: false });
      }

      // 9. notifications
      if (!db.objectStoreNames.contains('notifications')) {
        const store = db.createObjectStore('notifications', { keyPath: 'id' });
        store.createIndex('recipientUid', 'recipientUid', { unique: false });
        store.createIndex('createdAt', 'createdAt', { unique: false });
      }

      // 10. tracks
      if (!db.objectStoreNames.contains('tracks')) {
        const store = db.createObjectStore('tracks', { keyPath: 'id' });
        store.createIndex('videoId', 'videoId', { unique: false });
      }

      // 11. reports
      if (!db.objectStoreNames.contains('reports')) {
        const store = db.createObjectStore('reports', { keyPath: 'id' });
        store.createIndex('reporterUid', 'reporterUid', { unique: false });
      }

      // 12. featured_banners (Stage 3)
      if (!db.objectStoreNames.contains('featured_banners')) {
        const store = db.createObjectStore('featured_banners', { keyPath: 'id' });
        store.createIndex('order', 'order', { unique: false });
      }

      // 13. search_history (Stage 3)
      if (!db.objectStoreNames.contains('search_history')) {
        const store = db.createObjectStore('search_history', { keyPath: 'id' });
        store.createIndex('uid', 'uid', { unique: false });
        store.createIndex('createdAt', 'createdAt', { unique: false });
      }

      // 14. danmaku (Stage 3 demo & Stage 4)
      if (!db.objectStoreNames.contains('danmaku')) {
        const store = db.createObjectStore('danmaku', { keyPath: 'id' });
        store.createIndex('videoId', 'videoId', { unique: false });
      }

      // 15. chapters (Stage 3 demo & Stage 4)
      if (!db.objectStoreNames.contains('chapters')) {
        const store = db.createObjectStore('chapters', { keyPath: 'id' });
        store.createIndex('videoId', 'videoId', { unique: false });
      }

      // 16. app_config (Stage 3 Admin toggles)
      if (!db.objectStoreNames.contains('app_config')) {
        db.createObjectStore('app_config', { keyPath: 'id' });
      }

      // 17. not_interested (Stage 3 Feed preferences)
      if (!db.objectStoreNames.contains('not_interested')) {
        const store = db.createObjectStore('not_interested', { keyPath: 'id' });
        store.createIndex('uid', 'uid', { unique: false });
      }

      // Storage Blobs
      if (!db.objectStoreNames.contains('blobs')) {
        db.createObjectStore('blobs', { keyPath: 'path' });
      }

      // Sessions
      if (!db.objectStoreNames.contains('sessions')) {
        const store = db.createObjectStore('sessions', { keyPath: 'id' });
        store.createIndex('uid', 'uid', { unique: false });
        store.createIndex('token', 'token', { unique: true });
      }

      // Dev Mailbox
      if (!db.objectStoreNames.contains('dev_mailbox')) {
        const store = db.createObjectStore('dev_mailbox', { keyPath: 'id' });
        store.createIndex('to', 'to', { unique: false });
      }

      // Stage 7: Chunked Upload Buffers
      if (!db.objectStoreNames.contains('upload_chunks')) {
        const store = db.createObjectStore('upload_chunks', { keyPath: 'id' });
        store.createIndex('uploadId', 'uploadId', { unique: false });
      }

      // Stage 7: Real Analytics Telemetry Events
      if (!db.objectStoreNames.contains('analytics_events')) {
        const store = db.createObjectStore('analytics_events', { keyPath: 'id' });
        store.createIndex('videoId', 'videoId', { unique: false });
        store.createIndex('ownerUid', 'ownerUid', { unique: false });
        store.createIndex('createdAt', 'createdAt', { unique: false });
      }

      // Stage 7: Appeals & Moderation Warnings
      if (!db.objectStoreNames.contains('appeals')) {
        const store = db.createObjectStore('appeals', { keyPath: 'id' });
        store.createIndex('userUid', 'userUid', { unique: false });
        store.createIndex('status', 'status', { unique: false });
      }

      if (!db.objectStoreNames.contains('user_warnings')) {
        const store = db.createObjectStore('user_warnings', { keyPath: 'id' });
        store.createIndex('userUid', 'userUid', { unique: false });
      }

      // Stage 7: Community Posts & Premiere Live Chat
      if (!db.objectStoreNames.contains('community_posts')) {
        const store = db.createObjectStore('community_posts', { keyPath: 'id' });
        store.createIndex('channelId', 'channelId', { unique: false });
        store.createIndex('ownerUid', 'ownerUid', { unique: false });
      }

      if (!db.objectStoreNames.contains('premiere_chats')) {
        const store = db.createObjectStore('premiere_chats', { keyPath: 'id' });
        store.createIndex('videoId', 'videoId', { unique: false });
      }

      // Stage 8: Direct Messages, Post Comments, Circles & Safety
      if (!db.objectStoreNames.contains('conversations')) {
        const store = db.createObjectStore('conversations', { keyPath: 'id' });
        store.createIndex('lastMessageAt', 'lastMessageAt', { unique: false });
      }

      if (!db.objectStoreNames.contains('direct_messages')) {
        const store = db.createObjectStore('direct_messages', { keyPath: 'id' });
        store.createIndex('conversationId', 'conversationId', { unique: false });
        store.createIndex('createdAt', 'createdAt', { unique: false });
      }

      if (!db.objectStoreNames.contains('typing_statuses')) {
        const store = db.createObjectStore('typing_statuses', { keyPath: 'id' });
        store.createIndex('conversationId', 'conversationId', { unique: false });
      }

      if (!db.objectStoreNames.contains('post_comments')) {
        const store = db.createObjectStore('post_comments', { keyPath: 'id' });
        store.createIndex('postId', 'postId', { unique: false });
        store.createIndex('createdAt', 'createdAt', { unique: false });
      }

      if (!db.objectStoreNames.contains('circles')) {
        const store = db.createObjectStore('circles', { keyPath: 'id' });
        store.createIndex('ownerUid', 'ownerUid', { unique: false });
        store.createIndex('topicTag', 'topicTag', { unique: false });
        store.createIndex('inviteCode', 'inviteCode', { unique: false });
      }

      if (!db.objectStoreNames.contains('circle_members')) {
        const store = db.createObjectStore('circle_members', { keyPath: 'id' });
        store.createIndex('circleId', 'circleId', { unique: false });
        store.createIndex('uid', 'uid', { unique: false });
      }

      if (!db.objectStoreNames.contains('circle_rooms')) {
        const store = db.createObjectStore('circle_rooms', { keyPath: 'id' });
        store.createIndex('circleId', 'circleId', { unique: false });
      }

      if (!db.objectStoreNames.contains('circle_messages')) {
        const store = db.createObjectStore('circle_messages', { keyPath: 'id' });
        store.createIndex('roomId', 'roomId', { unique: false });
        store.createIndex('circleId', 'circleId', { unique: false });
        store.createIndex('createdAt', 'createdAt', { unique: false });
      }

      if (!db.objectStoreNames.contains('circle_events')) {
        const store = db.createObjectStore('circle_events', { keyPath: 'id' });
        store.createIndex('circleId', 'circleId', { unique: false });
        store.createIndex('scheduledAt', 'scheduledAt', { unique: false });
      }

      if (!db.objectStoreNames.contains('user_blocks')) {
        const store = db.createObjectStore('user_blocks', { keyPath: 'id' });
        store.createIndex('ownerUid', 'ownerUid', { unique: false });
        store.createIndex('targetUid', 'targetUid', { unique: false });
      }

      // Stage 9: Gamification & Rewards
      if (!db.objectStoreNames.contains('gamification_profiles')) {
        db.createObjectStore('gamification_profiles', { keyPath: 'id' });
      }

      if (!db.objectStoreNames.contains('gamification_ledgers')) {
        const store = db.createObjectStore('gamification_ledgers', { keyPath: 'id' });
        store.createIndex('uid', 'uid', { unique: false });
        store.createIndex('createdAt', 'createdAt', { unique: false });
      }

      if (!db.objectStoreNames.contains('mission_definitions')) {
        db.createObjectStore('mission_definitions', { keyPath: 'id' });
      }

      if (!db.objectStoreNames.contains('user_missions')) {
        const store = db.createObjectStore('user_missions', { keyPath: 'id' });
        store.createIndex('uid', 'uid', { unique: false });
      }

      if (!db.objectStoreNames.contains('achievement_definitions')) {
        db.createObjectStore('achievement_definitions', { keyPath: 'id' });
      }

      if (!db.objectStoreNames.contains('user_achievements')) {
        const store = db.createObjectStore('user_achievements', { keyPath: 'id' });
        store.createIndex('uid', 'uid', { unique: false });
      }

      if (!db.objectStoreNames.contains('shop_items')) {
        db.createObjectStore('shop_items', { keyPath: 'id' });
      }

      if (!db.objectStoreNames.contains('user_inventory')) {
        const store = db.createObjectStore('user_inventory', { keyPath: 'id' });
        store.createIndex('uid', 'uid', { unique: false });
      }

      if (!db.objectStoreNames.contains('seasonal_events')) {
        db.createObjectStore('seasonal_events', { keyPath: 'id' });
      }

      // Stage 10: Viewer Power Tools
      if (!db.objectStoreNames.contains('clips')) {
        const store = db.createObjectStore('clips', { keyPath: 'id' });
        store.createIndex('videoId', 'videoId', { unique: false });
        store.createIndex('creatorUid', 'creatorUid', { unique: false });
        store.createIndex('createdAt', 'createdAt', { unique: false });
      }

      if (!db.objectStoreNames.contains('viewer_notes')) {
        const store = db.createObjectStore('viewer_notes', { keyPath: 'id' });
        store.createIndex('uid', 'uid', { unique: false });
        store.createIndex('videoId', 'videoId', { unique: false });
      }

      if (!db.objectStoreNames.contains('community_suggestions')) {
        const store = db.createObjectStore('community_suggestions', { keyPath: 'id' });
        store.createIndex('videoId', 'videoId', { unique: false });
        store.createIndex('status', 'status', { unique: false });
      }

      if (!db.objectStoreNames.contains('channel_prefs')) {
        const store = db.createObjectStore('channel_prefs', { keyPath: 'id' });
        store.createIndex('uid', 'uid', { unique: false });
        store.createIndex('channelId', 'channelId', { unique: false });
      }

      if (!db.objectStoreNames.contains('wellbeing_logs')) {
        const store = db.createObjectStore('wellbeing_logs', { keyPath: 'id' });
        store.createIndex('uid', 'uid', { unique: false });
        store.createIndex('dateKey', 'dateKey', { unique: false });
      }

      if (!db.objectStoreNames.contains('subtitle_index')) {
        db.createObjectStore('subtitle_index', { keyPath: 'id' });
      }

      // Stage 11: Animation Platform Expansion
      if (!db.objectStoreNames.contains('series')) {
        const store = db.createObjectStore('series', { keyPath: 'id' });
        store.createIndex('ownerUid', 'ownerUid', { unique: false });
        store.createIndex('channelId', 'channelId', { unique: false });
        store.createIndex('zone', 'zone', { unique: false });
      }

      if (!db.objectStoreNames.contains('series_seasons')) {
        const store = db.createObjectStore('series_seasons', { keyPath: 'id' });
        store.createIndex('seriesId', 'seriesId', { unique: false });
        store.createIndex('ownerUid', 'ownerUid', { unique: false });
      }

      if (!db.objectStoreNames.contains('series_episodes')) {
        const store = db.createObjectStore('series_episodes', { keyPath: 'id' });
        store.createIndex('seriesId', 'seriesId', { unique: false });
        store.createIndex('seasonId', 'seasonId', { unique: false });
        store.createIndex('videoId', 'videoId', { unique: false });
        store.createIndex('ownerUid', 'ownerUid', { unique: false });
      }

      if (!db.objectStoreNames.contains('series_watchlist')) {
        const store = db.createObjectStore('series_watchlist', { keyPath: 'id' });
        store.createIndex('uid', 'uid', { unique: false });
        store.createIndex('seriesId', 'seriesId', { unique: false });
      }

      if (!db.objectStoreNames.contains('series_follows')) {
        const store = db.createObjectStore('series_follows', { keyPath: 'id' });
        store.createIndex('uid', 'uid', { unique: false });
        store.createIndex('seriesId', 'seriesId', { unique: false });
      }

      if (!db.objectStoreNames.contains('series_ratings')) {
        const store = db.createObjectStore('series_ratings', { keyPath: 'id' });
        store.createIndex('uid', 'uid', { unique: false });
        store.createIndex('seriesId', 'seriesId', { unique: false });
      }

      if (!db.objectStoreNames.contains('episode_progress')) {
        const store = db.createObjectStore('episode_progress', { keyPath: 'id' });
        store.createIndex('uid', 'uid', { unique: false });
        store.createIndex('videoId', 'videoId', { unique: false });
        store.createIndex('seriesId', 'seriesId', { unique: false });
      }

      if (!db.objectStoreNames.contains('release_schedule')) {
        const store = db.createObjectStore('release_schedule', { keyPath: 'id' });
        store.createIndex('seriesId', 'seriesId', { unique: false });
        store.createIndex('ownerUid', 'ownerUid', { unique: false });
        store.createIndex('releaseAtIso', 'releaseAtIso', { unique: false });
      }

      if (!db.objectStoreNames.contains('episode_reminders')) {
        const store = db.createObjectStore('episode_reminders', { keyPath: 'id' });
        store.createIndex('uid', 'uid', { unique: false });
        store.createIndex('scheduleId', 'scheduleId', { unique: false });
      }

      if (!db.objectStoreNames.contains('contribution_submissions')) {
        const store = db.createObjectStore('contribution_submissions', { keyPath: 'id' });
        store.createIndex('videoId', 'videoId', { unique: false });
        store.createIndex('contributorUid', 'contributorUid', { unique: false });
        store.createIndex('videoOwnerUid', 'videoOwnerUid', { unique: false });
        store.createIndex('status', 'status', { unique: false });
      }

      if (!db.objectStoreNames.contains('contribution_requests')) {
        const store = db.createObjectStore('contribution_requests', { keyPath: 'id' });
        store.createIndex('videoId', 'videoId', { unique: false });
        store.createIndex('requesterUid', 'requesterUid', { unique: false });
        store.createIndex('status', 'status', { unique: false });
      }

      if (!db.objectStoreNames.contains('interactive_events')) {
        const store = db.createObjectStore('interactive_events', { keyPath: 'id' });
        store.createIndex('videoId', 'videoId', { unique: false });
        store.createIndex('ownerUid', 'ownerUid', { unique: false });
      }

      if (!db.objectStoreNames.contains('interactive_responses')) {
        const store = db.createObjectStore('interactive_responses', { keyPath: 'id' });
        store.createIndex('uid', 'uid', { unique: false });
        store.createIndex('videoId', 'videoId', { unique: false });
        store.createIndex('eventId', 'eventId', { unique: false });
      }

      if (!db.objectStoreNames.contains('interactive_paths')) {
        const store = db.createObjectStore('interactive_paths', { keyPath: 'id' });
        store.createIndex('uid', 'uid', { unique: false });
        store.createIndex('videoId', 'videoId', { unique: false });
      }

      if (!db.objectStoreNames.contains('timeline_reactions')) {
        const store = db.createObjectStore('timeline_reactions', { keyPath: 'id' });
        store.createIndex('videoId', 'videoId', { unique: false });
        store.createIndex('uid', 'uid', { unique: false });
      }

      // Stage 13: Security Center, Mood Discovery & Spoiler Guard
      if (!db.objectStoreNames.contains('security_audit_logs')) {
        const store = db.createObjectStore('security_audit_logs', { keyPath: 'id' });
        store.createIndex('uid', 'uid', { unique: false });
        store.createIndex('action', 'action', { unique: false });
        store.createIndex('createdAt', 'createdAt', { unique: false });
      }

      if (!db.objectStoreNames.contains('mfa_credentials')) {
        const store = db.createObjectStore('mfa_credentials', { keyPath: 'id' });
        store.createIndex('uid', 'uid', { unique: false });
      }

      if (!db.objectStoreNames.contains('mood_votes')) {
        const store = db.createObjectStore('mood_votes', { keyPath: 'id' });
        store.createIndex('videoId', 'videoId', { unique: false });
        store.createIndex('uid', 'uid', { unique: false });
      }

      if (!db.objectStoreNames.contains('spoiler_progress')) {
        const store = db.createObjectStore('spoiler_progress', { keyPath: 'id' });
        store.createIndex('uid', 'uid', { unique: false });
        store.createIndex('videoId', 'videoId', { unique: false });
      }

      // Stage 14: Interactive & Community Tools
      if (!db.objectStoreNames.contains('xray_cards')) {
        const store = db.createObjectStore('xray_cards', { keyPath: 'id' });
        store.createIndex('videoId', 'videoId', { unique: false });
        store.createIndex('ownerUid', 'ownerUid', { unique: false });
      }

      if (!db.objectStoreNames.contains('xray_suggestions')) {
        const store = db.createObjectStore('xray_suggestions', { keyPath: 'id' });
        store.createIndex('videoId', 'videoId', { unique: false });
        store.createIndex('videoOwnerUid', 'videoOwnerUid', { unique: false });
        store.createIndex('proposerUid', 'proposerUid', { unique: false });
      }

      if (!db.objectStoreNames.contains('vocabulary_entries')) {
        const store = db.createObjectStore('vocabulary_entries', { keyPath: 'id' });
        store.createIndex('uid', 'uid', { unique: false });
        store.createIndex('videoId', 'videoId', { unique: false });
        store.createIndex('normalizedWord', 'normalizedWord', { unique: false });
      }

      if (!db.objectStoreNames.contains('study_cards')) {
        const store = db.createObjectStore('study_cards', { keyPath: 'id' });
        store.createIndex('uid', 'uid', { unique: false });
        store.createIndex('vocabularyId', 'vocabularyId', { unique: false });
        store.createIndex('dueDate', 'dueDate', { unique: false });
      }

      if (!db.objectStoreNames.contains('private_vault')) {
        const store = db.createObjectStore('private_vault', { keyPath: 'id' });
        store.createIndex('uid', 'uid', { unique: false });
      }

      // Stage 15: Time Capsule, Voice Chat, A/B Testing, Highlights, Pre-Flight QA
      if (!db.objectStoreNames.contains('time_capsules')) {
        const store = db.createObjectStore('time_capsules', { keyPath: 'id' });
        store.createIndex('videoId', 'videoId', { unique: false });
        store.createIndex('authorUid', 'authorUid', { unique: false });
        store.createIndex('unlockAtUtc', 'unlockAtUtc', { unique: false });
        store.createIndex('status', 'status', { unique: false });
      }

      if (!db.objectStoreNames.contains('watch_room_voice_peers')) {
        const store = db.createObjectStore('watch_room_voice_peers', { keyPath: 'id' });
        store.createIndex('roomId', 'roomId', { unique: false });
        store.createIndex('uid', 'uid', { unique: false });
      }

      if (!db.objectStoreNames.contains('watch_room_voice_signals')) {
        const store = db.createObjectStore('watch_room_voice_signals', { keyPath: 'id' });
        store.createIndex('roomId', 'roomId', { unique: false });
        store.createIndex('toUid', 'toUid', { unique: false });
      }

      if (!db.objectStoreNames.contains('ab_experiments')) {
        const store = db.createObjectStore('ab_experiments', { keyPath: 'id' });
        store.createIndex('videoId', 'videoId', { unique: false });
        store.createIndex('ownerUid', 'ownerUid', { unique: false });
        store.createIndex('status', 'status', { unique: false });
      }

      if (!db.objectStoreNames.contains('ab_experiment_events')) {
        const store = db.createObjectStore('ab_experiment_events', { keyPath: 'id' });
        store.createIndex('experimentId', 'experimentId', { unique: false });
        store.createIndex('videoId', 'videoId', { unique: false });
        store.createIndex('ownerUid', 'ownerUid', { unique: false });
      }

      if (!db.objectStoreNames.contains('highlight_votes')) {
        const store = db.createObjectStore('highlight_votes', { keyPath: 'id' });
        store.createIndex('videoId', 'videoId', { unique: false });
        store.createIndex('clipId', 'clipId', { unique: false });
        store.createIndex('uid', 'uid', { unique: false });
      }

      if (!db.objectStoreNames.contains('highlight_configs')) {
        const store = db.createObjectStore('highlight_configs', { keyPath: 'id' });
        store.createIndex('videoId', 'videoId', { unique: false });
        store.createIndex('ownerUid', 'ownerUid', { unique: false });
      }

      if (!db.objectStoreNames.contains('preflight_reports')) {
        const store = db.createObjectStore('preflight_reports', { keyPath: 'id' });
        store.createIndex('videoId', 'videoId', { unique: false });
        store.createIndex('ownerUid', 'ownerUid', { unique: false });
      }

      // Stage 16: Ecosystem (Creator API, Webhooks, Smart Notifications & Web Push)
      if (!db.objectStoreNames.contains('api_keys')) {
        const store = db.createObjectStore('api_keys', { keyPath: 'id' });
        store.createIndex('ownerUid', 'ownerUid', { unique: false });
        store.createIndex('keyHash', 'keyHash', { unique: false });
        store.createIndex('status', 'status', { unique: false });
      }

      if (!db.objectStoreNames.contains('api_usage_logs')) {
        const store = db.createObjectStore('api_usage_logs', { keyPath: 'id' });
        store.createIndex('ownerUid', 'ownerUid', { unique: false });
        store.createIndex('apiKeyId', 'apiKeyId', { unique: false });
        store.createIndex('timestamp', 'timestamp', { unique: false });
      }

      if (!db.objectStoreNames.contains('webhooks')) {
        const store = db.createObjectStore('webhooks', { keyPath: 'id' });
        store.createIndex('ownerUid', 'ownerUid', { unique: false });
        store.createIndex('status', 'status', { unique: false });
      }

      if (!db.objectStoreNames.contains('webhook_deliveries')) {
        const store = db.createObjectStore('webhook_deliveries', { keyPath: 'id' });
        store.createIndex('webhookId', 'webhookId', { unique: false });
        store.createIndex('ownerUid', 'ownerUid', { unique: false });
        store.createIndex('status', 'status', { unique: false });
        store.createIndex('nextRetryAt', 'nextRetryAt', { unique: false });
      }

      if (!db.objectStoreNames.contains('notification_preferences')) {
        const store = db.createObjectStore('notification_preferences', { keyPath: 'uid' });
        store.createIndex('uid', 'uid', { unique: true });
      }

      if (!db.objectStoreNames.contains('notification_digests')) {
        const store = db.createObjectStore('notification_digests', { keyPath: 'id' });
        store.createIndex('uid', 'uid', { unique: false });
        store.createIndex('createdAt', 'createdAt', { unique: false });
      }

      if (!db.objectStoreNames.contains('push_subscriptions')) {
        const store = db.createObjectStore('push_subscriptions', { keyPath: 'id' });
        store.createIndex('uid', 'uid', { unique: false });
      }

      // Stage 17: Unified Settings & Feedback
      if (!db.objectStoreNames.contains('user_settings')) {
        const store = db.createObjectStore('user_settings', { keyPath: 'id' });
        store.createIndex('uid', 'uid', { unique: false });
        store.createIndex('groupId', 'groupId', { unique: false });
      }

      if (!db.objectStoreNames.contains('feedback')) {
        const store = db.createObjectStore('feedback', { keyPath: 'id' });
        store.createIndex('uid', 'uid', { unique: false });
        store.createIndex('createdAt', 'createdAt', { unique: false });
        store.createIndex('status', 'status', { unique: false });
      }
    };

    request.onsuccess = () => {
      resolve(request.result);
    };

    request.onerror = () => {
      reject(request.error);
    };
  });

  return dbPromise;
}

export async function idbGet<T = any>(storeName: string, key: IDBValidKey): Promise<T | null> {
  const db = await getDb();
  return new Promise((resolve, reject) => {
    try {
      const tx = db.transaction(storeName, 'readonly');
      const store = tx.objectStore(storeName);
      const req = store.get(key);
      req.onsuccess = () => resolve((req.result as T) ?? null);
      req.onerror = () => reject(req.error);
    } catch (e) {
      reject(e);
    }
  });
}

export async function idbPut<T = any>(storeName: string, value: T): Promise<void> {
  const db = await getDb();
  return new Promise((resolve, reject) => {
    try {
      const tx = db.transaction(storeName, 'readwrite');
      const store = tx.objectStore(storeName);
      const req = store.put(value);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    } catch (e) {
      reject(e);
    }
  });
}

export async function idbPutMany<T = any>(storeName: string, values: T[]): Promise<void> {
  if (values.length === 0) return;
  const db = await getDb();
  return new Promise((resolve, reject) => {
    try {
      const tx = db.transaction(storeName, 'readwrite');
      const store = tx.objectStore(storeName);
      for (const value of values) {
        store.put(value);
      }
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    } catch (e) {
      reject(e);
    }
  });
}

export async function idbDelete(storeName: string, key: IDBValidKey): Promise<void> {
  const db = await getDb();
  return new Promise((resolve, reject) => {
    try {
      const tx = db.transaction(storeName, 'readwrite');
      const store = tx.objectStore(storeName);
      const req = store.delete(key);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    } catch (e) {
      reject(e);
    }
  });
}

export async function idbGetAll<T = any>(storeName: string): Promise<T[]> {
  const db = await getDb();
  return new Promise((resolve, reject) => {
    try {
      const tx = db.transaction(storeName, 'readonly');
      const store = tx.objectStore(storeName);
      const req = store.getAll();
      req.onsuccess = () => resolve((req.result as T[]) || []);
      req.onerror = () => reject(req.error);
    } catch (e) {
      reject(e);
    }
  });
}

export async function idbClear(storeName: string): Promise<void> {
  const db = await getDb();
  return new Promise((resolve, reject) => {
    try {
      const tx = db.transaction(storeName, 'readwrite');
      const store = tx.objectStore(storeName);
      const req = store.clear();
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    } catch (e) {
      reject(e);
    }
  });
}

export async function idbDeleteWhere<T = any>(
  storeName: string,
  predicate: (item: T) => boolean,
  keyField: string = 'id'
): Promise<number> {
  const all = await idbGetAll<any>(storeName);
  const matching = all.filter((item) => predicate(item));
  if (matching.length === 0) return 0;
  const db = await getDb();
  return new Promise((resolve, reject) => {
    try {
      const tx = db.transaction(storeName, 'readwrite');
      const store = tx.objectStore(storeName);
      let count = 0;
      for (const item of matching) {
        const key = item?.[keyField];
        if (key !== undefined) {
          store.delete(key);
          count++;
        }
      }
      tx.oncomplete = () => resolve(count);
      tx.onerror = () => reject(tx.error);
    } catch (e) {
      reject(e);
    }
  });
}
