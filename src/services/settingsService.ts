import { useEffect, useState } from 'react';
import {
  AdvancedGroupSettings,
  ChecklistSettingItem,
  CHECKLIST_ID_TO_META,
  DEFAULT_MESSAGE_BLOCKLIST_KEYWORDS,
  DEFAULT_SETTINGS_STATE,
  FieldMetaMap,
  FullUserSettingsState,
  PlaybackGroupSettings,
  SETTINGS_SCHEMA_VERSION,
  SettingsDocumentEnvelope,
  SettingsGroupId,
  ThemeMode,
  sanitizeGroupWithDefaults,
  validateGroupPayload,
} from '../config/settingsSchema';
import { authService, dataService } from './coreInstances';
import { idbDeleteWhere, idbGet, idbGetAll } from './local/indexedDb';
import { saveWellbeingSettings } from './wellbeingService';
import { useAppStore } from '../store/useAppStore';
import { logger } from '../utils/logger';
import { checkAntiHarassmentPermission, AntiHarassmentAction, AntiHarassmentCheckResult } from './policy';
import { saveSubtitleReadabilityPrefs } from './accessibilityTracksService';
import { getLocaleNative, isRtlLanguage, isSupportedLanguage, normalizeLanguage } from '../i18n/localeRegistry';
import type { Language } from '../types';

const CACHE_PREFIX = 'kurotube_settings_cache_v1_';
const DEVICE_SETTINGS_KEY = 'kurotube_device_settings_v1';
const OFFLINE_QUEUE_KEY = 'kurotube_settings_offline_queue_v1';
const ACCOUNT_GROUPS: Array<Exclude<SettingsGroupId, 'device'>> = [
  'account-profile',
  'time-management',
  'notification',
  'message-settings',
  'other-settings',
  'quality',
  'playback',
  'data-saving',
  'downloads',
  'livestream',
  'accessibility',
  'help-and-policy',
  'advanced',
];

export type SettingsSyncStatus = 'idle' | 'syncing' | 'saved' | 'offline_queued' | 'error';

export interface SettingsRuntimeStatus {
  syncStatus: SettingsSyncStatus;
  lastSavedAt: string | null;
  queuedCount: number;
  lastError: string | null;
  isLoading: boolean;
  uid: string | null;
}

interface QueuedWriteEntry {
  uid: string;
  groupId: Exclude<SettingsGroupId, 'device'>;
  patch: Record<string, any>;
  fieldMeta: FieldMetaMap;
  queuedAt: number;
}

function deepClone<T>(val: T): T {
  return JSON.parse(JSON.stringify(val));
}

function getActiveUid(): string | null {
  try {
    return authService.getCurrentUser()?.id || null;
  } catch {
    return null;
  }
}

function cacheKeyForUid(uid: string | null): string {
  return `${CACHE_PREFIX}${uid || 'guest'}`;
}

function safeReadJson<T>(key: string, fallback: T): T {
  if (typeof localStorage === 'undefined') return deepClone(fallback);
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return deepClone(fallback);
    return JSON.parse(raw) as T;
  } catch (err) {
    logger.warn('settingsService', 'Failed parsing cached settings JSON', { key, err });
    return deepClone(fallback);
  }
}

function safeWriteJson(key: string, val: unknown): void {
  if (typeof localStorage === 'undefined') return;
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch (err) {
    logger.warn('settingsService', 'Failed writing cached settings JSON', { key, err });
  }
}

function loadDeviceLocalSettings(): FullUserSettingsState['device'] {
  const cached = safeReadJson<Partial<FullUserSettingsState['device']>>(DEVICE_SETTINGS_KEY, {});
  return sanitizeGroupWithDefaults('device', cached);
}

function saveDeviceLocalSettings(next: FullUserSettingsState['device']): void {
  safeWriteJson(DEVICE_SETTINGS_KEY, next);
}

function loadCachedStateForUid(uid: string | null): {
  state: FullUserSettingsState;
  meta: Record<string, FieldMetaMap>;
} {
  const raw = safeReadJson<{
    groups?: Partial<Record<Exclude<SettingsGroupId, 'device'>, Record<string, any>>>;
    meta?: Record<string, FieldMetaMap>;
  }>(cacheKeyForUid(uid), {});

  const next = deepClone(DEFAULT_SETTINGS_STATE);
  for (const g of ACCOUNT_GROUPS) {
    if (raw.groups && raw.groups[g]) {
      (next as any)[g] = sanitizeGroupWithDefaults(g, raw.groups[g]);
    }
  }
  next.device = loadDeviceLocalSettings();

  // Seed legacy keys when group or language metadata has not been explicitly written yet
  if (!raw.groups?.advanced || !raw.meta?.advanced?.language) {
    try {
      const legacyTheme = localStorage.getItem('kurotube_theme');
      if (!raw.groups?.advanced && (legacyTheme === 'light' || legacyTheme === 'dark')) {
        next.advanced.theme = legacyTheme;
      }
      const legacyLang = localStorage.getItem('kurotube_lang');
      if (!raw.meta?.advanced?.language && isSupportedLanguage(legacyLang)) {
        next.advanced.language = legacyLang;
      }
      const legacyReduced = localStorage.getItem('kurotube_reduced_motion');
      if (!raw.groups?.advanced && legacyReduced === 'true') {
        next.advanced.motionMode = 'reduced';
      }
    } catch (err) {
      logger.debug('settingsService', 'Legacy localStorage read skipped', { err });
    }
  }

  return {
    state: next,
    meta: raw.meta || {},
  };
}

function persistCachedState(
  uid: string | null,
  state: FullUserSettingsState,
  meta: Record<string, FieldMetaMap>
): void {
  const groups: Record<string, any> = {};
  for (const g of ACCOUNT_GROUPS) {
    groups[g] = state[g];
  }
  safeWriteJson(cacheKeyForUid(uid), { groups, meta });
  saveDeviceLocalSettings(state.device);
}

export function applyPlaybackVisualFilters(pb?: Partial<PlaybackGroupSettings>): void {
  if (typeof document === 'undefined' || !pb) return;
  const root = document.documentElement;
  root.setAttribute('data-eye-protection', pb.eyeProtectionMode ? 'true' : 'false');
  root.setAttribute('data-color-filter', pb.colorFiltersMode || 'off');
}

