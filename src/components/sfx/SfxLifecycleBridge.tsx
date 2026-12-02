import React, { useEffect, useRef, useState } from 'react';
import { AchievementDoc, KuroMascotEvent, NotificationItem } from '../../types';
import { authService, AuthUser } from '../../services';
import { GAMIFICATION_UPDATED_EVENT } from '../../services/gamificationService';
import { subscribeConversationsForUser } from '../../services/socialService';
import { subscribeNotificationsForUser } from '../../services/videoService';
import {
  AchievementBatchItem,
  playFriendAcceptedSFX,
  soundManager,
} from '../../services/soundManager';
import { installGlobalSfxDelegation } from '../../services/sfxDelegation';
import { useAppStore } from '../../store/useAppStore';
import { useGamificationStore } from '../../store/useGamificationStore';
import { isNotificationSoundMuted } from '../../services/settingsService';

export const FRIEND_REQUEST_ACCEPTED_EVENT = 'kurotube:friend-request-accepted';

interface FriendRequestAcceptedEventDetail {
  requesterUid?: string;
  acceptedByUid?: string;
}

interface GamificationEventDetail {
  newlyUnlockedBadges?: AchievementDoc[];
  mascotEvents?: KuroMascotEvent[];
}

function isUserViewingNotificationTarget(item: NotificationItem): boolean {
  if (typeof window === 'undefined' || !item.targetUrl) return false;
  if (item.type !== 'dm') return false;
  const hash = window.location.hash || '';
  return hash === `#${item.targetUrl}` || hash.startsWith(`#${item.targetUrl}?`);
}

const SEEN_ACH_SFX_PREFIX = 'kurotube_seen_ach_sfx_v1_';

function loadPersistedSeenBadges(uid: string | null): Set<string> {
  const result = new Set<string>();
  try {
    if (typeof localStorage === 'undefined') return result;
    const raw = localStorage.getItem(`${SEEN_ACH_SFX_PREFIX}${uid || 'guest'}`);
    if (!raw) return result;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      for (const id of parsed) {
        if (typeof id === 'string' && id) result.add(id);
      }
    }
  } catch {
    // Ignore malformed or restricted storage
  }
  return result;
}

function savePersistedSeenBadges(uid: string | null, ids: Set<string>): void {
  try {
    if (typeof localStorage === 'undefined') return;
    localStorage.setItem(`${SEEN_ACH_SFX_PREFIX}${uid || 'guest'}`, JSON.stringify(Array.from(ids)));
  } catch {
    // Ignore storage quota errors
  }
}

