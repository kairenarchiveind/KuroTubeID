import { authService, dataService, storageService, AuthUser } from './index';
import { idbGetAll, idbPut } from './local/indexedDb';
import {
  ChannelDoc,
  CircleDoc,
  CircleEventDoc,
  CircleMemberDoc,
  CircleMessageDoc,
  CircleRole,
  CircleRoomDoc,
  CircleType,
  CommunityPostDoc,
  ConversationDoc,
  ConversationMemberInfo,
  DirectMessageDoc,
  PostCommentDoc,
  SharedVideoSnapshot,
  TrendingHashtag,
  TypingStatusDoc,
  UserBlockDoc,
} from '../types';
import {
  canAcceptDmFromPrivacy,
  extractHashtags,
  extractMentions,
  findBlockedWords,
} from '../utils/socialText';
import { checkSlowModeRemainingSec, enforceRateLimit } from '../utils/rateLimiter';
import {
  checkInteractionAgainstRecipientPolicy,
  evaluateSmartMessageFilter,
  getMessageSettingsForUid,
  shouldDeliverNotificationCategory,
} from './settingsService';
import { getActiveLanguage, lt, ltf } from '../i18n/langHelper';

const EDIT_WINDOW_MS = 15 * 60 * 1000; // 15-minute edit window

function requireUser(): AuthUser {
  const user = authService.getCurrentUser();
  if (!user) throw new Error(lt('Please sign in first.', 'Silakan masuk ke akun terlebih dahulu.'));
  if (user.isBanned) {
    throw new Error(lt('Your account is suspended and cannot perform social interactions.', 'Akun sedang ditangguhkan dan tidak dapat melakukan interaksi sosial.'));
  }
  return user;
}

function toMemberInfo(u: {
  id: string;
  displayName?: string;
  username?: string;
  avatarUrl?: string;
}): ConversationMemberInfo {
  return {
    uid: u.id,
    displayName: u.displayName || u.username || lt('KuroTube User', 'Pengguna KuroTube'),
    username: u.username || 'user',
    avatarUrl: u.avatarUrl || '',
  };
}

async function compressAndUploadSocialImage(file: File, folder: string): Promise<string> {
  const compressed = await storageService
    .compressImage(file, 1280, 1280, 0.8)
    .catch(() => file);
  const up = await storageService.uploadBlob(
    `/uploads/${folder}/${Date.now()}_${Math.random().toString(36).slice(2, 6)}.jpg`,
    compressed
  );
  return up.downloadUrl;
}

// =========================================================================
// 1. User Directory & Global Block / Mute Safety
// =========================================================================

export async function getUserDirectory(search = ''): Promise<ConversationMemberInfo[]> {
  const users = await idbGetAll<AuthUser>('users');
  const clean = search.trim().toLowerCase();
  return users
    .filter((u) => !u.isBanned && !(u as any).isDemo)
    .filter((u) => {
      if (!clean) return true;
      return (
        u.displayName.toLowerCase().includes(clean) ||
        u.username.toLowerCase().includes(clean)
      );
    })
    .slice(0, 60)
    .map((u) => toMemberInfo(u));
}

export async function getSafetySets(uid?: string): Promise<{
  blockedUids: Set<string>;
  mutedUids: Set<string>;
  hiddenUids: Set<string>;
}> {
  const targetUid = uid || authService.getCurrentUser()?.id;
  if (!targetUid) {
    return { blockedUids: new Set(), mutedUids: new Set(), hiddenUids: new Set() };
  }
  const all = await idbGetAll<UserBlockDoc>('user_blocks').catch(() => []);
  const blockedUids = new Set<string>();
  const mutedUids = new Set<string>();
  const hiddenUids = new Set<string>();
  for (const b of all) {
    if (b.ownerUid === targetUid) {
      hiddenUids.add(b.targetUid);
      if (b.mode === 'block') blockedUids.add(b.targetUid);
      else mutedUids.add(b.targetUid);
    } else if (b.targetUid === targetUid && b.mode === 'block') {
      blockedUids.add(b.ownerUid);
      hiddenUids.add(b.ownerUid);
    }
  }
  return { blockedUids, mutedUids, hiddenUids };
}

export function subscribeSafetySets(
  uid: string,
  callback: (sets: { blockedUids: Set<string>; mutedUids: Set<string>; hiddenUids: Set<string> }) => void
): () => void {
  const reload = () => {
    getSafetySets(uid).then(callback).catch(() => {});
  };
  reload();
  return dataService.subscribeQuery<UserBlockDoc>('user_blocks', { limit: 200 }, reload);
}

export async function getBlockedAndMutedUsers(): Promise<UserBlockDoc[]> {
  const user = authService.getCurrentUser();
  if (!user) return [];
  const res = await dataService.queryDocuments<UserBlockDoc>('user_blocks', {
    filters: [{ field: 'ownerUid', op: '==', value: user.id }],
    sorts: [{ field: 'createdAt', direction: 'desc' }],
    limit: 200,
  });
  return res.docs;
}

export async function blockOrMuteUser(params: {
  targetUid: string;
  targetName?: string;
  targetUsername?: string;
  targetAvatar?: string;
  mode: 'block' | 'mute';
}): Promise<UserBlockDoc> {
  const user = requireUser();
  if (params.targetUid === user.id) {
    throw new Error(lt('You cannot block or mute your own account.', 'Tidak dapat memblokir atau membisukan akun sendiri.'));
  }
  const allUsers = await idbGetAll<AuthUser>('users').catch(() => []);
  const targetUser = allUsers.find((u) => u.id === params.targetUid);
  const docId = `${user.id}_${params.targetUid}`;
  const doc: UserBlockDoc = {
    id: docId,
    ownerUid: user.id,
    targetUid: params.targetUid,
    targetName: params.targetName || targetUser?.displayName || lt('User', 'Pengguna'),
    targetUsername: params.targetUsername || targetUser?.username || 'user',
    targetAvatar: params.targetAvatar || targetUser?.avatarUrl || '',
    mode: params.mode,
    createdAt: new Date().toISOString(),
  };
  await dataService.setDocument('user_blocks', docId, doc);
  return doc;
}

export async function unblockOrUnmuteUser(targetUid: string): Promise<void> {
  const user = requireUser();
  await dataService.deleteDocument('user_blocks', `${user.id}_${targetUid}`);
}

export async function isBlockedBetween(uidA: string, uidB: string): Promise<boolean> {
  const all = await idbGetAll<UserBlockDoc>('user_blocks').catch(() => []);
  return all.some(
    (b) =>
      b.mode === 'block' &&
      ((b.ownerUid === uidA && b.targetUid === uidB) ||
        (b.ownerUid === uidB && b.targetUid === uidA))
  );
}

// =========================================================================
// 2. Direct Messages & Group Chats (<= 50 members)
// =========================================================================

async function isFollowerOrContact(senderUid: string, recipientUid: string): Promise<boolean> {
  const subs = await idbGetAll<any>('subscriptions').catch(() => []);
  return subs.some(
    (s) =>
      (s.subscriberId === senderUid && s.channelId === recipientUid) ||
      (s.subscriberId === recipientUid && s.channelId === senderUid)
  );
}

export async function createOrOpenDirectConversation(targetUid: string): Promise<ConversationDoc> {
  const user = requireUser();
  if (targetUid === user.id) {
    throw new Error(lt('You cannot message your own account.', 'Tidak dapat mengirim pesan ke akun sendiri.'));
  }

  if (await isBlockedBetween(user.id, targetUid)) {
    throw new Error(lt('Cannot start a conversation because one party blocked the other.', 'Tidak dapat memulai percakapan karena salah satu pihak memblokir akun.'));
  }

  const pair = [user.id, targetUid].sort();
  const convId = `dm_${pair[0]}_${pair[1]}`;
  const existing = await dataService.getDocument<ConversationDoc>('conversations', convId);
  if (existing) {
    // Re-evaluate request if recipient accepted previously or un-archived for self
    if (existing.archivedBy?.[user.id]) {
      await dataService.setDocument('conversations', convId, {
        archivedBy: { ...(existing.archivedBy || {}), [user.id]: false },
      });
    }
    return existing;
  }

  const allUsers = await idbGetAll<AuthUser>('users');
  const targetUser = allUsers.find((u) => u.id === targetUid);
  if (!targetUser) {
    throw new Error(lt('Target user not found.', 'Pengguna tujuan tidak ditemukan.'));
  }

  const senderIsFollower = await isFollowerOrContact(user.id, targetUid);
  const privacy = canAcceptDmFromPrivacy({
    setting: targetUser.preferences?.privacy?.whoCanMessage,
    senderIsFollower,
    isSelf: false,
  });

  if (!privacy.allowed) {
    throw new Error(privacy.reason || lt('This user does not accept incoming messages.', 'Pengguna menolak pesan masuk.'));
  }

  const antiHarassmentDm = await checkInteractionAgainstRecipientPolicy({
    targetUid,
    actorUid: user.id,
    action: 'dm',
  });
  if (!antiHarassmentDm.allowed) {
    throw new Error(getActiveLanguage() === 'en' ? antiHarassmentDm.messageEn : (antiHarassmentDm.messageId || antiHarassmentDm.messageEn));
  }

  const now = new Date().toISOString();
  const doc: ConversationDoc = {
    id: convId,
    type: 'direct',
    participantUids: pair,
    participants: [toMemberInfo(user), toMemberInfo(targetUser)],
    createdByUid: user.id,
    status: privacy.asRequest ? 'request' : 'active',
    requestedByUid: privacy.asRequest ? user.id : undefined,
    recipientUid: targetUid,
    lastMessageText: '',
    lastMessageAt: now,
    unreadCounts: { [user.id]: 0, [targetUid]: 0 },
    lastReadAt: {},
    mutedBy: {},
    archivedBy: {},
    pinnedBy: {},
    createdAt: now,
    updatedAt: now,
  };

  await dataService.setDocument('conversations', convId, doc);
  return doc;
}