export function applyVisualTokensToDocument(
  adv: AdvancedGroupSettings,
  pb?: Partial<PlaybackGroupSettings>
): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  const resolvedLang = normalizeLanguage(adv.language);
  root.lang = resolvedLang;
  root.dir = isRtlLanguage(resolvedLang) ? 'rtl' : 'ltr';
  try {
    const win = window as any;
    const nativeDict = JSON.stringify(getLocaleNative(resolvedLang));
    win?.AndroidPermission?.syncNativeStrings?.(nativeDict);
    if (resolvedLang === 'en') {
      win?.AndroidPermission?.syncNativeEnStrings?.(nativeDict);
    }
    win?.AndroidPermission?.setAppLanguage?.(resolvedLang);
  } catch {}

  // Theme class tokens (B-05 / B-07)
  root.classList.remove('light', 'amoled', 'high-contrast');
  const theme: ThemeMode = adv.theme || 'dark';
  if (theme === 'light') {
    root.classList.add('light');
  } else if (theme === 'amoled') {
    root.classList.add('amoled');
  } else if (theme === 'high_contrast') {
    root.classList.add('high-contrast');
  }
  root.setAttribute('data-theme', theme);

  // Motion attribute (B-09)
  let effectiveMotion = adv.motionMode || 'full';
  try {
    if (
      effectiveMotion === 'full' &&
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      effectiveMotion = 'reduced';
    }
  } catch (err) {
    logger.debug('settingsService', 'matchMedia check skipped', { err });
  }
  root.setAttribute('data-motion', effectiveMotion);
  root.setAttribute('data-reduced-motion', effectiveMotion !== 'full' ? 'true' : 'false');

  // Font scaling & touch targets & density (B-08 / B-10)
  const scale = Math.max(100, Math.min(200, Number(adv.fontScalePercent) || 100));
  root.style.fontSize = `${scale}%`;
  root.setAttribute('data-touch-target', adv.touchTargetSize === '56px' ? '56' : '44');
  root.setAttribute('data-density', adv.density || 'comfortable');

  if (theme !== 'high_contrast' && /^#[0-9a-fA-F]{6}$/.test(adv.accentColor || '')) {
    root.style.setProperty('--kuro-accent', adv.accentColor);
    root.style.setProperty('--accent-ocean', adv.accentColor);
    root.style.setProperty('--border-focus', adv.accentColor);
  } else {
    root.style.removeProperty('--kuro-accent');
    root.style.removeProperty('--accent-ocean');
    root.style.removeProperty('--border-focus');
  }

  if (theme === 'dark' && /^#[0-9a-fA-F]{6}$/.test(adv.surfaceColor || '')) {
    root.style.setProperty('--kuro-surface', adv.surfaceColor);
    root.style.setProperty('--bg-surface', adv.surfaceColor);
  } else {
    root.style.removeProperty('--kuro-surface');
    root.style.removeProperty('--bg-surface');
  }

  if (pb) {
    applyPlaybackVisualFilters(pb);
  }
}

export function hydrateSettingsCacheBeforeFirstPaint(): void {
  let uid: string | null = null;
  try {
    uid = localStorage.getItem('kurotube_active_uid');
  } catch (err) {
    logger.debug('settingsService', 'Unable to inspect active UID pre-paint', { err });
  }
  const { state, meta } = loadCachedStateForUid(uid);
  try {
    const existingStoredLang = localStorage.getItem('kurotube_lang');
    if (meta.advanced?.language) {
      const targetLang = normalizeLanguage(state.advanced.language);
      if (existingStoredLang !== targetLang) {
        localStorage.setItem('kurotube_lang', targetLang);
      }
    } else if (isSupportedLanguage(existingStoredLang)) {
      state.advanced.language = existingStoredLang;
    } else {
      const fallbackLang = normalizeLanguage(state.advanced.language);
      state.advanced.language = fallbackLang;
      localStorage.setItem('kurotube_lang', fallbackLang);
    }
  } catch {}
  applyVisualTokensToDocument(state.advanced, state.playback);
}

// =========================================================================
// Singleton Store, Debounced Batched Writes, Offline Queue & Live Sync
// =========================================================================

let currentUid: string | null = null;
let initialized = false;
let currentState: FullUserSettingsState = deepClone(DEFAULT_SETTINGS_STATE);
let currentMeta: Record<string, FieldMetaMap> = {};
let runtimeStatus: SettingsRuntimeStatus = {
  syncStatus: 'idle',
  lastSavedAt: null,
  queuedCount: 0,
  lastError: null,
  isLoading: false,
  uid: null,
};

const stateListeners = new Set<() => void>();
const pendingPatches = new Map<
  Exclude<SettingsGroupId, 'device'>,
  {
    uid: string;
    patch: Record<string, any>;
    fieldMeta: FieldMetaMap;
    timer: ReturnType<typeof setTimeout> | null;
  }
>();

const SETTINGS_BROADCAST_CHANNEL = 'kurotube_settings_sync_v1';
let activeSettingsUnsub: (() => void) | null = null;
let activeListenerCount = 0;
let broadcastChannel: BroadcastChannel | null = null;

function postCrossTabSettingsPatch(
  uid: string | null,
  groupId: SettingsGroupId,
  data: Record<string, any>,
  meta: FieldMetaMap
): void {
  if (typeof BroadcastChannel === 'undefined') return;
  try {
    if (!broadcastChannel) {
      broadcastChannel = new BroadcastChannel(SETTINGS_BROADCAST_CHANNEL);
      (broadcastChannel as unknown as { unref?: () => void }).unref?.();
    }
    broadcastChannel.postMessage({
      type: 'settings_patch',
      uid,
      groupId,
      data,
      meta,
      updatedAt: new Date().toISOString(),
    });
  } catch (err) {
    logger.debug('settingsService', 'BroadcastChannel post skipped', { err });
  }
}

export function getActiveSettingsListenerCount(): number {
  return activeListenerCount;
}

function notifyAll(): void {
  stateListeners.forEach((cb) => {
    try {
      cb();
    } catch (err) {
      logger.error('settingsService', 'Listener callback threw', { err });
    }
  });
}

function readOfflineQueue(): QueuedWriteEntry[] {
  return safeReadJson<QueuedWriteEntry[]>(OFFLINE_QUEUE_KEY, []);
}

function writeOfflineQueue(entries: QueuedWriteEntry[]): void {
  safeWriteJson(OFFLINE_QUEUE_KEY, entries);
  runtimeStatus = { ...runtimeStatus, queuedCount: entries.length };
}

function enqueueOfflineWrite(entry: QueuedWriteEntry): void {
  const queue = readOfflineQueue();
  const idx = queue.findIndex((q) => q.uid === entry.uid && q.groupId === entry.groupId);
  if (idx >= 0) {
    queue[idx] = {
      ...queue[idx],
      patch: { ...queue[idx].patch, ...entry.patch },
      fieldMeta: { ...queue[idx].fieldMeta, ...entry.fieldMeta },
      queuedAt: entry.queuedAt,
    };
  } else {
    queue.push(entry);
  }
  writeOfflineQueue(queue);
  runtimeStatus = { ...runtimeStatus, syncStatus: 'offline_queued' };
  notifyAll();
}

async function writeGroupToDataService(
  uid: string,
  groupId: Exclude<SettingsGroupId, 'device'>,
  patch: Record<string, any>,
  fieldMeta: FieldMetaMap
): Promise<void> {
  const docId = `${uid}_${groupId}`;
  const existing = await dataService
    .getDocument<SettingsDocumentEnvelope>('user_settings', docId)
    .catch(() => null);

  const mergedData = sanitizeGroupWithDefaults(groupId, {
    ...(existing?.data || currentState[groupId]),
    ...patch,
  });

  const mergedMeta: FieldMetaMap = { ...(existing?._meta || currentMeta[groupId] || {}) };
  for (const [k, info] of Object.entries(fieldMeta)) {
    const prevTs = mergedMeta[k]?.updatedAt || 0;
    if (info.updatedAt >= prevTs) {
      mergedMeta[k] = info;
    } else {
      (mergedData as Record<string, any>)[k] = existing?.data?.[k] ?? (mergedData as Record<string, any>)[k];
    }
  }

  const nowIso = new Date().toISOString();
  const envelope: SettingsDocumentEnvelope = {
    id: docId,
    uid,
    groupId,
    schemaVersion: SETTINGS_SCHEMA_VERSION,
    data: mergedData,
    _meta: mergedMeta,
    updatedAt: nowIso,
  };

  await dataService.setDocument('user_settings', docId, envelope, false);
}