export const SfxLifecycleBridge: React.FC = React.memo(() => {
  const storeNotifications = useAppStore((s) => s.notifications);
  const storeUnlockedAchievements = useGamificationStore((s) => s.unlockedAchievements);
  const gamificationLoading = useGamificationStore((s) => s.loading);
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(() => authService.getCurrentUser());

  const seenStoreNotifIdsRef = useRef<Set<string>>(new Set());
  const storeNotifHydratedRef = useRef(false);
  const seenUnlockBadgeIdsRef = useRef<Set<string>>(
    loadPersistedSeenBadges(authService.getCurrentUser()?.id ?? null)
  );
  const lastAuthUidRef = useRef<string | null>(currentUser?.id ?? null);
  const achStoreHydratedUidRef = useRef<string | null>(null);

  // 1. Initialize global sound manager & capture-phase UI delegation once
  useEffect(() => {
    void soundManager.init();
    const uninstallDelegation = installGlobalSfxDelegation();
    return () => {
      uninstallDelegation();
    };
  }, []);

  // 2. Track authenticated user for DB notifications & per-user badge unlock deduplication
  useEffect(() => {
    return authService.onAuthStateChanged((user) => {
      const nextUid = user?.id ?? null;
      if (lastAuthUidRef.current !== nextUid) {
        lastAuthUidRef.current = nextUid;
        achStoreHydratedUidRef.current = null;
        seenUnlockBadgeIdsRef.current = loadPersistedSeenBadges(nextUid);
      }
      setCurrentUser(user);
    });
  }, []);

  // 2b. Silently record already-unlocked achievements when initial store data loads for the user
  useEffect(() => {
    const uid = currentUser?.id ?? null;
    if (!uid || gamificationLoading) return;
    if (achStoreHydratedUidRef.current === uid) return;
    achStoreHydratedUidRef.current = uid;
    if (storeUnlockedAchievements.length > 0) {
      let changed = false;
      for (const ach of storeUnlockedAchievements) {
        if (ach?.achievementId && !seenUnlockBadgeIdsRef.current.has(ach.achievementId)) {
          seenUnlockBadgeIdsRef.current.add(ach.achievementId);
          changed = true;
        }
      }
      if (changed) {
        savePersistedSeenBadges(uid, seenUnlockBadgeIdsRef.current);
      }
    }
  }, [currentUser?.id, gamificationLoading, storeUnlockedAchievements]);

  // 3. Achievement unlock sound trigger via centralized GAMIFICATION_UPDATED_EVENT
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleGamificationUpdated = (evt: Event) => {
      const detail = ((evt as CustomEvent)?.detail || {}) as GamificationEventDetail;
      const batch: AchievementBatchItem[] = [];
      let addedNewSeen = false;

      if (Array.isArray(detail.newlyUnlockedBadges) && detail.newlyUnlockedBadges.length > 0) {
        for (const badge of detail.newlyUnlockedBadges) {
          if (!badge?.id || seenUnlockBadgeIdsRef.current.has(badge.id)) continue;
          seenUnlockBadgeIdsRef.current.add(badge.id);
          addedNewSeen = true;
          batch.push({
            difficulty: badge.difficulty,
            context: badge,
          });
        }
      } else if (Array.isArray(detail.mascotEvents) && detail.mascotEvents.length > 0) {
        const allAchievements = useGamificationStore.getState().achievements;
        for (const mEvt of detail.mascotEvents) {
          if (mEvt.kind !== 'achievement' || !mEvt.badgeId) continue;
          if (seenUnlockBadgeIdsRef.current.has(mEvt.badgeId)) continue;
          seenUnlockBadgeIdsRef.current.add(mEvt.badgeId);
          addedNewSeen = true;
          const matched = allAchievements.find((a) => a.id === mEvt.badgeId);
          batch.push({
            difficulty: matched?.difficulty,
            context: matched || { id: mEvt.badgeId, title: mEvt.title },
          });
        }
      }

      if (addedNewSeen) {
        savePersistedSeenBadges(lastAuthUidRef.current, seenUnlockBadgeIdsRef.current);
      }

      if (batch.length > 0) {
        soundManager.playAchievementBatch(batch);
      }
    };

    window.addEventListener(GAMIFICATION_UPDATED_EVENT, handleGamificationUpdated);
    return () => {
      window.removeEventListener(GAMIFICATION_UPDATED_EVENT, handleGamificationUpdated);
    };
  }, []);

  // 4. In-memory store notifications: hydrate initial IDs silently, play 'notification' only on genuine new unread items
  useEffect(() => {
    if (!Array.isArray(storeNotifications)) return;

    if (!storeNotifHydratedRef.current) {
      storeNotifications.forEach((n) => seenStoreNotifIdsRef.current.add(n.id));
      storeNotifHydratedRef.current = true;
      return;
    }

    let hasNewGeneralUnread = false;
    let hasNewDmUnread = false;
    let hasSecurityUnread = false;
    for (const item of storeNotifications) {
      if (!seenStoreNotifIdsRef.current.has(item.id)) {
        seenStoreNotifIdsRef.current.add(item.id);
        if (!item.read && !isUserViewingNotificationTarget(item)) {
          if (item.type === 'dm') {
            hasNewDmUnread = true;
          } else {
            hasNewGeneralUnread = true;
            if (String(item.type || '').includes('security')) hasSecurityUnread = true;
          }
        }
      }
    }

    if (hasNewDmUnread && !isNotificationSoundMuted(undefined, false)) {
      soundManager.playReceive();
    }
    if (hasNewGeneralUnread && !isNotificationSoundMuted(undefined, hasSecurityUnread)) {
      soundManager.playNotification();
    }
  }, [storeNotifications]);

  // 5. DB notifications: single centralized subscription so 4+ UI surfaces never double-trigger audio
  useEffect(() => {
    if (!currentUser?.id) return;

    let hydrated = false;
    const seenDbIds = new Set<string>();

    const unsubscribe = subscribeNotificationsForUser(currentUser.id, (items) => {
      if (!hydrated) {
        items.forEach((n) => seenDbIds.add(n.id));
        hydrated = true;
        return;
      }

      let hasNewGeneralUnread = false;
      let hasNewDmUnread = false;
      let hasSecurityUnread = false;
      for (const item of items) {
        if (!seenDbIds.has(item.id)) {
          seenDbIds.add(item.id);
          if (!item.read && !isUserViewingNotificationTarget(item)) {
            if (item.type === 'dm') {
              hasNewDmUnread = true;
            } else {
              hasNewGeneralUnread = true;
              if (String(item.type || '').includes('security')) hasSecurityUnread = true;
            }
          }
        }
      }

      if (hasNewDmUnread && !isNotificationSoundMuted(undefined, false)) {
        soundManager.playReceive();
      }
      if (hasNewGeneralUnread && !isNotificationSoundMuted(undefined, hasSecurityUnread)) {
        soundManager.playNotification();
      }
    });

    return unsubscribe;
  }, [currentUser?.id]);

  // 6. Real-time friend/connection request accepted: play ONLY when ANOTHER user accepts a request
  //    sent by the current user (ignore initial load/reload and self accept/decline actions)
  useEffect(() => {
    if (!currentUser?.id) return;

    let hydrated = false;
    const prevStatuses = new Map<string, 'active' | 'request'>();

    const unsubscribe = subscribeConversationsForUser(currentUser.id, (conversations) => {
      try {
        if (!hydrated) {
          for (const conv of conversations) {
            prevStatuses.set(conv.id, conv.status);
          }
          hydrated = true;
          return;
        }

        let shouldPlay = false;
        for (const conv of conversations) {
          const prevStatus = prevStatuses.get(conv.id);
          prevStatuses.set(conv.id, conv.status);

          if (
            prevStatus === 'request' &&
            conv.status === 'active' &&
            conv.requestedByUid === currentUser.id
          ) {
            shouldPlay = true;
          }
        }

        if (shouldPlay) {
          playFriendAcceptedSFX();
        }
      } catch {
        // Never allow real-time SFX handling to break the app
      }
    });

    const handleFriendRequestAcceptedEvent = (evt: Event) => {
      try {
        const detail = ((evt as CustomEvent)?.detail || {}) as FriendRequestAcceptedEventDetail;
        if (detail.requesterUid && detail.requesterUid !== currentUser.id) return;
        if (detail.acceptedByUid && detail.acceptedByUid === currentUser.id) return;
        playFriendAcceptedSFX();
      } catch {
        // Never allow event SFX handling to break the app
      }
    };

    if (typeof window !== 'undefined') {
      window.addEventListener(FRIEND_REQUEST_ACCEPTED_EVENT, handleFriendRequestAcceptedEvent);
    }

    return () => {
      unsubscribe();
      if (typeof window !== 'undefined') {
        window.removeEventListener(FRIEND_REQUEST_ACCEPTED_EVENT, handleFriendRequestAcceptedEvent);
      }
    };
  }, [currentUser?.id]);

  return null;
});
SfxLifecycleBridge.displayName = 'SfxLifecycleBridge';