export async function createGroupConversation(input: {
  title: string;
  memberUids: string[];
}): Promise<ConversationDoc> {
  const user = requireUser();
  const cleanTitle = input.title.trim().slice(0, 60);
  if (!cleanTitle) throw new Error(lt('Group chat name is required.', 'Nama grup chat wajib diisi.'));

  const uniqueUids = Array.from(new Set([user.id, ...input.memberUids]));
  if (uniqueUids.length < 2) {
    throw new Error(lt('Select at least 1 other member to create a group chat.', 'Pilih minimal 1 anggota lain untuk membuat grup chat.'));
  }
  if (uniqueUids.length > 50) {
    throw new Error(lt('Group chats support up to 50 members.', 'Grup chat mendukung maksimal 50 anggota.'));
  }

  const allUsers = await idbGetAll<AuthUser>('users');
  const userMap = new Map(allUsers.map((u) => [u.id, u]));
  const members: ConversationMemberInfo[] = uniqueUids
    .map((uid) => userMap.get(uid))
    .filter((u): u is AuthUser => Boolean(u))
    .map((u) => toMemberInfo(u));

  const now = new Date().toISOString();
  const convId = `grp_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
  const unreadCounts: Record<string, number> = {};
  for (const uid of uniqueUids) unreadCounts[uid] = 0;

  const doc: ConversationDoc = {
    id: convId,
    type: 'group',
    title: cleanTitle,
    participantUids: uniqueUids,
    participants: members,
    createdByUid: user.id,
    status: 'active',
    lastMessageText: lt(`${user.displayName} created group "${cleanTitle}"`, `${user.displayName} membuat grup "${cleanTitle}"`),
    lastMessageSenderUid: user.id,
    lastMessageAt: now,
    unreadCounts,
    lastReadAt: {},
    mutedBy: {},
    archivedBy: {},
    pinnedBy: {},
    createdAt: now,
    updatedAt: now,
  };

  await dataService.setDocument('conversations', convId, doc);
  return doc;
}

export async function acceptMessageRequest(conversationId: string): Promise<void> {
  const user = requireUser();
  const conv = await dataService.getDocument<ConversationDoc>('conversations', conversationId);
  if (!conv || !conv.participantUids.includes(user.id)) {
    throw new Error(lt('Conversation not found.', 'Percakapan tidak ditemukan.'));
  }
  await dataService.setDocument('conversations', conversationId, {
    status: 'active',
    updatedAt: new Date().toISOString(),
  });
}

export async function declineMessageRequest(conversationId: string): Promise<void> {
  const user = requireUser();
  const conv = await dataService.getDocument<ConversationDoc>('conversations', conversationId);
  if (!conv || !conv.participantUids.includes(user.id)) return;
  await dataService.setDocument('conversations', conversationId, {
    archivedBy: { ...(conv.archivedBy || {}), [user.id]: true },
    unreadCounts: { ...(conv.unreadCounts || {}), [user.id]: 0 },
    updatedAt: new Date().toISOString(),
  });
}

export async function sendDirectMessage(input: {
  conversationId: string;
  text?: string;
  imageFile?: File | null;
  sharedVideo?: SharedVideoSnapshot;
  replyTo?: DirectMessageDoc['replyTo'];
}): Promise<DirectMessageDoc> {
  const user = requireUser();
  enforceRateLimit({
    key: `dm_${user.id}`,
    maxActions: 20,
    windowMs: 10_000,
    burstMaxActions: 6,
    burstWindowMs: 2_500,
    cooldownMs: 10_000,
    label: lt('direct message', 'pesan langsung'),
  });

  const conv = await dataService.getDocument<ConversationDoc>('conversations', input.conversationId);
  if (!conv || !conv.participantUids.includes(user.id)) {
    throw new Error(lt('You are not a member of this conversation.', 'Anda bukan anggota percakapan ini.'));
  }

  let dmSmartFilterResult = { filtered: false, reason: '' };
  if (conv.type === 'direct') {
    const otherUid = conv.participantUids.find((id) => id !== user.id);
    if (otherUid && (await isBlockedBetween(user.id, otherUid))) {
      throw new Error(lt('Cannot send message due to an active block.', 'Tidak dapat mengirim pesan karena blokir aktif.'));
    }
    if (otherUid) {
      const dmPolicy = await checkInteractionAgainstRecipientPolicy({
        targetUid: otherUid,
        actorUid: user.id,
        action: 'dm',
      });
      if (!dmPolicy.allowed) {
        throw new Error(getActiveLanguage() === 'en' ? dmPolicy.messageEn : (dmPolicy.messageId || dmPolicy.messageEn));
      }
      const recipientMsgSettings = await getMessageSettingsForUid(otherUid);
      if (recipientMsgSettings) {
        dmSmartFilterResult = evaluateSmartMessageFilter(input.text || '', recipientMsgSettings);
      }
    }
  }

  const cleanText = (input.text || '').trim().slice(0, 2000);
  if (!cleanText && !input.imageFile && !input.sharedVideo) {
    throw new Error(lt('Write a message, attach an image, or pick a video to send.', 'Tulis pesan, lampirkan gambar, atau pilih video untuk dikirim.'));
  }

  let imageUrl: string | undefined;
  if (input.imageFile) {
    imageUrl = await compressAndUploadSocialImage(input.imageFile, 'dm');
  }

  const now = new Date().toISOString();
  const payload: Omit<DirectMessageDoc, 'id'> & {
    filteredBySmartFilter?: boolean;
    filterReason?: string;
  } = {
    conversationId: conv.id,
    participantUids: conv.participantUids,
    senderUid: user.id,
    senderName: user.displayName,
    senderAvatar: user.avatarUrl || '',
    text: cleanText,
    imageUrl,
    sharedVideo: input.sharedVideo,
    replyTo: input.replyTo,
    reactions: {},
    isEdited: false,
    isDeleted: false,
    filteredBySmartFilter: dmSmartFilterResult.filtered || undefined,
    filterReason: dmSmartFilterResult.filtered ? dmSmartFilterResult.reason : undefined,
    createdAt: now,
    updatedAt: now,
  };

  const msgId = await dataService.createDocument('direct_messages', payload);

  const nextUnread = { ...(conv.unreadCounts || {}) };
  for (const uid of conv.participantUids) {
    if (uid === user.id) {
      nextUnread[uid] = 0;
    } else {
      nextUnread[uid] = (nextUnread[uid] || 0) + 1;
    }
  }

  const previewText = cleanText
    ? cleanText.slice(0, 80)
    : input.sharedVideo
    ? `[Video] ${input.sharedVideo.title}`
    : lt('[Image]', '[Gambar]');

  await dataService.setDocument('conversations', conv.id, {
    lastMessageText: previewText,
    lastMessageSenderUid: user.id,
    lastMessageAt: now,
    unreadCounts: nextUnread,
    updatedAt: now,
  });

  // Clear typing status on send
  await dataService.deleteDocument('typing_statuses', `${conv.id}_${user.id}`).catch(() => {});

  // Notify recipients unless conversation muted or DM notifications turned off (S04-01)
  for (const uid of conv.participantUids) {
    if (uid === user.id) continue;
    if (conv.mutedBy?.[uid]) continue;
    if (dmSmartFilterResult.filtered) continue;
    const dmGate = await shouldDeliverNotificationCategory({
      recipientUid: uid,
      category: 'dm',
      actorUid: user.id,
    });
    if (!dmGate.deliver) continue;
    await dataService
      .createDocument('notifications', {
        recipientUid: uid,
        senderUid: user.id,
        senderName: user.displayName,
        senderAvatar: user.avatarUrl || '',
        title: conv.type === 'group' ? conv.title || lt('Group Chat', 'Grup Chat') : user.displayName,
        message: previewText,
        type: 'dm',
        read: dmGate.silentSound,
        targetUrl: `/messages/${conv.id}`,
        createdAt: now,
      })
      .catch(() => {});
  }

  return { id: msgId, ...payload };
}

export async function editDirectMessage(messageId: string, newText: string): Promise<void> {
  const user = requireUser();
  const msg = await dataService.getDocument<DirectMessageDoc>('direct_messages', messageId);
  if (!msg || msg.senderUid !== user.id || msg.isDeleted) {
    throw new Error(lt('You cannot edit this message.', 'Anda tidak dapat mengedit pesan ini.'));
  }
  const clean = newText.trim().slice(0, 2000);
  if (!clean) throw new Error(lt('Message cannot be empty.', 'Pesan tidak boleh kosong.'));
  const now = new Date().toISOString();
  await dataService.setDocument('direct_messages', messageId, {
    text: clean,
    isEdited: true,
    editedAt: now,
    updatedAt: now,
  });
}

export async function deleteDirectMessage(messageId: string): Promise<void> {
  const user = requireUser();
  const msg = await dataService.getDocument<DirectMessageDoc>('direct_messages', messageId);
  if (!msg) return;
  if (msg.senderUid !== user.id && user.role !== 'admin') {
    throw new Error(lt('Not authorized to delete this message.', 'Tidak memiliki izin menghapus pesan ini.'));
  }
  await dataService.setDocument('direct_messages', messageId, {
    text: lt('Message deleted', 'Pesan telah dihapus'),
    imageUrl: undefined,
    sharedVideo: undefined,
    isDeleted: true,
    updatedAt: new Date().toISOString(),
  });
}

export async function toggleDmMessageReaction(messageId: string, emoji: string): Promise<void> {
  const user = requireUser();
  const msg = await dataService.getDocument<DirectMessageDoc>('direct_messages', messageId);
  if (!msg || msg.isDeleted) return;
  const reactions = { ...(msg.reactions || {}) };
  const list = Array.isArray(reactions[emoji]) ? [...reactions[emoji]] : [];
  const exists = list.includes(user.id);
  const nextList = exists ? list.filter((u) => u !== user.id) : [...list, user.id];
  if (nextList.length === 0) delete reactions[emoji];
  else reactions[emoji] = nextList;
  await dataService.setDocument('direct_messages', messageId, {
    reactions,
    updatedAt: new Date().toISOString(),
  });
}

export async function markConversationRead(conversationId: string): Promise<void> {
  const user = authService.getCurrentUser();
  if (!user) return;
  const conv = await dataService.getDocument<ConversationDoc>('conversations', conversationId);
  if (!conv || !conv.participantUids.includes(user.id)) return;

  const hasUnread = (conv.unreadCounts?.[user.id] || 0) > 0;
  const sendReceipt = user.preferences?.privacy?.readReceiptsEnabled !== false;

  if (!hasUnread && (!sendReceipt || conv.lastReadAt?.[user.id] === conv.lastMessageAt)) {
    return;
  }

  const nextUnread = { ...(conv.unreadCounts || {}), [user.id]: 0 };
  const patch: Partial<ConversationDoc> = { unreadCounts: nextUnread };
  if (sendReceipt) {
    patch.lastReadAt = {
      ...(conv.lastReadAt || {}),
      [user.id]: new Date().toISOString(),
    };
  }
  await dataService.setDocument('conversations', conversationId, patch);
}

export async function setTypingStatus(conversationId: string, isTyping: boolean): Promise<void> {
  const user = authService.getCurrentUser();
  if (!user) return;
  const docId = `${conversationId}_${user.id}`;
  if (!isTyping) {
    await dataService.deleteDocument('typing_statuses', docId).catch(() => {});
    return;
  }
  await dataService
    .setDocument('typing_statuses', docId, {
      id: docId,
      conversationId,
      uid: user.id,
      displayName: user.displayName,
      expiresAt: new Date(Date.now() + 4500).toISOString(),
    })
    .catch(() => {});
}

export async function toggleConversationFlag(
  conversationId: string,
  flag: 'muted' | 'archived' | 'pinned',
  value: boolean
): Promise<void> {
  const user = requireUser();
  const conv = await dataService.getDocument<ConversationDoc>('conversations', conversationId);
  if (!conv || !conv.participantUids.includes(user.id)) return;
  if (flag === 'muted') {
    await dataService.setDocument('conversations', conversationId, {
      mutedBy: { ...(conv.mutedBy || {}), [user.id]: value },
    });
  } else if (flag === 'archived') {
    await dataService.setDocument('conversations', conversationId, {
      archivedBy: { ...(conv.archivedBy || {}), [user.id]: value },
    });
  } else {
    await dataService.setDocument('conversations', conversationId, {
      pinnedBy: { ...(conv.pinnedBy || {}), [user.id]: value },
    });
  }
}

export async function searchMessagesInConversation(
  conversationId: string,
  query: string
): Promise<DirectMessageDoc[]> {
  const clean = query.trim().toLowerCase();
  if (!clean) return [];
  const res = await dataService.queryDocuments<DirectMessageDoc>('direct_messages', {
    filters: [{ field: 'conversationId', op: '==', value: conversationId }],
    sorts: [{ field: 'createdAt', direction: 'desc' }],
    limit: 2000,
  });
  return res.docs.filter(
    (m) =>
      !m.isDeleted &&
      (m.text.toLowerCase().includes(clean) ||
        (m.sharedVideo?.title || '').toLowerCase().includes(clean))
  );
}

export function subscribeConversationsForUser(
  uid: string,
  callback: (convs: ConversationDoc[]) => void
): () => void {
  return dataService.subscribeQuery<ConversationDoc>(
    'conversations',
    {
      filters: [{ field: 'participantUids', op: 'array-contains', value: uid }],
      sorts: [{ field: 'lastMessageAt', direction: 'desc' }],
      limit: 200,
    },
    (res) => {
      const sorted = [...res.docs].sort((a, b) => {
        const pinA = a.pinnedBy?.[uid] ? 1 : 0;
        const pinB = b.pinnedBy?.[uid] ? 1 : 0;
        if (pinA !== pinB) return pinB - pinA;
        return new Date(b.lastMessageAt).getTime() - new Date(a.lastMessageAt).getTime();
      });
      callback(sorted);
    }
  );
}

export function subscribeMessagesForConversation(
  conversationId: string,
  callback: (messages: DirectMessageDoc[]) => void
): () => void {
  return dataService.subscribeQuery<DirectMessageDoc>(
    'direct_messages',
    {
      filters: [{ field: 'conversationId', op: '==', value: conversationId }],
      sorts: [{ field: 'createdAt', direction: 'asc' }],
      limit: 5000,
    },
    (res) => callback(res.docs)
  );
}

export function subscribeTypingForConversation(
  conversationId: string,
  currentUid: string,
  callback: (typingNames: string[]) => void
): () => void {
  return dataService.subscribeQuery<TypingStatusDoc>(
    'typing_statuses',
    {
      filters: [{ field: 'conversationId', op: '==', value: conversationId }],
      limit: 20,
    },
    (res) => {
      const now = Date.now();
      const names = res.docs
        .filter((t) => t.uid !== currentUid && new Date(t.expiresAt).getTime() > now)
        .map((t) => t.displayName);
      callback(names);
    }
  );
}

export function subscribeTotalUnreadDms(
  uid: string,
  callback: (count: number) => void
): () => void {
  return subscribeConversationsForUser(uid, (convs) => {
    const total = convs
      .filter((c) => !c.archivedBy?.[uid])
      .reduce((acc, c) => acc + (c.unreadCounts?.[uid] || 0), 0);
    callback(total);
  });
}

// =========================================================================
// 3. Dynamics Feed (Reusing & Extending `community_posts`)
// =========================================================================

export async function publishDueScheduledPosts(): Promise<number> {
  const all = await idbGetAll<CommunityPostDoc>('community_posts').catch(() => []);
  const nowMs = Date.now();
  let published = 0;
  for (const p of all) {
    if (p.status === 'scheduled' && p.scheduledAt && new Date(p.scheduledAt).getTime() <= nowMs) {
      await idbPut('community_posts', {
        ...p,
        status: 'published',
        createdAt: p.scheduledAt,
        updatedAt: new Date().toISOString(),
      });
      published++;
    }
  }
  return published;
}

export async function saveDynamicPost(input: {
  id?: string;
  channelId?: string;
  circleId?: string;
  circleName?: string;
  content: string;
  imageFiles?: File[];
  keepImageUrls?: string[];
  pollOptionsText?: string[];
  sharedVideo?: SharedVideoSnapshot;
  scheduledAt?: string;
  pinned?: boolean;
  isSpoiler?: boolean;
}): Promise<CommunityPostDoc> {
  const user = requireUser();
  enforceRateLimit({
    key: `post_${user.id}`,
    maxActions: 8,
    windowMs: 60_000,
    burstMaxActions: 4,
    burstWindowMs: 5_000,
    cooldownMs: 15_000,
    label: lt('dynamics post', 'postingan dinamika'),
  });

  const clean = input.content.trim().slice(0, 3000);
  if (!clean && !input.sharedVideo && !(input.imageFiles && input.imageFiles.length > 0)) {
    throw new Error(lt('Post content cannot be empty.', 'Isi postingan tidak boleh kosong.'));
  }

  const existing = input.id
    ? await dataService.getDocument<CommunityPostDoc>('community_posts', input.id)
    : null;

  if (existing) {
    if (existing.ownerUid !== user.id && user.role !== 'admin') {
      throw new Error(lt('Not authorized to edit this post.', 'Tidak memiliki izin mengedit postingan ini.'));
    }
    if (existing.editExpiresAt && Date.now() > new Date(existing.editExpiresAt).getTime() && user.role !== 'admin') {
      throw new Error(lt('The 15-minute post edit window has expired.', 'Batas waktu edit postingan (15 menit) telah berakhir.'));
    }
  }

  const keptUrls = Array.isArray(input.keepImageUrls)
    ? input.keepImageUrls
    : existing?.imageUrls || (existing?.imageUrl ? [existing.imageUrl] : []);
  const newFiles = (input.imageFiles || []).slice(0, Math.max(0, 9 - keptUrls.length));
  const uploadedUrls: string[] = [];
  for (const file of newFiles) {
    const url = await compressAndUploadSocialImage(file, 'community');
    uploadedUrls.push(url);
  }
  const allImages = [...keptUrls, ...uploadedUrls].slice(0, 9);

  const pollOptions =
    input.pollOptionsText && input.pollOptionsText.filter((o) => o.trim()).length >= 2
      ? input.pollOptionsText
          .filter((o) => o.trim())
          .slice(0, 5)
          .map((text, idx) => ({ id: `opt_${idx}`, text: text.trim().slice(0, 60), votes: 0 }))
      : existing?.pollOptions;

  const hashtags = extractHashtags(clean);
  const mentions = extractMentions(clean);
  const now = new Date().toISOString();
  const isScheduled =
    Boolean(input.scheduledAt) && new Date(input.scheduledAt!).getTime() > Date.now();
  const targetChannelId = input.channelId || existing?.channelId || user.id;

  const docId = existing?.id || `post_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
  const doc: CommunityPostDoc = {
    id: docId,
    channelId: targetChannelId,
    ownerUid: existing?.ownerUid || user.id,
    authorName: existing?.authorName || user.displayName,
    authorUsername: existing?.authorUsername || user.username,
    authorAvatar: existing?.authorAvatar || user.avatarUrl || '',
    content: clean,
    imageUrl: allImages[0],
    imageUrls: allImages,
    pollOptions,
    sharedVideo: input.sharedVideo ?? existing?.sharedVideo,
    repostOfId: existing?.repostOfId,
    repostAuthorName: existing?.repostAuthorName,
    repostAuthorUsername: existing?.repostAuthorUsername,
    repostContentPreview: existing?.repostContentPreview,
    repostImagePreview: existing?.repostImagePreview,
    quoteComment: existing?.quoteComment,
    hashtags,
    mentions,
    circleId: input.circleId ?? existing?.circleId,
    circleName: input.circleName ?? existing?.circleName,
    status: isScheduled ? 'scheduled' : 'published',
    scheduledAt: isScheduled ? input.scheduledAt : undefined,
    editExpiresAt: existing?.editExpiresAt || new Date(Date.now() + EDIT_WINDOW_MS).toISOString(),
    editedAt: existing ? now : undefined,
    likesCount: existing?.likesCount ?? 0,
    commentsCount: existing?.commentsCount ?? 0,
    repostCount: existing?.repostCount ?? 0,
    pinned: input.pinned ?? existing?.pinned ?? false,
    isSpoiler: input.isSpoiler ?? existing?.isSpoiler ?? false,
    createdAt: existing?.createdAt || now,
    updatedAt: now,
  };

  if (doc.pinned) {
    await unpinOtherPostsInScope(
      doc.circleId ? 'circle' : 'channel',
      doc.circleId || doc.channelId,
      doc.id
    );
  }

  await dataService.setDocument('community_posts', docId, doc);

  if (doc.circleId && !existing) {
    const circle = await dataService.getDocument<CircleDoc>('circles', doc.circleId);
    if (circle) {
      await dataService.setDocument('circles', circle.id, {
        postsCount: (circle.postsCount || 0) + 1,
        updatedAt: now,
      });
    }
  }

  // Send @mention notifications to mentioned users
  if (!existing && mentions.length > 0 && !isScheduled) {
    const allUsers = await idbGetAll<AuthUser>('users').catch(() => []);
    for (const handle of mentions) {
      const mentioned = allUsers.find((u) => u.username.toLowerCase() === handle);
      if (mentioned && mentioned.id !== user.id) {
        const mentionGate = await shouldDeliverNotificationCategory({
          recipientUid: mentioned.id,
          category: 'reply_mention',
          actorUid: user.id,
        });
        if (mentionGate.deliver) {
          await dataService
            .createDocument('notifications', {
              recipientUid: mentioned.id,
              senderUid: user.id,
              senderName: user.displayName,
              senderAvatar: user.avatarUrl || '',
              title: lt(`${user.displayName} mentioned you`, `${user.displayName} menyebut Anda`),
              message: clean.slice(0, 100),
              type: 'mention',
              read: mentionGate.silentSound,
              targetUrl: doc.circleId ? `/circles/${doc.circleId}` : `/subscriptions?tab=posts`,
              createdAt: now,
            })
            .catch(() => {});
        }
      }
    }
  }

  return doc;
}

