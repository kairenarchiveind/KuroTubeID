import { authService, dataService } from './coreInstances';
import { AuthUser, UserSession } from './types';
import { idbGet, idbGetAll, idbPut } from './local/indexedDb';
import { generateId } from './local/crypto';
import { onRateLimitViolation } from '../utils/rateLimiter';
import { buildOtpAuthUri } from '../utils/qrSvg';
import {
  decryptTotpSecret,
  encryptTotpSecret,
  generateBase32Secret,
  generateRandomHex,
  generateRecoveryCodesPlaintext,
  getApproximateLocationLabel,
  hashAppLockPin,
  hashRecoveryCode,
  parseUserAgentInfo,
  verifyTotpCode,
} from '../utils/securityCrypto';
import {
  MfaCredentialDoc,
  RecoveryCodeEntry,
  SecurityAuditActionType,
  SecurityAuditLogDoc,
  WebAuthnCredentialRecord,
} from '../types';
import { getActiveLanguage, lt, ltf } from '../i18n/langHelper';
import { formatMessage } from '../i18n';
import { enSeed } from '../i18n/locales/en';

export interface EnrichedSessionItem extends UserSession {
  isCurrent: boolean;
  displayDevice: string;
  displayBrowser: string;
  displayOs: string;
  displayLocation: string;
}

export interface SecurityCheckupItem {
  id: string;
  titleId: string;
  titleEn: string;
  descriptionId: string;
  descriptionEn: string;
  passed: boolean;
  weight: number;
  statusLabelId: string;
  statusLabelEn: string;
  targetSection: 'account' | 'mfa' | 'sessions' | 'applock' | 'appcheck';
}

export interface SecurityCheckupSummary {
  score: number;
  level: 'strong' | 'moderate' | 'needs_attention';
  checks: SecurityCheckupItem[];
  staleSessionCount: number;
  recoveryRemaining: number;
}

export interface AppCheckDiagnostic {
  mode: 'local-only' | 'firebase-configured';
  enforcedServerSide: boolean;
  recaptchaKeyConfigured: boolean;
  labelId: string;
  labelEn: string;
  detailId: string;
  detailEn: string;
}

export interface WebAuthnCapability {
  supported: boolean;
  secureContext: boolean;
  reasonId: string;
  reasonEn: string;
}

const KNOWN_DEVICE_CACHE_KEY = 'kurotube_known_devices_v1';
const APP_LOCK_UNLOCKED_KEY = 'kurotube_applock_unlocked_at';
const APP_LOCK_BG_KEY = 'kurotube_applock_bg_shield';

const appLockListeners = new Set<() => void>();
let rateLimitListenerAttached = false;

export function subscribeAppLock(cb: () => void): () => void {
  appLockListeners.add(cb);
  return () => appLockListeners.delete(cb);
}

function notifyAppLockChanged() {
  appLockListeners.forEach((cb) => {
    try {
      cb();
    } catch {}
  });
}

function ensureRateLimitAuditSubscription() {
  if (rateLimitListenerAttached) return;
  rateLimitListenerAttached = true;
  onRateLimitViolation((info) => {
    const user = authService.getCurrentUser();
    if (!user) return;
    void logSecurityEvent({
      uid: user.id,
      actorName: user.displayName,
      action: 'rate_limit_triggered',
      severity: info.reason === 'cooldown_active' ? 'warning' : 'info',
      summary: lt(
        `Rate limit (${info.reason}) on ${info.label}; wait ${info.waitSec}s.`,
        `Batas laju (${info.reason}) pada ${info.label}; tunggu ${info.waitSec}d.`
      ),
      metadata: {
        bucketKey: info.key.slice(0, 48),
        reason: info.reason,
        waitSec: info.waitSec,
      },
    });
  });
}

if (typeof window !== 'undefined') {
  ensureRateLimitAuditSubscription();
}

export async function logSecurityEvent(params: {
  uid: string;
  actorName?: string;
  action: SecurityAuditActionType;
  severity?: 'info' | 'warning' | 'critical';
  summary: string;
  metadata?: Record<string, string | number | boolean>;
}): Promise<SecurityAuditLogDoc | null> {
  if (!params.uid) return null;
  const ua = typeof navigator !== 'undefined' ? navigator.userAgent : 'KuroTube Client';
  const parsed = parseUserAgentInfo(ua);
  const currentSess = authService.getCurrentSession();
  const id = generateId('sec');
  const entry: SecurityAuditLogDoc = {
    id,
    uid: params.uid,
    actorName: params.actorName,
    action: params.action,
    severity: params.severity ?? 'info',
    summary: params.summary,
    sessionId: currentSess?.id,
    deviceName: parsed.deviceName,
    browser: parsed.browser,
    metadata: params.metadata,
    createdAt: new Date().toISOString(),
  };

  try {
    // Use dataService when acting on current user, fallback direct idbGet/set when pre-login
    if (authService.getCurrentUser()?.id === params.uid) {
      await dataService.setDocument('security_audit_logs', id, entry);
    } else {
      await idbPut('security_audit_logs', entry);
    }
    return entry;
  } catch {
    return null;
  }
}