export async function flushOfflineSettingsQueue(): Promise<number> {
  const active = getActiveUid();
  if (!active) return 0;
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return 0;

  const queue = readOfflineQueue();
  if (queue.length === 0) return 0;

  const remaining: QueuedWriteEntry[] = [];
  let flushed = 0;

  for (const item of queue) {
    if (item.uid !== active) {
      remaining.push(item);
      continue;
    }
    try {
      await writeGroupToDataService(item.uid, item.groupId, item.patch, item.fieldMeta);
      flushed++;
    } catch (err) {
      logger.warn('settingsService', 'Retry flush failed for queued group', {
        groupId: item.groupId,
        err,
      });
      remaining.push(item);
    }
  }

  writeOfflineQueue(remaining);
  if (flushed > 0 && remaining.length === 0) {
    runtimeStatus = {
      ...runtimeStatus,
      syncStatus: 'saved',
      lastSavedAt: new Date().toISOString(),
      lastError: null,
    };
  }
  notifyAll();
  return flushed;
}

function mergeIncomingEnvelope(doc: SettingsDocumentEnvelope): boolean {
  const groupId = doc.groupId;
  if (!groupId || groupId === 'device') return false;
  const incomingMeta = doc._meta || {};
  const localMeta = currentMeta[groupId] || {};
  const currentGroup = { ...(currentState[groupId] as Record<string, any>) };
  let changed = false;

  for (const [k, rawVal] of Object.entries(doc.data || {})) {
    const remoteTs = incomingMeta[k]?.updatedAt ?? Date.parse(doc.updatedAt || '') ?? 0;
    const localTs = localMeta[k]?.updatedAt ?? 0;
    if (remoteTs > localTs) {
      if (JSON.stringify(currentGroup[k]) !== JSON.stringify(rawVal)) {
        currentGroup[k] = rawVal;
        changed = true;
      }
      localMeta[k] = { updatedAt: remoteTs };
    }
  }

  if (changed) {
    (currentState as any)[groupId] = sanitizeGroupWithDefaults(groupId, currentGroup);
    currentMeta[groupId] = localMeta;
    persistCachedState(currentUid, currentState, currentMeta);
    syncSharedStoresFromGroup(groupId, (currentState as any)[groupId]);
    if (groupId === 'advanced') {
      applyVisualTokensToDocument(currentState.advanced, currentState.playback);
    } else if (groupId === 'playback') {
      applyPlaybackVisualFilters(currentState.playback);
    }
  }
  return changed;
}

function syncSharedStoresFromGroup(
  groupId: SettingsGroupId,
  groupData: Record<string, any>
): void {
  try {
    if (groupId === 'time-management') {
      saveWellbeingSettings({
        bedtimeEnabled: Boolean(groupData.bedtimeReminderEnabled),
        bedtimeStartHour: Number(groupData.bedtimeStartHour ?? 22),
        bedtimeStartMinute: Number(groupData.bedtimeStartMinute ?? 0),
        bedtimeEndHour: Number(groupData.bedtimeEndHour ?? 6),
        bedtimeEndMinute: Number(groupData.bedtimeEndMinute ?? 0),
        breakReminderEnabled: Boolean(groupData.breakReminderEnabled),
        breakIntervalMinutes: Number(groupData.breakIntervalMinutes ?? 45),
        dailyLimitEnabled: Boolean(groupData.shortsFeedLimitEnabled),
        dailyLimitMinutes: Number(groupData.shortsFeedLimitMinutes ?? 30),
      });
    } else if (groupId === 'playback') {
      const user = authService.getCurrentUser();
      if (user && user.preferences?.autoPlay !== Boolean(groupData.autoplayNextVideo)) {
        void authService
          .updateProfile({
            preferences: { autoPlay: Boolean(groupData.autoplayNextVideo) },
          })
          .catch((err) => logger.warn('settingsService', 'Failed syncing autoPlay to AuthUser', { err }));
      }
    } else if (groupId === 'advanced') {
      const store = useAppStore.getState();
      const targetTheme = groupData.theme === 'light' ? 'light' : 'dark';
      if (store.theme !== targetTheme) {
        store.setTheme(targetTheme);
      }
      if (isSupportedLanguage(groupData.language)) {
        if (store.language !== groupData.language) {
          store.setLanguage(groupData.language);
        } else {
          try {
            if (typeof localStorage !== 'undefined' && localStorage.getItem('kurotube_lang') !== groupData.language) {
              localStorage.setItem('kurotube_lang', groupData.language);
            }
          } catch {}
        }
        if (typeof document !== 'undefined') {
          document.documentElement.lang = groupData.language;
          document.documentElement.dir = isRtlLanguage(groupData.language) ? 'rtl' : 'ltr';
        }
      }
      const nextReduced = groupData.motionMode !== 'full';
      if (store.reducedMotion !== nextReduced) {
        store.setReducedMotion(nextReduced);
      }

      // Sync privacy & language preferences to AuthUser.preferences so public profile/channel views stay consistent
      const user = authService.getCurrentUser();
      if (user) {
        const currentPrivacy = user.preferences?.privacy;
        const nextPrivacy = {
          subscriptionsPrivate: Boolean(groupData.subscriptionsPrivate),
          likedVideosPrivate: Boolean(groupData.likedVideosPrivate),
          savedPlaylistsPrivate: Boolean(groupData.savedPlaylistsPrivate),
          readReceiptsEnabled: Boolean(groupData.readReceiptsEnabled ?? true),
          optOutLeaderboard: Boolean(groupData.optOutLeaderboard),
        };
        const privacyChanged =
          !currentPrivacy ||
          currentPrivacy.subscriptionsPrivate !== nextPrivacy.subscriptionsPrivate ||
          currentPrivacy.likedVideosPrivate !== nextPrivacy.likedVideosPrivate ||
          currentPrivacy.savedPlaylistsPrivate !== nextPrivacy.savedPlaylistsPrivate ||
          currentPrivacy.readReceiptsEnabled !== nextPrivacy.readReceiptsEnabled ||
          currentPrivacy.optOutLeaderboard !== nextPrivacy.optOutLeaderboard;
        const targetLang = isSupportedLanguage(groupData.language) ? groupData.language : user.preferences?.language;
        const langChanged = Boolean(targetLang && user.preferences?.language !== targetLang);
        if (privacyChanged || langChanged) {
          void authService
            .updateProfile({
              preferences: {
                ...(langChanged ? { language: targetLang } : {}),
                ...(privacyChanged ? { privacy: nextPrivacy } : {}),
              },
            })
            .catch((err) => logger.warn('settingsService', 'Failed syncing advanced prefs to AuthUser', { err }));
        }
      }

      // Sync Sign Language overlay preference to SubtitleReadabilityPrefs
      saveSubtitleReadabilityPrefs({
        signLanguagePipEnabled: Boolean(groupData.signLanguageOverlayPreferred),
      });
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new Event('kurotube_a11y_prefs_updated'));
      }
    }
  } catch (err) {
    logger.warn('settingsService', 'Shared store sync error', { groupId, err });
  }
}

function detachLiveSettingsSubscription(): void {
  if (activeSettingsUnsub) {
    try {
      activeSettingsUnsub();
    } catch (err) {
      logger.warn('settingsService', 'Failed detaching settings listener', { err });
    }
    activeSettingsUnsub = null;
  }
  activeListenerCount = 0;
}

