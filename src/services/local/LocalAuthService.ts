import {
  AuthService,
  AuthUser,
  UserSession,
  LoginPayload,
  LoginStepResult,
  MfaLoginChallenge,
  RegisterPayload,
  ChangePasswordPayload,
  ResetPasswordPayload,
  UpdateProfilePayload,
  SimulatedEmail,
  UserSubProfile,
  Unsubscribe
} from '../types';
import { idbGet, idbPut, idbGetAll, idbDelete } from './indexedDb';
import { generateSaltHex, hashPassword, verifyPassword, generateId } from './crypto';
import { parseUserAgentInfo, getApproximateLocationLabel } from '../../utils/securityCrypto';
import type { Language, MfaCredentialDoc } from '../../types';
import { logger } from '../../utils/logger';
import { getActiveLanguage, lt, ltf } from '../../i18n/langHelper';

const SESSION_STORAGE_KEY = 'kurotube_active_uid';
const SESSION_ID_STORAGE_KEY = 'kurotube_active_session_id';
const MAX_FAILED_ATTEMPTS = 5;
const LOCKOUT_MINUTES = 15;

export class LocalAuthService implements AuthService {
  private currentUser: AuthUser | null = null;
  private currentSession: UserSession | null = null;
  private authListeners: Set<(user: AuthUser | null) => void> = new Set();
  private isInitialized = false;

  constructor() {
    this.initSession();
  }

  private async initSession() {
    try {
      const activeUid = localStorage.getItem(SESSION_STORAGE_KEY);
      const activeSessionId = localStorage.getItem(SESSION_ID_STORAGE_KEY);
      if (activeUid) {
        const user = await idbGet<any>('users', activeUid);
        if (user) {
          const sessions = await idbGetAll<UserSession>('sessions');
          const matchedSession = activeSessionId
            ? sessions.find((s) => s.id === activeSessionId && s.uid === activeUid)
            : sessions.find((s) => s.uid === activeUid && s.status !== 'revoked');

          if (activeSessionId && (!matchedSession || matchedSession.status === 'revoked')) {
            // Session was revoked -> enforce logout immediately
            localStorage.removeItem(SESSION_STORAGE_KEY);
            localStorage.removeItem(SESSION_ID_STORAGE_KEY);
            this.currentUser = null;
            this.currentSession = null;
            return;
          }

          if (matchedSession && matchedSession.status === 'revoked') {
            localStorage.removeItem(SESSION_STORAGE_KEY);
            localStorage.removeItem(SESSION_ID_STORAGE_KEY);
            this.currentUser = null;
            this.currentSession = null;
            return;
          }

          this.currentUser = this.sanitizeUser(user);
          this.currentSession = matchedSession || null;
          if (matchedSession) {
            localStorage.setItem(SESSION_ID_STORAGE_KEY, matchedSession.id);
          }
        }
      }
    } catch (e) {
      logger.warn('LocalAuthService', 'Gagal memulihkan sesi lokal', { err: e });
    } finally {
      this.isInitialized = true;
      this.notifyAuthChange();
    }
  }

  private notifyAuthChange() {
    this.authListeners.forEach((fn) => {
      try {
        fn(this.currentUser);
      } catch (err) {
        logger.error('LocalAuthService', 'Error saat auth listener', { err });
      }
    });
  }

  private sanitizeUser(raw: any): AuthUser {
    const { security, ...safeUser } = raw;
    return safeUser as AuthUser;
  }

  async refreshCurrentUser(): Promise<AuthUser | null> {
    if (!this.currentUser) return null;
    try {
      const fresh = await idbGet<any>('users', this.currentUser.id);
      if (fresh) {
        this.currentUser = this.sanitizeUser(fresh);
        this.notifyAuthChange();
      }
    } catch {}
    return this.currentUser;
  }

  getCurrentUser(): AuthUser | null {
    return this.currentUser;
  }

  getCurrentSession(): UserSession | null {
    return this.currentSession;
  }

  getAllLocalUsers(): AuthUser[] {
    return [];
  }