export async function getUserSecurityAuditLogs(uid?: string, limit = 50): Promise<SecurityAuditLogDoc[]> {
  const targetUid = uid || authService.getCurrentUser()?.id;
  if (!targetUid) return [];
  const all = await idbGetAll<SecurityAuditLogDoc>('security_audit_logs').catch(() => []);
  return all
    .filter((log) => log.uid === targetUid)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, limit);
}

export async function getSecurityAuditLogsForAdmin(limit = 200): Promise<SecurityAuditLogDoc[]> {
  const user = authService.getCurrentUser();
  if (!user || user.role !== 'admin') return [];
  const all = await idbGetAll<SecurityAuditLogDoc>('security_audit_logs').catch(() => []);
  return all
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, limit);
}

export async function listEnrichedSessions(): Promise<EnrichedSessionItem[]> {
  const sessions = await authService.listActiveSessions();
  const currentId = authService.getCurrentSession()?.id;
  return sessions.map((s) => {
    const parsed = parseUserAgentInfo(s.userAgent);
    return {
      ...s,
      isCurrent: s.id === currentId,
      displayDevice: s.deviceName || parsed.deviceName,
      displayBrowser: s.browser || parsed.browser,
      displayOs: s.os || parsed.os,
      displayLocation: s.country || getApproximateLocationLabel(),
    };
  });
}

export async function revokeSessionAndLog(sessionId: string): Promise<void> {
  const user = authService.getCurrentUser();
  if (!user) return;
  await authService.revokeSession(sessionId);
  await logSecurityEvent({
    uid: user.id,
    actorName: user.displayName,
    action: 'session_revoked',
    severity: 'warning',
    summary: lt(`Session ${sessionId.slice(-6)} revoked by user.`, `Sesi ${sessionId.slice(-6)} dicabut oleh pengguna.`),
    metadata: { revokedSessionId: sessionId },
  });
}

export async function revokeAllOtherSessions(): Promise<number> {
  const user = authService.getCurrentUser();
  if (!user) return 0;
  const count = (await authService.revokeOtherSessions?.()) ?? 0;
  await logSecurityEvent({
    uid: user.id,
    actorName: user.displayName,
    action: 'sessions_revoked_all_other',
    severity: count > 0 ? 'warning' : 'info',
    summary: lt(`Revoked ${count} other device sessions.`, `Mencabut ${count} sesi perangkat lain.`),
    metadata: { revokedCount: count },
  });
  return count;
}

export async function verifyCurrentSessionActive(): Promise<boolean> {
  if (!authService.getCurrentUser()) return true;
  if (typeof authService.assertActiveSession === 'function') {
    return authService.assertActiveSession();
  }
  return true;
}

/**
 * Checks whether the current device signature is unfamiliar for this account.
 * Creates a persistent notification without leaking session tokens or secrets, deduped over 24h.
 */
export async function detectAndAlertNewDeviceLogin(
  user: AuthUser,
  session: UserSession
): Promise<boolean> {
  if (typeof localStorage === 'undefined') return false;
  const parsed = parseUserAgentInfo(session.userAgent);
  const sig = `${user.id}|${parsed.browser}|${parsed.os}|${parsed.deviceName}`;
  const nowMs = Date.now();
  let map: Record<string, number> = {};
  try {
    map = JSON.parse(localStorage.getItem(KNOWN_DEVICE_CACHE_KEY) || '{}') || {};
  } catch {
    map = {};
  }

  const prevSeen = map[sig];
  map[sig] = nowMs;
  try {
    localStorage.setItem(KNOWN_DEVICE_CACHE_KEY, JSON.stringify(map));
  } catch {}

  const userHasOtherSeen = Object.keys(map).some(
    (k) => k.startsWith(`${user.id}|`) && k !== sig
  );

  // Trigger alert when this is a brand-new signature when other devices exist, OR >24h since alert on unrecorded device
  const existingNotifs = await idbGetAll<any>('notifications').catch(() => []);
  const alreadyAlerted = existingNotifs.some(
    (n) =>
      n.recipientUid === user.id &&
      n.type === 'system' &&
      n.metadataKey === sig &&
      nowMs - new Date(n.createdAt || 0).getTime() < 24 * 60 * 60 * 1000
  );

  if (!alreadyAlerted && (userHasOtherSeen || !prevSeen)) {
    const location = session.country || getApproximateLocationLabel();
    const notifId = generateId('notif');
    await dataService
      .setDocument('notifications', notifId, {
        id: notifId,
        recipientUid: user.id,
        author: lt('KuroTube Security', 'Keamanan KuroTube'),
        title: lt('New Device Login Detected', 'Login Perangkat Baru Terdeteksi'),
        message: lt(
          `New sign-in from ${parsed.deviceName} (${parsed.browser}, ${parsed.os}) near ${location}.`,
          `Masuk baru dari ${parsed.deviceName} (${parsed.browser}, ${parsed.os}) sekitar ${location}.`
        ),
        timeAgo: lt('Just now', 'Baru saja'),
        read: false,
        avatar: './thumbnails/avatar_crest.jpg',
        type: 'system',
        section: 'important',
        targetUrl: '/settings',
        metadataKey: sig,
        createdAt: new Date().toISOString(),
      })
      .catch(() => {});

    await logSecurityEvent({
      uid: user.id,
      actorName: user.displayName,
      action: 'new_device_login',
      severity: 'info',
      summary: lt(
        `Signed in on ${parsed.deviceName} (${parsed.browser}, ${parsed.os}).`,
        `Login pada ${parsed.deviceName} (${parsed.browser}, ${parsed.os}).`
      ),
      metadata: { location },
    });
    return true;
  }

  await logSecurityEvent({
    uid: user.id,
    actorName: user.displayName,
    action: 'login_success',
    severity: 'info',
    summary: lt(
      `Verified sign-in on ${parsed.deviceName} (${parsed.browser}).`,
      `Masuk terverifikasi pada ${parsed.deviceName} (${parsed.browser}).`
    ),
  });
  return false;
}

