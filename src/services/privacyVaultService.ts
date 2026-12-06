import { authService, dataService } from './coreInstances';
import { idbDeleteWhere, idbGet, idbGetAll } from './local/indexedDb';
import { getMfaCredentialDoc, lockAppNow, verifyAppLockPin } from './securityService';
import { HistoryAutoDeletePeriod, Language, PrivateVaultDoc } from '../types';
import { lt } from '../i18n/langHelper';

const INCOGNITO_SESSION_KEY = 'kurotube_incognito_active_v1';
const AUTO_DELETE_KEY_PREFIX = 'kurotube_history_autodelete_v1_';
const VAULT_SESSION_UNLOCK_KEY = 'kurotube_vault_unlocked_at_v1';
const PLAYBACK_POSITIONS_KEY = 'kurotube_playback_positions';

let incognitoMemoryState = false;
const incognitoListeners = new Set<() => void>();

function readInitialIncognito(): boolean {
  if (typeof sessionStorage !== 'undefined') {
    try {
      return sessionStorage.getItem(INCOGNITO_SESSION_KEY) === '1';
    } catch {}
  }
  return incognitoMemoryState;
}
incognitoMemoryState = readInitialIncognito();

export function subscribeIncognito(cb: () => void): () => void {
  incognitoListeners.add(cb);
  return () => incognitoListeners.delete(cb);
}

function notifyIncognitoChanged() {
  incognitoListeners.forEach((cb) => {
    try {
      cb();
    } catch {}
  });
}

export function isIncognitoActive(): boolean {
  if (typeof sessionStorage !== 'undefined') {
    try {
      return sessionStorage.getItem(INCOGNITO_SESSION_KEY) === '1';
    } catch {}
  }
  return incognitoMemoryState;
}

export function enterIncognito(): void {
  incognitoMemoryState = true;
  if (typeof sessionStorage !== 'undefined') {
    try {
      sessionStorage.setItem(INCOGNITO_SESSION_KEY, '1');
    } catch {}
  }
  notifyIncognitoChanged();
}

export function exitIncognito(): void {
  incognitoMemoryState = false;
  if (typeof sessionStorage !== 'undefined') {
    try {
      sessionStorage.removeItem(INCOGNITO_SESSION_KEY);
    } catch {}
  }
  notifyIncognitoChanged();
}

export function toggleIncognito(): boolean {
  if (isIncognitoActive()) {
    exitIncognito();
    return false;
  }
  enterIncognito();
  return true;
}

export function getIncognitoLimitations(lang: Language): string[] {
  return [
    lt(
      'Watch history, search queries, and resume playback positions are NOT saved locally during this session.',
      'Riwayat tonton, riwayat pencarian, dan posisi lanjut putar TIDAK disimpan secara lokal selama sesi ini.',
      lang
    ),
    lt(
      'Videos watched in Incognito do NOT update feed recommendations or interest ranking.',
      'Tontonan dalam mode Samaran TIDAK memengaruhi sinyal rekomendasi beranda.',
      lang
    ),
    lt(
      'Does NOT hide network activity from ISPs, school/work Wi-Fi, or external media hosts.',
      'Mode ini TIDAK menyembunyikan lalu lintas jaringan dari ISP, penyedia Wi-Fi, atau server eksternal.',
      lang
    ),
  ];
}

// =========================================================================
// History Auto-Delete Controls (3 months, 18 months, 36 months, never)
// =========================================================================

export function getHistoryAutoDeletePeriod(uid?: string): HistoryAutoDeletePeriod {
  if (typeof localStorage === 'undefined') return 'never';
  const targetUid = uid || authService.getCurrentUser()?.id || 'guest';
  try {
    const val = localStorage.getItem(`${AUTO_DELETE_KEY_PREFIX}${targetUid}`);
    if (val === '3m' || val === '18m' || val === '36m' || val === 'never') {
      return val;
    }
  } catch {}
  return 'never';
}

export function setHistoryAutoDeletePeriod(
  period: HistoryAutoDeletePeriod,
  uid?: string
): HistoryAutoDeletePeriod {
  const targetUid = uid || authService.getCurrentUser()?.id || 'guest';
  if (typeof localStorage !== 'undefined') {
    try {
      localStorage.setItem(`${AUTO_DELETE_KEY_PREFIX}${targetUid}`, period);
    } catch {}
  }
  return period;
}

