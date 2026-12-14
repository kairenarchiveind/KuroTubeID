import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Archive,
  ArrowLeft,
  Ban,
  Bell,
  BellOff,
  Check,
  Film,
  ImagePlus,
  MessageCirclePlus,
  Pin,
  Search,
  Send,
  Smile,
  Users,
  X,
} from 'lucide-react';
import { authService, AuthUser } from '../services';
import {
  acceptMessageRequest,
  blockOrMuteUser,
  buildSharedVideoSnapshot,
  createGroupConversation,
  createOrOpenDirectConversation,
  declineMessageRequest,
  deleteDirectMessage,
  editDirectMessage,
  getSafetySets,
  getUserDirectory,
  markConversationRead,
  searchMessagesInConversation,
  sendDirectMessage,
  setTypingStatus,
  subscribeConversationsForUser,
  subscribeMessagesForConversation,
  subscribeTypingForConversation,
  toggleConversationFlag,
  toggleDmMessageReaction,
} from '../services/socialService';
import { formatRelativeTime, getPublicVideoDocs, toVideoItem } from '../services/videoService';
import {
  ConversationDoc,
  ConversationMemberInfo,
  DirectMessageDoc,
  SharedVideoSnapshot,
  VideoItem,
} from '../types';
import { Avatar } from '../components/common/Displays';
import { Modal } from '../components/common/Overlays';
import { Button } from '../components/common/Button';
import { ExternalLinkModal } from '../components/common/ExternalLinkModal';
import {
  AnimatedExpandablePanel,
  AnimatedTabContent,
} from '../components/common/MotionPrimitives';
import { VirtualizedMessageList } from '../components/messages/VirtualizedMessageList';
import { ReportModal } from '../components/video/ReportModal';
import { useToastStore } from '../store/useToastStore';
import { soundManager } from '../services/soundManager';
import {
  checkInteractionAgainstRecipientPolicy,
  useSettingsState,
} from '../services/settingsService';
import { AntiHarassmentCheckResult } from '../services/policy';
import { getLocaleServices, useT } from '../i18n';

const QUICK_EMOJIS = ['😊', '😂', '🔥', '❤️', '👏', '😮', '🎉', '✨'];