function emptyMfaDoc(uid: string): MfaCredentialDoc {
  return {
    id: uid,
    uid,
    totpEnabled: false,
    webauthnCredentials: [],
    recoveryCodes: [],
    appLockEnabled: false,
    appLockAutoMinutes: 5,
    appLockHideOnBackground: true,
    updatedAt: new Date().toISOString(),
  };
}

export async function getMfaCredentialDoc(uid?: string): Promise<MfaCredentialDoc | null> {
  const targetUid = uid || authService.getCurrentUser()?.id;
  if (!targetUid) return null;
  const doc = await idbGet<MfaCredentialDoc>('mfa_credentials', targetUid).catch(() => null);
  return doc || emptyMfaDoc(targetUid);
}

async function saveMfaCredentialDoc(doc: MfaCredentialDoc): Promise<void> {
  // Explicitly strip any accidental sensitive key before saving
  const clean: any = { ...doc, updatedAt: new Date().toISOString() };
  delete clean.plaintextSecret;
  delete clean.plaintextRecoveryCodes;
  delete clean.rawSecret;
  delete clean.plaintextPin;
  if (authService.getCurrentUser()?.id === doc.uid) {
    await dataService.setDocument('mfa_credentials', doc.uid, clean);
  } else {
    await idbPut('mfa_credentials', clean);
  }
}

export async function hasUserMfaEnabled(uid: string): Promise<boolean> {
  const doc = await idbGet<MfaCredentialDoc>('mfa_credentials', uid).catch(() => null);
  if (!doc) return false;
  return Boolean((doc.totpEnabled && doc.totpVerifierKey) || doc.webauthnCredentials.length > 0);
}

export async function beginTotpSetup(): Promise<{
  secretBase32: string;
  otpAuthUri: string;
  issuer: string;
  accountName: string;
}> {
  const user = authService.getCurrentUser();
  if (!user) throw new Error(lt('Sign in to configure 2FA authenticator.', 'Masuk akun untuk mengatur autentikator 2FA.'));
  const secretBase32 = generateBase32Secret(20);
  const issuer = 'KuroTube';
  const accountName = user.email || `@${user.username}`;
  const otpAuthUri = buildOtpAuthUri({ issuer, accountName, secretBase32 });
  return { secretBase32, otpAuthUri, issuer, accountName };
}

export async function confirmTotpSetup(params: {
  secretBase32: string;
  code: string;
  label?: string;
}): Promise<{ recoveryCodes: string[] }> {
  const user = authService.getCurrentUser();
  if (!user) throw new Error(lt('User session not found.', 'Sesi pengguna tidak ditemukan.'));

  const verification = verifyTotpCode({
    secretBase32: params.secretBase32,
    code: params.code,
  });
  if (!verification.valid) {
    throw new Error(lt('6-digit code does not match. Ensure device clock is accurate and try again.', 'Kode 6-digit tidak cocok. Pastikan waktu perangkat akurat lalu coba lagi.'));
  }

  const encrypted = await encryptTotpSecret(params.secretBase32, user.id);
  const current = (await getMfaCredentialDoc(user.id)) || emptyMfaDoc(user.id);

  // Auto-generate 10 recovery codes if none remain
  let plaintextCodes: string[] = [];
  let recoveryEntries = current.recoveryCodes || [];
  if (recoveryEntries.filter((c) => !c.usedAt).length === 0) {
    plaintextCodes = generateRecoveryCodesPlaintext(10);
    recoveryEntries = await Promise.all(
      plaintextCodes.map(async (c) => ({
        id: generateId('rc'),
        hashHex: await hashRecoveryCode(c, user.id),
      }))
    );
  }

  await saveMfaCredentialDoc({
    ...current,
    totpEnabled: true,
    totpLabel: params.label || 'Authenticator App',
    totpVerifierKey: encrypted.verifierKey,
    totpIvHex: encrypted.ivHex,
    totpSaltHex: encrypted.saltHex,
    totpLastUsedStep: verification.matchedStep,
    totpFailedAttempts: 0,
    totpLockoutUntil: undefined,
    recoveryCodes: recoveryEntries,
    recoveryGeneratedAt: plaintextCodes.length > 0 ? new Date().toISOString() : current.recoveryGeneratedAt,
  });

  await logSecurityEvent({
    uid: user.id,
    actorName: user.displayName,
    action: 'mfa_totp_enabled',
    severity: 'info',
    summary: lt('TOTP 2FA authenticator enabled on account.', 'Autentikator TOTP 2FA diaktifkan pada akun.'),
  });

  return { recoveryCodes: plaintextCodes };
}

