/**
 * KuroTube Service Layer Abstraction (Rule 10)
 */

export type AppLanguage =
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

export type UserRole = 'viewer' | 'creator' | 'moderator' | 'admin';

export interface UserSession {
  id: string;
  token: string;
  uid: string;
  userAgent: string;
  ipAddress: string;
  deviceName?: string;
  browser?: string;
  os?: string;
  country?: string;
  status?: 'active' | 'revoked';
  revokedAt?: string;
  revokedBySessionId?: string;
  createdAt: string;
  lastActiveAt: string;
}

export interface UserSubProfile {
  id: string;
  name: string;
  avatarUrl: string;
  type: 'main' | 'kids';
  contentRatingLimit?: 'all' | 'pg13' | 'kids';
}

export interface AuthUser {
  id: string; // uid
  username: string;
  displayName: string;
  email: string;
  emailVerified: boolean;
  isVerified?: boolean;
  avatarUrl: string;
  bannerUrl?: string;
  bio?: string;
  links?: { title: string; url: string }[];
  role: UserRole;
  interests: string[];
  preferences: {
    language: AppLanguage;
    theme: 'dark' | 'light';
    autoPlay: boolean;
    kidsMode: boolean;
    privacy: {
      subscriptionsPrivate: boolean;
      likedVideosPrivate: boolean;
      savedPlaylistsPrivate: boolean;
      allowFanPosts?: boolean;
      whoCanMessage?: 'everyone' | 'followers' | 'nobody';
      readReceiptsEnabled?: boolean;
      optOutLeaderboard?: boolean;
    };
  };
  profiles: UserSubProfile[];
  activeProfileId: string;
  termsAcceptedVersion: string;
  termsAcceptedAt: string;
  dob?: string;
  deletionRequestedAt?: string;
  isBanned?: boolean;
  bannedReason?: string;
  bannedAt?: string;
  warningsCount?: number;
  createdAt: string;
  updatedAt: string;
}

export interface RegisterPayload {
  username: string;
  displayName: string;
  email: string;
  password: string;
  dob?: string;
  termsAcceptedVersion: string;
  interests?: string[];
  avatarUrl?: string;
}

export interface LoginPayload {
  emailOrUsername: string;
  password: string;
  rememberMe?: boolean;
}

export interface ChangePasswordPayload {
  currentPassword: string;
  newPassword: string;
}

export interface ResetPasswordPayload {
  token: string;
  newPassword: string;
}

export interface UpdateProfilePayload {
  displayName?: string;
  username?: string;
  bio?: string;
  dob?: string;
  avatarUrl?: string;
  bannerUrl?: string;
  links?: { title: string; url: string }[];
  interests?: string[];
  preferences?: Omit<Partial<AuthUser['preferences']>, 'privacy'> & {
    privacy?: Partial<AuthUser['preferences']['privacy']>;
  };
  activeProfileId?: string;
}

export interface SimulatedEmail {
  id: string;
  to: string;
  subject: string;
  type: 'verification' | 'reset_password' | 'account_alert';
  token: string;
  link: string;
  sentAt: string;
  read: boolean;
}

export type QueryOperator =
  | '=='
  | '!='
  | '<'
  | '<='
  | '>'
  | '>='
  | 'in'
  | 'array-contains';

export interface QueryFilter {
  field: string;
  op: QueryOperator;
  value: any;
}

export interface QuerySort {
  field: string;
  direction: 'asc' | 'desc';
}

export interface QueryOptions {
  filters?: QueryFilter[];
  sorts?: QuerySort[];
  limit?: number;
  startAfter?: any;
}

export interface QueryResult<T> {
  docs: T[];
  hasMore: boolean;
  lastVisible?: any;
  totalCount?: number;
}

export interface Unsubscribe {
  (): void;
}

export interface MfaLoginChallenge {
  status: 'mfa_required';
  uid: string;
  displayName: string;
  email: string;
  totpEnabled: boolean;
  webauthnCount: number;
  recoveryCodesRemaining: number;
  source: 'password' | 'google';
}

export type LoginStepResult =
  | { status: 'authenticated'; user: AuthUser; session: UserSession }
  | MfaLoginChallenge;

export interface AuthService {
  getCurrentUser(): AuthUser | null;
  getCurrentSession(): UserSession | null;
  getAllLocalUsers(): AuthUser[];
  onAuthStateChanged(callback: (user: AuthUser | null) => void): Unsubscribe;
  