export const MessagesPage: React.FC = () => {
  const { conversationId } = useParams<{ conversationId?: string }>();
  const navigate = useNavigate();
  const addToast = useToastStore((s) => s.addToast);
  const { language, t, tf } = useT();

  const [currentUser, setCurrentUser] = useState<AuthUser | null>(() => authService.getCurrentUser());
  const [conversations, setConversations] = useState<ConversationDoc[]>([]);
  const [hiddenUids, setHiddenUids] = useState<Set<string>>(new Set());
  const [inboxTab, setInboxTab] = useState<'all_active' | 'archive' | 'personal' | 'group' | 'requests'>('all_active');
  const [inboxDir, setInboxDir] = useState<number>(1);
  const [inboxSearchOpen, setInboxSearchOpen] = useState(false);
  const handleSelectInboxTab = (
    next: 'all_active' | 'archive' | 'personal' | 'group' | 'requests'
  ) => {
    const order = ['all_active', 'archive', 'personal', 'group', 'requests'] as const;
    setInboxTab((prev) => {
      if (prev === next) return prev;
      setInboxDir(order.indexOf(next) >= order.indexOf(prev) ? 1 : -1);
      return next;
    });
  };
  const [inboxSearch, setInboxSearch] = useState('');

  // Active Chat States
  const [messages, setMessages] = useState<DirectMessageDoc[]>([]);
  const [typingNames, setTypingNames] = useState<string[]>([]);
  const [composerText, setComposerText] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [sharedVideo, setSharedVideo] = useState<SharedVideoSnapshot | undefined>(undefined);
  const [replyTarget, setReplyTarget] = useState<DirectMessageDoc | null>(null);
  const [editTarget, setEditTarget] = useState<DirectMessageDoc | null>(null);
  const [showEmojiBar, setShowEmojiBar] = useState(false);
  const [sendPulseActive, setSendPulseActive] = useState(false);

  // In-chat Search
  const [chatSearchOpen, setChatSearchOpen] = useState(false);
  const [chatSearchQuery, setChatSearchQuery] = useState('');
  const [chatSearchHits, setChatSearchHits] = useState<DirectMessageDoc[]>([]);
  const [highlightMessageId, setHighlightMessageId] = useState<string | null>(null);

  // Modals
  const [newDmModalOpen, setNewDmModalOpen] = useState(false);
  const [newGroupModalOpen, setNewGroupModalOpen] = useState(false);
  const [videoPickerOpen, setVideoPickerOpen] = useState(false);
  const [directory, setDirectory] = useState<ConversationMemberInfo[]>([]);
  const [userSearch, setUserSearch] = useState('');
  const [groupTitle, setGroupTitle] = useState('');
  const [groupMembers, setGroupMembers] = useState<string[]>([]);
  const [videos, setVideos] = useState<VideoItem[]>([]);
  const [videoQuery, setVideoQuery] = useState('');
  const [externalUrl, setExternalUrl] = useState<string | null>(null);
  const [reportMsg, setReportMsg] = useState<DirectMessageDoc | null>(null);

  const typingTimerRef = useRef<number | null>(null);
  const hydratedConvRef = useRef<string | null>(null);
  const seenDmIdsRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    return authService.onAuthStateChanged(setCurrentUser);
  }, []);

  useEffect(() => {
    if (!currentUser?.id) {
      setConversations([]);
      return;
    }
    getSafetySets(currentUser.id).then((s) => setHiddenUids(s.hiddenUids)).catch(() => {});
    const unsub = subscribeConversationsForUser(currentUser.id, setConversations);
    return unsub;
  }, [currentUser?.id]);

  const { settings: userSettings } = useSettingsState();
  const [dmPolicyCheck, setDmPolicyCheck] = useState<AntiHarassmentCheckResult | null>(null);

  const activeConv = useMemo(
    () => conversations.find((c) => c.id === conversationId) || null,
    [conversations, conversationId]
  );

  useEffect(() => {
    let active = true;
    if (!activeConv || activeConv.type !== 'direct' || !currentUser?.id) {
      setDmPolicyCheck(null);
      return;
    }
    const otherUid = activeConv.participantUids.find((id) => id !== currentUser.id);
    if (!otherUid) {
      setDmPolicyCheck(null);
      return;
    }
    checkInteractionAgainstRecipientPolicy({
      targetUid: otherUid,
      actorUid: currentUser.id,
      action: 'dm',
    })
      .then((res) => {
        if (active) setDmPolicyCheck(res);
      })
      .catch(() => {
        if (active) setDmPolicyCheck(null);
      });
    return () => {
      active = false;
    };
  }, [activeConv, currentUser?.id]);

  // Subscribe messages & typing for active conversation
  useEffect(() => {
    hydratedConvRef.current = null;
    seenDmIdsRef.current.clear();
    if (!conversationId || !currentUser?.id) {
      setMessages([]);
      setTypingNames([]);
      return;
    }
    markConversationRead(conversationId).catch(() => {});
    const unsubMsgs = subscribeMessagesForConversation(conversationId, (list) => {
      if (hydratedConvRef.current !== conversationId) {
        hydratedConvRef.current = conversationId;
        seenDmIdsRef.current = new Set(list.map((m) => m.id));
      } else {
        const newlyIncoming = list.filter(
          (m) =>
            !seenDmIdsRef.current.has(m.id) &&
            !m.isDeleted &&
            m.senderUid !== currentUser.id
        );
        list.forEach((m) => seenDmIdsRef.current.add(m.id));
        if (newlyIncoming.length > 0) {
          soundManager.playReceive();
        }
      }
      setMessages(list);
      markConversationRead(conversationId).catch(() => {});
    });
    const unsubTyping = subscribeTypingForConversation(conversationId, currentUser.id, setTypingNames);
    return () => {
      unsubMsgs();
      unsubTyping();
      setTypingStatus(conversationId, false).catch(() => {});
    };
  }, [conversationId, currentUser?.id]);

  useEffect(() => {
    if (newDmModalOpen || newGroupModalOpen) {
      getUserDirectory().then(setDirectory).catch(() => {});
    }
  }, [newDmModalOpen, newGroupModalOpen]);

  useEffect(() => {
    if (videoPickerOpen) {
      getPublicVideoDocs({ type: 'all' })
        .then((docs) => setVideos(docs.map((d) => toVideoItem(d, language))))
        .catch(() => {});
    }
  }, [videoPickerOpen, language]);

  const getConvDisplay = (conv: ConversationDoc) => {
    if (!currentUser) return { name: 'Chat', avatar: '', otherUid: '' };
    if (conv.type === 'group') {
      return {
        name: conv.title || `${t('Group', 'Grup')} (${conv.participants.length})`,
        avatar: conv.avatarUrl || conv.participants[0]?.avatarUrl || '',
        otherUid: '',
      };
    }
    const other = conv.participants.find((p) => p.uid !== currentUser.id) || conv.participants[0];
    return {
      name: other?.displayName || t('User', 'Pengguna'),
      avatar: other?.avatarUrl || '',
      otherUid: other?.uid || '',
    };
  };

  const visibleConversations = useMemo(() => {
    if (!currentUser) return [];
    const uid = currentUser.id;
    return conversations.filter((c) => {
      if (c.type === 'direct') {
        const otherUid = c.participantUids.find((id) => id !== uid);
        if (otherUid && hiddenUids.has(otherUid)) return false;
      }
      const archived = Boolean(c.archivedBy?.[uid]);
      const isIncomingRequest = c.status === 'request' && c.requestedByUid !== uid;
      if (inboxTab === 'archive') return archived;
      if (archived) return false;
      if (inboxTab === 'requests') return isIncomingRequest;
      if (isIncomingRequest) return false;
      if (inboxTab === 'personal') return c.type === 'direct';
      if (inboxTab === 'group') return c.type === 'group';
      return true;
    }).filter((c) => {
      if (!inboxSearch.trim()) return true;
      const meta = getConvDisplay(c);
      return (
        meta.name.toLowerCase().includes(inboxSearch.toLowerCase()) ||
        (c.lastMessageText || '').toLowerCase().includes(inboxSearch.toLowerCase())
      );
    });
  }, [conversations, currentUser, hiddenUids, inboxTab, inboxSearch]);

  const pendingRequestsCount = useMemo(() => {
    if (!currentUser) return 0;
    return conversations.filter(
      (c) =>
        !c.archivedBy?.[currentUser.id] &&
        c.status === 'request' &&
        c.requestedByUid !== currentUser.id
    ).length;
  }, [conversations, currentUser]);

  const handleTypingChange = (val: string) => {
    setComposerText(val);
    if (!conversationId) return;
    setTypingStatus(conversationId, val.trim().length > 0).catch(() => {});
    if (typingTimerRef.current) window.clearTimeout(typingTimerRef.current);
    typingTimerRef.current = window.setTimeout(() => {
      if (conversationId) setTypingStatus(conversationId, false).catch(() => {});
    }, 3000);
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!conversationId) return;
    try {
      if (editTarget) {
        await editDirectMessage(editTarget.id, composerText);
        soundManager.playConfirm();
        setEditTarget(null);
        setComposerText('');
        addToast(t('Message updated.', 'Pesan diperbarui.'), 'info');
        return;
      }
      if (!composerText.trim() && !imageFile && !sharedVideo) {
        addToast(t('Write a message or attach media first.', 'Tulis pesan atau lampirkan media terlebih dahulu.'), 'warning');
        return;
      }
      await sendDirectMessage({
        conversationId,
        text: composerText,
        imageFile,
        sharedVideo,
        replyTo: replyTarget
          ? {
              messageId: replyTarget.id,
              senderName: replyTarget.senderName,
              textPreview: (replyTarget.text || t('[Attachment]', '[Lampiran]')).slice(0, 60),
            }
          : undefined,
      });
      soundManager.playSend();
      setSendPulseActive(true);
      window.setTimeout(() => setSendPulseActive(false), 520);
      setComposerText('');
      setImageFile(null);
      setSharedVideo(undefined);
      setReplyTarget(null);
      setShowEmojiBar(false);
    } catch (err: any) {
      addToast(err?.message || t('Failed to send message.', 'Gagal mengirim pesan.'), 'error');
    }
  };

  const handleInChatSearch = async (q: string) => {
    setChatSearchQuery(q);
    if (!conversationId || !q.trim()) {
      setChatSearchHits([]);
      setHighlightMessageId(null);
      return;
    }
    const hits = await searchMessagesInConversation(conversationId, q);
    setChatSearchHits(hits);
    if (hits[0]) setHighlightMessageId(hits[0].id);
  };

  if (!currentUser) {
    return (
      <div className="w-full max-w-lg mx-auto px-4 py-12 text-center font-['KuroFont'] space-y-3">
        <h1 className="text-lg font-black text-white">{t('Direct Messages', 'Pesan Langsung (DM)')}</h1>
        <p className="text-xs text-slate-400">
          {t(
            'Sign in to your KuroTube account to send direct messages and join real-time group chats.',
            'Masuk ke akun KuroTube Anda untuk mengirim pesan pribadi dan obrolan grup real-time.'
          )}
        </p>
        <Button type="button" variant="primary" size="sm" data-sfx="navigation" onClick={() => navigate('/login')}>
          {t('Sign In', 'Masuk ke Akun')}
        </Button>
      </div>
    );
  }

  const activeMeta = activeConv ? getConvDisplay(activeConv) : null;
  const recipientLastReadIso =
    activeConv && activeMeta?.otherUid ? activeConv.lastReadAt?.[activeMeta.otherUid] : undefined;
  const showReadReceipts = currentUser.preferences?.privacy?.readReceiptsEnabled !== false;
  const isIncomingRequestActive =
    Boolean(activeConv) &&
    activeConv!.status === 'request' &&
    activeConv!.requestedByUid !== currentUser.id;

  return (
    <div className="w-full max-w-4xl mx-auto px-2 sm:px-4 pt-2 pb-2 font-['KuroFont'] h-[calc(100dvh-7rem-env(safe-area-inset-bottom,0px))] flex gap-3">
      {/* Left Pane: Inbox List */}
      <div
        className={`${
          conversationId ? 'hidden md:flex' : 'flex'
        } w-full md:w-80 shrink-0 flex-col bg-[#080d18] border border-[#1d273c] rounded-2xl overflow-hidden`}
      >
        <div className="px-3.5 pt-3.5 pb-3 border-b border-[#192235] space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h1 className="text-xl font-black text-white tracking-tight">{t('Conversations', 'Percakapan')}</h1>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                data-sfx="regular"
                onClick={() => setInboxSearchOpen((p) => !p)}
                aria-label={t('Search conversations', 'Cari percakapan')}
                className={`min-w-[36px] min-h-[36px] rounded-full border flex items-center justify-center cursor-pointer transition-colors ${
                  inboxSearchOpen
                    ? 'bg-[#2596be]/20 border-[#38bdf8] text-[#38bdf8]'
                    : 'bg-[#121928] border-[#222d44] hover:border-[#38bdf8] text-slate-300'
                }`}
              >
                <Search className="w-4 h-4" />
              </button>
              <button
                type="button"
                data-sfx="regular"
                onClick={() => setNewDmModalOpen(true)}
                data-testid="new_dm_button"
                aria-label={t('New 1-on-1 chat', 'Obrolan 1-on-1 baru')}
                className="min-w-[36px] min-h-[36px] rounded-full bg-[#121928] border border-[#222d44] hover:border-[#38bdf8] text-[#38bdf8] flex items-center justify-center cursor-pointer"
              >
                <MessageCirclePlus className="w-4 h-4" />
              </button>
              <button
                type="button"
                data-sfx="regular"
                onClick={() => setNewGroupModalOpen(true)}
                data-testid="new_group_button"
                aria-label={t('Create group chat', 'Buat grup chat')}
                className="min-w-[36px] min-h-[36px] rounded-full bg-[#121928] border border-[#222d44] hover:border-[#f472b6] text-[#f472b6] flex items-center justify-center cursor-pointer"
              >
                <Users className="w-4 h-4" />
              </button>
            </div>
          </div>

          {inboxSearchOpen && (
            <div className="flex items-center gap-2 px-3 py-2 rounded-full bg-[#111829] border border-[#24324d]">
              <Search className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <input
                type="text"
                autoFocus
                value={inboxSearch}
                onChange={(e) => setInboxSearch(e.target.value)}
                placeholder={t('Search conversations...', 'Cari percakapan...')}
                className="flex-1 bg-transparent text-xs text-white outline-none"
              />
              {inboxSearch && (
                <button
                  type="button"
                  onClick={() => setInboxSearch('')}
                  className="text-slate-400 hover:text-white cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          )}

          {/* 4 Header Filter Pills: All Active, Archive, Personal, Group */}
          <div className="grid grid-cols-4 gap-1.5 w-full">
            {(
              [
                { key: 'all_active', label: t('All Active', 'Aktif') },
                { key: 'archive', label: t('Archive', 'Arsip') },
                { key: 'personal', label: t('Personal', 'Pribadi') },
                { key: 'group', label: t('Group', 'Grup') },
              ] as const
            ).map((tab) => {
              const active = inboxTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  data-sfx="regular"
                  data-testid={`msg_tab_${tab.key}`}
                  onClick={() => handleSelectInboxTab(tab.key)}
                  className={`kuro-press w-full py-2 px-1 rounded-full text-[11px] font-bold transition-colors duration-150 cursor-pointer text-center truncate ${
                    active
                      ? 'bg-[#2a3346] text-white border border-[#3c4a66]'
                      : 'bg-[#121826] text-slate-400 hover:text-slate-200 border border-[#1d2638]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {pendingRequestsCount > 0 && (
            <button
              type="button"
              data-sfx="regular"
              onClick={() =>
                handleSelectInboxTab(inboxTab === 'requests' ? 'all_active' : 'requests')
              }
              className={`w-full px-3 py-1.5 rounded-xl border text-[11px] font-bold flex items-center justify-between cursor-pointer transition-colors ${
                inboxTab === 'requests'
                  ? 'bg-[#f472b6]/20 border-[#f472b6]/50 text-[#f472b6]'
                  : 'bg-[#12192a] border-[#242e44] text-slate-300 hover:border-[#f472b6]/40'
              }`}
            >
              <span>{t('Incoming Message Requests', 'Permintaan Pesan Masuk')}</span>
              <span className="px-1.5 py-0.5 rounded-full bg-[#f472b6] text-white text-[10px] font-black">
                {pendingRequestsCount}
              </span>
            </button>
          )}
        </div>

        <div className="flex-1 overflow-y-auto">
          <AnimatedTabContent
            tabKey={inboxTab}
            direction={inboxDir}
            className="divide-y divide-[#141c2d]"
          >
          {visibleConversations.length === 0 ? (
            <div className="p-6 text-center text-xs text-slate-400">
              {t('No conversations in this tab yet.', 'Belum ada percakapan di tab ini.')}
            </div>
          ) : (
            visibleConversations.map((conv) => {
              const meta = getConvDisplay(conv);
              const unread = conv.unreadCounts?.[currentUser.id] || 0;
              const isPinned = Boolean(conv.pinnedBy?.[currentUser.id]);
              const isMuted = Boolean(conv.mutedBy?.[currentUser.id]);
              const active = conv.id === conversationId;
              return (
                <button
                  key={conv.id}
                  type="button"
                  data-sfx="navigation"
                  onClick={() => navigate(`/messages/${conv.id}`)}
                  className={`kuro-press w-full px-3.5 py-3 flex items-center gap-3 text-left transition-colors duration-150 cursor-pointer ${
                    active ? 'bg-[#162238]' : 'hover:bg-[#101828]'
                  }`}
                >
                  <Avatar
                    src={meta.avatar}
                    fallbackText={meta.name.slice(0, 2).toUpperCase()}
                    size="md"
                  />
                  <div className="min-w-0 flex-1 space-y-0.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs sm:text-sm font-bold text-white truncate flex items-center gap-1">
                        {isPinned && <Pin className="w-3 h-3 text-[#38bdf8] shrink-0" />}
                        <span className="truncate">{meta.name}</span>
                        {isMuted && <BellOff className="w-3 h-3 text-slate-500 shrink-0" />}
                      </span>
                      <span className="text-[11px] font-semibold text-slate-400 shrink-0">
                        {formatRelativeTime(conv.lastMessageAt, language)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs text-slate-400 truncate">
                        {conv.lastMessageText || t('No messages yet', 'Belum ada pesan')}
                      </span>
                      {unread > 0 && (
                        <span className="min-w-[18px] h-[18px] px-1 rounded-full bg-[#38bdf8] text-[#050811] text-[10px] font-black flex items-center justify-center shrink-0">
                          {unread}
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              );
            })
          )}
          </AnimatedTabContent>
        </div>
      </div>

      {/* Right Pane: Active Chat */}
      <div
        className={`${
          conversationId ? 'flex' : 'hidden md:flex'
        } flex-1 flex-col bg-[#0c1220] border border-[#242e44] rounded-2xl overflow-hidden min-w-0`}
      >
        <AnimatedTabContent
          tabKey={conversationId || 'empty'}
          direction={conversationId ? 1 : -1}
          className="flex-1 flex flex-col min-h-0"
        >
        {!activeConv || !activeMeta ? (
          <div className="flex-1 flex flex-col items-center justify-center p-6 text-center space-y-2 text-slate-400">
            <MessageCirclePlus className="w-10 h-10 text-[#38bdf8]" />
            <p className="text-sm font-bold text-white">{t('Select or Start a Chat', 'Pilih atau Mulai Obrolan')}</p>
            <p className="text-xs max-w-xs">
              {t(
                'Send real-time 1-on-1 messages or create groups of up to 50 members with KuroTube video sharing.',
                'Kirim pesan real-time 1-on-1 atau buat grup hingga 50 anggota lengkap dengan berbagi video KuroTube.'
              )}
            </p>
          </div>
        ) : (
          <>
            {/* Chat Header */}
            <div className="px-3 py-2.5 border-b border-[#242e44] bg-[#070c18] flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <button
                  type="button"
                  data-sfx="navigation"
                  onClick={() => navigate('/messages')}
                  aria-label={t('Back to messages list', 'Kembali ke daftar pesan')}
                  className="md:hidden min-w-[40px] min-h-[40px] rounded-xl text-slate-300 hover:text-white flex items-center justify-center cursor-pointer"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <Avatar
                  src={activeMeta.avatar}
                  fallbackText={activeMeta.name.slice(0, 2).toUpperCase()}
                  size="sm"
                />
                <div className="min-w-0">
                  <div className="text-xs sm:text-sm font-bold text-white truncate">
                    {activeMeta.name}
                  </div>
                  <div className="text-[10px] text-[#38bdf8] truncate">
                    {typingNames.length > 0
                      ? `${typingNames.join(', ')} ${t('is typing...', 'sedang mengetik...')}`
                      : activeConv.type === 'group'
                      ? `${activeConv.participants.length}/50 ${t('members', 'anggota')}`
                      : t('Direct Chat', 'Obrolan Pribadi')}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  data-sfx={chatSearchOpen ? 'cancel' : 'regular'}
                  onClick={() => setChatSearchOpen((p) => !p)}
                  aria-label={t('Search in chat', 'Cari di dalam chat')}
                  className="p-2 rounded-xl text-slate-300 hover:text-white hover:bg-[#141824] cursor-pointer"
                >
                  <Search className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  data-sfx={activeConv.pinnedBy?.[currentUser.id] ? 'toggleOff' : 'toggleOn'}
                  onClick={() =>
                    toggleConversationFlag(
                      activeConv.id,
                      'pinned',
                      !activeConv.pinnedBy?.[currentUser.id]
                    )
                  }
                  aria-label={t('Pin chat', 'Sematkan chat')}
                  className={`p-2 rounded-xl cursor-pointer ${
                    activeConv.pinnedBy?.[currentUser.id]
                      ? 'text-[#38bdf8] bg-[#2596be]/15'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Pin className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  data-sfx={activeConv.mutedBy?.[currentUser.id] ? 'toggleOff' : 'toggleOn'}
                  onClick={() =>
                    toggleConversationFlag(
                      activeConv.id,
                      'muted',
                      !activeConv.mutedBy?.[currentUser.id]
                    )
                  }
                  aria-label={t('Mute chat notifications', 'Bisukan notifikasi chat')}
                  className={`p-2 rounded-xl cursor-pointer ${
                    activeConv.mutedBy?.[currentUser.id]
                      ? 'text-amber-400 bg-amber-500/15'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {activeConv.mutedBy?.[currentUser.id] ? (
                    <BellOff className="w-4 h-4" />
                  ) : (
                    <Bell className="w-4 h-4" />
                  )}
                </button>
                <button
                  type="button"
                  data-sfx="none"
                  onClick={async () => {
                    const next = !activeConv.archivedBy?.[currentUser.id];
                    await toggleConversationFlag(activeConv.id, 'archived', next);
                    if (next) soundManager.playCancel();
                    else soundManager.playConfirm();
                    addToast(
                      next
                        ? t('Conversation archived.', 'Percakapan diarsipkan.')
                        : t('Unarchived.', 'Dikeluarkan dari arsip.'),
                      'info'
                    );
                    if (next) navigate('/messages');
                  }}
                  aria-label={t('Archive chat', 'Arsipkan chat')}
                  className="p-2 rounded-xl text-slate-400 hover:text-white cursor-pointer"
                >
                  <Archive className="w-4 h-4" />
                </button>
                {activeConv.type === 'direct' && activeMeta.otherUid && (
                  <button
                    type="button"
                    data-sfx="none"
                    onClick={async () => {
                      await blockOrMuteUser({
                        targetUid: activeMeta.otherUid,
                        targetName: activeMeta.name,
                        mode: 'block',
                      });
                      soundManager.playCancel();
                      addToast(tf("blocked_2", "{name} diblokir.", { name: activeMeta.name }), 'warning');
                      navigate('/messages');
                    }}
                    aria-label={t('Block user', 'Blokir pengguna')}
                    className="p-2 rounded-xl text-slate-400 hover:text-rose-400 cursor-pointer"
                  >
                    <Ban className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* In-chat Search Strip */}
            <AnimatedExpandablePanel
              isOpen={chatSearchOpen}
              className="px-3 py-2 border-b border-[#242e44] bg-[#090e1a] space-y-1.5"
            >
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={chatSearchQuery}
                    onChange={(e) => handleInChatSearch(e.target.value)}
                    placeholder={t('Search messages or video titles...', 'Cari isi pesan atau judul video...')}
                    className="flex-1 rounded-lg bg-[#141824] border border-[#242e44] px-2.5 py-1.5 text-xs text-white outline-none"
                  />
                  <button
                    type="button"
                    data-sfx="cancel"
                    onClick={() => {
                      setChatSearchOpen(false);
                      setChatSearchQuery('');
                      setChatSearchHits([]);
                      setHighlightMessageId(null);
                    }}
                    className="kuro-press p-1 text-slate-400 hover:text-white cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                {chatSearchHits.length > 0 && (
                  <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                    {chatSearchHits.slice(0, 6).map((hit) => (
                      <button
                        key={hit.id}
                        type="button"
                        data-sfx="navigation"
                        onClick={() => setHighlightMessageId(hit.id)}
                        className="kuro-press px-2 py-1 rounded-md bg-[#141824] border border-[#242e44] text-[10px] text-slate-200 truncate max-w-[160px] cursor-pointer"
                      >
                        {hit.text || hit.sharedVideo?.title}
                      </button>
                    ))}
                  </div>
                )}
            </AnimatedExpandablePanel>

            {/* Message Request Banner */}
            {isIncomingRequestActive && (
              <div className="p-3 bg-[#171124] border-b border-[#f472b6]/40 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="text-slate-200">
                  <strong>{activeMeta.name}</strong> {t('is not someone you follow. Accept message request?', 'tidak Anda ikuti. Terima permintaan pesan?')}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    data-sfx="none"
                    onClick={async () => {
                      await declineMessageRequest(activeConv.id);
                      soundManager.playCancel();
                      addToast(t('Message request declined.', 'Permintaan pesan ditolak.'), 'info');
                      navigate('/messages');
                    }}
                    className="px-3 py-1.5 rounded-lg bg-[#1a2234] text-rose-300 font-bold cursor-pointer"
                  >
                    {t('Decline', 'Tolak')}
                  </button>
                  <button
                    type="button"
                    data-sfx="none"
                    onClick={async () => {
                      await acceptMessageRequest(activeConv.id);
                      soundManager.playFriendAccepted();
                      addToast(t('Message request accepted!', 'Permintaan pesan diterima!'), 'success');
                    }}
                    className="px-3 py-1.5 rounded-lg bg-[#2596be] text-white font-bold cursor-pointer"
                  >
                    {t('Accept', 'Terima')}
                  </button>
                </div>
              </div>
            )}

            {/* Anti-Harassment DM Restriction Notice (S04-09c) */}
            {dmPolicyCheck && !dmPolicyCheck.allowed && (
              <div
                role="status"
                data-testid="dm_policy_restricted_banner"
                className="px-3 py-2 bg-amber-950/50 border-b border-amber-500/40 text-xs text-amber-200"
              >
                {dmPolicyCheck.messageKey
                  ? getLocaleServices(language).policyAntiHarassment[dmPolicyCheck.messageKey]
                  : dmPolicyCheck.messageEn}
              </div>
            )}

            {/* 60fps Virtualized Message List */}
            <VirtualizedMessageList
              messages={messages}
              currentUid={currentUser.id}
              recipientLastReadIso={recipientLastReadIso}
              showReadReceipts={showReadReceipts}
              highlightMessageId={highlightMessageId}
              collapseMentionedMessages={userSettings['message-settings'].collapseMentionedUserMessages}
              onReply={(m) => {
                setEditTarget(null);
                setReplyTarget(m);
              }}
              onEdit={(m) => {
                setReplyTarget(null);
                setEditTarget(m);
                setComposerText(m.text);
              }}
              onDelete={(m) => deleteDirectMessage(m.id)}
              onReaction={(msgId, em) => toggleDmMessageReaction(msgId, em)}
              onReportMessage={setReportMsg}
              onExternalUrlClick={setExternalUrl}
            />

            {/* Composer Bars */}
            <AnimatedExpandablePanel
              isOpen={Boolean(replyTarget || editTarget || imageFile || sharedVideo)}
              className="px-3 py-1.5 border-t border-[#242e44] bg-[#080d17] flex items-center justify-between gap-2 text-[11px]"
            >
                <span className="text-[#38bdf8] truncate">
                  {editTarget
                    ? t('Editing message...', 'Mengedit pesan...')
                    : replyTarget
                    ? `${t('Replying to', 'Membalas')} ${replyTarget.senderName}: ${replyTarget.text.slice(0, 40)}`
                    : sharedVideo
                    ? `${t('Attached video', 'Video terlampir')}: ${sharedVideo.title}`
                    : imageFile
                    ? `${t('Image', 'Gambar')}: ${imageFile.name}`
                    : ''}
                </span>
                <button
                  type="button"
                  data-sfx="cancel"
                  onClick={() => {
                    setReplyTarget(null);
                    setEditTarget(null);
                    setImageFile(null);
                    setSharedVideo(undefined);
                  }}
                  className="kuro-press text-slate-400 hover:text-white cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
            </AnimatedExpandablePanel>

            <AnimatedExpandablePanel
              isOpen={showEmojiBar}
              className="px-3 py-1.5 border-t border-[#242e44] bg-[#080d17] flex items-center gap-2 overflow-x-auto"
            >
                {QUICK_EMOJIS.map((em) => (
                  <button
                    key={em}
                    type="button"
                    data-sfx="regular"
                    onClick={() => setComposerText((t) => t + em)}
                    className="kuro-press text-base hover:scale-125 transition-transform duration-150 cursor-pointer"
                  >
                    {em}
                  </button>
                ))}
            </AnimatedExpandablePanel>

            <form
              onSubmit={handleSend}
              className="p-2.5 border-t border-[#242e44] bg-[#070c18] flex items-center gap-1.5"
            >
              <button
                type="button"
                data-sfx={showEmojiBar ? 'cancel' : 'regular'}
                onClick={() => setShowEmojiBar((p) => !p)}
                aria-label="Emoji"
                className="min-w-[38px] min-h-[38px] rounded-xl text-slate-400 hover:text-amber-300 flex items-center justify-center cursor-pointer"
              >
                <Smile className="w-4 h-4" />
              </button>
              <label
                data-sfx="regular"
                aria-label={t('Attach image', 'Lampiran gambar')}
                className="min-w-[38px] min-h-[38px] rounded-xl text-slate-400 hover:text-[#38bdf8] flex items-center justify-center cursor-pointer"
              >
                <ImagePlus className="w-4 h-4" />
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    if (e.target.files?.[0]) setImageFile(e.target.files[0]);
                    e.target.value = '';
                  }}
                  className="hidden"
                />
              </label>
              <button
                type="button"
                data-sfx="regular"
                onClick={() => setVideoPickerOpen(true)}
                aria-label={t('Attach video', 'Lampirkan video')}
                className="min-w-[38px] min-h-[38px] rounded-xl text-slate-400 hover:text-[#f472b6] flex items-center justify-center cursor-pointer"
              >
                <Film className="w-4 h-4" />
              </button>
              <input
                type="text"
                value={composerText}
                onChange={(e) => handleTypingChange(e.target.value)}
                data-testid="dm_composer_input"
                placeholder={t('Write a message...', 'Tulis pesan...')}
                className="flex-1 min-w-0 rounded-xl bg-[#141824] border border-[#242e44] focus:border-[#38bdf8] px-3 py-2 text-xs text-white outline-none"
              />
              <button
                type="submit"
                data-sfx="none"
                data-testid="dm_send_button"
                aria-label={t('Send message', 'Kirim pesan')}
                className={`relative min-w-[40px] min-h-[40px] rounded-xl bg-[#2596be] hover:bg-[#38bdf8] text-white flex items-center justify-center cursor-pointer shrink-0 transition-transform duration-200 ${
                  sendPulseActive ? 'scale-110 shadow-[0_0_16px_rgba(56,189,248,0.65)]' : ''
                }`}
              >
                <Send
                  className={`w-4 h-4 transition-transform duration-300 ${
                    sendPulseActive ? 'translate-x-1 -translate-y-1 scale-110' : ''
                  }`}
                />
              </button>
            </form>
          </>
        )}
        </AnimatedTabContent>
      </div>

      {/* Modal: New 1-on-1 DM */}
      <Modal
        isOpen={newDmModalOpen}
        onClose={() => setNewDmModalOpen(false)}
        size="md"
        title={t('Start 1-on-1 Chat', 'Mulai Obrolan 1-on-1')}
      >
        <div className="space-y-3">
          <input
            type="text"
            value={userSearch}
            onChange={(e) => setUserSearch(e.target.value)}
            placeholder={t('Search name or @username...', 'Cari nama atau @username...')}
            className="w-full rounded-xl bg-[#0b1120] border border-[#242e44] px-3 py-2 text-xs text-white outline-none"
          />
          <div className="space-y-1.5 max-h-64 overflow-y-auto">
            {directory
              .filter(
                (u) =>
                  u.uid !== currentUser.id &&
                  (!userSearch.trim() ||
                    u.displayName.toLowerCase().includes(userSearch.toLowerCase()) ||
                    u.username.toLowerCase().includes(userSearch.toLowerCase()))
              )
              .map((u) => (
                <button
                  key={u.uid}
                  type="button"
                  data-sfx="none"
                  onClick={async () => {
                    try {
                      const conv = await createOrOpenDirectConversation(u.uid);
                      soundManager.playNavigation();
                      setNewDmModalOpen(false);
                      navigate(`/messages/${conv.id}`);
                    } catch (err: any) {
                      addToast(err?.message || t('Unable to open conversation.', 'Tidak dapat membuka obrolan.'), 'error');
                    }
                  }}
                  className="w-full p-2.5 rounded-xl bg-[#0b1120] hover:bg-[#1a2234] border border-[#242e44] flex items-center gap-3 text-left cursor-pointer"
                >
                  <Avatar
                    src={u.avatarUrl}
                    fallbackText={u.displayName.slice(0, 2).toUpperCase()}
                    size="sm"
                  />
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-white truncate">{u.displayName}</div>
                    <div className="text-[10px] text-slate-400 truncate">@{u.username}</div>
                  </div>
                </button>
              ))}
          </div>
        </div>
      </Modal>

      {/* Modal: New Group Chat (<=50 members) */}
      <Modal
        isOpen={newGroupModalOpen}
        onClose={() => setNewGroupModalOpen(false)}
        size="md"
        title={t('Create Group Chat (Max 50)', 'Buat Grup Chat (Maks. 50)')}
        footer={
          <>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              data-sfx="cancel"
              onClick={() => setNewGroupModalOpen(false)}
            >
              {t('Cancel', 'Batal')}
            </Button>
            <Button
              type="button"
              variant="primary"
              size="sm"
              data-sfx="none"
              onClick={async () => {
                try {
                  const conv = await createGroupConversation({
                    title: groupTitle,
                    memberUids: groupMembers,
                  });
                  soundManager.playConfirm();
                  setNewGroupModalOpen(false);
                  setGroupTitle('');
                  setGroupMembers([]);
                  navigate(`/messages/${conv.id}`);
                } catch (err: any) {
                  addToast(err?.message || t('Failed to create group.', 'Gagal membuat grup.'), 'error');
                }
              }}
            >
              {t('Create Group', 'Buat Grup')} ({groupMembers.length + 1}/50)
            </Button>
          </>
        }
      >
        <div className="space-y-3">
          <input
            type="text"
            value={groupTitle}
            onChange={(e) => setGroupTitle(e.target.value)}
            placeholder={t('Group chat name...', 'Nama grup chat...')}
            className="w-full rounded-xl bg-[#0b1120] border border-[#242e44] px-3 py-2 text-xs text-white outline-none"
          />
          <div className="space-y-1.5 max-h-60 overflow-y-auto">
            {directory
              .filter((u) => u.uid !== currentUser.id)
              .map((u) => {
                const picked = groupMembers.includes(u.uid);
                return (
                  <button
                    key={u.uid}
                    type="button"
                    data-sfx={picked ? 'toggleOff' : 'toggleOn'}
                    onClick={() =>
                      setGroupMembers((prev) =>
                        picked ? prev.filter((x) => x !== u.uid) : [...prev, u.uid].slice(0, 49)
                      )
                    }
                    className={`w-full p-2.5 rounded-xl border flex items-center justify-between gap-2 text-left cursor-pointer ${
                      picked
                        ? 'bg-[#2596be]/20 border-[#38bdf8]'
                        : 'bg-[#0b1120] border-[#242e44]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Avatar
                        src={u.avatarUrl}
                        fallbackText={u.displayName.slice(0, 2).toUpperCase()}
                        size="sm"
                      />
                      <span className="text-xs font-bold text-white truncate">{u.displayName}</span>
                    </div>
                    {picked && <Check className="w-4 h-4 text-[#38bdf8]" />}
                  </button>
                );
              })}
          </div>
        </div>
      </Modal>

      {/* Modal: Attach Video Card */}
      <Modal
        isOpen={videoPickerOpen}
        onClose={() => setVideoPickerOpen(false)}
        size="md"
        title={t('Choose Video to Send', 'Pilih Video untuk Dikirim')}
      >
        <div className="space-y-2.5">
          <input
            type="text"
            value={videoQuery}
            onChange={(e) => setVideoQuery(e.target.value)}
            placeholder={t('Search video title...', 'Cari judul video...')}
            className="w-full rounded-xl bg-[#0b1120] border border-[#242e44] px-3 py-2 text-xs text-white outline-none"
          />
          <div className="space-y-1.5 max-h-64 overflow-y-auto">
            {videos
              .filter(
                (v) =>
                  !videoQuery.trim() || v.title.toLowerCase().includes(videoQuery.toLowerCase())
              )
              .slice(0, 15)
              .map((v) => (
                <button
                  key={v.id}
                  type="button"
                  data-sfx="confirm"
                  onClick={() => {
                    setSharedVideo(buildSharedVideoSnapshot(v));
                    setVideoPickerOpen(false);
                  }}
                  className="w-full p-2 rounded-xl bg-[#0b1120] hover:bg-[#1a2234] border border-[#242e44] flex items-center gap-3 text-left cursor-pointer"
                >
                  <img
                    src={v.thumbnailUrl}
                    alt={v.title}
                    className="w-16 aspect-video rounded object-cover shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-white truncate">{v.title}</div>
                    <div className="text-[10px] text-slate-400 truncate">{v.channelName}</div>
                  </div>
                </button>
              ))}
          </div>
        </div>
      </Modal>

      <ExternalLinkModal url={externalUrl} onClose={() => setExternalUrl(null)} />
      <ReportModal
        isOpen={Boolean(reportMsg)}
        onClose={() => setReportMsg(null)}
        targetType="message"
        targetId={reportMsg?.id || ''}
        targetTitle={reportMsg?.text.slice(0, 80)}
      />
    </div>
  );
};