export async function disableTotp(codeOrPassword: { totpCode?: string; password?: string }): Promise<void> {
  const user = authService.getCurrentUser();
  if (!user) throw new Error(lt('Sign in first.', 'Masuk akun terlebih dahulu.'));
  const current = await getMfaCredentialDoc(user.id);
  if (!current?.totpEnabled) return;

  let verified = false;
  if (codeOrPassword.totpCode) {
    verified = await verifyTotpChallenge(user.id, codeOrPassword.totpCode);
  }
  if (!verified && codeOrPassword.password && authService.verifyCurrentPassword) {
    verified = await authService.verifyCurrentPassword(codeOrPassword.password);
  }
  if (!verified) {
    throw new Error(lt('TOTP code or password verification is required to disable 2FA.', 'Verifikasi kode TOTP atau kata sandi diperlukan untuk menonaktifkan 2FA.'));
  }

  await saveMfaCredentialDoc({
    ...current,
    totpEnabled: false,
    totpVerifierKey: undefined,
    totpIvHex: undefined,
    totpSaltHex: undefined,
    totpLastUsedStep: undefined,
    totpFailedAttempts: 0,
    totpLockoutUntil: undefined,
  });

  await logSecurityEvent({
    uid: user.id,
    actorName: user.displayName,
    action: 'mfa_totp_disabled',
    severity: 'warning',
    summary: lt('TOTP 2FA authenticator disabled.', 'Autentikator TOTP 2FA dinonaktifkan.'),
  });
}

export async function verifyTotpChallenge(uid: string, code: string): Promise<boolean> {
  const doc = await idbGet<MfaCredentialDoc>('mfa_credentials', uid).catch(() => null);
  if (!doc || !doc.totpEnabled || !doc.totpVerifierKey || !doc.totpIvHex || !doc.totpSaltHex) {
    throw new Error(lt('TOTP authenticator is not active on this account.', 'Autentikator TOTP tidak aktif pada akun ini.'));
  }

  if (doc.totpLockoutUntil && new Date(doc.totpLockoutUntil).getTime() > Date.now()) {
    const mins = Math.ceil((new Date(doc.totpLockoutUntil).getTime() - Date.now()) / 60000);
    throw new Error(
      ltf("totpVerificationTemporarilyLockedMinUse", "Verifikasi TOTP terkunci sementara ({mins} menit). Gunakan Passkey atau Kode Pemulihan.", { mins })
    );
  }

  const secretBase32 = await decryptTotpSecret({
    verifierKey: doc.totpVerifierKey,
    ivHex: doc.totpIvHex,
    saltHex: doc.totpSaltHex,
    uid,
  });

  const result = verifyTotpCode({
    secretBase32,
    code,
    lastUsedStep: doc.totpLastUsedStep,
  });

  if (result.replayed) {
    throw new Error(lt('This TOTP code has already been used. Wait for the next 30-second code.', 'Kode TOTP ini sudah dipakai. Tunggu kode 30 detik berikutnya.'));
  }

  if (!result.valid) {
    const fails = (doc.totpFailedAttempts || 0) + 1;
    const lockUntil = fails >= 5 ? new Date(Date.now() + 10 * 60_000).toISOString() : undefined;
    await saveMfaCredentialDoc({
      ...doc,
      totpFailedAttempts: fails,
      totpLockoutUntil: lockUntil,
    });
    await logSecurityEvent({
      uid,
      action: 'mfa_totp_failed',
      severity: lockUntil ? 'critical' : 'warning',
      summary: lt(`Incorrect TOTP code (attempt #${fails}).`, `Kode TOTP salah (percobaan ke-${fails}).`),
    });
    return false;
  }

  await saveMfaCredentialDoc({
    ...doc,
    totpLastUsedStep: result.matchedStep,
    totpFailedAttempts: 0,
    totpLockoutUntil: undefined,
  });

  await logSecurityEvent({
    uid,
    action: 'mfa_totp_verified',
    severity: 'info',
    summary: lt('TOTP challenge verified successfully.', 'Tantangan TOTP berhasil diverifikasi.'),
  });
  return true;
}

export async function regenerateRecoveryCodes(): Promise<string[]> {
  const user = authService.getCurrentUser();
  if (!user) throw new Error(lt('Sign in first.', 'Masuk akun terlebih dahulu.'));
  const current = (await getMfaCredentialDoc(user.id)) || emptyMfaDoc(user.id);
  const plaintext = generateRecoveryCodesPlaintext(10);
  const entries: RecoveryCodeEntry[] = await Promise.all(
    plaintext.map(async (code) => ({
      id: generateId('rc'),
      hashHex: await hashRecoveryCode(code, user.id),
    }))
  );
  await saveMfaCredentialDoc({
    ...current,
    recoveryCodes: entries,
    recoveryGeneratedAt: new Date().toISOString(),
  });
  await logSecurityEvent({
    uid: user.id,
    actorName: user.displayName,
    action: 'recovery_codes_generated',
    severity: 'info',
    summary: lt('10 new single-use recovery codes were generated.', '10 kode pemulihan satu-kali pakai baru telah dibuat.'),
  });
  return plaintext;
}