  onAuthStateChanged(callback: (user: AuthUser | null) => void): Unsubscribe {
    this.authListeners.add(callback);
    if (this.isInitialized) {
      callback(this.currentUser);
    }
    return () => {
      this.authListeners.delete(callback);
    };
  }

  private buildSession(uid: string, ipLabel: string): UserSession {
    const ua = typeof navigator !== 'undefined' ? navigator.userAgent : 'KuroTube Web';
    const info = parseUserAgentInfo(ua);
    const nowIso = new Date().toISOString();
    return {
      id: generateId('sess'),
      token: generateId('tok'),
      uid,
      userAgent: ua,
      ipAddress: ipLabel,
      deviceName: info.deviceName,
      browser: info.browser,
      os: info.os,
      country: getApproximateLocationLabel(),
      status: 'active',
      createdAt: nowIso,
      lastActiveAt: nowIso,
    };
  }

  private async checkMfaChallengeForUser(
    rawUser: any,
    source: 'password' | 'google'
  ): Promise<MfaLoginChallenge | null> {
    const mfaDoc = await idbGet<MfaCredentialDoc>('mfa_credentials', rawUser.id).catch(() => null);
    if (!mfaDoc) return null;
    const totpEnabled = Boolean(mfaDoc.totpEnabled && mfaDoc.totpVerifierKey);
    const webauthnCount = Array.isArray(mfaDoc.webauthnCredentials)
      ? mfaDoc.webauthnCredentials.length
      : 0;
    if (!totpEnabled && webauthnCount === 0) return null;
    const recoveryCodesRemaining = Array.isArray(mfaDoc.recoveryCodes)
      ? mfaDoc.recoveryCodes.filter((c) => !c.usedAt).length
      : 0;
    return {
      status: 'mfa_required',
      uid: rawUser.id,
      displayName: rawUser.displayName,
      email: rawUser.email,
      totpEnabled,
      webauthnCount,
      recoveryCodesRemaining,
      source,
    };
  }

  private async finalizeAuthenticatedUser(
    rawUser: any,
    ipLabel: string
  ): Promise<{ user: AuthUser; session: UserSession }> {
    const session = this.buildSession(rawUser.id, ipLabel);
    rawUser.security = {
      ...(rawUser.security || {}),
      failedLoginAttempts: 0,
      lockoutUntil: undefined,
      sessions: [...(rawUser.security?.sessions || []), session].slice(-30),
    };
    await idbPut('users', rawUser);
    await idbPut('sessions', session);

    localStorage.setItem(SESSION_STORAGE_KEY, rawUser.id);
    localStorage.setItem(SESSION_ID_STORAGE_KEY, session.id);
    this.currentUser = this.sanitizeUser(rawUser);
    this.currentSession = session;
    this.notifyAuthChange();

    return { user: this.currentUser, session };
  }

  private async validatePasswordUser(payload: LoginPayload): Promise<any> {
    const allUsers = await idbGetAll<any>('users');
    const term = payload.emailOrUsername.trim().toLowerCase();

    const rawUser = allUsers.find(
      (u) => u.email.toLowerCase() === term || u.username.toLowerCase() === term
    );

    if (!rawUser) {
      throw new Error(lt('Email or username not found', 'Email atau username tidak ditemukan'));
    }

    if (rawUser.isDemo === true || rawUser.cannotLogin === true) {
      throw new Error(lt('Demo accounts cannot be used to sign in.', 'Akun demo tidak dapat digunakan untuk masuk.'));
    }

    const now = new Date();
    if (rawUser.security?.lockoutUntil) {
      const lockoutDate = new Date(rawUser.security.lockoutUntil);
      if (lockoutDate > now) {
        const remainingMinutes = Math.ceil((lockoutDate.getTime() - now.getTime()) / 60000);
        throw new Error(
          ltf("accountTemporarilyLockedDueToToo", "Akun terkunci sementara karena terlalu banyak percobaan gagal. Silakan coba {remainingMinutes} menit lagi.", { remainingMinutes })
        );
      }
    }

    const salt = rawUser.security?.passwordSalt;
    const expectedHash = rawUser.security?.passwordHash;

    const isValid = await verifyPassword(payload.password, salt, expectedHash);

    if (!isValid) {
      const attempts = (rawUser.security?.failedLoginAttempts || 0) + 1;
      let lockoutUntil: string | undefined = undefined;

      if (attempts >= MAX_FAILED_ATTEMPTS) {
        lockoutUntil = new Date(Date.now() + LOCKOUT_MINUTES * 60000).toISOString();
      }

      rawUser.security = {
        ...rawUser.security,
        failedLoginAttempts: attempts,
        lockoutUntil
      };
      await idbPut('users', rawUser);

      if (lockoutUntil) {
        throw new Error(
          ltf("tooManyFailedAttemptsAccountLocked", "Terlalu banyak percobaan gagal. Akun dikunci selama {LOCKOUT_MINUTES} menit.", { LOCKOUT_MINUTES })
        );
      }
      throw new Error(
        ltf("incorrectPasswordRemainingAttempts", "Password salah. Percobaan tersisa: {attempts}", { attempts: MAX_FAILED_ATTEMPTS - attempts })
      );
    }

    rawUser.security = {
      ...rawUser.security,
      failedLoginAttempts: 0,
      lockoutUntil: undefined
    };
    return rawUser;
  }