export async function repostDynamicPost(
  originalPostId: string,
  quoteComment = ''
): Promise<CommunityPostDoc> {
  const user = requireUser();
  enforceRateLimit({
    key: `repost_${user.id}`,
    maxActions: 10,
    windowMs: 60_000,
    burstMaxActions: 4,
    burstWindowMs: 5_000,
    cooldownMs: 15_000,
    label: 'repost',
  });

  const orig = await dataService.getDocument<CommunityPostDoc>('community_posts', originalPostId);
  if (!orig) throw new Error(lt('Original post not found.', 'Postingan asli tidak ditemukan.'));

  const cleanQuote = quoteComment.trim().slice(0, 1000);
  const now = new Date().toISOString();
  const id = `post_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
  const doc: CommunityPostDoc = {
    id,
    channelId: user.id,
    ownerUid: user.id,
    authorName: user.displayName,
    authorUsername: user.username,
    authorAvatar: user.avatarUrl || '',
    content: cleanQuote || ltf("repostedSPost", "Membagikan ulang postingan @{authorName}", { authorName: orig.authorUsername || orig.authorName }),
    quoteComment: cleanQuote || undefined,
    repostOfId: orig.id,
    repostAuthorName: orig.authorName,
    repostAuthorUsername: orig.authorUsername,
    repostContentPreview: orig.content.slice(0, 240),
    repostImagePreview: orig.imageUrls?.[0] || orig.imageUrl || orig.sharedVideo?.thumbnailUrl,
    hashtags: extractHashtags(cleanQuote),
    mentions: extractMentions(cleanQuote),
    status: 'published',
    editExpiresAt: new Date(Date.now() + EDIT_WINDOW_MS).toISOString(),
    likesCount: 0,
    commentsCount: 0,
    repostCount: 0,
    pinned: false,
    createdAt: now,
    updatedAt: now,
  };

  await dataService.setDocument('community_posts', id, doc);
  await dataService.setDocument('community_posts', orig.id, {
    repostCount: (orig.repostCount || 0) + 1,
    updatedAt: now,
  });

  if (orig.ownerUid !== user.id) {
    await dataService
      .createDocument('notifications', {
        recipientUid: orig.ownerUid,
        senderUid: user.id,
        senderName: user.displayName,
        senderAvatar: user.avatarUrl || '',
        title: lt(`${user.displayName} reposted your post`, `${user.displayName} me-repost postingan Anda`),
        message: cleanQuote || orig.content.slice(0, 80),
        type: 'repost',
        read: false,
        targetUrl: `/subscriptions?tab=posts`,
        createdAt: now,
      })
      .catch(() => {});
  }

  return doc;
}

async function unpinOtherPostsInScope(
  scope: 'channel' | 'circle',
  scopeId: string,
  exceptPostId: string
): Promise<void> {
  const all = await idbGetAll<CommunityPostDoc>('community_posts').catch(() => []);
  for (const p of all) {
    if (p.id === exceptPostId || !p.pinned) continue;
    const match =
      scope === 'circle' ? p.circleId === scopeId : p.channelId === scopeId && !p.circleId;
    if (match) {
      await idbPut('community_posts', { ...p, pinned: false, updatedAt: new Date().toISOString() });
    }
  }
}

export async function togglePinCommunityPost(
  postId: string,
  scope: 'channel' | 'circle',
  scopeId: string
): Promise<boolean> {
  const user = requireUser();
  const post = await dataService.getDocument<CommunityPostDoc>('community_posts', postId);
  if (!post) throw new Error(lt('Post not found.', 'Postingan tidak ditemukan.'));

  const nextPinned = !post.pinned;
  if (nextPinned) {
    await unpinOtherPostsInScope(scope, scopeId, postId);
  }
  await dataService.setDocument('community_posts', postId, {
    pinned: nextPinned,
    updatedAt: new Date().toISOString(),
  });
  if (scope === 'circle') {
    await dataService.setDocument('circles', scopeId, {
      pinnedPostId: nextPinned ? postId : undefined,
      updatedAt: new Date().toISOString(),
    });
  }
  void user;
  return nextPinned;
}

export async function togglePostLike(postId: string): Promise<{ liked: boolean; likesCount: number }> {
  const user = requireUser();
  const reactId = `${user.id}_post_${postId}`;
  const existing = await dataService.getDocument<any>('reactions', reactId);
  const post = await dataService.getDocument<CommunityPostDoc>('community_posts', postId);
  let likes = post?.likesCount || 0;
  let liked = false;

  if (existing) {
    await dataService.deleteDocument('reactions', reactId);
    likes = Math.max(0, likes - 1);
    liked = false;
  } else {
    await dataService.setDocument('reactions', reactId, {
      id: reactId,
      uid: user.id,
      targetType: 'post',
      targetId: postId,
      type: 'like',
      createdAt: new Date().toISOString(),
    });
    likes += 1;
    liked = true;
  }

  if (post) {
    await idbPut('community_posts', {
      ...post,
      likesCount: likes,
      updatedAt: new Date().toISOString(),
    });
  }
  return { liked, likesCount: likes };
}

export async function votePostPoll(
  postId: string,
  optionId: string
): Promise<{ votedOptionId: string; pollOptions: NonNullable<CommunityPostDoc['pollOptions']> }> {
  const user = requireUser();
  const voteDocId = `${user.id}_poll_${postId}`;
  const existing = await dataService.getDocument<any>('reactions', voteDocId);
  const post = await dataService.getDocument<CommunityPostDoc>('community_posts', postId);
  if (!post || !post.pollOptions) throw new Error(lt('Poll not found.', 'Polling tidak ditemukan.'));

  const prevOpt = existing?.type;
  const nextOptions = post.pollOptions.map((opt) => {
    let votes = opt.votes || 0;
    if (prevOpt && opt.id === prevOpt && prevOpt !== optionId) {
      votes = Math.max(0, votes - 1);
    }
    if (opt.id === optionId && prevOpt !== optionId) {
      votes += 1;
    }
    return { ...opt, votes };
  });

  await dataService.setDocument('reactions', voteDocId, {
    id: voteDocId,
    uid: user.id,
    targetType: 'post_poll',
    targetId: postId,
    type: optionId,
    createdAt: new Date().toISOString(),
  });
  await idbPut('community_posts', {
    ...post,
    pollOptions: nextOptions,
    updatedAt: new Date().toISOString(),
  });

  return { votedOptionId: optionId, pollOptions: nextOptions };
}

export async function getUserPostEngagementMap(postIds: string[]): Promise<{
  likedIds: Record<string, boolean>;
  votedOptionByPost: Record<string, string>;
}> {
  const user = authService.getCurrentUser();
  if (!user || postIds.length === 0) return { likedIds: {}, votedOptionByPost: {} };
  const idSet = new Set(postIds);
  const res = await dataService.queryDocuments<any>('reactions', {
    filters: [{ field: 'uid', op: '==', value: user.id }],
    limit: 500,
  });
  const likedIds: Record<string, boolean> = {};
  const votedOptionByPost: Record<string, string> = {};
  for (const r of res.docs) {
    if (!idSet.has(r.targetId)) continue;
    if (r.targetType === 'post' && r.type === 'like') likedIds[r.targetId] = true;
    if (r.targetType === 'post_poll' && r.type) votedOptionByPost[r.targetId] = r.type;
  }
  return { likedIds, votedOptionByPost };
}

export async function getPostComments(postId: string): Promise<PostCommentDoc[]> {
  const { hiddenUids } = await getSafetySets();
  const res = await dataService.queryDocuments<PostCommentDoc>('post_comments', {
    filters: [{ field: 'postId', op: '==', value: postId }],
    sorts: [{ field: 'createdAt', direction: 'asc' }],
    limit: 200,
  });
  return res.docs.filter((c) => !hiddenUids.has(c.authorUid));
}

export async function addPostComment(postId: string, text: string): Promise<PostCommentDoc> {
  const user = requireUser();
  enforceRateLimit({
    key: `post_cmt_${user.id}`,
    maxActions: 12,
    windowMs: 30_000,
    burstMaxActions: 4,
    burstWindowMs: 4_000,
    cooldownMs: 12_000,
    label: lt('post comment', 'komentar postingan'),
  });
  const clean = text.trim().slice(0, 1000);
  if (!clean) throw new Error(lt('Comment cannot be empty.', 'Komentar tidak boleh kosong.'));

  const post = await dataService.getDocument<CommunityPostDoc>('community_posts', postId);
  if (post?.ownerUid) {
    const opinionPolicy = await checkInteractionAgainstRecipientPolicy({
      targetUid: post.ownerUid,
      actorUid: user.id,
      action: 'opinion',
    });
    if (!opinionPolicy.allowed) {
      throw new Error(getActiveLanguage() === 'en' ? opinionPolicy.messageEn : (opinionPolicy.messageId || opinionPolicy.messageEn));
    }
  }

  const now = new Date().toISOString();
  const payload: Omit<PostCommentDoc, 'id'> = {
    postId,
    authorUid: user.id,
    authorName: user.displayName,
    authorUsername: user.username,
    authorAvatar: user.avatarUrl || '',
    text: clean,
    createdAt: now,
  };
  const id = await dataService.createDocument('post_comments', payload);
  if (post) {
    await idbPut('community_posts', {
      ...post,
      commentsCount: (post.commentsCount || 0) + 1,
      updatedAt: now,
    });
  }
  return { id, ...payload };
}

export async function deletePostComment(commentId: string, postId: string): Promise<void> {
  requireUser();
  await dataService.deleteDocument('post_comments', commentId);
  const post = await dataService.getDocument<CommunityPostDoc>('community_posts', postId);
  if (post) {
    await idbPut('community_posts', {
      ...post,
      commentsCount: Math.max(0, (post.commentsCount || 1) - 1),
      updatedAt: new Date().toISOString(),
    });
  }
}

export async function getPostsFeed(options: {
  mode: 'following' | 'channel' | 'circle' | 'topic' | 'all';
  channelId?: string;
  circleId?: string;
  topicTag?: string;
  searchQuery?: string;
}): Promise<CommunityPostDoc[]> {
  await publishDueScheduledPosts();
  const user = authService.getCurrentUser();
  const { hiddenUids } = await getSafetySets(user?.id);
  const res = await dataService.queryDocuments<CommunityPostDoc>('community_posts', {
    sorts: [{ field: 'createdAt', direction: 'desc' }],
    limit: 300,
  });

  let docs = res.docs.filter((p) => {
    if (hiddenUids.has(p.ownerUid)) return false;
    // Scheduled posts visible only to author until scheduledAt
    if (p.status === 'scheduled') {
      return user?.id === p.ownerUid;
    }
    return true;
  });

  if (options.mode === 'channel' && options.channelId) {
    docs = docs.filter((p) => p.channelId === options.channelId && !p.circleId);
  } else if (options.mode === 'circle' && options.circleId) {
    docs = docs.filter((p) => p.circleId === options.circleId);
  } else if (options.mode === 'topic' && options.topicTag) {
    const cleanTag = options.topicTag.replace(/^#/, '').toLowerCase();
    docs = docs.filter((p) => {
      const tags = p.hashtags || extractHashtags(p.content);
      return tags.includes(cleanTag);
    });
  } else if (options.mode === 'following') {
    if (!user) return [];
    const subsRes = await dataService.queryDocuments<any>('subscriptions', {
      filters: [{ field: 'subscriberId', op: '==', value: user.id }],
      limit: 200,
    });
    const followedChannelIds = new Set(subsRes.docs.map((s) => s.channelId));
    docs = docs.filter(
      (p) =>
        p.ownerUid === user.id ||
        followedChannelIds.has(p.channelId) ||
        followedChannelIds.has(p.ownerUid)
    );
  }

  if (options.searchQuery?.trim()) {
    const q = options.searchQuery.trim().toLowerCase();
    docs = docs.filter(
      (p) =>
        p.content.toLowerCase().includes(q) ||
        p.authorName.toLowerCase().includes(q) ||
        (p.sharedVideo?.title || '').toLowerCase().includes(q)
    );
  }

  // Sort pinned first inside channel/circle scopes
  if (options.mode === 'channel' || options.mode === 'circle') {
    docs.sort((a, b) => {
      if (a.pinned && !b.pinned) return -1;
      if (!a.pinned && b.pinned) return 1;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  }

  return docs;
}

export async function getTrendingHashtags(limit = 10): Promise<TrendingHashtag[]> {
  await publishDueScheduledPosts();
  const res = await dataService.queryDocuments<CommunityPostDoc>('community_posts', {
    limit: 300,
  });
  const counts = new Map<string, number>();
  for (const p of res.docs) {
    if (p.status === 'scheduled') continue;
    const tags = p.hashtags && p.hashtags.length > 0 ? p.hashtags : extractHashtags(p.content);
    for (const tag of tags) {
      counts.set(tag, (counts.get(tag) || 0) + 1);
    }
  }
  return Array.from(counts.entries())
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag))
    .slice(0, limit);
}

// =========================================================================
// 4. Circles (Fan Clubs & Communities)
// =========================================================================

export async function createCircle(input: {
  name: string;
  description: string;
  rules?: string[];
  type: CircleType;
  topicTag?: string;
  zoneId?: string;
  linkedChannelId?: string;
  visibility: 'public' | 'private';
  avatarFile?: File | null;
  bannerFile?: File | null;
}): Promise<CircleDoc> {
  const user = requireUser();
  const cleanName = input.name.trim().slice(0, 60);
  if (!cleanName) throw new Error(lt('Circle name is required.', 'Nama Circle wajib diisi.'));

  const now = new Date().toISOString();
  const circleId = `cir_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
  const inviteCode = Math.random().toString(36).slice(2, 8).toUpperCase();

  const avatarUrl = input.avatarFile
    ? await compressAndUploadSocialImage(input.avatarFile, 'circles')
    : user.avatarUrl || './thumbnails/avatar_crest.jpg';
  const bannerUrl = input.bannerFile
    ? await compressAndUploadSocialImage(input.bannerFile, 'circles')
    : './thumbnails/ch_banner_1.jpg';

  const doc: CircleDoc = {
    id: circleId,
    name: cleanName,
    description:
      input.description.trim().slice(0, 500) ||
      ltf("officialCommunityForFans", "Komunitas resmi penggemar {cleanName}.", { cleanName }),
    rules:
      input.rules && input.rules.filter((r) => r.trim()).length > 0
        ? input.rules.map((r) => r.trim()).filter(Boolean)
        : [
            lt('Be friendly and respect fellow members.', 'Bersikap ramah dan hormati sesama anggota.'),
            lt('No spam, harmful links, or unmarked spoilers.', 'Dilarang spam, tautan berbahaya, atau spoiler tanpa peringatan.'),
          ],
    type: input.type,
    topicTag: (input.topicTag || cleanName).replace(/^#/, '').toLowerCase(),
    zoneId: input.zoneId,
    linkedChannelId: input.linkedChannelId,
    avatarUrl,
    bannerUrl,
    visibility: input.visibility,
    inviteCode,
    ownerUid: user.id,
    ownerName: user.displayName,
    membersCount: 1,
    postsCount: 0,
    slowModeSec: 0,
    wordFilter: [],
    createdAt: now,
    updatedAt: now,
  };

  await dataService.setDocument('circles', circleId, doc);

  // Add creator as Owner member
  const memberDoc: CircleMemberDoc = {
    id: `${circleId}_${user.id}`,
    circleId,
    uid: user.id,
    displayName: user.displayName,
    username: user.username,
    avatarUrl: user.avatarUrl || '',
    role: 'owner',
    status: 'active',
    managedByOwner: true,
    joinedAt: now,
    updatedAt: now,
  };
  await dataService.setDocument('circle_members', memberDoc.id, memberDoc);

  // Create default chat rooms
  const defaultRooms = [
    { name: 'general', description: lt('Casual hangout for circle members', 'Obrolan santai anggota circle'), order: 0 },
    { name: 'anime-talk', description: lt('Episode theories, lore & recommendations', 'Teori episode, lore & rekomendasi'), order: 1 },
  ];
  for (const r of defaultRooms) {
    await dataService.createDocument<CircleRoomDoc>('circle_rooms', {
      circleId,
      name: r.name,
      description: r.description,
      createdByUid: user.id,
      order: r.order,
      createdAt: now,
    });
  }

  return doc;
}

export async function listDiscoverableCircles(options?: {
  query?: string;
  zoneId?: string;
  type?: CircleType | 'all';
  onlyMine?: boolean;
}): Promise<CircleDoc[]> {
  const res = await dataService.queryDocuments<CircleDoc>('circles', {
    sorts: [{ field: 'membersCount', direction: 'desc' }],
    limit: 200,
  });
  let docs = res.docs;

  if (options?.onlyMine) {
    const user = authService.getCurrentUser();
    if (!user) return [];
    const memberships = await dataService.queryDocuments<CircleMemberDoc>('circle_members', {
      filters: [{ field: 'uid', op: '==', value: user.id }],
      limit: 200,
    });
    const activeIds = new Set(
      memberships.docs.filter((m) => m.status === 'active').map((m) => m.circleId)
    );
    docs = docs.filter((c) => activeIds.has(c.id));
  }

  if (options?.type && options.type !== 'all') {
    docs = docs.filter((c) => c.type === options.type);
  }
  if (options?.zoneId) {
    const zLow = options.zoneId.toLowerCase();
    docs = docs.filter((c) => (c.zoneId || '').toLowerCase() === zLow);
  }
  if (options?.query?.trim()) {
    const q = options.query.trim().toLowerCase();
    docs = docs.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.topicTag.toLowerCase().includes(q)
    );
  }
  return docs;
}

