import { AuthUser, UserRole } from './types';
import {
  AntiHarassmentAudience,
  MessageSettingsGroupSettings,
  validateGroupPayload,
} from '../config/settingsSchema';
import { lt, ltf } from '../i18n/langHelper';
import { enSeed } from '../i18n/locales/en';

export interface PolicyContext {
  currentUser: AuthUser | null;
  currentRole: UserRole | 'guest';
  isServerTrusted?: boolean;
}

export interface CollectionPolicy<T = any> {
  maxDocumentSizeKb: number;
  read: (ctx: PolicyContext, doc: T) => boolean;
  create: (ctx: PolicyContext, data: T) => boolean;
  update: (ctx: PolicyContext, existingDoc: T, newData: T) => boolean;
  delete: (ctx: PolicyContext, doc: T) => boolean;
  validate?: (data: T) => { valid: boolean; error?: string };
}

export class PolicyViolationError extends Error {
  collection: string;
  action: string;

  constructor(collection: string, action: string, message: string) {
    super(
      ltf("securityPolicyAccessDeniedOn", "[Security Policy] Akses ditolak pada {collection}:{action} - {message}", { collection, action, message })
    );
    this.collection = collection;
    this.action = action;
    this.name = 'PolicyViolationError';
  }
}

export const POLICIES: Record<string, CollectionPolicy> = {
  users: {
    maxDocumentSizeKb: 64,
    read: () => true,
    create: () => true,
    update: (ctx, existingDoc) => {
      if (!ctx.currentUser) return false;
      if (ctx.currentRole === 'admin') return true;
      return existingDoc.id === ctx.currentUser.id;
    },
    delete: (ctx, doc) => {
      if (!ctx.currentUser) return false;
      return ctx.currentRole === 'admin' || doc.id === ctx.currentUser.id;
    },
    validate: (data) => {
      if (!data.username || !/^[a-z0-9_.-]{3,30}$/.test(data.username)) {
        return {
          valid: false,
          error: lt(
            'Username must be 3-30 characters (lowercase letters, numbers, _, ., -)',
            'Username harus 3-30 karakter (huruf kecil, angka, _, ., -)'
          ),
        };
      }
      if (!data.email || !/^\S+@\S+\.\S+$/.test(data.email)) {
        return { valid: false, error: lt('Invalid email format', 'Format email tidak valid') };
      }
      return { valid: true };
    }
  },

  channels: {
    maxDocumentSizeKb: 64,
    read: () => true,
    create: (ctx, data) => {
      if (!ctx.currentUser) return false;
      if (ctx.currentRole === 'admin' && data.isDemo === true) return true;
      return ctx.currentRole === 'admin' || data.ownerUid === ctx.currentUser.id;
    },
    update: (ctx, existingDoc) => {
      if (!ctx.currentUser) return false;
      return ctx.currentRole === 'admin' || existingDoc.ownerUid === ctx.currentUser.id;
    },
    delete: (ctx, existingDoc) => {
      if (!ctx.currentUser) return false;
      return ctx.currentRole === 'admin' || existingDoc.ownerUid === ctx.currentUser.id;
    }
  },

  videos: {
    maxDocumentSizeKb: 256,
    read: (ctx, doc) => {
      if (doc.moderationStatus === 'removed') {
        return !!ctx.currentUser && (ctx.currentRole === 'admin' || ctx.currentRole === 'moderator' || doc.ownerUid === ctx.currentUser.id);
      }
      if (doc.visibility === 'public' || doc.visibility === 'unlisted') return true;
      if (doc.visibility === 'scheduled' && (doc.isPremiere || (doc.scheduledAt && new Date(doc.scheduledAt).getTime() <= Date.now()))) {
        return true;
      }
      if (!ctx.currentUser) return false;
      return doc.ownerUid === ctx.currentUser.id || ctx.currentRole === 'admin' || ctx.currentRole === 'moderator';
    },
    create: (ctx, data) => {
      if (!ctx.currentUser || ctx.currentUser.isBanned) return false;
      const isReactionDuet = Boolean(data?.duetSource?.originalVideoId);
      if (ctx.currentRole === 'viewer' && !isReactionDuet) return false;
      if (ctx.currentRole === 'admin') return true;
      return data.ownerUid === ctx.currentUser.id;
    },
    update: (ctx, existingDoc) => {
      if (!ctx.currentUser) return false;
      if (ctx.currentUser.isBanned && ctx.currentRole !== 'admin') return false;
      return ctx.currentRole === 'admin' || ctx.currentRole === 'moderator' || existingDoc.ownerUid === ctx.currentUser.id;
    },
    delete: (ctx, existingDoc) => {
      if (!ctx.currentUser) return false;
      return ctx.currentRole === 'admin' || ctx.currentRole === 'moderator' || existingDoc.ownerUid === ctx.currentUser.id;
    },
    validate: (data) => {
      if (!data.title || data.title.trim().length === 0) {
        return { valid: false, error: lt('Video title cannot be empty', 'Judul video tidak boleh kosong') };
      }
      if (data.title.length > 100) {
        return { valid: false, error: lt('Video title max 100 characters', 'Judul video maksimal 100 karakter') };
      }
      return { valid: true };
    }
  },

  comments: {
    maxDocumentSizeKb: 16,
    read: () => true,
    create: (ctx, data) => {
      if (!ctx.currentUser || ctx.currentUser.isBanned) return false;
      if (ctx.currentRole === 'admin' && data.isDemo === true) return true;
      return data.authorUid === ctx.currentUser.id;
    },
    update: (ctx, existingDoc) => {
      if (!ctx.currentUser) return false;
      if (ctx.currentUser.isBanned && ctx.currentRole !== 'admin') return false;
      return (
        ctx.currentRole === 'admin' ||
        ctx.currentRole === 'moderator' ||
        ctx.currentRole === 'creator' ||
        existingDoc.authorUid === ctx.currentUser.id
      );
    },
    delete: (ctx, existingDoc) => {
      if (!ctx.currentUser) return false;
      return (
        ctx.currentRole === 'admin' ||
        ctx.currentRole === 'moderator' ||
        ctx.currentRole === 'creator' ||
        existingDoc.authorUid === ctx.currentUser.id
      );
    },
    validate: (data) => {
      if (!data.text || data.text.trim().length === 0) {
        return { valid: false, error: lt('Comment cannot be empty', 'Komentar tidak boleh kosong') };
      }
      if (data.text.length > 2000) {
        return { valid: false, error: lt('Comment max 2,000 characters', 'Komentar maksimal 2.000 karakter') };
      }
      return { valid: true };
    }
  },

  reactions: {
    maxDocumentSizeKb: 4,
    read: () => true,
    create: (ctx, data) => {
      if (!ctx.currentUser) return false;
      if (ctx.currentRole === 'admin' && data.isDemo === true) return true;
      return data.uid === ctx.currentUser.id;
    },
    update: (ctx, existingDoc) => {
      if (!ctx.currentUser) return false;
      return ctx.currentRole === 'admin' || existingDoc.uid === ctx.currentUser.id;
    },
    delete: (ctx, existingDoc) => {
      if (!ctx.currentUser) return false;
      return ctx.currentRole === 'admin' || existingDoc.uid === ctx.currentUser.id;
    }
  },

  subscriptions: {
    maxDocumentSizeKb: 4,
    read: () => true,
    create: (ctx, data) => {
      if (!ctx.currentUser) return false;
      if (ctx.currentRole === 'admin' && data.isDemo === true) return true;
      return data.subscriberId === ctx.currentUser.id;
    },
    update: (ctx, existingDoc) => {
      if (!ctx.currentUser) return false;
      return ctx.currentRole === 'admin' || existingDoc.subscriberId === ctx.currentUser.id;
    },
    delete: (ctx, existingDoc) => {
      if (!ctx.currentUser) return false;
      return ctx.currentRole === 'admin' || existingDoc.subscriberId === ctx.currentUser.id;
    }
  },

  playlists: {
    maxDocumentSizeKb: 64,
    read: (ctx, doc) => {
      if (doc.visibility === 'public' || doc.visibility === 'unlisted') return true;
      if (!ctx.currentUser) return false;
      return doc.ownerUid === ctx.currentUser.id || ctx.currentRole === 'admin';
    },
    create: (ctx, data) => {
      if (!ctx.currentUser) return false;
      if (ctx.currentRole === 'admin' && data.isDemo === true) return true;
      return data.ownerUid === ctx.currentUser.id;
    },
    update: (ctx, existingDoc) => {
      if (!ctx.currentUser) return false;
      return ctx.currentRole === 'admin' || existingDoc.ownerUid === ctx.currentUser.id;
    },
    delete: (ctx, existingDoc) => {
      if (!ctx.currentUser) return false;
      return ctx.currentRole === 'admin' || existingDoc.ownerUid === ctx.currentUser.id;
    }
  },

  history: {
    maxDocumentSizeKb: 8,
    read: (ctx, doc) => {
      if (!ctx.currentUser) return false;
      return doc.uid === ctx.currentUser.id || ctx.currentRole === 'admin';
    },
    create: (ctx, data) => {
      if (!ctx.currentUser) return false;
      return data.uid === ctx.currentUser.id || (ctx.currentRole === 'admin' && data.isDemo === true);
    },
    update: (ctx, existingDoc) => {
      if (!ctx.currentUser) return false;
      return existingDoc.uid === ctx.currentUser.id || ctx.currentRole === 'admin';
    },
    delete: (ctx, existingDoc) => {
      if (!ctx.currentUser) return false;
      return existingDoc.uid === ctx.currentUser.id || ctx.currentRole === 'admin';
    }
  },

  notifications: {
    maxDocumentSizeKb: 8,
    read: (ctx, doc) => {
      if (!ctx.currentUser) return false;
      return doc.recipientUid === ctx.currentUser.id || ctx.currentRole === 'admin';
    },
    create: () => true,
    update: (ctx, existingDoc) => {
      if (!ctx.currentUser) return false;
      return existingDoc.recipientUid === ctx.currentUser.id || ctx.currentRole === 'admin';
    },
    delete: (ctx, existingDoc) => {
      if (!ctx.currentUser) return false;
      return existingDoc.recipientUid === ctx.currentUser.id || ctx.currentRole === 'admin';
    }
  },

  tracks: {
    maxDocumentSizeKb: 256,
    read: () => true,
    create: (ctx) => {
      if (!ctx.currentUser) return false;
      return ctx.currentRole === 'creator' || ctx.currentRole === 'admin';
    },
    update: (ctx) => {
      if (!ctx.currentUser) return false;
      return ctx.currentRole === 'creator' || ctx.currentRole === 'admin';
    },
    delete: (ctx) => {
      if (!ctx.currentUser) return false;
      return ctx.currentRole === 'creator' || ctx.currentRole === 'admin';
    }
  },

  reports: {
    maxDocumentSizeKb: 16,
    read: (ctx, doc) => {
      if (!ctx.currentUser) return false;
      return ctx.currentRole === 'admin' || ctx.currentRole === 'moderator' || doc.reporterUid === ctx.currentUser.id;
    },
    create: (ctx, data) => {
      if (!ctx.currentUser) return false;
      return data.reporterUid === ctx.currentUser.id;
    },
    update: (ctx) => {
      if (!ctx.currentUser) return false;
      return ctx.currentRole === 'admin' || ctx.currentRole === 'moderator';
    },
    delete: (ctx) => {
      if (!ctx.currentUser) return false;
      return ctx.currentRole === 'admin';
    }
  },

  featured_banners: {
    maxDocumentSizeKb: 64,
    read: () => true,
    create: (ctx) => ctx.currentRole === 'admin',
    update: (ctx) => ctx.currentRole === 'admin',
    delete: (ctx) => ctx.currentRole === 'admin',
  },

  app_config: {
    maxDocumentSizeKb: 32,
    read: () => true,
    create: (ctx) => ctx.currentRole === 'admin',
    update: (ctx) => ctx.currentRole === 'admin',
    delete: (ctx) => ctx.currentRole === 'admin',
  },

  chapters: {
    maxDocumentSizeKb: 32,
    read: () => true,
    create: (ctx) => ctx.currentRole === 'creator' || ctx.currentRole === 'admin',
    update: (ctx) => ctx.currentRole === 'creator' || ctx.currentRole === 'admin',
    delete: (ctx) => ctx.currentRole === 'creator' || ctx.currentRole === 'admin',
  },

  danmaku: {
    maxDocumentSizeKb: 8,
    read: () => true,
    create: (ctx, data) => {
      if (!ctx.currentUser || ctx.currentUser.isBanned) return false;
      if (ctx.currentRole === 'admin' && data.isDemo === true) return true;
      return data.authorUid === ctx.currentUser.id;
    },
    update: (ctx) => !!ctx.currentUser && (ctx.currentRole === 'admin' || ctx.currentRole === 'moderator' || ctx.currentRole === 'creator'),
    delete: (ctx, doc) => !!ctx.currentUser && (ctx.currentRole === 'admin' || ctx.currentRole === 'moderator' || ctx.currentRole === 'creator' || doc.authorUid === ctx.currentUser.id),
  },

  search_history: {
    maxDocumentSizeKb: 4,
    read: (ctx, doc) => !!ctx.currentUser && (doc.uid === ctx.currentUser.id || ctx.currentRole === 'admin'),
    create: (ctx, data) => !!ctx.currentUser && data.uid === ctx.currentUser.id,
    update: (ctx, doc) => !!ctx.currentUser && doc.uid === ctx.currentUser.id,
    delete: (ctx, doc) => !!ctx.currentUser && (doc.uid === ctx.currentUser.id || ctx.currentRole === 'admin'),
  },

  not_interested: {
    maxDocumentSizeKb: 4,
    read: (ctx, doc) => !!ctx.currentUser && (doc.uid === ctx.currentUser.id || ctx.currentRole === 'admin'),
    create: (ctx, data) => !!ctx.currentUser && data.uid === ctx.currentUser.id,
    update: (ctx, doc) => !!ctx.currentUser && doc.uid === ctx.currentUser.id,
    delete: (ctx, doc) => !!ctx.currentUser && (doc.uid === ctx.currentUser.id || ctx.currentRole === 'admin'),
  },

  analytics_events: {
    maxDocumentSizeKb: 8,
    read: (ctx, doc) => !!ctx.currentUser && (ctx.currentRole === 'admin' || doc.ownerUid === ctx.currentUser.id),
    create: () => true,
    update: (ctx, doc) => !!ctx.currentUser && (ctx.currentRole === 'admin' || doc.ownerUid === ctx.currentUser.id || doc.viewerUid === ctx.currentUser.id),
    delete: (ctx) => ctx.currentRole === 'admin',
  },

  appeals: {
    maxDocumentSizeKb: 16,
    read: (ctx, doc) => !!ctx.currentUser && (ctx.currentRole === 'admin' || ctx.currentRole === 'moderator' || doc.userUid === ctx.currentUser.id),
    create: (ctx, data) => !!ctx.currentUser && data.userUid === ctx.currentUser.id,
    update: (ctx) => !!ctx.currentUser && (ctx.currentRole === 'admin' || ctx.currentRole === 'moderator'),
    delete: (ctx) => ctx.currentRole === 'admin',
  },

  user_warnings: {
    maxDocumentSizeKb: 8,
    read: (ctx, doc) => !!ctx.currentUser && (ctx.currentRole === 'admin' || ctx.currentRole === 'moderator' || doc.userUid === ctx.currentUser.id),
    create: (ctx) => !!ctx.currentUser && (ctx.currentRole === 'admin' || ctx.currentRole === 'moderator'),
    update: (ctx, doc) => !!ctx.currentUser && (ctx.currentRole === 'admin' || ctx.currentRole === 'moderator' || doc.userUid === ctx.currentUser.id),
    delete: (ctx) => ctx.currentRole === 'admin',
  },

  community_posts: {
    maxDocumentSizeKb: 64,
    read: () => true,
    create: (ctx, data) => !!ctx.currentUser && !ctx.currentUser.isBanned && (ctx.currentRole === 'admin' || data.ownerUid === ctx.currentUser.id),
    update: (ctx, doc) => !!ctx.currentUser && !ctx.currentUser.isBanned && (ctx.currentRole === 'admin' || doc.ownerUid === ctx.currentUser.id || typeof doc.likesCount === 'number'),
    delete: (ctx, doc) => !!ctx.currentUser && (ctx.currentRole === 'admin' || doc.ownerUid === ctx.currentUser.id),
  },

  premiere_chats: {
    maxDocumentSizeKb: 8,
    read: () => true,
    create: (ctx, data) => !!ctx.currentUser && !ctx.currentUser.isBanned && data.authorUid === ctx.currentUser.id,
    update: (ctx) => ctx.currentRole === 'admin' || ctx.currentRole === 'moderator',
    delete: (ctx, doc) => !!ctx.currentUser && (ctx.currentRole === 'admin' || ctx.currentRole === 'moderator' || doc.authorUid === ctx.currentUser.id),
  },

  conversations: {
    maxDocumentSizeKb: 32,
    read: (ctx, doc) => !!ctx.currentUser && (ctx.currentRole === 'admin' || (Array.isArray(doc.participantUids) && doc.participantUids.includes(ctx.currentUser.id))),
    create: (ctx, data) =>
      !!ctx.currentUser &&
      !ctx.currentUser.isBanned &&
      Array.isArray(data.participantUids) &&
      data.participantUids.includes(ctx.currentUser.id) &&
      data.participantUids.length <= 50,
    update: (ctx, doc) =>
      !!ctx.currentUser &&
      !ctx.currentUser.isBanned &&
      (ctx.currentRole === 'admin' || (Array.isArray(doc.participantUids) && doc.participantUids.includes(ctx.currentUser.id))),
    delete: (ctx, doc) => !!ctx.currentUser && (ctx.currentRole === 'admin' || doc.createdByUid === ctx.currentUser.id),
  },

  direct_messages: {
    maxDocumentSizeKb: 24,
    read: (ctx, doc) =>
      !!ctx.currentUser &&
      (ctx.currentRole === 'admin' || !Array.isArray(doc.participantUids) || doc.participantUids.includes(ctx.currentUser.id)),
    create: (ctx, data) => !!ctx.currentUser && !ctx.currentUser.isBanned && data.senderUid === ctx.currentUser.id,
    update: (ctx, doc) =>
      !!ctx.currentUser &&
      !ctx.currentUser.isBanned &&
      (ctx.currentRole === 'admin' || doc.senderUid === ctx.currentUser.id || (Array.isArray(doc.participantUids) && doc.participantUids.includes(ctx.currentUser.id))),
    delete: (ctx, doc) => !!ctx.currentUser && (ctx.currentRole === 'admin' || ctx.currentRole === 'moderator' || doc.senderUid === ctx.currentUser.id),
  },

  typing_statuses: {
    maxDocumentSizeKb: 4,
    read: () => true,
    create: (ctx, data) => !!ctx.currentUser && data.uid === ctx.currentUser.id,
    update: (ctx, doc) => !!ctx.currentUser && doc.uid === ctx.currentUser.id,
    delete: (ctx, doc) => !!ctx.currentUser && doc.uid === ctx.currentUser.id,
  },

  post_comments: {
    maxDocumentSizeKb: 16,
    read: () => true,
    create: (ctx, data) => !!ctx.currentUser && !ctx.currentUser.isBanned && data.authorUid === ctx.currentUser.id,
    update: (ctx, doc) => !!ctx.currentUser && (ctx.currentRole === 'admin' || doc.authorUid === ctx.currentUser.id),
    delete: (ctx, doc) => !!ctx.currentUser && (ctx.currentRole === 'admin' || ctx.currentRole === 'moderator' || doc.authorUid === ctx.currentUser.id),
  },

  circles: {
    maxDocumentSizeKb: 48,
    read: () => true,
    create: (ctx, data) => !!ctx.currentUser && !ctx.currentUser.isBanned && data.ownerUid === ctx.currentUser.id,
    update: (ctx) => !!ctx.currentUser && !ctx.currentUser.isBanned,
    delete: (ctx, doc) => !!ctx.currentUser && (ctx.currentRole === 'admin' || doc.ownerUid === ctx.currentUser.id),
  },

  circle_members: {
    maxDocumentSizeKb: 8,
    read: () => true,
    create: (ctx) => !!ctx.currentUser && !ctx.currentUser.isBanned,
    update: (ctx) => !!ctx.currentUser && !ctx.currentUser.isBanned,
    delete: (ctx, doc) => !!ctx.currentUser && (ctx.currentRole === 'admin' || doc.uid === ctx.currentUser.id || doc.managedByOwner === true),
  },

  circle_rooms: {
    maxDocumentSizeKb: 8,
    read: () => true,
    create: (ctx) => !!ctx.currentUser && !ctx.currentUser.isBanned,
    update: (ctx) => !!ctx.currentUser && !ctx.currentUser.isBanned,
    delete: (ctx) => !!ctx.currentUser && !ctx.currentUser.isBanned,
  },

  circle_messages: {
    maxDocumentSizeKb: 16,
    read: () => true,
    create: (ctx, data) => !!ctx.currentUser && !ctx.currentUser.isBanned && data.senderUid === ctx.currentUser.id,
    update: (ctx) => !!ctx.currentUser && !ctx.currentUser.isBanned,
    delete: (ctx) => !!ctx.currentUser && !ctx.currentUser.isBanned,
  },

  circle_events: {
    maxDocumentSizeKb: 16,
    read: () => true,
    create: (ctx) => !!ctx.currentUser && !ctx.currentUser.isBanned,
    update: (ctx) => !!ctx.currentUser && !ctx.currentUser.isBanned,
    delete: (ctx) => !!ctx.currentUser && !ctx.currentUser.isBanned,
  },

  user_blocks: {
    maxDocumentSizeKb: 4,
    read: (ctx, doc) => !!ctx.currentUser && (ctx.currentRole === 'admin' || doc.ownerUid === ctx.currentUser.id),
    create: (ctx, data) => !!ctx.currentUser && data.ownerUid === ctx.currentUser.id,
    update: (ctx, doc) => !!ctx.currentUser && doc.ownerUid === ctx.currentUser.id,
    delete: (ctx, doc) => !!ctx.currentUser && (ctx.currentRole === 'admin' || doc.ownerUid === ctx.currentUser.id),
  },

  // Stage 9: Gamification & Rewards (Server-Authority Enforcement)
  // Balances, EXP, streaks, earned badges, missions, and inventory are strictly
  // immutable from direct client dataService writes; only trusted RPCs can mutate them.
  gamification_profiles: {
    maxDocumentSizeKb: 48,
    read: (ctx, doc) => !doc.optOutLeaderboard || ctx.currentRole === 'admin' || doc.uid === ctx.currentUser?.id,
    create: (ctx) => ctx.isServerTrusted === true,
    update: (ctx) => ctx.isServerTrusted === true,
    delete: (ctx) => ctx.isServerTrusted === true,
  },

  gamification_ledgers: {
    maxDocumentSizeKb: 16,
    read: (ctx, doc) => !!ctx.currentUser && (ctx.currentRole === 'admin' || doc.uid === ctx.currentUser.id),
    create: (ctx) => ctx.isServerTrusted === true,
    update: (ctx) => ctx.isServerTrusted === true,
    delete: (ctx) => ctx.isServerTrusted === true,
  },

  user_missions: {
    maxDocumentSizeKb: 12,
    read: (ctx, doc) => !!ctx.currentUser && (ctx.currentRole === 'admin' || doc.uid === ctx.currentUser.id),
    create: (ctx) => ctx.isServerTrusted === true,
    update: (ctx) => ctx.isServerTrusted === true,
    delete: (ctx) => ctx.isServerTrusted === true,
  },

  user_achievements: {
    maxDocumentSizeKb: 8,
    read: () => true,
    create: (ctx) => ctx.isServerTrusted === true,
    update: (ctx) => ctx.isServerTrusted === true,
    delete: (ctx) => ctx.isServerTrusted === true,
  },

  user_inventory: {
    maxDocumentSizeKb: 8,
    read: (ctx, doc) => !!ctx.currentUser && (ctx.currentRole === 'admin' || doc.uid === ctx.currentUser.id),
    create: (ctx) => ctx.isServerTrusted === true,
    update: (ctx) => ctx.isServerTrusted === true,
    delete: (ctx) => ctx.isServerTrusted === true,
  },

  mission_definitions: {
    maxDocumentSizeKb: 16,
    read: () => true,
    create: (ctx) => ctx.isServerTrusted === true || ctx.currentRole === 'admin',
    update: (ctx) => ctx.isServerTrusted === true || ctx.currentRole === 'admin',
    delete: (ctx) => ctx.isServerTrusted === true || ctx.currentRole === 'admin',
  },

  achievement_definitions: {
    maxDocumentSizeKb: 16,
    read: () => true,
    create: (ctx) => ctx.isServerTrusted === true || ctx.currentRole === 'admin',
    update: (ctx) => ctx.isServerTrusted === true || ctx.currentRole === 'admin',
    delete: (ctx) => ctx.isServerTrusted === true || ctx.currentRole === 'admin',
  },

  shop_items: {
    maxDocumentSizeKb: 16,
    read: () => true,
    create: (ctx) => ctx.isServerTrusted === true || ctx.currentRole === 'admin',
    update: (ctx) => ctx.isServerTrusted === true || ctx.currentRole === 'admin',
    delete: (ctx) => ctx.isServerTrusted === true || ctx.currentRole === 'admin',
  },

  seasonal_events: {
    maxDocumentSizeKb: 16,
    read: () => true,
    create: (ctx) => ctx.isServerTrusted === true || ctx.currentRole === 'admin',
    update: (ctx) => ctx.isServerTrusted === true || ctx.currentRole === 'admin',
    delete: (ctx) => ctx.isServerTrusted === true || ctx.currentRole === 'admin',
  },

  // Stage 10: Viewer Power Tools
  clips: {
    maxDocumentSizeKb: 16,
    read: () => true,
    validate: (data) => {
      if (!data.title || String(data.title).trim().length === 0) {
        return { valid: false, error: lt('Clip title is required', 'Judul klip wajib diisi') };
      }
      const start = Number(data.startSec);
      const end = Number(data.endSec);
      const dur = end - start;
      if (!Number.isFinite(start) || !Number.isFinite(end) || start < 0 || dur < 5 || dur > 60) {
        return { valid: false, error: lt('Clip duration must be between 5 and 60 seconds', 'Durasi klip harus antara 5 hingga 60 detik') };
      }
      return { valid: true };
    },
    create: (ctx, data) => !!ctx.currentUser && !ctx.currentUser.isBanned && data.creatorUid === ctx.currentUser.id,
    update: (ctx) => !!ctx.currentUser && !ctx.currentUser.isBanned,
    delete: (ctx, doc) => !!ctx.currentUser && (ctx.currentRole === 'admin' || doc.creatorUid === ctx.currentUser.id),
  },

  viewer_notes: {
    maxDocumentSizeKb: 24,
    read: (ctx, doc) => !!ctx.currentUser && (ctx.currentRole === 'admin' || doc.uid === ctx.currentUser.id),
    create: (ctx, data) => !!ctx.currentUser && data.uid === ctx.currentUser.id,
    update: (ctx, doc) => !!ctx.currentUser && doc.uid === ctx.currentUser.id,
    delete: (ctx, doc) => !!ctx.currentUser && (ctx.currentRole === 'admin' || doc.uid === ctx.currentUser.id),
  },

  community_suggestions: {
    maxDocumentSizeKb: 12,
    read: () => true,
    create: (ctx, data) => !!ctx.currentUser && !ctx.currentUser.isBanned && data.proposerUid === ctx.currentUser.id,
    update: (ctx) => !!ctx.currentUser && !ctx.currentUser.isBanned,
    delete: (ctx, doc) => !!ctx.currentUser && (ctx.currentRole === 'admin' || doc.proposerUid === ctx.currentUser.id),
  },

  channel_prefs: {
    maxDocumentSizeKb: 4,
    read: (ctx, doc) => !!ctx.currentUser && (ctx.currentRole === 'admin' || doc.uid === ctx.currentUser.id),
    create: (ctx, data) => !!ctx.currentUser && data.uid === ctx.currentUser.id,
    update: (ctx, doc) => !!ctx.currentUser && doc.uid === ctx.currentUser.id,
    delete: (ctx, doc) => !!ctx.currentUser && (ctx.currentRole === 'admin' || doc.uid === ctx.currentUser.id),
  },

  wellbeing_logs: {
    maxDocumentSizeKb: 32,
    read: (ctx, doc) => !!ctx.currentUser && (ctx.currentRole === 'admin' || doc.uid === ctx.currentUser.id),
    create: (ctx, data) => !!ctx.currentUser && data.uid === ctx.currentUser.id,
    update: (ctx, doc) => !!ctx.currentUser && doc.uid === ctx.currentUser.id,
    delete: (ctx, doc) => !!ctx.currentUser && (ctx.currentRole === 'admin' || doc.uid === ctx.currentUser.id),
  },

  subtitle_index: {
    maxDocumentSizeKb: 256,
    read: () => true,
    create: () => true,
    update: () => true,
    delete: () => true,
  },

  // Stage 11: Animation Platform Expansion
  series: {
    maxDocumentSizeKb: 24,
    read: () => true,
    validate: (data) => {
      if (!data.title || String(data.title).trim().length === 0) {
        return { valid: false, error: lt('Series title is required', 'Judul serial wajib diisi') };
      }
      return { valid: true };
    },
    create: (ctx, data) =>
      !!ctx.currentUser && !ctx.currentUser.isBanned && (ctx.currentRole === 'admin' || data.ownerUid === ctx.currentUser.id),
    update: (ctx, existingDoc) =>
      !!ctx.currentUser && !ctx.currentUser.isBanned && (ctx.currentRole === 'admin' || existingDoc.ownerUid === ctx.currentUser.id),
    delete: (ctx, existingDoc) =>
      !!ctx.currentUser && (ctx.currentRole === 'admin' || existingDoc.ownerUid === ctx.currentUser.id),
  },

  series_seasons: {
    maxDocumentSizeKb: 16,
    read: () => true,
    validate: (data) => {
      if (!data.title || String(data.title).trim().length === 0) {
        return { valid: false, error: lt('Season title is required', 'Judul musim wajib diisi') };
      }
      return { valid: true };
    },
    create: (ctx, data) =>
      !!ctx.currentUser && !ctx.currentUser.isBanned && (ctx.currentRole === 'admin' || data.ownerUid === ctx.currentUser.id),
    update: (ctx, existingDoc) =>
      !!ctx.currentUser && !ctx.currentUser.isBanned && (ctx.currentRole === 'admin' || existingDoc.ownerUid === ctx.currentUser.id),
    delete: (ctx, existingDoc) =>
      !!ctx.currentUser && (ctx.currentRole === 'admin' || existingDoc.ownerUid === ctx.currentUser.id),
  },

  series_episodes: {
    maxDocumentSizeKb: 16,
    read: () => true,
    validate: (data) => {
      if (!data.title || String(data.title).trim().length === 0 || !data.videoId) {
        return { valid: false, error: lt('Episode title and video reference are required', 'Judul episode dan referensi video wajib diisi') };
      }
      return { valid: true };
    },
    create: (ctx, data) =>
      !!ctx.currentUser && !ctx.currentUser.isBanned && (ctx.currentRole === 'admin' || data.ownerUid === ctx.currentUser.id),
    update: (ctx, existingDoc) =>
      !!ctx.currentUser && !ctx.currentUser.isBanned && (ctx.currentRole === 'admin' || existingDoc.ownerUid === ctx.currentUser.id),
    delete: (ctx, existingDoc) =>
      !!ctx.currentUser && (ctx.currentRole === 'admin' || existingDoc.ownerUid === ctx.currentUser.id),
  },

  series_watchlist: {
    maxDocumentSizeKb: 4,
    read: (ctx, doc) => !!ctx.currentUser && (ctx.currentRole === 'admin' || doc.uid === ctx.currentUser.id),
    validate: (data) => {
      const allowed = ['watching', 'plan_to_watch', 'completed', 'dropped'];
      if (!allowed.includes(data.status)) {
        return { valid: false, error: lt('Invalid watchlist status', 'Status watchlist tidak valid') };
      }
      return { valid: true };
    },
    create: (ctx, data) => !!ctx.currentUser && !ctx.currentUser.isBanned && data.uid === ctx.currentUser.id,
    update: (ctx, existingDoc) => !!ctx.currentUser && !ctx.currentUser.isBanned && existingDoc.uid === ctx.currentUser.id,
    delete: (ctx, existingDoc) => !!ctx.currentUser && (ctx.currentRole === 'admin' || existingDoc.uid === ctx.currentUser.id),
  },

  series_follows: {
    maxDocumentSizeKb: 4,
    read: () => true,
    create: (ctx, data) => !!ctx.currentUser && !ctx.currentUser.isBanned && data.uid === ctx.currentUser.id,
    update: (ctx, existingDoc) => !!ctx.currentUser && existingDoc.uid === ctx.currentUser.id,
    delete: (ctx, existingDoc) => !!ctx.currentUser && (ctx.currentRole === 'admin' || existingDoc.uid === ctx.currentUser.id),
  },

  series_ratings: {
    maxDocumentSizeKb: 8,
    read: () => true,
    validate: (data) => {
      const score = Number(data.score);
      if (!Number.isFinite(score) || score < 1 || score > 10) {
        return { valid: false, error: lt('Series rating must be between 1 and 10', 'Rating serial harus antara 1 hingga 10') };
      }
      return { valid: true };
    },
    create: (ctx, data) => !!ctx.currentUser && !ctx.currentUser.isBanned && data.uid === ctx.currentUser.id,
    update: (ctx, existingDoc) => !!ctx.currentUser && !ctx.currentUser.isBanned && existingDoc.uid === ctx.currentUser.id,
    delete: (ctx, existingDoc) => !!ctx.currentUser && (ctx.currentRole === 'admin' || existingDoc.uid === ctx.currentUser.id),
  },

  episode_progress: {
    maxDocumentSizeKb: 4,
    read: (ctx, doc) => !!ctx.currentUser && (ctx.currentRole === 'admin' || doc.uid === ctx.currentUser.id),
    create: (ctx, data) => !!ctx.currentUser && data.uid === ctx.currentUser.id,
    update: (ctx, existingDoc) => !!ctx.currentUser && existingDoc.uid === ctx.currentUser.id,
    delete: (ctx, existingDoc) => !!ctx.currentUser && (ctx.currentRole === 'admin' || existingDoc.uid === ctx.currentUser.id),
  },

  release_schedule: {
    maxDocumentSizeKb: 12,
    read: () => true,
    validate: (data) => {
      if (!data.seriesTitle || !data.episodeTitle || !Number.isFinite(Date.parse(data.releaseAtIso))) {
        return { valid: false, error: lt('Release schedule must have a title and valid UTC ISO time', 'Jadwal rilis harus memiliki judul dan waktu UTC ISO valid') };
      }
      return { valid: true };
    },
    create: (ctx, data) =>
      !!ctx.currentUser && !ctx.currentUser.isBanned && (ctx.currentRole === 'admin' || data.ownerUid === ctx.currentUser.id),
    update: (ctx, existingDoc) =>
      !!ctx.currentUser && !ctx.currentUser.isBanned && (ctx.currentRole === 'admin' || existingDoc.ownerUid === ctx.currentUser.id),
    delete: (ctx, existingDoc) =>
      !!ctx.currentUser && (ctx.currentRole === 'admin' || existingDoc.ownerUid === ctx.currentUser.id),
  },

  episode_reminders: {
    maxDocumentSizeKb: 8,
    read: (ctx, doc) => !!ctx.currentUser && (ctx.currentRole === 'admin' || doc.uid === ctx.currentUser.id),
    create: (ctx, data) => !!ctx.currentUser && !ctx.currentUser.isBanned && data.uid === ctx.currentUser.id,
    update: (ctx, existingDoc) => !!ctx.currentUser && existingDoc.uid === ctx.currentUser.id,
    delete: (ctx, existingDoc) => !!ctx.currentUser && (ctx.currentRole === 'admin' || existingDoc.uid === ctx.currentUser.id),
  },

  contribution_submissions: {
    maxDocumentSizeKb: 256,
    read: () => true,
    validate: (data) => {
      if (!data.videoId || !data.language || !data.label || !data.srcUrl) {
        return { valid: false, error: lt('Subtitle/audio contribution data is incomplete', 'Data kontribusi subtitle/audio belum lengkap') };
      }
      return { valid: true };
    },
    create: (ctx, data) =>
      !!ctx.currentUser && !ctx.currentUser.isBanned && data.contributorUid === ctx.currentUser.id,
    update: (ctx, existingDoc) => {
      if (!ctx.currentUser || ctx.currentUser.isBanned) return false;
      if (ctx.currentRole === 'admin') return true;
      if (existingDoc.videoOwnerUid === ctx.currentUser.id) return true;
      return existingDoc.contributorUid === ctx.currentUser.id && existingDoc.status === 'pending';
    },
    delete: (ctx, existingDoc) =>
      !!ctx.currentUser && (ctx.currentRole === 'admin' || existingDoc.contributorUid === ctx.currentUser.id || existingDoc.videoOwnerUid === ctx.currentUser.id),
  },

  contribution_requests: {
    maxDocumentSizeKb: 16,
    read: () => true,
    validate: (data) => {
      if (!data.videoId || !data.language || !['subtitle', 'audio'].includes(data.type)) {
        return { valid: false, error: lt('Contribution request must include video, type, and language', 'Permintaan kontribusi wajib menyertakan video, jenis, dan bahasa') };
      }
      return { valid: true };
    },
    create: (ctx, data) =>
      !!ctx.currentUser && !ctx.currentUser.isBanned && data.requesterUid === ctx.currentUser.id,
    update: (ctx) => !!ctx.currentUser && !ctx.currentUser.isBanned,
    delete: (ctx, existingDoc) =>
      !!ctx.currentUser && (ctx.currentRole === 'admin' || existingDoc.requesterUid === ctx.currentUser.id),
  },

  interactive_events: {
    maxDocumentSizeKb: 24,
    read: () => true,
    validate: (data) => {
      if (!data.videoId || !data.prompt || !Array.isArray(data.choices) || data.choices.length < 2 || data.choices.length > 4) {
        return { valid: false, error: lt('Interactive event must have a prompt and 2-4 choices', 'Event interaktif harus memiliki prompt dan 2-4 pilihan') };
      }
      return { valid: true };
    },
    create: (ctx, data) =>
      !!ctx.currentUser && !ctx.currentUser.isBanned && (ctx.currentRole === 'admin' || data.ownerUid === ctx.currentUser.id),
    update: (ctx, existingDoc) =>
      !!ctx.currentUser && !ctx.currentUser.isBanned && (ctx.currentRole === 'admin' || existingDoc.ownerUid === ctx.currentUser.id),
    delete: (ctx, existingDoc) =>
      !!ctx.currentUser && (ctx.currentRole === 'admin' || existingDoc.ownerUid === ctx.currentUser.id),
  },

  interactive_responses: {
    maxDocumentSizeKb: 4,
    read: () => true,
    create: (ctx, data) => !!ctx.currentUser && !ctx.currentUser.isBanned && data.uid === ctx.currentUser.id,
    update: (ctx, existingDoc) => !!ctx.currentUser && existingDoc.uid === ctx.currentUser.id,
    delete: (ctx, existingDoc) => !!ctx.currentUser && (ctx.currentRole === 'admin' || existingDoc.uid === ctx.currentUser.id),
  },

  interactive_paths: {
    maxDocumentSizeKb: 16,
    read: () => true,
    create: (ctx, data) => !!ctx.currentUser && !ctx.currentUser.isBanned && data.uid === ctx.currentUser.id,
    update: (ctx, existingDoc) => !!ctx.currentUser && existingDoc.uid === ctx.currentUser.id,
    delete: (ctx, existingDoc) => !!ctx.currentUser && (ctx.currentRole === 'admin' || existingDoc.uid === ctx.currentUser.id),
  },

  timeline_reactions: {
    maxDocumentSizeKb: 4,
    read: () => true,
    validate: (data) => {
      const allowedEmojis = ['🔥', '😂', '😮', '😭', '💖', '👏'];
      if (!allowedEmojis.includes(data.emoji) || Number(data.timeSec) < 0) {
        return { valid: false, error: lt('Invalid timeline reaction emoji or timestamp', 'Emoji atau timestamp reaksi timeline tidak valid') };
      }
      return { valid: true };
    },
    create: (ctx, data) => !!ctx.currentUser && !ctx.currentUser.isBanned && data.uid === ctx.currentUser.id,
    update: (ctx, existingDoc) => !!ctx.currentUser && existingDoc.uid === ctx.currentUser.id,
    delete: (ctx, existingDoc) => !!ctx.currentUser && (ctx.currentRole === 'admin' || existingDoc.uid === ctx.currentUser.id),
  },

  // Stage 13: Security Center, Mood Discovery & Spoiler Guard
  security_audit_logs: {
    maxDocumentSizeKb: 8,
    read: (ctx, doc) => !!ctx.currentUser && (ctx.currentRole === 'admin' || doc.uid === ctx.currentUser.id),
    validate: (data) => {
      if (!data.uid || !data.action || !data.summary) {
        return { valid: false, error: lt('Security audit log requires uid, action, and summary.', 'Log audit keamanan memerlukan uid, action, dan ringkasan.') };
      }
      if ('plaintextSecret' in data || 'pin' in data || 'password' in data) {
        return { valid: false, error: lt('Sensitive data cannot be stored in audit logs.', 'Data sensitif dilarang disimpan di log audit.') };
      }
      return { valid: true };
    },
    create: (ctx, data) => ctx.isServerTrusted === true || (!!ctx.currentUser && data.uid === ctx.currentUser.id),
    // Append-only immutable log: clients cannot edit or delete audit records
    update: () => false,
    delete: () => false,
  },

  mfa_credentials: {
    maxDocumentSizeKb: 24,
    read: (ctx, doc) => !!ctx.currentUser && (ctx.currentRole === 'admin' || doc.uid === ctx.currentUser.id),
    validate: (data) => {
      if (!data.uid) return { valid: false, error: lt('MFA credentials require owner uid.', 'Kredensial MFA memerlukan uid pemilik.') };
      if ('plaintextSecret' in data || 'plaintextRecoveryCodes' in data || 'rawSecret' in data || 'plaintextPin' in data) {
        return { valid: false, error: lt('MFA secrets, PINs, or recovery codes must not be stored in plaintext.', 'Secret MFA, PIN, atau kode pemulihan tidak boleh disimpan dalam bentuk plaintext.') };
      }
      return { valid: true };
    },
    create: (ctx, data) => ctx.isServerTrusted === true || (!!ctx.currentUser && data.uid === ctx.currentUser.id),
    update: (ctx, existingDoc) =>
      ctx.isServerTrusted === true || (!!ctx.currentUser && existingDoc.uid === ctx.currentUser.id),
    delete: (ctx, existingDoc) =>
      ctx.isServerTrusted === true || (!!ctx.currentUser && (ctx.currentRole === 'admin' || existingDoc.uid === ctx.currentUser.id)),
  },

  mood_votes: {
    maxDocumentSizeKb: 4,
    read: () => true,
    validate: (data) => {
      const allowedMoods = ['chill', 'hype', 'focus', 'cozy', 'emotional', 'funny', 'dark', 'educational'];
      if (!data.videoId || !data.uid || !allowedMoods.includes(data.mood)) {
        return { valid: false, error: lt('Invalid mood selection.', 'Pilihan mood tidak valid.') };
      }
      return { valid: true };
    },
    create: (ctx, data) => !!ctx.currentUser && !ctx.currentUser.isBanned && data.uid === ctx.currentUser.id,
    update: (ctx, existingDoc) => !!ctx.currentUser && !ctx.currentUser.isBanned && existingDoc.uid === ctx.currentUser.id,
    delete: (ctx, existingDoc) =>
      !!ctx.currentUser && (ctx.currentRole === 'admin' || existingDoc.uid === ctx.currentUser.id),
  },

  spoiler_progress: {
    maxDocumentSizeKb: 4,
    read: (ctx, doc) => !!ctx.currentUser && (ctx.currentRole === 'admin' || doc.uid === ctx.currentUser.id),
    validate: (data) => {
      if (!data.uid || !data.videoId || !Number.isFinite(Number(data.maxReachedSec)) || Number(data.maxReachedSec) < 0) {
        return { valid: false, error: lt('Invalid spoiler progress.', 'Progres spoiler tidak valid.') };
      }
      return { valid: true };
    },
    create: (ctx, data) => !!ctx.currentUser && data.uid === ctx.currentUser.id,
    update: (ctx, existingDoc, newData) => {
      if (!ctx.currentUser || existingDoc.uid !== ctx.currentUser.id) return false;
      // Enforce monotonic progress protection unless reset by admin
      const prevMax = Number(existingDoc.maxReachedSec || 0);
      const nextMax = Number(newData?.maxReachedSec ?? existingDoc.maxReachedSec ?? 0);
      return nextMax >= prevMax || ctx.currentRole === 'admin';
    },
    delete: (ctx, existingDoc) =>
      !!ctx.currentUser && (ctx.currentRole === 'admin' || existingDoc.uid === ctx.currentUser.id),
  },

  // Stage 14: X-Ray Cards, Community Suggestions, Study Mode & Private Vault
  xray_cards: {
    maxDocumentSizeKb: 24,
    read: () => true,
    validate: (data) => {
      const allowedCats = ['character', 'voice_actor', 'music_track', 'location', 'trivia'];
      if (!data.videoId || !data.title || String(data.title).trim().length === 0) {
        return { valid: false, error: lt('X-Ray card requires videoId and title.', 'Kartu X-Ray wajib memiliki videoId dan judul.') };
      }
      if (!allowedCats.includes(data.category)) {
        return { valid: false, error: lt('Invalid X-Ray card category.', 'Kategori kartu X-Ray tidak valid.') };
      }
      const start = Number(data.startSec);
      const end = Number(data.endSec);
      if (!Number.isFinite(start) || !Number.isFinite(end) || start < 0 || end <= start) {
        return { valid: false, error: lt('X-Ray card time range must satisfy 0 <= startSec < endSec.', 'Rentang waktu kartu X-Ray harus memenuhi 0 <= startSec < endSec.') };
      }
      return { valid: true };
    },
    create: (ctx, data) =>
      !!ctx.currentUser && !ctx.currentUser.isBanned && (ctx.currentRole === 'admin' || data.ownerUid === ctx.currentUser.id),
    update: (ctx, existingDoc) =>
      !!ctx.currentUser && !ctx.currentUser.isBanned && (ctx.currentRole === 'admin' || existingDoc.ownerUid === ctx.currentUser.id),
    delete: (ctx, existingDoc) =>
      !!ctx.currentUser && (ctx.currentRole === 'admin' || existingDoc.ownerUid === ctx.currentUser.id),
  },

  xray_suggestions: {
    maxDocumentSizeKb: 24,
    read: (ctx, doc) =>
      doc.status === 'approved' ||
      (!!ctx.currentUser &&
        (ctx.currentRole === 'admin' ||
          doc.proposerUid === ctx.currentUser.id ||
          doc.videoOwnerUid === ctx.currentUser.id)),
    validate: (data) => {
      const allowedCats = ['character', 'voice_actor', 'music_track', 'location', 'trivia'];
      if (!data.videoId || !data.title || String(data.title).trim().length === 0) {
        return { valid: false, error: lt('X-Ray suggestion requires a title.', 'Saran kartu X-Ray wajib memiliki judul.') };
      }
      if (!allowedCats.includes(data.category)) {
        return { valid: false, error: lt('Invalid X-Ray suggestion category.', 'Kategori saran X-Ray tidak valid.') };
      }
      const start = Number(data.startSec);
      const end = Number(data.endSec);
      if (!Number.isFinite(start) || !Number.isFinite(end) || start < 0 || end <= start) {
        return { valid: false, error: lt('Invalid X-Ray suggestion time range.', 'Rentang waktu saran X-Ray tidak valid.') };
      }
      return { valid: true };
    },
    create: (ctx, data) =>
      !!ctx.currentUser && !ctx.currentUser.isBanned && data.proposerUid === ctx.currentUser.id,
    update: (ctx, existingDoc) => {
      if (!ctx.currentUser || ctx.currentUser.isBanned) return false;
      return (
        ctx.currentRole === 'admin' ||
        existingDoc.videoOwnerUid === ctx.currentUser.id ||
        (existingDoc.proposerUid === ctx.currentUser.id && existingDoc.status === 'pending')
      );
    },
    delete: (ctx, existingDoc) =>
      !!ctx.currentUser &&
      (ctx.currentRole === 'admin' ||
        existingDoc.videoOwnerUid === ctx.currentUser.id ||
        existingDoc.proposerUid === ctx.currentUser.id),
  },

  vocabulary_entries: {
    maxDocumentSizeKb: 16,
    read: (ctx, doc) => !!ctx.currentUser && (ctx.currentRole === 'admin' || doc.uid === ctx.currentUser.id),
    validate: (data) => {
      if (!data.uid || !data.word || String(data.word).trim().length === 0 || !data.videoId) {
        return { valid: false, error: lt('Vocabulary entry requires a word and video reference.', 'Entri kosakata wajib memiliki kata dan referensi video.') };
      }
      if (!Number.isFinite(Number(data.timestampSec)) || Number(data.timestampSec) < 0) {
        return { valid: false, error: lt('Invalid vocabulary timestamp.', 'Timestamp kosakata tidak valid.') };
      }
      return { valid: true };
    },
    create: (ctx, data) => !!ctx.currentUser && !ctx.currentUser.isBanned && data.uid === ctx.currentUser.id,
    update: (ctx, existingDoc) => !!ctx.currentUser && !ctx.currentUser.isBanned && existingDoc.uid === ctx.currentUser.id,
    delete: (ctx, existingDoc) =>
      !!ctx.currentUser && (ctx.currentRole === 'admin' || existingDoc.uid === ctx.currentUser.id),
  },

  study_cards: {
    maxDocumentSizeKb: 32,
    read: (ctx, doc) => !!ctx.currentUser && (ctx.currentRole === 'admin' || doc.uid === ctx.currentUser.id),
    validate: (data) => {
      if (!data.uid || !data.vocabularyId) {
        return { valid: false, error: lt('SM-2 study card must link to a vocabulary entry.', 'Kartu belajar SM-2 wajib terhubung ke kosakata.') };
      }
      if (!Number.isFinite(Number(data.easeFactor)) || Number(data.easeFactor) < 1.3) {
        return { valid: false, error: lt('SM-2 ease factor minimum is 1.3.', 'Ease factor SM-2 minimal 1.3.') };
      }
      if (!Number.isFinite(Number(data.intervalDays)) || Number(data.intervalDays) < 0) {
        return { valid: false, error: lt('Invalid SM-2 interval.', 'Interval SM-2 tidak valid.') };
      }
      return { valid: true };
    },
    create: (ctx, data) => !!ctx.currentUser && !ctx.currentUser.isBanned && data.uid === ctx.currentUser.id,
    update: (ctx, existingDoc) => !!ctx.currentUser && !ctx.currentUser.isBanned && existingDoc.uid === ctx.currentUser.id,
    delete: (ctx, existingDoc) =>
      !!ctx.currentUser && (ctx.currentRole === 'admin' || existingDoc.uid === ctx.currentUser.id),
  },

  private_vault: {
    maxDocumentSizeKb: 24,
    read: (ctx, doc) => !!ctx.currentUser && (ctx.currentRole === 'admin' || doc.uid === ctx.currentUser.id),
    validate: (data) => {
      if (!data.uid || !Array.isArray(data.videoIds) || !Array.isArray(data.playlistIds)) {
        return { valid: false, error: lt('Invalid Private Vault structure.', 'Struktur Vault Pribadi tidak valid.') };
      }
      return { valid: true };
    },
    create: (ctx, data) => !!ctx.currentUser && data.uid === ctx.currentUser.id,
    update: (ctx, existingDoc) => !!ctx.currentUser && existingDoc.uid === ctx.currentUser.id,
    delete: (ctx, existingDoc) =>
      !!ctx.currentUser && (ctx.currentRole === 'admin' || existingDoc.uid === ctx.currentUser.id),
  },

  // Stage 15 Policies
  time_capsules: {
    maxDocumentSizeKb: 24,
    read: (ctx, doc) =>
      doc.status === 'published' ||
      (!!ctx.currentUser &&
        (ctx.currentRole === 'admin' ||
          ctx.currentRole === 'moderator' ||
          doc.authorUid === ctx.currentUser.id)),
    validate: (data) => {
      if (!data.videoId || !data.authorUid || !data.unlockAtUtc || !data.timezone) {
        return { valid: false, error: lt('Time capsule requires video, author, unlock time, and timezone.', 'Kapsul waktu wajib memiliki video, penulis, jadwal buka, dan zona waktu.') };
      }
      if (!data.text || String(data.text).trim().length === 0 || String(data.text).length > 1500) {
        return { valid: false, error: lt('Time capsule content must be 1 to 1500 characters.', 'Isi kapsul waktu harus 1 hingga 1500 karakter.') };
      }
      if (Number.isNaN(Date.parse(String(data.unlockAtUtc)))) {
        return { valid: false, error: lt('Invalid time capsule unlock time format.', 'Format waktu buka kapsul waktu tidak valid.') };
      }
      return { valid: true };
    },
    create: (ctx, data) =>
      !!ctx.currentUser && !ctx.currentUser.isBanned && data.authorUid === ctx.currentUser.id,
    update: (ctx, existingDoc) =>
      !!ctx.currentUser &&
      !ctx.currentUser.isBanned &&
      (ctx.currentRole === 'admin' ||
        ctx.currentRole === 'moderator' ||
        existingDoc.authorUid === ctx.currentUser.id),
    delete: (ctx, existingDoc) =>
      !!ctx.currentUser &&
      (ctx.currentRole === 'admin' ||
        ctx.currentRole === 'moderator' ||
        existingDoc.authorUid === ctx.currentUser.id),
  },

  watch_room_voice_peers: {
    maxDocumentSizeKb: 8,
    read: (ctx) => !!ctx.currentUser && !ctx.currentUser.isBanned,
    validate: (data) => {
      if (!data.roomId || !data.videoId || !data.uid) {
        return { valid: false, error: lt('Invalid Watch Room voice participant data.', 'Data peserta suara Watch Room tidak valid.') };
      }
      return { valid: true };
    },
    create: (ctx, data) =>
      !!ctx.currentUser && !ctx.currentUser.isBanned && (ctx.currentRole === 'admin' || data.uid === ctx.currentUser.id),
    update: (ctx, existingDoc) =>
      !!ctx.currentUser && !ctx.currentUser.isBanned && (ctx.currentRole === 'admin' || existingDoc.uid === ctx.currentUser.id),
    delete: (ctx, existingDoc) =>
      !!ctx.currentUser && (ctx.currentRole === 'admin' || existingDoc.uid === ctx.currentUser.id),
  },

  watch_room_voice_signals: {
    maxDocumentSizeKb: 16,
    read: (ctx, doc) =>
      !!ctx.currentUser &&
      !ctx.currentUser.isBanned &&
      (ctx.currentRole === 'admin' || doc.fromUid === ctx.currentUser.id || doc.toUid === ctx.currentUser.id || doc.toUid === '*'),
    validate: (data) => {
      if (!data.roomId || !data.fromUid || !data.toUid || !data.kind) {
        return { valid: false, error: lt('Incomplete WebRTC signal.', 'Sinyal WebRTC tidak lengkap.') };
      }
      return { valid: true };
    },
    create: (ctx, data) =>
      !!ctx.currentUser && !ctx.currentUser.isBanned && data.fromUid === ctx.currentUser.id,
    update: (ctx, existingDoc) =>
      !!ctx.currentUser && !ctx.currentUser.isBanned && existingDoc.fromUid === ctx.currentUser.id,
    delete: (ctx, existingDoc) =>
      !!ctx.currentUser &&
      (ctx.currentRole === 'admin' || existingDoc.fromUid === ctx.currentUser.id || existingDoc.toUid === ctx.currentUser.id),
  },

  ab_experiments: {
    maxDocumentSizeKb: 24,
    read: () => true,
    validate: (data) => {
      if (!data.videoId || !data.ownerUid || !Array.isArray(data.variants) || data.variants.length < 2) {
        return { valid: false, error: lt('A/B experiment requires at least 2 variants and a video reference.', 'Eksperimen A/B wajib memiliki minimal 2 varian dan referensi video.') };
      }
      const thumbCount = new Set(data.variants.map((v: any) => v.thumbnailUrl)).size;
      const titleCount = new Set(data.variants.map((v: any) => String(v.title || '').trim())).size;
      if (data.variants.length > 3 || thumbCount > 3 || titleCount > 2) {
        return { valid: false, error: lt('Maximum 3 thumbnail variants and 2 title variants per A/B experiment.', 'Maksimal 3 varian thumbnail dan 2 varian judul per eksperimen A/B.') };
      }
      return { valid: true };
    },
    create: (ctx, data) =>
      !!ctx.currentUser && !ctx.currentUser.isBanned && (ctx.currentRole === 'admin' || data.ownerUid === ctx.currentUser.id),
    update: (ctx, existingDoc) =>
      !!ctx.currentUser && !ctx.currentUser.isBanned && (ctx.currentRole === 'admin' || existingDoc.ownerUid === ctx.currentUser.id),
    delete: (ctx, existingDoc) =>
      !!ctx.currentUser && (ctx.currentRole === 'admin' || existingDoc.ownerUid === ctx.currentUser.id),
  },

  ab_experiment_events: {
    maxDocumentSizeKb: 4,
    read: (ctx, doc) =>
      !!ctx.currentUser && (ctx.currentRole === 'admin' || doc.ownerUid === ctx.currentUser.id),
    validate: (data) => {
      if (!data.experimentId || !data.videoId || !data.variantId || !data.eventType) {
        return { valid: false, error: lt('Invalid A/B experiment telemetry.', 'Telemetry eksperimen A/B tidak valid.') };
      }
      if (!['impression', 'click', 'watch_time'].includes(data.eventType)) {
        return { valid: false, error: lt('Invalid A/B event type.', 'Tipe event A/B tidak valid.') };
      }
      return { valid: true };
    },
    create: () => true,
    update: (ctx) => ctx.currentRole === 'admin',
    delete: (ctx, existingDoc) =>
      !!ctx.currentUser && (ctx.currentRole === 'admin' || existingDoc.ownerUid === ctx.currentUser.id),
  },

  highlight_votes: {
    maxDocumentSizeKb: 4,
    read: () => true,
    validate: (data) => {
      if (!data.videoId || !data.clipId || !data.uid) {
        return { valid: false, error: lt('Invalid community highlight vote.', 'Vote sorotan komunitas tidak valid.') };
      }
      return { valid: true };
    },
    create: (ctx, data) =>
      !!ctx.currentUser && !ctx.currentUser.isBanned && data.uid === ctx.currentUser.id,
    update: (ctx, existingDoc) =>
      !!ctx.currentUser && !ctx.currentUser.isBanned && existingDoc.uid === ctx.currentUser.id,
    delete: (ctx, existingDoc) =>
      !!ctx.currentUser && (ctx.currentRole === 'admin' || existingDoc.uid === ctx.currentUser.id),
  },

  highlight_configs: {
    maxDocumentSizeKb: 16,
    read: () => true,
    validate: (data) => {
      if (!data.videoId || !data.ownerUid) {
        return { valid: false, error: lt('Invalid video highlight configuration.', 'Konfigurasi highlight video tidak valid.') };
      }
      if (!['auto', 'curated'].includes(data.mode)) {
        return { valid: false, error: lt('Invalid highlight mode.', 'Mode highlight tidak valid.') };
      }
      return { valid: true };
    },
    create: (ctx, data) =>
      !!ctx.currentUser && !ctx.currentUser.isBanned && (ctx.currentRole === 'admin' || data.ownerUid === ctx.currentUser.id),
    update: (ctx, existingDoc) =>
      !!ctx.currentUser && !ctx.currentUser.isBanned && (ctx.currentRole === 'admin' || existingDoc.ownerUid === ctx.currentUser.id),
    delete: (ctx, existingDoc) =>
      !!ctx.currentUser && (ctx.currentRole === 'admin' || existingDoc.ownerUid === ctx.currentUser.id),
  },

  preflight_reports: {
    maxDocumentSizeKb: 64,
    read: (ctx, doc) =>
      !!ctx.currentUser && (ctx.currentRole === 'admin' || doc.ownerUid === ctx.currentUser.id),
    validate: (data) => {
      if (!data.videoId || !data.ownerUid || !Array.isArray(data.findings)) {
        return { valid: false, error: lt('Invalid Pre-Flight QA report.', 'Laporan Pre-Flight QA tidak valid.') };
      }
      return { valid: true };
    },
    create: (ctx, data) =>
      !!ctx.currentUser && !ctx.currentUser.isBanned && (ctx.currentRole === 'admin' || data.ownerUid === ctx.currentUser.id),
    update: (ctx, existingDoc) =>
      !!ctx.currentUser && !ctx.currentUser.isBanned && (ctx.currentRole === 'admin' || existingDoc.ownerUid === ctx.currentUser.id),
    delete: (ctx, existingDoc) =>
      !!ctx.currentUser && (ctx.currentRole === 'admin' || existingDoc.ownerUid === ctx.currentUser.id),
  },

  // Stage 17: Unified Settings (users/{uid}/settings/{groupId}) & Feedback
  user_settings: {
    maxDocumentSizeKb: 48,
    read: (ctx, doc) =>
      !!ctx.currentUser && (ctx.currentRole === 'admin' || doc.uid === ctx.currentUser.id),
    validate: (data) => {
      if (!data.uid || !data.groupId) {
        return { valid: false, error: lt('Settings document requires uid and groupId.', 'Dokumen pengaturan wajib memiliki uid dan groupId.') };
      }
      if (data.schemaVersion !== 1) {
        return { valid: false, error: lt('Unsupported settings schema version.', 'Versi skema pengaturan tidak didukung.') };
      }
      const res = validateGroupPayload(String(data.groupId), data.data || {});
      if (!res.valid) {
        return { valid: false, error: res.error || lt('Invalid settings value.', 'Nilai pengaturan tidak valid.') };
      }
      return { valid: true };
    },
    create: (ctx, data) => !!ctx.currentUser && data.uid === ctx.currentUser.id,
    update: (ctx, existingDoc, newData) =>
      !!ctx.currentUser &&
      existingDoc.uid === ctx.currentUser.id &&
      (!newData?.uid || newData.uid === ctx.currentUser.id),
    delete: (ctx, existingDoc) =>
      !!ctx.currentUser && (ctx.currentRole === 'admin' || existingDoc.uid === ctx.currentUser.id),
  },

  feedback: {
    maxDocumentSizeKb: 32,
    read: (ctx, doc) =>
      !!ctx.currentUser &&
      (ctx.currentRole === 'admin' || ctx.currentRole === 'moderator' || doc.uid === ctx.currentUser.id),
    validate: (data) => {
      if (!data.category || String(data.category).trim().length === 0) {
        return { valid: false, error: lt('Feedback category is required.', 'Kategori masukan wajib dipilih.') };
      }
      const msg = String(data.message || '').trim();
      if (msg.length < 5 || msg.length > 4000) {
        return { valid: false, error: lt('Feedback message must be between 5 and 4000 characters.', 'Isi masukan harus antara 5 hingga 4000 karakter.') };
      }
      return { valid: true };
    },
    create: (ctx, data) =>
      ctx.currentUser ? data.uid === ctx.currentUser.id : data.uid === 'guest',
    update: (ctx) => ctx.currentRole === 'admin' || ctx.currentRole === 'moderator',
    delete: (ctx) => ctx.currentRole === 'admin',
  },
};