  async beginPasswordLogin(payload: LoginPayload): Promise<LoginStepResult> {
    const rawUser = await this.validatePasswordUser(payload);
    const mfaChallenge = await this.checkMfaChallengeForUser(rawUser, 'password');
    if (mfaChallenge) {
      await idbPut('users', rawUser);
      return mfaChallenge;
    }
    const res = await this.finalizeAuthenticatedUser(rawUser, lt('127.0.0.1 (Local)', '127.0.0.1 (Lokal)'));
    return { status: 'authenticated', ...res };
  }

  async completeMfaLogin(
    uid: string,
    source: 'password' | 'google' = 'password'
  ): Promise<{ user: AuthUser; session: UserSession }> {
    const rawUser = await idbGet<any>('users', uid);
    if (!rawUser) {
      throw new Error(lt('Account not found to complete 2FA verification.', 'Akun tidak ditemukan untuk menyelesaikan verifikasi 2FA.'));
    }
    return this.finalizeAuthenticatedUser(
      rawUser,
      source === 'google'
        ? '127.0.0.1 (Google OAuth + 2FA)'
        : lt('127.0.0.1 (Local + 2FA)', '127.0.0.1 (Lokal + 2FA)')
    );
  }

  async login(payload: LoginPayload): Promise<{ user: AuthUser; session: UserSession }> {
    const step = await this.beginPasswordLogin(payload);
    if (step.status === 'mfa_required') {
      throw new Error(lt('Two-step verification (2FA) is required for this account.', 'Verifikasi dua langkah (2FA) diperlukan untuk akun ini.'));
    }
    return { user: step.user, session: step.session };
  }