export function computeAutoDeleteCutoffMs(
  period: HistoryAutoDeletePeriod,
  nowMs = Date.now()
): number | null {
  if (period === 'never') return null;
  const daysMap: Record<Exclude<HistoryAutoDeletePeriod, 'never'>, number> = {
    '3m': 90,
    '18m': 548,
    '36m': 1095,
  };
  return nowMs - daysMap[period] * 24 * 60 * 60 * 1000;
}

export interface AutoDeleteResult {
  period: HistoryAutoDeletePeriod;
  deletedHistory: number;
  deletedSearchHistory: number;
  deletedPlaybackPositions: number;
  ranAt: string;
}

export async function purgeExpiredHistoryNow(options?: {
  periodOverride?: HistoryAutoDeletePeriod;
  nowMs?: number;
  uid?: string;
}): Promise<AutoDeleteResult> {
  const targetUid = options?.uid || authService.getCurrentUser()?.id || 'guest';
  const period = options?.periodOverride ?? getHistoryAutoDeletePeriod(targetUid);
  const nowMs = options?.nowMs ?? Date.now();
  const cutoffMs = computeAutoDeleteCutoffMs(period, nowMs);

  let deletedHistory = 0;
  let deletedSearchHistory = 0;
  let deletedPlaybackPositions = 0;

  if (cutoffMs !== null) {
    // 1. Prune IDB watch history
    deletedHistory = await idbDeleteWhere<any>(
      'history',
      (h) => {
        if (h.uid && h.uid !== targetUid) return false;
        const ts = Date.parse(h.watchedAt || h.updatedAt || '');
        return Number.isFinite(ts) && ts < cutoffMs;
      },
      'id'
    ).catch(() => 0);

    // 2. Prune localStorage watch history cache (`kurotube_watch_history_${uid}`)
    if (typeof localStorage !== 'undefined') {
      const watchCacheKey = `kurotube_watch_history_${targetUid}`;
      try {
        const list = JSON.parse(localStorage.getItem(watchCacheKey) || '[]');
        if (Array.isArray(list)) {
          const kept = list.filter((item: any) => {
            const ts = Date.parse(item?.watchedAt || '');
            return !Number.isFinite(ts) || ts >= cutoffMs;
          });
          if (kept.length !== list.length) {
            deletedHistory += Math.max(0, list.length - kept.length);
            localStorage.setItem(watchCacheKey, JSON.stringify(kept));
          }
        }
      } catch {}

      // 3. Prune playback positions
      try {
        const posMap = JSON.parse(localStorage.getItem(PLAYBACK_POSITIONS_KEY) || '{}');
        if (posMap && typeof posMap === 'object') {
          let changed = false;
          for (const [vid, record] of Object.entries<any>(posMap)) {
            const ts = Number(record?.updatedAt || 0);
            if (Number.isFinite(ts) && ts > 0 && ts < cutoffMs) {
              delete posMap[vid];
              deletedPlaybackPositions++;
              changed = true;
            }
          }
          if (changed) {
            localStorage.setItem(PLAYBACK_POSITIONS_KEY, JSON.stringify(posMap));
          }
        }
      } catch {}

      // 4. Prune guest search history if applicable
      try {
        const rawGuest = localStorage.getItem('kurotube_guest_search_history');
        if (rawGuest) {
          const parsed = JSON.parse(rawGuest);
          if (Array.isArray(parsed)) {
            const kept = parsed.filter((entry: any) => {
              if (typeof entry === 'string') return false;
              const ts = Date.parse(entry?.createdAt || '');
              return !Number.isFinite(ts) || ts >= cutoffMs;
            });
            if (kept.length !== parsed.length) {
              deletedSearchHistory += parsed.length - kept.length;
              localStorage.setItem('kurotube_guest_search_history', JSON.stringify(kept));
            }
          }
        }
      } catch {}
    }

    // 5. Prune IDB search_history
    const idbSearchDeleted = await idbDeleteWhere<any>(
      'search_history',
      (s) => {
        if (s.uid && s.uid !== targetUid) return false;
        const ts = Date.parse(s.createdAt || '');
        return Number.isFinite(ts) && ts < cutoffMs;
      },
      'id'
    ).catch(() => 0);
    deletedSearchHistory += idbSearchDeleted;
  }

  return {
    period,
    deletedHistory,
    deletedSearchHistory,
    deletedPlaybackPositions,
    ranAt: new Date(nowMs).toISOString(),
  };
}