export async function consumeRecoveryCode(uid: string, code: string): Promise<boolean> {
  const doc = await idbGet<MfaCredentialDoc>('mfa_credentials', uid).catch(() => null);
  if (!doc || !Array.isArray(doc.recoveryCodes)) return false;
  const candidateHash = await hashRecoveryCode(code, uid);
  const matchIdx = doc.recoveryCodes.findIndex(
    (entry) => !entry.usedAt && entry.hashHex === candidateHash
  );
  if (matchIdx === -1) {
    await logSecurityEvent({
      uid,
      action: 'login_mfa_failed',
      severity: 'warning',
      summary: lt('Invalid or already-used recovery code.', 'Kode pemulihan tidak valid atau sudah terpakai.'),
    });
    return false;
  }

  const nextCodes = doc.recoveryCodes.map((entry, idx) =>
    idx === matchIdx ? { ...entry, usedAt: new Date().toISOString() } : entry
  );
  await saveMfaCredentialDoc({
    ...doc,
    recoveryCodes: nextCodes,
  });

  const remaining = nextCodes.filter((c) => !c.usedAt).length;
  await logSecurityEvent({
    uid,
    action: 'recovery_code_used',
    severity: 'warning',
    summary: lt(`A recovery code was used (${remaining} remaining).`, `Satu kode pemulihan digunakan (${remaining} tersisa).`),
    metadata: { remaining },
  });
  return true;
}

export function getWebAuthnCapability(): WebAuthnCapability {
  const secureContext = typeof window !== 'undefined' ? Boolean(window.isSecureContext) : false;
  const supported =
    typeof window !== 'undefined' &&
    typeof navigator !== 'undefined' &&
    Boolean(window.PublicKeyCredential) &&
    Boolean(navigator.credentials?.create) &&
    Boolean(navigator.credentials?.get);

  if (!secureContext) {
    return {
      supported: false,
      secureContext: false,
      reasonId: 'Passkey WebAuthn memerlukan konteks HTTPS / localhost aman.',
      reasonEn: enSeed.services.security.webAuthn.insecureContext,
    };
  }
  if (!supported) {
    return {
      supported: false,
      secureContext: true,
      reasonId: 'WebAuthn tidak tersedia pada WebView/peramban ini.',
      reasonEn: enSeed.services.security.webAuthn.unsupported,
    };
  }
  return {
    supported: true,
    secureContext: true,
    reasonId: 'WebAuthn Passkey siap digunakan pada perangkat ini.',
    reasonEn: enSeed.services.security.webAuthn.supported,
  };
}

function toBase64Url(buf: ArrayBuffer): string {
  const bytes = new Uint8Array(buf);
  let bin = '';
  for (let i = 0; i < bytes.length; i += 1) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function fromBase64Url(str: string): Uint8Array {
  const pad = '='.repeat((4 - (str.length % 4)) % 4);
  const b64 = (str + pad).replace(/-/g, '+').replace(/_/g, '/');
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i += 1) out[i] = bin.charCodeAt(i);
  return out;
}

export async function registerPasskey(label?: string): Promise<WebAuthnCredentialRecord> {
  const user = authService.getCurrentUser();
  if (!user) throw new Error(lt('Sign in to register a Passkey.', 'Masuk akun untuk mendaftarkan Passkey.'));

  const cap = getWebAuthnCapability();
  if (!cap.supported) {
    throw new Error(getActiveLanguage() === 'en' ? cap.reasonEn : cap.reasonId);
  }

  const challenge = new Uint8Array(32);
  crypto.getRandomValues(challenge);
  const userIdBytes = new TextEncoder().encode(user.id).slice(0, 64);

  const cred = (await navigator.credentials.create({
    publicKey: {
      challenge,
      rp: {
        name: 'KuroTube',
        id: window.location.hostname || 'localhost',
      },
      user: {
        id: userIdBytes,
        name: user.email || `@${user.username}`,
        displayName: user.displayName,
      },
      pubKeyCredParams: [
        { type: 'public-key', alg: -7 },
        { type: 'public-key', alg: -257 },
      ],
      authenticatorSelection: {
        userVerification: 'preferred',
      },
      timeout: 60_000,
    },
  })) as PublicKeyCredential | null;

  if (!cred) {
    throw new Error(lt('Passkey registration was cancelled or failed.', 'Pendaftaran Passkey dibatalkan atau gagal.'));
  }

  const credentialId = toBase64Url(cred.rawId);
  const parsed = parseUserAgentInfo();
  const record: WebAuthnCredentialRecord = {
    credentialId,
    label: label?.trim() || `${parsed.deviceName} Passkey`,
    transports: (cred.response as AuthenticatorAttestationResponse)?.getTransports?.() || ['internal'],
    createdAt: new Date().toISOString(),
  };

  const current = (await getMfaCredentialDoc(user.id)) || emptyMfaDoc(user.id);
  const nextCreds = [
    ...current.webauthnCredentials.filter((c) => c.credentialId !== credentialId),
    record,
  ];
  await saveMfaCredentialDoc({
    ...current,
    webauthnCredentials: nextCreds,
  });

  await logSecurityEvent({
    uid: user.id,
    actorName: user.displayName,
    action: 'mfa_passkey_added',
    severity: 'info',
    summary: lt(`Passkey "${record.label}" added.`, `Passkey "${record.label}" ditambahkan.`),
  });

  return record;
}