  async beginGoogleLogin(payload?: { email?: string; displayName?: string; avatarUrl?: string }): Promise<LoginStepResult> {
    const email = (payload?.email || 'nakama.kuro@gmail.com').trim().toLowerCase();
    const allUsers = await idbGetAll<any>('users');
    let rawUser = allUsers.find((u) => u.email.toLowerCase() === email);
    if (rawUser && (rawUser.isDemo === true || rawUser.cannotLogin === true)) {
      throw new Error(lt('Demo accounts cannot be used to sign in.', 'Akun demo tidak dapat digunakan untuk masuk.'));
    }
    const now = new Date();
    const nowIso = now.toISOString();

    if (!rawUser) {
      const baseHandle = email.split('@')[0].replace(/[^a-z0-9_.-]/g, '') || 'kuro_nakama';
      let candidateUsername = baseHandle;
      let suffix = 1;
      while (allUsers.some((u) => u.username.toLowerCase() === candidateUsername.toLowerCase())) {
        candidateUsername = `${baseHandle}${suffix++}`;
      }

      const displayName = (payload?.displayName || baseHandle.replace(/[._-]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())).trim();
      const uid = generateId('usr');
      const salt = await generateSaltHex(16);
      const hash = await hashPassword(generateId('google_oauth'), salt);

      const mainProfile: UserSubProfile = {
        id: generateId('prof'),
        name: displayName,
        avatarUrl: payload?.avatarUrl || './thumbnails/avatar_crest.jpg',
        type: 'main'
      };

      const activeLang: Language = getActiveLanguage();

      rawUser = {
        id: uid,
        username: candidateUsername,
        displayName,
        email,
        emailVerified: true,
        avatarUrl: mainProfile.avatarUrl,
        bannerUrl: './thumbnails/ch_banner_1.jpg',
        bio:
          lt("Anime fan & content creator on KuroTube!", "Penggemar anime & kreator konten di KuroTube!", activeLang),
        links: [],
        role: 'creator',
        interests: ['Anime', 'Gaming', 'Music'],
        preferences: {
          language: activeLang,
          theme: 'dark',
          autoPlay: true,
          kidsMode: false,
          privacy: {
            subscriptionsPrivate: false,
            likedVideosPrivate: false,
            savedPlaylistsPrivate: false
          }
        },
        profiles: [mainProfile],
        activeProfileId: mainProfile.id,
        termsAcceptedVersion: '1.0',
        termsAcceptedAt: nowIso,
        security: {
          passwordHash: hash,
          passwordSalt: salt,
          failedLoginAttempts: 0,
          sessions: []
        },
        createdAt: nowIso,
        updatedAt: nowIso
      };

      const channelDoc = {
        id: uid,
        ownerUid: uid,
        handle: `@${candidateUsername}`,
        title: displayName,
        description: rawUser.bio,
        avatarUrl: rawUser.avatarUrl,
        bannerUrl: rawUser.bannerUrl,
        subscribersCount: 0,
        videosCount: 0,
        viewsCount: 0,
        verified: true,
        links: [],
        createdAt: nowIso,
        updatedAt: nowIso
      };

      await idbPut('users', rawUser);
      await idbPut('channels', channelDoc);
    }

    const mfaChallenge = await this.checkMfaChallengeForUser(rawUser, 'google');
    if (mfaChallenge) {
      return mfaChallenge;
    }

    const res = await this.finalizeAuthenticatedUser(rawUser, '127.0.0.1 (Google OAuth)');
    return { status: 'authenticated', ...res };
  }

  async loginWithGoogle(payload?: { email?: string; displayName?: string; avatarUrl?: string }): Promise<{ user: AuthUser; session: UserSession }> {
    const step = await this.beginGoogleLogin(payload);
    if (step.status === 'mfa_required') {
      throw new Error(lt('Two-step verification (2FA) is required for this account.', 'Verifikasi dua langkah (2FA) diperlukan untuk akun ini.'));
    }
    return { user: step.user, session: step.session };
  }