export async function getCircleDetails(circleId: string): Promise<{
  circle: CircleDoc | null;
  members: CircleMemberDoc[];
  rooms: CircleRoomDoc[];
  events: CircleEventDoc[];
  myMembership: CircleMemberDoc | null;
}> {
  const circle = await dataService.getDocument<CircleDoc>('circles', circleId);
  if (!circle) {
    return { circle: null, members: [], rooms: [], events: [], myMembership: null };
  }
  const [membersRes, roomsRes, eventsRes] = await Promise.all([
    dataService.queryDocuments<CircleMemberDoc>('circle_members', {
      filters: [{ field: 'circleId', op: '==', value: circleId }],
      limit: 200,
    }),
    dataService.queryDocuments<CircleRoomDoc>('circle_rooms', {
      filters: [{ field: 'circleId', op: '==', value: circleId }],
      sorts: [{ field: 'order', direction: 'asc' }],
      limit: 30,
    }),
    dataService.queryDocuments<CircleEventDoc>('circle_events', {
      filters: [{ field: 'circleId', op: '==', value: circleId }],
      sorts: [{ field: 'scheduledAt', direction: 'asc' }],
      limit: 50,
    }),
  ]);
  const user = authService.getCurrentUser();
  const myMembership = user ? membersRes.docs.find((m) => m.uid === user.id) || null : null;
  return {
    circle,
    members: membersRes.docs,
    rooms: roomsRes.docs,
    events: eventsRes.docs,
    myMembership,
  };
}