export async function verifyPasskey(uid: string): Promise<boolean> {
  const cap = getWebAuthnCapability();
  if (!cap.supported) {
    throw new Error(getActiveLanguage() === 'en' ? cap.reasonEn : cap.reasonId);
  }
  const doc = await idbGet<MfaCredentialDoc>('mfa_credentials', uid).catch(() => null);
  if (!doc || !doc.webauthnCredentials.length) {
    throw new Error(lt('No Passkeys registered on this account yet.', 'Belum ada Passkey terdaftar pada akun ini.'));
  }

  const challenge = new Uint8Array(32);
  crypto.getRandomValues(challenge);

  const assertion = (await navigator.credentials.get({
    publicKey: {
      challenge,
      rpId: window.location.hostname || 'localhost',
      allowCredentials: doc.webauthnCredentials.map((c) => ({
        type: 'public-key',
        id: fromBase64Url(c.credentialId) as unknown as BufferSource,
      })),
      userVerification: 'preferred',
      timeout: 60_000,
    },
  })) as PublicKeyCredential | null;

  if (!assertion) return false;
  const matchedId = toBase64Url(assertion.rawId);
  const nowIso = new Date().toISOString();
  await saveMfaCredentialDoc({
    ...doc,
    webauthnCredentials: doc.webauthnCredentials.map((c) =>
      c.credentialId === matchedId ? { ...c, lastUsedAt: nowIso } : c
    ),
  });
  await logSecurityEvent({
    uid,
    action: 'mfa_passkey_verified',
    severity: 'info',
    summary: lt('WebAuthn Passkey verification succeeded.', 'Verifikasi Passkey WebAuthn berhasil.'),
  });
  return true;
}

export async function removePasskey(credentialId: string): Promise<void> {
  const user = authService.getCurrentUser();
  if (!user) return;
  const current = await getMfaCredentialDoc(user.id);
  if (!current) return;
  await saveMfaCredentialDoc({
    ...current,
    webauthnCredentials: current.webauthnCredentials.filter((c) => c.credentialId !== credentialId),
  });
  await logSecurityEvent({
    uid: user.id,
    actorName: user.displayName,
    action: 'mfa_passkey_removed',
    severity: 'warning',
    summary: lt('Passkey removed from account.', 'Passkey dihapus dari akun.'),
  });
}

// App Lock (Salted SHA-256 PIN / WebAuthn + Inactivity & Background Lock)
export async function enableOrUpdateAppLockPin(
  pin: string,
  autoMinutes: 0 | 1 | 5 | 15 = 5,
  hideOnBackground = true
): Promise<void> {
  const user = authService.getCurrentUser();
  if (!user) throw new Error(lt('Sign in to enable App Lock.', 'Masuk akun untuk mengaktifkan Kunci Aplikasi.'));
  if (!/^\d{4,8}$/.test(pin.trim())) {
    throw new Error(lt('App Lock PIN must be 4 to 8 digits.', 'PIN Kunci Aplikasi harus berupa 4 hingga 8 digit angka.'));
  }

  const saltHex = generateRandomHex(16);
  const pinHash = await hashAppLockPin(pin, saltHex);
  const current = (await getMfaCredentialDoc(user.id)) || emptyMfaDoc(user.id);
  await saveMfaCredentialDoc({
    ...current,
    appLockEnabled: true,
    appLockPinHash: pinHash,
    appLockPinSalt: saltHex,
    appLockAutoMinutes: autoMinutes,
    appLockHideOnBackground: hideOnBackground,
  });

  markAppLockUnlocked();
  await logSecurityEvent({
    uid: user.id,
    actorName: user.displayName,
    action: 'app_lock_updated',
    severity: 'info',
    summary: lt(`App Lock enabled (auto-lock ${autoMinutes} min).`, `Kunci Aplikasi diaktifkan (auto-lock ${autoMinutes} menit).`),
  });
  notifyAppLockChanged();
}

export async function updateAppLockPreferences(prefs: {
  autoMinutes?: 0 | 1 | 5 | 15;
  hideOnBackground?: boolean;
}): Promise<void> {
  const user = authService.getCurrentUser();
  if (!user) return;
  const current = (await getMfaCredentialDoc(user.id)) || emptyMfaDoc(user.id);
  await saveMfaCredentialDoc({
    ...current,
    appLockAutoMinutes: prefs.autoMinutes ?? current.appLockAutoMinutes ?? 5,
    appLockHideOnBackground:
      prefs.hideOnBackground !== undefined ? prefs.hideOnBackground : current.appLockHideOnBackground ?? true,
  });
  notifyAppLockChanged();
}