function attachLiveSettingsSubscription(uid: string): void {
  detachLiveSettingsSubscription();
  activeListenerCount = 1;
  activeSettingsUnsub = dataService.subscribeQuery<SettingsDocumentEnvelope>(
    'user_settings',
    {
      filters: [{ field: 'uid', op: '==', value: uid }],
      limit: 30,
    },
    (res) => {
      let anyChanged = false;
      for (const doc of res.docs || []) {
        if (mergeIncomingEnvelope(doc)) {
          anyChanged = true;
        }
      }
      if (anyChanged) {
        notifyAll();
      }
    }
  );
}

async function handleAuthUserChange(userId: string | null): Promise<void> {
  // Flush pending local debounce timers before switching account
  for (const [gId, pending] of pendingPatches.entries()) {
    if (pending.timer) {
      clearTimeout(pending.timer);
      pending.timer = null;
    }
    pendingPatches.delete(gId);
  }

  detachLiveSettingsSubscription();
  currentUid = userId;
  const cached = loadCachedStateForUid(userId);
  currentState = cached.state;
  currentMeta = cached.meta;

  // Hydrate initial profile defaults from AuthUser if unset in cache
  const user = authService.getCurrentUser();
  if (user) {
    if (!cached.meta['account-profile']?.nickname && user.displayName) {
      currentState['account-profile'].nickname = user.displayName.slice(0, 24);
    }
    if (!cached.meta['account-profile']?.avatarUrl && user.avatarUrl) {
      currentState['account-profile'].avatarUrl = user.avatarUrl;
    }
    if (!cached.meta['account-profile']?.personalSignature && user.bio) {
      currentState['account-profile'].personalSignature = user.bio.slice(0, 120);
    }
    if (!cached.meta['account-profile']?.dob && user.dob) {
      currentState['account-profile'].dob = user.dob;
    }
  }

  if (!cached.meta.advanced?.language) {
    let activeDeviceLang: Language | null = null;
    try {
      const stored = localStorage.getItem('kurotube_lang');
      if (isSupportedLanguage(stored)) activeDeviceLang = stored;
    } catch {}
    const seededLang =
      activeDeviceLang ||
      (isSupportedLanguage(user?.preferences?.language)
        ? user.preferences.language
        : null);
    if (seededLang) {
      currentState.advanced.language = seededLang;
      currentMeta.advanced = {
        ...(currentMeta.advanced || {}),
        language: { updatedAt: 1 },
      };
      persistCachedState(currentUid, currentState, currentMeta);
    }
  }

  applyVisualTokensToDocument(currentState.advanced, currentState.playback);
  syncSharedStoresFromGroup('advanced', currentState.advanced);
  syncSharedStoresFromGroup('time-management', currentState['time-management']);
  runtimeStatus = {
    ...runtimeStatus,
    uid: userId,
    isLoading: Boolean(userId),
    queuedCount: readOfflineQueue().length,
  };
  notifyAll();

  if (userId) {
    try {
      const existing = await dataService.queryDocuments<SettingsDocumentEnvelope>('user_settings', {
        filters: [{ field: 'uid', op: '==', value: userId }],
        limit: 30,
      });
      for (const doc of existing.docs) {
        mergeIncomingEnvelope(doc);
      }
      attachLiveSettingsSubscription(userId);
      await flushOfflineSettingsQueue();
    } catch (err) {
      logger.warn('settingsService', 'Initial settings load fell back to cache', { err });
    } finally {
      runtimeStatus = { ...runtimeStatus, isLoading: false };
      notifyAll();
    }
  }
}

export function initSettingsService(): void {
  if (initialized) return;
  initialized = true;

  const initialUser = authService.getCurrentUser();
  void handleAuthUserChange(initialUser?.id || null);

  authService.onAuthStateChanged((user) => {
    void handleAuthUserChange(user?.id || null);
  });

  if (typeof BroadcastChannel !== 'undefined') {
    try {
      if (!broadcastChannel) {
        broadcastChannel = new BroadcastChannel(SETTINGS_BROADCAST_CHANNEL);
        (broadcastChannel as unknown as { unref?: () => void }).unref?.();
      }
      broadcastChannel.onmessage = (ev: MessageEvent) => {
        const msg = ev?.data;
        if (!msg || msg.type !== 'settings_patch') return;
        if ((msg.uid || null) !== (currentUid || null)) return;
        if (msg.groupId === 'device') {
          currentState = {
            ...currentState,
            device: sanitizeGroupWithDefaults('device', msg.data),
          };
          notifyAll();
          return;
        }
        const env: SettingsDocumentEnvelope = {
          id: `${msg.uid || 'guest'}_${msg.groupId}`,
          uid: msg.uid || 'guest',
          groupId: msg.groupId,
          schemaVersion: SETTINGS_SCHEMA_VERSION,
          data: msg.data || {},
          _meta: msg.meta || {},
          updatedAt: msg.updatedAt || new Date().toISOString(),
        };
        if (mergeIncomingEnvelope(env)) {
          notifyAll();
        }
      };
    } catch (err) {
      logger.debug('settingsService', 'BroadcastChannel setup skipped', { err });
    }
  }

  if (typeof window !== 'undefined') {
    window.addEventListener?.('online', () => {
      void flushOfflineSettingsQueue();
    });
    window.addEventListener?.('storage', (ev: StorageEvent) => {
      if (!ev.key) return;
      if (ev.key === DEVICE_SETTINGS_KEY) {
        currentState = { ...currentState, device: loadDeviceLocalSettings() };
        notifyAll();
      } else if (ev.key === cacheKeyForUid(currentUid)) {
        const cached = loadCachedStateForUid(currentUid);
        currentState = cached.state;
        currentMeta = cached.meta;
        applyVisualTokensToDocument(currentState.advanced, currentState.playback);
        syncSharedStoresFromGroup('advanced', currentState.advanced);
        notifyAll();
      }
    });
  }
}

export function getCachedUserSettings(): FullUserSettingsState {
  if (!initialized) {
    initSettingsService();
  }
  return currentState;
}

function parseHHMMToMinutes(raw: string | undefined, fallbackMinutes: number): number {
  if (!raw || typeof raw !== 'string') return fallbackMinutes;
  const parts = raw.trim().split(':');
  if (parts.length !== 2) return fallbackMinutes;
  const hh = Number(parts[0]);
  const mm = Number(parts[1]);
  if (!Number.isFinite(hh) || !Number.isFinite(mm)) return fallbackMinutes;
  if (hh < 0 || hh > 23 || mm < 0 || mm > 59) return fallbackMinutes;
  return hh * 60 + mm;
}

export function isWithinQuietHoursWindow(
  startHHMM: string | undefined,
  endHHMM: string | undefined,
  now: Date = new Date()
): boolean {
  const startMin = parseHHMMToMinutes(startHHMM, 22 * 60);
  const endMin = parseHHMMToMinutes(endHHMM, 7 * 60);
  if (startMin === endMin) return false;
  const currentMin = now.getHours() * 60 + now.getMinutes();
  if (startMin < endMin) {
    return currentMin >= startMin && currentMin < endMin;
  }
  return currentMin >= startMin || currentMin < endMin;
}

export function isNotificationSoundMuted(
  settings: FullUserSettingsState = currentState,
  isSecurityAlert: boolean = false,
  _now: Date = new Date()
): boolean {
  if (settings.notification.disableSoundsAndVibrations) return true;
  if (isSecurityAlert && settings.notification.accountSecurityNotification) return false;
  if (settings.notification.doNotDisturb) return true;
  return false;
}