export type AntiHarassmentAction = 'comment' | 'opinion' | 'dm' | 'reply_mention' | 'like';

export interface AntiHarassmentCheckInput {
  targetUid?: string;
  actorUid?: string | null;
  action: AntiHarassmentAction;
  actorFollowsTarget: boolean;
  isActorBlockedByTarget: boolean;
  targetSettings?: Partial<MessageSettingsGroupSettings> | null;
}

export interface AntiHarassmentCheckResult {
  allowed: boolean;
  reasonCode: 'ok' | 'self' | 'blocked' | 'followed_only' | 'disabled_all';
  messageKey?: 'blocked' | 'mentionDisabled' | 'oneClickFollowedOnly' | 'disabledAll' | 'followedOnly';
  messageEn: string;
  messageId: string;
}

export function checkAntiHarassmentPermission(
  input: AntiHarassmentCheckInput
): AntiHarassmentCheckResult {
  const { targetUid, actorUid, action, actorFollowsTarget, isActorBlockedByTarget, targetSettings } = input;
  if (actorUid && targetUid && actorUid === targetUid) {
    return { allowed: true, reasonCode: 'self', messageEn: '', messageId: '' };
  }
  if (isActorBlockedByTarget) {
    return {
      allowed: false,
      reasonCode: 'blocked',
      messageKey: 'blocked',
      messageEn: enSeed.services.policyAntiHarassment.blocked,
      messageId: 'Anda tidak dapat berinteraksi karena akun Anda masuk daftar blokir kreator ini.',
    };
  }
  if (!targetSettings) {
    return { allowed: true, reasonCode: 'ok', messageEn: '', messageId: '' };
  }

  if (targetSettings.oneClickAntiHarassment) {
    if (action === 'reply_mention') {
      return {
        allowed: false,
        reasonCode: 'disabled_all',
        messageKey: 'mentionDisabled',
        messageEn: enSeed.services.policyAntiHarassment.mentionDisabled,
        messageId: 'Pengguna ini mengaktifkan Anti-Pelecehan Sekali Klik dan menonaktifkan sebutan @.',
      };
    }
    if ((action === 'comment' || action === 'opinion' || action === 'dm') && !actorFollowsTarget) {
      return {
        allowed: false,
        reasonCode: 'followed_only',
        messageKey: 'oneClickFollowedOnly',
        messageEn: enSeed.services.policyAntiHarassment.oneClickFollowedOnly,
        messageId: 'Dilindungi Anti-Pelecehan Sekali Klik (khusus akun yang diikuti).',
      };
    }
  }

  const ruleValue: AntiHarassmentAudience | 'everyone' | 'followed_users' | 'disabled_all' =
    action === 'comment'
      ? targetSettings.whoCanPostComments || 'everyone'
      : action === 'opinion'
        ? targetSettings.whoCanPostOpinion || 'everyone'
        : action === 'dm'
          ? targetSettings.whoCanSendPrivateMessages || 'everyone'
          : action === 'reply_mention'
            ? targetSettings.repliesAndMentions || 'everyone'
            : targetSettings.likesNotification || 'everyone';

  if (ruleValue === 'disabled_all') {
    return {
      allowed: false,
      reasonCode: 'disabled_all',
      messageKey: 'disabledAll',
      messageEn: enSeed.services.policyAntiHarassment.disabledAll,
      messageId: 'Pengguna ini menonaktifkan interaksi ini di Pengaturan Pesan.',
    };
  }

  if ((ruleValue === 'followed' || ruleValue === 'followed_users') && !actorFollowsTarget) {
    return {
      allowed: false,
      reasonCode: 'followed_only',
      messageKey: 'followedOnly',
      messageEn: enSeed.services.policyAntiHarassment.followedOnly,
      messageId: 'Dibatasi hanya untuk akun yang diikuti oleh pengguna ini (Pengaturan Anti-Pelecehan).',
    };
  }

  return { allowed: true, reasonCode: 'ok', messageEn: '', messageId: '' };
}