  async register(payload: RegisterPayload): Promise<{ user: AuthUser; session: UserSession }> {
    const allUsers = await idbGetAll<any>('users');
    const username = payload.username.trim().toLowerCase();
    const email = payload.email.trim().toLowerCase();

    if (allUsers.some((u) => u.username.toLowerCase() === username)) {
      throw new Error(
        ltf("usernameIsAlreadyTakenPleaseChoose", "Username @{username} sudah digunakan. Silakan pilih username lain.", { username })
      );
    }

    if (allUsers.some((u) => u.email.toLowerCase() === email)) {
      throw new Error(
        ltf("emailIsAlreadyRegisteredPleaseSign", "Email {email} sudah terdaftar. Silakan masuk atau gunakan email lain.", { email })
      );
    }

    const salt = await generateSaltHex(16);
    const hash = await hashPassword(payload.password, salt);
    const uid = generateId('usr');
    const now = new Date().toISOString();

    const mainProfile: UserSubProfile = {
      id: generateId('prof'),
      name: payload.displayName.trim(),
      avatarUrl: payload.avatarUrl || './thumbnails/avatar_crest.jpg',
      type: 'main'
    };

    const activeLang: Language = getActiveLanguage();

    const rawUser: any = {
      id: uid,
      username,
      displayName: payload.displayName.trim(),
      email,
      emailVerified: false,
      avatarUrl: mainProfile.avatarUrl,
      bannerUrl: './thumbnails/ch_banner_1.jpg',
      bio:
        lt("Anime fan & content creator on KuroTube!", "Penggemar anime & kreator konten di KuroTube!", activeLang),
      links: [],
      role: 'creator',
      interests: payload.interests || ['Anime', 'Gaming', 'Music'],
      preferences: {
        language: activeLang,
        theme: 'dark',
        autoPlay: true,
        kidsMode: false,
        privacy: {
          subscriptionsPrivate: false,
          likedVideosPrivate: false,
          savedPlaylistsPrivate: false
        }
      },
      profiles: [mainProfile],
      activeProfileId: mainProfile.id,
      termsAcceptedVersion: payload.termsAcceptedVersion || '1.0',
      termsAcceptedAt: now,
      dob: payload.dob,
      security: {
        passwordHash: hash,
        passwordSalt: salt,
        failedLoginAttempts: 0,
        sessions: []
      },
      createdAt: now,
      updatedAt: now
    };

    const channelDoc = {
      id: uid,
      ownerUid: uid,
      handle: `@${username}`,
      title: payload.displayName.trim(),
      description: rawUser.bio,
      avatarUrl: rawUser.avatarUrl,
      bannerUrl: rawUser.bannerUrl,
      subscribersCount: 0,
      videosCount: 0,
      viewsCount: 0,
      verified: false,
      links: [],
      createdAt: now,
      updatedAt: now
    };

    await idbPut('users', rawUser);
    await idbPut('channels', channelDoc);

    const verificationToken = generateId('vtok');
    const simEmail: SimulatedEmail = {
      id: generateId('mail'),
      to: email,
      subject: lt('Verify Your KuroTube Account', 'Verifikasi Akun KuroTube Anda'),
      type: 'verification',
      token: verificationToken,
      link: `#/login?verify=${verificationToken}`,
      sentAt: now,
      read: false
    };
    await idbPut('dev_mailbox', simEmail);

    const ua = typeof navigator !== 'undefined' ? navigator.userAgent : 'KuroTube Web';
    const info = parseUserAgentInfo(ua);
    const sessionToken = generateId('tok');
    const session: UserSession = {
      id: generateId('sess'),
      token: sessionToken,
      uid,
      userAgent: ua,
      ipAddress: lt('127.0.0.1 (Local)', '127.0.0.1 (Lokal)'),
      deviceName: info.deviceName,
      browser: info.browser,
      os: info.os,
      country: getApproximateLocationLabel(),
      status: 'active',
      createdAt: now,
      lastActiveAt: now
    };

    rawUser.security.sessions = [session];
    await idbPut('users', rawUser);
    await idbPut('sessions', session);

    localStorage.setItem(SESSION_STORAGE_KEY, uid);
    localStorage.setItem(SESSION_ID_STORAGE_KEY, session.id);
    this.currentUser = this.sanitizeUser(rawUser);
    this.currentSession = session;
    this.notifyAuthChange();

    return { user: this.currentUser, session };
  }

  async logout(): Promise<void> {
    if (this.currentSession) {
      await idbDelete('sessions', this.currentSession.id).catch(() => {});
    }
    localStorage.removeItem(SESSION_STORAGE_KEY);
    localStorage.removeItem(SESSION_ID_STORAGE_KEY);
    this.currentUser = null;
    this.currentSession = null;
    this.notifyAuthChange();
  }

  async switchUser(uid: string): Promise<AuthUser> {
    const rawUser = await idbGet<any>('users', uid);
    if (!rawUser) {
      throw new Error(lt('Selected account was not found', 'Akun yang dipilih tidak ditemukan'));
    }
    if (rawUser.isDemo === true || rawUser.cannotLogin === true) {
      throw new Error(lt('Demo accounts are for interaction simulation only and cannot be used to sign in.', 'Akun demo hanya untuk simulasi interaksi dan tidak dapat digunakan untuk login.'));
    }

    localStorage.setItem(SESSION_STORAGE_KEY, uid);
    this.currentUser = this.sanitizeUser(rawUser);
    this.notifyAuthChange();
    return this.currentUser;
  }