export function shouldTriggerScheduledDigestNow(
  settings: FullUserSettingsState = currentState,
  lastRunDateKey: string | null = null,
  now: Date = new Date()
): { due: boolean; dateKey: string } {
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  const dateKey = `${yyyy}-${mm}-${dd}`;

  if (!settings.notification.scheduledDigest || settings.notification.doNotDisturb) {
    return { due: false, dateKey };
  }
  if (lastRunDateKey === dateKey) {
    return { due: false, dateKey };
  }
  const targetMinutes = parseHHMMToMinutes(settings.notification.scheduledDigestTime, 19 * 60);
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  return {
    due: currentMinutes >= targetMinutes,
    dateKey,
  };
}

export function getSettingsSnapshot(): {
  state: FullUserSettingsState;
  status: SettingsRuntimeStatus;
} {
  if (!initialized) {
    initSettingsService();
  }
  return {
    state: currentState,
    status: runtimeStatus,
  };
}

export async function updateSettingsGroup<K extends SettingsGroupId>(
  groupId: K,
  patch: Partial<FullUserSettingsState[K]>,
  options?: { immediateFlush?: boolean }
): Promise<{ ok: boolean; error?: string }> {
  if (!initialized) initSettingsService();

  const validation = validateGroupPayload(groupId, patch as Record<string, any>);
  if (!validation.valid) {
    return { ok: false, error: validation.error || 'Invalid value' };
  }

  const nowMs = Date.now();
  const nextGroup = sanitizeGroupWithDefaults(groupId, {
    ...(currentState[groupId] as Record<string, any>),
    ...(patch as Record<string, any>),
  } as Partial<FullUserSettingsState[K]>);

  currentState = {
    ...currentState,
    [groupId]: nextGroup,
  };

  if (groupId === 'device') {
    saveDeviceLocalSettings(nextGroup as FullUserSettingsState['device']);
    runtimeStatus = {
      ...runtimeStatus,
      syncStatus: 'saved',
      lastSavedAt: new Date(nowMs).toISOString(),
    };
    notifyAll();
    return { ok: true };
  }

  const metaForGroup = { ...(currentMeta[groupId] || {}) };
  const patchMeta: FieldMetaMap = {};
  for (const key of Object.keys(patch as Record<string, any>)) {
    metaForGroup[key] = { updatedAt: nowMs };
    patchMeta[key] = { updatedAt: nowMs };
  }
  currentMeta = { ...currentMeta, [groupId]: metaForGroup };
  persistCachedState(currentUid, currentState, currentMeta);

  syncSharedStoresFromGroup(groupId, nextGroup as Record<string, any>);
  if (groupId === 'advanced') {
    applyVisualTokensToDocument(currentState.advanced, currentState.playback);
  } else if (groupId === 'playback') {
    applyPlaybackVisualFilters(currentState.playback);
  }
  postCrossTabSettingsPatch(currentUid, groupId, nextGroup as Record<string, any>, metaForGroup);

  const activeUid = getActiveUid();
  if (!activeUid) {
    runtimeStatus = {
      ...runtimeStatus,
      syncStatus: 'saved',
      lastSavedAt: new Date(nowMs).toISOString(),
      lastError: null,
    };
    notifyAll();
    return { ok: true };
  }

  const accGroupId = groupId as Exclude<SettingsGroupId, 'device'>;
  const existingPending = pendingPatches.get(accGroupId);
  if (existingPending?.timer) {
    clearTimeout(existingPending.timer);
  }

  const mergedPatch = { ...(existingPending?.patch || {}), ...(patch as Record<string, any>) };
  const mergedFieldMeta = { ...(existingPending?.fieldMeta || {}), ...patchMeta };

  runtimeStatus = { ...runtimeStatus, syncStatus: 'syncing', lastError: null };
  notifyAll();

  const executeWrite = async () => {
    pendingPatches.delete(accGroupId);
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      enqueueOfflineWrite({
        uid: activeUid,
        groupId: accGroupId,
        patch: mergedPatch,
        fieldMeta: mergedFieldMeta,
        queuedAt: Date.now(),
      });
      return;
    }

    try {
      await writeGroupToDataService(activeUid, accGroupId, mergedPatch, mergedFieldMeta);
      runtimeStatus = {
        ...runtimeStatus,
        syncStatus: 'saved',
        lastSavedAt: new Date().toISOString(),
        lastError: null,
      };
    } catch (err: any) {
      const msg = err instanceof Error ? err.message : 'Failed syncing settings';
      // Validation or permission errors should fail visibly, while transient failures queue offline
      if (err?.name === 'PolicyViolationError') {
        runtimeStatus = { ...runtimeStatus, syncStatus: 'error', lastError: msg };
      } else {
        enqueueOfflineWrite({
          uid: activeUid,
          groupId: accGroupId,
          patch: mergedPatch,
          fieldMeta: mergedFieldMeta,
          queuedAt: Date.now(),
        });
      }
    }
    notifyAll();
  };

  if (options?.immediateFlush) {
    await executeWrite();
  } else {
    const timer = setTimeout(() => {
      void executeWrite();
    }, 500);
    pendingPatches.set(accGroupId, {
      uid: activeUid,
      patch: mergedPatch,
      fieldMeta: mergedFieldMeta,
      timer,
    });
  }

  return { ok: true };
}

export async function resetSettingsCategory(
  groupId: Exclude<SettingsGroupId, 'device'>,
  options?: { immediateFlush?: boolean }
): Promise<void> {
  const defaults = deepClone(DEFAULT_SETTINGS_STATE[groupId]);
  await updateSettingsGroup(groupId, defaults as any, {
    immediateFlush: options?.immediateFlush ?? true,
  });
}

export async function flushPendingSettingsWrites(): Promise<void> {
  const entries = Array.from(pendingPatches.entries());
  for (const [gId, pending] of entries) {
    if (pending.timer) {
      clearTimeout(pending.timer);
    }
    pendingPatches.delete(gId);
    await writeGroupToDataService(pending.uid, gId, pending.patch, pending.fieldMeta).catch((err) => {
      enqueueOfflineWrite({
        uid: pending.uid,
        groupId: gId,
        patch: pending.patch,
        fieldMeta: pending.fieldMeta,
        queuedAt: Date.now(),
      });
      logger.warn('settingsService', 'Flush deferred to offline queue', { gId, err });
    });
  }
  runtimeStatus = {
    ...runtimeStatus,
    syncStatus: readOfflineQueue().length > 0 ? 'offline_queued' : 'saved',
    lastSavedAt: new Date().toISOString(),
  };
  notifyAll();
}

export function subscribeSettingsState(cb: () => void): () => void {
  if (!initialized) initSettingsService();
  stateListeners.add(cb);
  return () => stateListeners.delete(cb);
}

export function useSettingsState(): {
  settings: FullUserSettingsState;
  status: SettingsRuntimeStatus;
} {
  const [, setTick] = useState(0);
  useEffect(() => {
    const unsub = subscribeSettingsState(() => setTick((t) => t + 1));
    return unsub;
  }, []);
  return {
    settings: currentState,
    status: runtimeStatus,
  };
}

// =========================================================================
// Playback Quality & Network Environment Resolution (A-LINK-03, A-LINK-05)
// =========================================================================

export interface NetworkEnvironmentInfo {
  connectionApiSupported: boolean;
  isMeteredCellular: boolean;
  isWifiOrUnmetered: boolean;
  saveData: boolean;
  effectiveType: string | null;
}

