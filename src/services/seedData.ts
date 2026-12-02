import { idbGetAll, idbPut } from './local/indexedDb';
import { generateSaltHex, hashPassword } from './local/crypto';
import { seedStarterDemoData } from './demoSeed';
import { ensureStage11SeedReady } from './stage11Seed';
import { logger } from '../utils/logger';
import { lt } from '../i18n/langHelper';
import { enSeed } from '../i18n/locales/en';

let initialSeedPromise: Promise<void> | null = null;

export function ensureInitialDemoSeedReady(): Promise<void> {
  if (typeof window === 'undefined') return Promise.resolve();
  if (!initialSeedPromise) {
    initialSeedPromise = seedInitialDemoData().catch((err) => {
      logger.warn('seedData', 'Gagal melakukan seeding awal', { err });
    });
  }
  return initialSeedPromise;
}

export async function seedInitialDemoData(): Promise<void> {
  const existingUsers = await idbGetAll('users');
  if (existingUsers && existingUsers.length > 0) {
    await seedStarterDemoData();
    void ensureStage11SeedReady().catch(() => undefined);
    return;
  }

  const defaultPassword = 'Password123!';
  const now = Date.now();
  const nowIso = new Date(now).toISOString();

  // Generate salts and PBKDF2 hashes in parallel to avoid serial cold-start blocking
  const [adminSalt, creatorSalt, modSalt, viewerSalt] = await Promise.all([
    generateSaltHex(16),
    generateSaltHex(16),
    generateSaltHex(16),
    generateSaltHex(16),
  ]);
  const [adminHash, creatorHash, modHash, viewerHash] = await Promise.all([
    hashPassword(defaultPassword, adminSalt),
    hashPassword(defaultPassword, creatorSalt),
    hashPassword(defaultPassword, modSalt),
    hashPassword(defaultPassword, viewerSalt),
  ]);

  // 1. Admin
  const adminUid = 'usr_admin';
  const adminUser = {
    id: adminUid,
    username: 'kuro_admin',
    displayName: 'Kuro Admin',
    email: 'admin@kurotube.id',
    emailVerified: true,
    avatarUrl: './thumbnails/avatar_crest.jpg',
    bannerUrl: './thumbnails/banner_3.jpg',
    bio: lt(enSeed.seedUsers.adminBio, 'Administrator resmi KuroTube Platform. Mengawasi keamanan dan stabilitas komunitas.'),
    links: [{ title: 'Website', url: 'https://kurotube.id' }],
    role: 'admin',
    interests: ['Anime', 'Tech', 'Music'],
    preferences: {
      language: 'en',
      theme: 'dark',
      autoPlay: true,
      kidsMode: false,
      privacy: {
        subscriptionsPrivate: false,
        likedVideosPrivate: false,
        savedPlaylistsPrivate: false
      }
    },
    profiles: [
      { id: 'prof_admin', name: 'Kuro Admin', avatarUrl: './thumbnails/avatar_crest.jpg', type: 'main' }
    ],
    activeProfileId: 'prof_admin',
    termsAcceptedVersion: '1.0',
    termsAcceptedAt: nowIso,
    security: {
      passwordHash: adminHash,
      passwordSalt: adminSalt,
      failedLoginAttempts: 0,
      sessions: []
    },
    createdAt: nowIso,
    updatedAt: nowIso
  };

  // 2. Creator (Hoshino Atelier)
  const creatorUid = 'usr_creator';
  const creatorUser = {
    id: creatorUid,
    username: 'hoshino.atelier',
    displayName: 'Hoshino Atelier',
    email: 'creator@kurotube.id',
    emailVerified: true,
    avatarUrl: './thumbnails/avatar_crest.jpg',
    bannerUrl: './thumbnails/banner_1.jpg',
    bio: lt(enSeed.seedUsers.creatorBio, 'Kanal resmi animasi dan musik pop Jepang KuroTube. Merilis konten berkualitas setiap hari Sabtu!'),
    links: [
      { title: 'YouTube', url: 'https://youtube.com' },
      { title: 'Twitter/X', url: 'https://x.com' }
    ],
    role: 'creator',
    interests: ['Anime', 'Music', 'VTuber', 'Art'],
    preferences: {
      language: 'en',
      theme: 'dark',
      autoPlay: true,
      kidsMode: false,
      privacy: {
        subscriptionsPrivate: false,
        likedVideosPrivate: false,
        savedPlaylistsPrivate: false
      }
    },
    profiles: [
      { id: 'prof_creator', name: 'Hoshino Atelier', avatarUrl: './thumbnails/avatar_crest.jpg', type: 'main' },
      { id: 'prof_kids', name: 'Kuro Kids', avatarUrl: './thumbnails/avatar_u_5.jpg', type: 'kids', contentRatingLimit: 'kids' }
    ],
    activeProfileId: 'prof_creator',
    termsAcceptedVersion: '1.0',
    termsAcceptedAt: nowIso,
    security: {
      passwordHash: creatorHash,
      passwordSalt: creatorSalt,
      failedLoginAttempts: 0,
      sessions: []
    },
    createdAt: nowIso,
    updatedAt: nowIso
  };

  // 3. Moderator
  const modUid = 'usr_mod';
  const modUser = {
    id: modUid,
    username: 'kuro_mod',
    displayName: 'Mod Akira',
    email: 'moderator@kurotube.id',
    emailVerified: true,
    avatarUrl: './thumbnails/avatar_u_2.jpg',
    bannerUrl: './thumbnails/ch_banner_4.jpg',
    bio: lt(enSeed.seedUsers.modBio, 'Moderator komunitas KuroTube Indonesia.'),
    links: [],
    role: 'moderator',
    interests: ['Anime', 'Gaming'],
    preferences: {
      language: 'en',
      theme: 'dark',
      autoPlay: true,
      kidsMode: false,
      privacy: {
        subscriptionsPrivate: false,
        likedVideosPrivate: false,
        savedPlaylistsPrivate: false
      }
    },
    profiles: [
      { id: 'prof_mod', name: 'Mod Akira', avatarUrl: './thumbnails/avatar_u_2.jpg', type: 'main' }
    ],
    activeProfileId: 'prof_mod',
    termsAcceptedVersion: '1.0',
    termsAcceptedAt: nowIso,
    security: {
      passwordHash: modHash,
      passwordSalt: modSalt,
      failedLoginAttempts: 0,
      sessions: []
    },
    createdAt: nowIso,
    updatedAt: nowIso
  };

  // 4. Viewer
  const viewerUid = 'usr_viewer';
  const viewerUser = {
    id: viewerUid,
    username: 'anime_fan99',
    displayName: 'Rizky Fan Anime',
    email: 'viewer@kurotube.id',
    emailVerified: true,
    avatarUrl: './thumbnails/avatar_viewer.jpg',
    bannerUrl: './thumbnails/banner_2.jpg',
    bio: lt(enSeed.seedUsers.viewerBio, 'Penggemar anime garis keras & penonton setia KuroTube.'),
    links: [],
    role: 'viewer',
    interests: ['Anime', 'Gaming', 'VTuber'],
    preferences: {
      language: 'en',
      theme: 'dark',
      autoPlay: true,
      kidsMode: false,
      privacy: {
        subscriptionsPrivate: true,
        likedVideosPrivate: true,
        savedPlaylistsPrivate: false
      }
    },
    profiles: [
      { id: 'prof_viewer', name: 'Rizky', avatarUrl: './thumbnails/avatar_viewer.jpg', type: 'main' }
    ],
    activeProfileId: 'prof_viewer',
    termsAcceptedVersion: '1.0',
    termsAcceptedAt: nowIso,
    security: {
      passwordHash: viewerHash,
      passwordSalt: viewerSalt,
      failedLoginAttempts: 0,
      sessions: []
    },
    createdAt: nowIso,
    updatedAt: nowIso
  };

  const creatorChannel = {
    id: creatorUid,
    ownerUid: creatorUid,
    handle: '@hoshino.atelier',
    title: 'Hoshino Atelier',
    description: creatorUser.bio,
    avatarUrl: creatorUser.avatarUrl,
    bannerUrl: creatorUser.bannerUrl,
    subscribersCount: 128400,
    videosCount: 14,
    viewsCount: 2450000,
    verified: true,
    badge: 'official',
    links: creatorUser.links,
    createdAt: nowIso,
    updatedAt: nowIso
  };

  if (!localStorage.getItem('kurotube_active_uid')) {
    localStorage.setItem('kurotube_active_uid', creatorUid);
  }

  await Promise.all([
    idbPut('users', adminUser),
    idbPut('users', creatorUser),
    idbPut('users', modUser),
    idbPut('users', viewerUser),
    idbPut('channels', creatorChannel),
    idbPut('subscriptions', {
      id: `${viewerUid}_${creatorUid}`,
      subscriberId: viewerUid,
      channelId: creatorUid,
      channelTitle: 'Hoshino Atelier',
      channelAvatar: creatorUser.avatarUrl,
      notificationLevel: 'all',
      createdAt: nowIso
    }),
    idbPut('notifications', {
      id: 'notif_welcome',
      recipientUid: creatorUid,
      senderName: lt(enSeed.notifications.welcome.senderName, 'Sistem KuroTube'),
      senderAvatar: './thumbnails/avatar_crest.jpg',
      title: lt(enSeed.notifications.welcome.title, 'Selamat Datang di KuroTube!'),
      message: lt(enSeed.notifications.welcome.message, 'Akun kreator Anda telah siap digunakan. Jelajahi fitur profil, analitik, dan unggah karya terbaik Anda.'),
      type: 'system',
      read: false,
      targetUrl: '/@hoshino.atelier',
      createdAt: nowIso
    }),
    seedStarterDemoData(),
  ]);
  void ensureStage11SeedReady().catch(() => undefined);
}