export async function disableAppLock(pinOrPasskeyVerified?: boolean, pin?: string): Promise<void> {
  const user = authService.getCurrentUser();
  if (!user) return;
  const current = await getMfaCredentialDoc(user.id);
  if (!current?.appLockEnabled) return;

  if (!pinOrPasskeyVerified) {
    if (!pin || !(await verifyAppLockPin(pin))) {
      throw new Error(lt('Enter a valid PIN to disable App Lock.', 'Masukkan PIN yang valid untuk menonaktifkan Kunci Aplikasi.'));
    }
  }

  await saveMfaCredentialDoc({
    ...current,
    appLockEnabled: false,
    appLockPinHash: undefined,
    appLockPinSalt: undefined,
  });
  markAppLockUnlocked();
  await logSecurityEvent({
    uid: user.id,
    actorName: user.displayName,
    action: 'app_lock_updated',
    severity: 'warning',
    summary: lt('App Lock disabled.', 'Kunci Aplikasi dinonaktifkan.'),
  });
  notifyAppLockChanged();
}

export async function verifyAppLockPin(pin: string): Promise<boolean> {
  const user = authService.getCurrentUser();
  if (!user) return false;
  const current = await getMfaCredentialDoc(user.id);
  if (!current?.appLockEnabled || !current.appLockPinHash || !current.appLockPinSalt) {
    return false;
  }
  const computed = await hashAppLockPin(pin, current.appLockPinSalt);
  const ok = computed === current.appLockPinHash;
  if (ok) {
    markAppLockUnlocked();
    await logSecurityEvent({
      uid: user.id,
      actorName: user.displayName,
      action: 'app_lock_unlocked',
      severity: 'info',
      summary: lt('App Lock unlocked with PIN.', 'Kunci Aplikasi dibuka dengan PIN.'),
    });
    notifyAppLockChanged();
  } else {
    await logSecurityEvent({
      uid: user.id,
      actorName: user.displayName,
      action: 'app_lock_failed',
      severity: 'warning',
      summary: lt('App Lock PIN attempt failed.', 'Percobaan PIN Kunci Aplikasi gagal.'),
    });
  }
  return ok;
}

export function markAppLockUnlocked(): void {
  try {
    sessionStorage.setItem(APP_LOCK_UNLOCKED_KEY, String(Date.now()));
    sessionStorage.removeItem(APP_LOCK_BG_KEY);
  } catch {}
  notifyAppLockChanged();
}

export function lockAppNow(reason: 'manual' | 'inactivity' | 'background' = 'manual'): void {
  try {
    sessionStorage.removeItem(APP_LOCK_UNLOCKED_KEY);
    if (reason === 'background') {
      sessionStorage.setItem(APP_LOCK_BG_KEY, '1');
    }
  } catch {}
  notifyAppLockChanged();
}

export function shouldShowAppLockOverlay(doc: MfaCredentialDoc | null): boolean {
  if (!doc?.appLockEnabled || !doc.appLockPinHash) return false;
  try {
    if (sessionStorage.getItem(APP_LOCK_BG_KEY) === '1' && doc.appLockHideOnBackground) {
      return true;
    }
    const lastUnlocked = Number(sessionStorage.getItem(APP_LOCK_UNLOCKED_KEY) || 0);
    if (!lastUnlocked) return true;
    if (doc.appLockAutoMinutes > 0) {
      const elapsedMs = Date.now() - lastUnlocked;
      if (elapsedMs >= doc.appLockAutoMinutes * 60_000) return true;
    }
    return false;
  } catch {
    return true;
  }
}

export function getAppCheckStatus(): AppCheckDiagnostic {
  const siteKey =
    (typeof window !== 'undefined' && (window as any).__KUROTUBE_RECAPTCHA_SITE_KEY__) ||
    (import.meta.env as Record<string, string | undefined> | undefined)?.VITE_RECAPTCHA_SITE_KEY ||
    '';
  const recaptchaKeyConfigured = typeof siteKey === 'string' && siteKey.trim().length > 0;
  return {
    mode: recaptchaKeyConfigured ? 'firebase-configured' : 'local-only',
    enforcedServerSide: false,
    recaptchaKeyConfigured,
    labelId: recaptchaKeyConfigured
      ? 'Kunci reCAPTCHA Enterprise Konfigurasi Siap (Mode Klien Lokal)'
      : 'Mode IndexedDB Lokal-Saja; Tidak Ada Penegakan App Check Server',
    labelEn: recaptchaKeyConfigured
      ? enSeed.services.security.appCheck.configuredLabel
      : enSeed.services.security.appCheck.localLabel,
    detailId: recaptchaKeyConfigured
      ? 'Variabel lingkungan VITE_RECAPTCHA_SITE_KEY terdeteksi, namun penyimpanan saat ini berjalan secara lokal di IndexedDB tanpa backend Firebase produksi.'
      : 'KuroTube saat ini berjalan dalam mode lokal IndexedDB / WebView. Firebase App Check tidak menegakkan token jarak jauh secara server-side pada mode lokal ini.',
    detailEn: recaptchaKeyConfigured
      ? enSeed.services.security.appCheck.configuredDetail
      : enSeed.services.security.appCheck.localDetail,
  };
}