export function getNetworkEnvironmentInfo(): NetworkEnvironmentInfo {
  const nav = typeof navigator !== 'undefined' ? (navigator as any) : null;
  const conn = nav?.connection || nav?.mozConnection || nav?.webkitConnection;
  if (!conn) {
    // Graceful fallback when Network Information API is unsupported (e.g. Firefox / desktop Safari)
    return {
      connectionApiSupported: false,
      isMeteredCellular: false,
      isWifiOrUnmetered: true,
      saveData: false,
      effectiveType: null,
    };
  }

  const type = String(conn.type || '').toLowerCase();
  const effectiveType = String(conn.effectiveType || '').toLowerCase() || null;
  const isCellular = type === 'cellular' || effectiveType === '2g' || effectiveType === '3g' || effectiveType === 'slow-2g';
  return {
    connectionApiSupported: true,
    isMeteredCellular: isCellular,
    isWifiOrUnmetered: !isCellular,
    saveData: Boolean(conn.saveData),
    effectiveType,
  };
}

export function resolveEffectivePlaybackQuality(
  settings: FullUserSettingsState = currentState,
  network: NetworkEnvironmentInfo = getNetworkEnvironmentInfo()
): {
  maxResolutionPx: number;
  modeLabel: string;
  shouldPromptBeforePlay: boolean;
  mutedFeedPreviewOnly: boolean;
  appliedCaps: string[];
} {
  const caps: string[] = [];
  let maxRes = 2160;

  const qualityMode = network.isMeteredCellular
    ? settings.quality.mobileNetworkQuality
    : settings.quality.wifiQuality;

  if (qualityMode === 'data_saver') {
    maxRes = Math.min(maxRes, 480);
    caps.push(`Quality (${network.isMeteredCellular ? 'mobile' : 'wifi'}): 480p`);
  } else if (qualityMode === 'auto' && network.isMeteredCellular) {
    maxRes = Math.min(maxRes, 720);
    caps.push('Auto cellular: 720p');
  }

  if (settings['data-saving'].dataSavingMode) {
    maxRes = Math.min(maxRes, 480);
    caps.push('Data Saving Mode: 480p');
  }

  if (settings['data-saving'].reduceVideoQuality) {
    maxRes = Math.min(maxRes, 360);
    caps.push('Reduce Video Quality: 360p');
  }

  return {
    maxResolutionPx: maxRes,
    modeLabel: maxRes <= 480 ? `${maxRes}p (Saver)` : qualityMode === 'higher' ? 'High' : 'Auto',
    shouldPromptBeforePlay: Boolean(
      settings['data-saving'].selectQualityForEveryVideo && network.isMeteredCellular
    ),
    mutedFeedPreviewOnly: Boolean(
      settings['data-saving'].mutedPlaybackIfFeedsOverWifiOnly && network.isMeteredCellular
    ),
    appliedCaps: caps,
  };
}

export function resolveEffectiveDownloadQuality(
  settings: FullUserSettingsState = currentState
): number {
  let target = Number(settings.downloads.downloadQuality || 720);
  if (settings['data-saving'].dataSavingMode || settings['data-saving'].reduceDownloadQuality) {
    target = Math.min(target, 480);
  }
  if (settings['data-saving'].reduceSmartDownloadQuality) {
    target = Math.min(target, 360);
  }
  return target;
}

export function maybeUpgradeToHttps(
  url: string,
  httpsEnabled: boolean = currentState.playback.httpsPlaybackEnabled
): string {
  if (!url || !httpsEnabled) return url;
  if (!url.startsWith('http://')) return url;
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.toLowerCase();
    const isLocalOrLan =
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '::1' ||
      host.startsWith('10.') ||
      host.startsWith('192.168.') ||
      /^172\.(1[6-9]|2\d|3[01])\./.test(host);
    if (isLocalOrLan) return url;
    parsed.protocol = 'https:';
    return parsed.toString();
  } catch {
    return url;
  }
}

export function resolveImageCompressionOptions(
  baseMaxWidth: number,
  baseMaxHeight: number,
  baseQuality: number = 0.82,
  settings: FullUserSettingsState = currentState,
  network: NetworkEnvironmentInfo = getNetworkEnvironmentInfo()
): { maxWidth: number; maxHeight: number; quality: number } {
  const mode = settings['other-settings']?.defaultImageQuality || 'high';
  const lowBandwidth =
    network.isMeteredCellular ||
    network.saveData ||
    Boolean(settings['data-saving']?.dataSavingMode);

  if (mode === 'normal' || (mode === 'auto' && lowBandwidth)) {
    const scale = mode === 'auto' ? 0.75 : 0.85;
    const capWidth = mode === 'auto' ? Math.min(baseMaxWidth, 960) : baseMaxWidth;
    const capHeight = mode === 'auto' ? Math.min(baseMaxHeight, 960) : baseMaxHeight;
    return {
      maxWidth: Math.max(120, Math.round(capWidth * scale)),
      maxHeight: Math.max(120, Math.round(capHeight * scale)),
      quality: mode === 'auto' ? Math.min(baseQuality, 0.65) : Math.min(baseQuality, 0.72),
    };
  }
  return {
    maxWidth: baseMaxWidth,
    maxHeight: baseMaxHeight,
    quality: baseQuality,
  };
}

// =========================================================================
// Device Storage & Cache Reclamation (S05-01, S09-06)
// =========================================================================

export interface DeviceStorageSummary {
  internalTotalBytes: number;
  internalUsedBytes: number;
  internalFreeBytes: number;
  hasSdCard: boolean;
  sdTotalBytes: number;
  sdUsedBytes: number;
  sdFreeBytes: number;
  reclaimableCacheBytes: number;
  source: 'android_native' | 'browser_storage_estimate' | 'fallback';
}

export async function getDeviceStorageSummary(): Promise<DeviceStorageSummary> {
  let reclaimable = 0;
  try {
    if (typeof localStorage !== 'undefined') {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i) || '';
        if (k.startsWith('kurotube_guest_') || k.includes('feedback_log') || k.includes('temp_')) {
          reclaimable += (localStorage.getItem(k) || '').length * 2;
        }
      }
    }
    const blobs = await idbGetAll<{ size?: number; path?: string }>('blobs').catch(() => []);
    for (const b of blobs) {
      if (b.path && b.path.startsWith('/temp/')) {
        reclaimable += Number(b.size || 0);
      }
    }
    if (typeof caches !== 'undefined') {
      const names = await caches.keys().catch(() => []);
      for (const name of names) {
        if (!name.includes('downloads') && !name.includes('offline')) {
          reclaimable += 1_500_000;
        }
      }
    }
  } catch (err) {
    logger.debug('settingsService', 'Reclaimable cache estimate partial', { err });
  }

  // Prefer native Android storage bridge if present
  try {
    const bridge = (window as any)?.AndroidPermission;
    if (bridge && typeof bridge.getStorageSummaryJson === 'function') {
      const parsed = JSON.parse(bridge.getStorageSummaryJson());
      if (parsed && Number(parsed.internalTotalBytes) > 0) {
        return {
          internalTotalBytes: Number(parsed.internalTotalBytes),
          internalUsedBytes: Math.max(0, Number(parsed.internalTotalBytes) - Number(parsed.internalFreeBytes || 0)),
          internalFreeBytes: Number(parsed.internalFreeBytes || 0),
          hasSdCard: Boolean(parsed.hasSdCard),
          sdTotalBytes: Number(parsed.sdTotalBytes || 0),
          sdUsedBytes: Math.max(0, Number(parsed.sdTotalBytes || 0) - Number(parsed.sdFreeBytes || 0)),
          sdFreeBytes: Number(parsed.sdFreeBytes || 0),
          reclaimableCacheBytes: reclaimable,
          source: 'android_native',
        };
      }
    }
  } catch (err) {
    logger.debug('settingsService', 'Android storage bridge fallback', { err });
  }

  if (typeof navigator !== 'undefined' && navigator.storage?.estimate) {
    try {
      const est = await navigator.storage.estimate();
      const quota = Math.max(est.quota || 0, est.usage || 0, 1024 * 1024 * 1024);
      const used = Math.max(0, est.usage || 0);
      return {
        internalTotalBytes: quota,
        internalUsedBytes: used,
        internalFreeBytes: Math.max(0, quota - used),
        hasSdCard: false,
        sdTotalBytes: 0,
        sdUsedBytes: 0,
        sdFreeBytes: 0,
        reclaimableCacheBytes: reclaimable,
        source: 'browser_storage_estimate',
      };
    } catch (err) {
      logger.warn('settingsService', 'navigator.storage.estimate failed', { err });
    }
  }

  const fallbackQuota = 32 * 1024 * 1024 * 1024;
  return {
    internalTotalBytes: fallbackQuota,
    internalUsedBytes: reclaimable,
    internalFreeBytes: fallbackQuota - reclaimable,
    hasSdCard: false,
    sdTotalBytes: 0,
    sdUsedBytes: 0,
    sdFreeBytes: 0,
    reclaimableCacheBytes: reclaimable,
    source: 'fallback',
  };
}