  async verifyEmail(token: string): Promise<boolean> {
    const emails = await idbGetAll<SimulatedEmail>('dev_mailbox');
    const match = emails.find((m) => m.token === token && m.type === 'verification');
    if (!match) return false;

    const allUsers = await idbGetAll<any>('users');
    const user = allUsers.find((u) => u.email === match.to);
    if (!user) return false;

    user.emailVerified = true;
    user.updatedAt = new Date().toISOString();
    await idbPut('users', user);

    if (this.currentUser && this.currentUser.id === user.id) {
      this.currentUser.emailVerified = true;
      this.notifyAuthChange();
    }
    return true;
  }

  async requestPasswordReset(email: string): Promise<{ success: boolean; message: string }> {
    const cleanEmail = email.trim().toLowerCase();
    const allUsers = await idbGetAll<any>('users');
    const user = allUsers.find((u) => u.email.toLowerCase() === cleanEmail);

    if (!user) {
      return {
        success: true,
        message: lt(
          'If the email is registered, a reset link has been sent to your inbox (check /dev/mailbox).',
          'Jika email terdaftar, tautan reset telah dikirim ke kotak masuk Anda (cek /dev/mailbox).'
        )
      };
    }

    const resetToken = generateId('rtok');
    const simEmail: SimulatedEmail = {
      id: generateId('mail'),
      to: cleanEmail,
      subject: lt('Reset Your KuroTube Password', 'Reset Password Akun KuroTube'),
      type: 'reset_password',
      token: resetToken,
      link: `#/reset-password?token=${resetToken}`,
      sentAt: new Date().toISOString(),
      read: false
    };

    await idbPut('dev_mailbox', simEmail);

    return {
      success: true,
      message: lt(
        'Password reset link has been sent to /dev/mailbox!',
        'Tautan reset password telah dikirim ke /dev/mailbox!'
      )
    };
  }

  async resetPassword(payload: ResetPasswordPayload): Promise<boolean> {
    const emails = await idbGetAll<SimulatedEmail>('dev_mailbox');
    const match = emails.find((m) => m.token === payload.token && m.type === 'reset_password');
    if (!match) {
      throw new Error(lt('Password reset token is invalid or expired.', 'Token reset password tidak valid atau telah kedaluwarsa.'));
    }

    const allUsers = await idbGetAll<any>('users');
    const user = allUsers.find((u) => u.email === match.to);
    if (!user) {
      throw new Error(lt('User not found.', 'Pengguna tidak ditemukan.'));
    }

    const salt = await generateSaltHex(16);
    const hash = await hashPassword(payload.newPassword, salt);

    user.security.passwordSalt = salt;
    user.security.passwordHash = hash;
    user.security.failedLoginAttempts = 0;
    user.security.lockoutUntil = undefined;
    user.updatedAt = new Date().toISOString();

    await idbPut('users', user);
    await idbDelete('dev_mailbox', match.id);

    return true;
  }

  async changePassword(payload: ChangePasswordPayload): Promise<boolean> {
    if (!this.currentUser) throw new Error(lt('Must be signed in to change password', 'Harus login untuk mengganti password'));

    const user = await idbGet<any>('users', this.currentUser.id);
    if (!user) throw new Error(lt('User not found', 'Pengguna tidak ditemukan'));

    const valid = await verifyPassword(
      payload.currentPassword,
      user.security.passwordSalt,
      user.security.passwordHash
    );

    if (!valid) {
      throw new Error(lt('Current password is incorrect', 'Password saat ini salah'));
    }

    const newSalt = await generateSaltHex(16);
    const newHash = await hashPassword(payload.newPassword, newSalt);

    user.security.passwordSalt = newSalt;
    user.security.passwordHash = newHash;
    user.updatedAt = new Date().toISOString();

    await idbPut('users', user);
    return true;
  }