export function subscribeCirclesList(callback: (circles: CircleDoc[]) => void): () => void {
  return dataService.subscribeQuery<CircleDoc>(
    'circles',
    { sorts: [{ field: 'membersCount', direction: 'desc' }], limit: 200 },
    (res) => callback(res.docs)
  );
}

export async function joinCircleOrRequest(circleId: string): Promise<CircleMemberDoc> {
  const user = requireUser();
  const circle = await dataService.getDocument<CircleDoc>('circles', circleId);
  if (!circle) throw new Error(lt('Circle not found.', 'Circle tidak ditemukan.'));

  const memberId = `${circleId}_${user.id}`;
  const existing = await dataService.getDocument<CircleMemberDoc>('circle_members', memberId);
  if (existing?.status === 'banned') {
    throw new Error(lt('You are banned from this Circle.', 'Anda diblokir dari Circle ini.'));
  }
  if (existing?.status === 'active') return existing;

  const now = new Date().toISOString();
  const status: CircleMemberDoc['status'] = circle.visibility === 'private' ? 'pending' : 'active';
  const doc: CircleMemberDoc = {
    id: memberId,
    circleId,
    uid: user.id,
    displayName: user.displayName,
    username: user.username,
    avatarUrl: user.avatarUrl || '',
    role: 'member',
    status,
    joinedAt: now,
    updatedAt: now,
  };
  await dataService.setDocument('circle_members', memberId, doc);

  if (status === 'active') {
    await dataService.setDocument('circles', circleId, {
      membersCount: (circle.membersCount || 0) + 1,
      updatedAt: now,
    });
  } else {
    await dataService
      .createDocument('notifications', {
        recipientUid: circle.ownerUid,
        senderUid: user.id,
        senderName: user.displayName,
        senderAvatar: user.avatarUrl || '',
        title: lt(`Join request for ${circle.name}`, `Permintaan gabung ${circle.name}`),
        message: lt(`${user.displayName} (@${user.username}) requested to join.`, `${user.displayName} (@${user.username}) meminta bergabung.`),
        type: 'circle',
        read: false,
        targetUrl: `/circles/${circleId}`,
        createdAt: now,
      })
      .catch(() => {});
  }

  return doc;
}