export async function clearAppCacheSpace(): Promise<{ freedBytes: number }> {
  let freed = 0;
  if (typeof localStorage !== 'undefined') {
    const keysToRemove: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i) || '';
      if (k.startsWith('kurotube_guest_') || k.includes('playback_feedback_log')) {
        freed += (localStorage.getItem(k) || '').length * 2;
        keysToRemove.push(k);
      }
    }
    keysToRemove.forEach((k) => localStorage.removeItem(k));
  }

  await idbDeleteWhere<{ id: string; path?: string; size?: number }>(
    'blobs',
    (b) => Boolean(b.path && b.path.startsWith('/temp/')),
    'id'
  )
    .then((count) => {
      freed += count * 51200;
    })
    .catch((err) => logger.debug('settingsService', 'Blob temp prune skipped', { err }));

  if (typeof caches !== 'undefined') {
    const names = await caches.keys().catch(() => []);
    for (const name of names) {
      if (!name.includes('downloads') && !name.includes('offline') && !name.includes('shell')) {
        await caches.delete(name).catch(() => false);
        freed += 1_500_000;
      }
    }
  }

  await updateSettingsGroup('device', {
    lastCacheClearedAt: new Date().toISOString(),
    lastCacheFreedBytes: freed,
  });

  return { freedBytes: freed };
}

// =========================================================================
// Anti-Harassment & Smart Message Filter Enforcement (S04-02 .. S04-09)
// =========================================================================