// =========================================================================
// Private Vault (Gated Behind Existing Stage 13 App Lock)
// =========================================================================

interface VaultCacheState {
  uid: string | null;
  quickHide: boolean;
  videoIds: Set<string>;
  playlistIds: Set<string>;
}

let vaultCache: VaultCacheState = {
  uid: null,
  quickHide: true,
  videoIds: new Set<string>(),
  playlistIds: new Set<string>(),
};

const vaultListeners = new Set<() => void>();

export function subscribeVault(cb: () => void): () => void {
  vaultListeners.add(cb);
  return () => vaultListeners.delete(cb);
}

function notifyVaultChanged() {
  vaultListeners.forEach((cb) => {
    try {
      cb();
    } catch {}
  });
}

function updateVaultCache(doc: PrivateVaultDoc | null) {
  if (!doc) {
    vaultCache = {
      uid: null,
      quickHide: true,
      videoIds: new Set<string>(),
      playlistIds: new Set<string>(),
    };
  } else {
    vaultCache = {
      uid: doc.uid,
      quickHide: doc.quickHide,
      videoIds: new Set(doc.videoIds || []),
      playlistIds: new Set(doc.playlistIds || []),
    };
  }
  notifyVaultChanged();
}

export async function hydrateVaultCache(): Promise<PrivateVaultDoc | null> {
  const user = authService.getCurrentUser();
  if (!user) {
    updateVaultCache(null);
    return null;
  }
  const existing = await idbGet<PrivateVaultDoc>('private_vault', user.id).catch(() => null);
  if (existing) {
    updateVaultCache(existing);
    return existing;
  }
  const emptyDoc: PrivateVaultDoc = {
    id: user.id,
    uid: user.id,
    quickHide: true,
    videoIds: [],
    playlistIds: [],
    updatedAt: new Date().toISOString(),
  };
  updateVaultCache(emptyDoc);
  return emptyDoc;
}

if (typeof window !== 'undefined') {
  queueMicrotask(() => {
    if (typeof authService?.onAuthStateChanged === 'function') {
      authService.onAuthStateChanged(() => {
        void hydrateVaultCache();
      });
      void hydrateVaultCache();
    }
  });
}

export function getHiddenVaultIdsSync(): {
  quickHide: boolean;
  videoIds: Set<string>;
  playlistIds: Set<string>;
} {
  const activeUid = authService?.getCurrentUser?.()?.id || null;
  if (!activeUid || vaultCache.uid !== activeUid || !vaultCache.quickHide) {
    return { quickHide: false, videoIds: new Set(), playlistIds: new Set() };
  }
  return {
    quickHide: vaultCache.quickHide,
    videoIds: new Set(vaultCache.videoIds),
    playlistIds: new Set(vaultCache.playlistIds),
  };
}

export function isVideoHiddenByVaultSync(videoId?: string | null): boolean {
  if (!videoId) return false;
  const activeUid = authService?.getCurrentUser?.()?.id || null;
  if (!activeUid || vaultCache.uid !== activeUid) return false;
  return vaultCache.quickHide && vaultCache.videoIds.has(videoId);
}

export function isPlaylistHiddenByVaultSync(playlistId?: string | null): boolean {
  if (!playlistId) return false;
  const activeUid = authService?.getCurrentUser?.()?.id || null;
  if (!activeUid || vaultCache.uid !== activeUid) return false;
  return vaultCache.quickHide && vaultCache.playlistIds.has(playlistId);
}

export async function getOrCreatePrivateVault(): Promise<PrivateVaultDoc> {
  const user = authService.getCurrentUser();
  if (!user) {
    const isEn = typeof document !== 'undefined' && document.documentElement.lang === 'en';
    throw new Error(lt("Sign in to open Private Vault.", "Masuk akun untuk membuka Vault Pribadi."));
  }
  const existing = await idbGet<PrivateVaultDoc>('private_vault', user.id).catch(() => null);
  if (existing) {
    updateVaultCache(existing);
    return existing;
  }
  const created: PrivateVaultDoc = {
    id: user.id,
    uid: user.id,
    quickHide: true,
    videoIds: [],
    playlistIds: [],
    updatedAt: new Date().toISOString(),
  };
  await dataService.setDocument('private_vault', user.id, created);
  updateVaultCache(created);
  return created;
}