  async updateProfile(payload: UpdateProfilePayload): Promise<AuthUser> {
    if (!this.currentUser) throw new Error(lt('Must be signed in to update profile', 'Harus login untuk memperbarui profil'));
    const targetUid = this.currentUser.id;

    const user = await idbGet<any>('users', targetUid);
    if (!user) throw new Error(lt('User not found', 'Pengguna tidak ditemukan'));

    if (payload.username && payload.username !== user.username) {
      const cleanUsername = payload.username.trim().toLowerCase();
      const all = await idbGetAll<any>('users');
      if (all.some((u) => u.id !== user.id && u.username.toLowerCase() === cleanUsername)) {
        throw new Error(ltf("usernameIsAlreadyTaken", "Username @{cleanUsername} sudah digunakan.", { cleanUsername }));
      }
      user.username = cleanUsername;
    }

    if (payload.displayName) user.displayName = payload.displayName.trim();
    if (payload.bio !== undefined) user.bio = payload.bio;
    if (payload.dob !== undefined) user.dob = payload.dob;
    if (payload.avatarUrl) user.avatarUrl = payload.avatarUrl;
    if (payload.bannerUrl) user.bannerUrl = payload.bannerUrl;
    if (payload.links) user.links = payload.links;
    if (payload.interests) user.interests = payload.interests;
    if (payload.preferences) {
      user.preferences = {
        ...user.preferences,
        ...payload.preferences,
        privacy: {
          ...(user.preferences?.privacy || {}),
          ...(payload.preferences.privacy || {}),
        },
      };
    }
    if (payload.activeProfileId) user.activeProfileId = payload.activeProfileId;

    user.updatedAt = new Date().toISOString();
    await idbPut('users', user);

    const channel = await idbGet<any>('channels', user.id);
    if (channel) {
      channel.title = user.displayName;
      channel.handle = `@${user.username}`;
      channel.description = user.bio || '';
      channel.avatarUrl = user.avatarUrl;
      channel.bannerUrl = user.bannerUrl || '';
      channel.links = user.links || [];
      channel.allowFanPosts = Boolean(user.preferences?.privacy?.allowFanPosts);
      channel.hideFollowedChannels = Boolean(user.preferences?.privacy?.subscriptionsPrivate);
      channel.updatedAt = user.updatedAt;
      await idbPut('channels', channel);
    }

    const sanitized = this.sanitizeUser(user);
    if (this.currentUser?.id === targetUid) {
      this.currentUser = sanitized;
      this.notifyAuthChange();
    }
    return sanitized;
  }

  async createSubProfile(profile: Omit<UserSubProfile, 'id'>): Promise<UserSubProfile> {
    if (!this.currentUser) throw new Error(lt('Must be signed in', 'Harus login'));
    const targetUid = this.currentUser.id;
    const user = await idbGet<any>('users', targetUid);
    const newProf: UserSubProfile = {
      ...profile,
      id: generateId('prof')
    };

    user.profiles = [...(user.profiles || []), newProf];
    user.updatedAt = new Date().toISOString();
    await idbPut('users', user);

    if (this.currentUser?.id === targetUid) {
      this.currentUser = this.sanitizeUser(user);
      this.notifyAuthChange();
    }
    return newProf;
  }

  async switchSubProfile(profileId: string): Promise<AuthUser> {
    if (!this.currentUser) throw new Error(lt('Must be signed in', 'Harus login'));
    const targetUid = this.currentUser.id;
    const user = await idbGet<any>('users', targetUid);
    const exists = user.profiles?.some((p: any) => p.id === profileId);
    if (!exists) throw new Error(lt('Profile not found', 'Profil tidak ditemukan'));

    user.activeProfileId = profileId;
    user.updatedAt = new Date().toISOString();
    await idbPut('users', user);

    const sanitized = this.sanitizeUser(user);
    if (this.currentUser?.id === targetUid) {
      this.currentUser = sanitized;
      this.notifyAuthChange();
    }
    return sanitized;
  }

  async requestAccountDeletion(): Promise<{ gracePeriodDays: number; deletionDate: string }> {
    if (!this.currentUser) throw new Error(lt('Must be signed in', 'Harus login'));
    const targetUid = this.currentUser.id;
    const user = await idbGet<any>('users', targetUid);
    const gracePeriodDays = 14;
    const delDate = new Date(Date.now() + gracePeriodDays * 24 * 60 * 60 * 1000).toISOString();

    user.deletionRequestedAt = new Date().toISOString();
    user.security.deletionRequestedAt = user.deletionRequestedAt;
    await idbPut('users', user);

    if (this.currentUser?.id === targetUid) {
      this.currentUser = this.sanitizeUser(user);
      this.notifyAuthChange();
    }

    return { gracePeriodDays, deletionDate: delDate };
  }

