import { authService, dataService } from './index';
import { ChannelDoc } from '../types';
import { lt } from '../i18n/langHelper';

export type SubscriptionNotificationLevel = 'all' | 'personalized' | 'none';

export interface SubscriptionCategory {
  id: string;
  title: string;
  privacy: 'public' | 'private';
  channelIds: string[];
  createdAt: string;
  updatedAt: string;
}

const CAT_STORAGE_PREFIX = 'kurotube_sub_categories_v1_';
const NOTIF_STORAGE_PREFIX = 'kurotube_sub_notif_v1_';
export const SUB_CATEGORIES_UPDATED_EVENT = 'kurotube:sub-categories-updated';

function resolveUid(explicitUid?: string): string {
  return explicitUid || authService.getCurrentUser()?.id || 'guest';
}

function readJson<T>(key: string, fallback: T): T {
  if (typeof localStorage === 'undefined') return fallback;
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown): void {
  if (typeof localStorage === 'undefined') return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore quota errors
  }
}

function emitCategoriesUpdated(): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent(SUB_CATEGORIES_UPDATED_EVENT));
}

export function getSubscriptionCategories(uid?: string): SubscriptionCategory[] {
  const key = `${CAT_STORAGE_PREFIX}${resolveUid(uid)}`;
  const list = readJson<SubscriptionCategory[]>(key, []);
  return Array.isArray(list) ? list : [];
}

export function saveSubscriptionCategory(
  input: {
    id?: string;
    title: string;
    privacy: 'public' | 'private';
    channelIds: string[];
  },
  uid?: string
): SubscriptionCategory {
  const cleanTitle = input.title.trim();
  if (!cleanTitle) {
    throw new Error(lt('Category name cannot be empty.', 'Nama kategori tidak boleh kosong.'));
  }
  const activeUid = resolveUid(uid);
  const key = `${CAT_STORAGE_PREFIX}${activeUid}`;
  const current = getSubscriptionCategories(activeUid);
  const now = new Date().toISOString();
  const uniqueIds = Array.from(new Set(input.channelIds.filter(Boolean)));

  const existing = input.id ? current.find((c) => c.id === input.id) : null;
  const saved: SubscriptionCategory = existing
    ? {
        ...existing,
        title: cleanTitle,
        privacy: input.privacy,
        channelIds: uniqueIds,
        updatedAt: now,
      }
    : {
        id: `subcat_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
        title: cleanTitle,
        privacy: input.privacy,
        channelIds: uniqueIds,
        createdAt: now,
        updatedAt: now,
      };

  const next = existing
    ? current.map((c) => (c.id === saved.id ? saved : c))
    : [saved, ...current];

  writeJson(key, next);
  emitCategoriesUpdated();
  return saved;
}

export function deleteSubscriptionCategory(categoryId: string, uid?: string): void {
  const activeUid = resolveUid(uid);
  const key = `${CAT_STORAGE_PREFIX}${activeUid}`;
  const current = getSubscriptionCategories(activeUid);
  writeJson(
    key,
    current.filter((c) => c.id !== categoryId)
  );
  emitCategoriesUpdated();
}

export function setChannelCategoryMembership(
  channelId: string,
  selectedCategoryIds: string[],
  uid?: string
): SubscriptionCategory[] {
  const activeUid = resolveUid(uid);
  const key = `${CAT_STORAGE_PREFIX}${activeUid}`;
  const selectedSet = new Set(selectedCategoryIds);
  const now = new Date().toISOString();
  const current = getSubscriptionCategories(activeUid);
  const next = current.map((cat) => {
    const has = cat.channelIds.includes(channelId);
    const shouldHave = selectedSet.has(cat.id);
    if (has === shouldHave) return cat;
    const channelIds = shouldHave
      ? [...cat.channelIds, channelId]
      : cat.channelIds.filter((id) => id !== channelId);
    return { ...cat, channelIds, updatedAt: now };
  });
  writeJson(key, next);
  emitCategoriesUpdated();
  return next;
}

export function getCachedChannelNotificationMap(
  uid?: string
): Record<string, SubscriptionNotificationLevel> {
  const key = `${NOTIF_STORAGE_PREFIX}${resolveUid(uid)}`;
  return readJson<Record<string, SubscriptionNotificationLevel>>(key, {});
}

export async function getChannelNotificationLevel(
  channelId: string,
  uid?: string
): Promise<SubscriptionNotificationLevel> {
  const activeUid = resolveUid(uid);
  const map = getCachedChannelNotificationMap(activeUid);
  if (map[channelId]) return map[channelId];
  const user = authService.getCurrentUser();
  if (user) {
    try {
      const subDoc = await dataService.getDocument<any>('subscriptions', `${user.id}_${channelId}`);
      const lvl = subDoc?.notificationLevel;
      if (lvl === 'all' || lvl === 'personalized' || lvl === 'none') {
        return lvl;
      }
    } catch {
      // ignore
    }
  }
  return 'all';
}

export async function setChannelNotificationLevel(
  channel: Pick<ChannelDoc, 'id' | 'title' | 'avatarUrl'>,
  level: SubscriptionNotificationLevel,
  uid?: string
): Promise<void> {
  const activeUid = resolveUid(uid);
  const key = `${NOTIF_STORAGE_PREFIX}${activeUid}`;
  const map = getCachedChannelNotificationMap(activeUid);
  map[channel.id] = level;
  writeJson(key, map);

  const user = authService.getCurrentUser();
  if (user) {
    const subId = `${user.id}_${channel.id}`;
    try {
      await dataService.setDocument('subscriptions', subId, {
        subscriberId: user.id,
        channelId: channel.id,
        channelTitle: channel.title,
        channelAvatar: channel.avatarUrl,
        notificationLevel: level,
        updatedAt: new Date().toISOString(),
      });
    } catch {
      // ignore if subscription doc isn't editable
    }
  }
}