export async function joinCircleByInviteCode(inviteCode: string): Promise<CircleDoc> {
  const user = requireUser();
  const cleanCode = inviteCode.trim().toUpperCase();
  if (!cleanCode) throw new Error(lt('Enter a Circle invite code.', 'Masukkan kode undangan Circle.'));
  const res = await dataService.queryDocuments<CircleDoc>('circles', {
    filters: [{ field: 'inviteCode', op: '==', value: cleanCode }],
    limit: 5,
  });
  const circle = res.docs[0];
  if (!circle) throw new Error(lt('Invite code is invalid or expired.', 'Kode undangan tidak valid atau kedaluwarsa.'));

  const memberId = `${circle.id}_${user.id}`;
  const existing = await dataService.getDocument<CircleMemberDoc>('circle_members', memberId);
  if (existing?.status === 'banned') {
    throw new Error(lt('You are banned from this Circle.', 'Anda diblokir dari Circle ini.'));
  }
  if (existing?.status === 'active') return circle;

  const now = new Date().toISOString();
  await dataService.setDocument('circle_members', memberId, {
    id: memberId,
    circleId: circle.id,
    uid: user.id,
    displayName: user.displayName,
    username: user.username,
    avatarUrl: user.avatarUrl || '',
    role: 'member',
    status: 'active',
    joinedAt: now,
    updatedAt: now,
  });
  await dataService.setDocument('circles', circle.id, {
    membersCount: (circle.membersCount || 0) + 1,
    updatedAt: now,
  });
  return circle;
}