export async function evaluateSecurityCheckup(uid?: string): Promise<SecurityCheckupSummary> {
  const user = authService.getCurrentUser();
  const targetUid = uid || user?.id;
  if (!targetUid) {
    return {
      score: 0,
      level: 'needs_attention',
      checks: [],
      staleSessionCount: 0,
      recoveryRemaining: 0,
    };
  }

  const [mfa, sessions, hasPwd] = await Promise.all([
    getMfaCredentialDoc(targetUid),
    listEnrichedSessions(),
    authService.hasPasswordCredential ? authService.hasPasswordCredential() : Promise.resolve(true),
  ]);

  const mfaActive = Boolean(
    mfa?.totpEnabled || (mfa?.webauthnCredentials?.length || 0) > 0
  );
  const recoveryRemaining = (mfa?.recoveryCodes || []).filter((c) => !c.usedAt).length;
  const staleThresholdMs = 30 * 24 * 60 * 60 * 1000;
  const staleSessionCount = sessions.filter(
    (s) => !s.isCurrent && Date.now() - new Date(s.lastActiveAt).getTime() > staleThresholdMs
  ).length;
  const appLockActive = Boolean(mfa?.appLockEnabled && mfa.appLockPinHash);

  const checks: SecurityCheckupItem[] = [
    {
      id: 'password_hygiene',
      titleId: 'Kredensial Kata Sandi',
      titleEn: enSeed.services.security.checkup.passwordTitle,
      descriptionId: hasPwd
        ? 'Kata sandi akun tersimpan menggunakan PBKDF2 SHA-256.'
        : 'Akun memakai login Google tanpa kata sandi lokal.',
      descriptionEn: hasPwd
        ? enSeed.services.security.checkup.passwordDescHasPwd
        : enSeed.services.security.checkup.passwordDescGoogle,
      passed: Boolean(user?.emailVerified || hasPwd),
      weight: 25,
      statusLabelId: user?.emailVerified ? 'Terverifikasi' : 'Perlu Cek',
      statusLabelEn: user?.emailVerified
        ? enSeed.services.security.checkup.passwordVerified
        : enSeed.services.security.checkup.passwordReview,
      targetSection: 'account',
    },
    {
      id: 'two_step_mfa',
      titleId: 'Verifikasi 2 Langkah (TOTP / Passkey)',
      titleEn: enSeed.services.security.checkup.mfaTitle,
      descriptionId: 'Melindungi login dan aksi sensitif dengan kode 6-digit atau Passkey perangkat.',
      descriptionEn: enSeed.services.security.checkup.mfaDesc,
      passed: mfaActive,
      weight: 30,
      statusLabelId: mfaActive ? 'Aktif' : 'Belum Aktif',
      statusLabelEn: mfaActive
        ? enSeed.services.security.checkup.statusEnabled
        : enSeed.services.security.checkup.statusDisabled,
      targetSection: 'mfa',
    },
    {
      id: 'recovery_codes',
      titleId: 'Kode Pemulihan Darurat',
      titleEn: enSeed.services.security.checkup.recoveryTitle,
      descriptionId: 'Simpan kode satu-kali pakai jika perangkat autentikator hilang.',
      descriptionEn: enSeed.services.security.checkup.recoveryDesc,
      passed: recoveryRemaining >= 3,
      weight: 15,
      statusLabelId: `${recoveryRemaining} Tersisa`,
      statusLabelEn: formatMessage(enSeed.services.security.checkup.recoveryRemaining, {
        count: recoveryRemaining,
      }),
      targetSection: 'mfa',
    },
    {
      id: 'session_hygiene',
      titleId: 'Kebersihan Sesi Aktif',
      titleEn: enSeed.services.security.checkup.sessionsTitle,
      descriptionId: 'Cabut perangkat lama atau sesi tidak dikenal yang jarang dipakai.',
      descriptionEn: enSeed.services.security.checkup.sessionsDesc,
      passed: staleSessionCount === 0,
      weight: 15,
      statusLabelId: staleSessionCount === 0 ? 'Bersih' : `${staleSessionCount} Sesi Lama`,
      statusLabelEn:
        staleSessionCount === 0
          ? enSeed.services.security.checkup.sessionsClean
          : formatMessage(enSeed.services.security.checkup.sessionsStale, {
              count: staleSessionCount,
            }),
      targetSection: 'sessions',
    },
    {
      id: 'app_lock',
      titleId: 'Kunci Aplikasi Lokal (PIN)',
      titleEn: enSeed.services.security.checkup.appLockTitle,
      descriptionId: 'Mengkunci layar saat aplikasi berpindah ke latar belakang atau tidak aktif.',
      descriptionEn: enSeed.services.security.checkup.appLockDesc,
      passed: appLockActive,
      weight: 15,
      statusLabelId: appLockActive ? 'Aktif' : 'Nonaktif',
      statusLabelEn: appLockActive
        ? enSeed.services.security.checkup.statusEnabled
        : enSeed.services.security.checkup.statusDisabled,
      targetSection: 'applock',
    },
  ];

  const score = checks.reduce((sum, item) => sum + (item.passed ? item.weight : 0), 0);
  const level = score >= 80 ? 'strong' : score >= 50 ? 'moderate' : 'needs_attention';
  return { score, level, checks, staleSessionCount, recoveryRemaining };
}
