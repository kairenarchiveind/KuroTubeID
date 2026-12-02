/**
 * KuroTube Stage 2 Services & Security Policy Unit Tests
 * Runnable via: ./node_modules/.bin/jiti src/services/__tests__/services.test.ts
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import { generateSaltHex, hashPassword, verifyPassword } from '../local/crypto';
import { checkPolicy, PolicyViolationError } from '../policy';
import { AuthUser } from '../types';

test('WebCrypto PBKDF2 Password Security: generates 32-char hex salt', async () => {
  const salt = await generateSaltHex(16);
  assert.equal(salt.length, 32);
  assert.equal(/^[0-9a-f]+$/.test(salt), true);
});

test('WebCrypto PBKDF2 Password Security: identical hashes for identical password and salt', async () => {
  const salt = await generateSaltHex(16);
  const hash1 = await hashPassword('MySecretPass123!', salt);
  const hash2 = await hashPassword('MySecretPass123!', salt);
  assert.equal(hash1, hash2);
  assert.equal(hash1.length, 64);
});

test('WebCrypto PBKDF2 Password Security: verifies valid and invalid passwords', async () => {
  const salt = await generateSaltHex(16);
  const hash = await hashPassword('CorrectPassword', salt);

  const isMatch = await verifyPassword('CorrectPassword', salt, hash);
  assert.equal(isMatch, true);

  const isWrong = await verifyPassword('WrongPassword', salt, hash);
  assert.equal(isWrong, false);
});

const viewerUser: AuthUser = {
  id: 'usr_viewer_1',
  username: 'viewer1',
  displayName: 'Viewer One',
  email: 'viewer@test.com',
  emailVerified: true,
  avatarUrl: '',
  role: 'viewer',
  interests: [],
  preferences: {
    language: 'id',
    theme: 'dark',
    autoPlay: true,
    kidsMode: false,
    privacy: {
      subscriptionsPrivate: false,
      likedVideosPrivate: false,
      savedPlaylistsPrivate: false,
    },
  },
  profiles: [],
  activeProfileId: '',
  termsAcceptedVersion: '1.0',
  termsAcceptedAt: new Date().toISOString(),
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

const creatorUser: AuthUser = {
  ...viewerUser,
  id: 'usr_creator_1',
  username: 'creator1',
  role: 'creator',
};

const adminUser: AuthUser = {
  ...viewerUser,
  id: 'usr_admin_1',
  username: 'admin1',
  role: 'admin',
};

test('Declarative Security Policy Table: forbids viewer from creating videos', () => {
  assert.throws(() => {
    checkPolicy(
      'videos',
      'create',
      { currentUser: viewerUser, currentRole: 'viewer' },
      {
        title: 'My Video',
        ownerUid: viewerUser.id,
      }
    );
  }, PolicyViolationError);
});

test('Declarative Security Policy Table: allows creator to create videos if owned by them', () => {
  assert.doesNotThrow(() => {
    checkPolicy(
      'videos',
      'create',
      { currentUser: creatorUser, currentRole: 'creator' },
      {
        title: 'Anime Review 101',
        ownerUid: creatorUser.id,
      }
    );
  });
});

test('Declarative Security Policy Table: enforces video title length validation', () => {
  assert.throws(() => {
    checkPolicy(
      'videos',
      'create',
      { currentUser: creatorUser, currentRole: 'creator' },
      {
        title: '',
        ownerUid: creatorUser.id,
      }
    );
  }, PolicyViolationError);
});

test('Declarative Security Policy Table: allows comments to be read publicly', () => {
  assert.doesNotThrow(() => {
    checkPolicy(
      'comments',
      'read',
      { currentUser: null, currentRole: 'guest' },
      {
        id: 'c1',
        text: 'Keren banget videonya!',
      }
    );
  });
});

test('Declarative Security Policy Table: allows admin to delete any comment', () => {
  assert.doesNotThrow(() => {
    checkPolicy(
      'comments',
      'delete',
      { currentUser: adminUser, currentRole: 'admin' },
      {
        id: 'c1',
        authorUid: 'usr_other',
      }
    );
  });
});