export async function leaveCircle(circleId: string): Promise<void> {
  const user = requireUser();
  const circle = await dataService.getDocument<CircleDoc>('circles', circleId);
  if (!circle) return;
  if (circle.ownerUid === user.id) {
    throw new Error(lt('Circle owner cannot leave before deleting or transferring ownership.', 'Pemilik Circle tidak dapat keluar sebelum menghapus atau memindahkan kepemilikan.'));
  }
  const memberId = `${circleId}_${user.id}`;
  const existing = await dataService.getDocument<CircleMemberDoc>('circle_members', memberId);
  if (!existing) return;
  await dataService.deleteDocument('circle_members', memberId);
  if (existing.status === 'active') {
    await dataService.setDocument('circles', circleId, {
      membersCount: Math.max(1, (circle.membersCount || 1) - 1),
      updatedAt: new Date().toISOString(),
    });
  }
}

async function requireCircleModerator(circleId: string): Promise<{ user: AuthUser; circle: CircleDoc; role: CircleRole }> {
  const user = requireUser();
  const circle = await dataService.getDocument<CircleDoc>('circles', circleId);
  if (!circle) throw new Error(lt('Circle not found.', 'Circle tidak ditemukan.'));
  if (circle.ownerUid === user.id || user.role === 'admin') {
    return { user, circle, role: 'owner' };
  }
  const mem = await dataService.getDocument<CircleMemberDoc>('circle_members', `${circleId}_${user.id}`);
  if (!mem || mem.status !== 'active' || (mem.role !== 'moderator' && mem.role !== 'owner')) {
    throw new Error(lt('Only the Circle owner or moderators can perform this action.', 'Hanya pemilik atau moderator Circle yang dapat melakukan tindakan ini.'));
  }
  return { user, circle, role: mem.role };
}

export async function handleJoinRequest(
  circleId: string,
  targetUid: string,
  approve: boolean
): Promise<void> {
  const { circle } = await requireCircleModerator(circleId);
  const memberId = `${circleId}_${targetUid}`;
  const mem = await dataService.getDocument<CircleMemberDoc>('circle_members', memberId);
  if (!mem) return;
  const now = new Date().toISOString();

  if (approve) {
    await dataService.setDocument('circle_members', memberId, {
      status: 'active',
      updatedAt: now,
    });
    await dataService.setDocument('circles', circleId, {
      membersCount: (circle.membersCount || 0) + 1,
      updatedAt: now,
    });
    await dataService
      .createDocument('notifications', {
        recipientUid: targetUid,
        senderName: circle.name,
        senderAvatar: circle.avatarUrl,
        title: lt(`Approved to join ${circle.name}`, `Disetujui bergabung ke ${circle.name}`),
        message: lt('Your Circle membership request has been accepted.', 'Permintaan keanggotaan Circle Anda telah diterima.'),
        type: 'circle',
        read: false,
        targetUrl: `/circles/${circleId}`,
        createdAt: now,
      })
      .catch(() => {});
  } else {
    await dataService.deleteDocument('circle_members', memberId);
  }
}

export async function updateCircleModerationSettings(
  circleId: string,
  patch: {
    rules?: string[];
    slowModeSec?: number;
    wordFilter?: string[];
    visibility?: 'public' | 'private';
    regenerateInvite?: boolean;
  }
): Promise<CircleDoc> {
  const { circle } = await requireCircleModerator(circleId);
  const now = new Date().toISOString();
  const next: Partial<CircleDoc> = {
    rules: patch.rules ?? circle.rules,
    slowModeSec:
      typeof patch.slowModeSec === 'number' ? Math.max(0, Math.min(300, patch.slowModeSec)) : circle.slowModeSec,
    wordFilter: patch.wordFilter ?? circle.wordFilter,
    visibility: patch.visibility ?? circle.visibility,
    inviteCode: patch.regenerateInvite
      ? Math.random().toString(36).slice(2, 8).toUpperCase()
      : circle.inviteCode,
    updatedAt: now,
  };
  await dataService.setDocument('circles', circleId, next);
  return { ...circle, ...next };
}

export async function setCircleMemberRole(
  circleId: string,
  targetUid: string,
  role: 'moderator' | 'member'
): Promise<void> {
  const { user, circle } = await requireCircleModerator(circleId);
  if (circle.ownerUid !== user.id && user.role !== 'admin') {
    throw new Error(lt('Only the Circle owner can change moderator roles.', 'Hanya pemilik Circle yang dapat mengubah peran moderator.'));
  }
  if (targetUid === circle.ownerUid) return;
  await dataService.setDocument('circle_members', `${circleId}_${targetUid}`, {
    role,
    updatedAt: new Date().toISOString(),
  });
}

export async function muteKickBanCircleMember(
  circleId: string,
  targetUid: string,
  action: 'mute' | 'unmute' | 'kick' | 'ban' | 'unban',
  muteMinutes = 15
): Promise<void> {
  const { circle } = await requireCircleModerator(circleId);
  if (targetUid === circle.ownerUid) {
    throw new Error(lt('Cannot sanction the Circle owner.', 'Tidak dapat mengenakan sanksi pada pemilik Circle.'));
  }
  const memberId = `${circleId}_${targetUid}`;
  const mem = await dataService.getDocument<CircleMemberDoc>('circle_members', memberId);
  if (!mem) return;
  const now = new Date().toISOString();

  if (action === 'mute') {
    await dataService.setDocument('circle_members', memberId, {
      mutedUntil: new Date(Date.now() + muteMinutes * 60_000).toISOString(),
      updatedAt: now,
    });
  } else if (action === 'unmute') {
    await dataService.setDocument('circle_members', memberId, {
      mutedUntil: undefined,
      updatedAt: now,
    });
  } else if (action === 'kick') {
    await dataService.setDocument('circle_members', memberId, { managedByOwner: true });
    await dataService.deleteDocument('circle_members', memberId);
    if (mem.status === 'active') {
      await dataService.setDocument('circles', circleId, {
        membersCount: Math.max(1, (circle.membersCount || 1) - 1),
        updatedAt: now,
      });
    }
  } else if (action === 'ban') {
    await dataService.setDocument('circle_members', memberId, {
      status: 'banned',
      role: 'member',
      updatedAt: now,
    });
    if (mem.status === 'active') {
      await dataService.setDocument('circles', circleId, {
        membersCount: Math.max(1, (circle.membersCount || 1) - 1),
        updatedAt: now,
      });
    }
  } else if (action === 'unban') {
    await dataService.setDocument('circle_members', memberId, { managedByOwner: true });
    await dataService.deleteDocument('circle_members', memberId);
  }
}

export async function createCircleRoom(
  circleId: string,
  name: string,
  description = ''
): Promise<CircleRoomDoc> {
  const { user } = await requireCircleModerator(circleId);
  const cleanName = name.trim().toLowerCase().replace(/[^a-z0-9-_ ]/g, '').replace(/\s+/g, '-').slice(0, 30);
  if (!cleanName) throw new Error(lt('Invalid chat room name.', 'Nama ruang chat tidak valid.'));
  const existing = await dataService.queryDocuments<CircleRoomDoc>('circle_rooms', {
    filters: [{ field: 'circleId', op: '==', value: circleId }],
    limit: 50,
  });
  const payload: Omit<CircleRoomDoc, 'id'> = {
    circleId,
    name: cleanName,
    description: description.trim().slice(0, 120),
    createdByUid: user.id,
    order: existing.docs.length,
    createdAt: new Date().toISOString(),
  };
  const id = await dataService.createDocument('circle_rooms', payload);
  return { id, ...payload };
}