  login(payload: LoginPayload): Promise<{ user: AuthUser; session: UserSession }>;
  beginPasswordLogin?(payload: LoginPayload): Promise<LoginStepResult>;
  beginGoogleLogin?(payload?: { email?: string; displayName?: string; avatarUrl?: string }): Promise<LoginStepResult>;
  completeMfaLogin?(uid: string, source?: 'password' | 'google'): Promise<{ user: AuthUser; session: UserSession }>;
  loginWithGoogle(payload?: { email?: string; displayName?: string; avatarUrl?: string }): Promise<{ user: AuthUser; session: UserSession }>;
  register(payload: RegisterPayload): Promise<{ user: AuthUser; session: UserSession }>;
  logout(): Promise<void>;
  switchUser(uid: string): Promise<AuthUser>;
  
  verifyEmail(token: string): Promise<boolean>;
  requestPasswordReset(email: string): Promise<{ success: boolean; message: string }>;
  resetPassword(payload: ResetPasswordPayload): Promise<boolean>;
  changePassword(payload: ChangePasswordPayload): Promise<boolean>;
  
  updateProfile(payload: UpdateProfilePayload): Promise<AuthUser>;
  createSubProfile(profile: Omit<UserSubProfile, 'id'>): Promise<UserSubProfile>;
  switchSubProfile(profileId: string): Promise<AuthUser>;
  
  requestAccountDeletion(): Promise<{ gracePeriodDays: number; deletionDate: string }>;
  cancelAccountDeletion(): Promise<void>;
  
  listActiveSessions(): Promise<UserSession[]>;
  revokeSession(sessionId: string): Promise<void>;
  revokeOtherSessions?(): Promise<number>;
  assertActiveSession?(): Promise<boolean>;
  verifyCurrentPassword?(password: string): Promise<boolean>;
  hasPasswordCredential?(): Promise<boolean>;
  getDevMailbox(): SimulatedEmail[];
  markDevEmailRead(id: string): void;
  clearDevMailbox(): void;
}

export interface DataService {
  getDocument<T = any>(collection: string, docId: string): Promise<T | null>;
  setDocument<T = any>(collection: string, docId: string, data: Partial<T>, merge?: boolean): Promise<void>;
  createDocument<T = any>(collection: string, data: Omit<T, 'id'>, customId?: string): Promise<string>;
  deleteDocument(collection: string, docId: string): Promise<void>;
  
  queryDocuments<T = any>(collection: string, options?: QueryOptions): Promise<QueryResult<T>>;
  
  subscribeDocument<T = any>(collection: string, docId: string, callback: (doc: T | null) => void): Unsubscribe;
  subscribeQuery<T = any>(collection: string, options: QueryOptions, callback: (result: QueryResult<T>) => void): Unsubscribe;
  
  exportAllData(): Promise<Record<string, any[]>>;
  resetAllData(): Promise<void>;
  seedDemoData(): Promise<void>;
}

export interface StorageUploadProgress {
  bytesTransferred: number;
  totalBytes: number;
  progressPercent: number;
  speedBps?: number;
  etaSeconds?: number;
  chunkIndex?: number;
  totalChunks?: number;
}

export interface ResumableUploadOptions {
  uploadId: string;
  chunkSizeBytes?: number;
  signal?: AbortSignal;
  onProgress?: (progress: StorageUploadProgress) => void;
}

export interface StorageService {
  uploadBlob(
    path: string,
    blob: Blob,
    onProgress?: (progress: StorageUploadProgress) => void
  ): Promise<{ downloadUrl: string; size: number; mimeType: string }>;

  uploadBlobResumable?(
    path: string,
    blob: Blob,
    options: ResumableUploadOptions
  ): Promise<{ downloadUrl: string; size: number; mimeType: string }>;

  clearResumableChunks?(uploadId: string): Promise<void>;
  getStorageQuotaEstimate?(): Promise<{ usageBytes: number; quotaBytes: number }>;

  getBlob(path: string): Promise<Blob | null>;
  deleteBlob(path: string): Promise<void>;
  resolveDownloadUrl?(src?: string | null): Promise<string>;
  listBlobsByPrefix?(prefix: string): Promise<{ path: string; size: number; mimeType: string }[]>;
  deleteBlobsByPrefix?(prefix: string): Promise<number>;
  
  compressImage(
    file: File | Blob,
    maxWidth: number,
    maxHeight: number,
    quality?: number
  ): Promise<Blob>;
}

export interface FunctionsService {
  call<TReq = any, TRes = any>(functionName: string, data?: TReq): Promise<TRes>;
}

export interface PushNotificationPayload {
  title: string;
  body: string;
  icon?: string;
  tag?: string;
  data?: Record<string, any>;
}

export interface PushService {
  requestPermission(): Promise<'granted' | 'denied' | 'default'>;
  sendNotification(payload: PushNotificationPayload): Promise<void>;
  subscribe(callback: (payload: PushNotificationPayload) => void): Unsubscribe;
}