  async cancelAccountDeletion(): Promise<void> {
    if (!this.currentUser) throw new Error(lt('Must be signed in', 'Harus login'));
    const targetUid = this.currentUser.id;
    const user = await idbGet<any>('users', targetUid);
    delete user.deletionRequestedAt;
    if (user.security) {
      delete user.security.deletionRequestedAt;
    }
    await idbPut('users', user);

    if (this.currentUser?.id === targetUid) {
      this.currentUser = this.sanitizeUser(user);
      this.notifyAuthChange();
    }
  }

  async listActiveSessions(): Promise<UserSession[]> {
    if (!this.currentUser) return [];
    const all = await idbGetAll<UserSession>('sessions');
    return all
      .filter((s) => s.uid === this.currentUser!.id && s.status !== 'revoked')
      .sort((a, b) => new Date(b.lastActiveAt).getTime() - new Date(a.lastActiveAt).getTime());
  }

  async revokeSession(sessionId: string): Promise<void> {
    const existing = await idbGet<UserSession>('sessions', sessionId).catch(() => null);
    if (existing) {
      await idbPut('sessions', {
        ...existing,
        status: 'revoked',
        revokedAt: new Date().toISOString(),
        revokedBySessionId: this.currentSession?.id,
      });
    } else {
      await idbDelete('sessions', sessionId).catch(() => {});
    }
    if (this.currentSession?.id === sessionId) {
      await this.logout();
    }
  }

  async revokeOtherSessions(): Promise<number> {
    if (!this.currentUser) return 0;
    const all = await idbGetAll<UserSession>('sessions');
    const currentId = this.currentSession?.id;
    let count = 0;
    const nowIso = new Date().toISOString();
    for (const s of all) {
      if (s.uid === this.currentUser.id && s.id !== currentId && s.status !== 'revoked') {
        await idbPut('sessions', {
          ...s,
          status: 'revoked',
          revokedAt: nowIso,
          revokedBySessionId: currentId,
        });
        count += 1;
      }
    }
    return count;
  }

  async assertActiveSession(): Promise<boolean> {
    if (!this.currentUser) return true;
    const sid = this.currentSession?.id || localStorage.getItem(SESSION_ID_STORAGE_KEY);
    if (!sid) return true;
    const doc = await idbGet<UserSession>('sessions', sid).catch(() => null);
    if (!doc || doc.status === 'revoked') {
      await this.logout();
      return false;
    }
    const nowIso = new Date().toISOString();
    if (!doc.lastActiveAt || Date.now() - new Date(doc.lastActiveAt).getTime() > 60_000) {
      await idbPut('sessions', { ...doc, lastActiveAt: nowIso }).catch(() => {});
      if (this.currentSession && this.currentSession.id === doc.id) {
        this.currentSession = { ...this.currentSession, lastActiveAt: nowIso };
      }
    }
    return true;
  }

  async verifyCurrentPassword(password: string): Promise<boolean> {
    if (!this.currentUser) return false;
    const rawUser = await idbGet<any>('users', this.currentUser.id).catch(() => null);
    if (!rawUser?.security?.passwordHash || !rawUser?.security?.passwordSalt) return false;
    return verifyPassword(password, rawUser.security.passwordSalt, rawUser.security.passwordHash);
  }

  async hasPasswordCredential(): Promise<boolean> {
    if (!this.currentUser) return false;
    const rawUser = await idbGet<any>('users', this.currentUser.id).catch(() => null);
    return Boolean(rawUser?.security?.passwordHash && rawUser?.security?.passwordSalt);
  }

  getDevMailbox(): SimulatedEmail[] {
    return [];
  }

  markDevEmailRead(id: string): void {
    idbGet<SimulatedEmail>('dev_mailbox', id).then((m) => {
      if (m) {
        m.read = true;
        idbPut('dev_mailbox', m);
      }
    });
  }

  clearDevMailbox(): void {}
}