async function saveVaultDoc(doc: PrivateVaultDoc): Promise<PrivateVaultDoc> {
  const next: PrivateVaultDoc = {
    ...doc,
    videoIds: Array.from(new Set(doc.videoIds)),
    playlistIds: Array.from(new Set(doc.playlistIds)),
    updatedAt: new Date().toISOString(),
  };
  await dataService.setDocument('private_vault', doc.id, next);
  updateVaultCache(next);
  return next;
}

export async function setVaultQuickHide(quickHide: boolean): Promise<PrivateVaultDoc> {
  const doc = await getOrCreatePrivateVault();
  return saveVaultDoc({ ...doc, quickHide });
}

export async function addVideoToVault(videoId: string): Promise<PrivateVaultDoc> {
  const doc = await getOrCreatePrivateVault();
  if (doc.videoIds.includes(videoId)) return doc;
  return saveVaultDoc({ ...doc, videoIds: [...doc.videoIds, videoId] });
}

export async function removeVideoFromVault(videoId: string): Promise<PrivateVaultDoc> {
  const doc = await getOrCreatePrivateVault();
  return saveVaultDoc({ ...doc, videoIds: doc.videoIds.filter((id) => id !== videoId) });
}

export async function addPlaylistToVault(playlistId: string): Promise<PrivateVaultDoc> {
  const doc = await getOrCreatePrivateVault();
  if (doc.playlistIds.includes(playlistId)) return doc;
  return saveVaultDoc({ ...doc, playlistIds: [...doc.playlistIds, playlistId] });
}

export async function removePlaylistFromVault(playlistId: string): Promise<PrivateVaultDoc> {
  const doc = await getOrCreatePrivateVault();
  return saveVaultDoc({
    ...doc,
    playlistIds: doc.playlistIds.filter((id) => id !== playlistId),
  });
}

// App Lock Integration Helpers (Delegates strictly to Stage 13 securityService)
export async function getVaultLockStatus(): Promise<{
  hasPinConfigured: boolean;
  isUnlocked: boolean;
  hideOnBackground: boolean;
}> {
  const user = authService.getCurrentUser();
  if (!user) {
    return { hasPinConfigured: false, isUnlocked: false, hideOnBackground: true };
  }
  const mfa = await getMfaCredentialDoc(user.id).catch(() => null);
  const hasPin = Boolean(mfa?.appLockEnabled && mfa.appLockPinHash);
  if (!hasPin) {
    return {
      hasPinConfigured: false,
      isUnlocked: false,
      hideOnBackground: mfa?.appLockHideOnBackground ?? true,
    };
  }
  let unlocked = false;
  if (typeof sessionStorage !== 'undefined') {
    const unlockedAt = Number(sessionStorage.getItem(VAULT_SESSION_UNLOCK_KEY) || 0);
    unlocked = unlockedAt > 0;
  }
  return {
    hasPinConfigured: true,
    isUnlocked: unlocked,
    hideOnBackground: mfa?.appLockHideOnBackground ?? true,
  };
}

export async function verifyVaultAccessWithPin(pin: string): Promise<boolean> {
  const ok = await verifyAppLockPin(pin);
  if (ok && typeof sessionStorage !== 'undefined') {
    try {
      sessionStorage.setItem(VAULT_SESSION_UNLOCK_KEY, String(Date.now()));
    } catch {}
  }
  return ok;
}

export function lockVaultSession(alsoLockApp = false): void {
  if (typeof sessionStorage !== 'undefined') {
    try {
      sessionStorage.removeItem(VAULT_SESSION_UNLOCK_KEY);
    } catch {}
  }
  if (alsoLockApp) {
    lockAppNow('manual');
  }
  notifyVaultChanged();
}

export async function clearVaultTestCacheForUser(): Promise<void> {
  const all = await idbGetAll<PrivateVaultDoc>('private_vault').catch(() => []);
  const user = authService.getCurrentUser();
  const matched = user ? all.find((d) => d.uid === user.id) || null : null;
  updateVaultCache(matched);
}