export function checkPolicy(
  collection: string,
  action: 'read' | 'create' | 'update' | 'delete',
  ctx: PolicyContext,
  data: any,
  newData?: any
): void {
  const policy = POLICIES[collection];
  if (!policy) return;

  if (action === 'create' || action === 'update') {
    const payload = newData || data;
    const jsonStr = JSON.stringify(payload || {});
    const sizeKb = jsonStr.length / 1024;
    if (sizeKb > policy.maxDocumentSizeKb) {
      throw new PolicyViolationError(
        collection,
        action,
        ltf("documentSizeKbExceedsTheKb", "Ukuran dokumen ({value1} KB) melebihi batas {maxDocumentSizeKb} KB", { value1: sizeKb.toFixed(1), maxDocumentSizeKb: policy.maxDocumentSizeKb })
      );
    }
    if (policy.validate) {
      const validation = policy.validate(payload);
      if (!validation.valid) {
        throw new PolicyViolationError(
          collection,
          action,
          validation.error || lt('Schema validation failed', 'Validasi skema gagal')
        );
      }
    }
  }

  let allowed = false;
  if (action === 'read') {
    allowed = policy.read(ctx, data);
  } else if (action === 'create') {
    allowed = policy.create(ctx, data);
  } else if (action === 'update') {
    allowed = policy.update(ctx, data, newData);
  } else if (action === 'delete') {
    allowed = policy.delete(ctx, data);
  }

  if (!allowed) {
    throw new PolicyViolationError(
      collection,
      action,
      ltf("roleDoesNotHavePermissionFor", "Peran '{currentRole}' tidak memiliki izin untuk aksi '{action}'", { currentRole: ctx.currentRole, action })
    );
  }
}