export function evaluateSmartMessageFilter(
  text: string,
  settings: Partial<FullUserSettingsState['message-settings']> = currentState['message-settings']
): { filtered: boolean; reason: string } {
  const lower = (text || '').toLowerCase();
  if (settings.blocklistKeywordsEnabled !== false) {
    const keywords = settings.blocklistKeywords || DEFAULT_MESSAGE_BLOCKLIST_KEYWORDS;
    for (const kw of keywords) {
      const trimmed = kw.trim().toLowerCase();
      if (trimmed && lower.includes(trimmed)) {
        return { filtered: true, reason: `Blocked keyword matched: ${trimmed}` };
      }
    }
  }
  if (settings.directMessagesSmartFilter !== false) {
    const suspiciousUrlCount = (lower.match(/https?:\/\//g) || []).length;
    if (suspiciousUrlCount >= 3 || /free\s+nitro|claim\s+airdrop|verify\s+seed\s+phrase/.test(lower)) {
      return { filtered: true, reason: 'Matched smart spam/phishing filter' };
    }
  }
  return { filtered: false, reason: '' };
}

export async function getMessageSettingsForUid(
  targetUid: string
): Promise<Partial<FullUserSettingsState['message-settings']> | null> {
  if (!targetUid) return null;
  if (targetUid === currentUid) {
    return currentState['message-settings'];
  }
  const doc = await idbGet<SettingsDocumentEnvelope<FullUserSettingsState['message-settings']>>(
    'user_settings',
    `${targetUid}_message-settings`
  ).catch(() => null);
  return doc?.data || null;
}

export async function checkInteractionAgainstRecipientPolicy(params: {
  targetUid: string;
  actorUid: string | null;
  action: AntiHarassmentAction;
}): Promise<AntiHarassmentCheckResult> {
  const { targetUid, actorUid, action } = params;
  if (!targetUid || (actorUid && actorUid === targetUid)) {
    return { allowed: true, reasonCode: 'self', messageEn: '', messageId: '' };
  }

  const [targetSettings, blocks, subs] = await Promise.all([
    getMessageSettingsForUid(targetUid),
    idbGetAll<{ ownerUid: string; blockedUid: string }>('user_blocks').catch(() => []),
    idbGetAll<{ subscriberId: string; ownerUid?: string; channelId?: string }>('subscriptions').catch(() => []),
  ]);

  const isActorBlockedByTarget = Boolean(
    actorUid && blocks.some((b) => b.ownerUid === targetUid && b.blockedUid === actorUid)
  );
  // Check whether target follows actor (followed users setting controls who can interact)
  const actorFollowsTarget = Boolean(
    actorUid &&
      subs.some(
        (s) =>
          (s.subscriberId === targetUid && (s.ownerUid === actorUid || s.channelId === actorUid)) ||
          (s.subscriberId === actorUid && (s.ownerUid === targetUid || s.channelId === targetUid))
      )
  );

  return checkAntiHarassmentPermission({
    targetUid,
    actorUid,
    action,
    actorFollowsTarget,
    isActorBlockedByTarget,
    targetSettings,
  });
}

// =========================================================================
// Feedback Submission (S12-04 -> `feedback` collection)
// =========================================================================

export interface FeedbackDoc {
  id: string;
  uid: string;
  authorName: string;
  category: 'bug' | 'feature' | 'playback' | 'accessibility' | 'safety' | 'other';
  subject: string;
  message: string;
  contactEmail?: string;
  screenshotDataUrl?: string;
  diagnosticsSummary?: string;
  appVersion: string;
  routePath: string;
  status: 'open' | 'reviewed' | 'resolved';
  createdAt: string;
}

export async function submitUserFeedback(input: {
  category: FeedbackDoc['category'];
  subject: string;
  message: string;
  contactEmail?: string;
  screenshotDataUrl?: string;
  diagnosticsSummary?: string;
}): Promise<FeedbackDoc> {
  const user = authService.getCurrentUser();
  const payload: Omit<FeedbackDoc, 'id'> = {
    uid: user?.id || 'guest',
    authorName: user?.displayName || 'Guest',
    category: input.category,
    subject: input.subject.trim().slice(0, 120),
    message: input.message.trim().slice(0, 4000),
    contactEmail: input.contactEmail?.trim().slice(0, 120),
    screenshotDataUrl: input.screenshotDataUrl?.slice(0, 600_000),
    diagnosticsSummary: input.diagnosticsSummary?.trim().slice(0, 2000),
    appVersion: '1.1.8+Stable.202611292200',
    routePath: typeof window !== 'undefined' ? window.location.hash || '#/' : '#/',
    status: 'open',
    createdAt: new Date().toISOString(),
  };

  const id = await dataService.createDocument<FeedbackDoc>('feedback', payload);
  await updateSettingsGroup('help-and-policy', {
    lastFeedbackSubmittedAt: payload.createdAt,
  }).catch((err) => logger.warn('settingsService', 'Could not update lastFeedbackSubmittedAt', { err }));
  return { id, ...payload };
}

export async function getNotificationSettingsForUid(
  targetUid: string
): Promise<FullUserSettingsState['notification']> {
  if (targetUid && targetUid === currentUid) {
    return currentState.notification;
  }
  const doc = await idbGet<SettingsDocumentEnvelope<FullUserSettingsState['notification']>>(
    'user_settings',
    `${targetUid}_notification`
  ).catch(() => null);
  return sanitizeGroupWithDefaults('notification', doc?.data);
}

export type NotificationCategoryKey =
  | 'interaction'
  | 'followedCreatorsUpdates'
  | 'potentiallyInterestingContent'
  | 'scheduledDigest'
  | 'subscriptions'
  | 'animeDramaUpdates'
  | 'seriesUpdates'
  | 'searchContentUpdates'
  | 'otherSubscriptionReminders'
  | 'recommendedVideos'
  | 'recommendedWaysToCreate'
  | 'activityOnMyChannel'
  | 'activityOnMyComments'
  | 'promotionalContentAndOffers'
  | 'mentions'
  | 'productUpdates'
  | 'watchOnTv'
  | 'nowPlaying'
  | 'othersReusingMyContent'
  | 'uploadServiceNotifications'
  | 'valueAddedServiceNotifications'
  | 'newBadgesNotification'
  | 'postSuggestions'
  | 'otherNotifications'
  | 'accountSecurity'
  | 'dm'
  | 'comment'
  | 'reply_mention'
  | 'like'
  | 'new_follower';

export async function shouldDeliverNotificationCategory(params: {
  recipientUid: string;
  category: NotificationCategoryKey;
  actorUid?: string | null;
}): Promise<{ deliver: boolean; silentSound: boolean; showTopBanner: boolean; reason?: string }> {
  const { recipientUid, category, actorUid } = params;
  if (!recipientUid) {
    return { deliver: false, silentSound: true, showTopBanner: false, reason: 'no_recipient' };
  }
  const notif = await getNotificationSettingsForUid(recipientUid);
  const silentSound = Boolean(notif.disableSoundsAndVibrations || notif.doNotDisturb);
  const showTopBanner = Boolean(notif.inAppTopBannerReminder && !notif.doNotDisturb);

  // S03-23 Security alert ALWAYS bypasses S03-02 Do Not Disturb unless user explicitly turned S03-23 OFF
  if (category === 'accountSecurity') {
    if (!notif.accountSecurityNotification) {
      return { deliver: false, silentSound: true, showTopBanner: false, reason: 'security_disabled' };
    }
    return { deliver: true, silentSound: false, showTopBanner: true };
  }

  // S03-02 DND silences/defers non-security proactive pushes
  if (
    notif.doNotDisturb &&
    (category === 'recommendedVideos' ||
      category === 'recommendedWaysToCreate' ||
      category === 'promotionalContentAndOffers' ||
      category === 'postSuggestions' ||
      category === 'potentiallyInterestingContent')
  ) {
    return { deliver: false, silentSound: true, showTopBanner: false, reason: 'dnd_active' };
  }

  // Message-specific rules (S04)
  if (category === 'dm') {
    const msg = await getMessageSettingsForUid(recipientUid);
    if (msg && msg.messageNotifications === false) {
      return { deliver: false, silentSound: true, showTopBanner: false, reason: 'dm_notif_off' };
    }
    return { deliver: true, silentSound, showTopBanner };
  }

  if (category === 'comment') {
    if (!notif.interactionNotification || !notif.interactionComment || !notif.activityOnMyComments) {
      return { deliver: false, silentSound: true, showTopBanner: false, reason: 'interaction_or_comment_off' };
    }
    if (actorUid) {
      const check = await checkInteractionAgainstRecipientPolicy({
        targetUid: recipientUid,
        actorUid,
        action: 'comment',
      });
      if (!check.allowed) {
        return { deliver: false, silentSound: true, showTopBanner: false, reason: check.reasonCode };
      }
    }
    return { deliver: true, silentSound, showTopBanner };
  }

  if (category === 'reply_mention') {
    if (!notif.interactionNotification || !notif.interactionMention || !notif.mentions) {
      return { deliver: false, silentSound: true, showTopBanner: false, reason: 'interaction_or_mention_off' };
    }
    if (actorUid) {
      const check = await checkInteractionAgainstRecipientPolicy({
        targetUid: recipientUid,
        actorUid,
        action: 'reply_mention',
      });
      if (!check.allowed) {
        return { deliver: false, silentSound: true, showTopBanner: false, reason: check.reasonCode };
      }
    }
    return { deliver: true, silentSound, showTopBanner };
  }

  if (category === 'like') {
    if (!notif.interactionNotification || !notif.interactionLike) {
      return { deliver: false, silentSound: true, showTopBanner: false, reason: 'interaction_off' };
    }
    if (actorUid) {
      const check = await checkInteractionAgainstRecipientPolicy({
        targetUid: recipientUid,
        actorUid,
        action: 'like',
      });
      if (!check.allowed) {
        return { deliver: false, silentSound: true, showTopBanner: false, reason: check.reasonCode };
      }
    }
    return { deliver: true, silentSound, showTopBanner };
  }

  if (category === 'new_follower') {
    const msg = await getMessageSettingsForUid(recipientUid);
    if (msg?.newFollowers === 'never') {
      return { deliver: false, silentSound: true, showTopBanner: false, reason: 'follower_notif_never' };
    }
    return { deliver: true, silentSound, showTopBanner };
  }

  const keyMap: Record<string, keyof FullUserSettingsState['notification']> = {
    interaction: 'interactionNotification',
    followedCreatorsUpdates: 'followedCreatorsUpdates',
    potentiallyInterestingContent: 'potentiallyInterestingContent',
    scheduledDigest: 'scheduledDigest',
    subscriptions: 'subscriptions',
    animeDramaUpdates: 'animeDramaUpdates',
    seriesUpdates: 'seriesUpdates',
    searchContentUpdates: 'searchContentUpdates',
    otherSubscriptionReminders: 'otherSubscriptionReminders',
    recommendedVideos: 'recommendedVideos',
    recommendedWaysToCreate: 'recommendedWaysToCreate',
    activityOnMyChannel: 'activityOnMyChannel',
    activityOnMyComments: 'activityOnMyComments',
    promotionalContentAndOffers: 'promotionalContentAndOffers',
    mentions: 'mentions',
    productUpdates: 'productUpdates',
    watchOnTv: 'watchOnTv',
    nowPlaying: 'nowPlaying',
    othersReusingMyContent: 'othersReusingMyContent',
    uploadServiceNotifications: 'uploadServiceNotifications',
    valueAddedServiceNotifications: 'valueAddedServiceNotifications',
    newBadgesNotification: 'newBadgesNotification',
    postSuggestions: 'postSuggestions',
    otherNotifications: 'otherNotifications',
  };

  const prop = keyMap[category];
  if (prop && notif[prop] === false) {
    return { deliver: false, silentSound: true, showTopBanner: false, reason: `disabled_${prop}` };
  }

  return { deliver: true, silentSound, showTopBanner };
}

export function getChecklistItemMeta(id: string): ChecklistSettingItem | undefined {
  return CHECKLIST_ID_TO_META.get(id);
}