export async function sendCircleMessage(input: {
  circleId: string;
  roomId: string;
  text?: string;
  imageFile?: File | null;
  sharedVideo?: SharedVideoSnapshot;
}): Promise<CircleMessageDoc> {
  const user = requireUser();
  enforceRateLimit({
    key: `circle_msg_${user.id}`,
    maxActions: 15,
    windowMs: 10_000,
    burstMaxActions: 6,
    burstWindowMs: 2_500,
    cooldownMs: 10_000,
    label: lt('circle room message', 'pesan ruang circle'),
  });

  const circle = await dataService.getDocument<CircleDoc>('circles', input.circleId);
  if (!circle) throw new Error(lt('Circle not found.', 'Circle tidak ditemukan.'));

  const member = await dataService.getDocument<CircleMemberDoc>(
    'circle_members',
    `${input.circleId}_${user.id}`
  );
  if (!member || member.status !== 'active') {
    throw new Error(lt('Join this Circle first to send messages.', 'Bergabunglah ke Circle ini terlebih dahulu untuk mengirim pesan.'));
  }
  if (member.mutedUntil && new Date(member.mutedUntil).getTime() > Date.now()) {
    const mins = Math.max(1, Math.ceil((new Date(member.mutedUntil).getTime() - Date.now()) / 60_000));
    throw new Error(ltf("youAreMutedInThisCircle", "Anda sedang dibisukan (mute) di Circle ini ({mins} menit tersisa).", { mins }));
  }

  const isPrivileged = member.role === 'owner' || member.role === 'moderator' || user.role === 'admin';
  const cleanText = (input.text || '').trim().slice(0, 1500);
  if (!cleanText && !input.imageFile && !input.sharedVideo) {
    throw new Error(lt('Message cannot be empty.', 'Pesan tidak boleh kosong.'));
  }

  // Word filter enforcement
  if (!isPrivileged && circle.wordFilter && circle.wordFilter.length > 0 && cleanText) {
    const matched = findBlockedWords(cleanText, circle.wordFilter);
    if (matched.length > 0) {
      throw new Error(ltf("messageContainsABlockedWordIn", "Pesan mengandung kata terlarang di Circle ini ({value1}).", { value1: matched[0] }));
    }
  }

  // Slow mode check
  if (!isPrivileged && circle.slowModeSec > 0) {
    const recentMsgs = await dataService.queryDocuments<CircleMessageDoc>('circle_messages', {
      filters: [
        { field: 'roomId', op: '==', value: input.roomId },
        { field: 'senderUid', op: '==', value: user.id },
      ],
      sorts: [{ field: 'createdAt', direction: 'desc' }],
      limit: 1,
    });
    const waitSec = checkSlowModeRemainingSec({
      lastSentAtIso: recentMsgs.docs[0]?.createdAt,
      slowModeSec: circle.slowModeSec,
      isPrivileged,
    });
    if (waitSec > 0) {
      throw new Error(ltf("slowModeEnabledSWaitS", "Mode lambat aktif ({slowModeSec} dtk). Tunggu {waitSec} detik lagi.", { slowModeSec: circle.slowModeSec, waitSec }));
    }
  }

  let imageUrl: string | undefined;
  if (input.imageFile) {
    imageUrl = await compressAndUploadSocialImage(input.imageFile, 'circle_chat');
  }

  const now = new Date().toISOString();
  const payload: Omit<CircleMessageDoc, 'id'> = {
    circleId: input.circleId,
    roomId: input.roomId,
    senderUid: user.id,
    senderName: user.displayName,
    senderAvatar: user.avatarUrl || '',
    text: cleanText,
    imageUrl,
    sharedVideo: input.sharedVideo,
    isDeleted: false,
    createdAt: now,
  };
  const id = await dataService.createDocument('circle_messages', payload);
  return { id, ...payload };
}

export async function deleteCircleMessage(circleId: string, messageId: string): Promise<void> {
  const user = requireUser();
  const msg = await dataService.getDocument<CircleMessageDoc>('circle_messages', messageId);
  if (!msg) return;
  if (msg.senderUid !== user.id) {
    await requireCircleModerator(circleId);
  }
  await dataService.setDocument('circle_messages', messageId, {
    text: lt('Message deleted by moderator', 'Pesan dihapus oleh moderator'),
    imageUrl: undefined,
    sharedVideo: undefined,
    isDeleted: true,
  });
}

export function subscribeCircleRooms(
  circleId: string,
  callback: (rooms: CircleRoomDoc[]) => void
): () => void {
  return dataService.subscribeQuery<CircleRoomDoc>(
    'circle_rooms',
    {
      filters: [{ field: 'circleId', op: '==', value: circleId }],
      sorts: [{ field: 'order', direction: 'asc' }],
      limit: 30,
    },
    (res) => callback(res.docs)
  );
}

export function subscribeCircleMessages(
  roomId: string,
  callback: (msgs: CircleMessageDoc[]) => void
): () => void {
  return dataService.subscribeQuery<CircleMessageDoc>(
    'circle_messages',
    {
      filters: [{ field: 'roomId', op: '==', value: roomId }],
      sorts: [{ field: 'createdAt', direction: 'asc' }],
      limit: 1000,
    },
    (res) => callback(res.docs)
  );
}

export async function createCircleWatchPartyEvent(input: {
  circleId: string;
  title: string;
  description?: string;
  videoId: string;
  videoTitle: string;
  videoThumbnailUrl: string;
  scheduledAt: string;
}): Promise<CircleEventDoc> {
  const { user, circle } = await requireCircleModerator(input.circleId);
  const cleanTitle = input.title.trim().slice(0, 80);
  if (!cleanTitle) throw new Error(lt('Watch Party event title is required.', 'Judul acara Nonton Bareng wajib diisi.'));

  const now = new Date().toISOString();
  const payload: Omit<CircleEventDoc, 'id'> = {
    circleId: circle.id,
    circleName: circle.name,
    title: cleanTitle,
    description: input.description?.trim().slice(0, 300),
    videoId: input.videoId,
    videoTitle: input.videoTitle,
    videoThumbnailUrl: input.videoThumbnailUrl,
    scheduledAt: input.scheduledAt || now,
    hostUid: user.id,
    hostName: user.displayName,
    rsvpUids: [user.id],
    reminderUids: [user.id],
    createdAt: now,
    updatedAt: now,
  };
  const id = await dataService.createDocument('circle_events', payload);

  // Notify active circle members
  const members = await dataService.queryDocuments<CircleMemberDoc>('circle_members', {
    filters: [{ field: 'circleId', op: '==', value: circle.id }],
    limit: 200,
  });
  for (const m of members.docs) {
    if (m.status !== 'active' || m.uid === user.id) continue;
    await dataService
      .createDocument('notifications', {
        recipientUid: m.uid,
        senderUid: user.id,
        senderName: circle.name,
        senderAvatar: circle.avatarUrl,
        title: lt(`Watch Party: ${cleanTitle}`, `Nonton Bareng: ${cleanTitle}`),
        message: lt(
          `${circle.name} scheduled Watch Party "${input.videoTitle}"`,
          `${circle.name} menjadwalkan Watch Party "${input.videoTitle}"`
        ),
        type: 'circle',
        read: false,
        targetUrl: `/circles/${circle.id}`,
        createdAt: now,
      })
      .catch(() => {});
  }

  return { id, ...payload };
}

export async function toggleEventRsvp(eventId: string): Promise<CircleEventDoc> {
  const user = requireUser();
  const ev = await dataService.getDocument<CircleEventDoc>('circle_events', eventId);
  if (!ev) throw new Error(lt('Event not found.', 'Acara tidak ditemukan.'));
  const has = ev.rsvpUids.includes(user.id);
  const rsvpUids = has ? ev.rsvpUids.filter((id) => id !== user.id) : [...ev.rsvpUids, user.id];
  const updated = { ...ev, rsvpUids, updatedAt: new Date().toISOString() };
  await dataService.setDocument('circle_events', eventId, {
    rsvpUids,
    updatedAt: updated.updatedAt,
  });
  return updated;
}

export async function toggleEventReminder(eventId: string): Promise<CircleEventDoc> {
  const user = requireUser();
  const ev = await dataService.getDocument<CircleEventDoc>('circle_events', eventId);
  if (!ev) throw new Error(lt('Event not found.', 'Acara tidak ditemukan.'));
  const has = (ev.reminderUids || []).includes(user.id);
  const reminderUids = has
    ? (ev.reminderUids || []).filter((id) => id !== user.id)
    : [...(ev.reminderUids || []), user.id];
  const updated = { ...ev, reminderUids, updatedAt: new Date().toISOString() };
  await dataService.setDocument('circle_events', eventId, {
    reminderUids,
    updatedAt: updated.updatedAt,
  });
  return updated;
}

export function subscribeCircleEvents(
  circleId: string,
  callback: (events: CircleEventDoc[]) => void
): () => void {
  return dataService.subscribeQuery<CircleEventDoc>(
    'circle_events',
    {
      filters: [{ field: 'circleId', op: '==', value: circleId }],
      sorts: [{ field: 'scheduledAt', direction: 'asc' }],
      limit: 50,
    },
    (res) => callback(res.docs)
  );
}

// =========================================================================
// Helper: Build SharedVideoSnapshot from VideoItem / VideoDoc
// =========================================================================

export function buildSharedVideoSnapshot(
  video: {
    id: string;
    title: string;
    thumbnailUrl?: string;
    channelId?: string;
    channelName: string;
    duration?: string | number;
    durationFormatted?: string;
  },
  startAtSec?: number
): SharedVideoSnapshot {
  return {
    videoId: video.id,
    title: video.title,
    thumbnailUrl: video.thumbnailUrl || './thumbnails/demo_vid_01.jpg',
    channelId: video.channelId || '',
    channelName: video.channelName || lt('KuroTube Creator', 'Kreator KuroTube'),
    durationFormatted:
      video.durationFormatted ||
      (typeof video.duration === 'string' ? video.duration : undefined),
    startAtSec:
      typeof startAtSec === 'number' && startAtSec > 0 ? Math.floor(startAtSec) : undefined,
  };
}

export async function ensureChannelExistsForUser(u: AuthUser): Promise<ChannelDoc> {
  const existing = await dataService.getDocument<ChannelDoc>('channels', u.id);
  if (existing) return existing;
  const now = new Date().toISOString();
  const ch: ChannelDoc = {
    id: u.id,
    ownerUid: u.id,
    handle: `@${u.username}`,
    title: u.displayName || u.username,
    description: u.bio || lt('Creator & viewer on KuroTube.', 'Kreator & pengamat di KuroTube.'),
    avatarUrl: u.avatarUrl || '',
    bannerUrl: u.bannerUrl || '',
    subscribersCount: 0,
    videosCount: 0,
    viewsCount: 0,
    verified: false,
    links: u.links || [],
    createdAt: now,
    updatedAt: now,
  };
  await dataService.setDocument('channels', ch.id, ch);
  return ch;
}
