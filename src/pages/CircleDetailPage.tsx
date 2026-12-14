import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Bell,
  Calendar,
  Flag,
  Hash,
  Play,
  Plus,
  Send,
  Trash2,
  Tv,
} from 'lucide-react';
import { authService, AuthUser } from '../services';
import {
  createCircleRoom,
  createCircleWatchPartyEvent,
  deleteCircleMessage,
  getCircleDetails,
  getPostsFeed,
  getUserPostEngagementMap,
  joinCircleOrRequest,
  leaveCircle,
  sendCircleMessage,
  subscribeCircleEvents,
  subscribeCircleMessages,
  subscribeCircleRooms,
  toggleEventReminder,
  toggleEventRsvp,
} from '../services/socialService';
import { formatRelativeTime, getPublicVideoDocs, toVideoItem } from '../services/videoService';
import {
  CircleDoc,
  CircleEventDoc,
  CircleMemberDoc,
  CircleMessageDoc,
  CircleRoomDoc,
  CommunityPostDoc,
  VideoItem,
} from '../types';
import { Avatar } from '../components/common/Displays';
import { Modal } from '../components/common/Overlays';
import { Button } from '../components/common/Button';
import { ExternalLinkModal, RichSocialText } from '../components/common/ExternalLinkModal';
import { AnimatedTabContent } from '../components/common/MotionPrimitives';
import { PostCard } from '../components/social/PostCard';
import { PostComposerModal } from '../components/social/PostComposerModal';
import { CircleModerationTab } from '../components/circles/CircleModerationTab';
import { ReportModal } from '../components/video/ReportModal';
import { safeMediaUrl, useMediaUrl } from '../hooks/useMediaUrl';
import { useToastStore } from '../store/useToastStore';
import { soundManager } from '../services/soundManager';
import { getIntlLocale, useT } from '../i18n';

const CircleMediaImg: React.FC<{ src: string; alt: string; className?: string }> = ({
  src,
  alt,
  className,
}) => {
  const resolved = useMediaUrl(src);
  const safeSrc = safeMediaUrl(resolved, src) || './thumbnails/avatar_crest.jpg';
  return <img src={safeSrc} alt={alt} className={className} />;
};

export const CircleDetailPage: React.FC = () => {
  const { circleId = '' } = useParams<{ circleId: string }>();
  const navigate = useNavigate();
  const { language, t, tf } = useT();
  const addToast = useToastStore((s) => s.addToast);

  const [currentUser, setCurrentUser] = useState<AuthUser | null>(() => authService.getCurrentUser());
  const [circle, setCircle] = useState<CircleDoc | null>(null);
  const [members, setMembers] = useState<CircleMemberDoc[]>([]);
  const [rooms, setRooms] = useState<CircleRoomDoc[]>([]);
  const [events, setEvents] = useState<CircleEventDoc[]>([]);
  const [myMembership, setMyMembership] = useState<CircleMemberDoc | null>(null);
  const [posts, setPosts] = useState<CommunityPostDoc[]>([]);
  const [engagement, setEngagement] = useState<{
    likedIds: Record<string, boolean>;
    votedOptionByPost: Record<string, string>;
  }>({ likedIds: {}, votedOptionByPost: {} });
  const [loading, setLoading] = useState(true);

  const [activeTab, setActiveTab] = useState<'posts' | 'rooms' | 'events' | 'members'>('posts');
  const [tabDir, setTabDir] = useState<'next' | 'prev'>('next');
  const handleSelectTab = (nextTab: 'posts' | 'rooms' | 'events' | 'members') => {
    const order = ['posts', 'rooms', 'events', 'members'] as const;
    setActiveTab((prev) => {
      if (prev === nextTab) return prev;
      setTabDir(order.indexOf(nextTab) >= order.indexOf(prev) ? 'next' : 'prev');
      return nextTab;
    });
  };
  const [selectedRoomId, setSelectedRoomId] = useState<string>('');
  const [roomMessages, setRoomMessages] = useState<CircleMessageDoc[]>([]);
  const [roomInput, setRoomInput] = useState('');
  const [newRoomName, setNewRoomName] = useState('');
  const [createRoomOpen, setCreateRoomOpen] = useState(false);
  const hydratedRoomRef = useRef<string | null>(null);
  const seenRoomMsgIdsRef = useRef<Set<string>>(new Set());

  // Composer & Watch Party modals
  const [composerOpen, setComposerOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<CommunityPostDoc | null>(null);
  const [partyModalOpen, setPartyModalOpen] = useState(false);
  const [partyTitle, setPartyTitle] = useState('');
  const [partyDateTime, setPartyDateTime] = useState('');
  const [partyVideoId, setPartyVideoId] = useState('');
  const [availableVideos, setAvailableVideos] = useState<VideoItem[]>([]);

  const [externalUrl, setExternalUrl] = useState<string | null>(null);
  const [reportTarget, setReportTarget] = useState<{
    type: 'post' | 'circle';
    id: string;
    title: string;
  } | null>(null);

  useEffect(() => {
    return authService.onAuthStateChanged(setCurrentUser);
  }, []);

  const loadAll = useCallback(async () => {
    if (!circleId) return;
    setLoading(true);
    try {
      const [details, feed] = await Promise.all([
        getCircleDetails(circleId),
        getPostsFeed({ mode: 'circle', circleId }),
      ]);
      setCircle(details.circle);
      setMembers(details.members);
      setRooms(details.rooms);
      setEvents(details.events);
      setMyMembership(details.myMembership);
      setPosts(feed);
      if (details.rooms.length > 0 && !selectedRoomId) {
        setSelectedRoomId(details.rooms[0].id);
      }
      if (feed.length > 0) {
        const map = await getUserPostEngagementMap(feed.map((p) => p.id));
        setEngagement(map);
      }
    } finally {
      setLoading(false);
    }
  }, [circleId, selectedRoomId]);

  useEffect(() => {
    loadAll();
  }, [loadAll, currentUser?.id]);

  useEffect(() => {
    if (!circleId) return;
    const unsubRooms = subscribeCircleRooms(circleId, (r) => {
      setRooms(r);
      if (r.length > 0 && !selectedRoomId) setSelectedRoomId(r[0].id);
    });
    const unsubEvents = subscribeCircleEvents(circleId, setEvents);
    return () => {
      unsubRooms();
      unsubEvents();
    };
  }, [circleId, selectedRoomId]);

  useEffect(() => {
    hydratedRoomRef.current = null;
    seenRoomMsgIdsRef.current.clear();
    if (!selectedRoomId) {
      setRoomMessages([]);
      return;
    }
    return subscribeCircleMessages(selectedRoomId, (list) => {
      if (hydratedRoomRef.current !== selectedRoomId) {
        hydratedRoomRef.current = selectedRoomId;
        seenRoomMsgIdsRef.current = new Set(list.map((m) => m.id));
      } else {
        const newlyIncoming = list.filter(
          (m) =>
            !seenRoomMsgIdsRef.current.has(m.id) &&
            !m.isDeleted &&
            m.senderUid !== currentUser?.id
        );
        list.forEach((m) => seenRoomMsgIdsRef.current.add(m.id));
        if (newlyIncoming.length > 0) {
          soundManager.playReceive();
        }
      }
      setRoomMessages(list);
    });
  }, [selectedRoomId, currentUser?.id]);

  useEffect(() => {
    if (!partyModalOpen) return;
    getPublicVideoDocs({ type: 'all' })
      .then((docs) => {
        const list = docs.map((d) => toVideoItem(d, language));
        setAvailableVideos(list);
        if (list[0] && !partyVideoId) setPartyVideoId(list[0].id);
      })
      .catch(() => {});
  }, [partyModalOpen, partyVideoId, language]);

  if (loading && !circle) {
    return <div className="p-8 text-center text-xs text-slate-400">{t('Loading Circle...', 'Memuat Circle...')}</div>;
  }

  if (!circle) {
    return (
      <div className="p-8 text-center space-y-3 font-['KuroFont']">
        <p className="text-sm font-bold text-white">{t('Circle not found.', 'Circle tidak ditemukan.')}</p>
        <Button type="button" size="sm" data-sfx="navigation" onClick={() => navigate('/circles')}>
          {t('Back to Circle Directory', 'Kembali ke Direktori Circle')}
        </Button>
      </div>
    );
  }

  const isOwner = Boolean(currentUser && (circle.ownerUid === currentUser.id || currentUser.role === 'admin'));
  const isModerator = Boolean(
    isOwner || (myMembership?.status === 'active' && myMembership.role === 'moderator')
  );
  const isActiveMember = myMembership?.status === 'active' || isOwner;

  const handleJoinOrLeave = async () => {
    if (!currentUser) {
      navigate('/login');
      return;
    }
    try {
      if (isActiveMember && !isOwner) {
        await leaveCircle(circle.id);
        soundManager.playCancel();
        addToast(t('You left the Circle.', 'Anda keluar dari Circle.'), 'info');
      } else {
        const res = await joinCircleOrRequest(circle.id);
        soundManager.playConfirm();
        addToast(
          res.status === 'pending'
            ? t('Join request sent to moderators!', 'Permintaan bergabung dikirim ke moderator!')
            : t(`Joined ${circle.name}!`, `Bergabung ke ${circle.name}!`),
          'success'
        );
      }
      loadAll();
    } catch (err: any) {
      addToast(err?.message || t('Failed to update membership.', 'Gagal memperbarui keanggotaan.'), 'error');
    }
  };

  const handleSendRoomMsg = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRoomId || !roomInput.trim()) return;
    try {
      await sendCircleMessage({
        circleId: circle.id,
        roomId: selectedRoomId,
        text: roomInput,
      });
      soundManager.playSend();
      setRoomInput('');
    } catch (err: any) {
      addToast(err?.message || t('Failed to send chat room message.', 'Gagal mengirim pesan ruang chat.'), 'error');
    }
  };

  const handleCreateWatchParty = async () => {
    const vid = availableVideos.find((v) => v.id === partyVideoId);
    if (!vid) {
      addToast(t('Select a video for Watch Party.', 'Pilih video untuk Watch Party.'), 'warning');
      return;
    }
    try {
      await createCircleWatchPartyEvent({
        circleId: circle.id,
        title: partyTitle || `${t('Watch Party', 'NobAr')}: ${vid.title}`,
        videoId: vid.id,
        videoTitle: vid.title,
        videoThumbnailUrl: vid.thumbnailUrl,
        scheduledAt: partyDateTime
          ? new Date(partyDateTime).toISOString()
          : new Date().toISOString(),
      });
      soundManager.playConfirm();
      addToast(t('Watch Party schedule created!', 'Jadwal Watch Party berhasil dibuat!'), 'success');
      setPartyModalOpen(false);
      setPartyTitle('');
    } catch (err: any) {
      addToast(err?.message || t('Failed to create event.', 'Gagal membuat acara.'), 'error');
    }
  };

  return (
    <div className="w-full min-w-0 max-w-lg mx-auto pb-24 font-['KuroFont']">
      {/* Banner & Header */}
      <div className="relative h-32 bg-[#141824]">
        <CircleMediaImg
          src={circle.bannerUrl}
          alt={circle.name}
          className="w-full h-full object-cover opacity-70"
        />
        <button
          type="button"
          data-sfx="cancel"
          onClick={() => navigate('/circles')}
          aria-label={t('Back', 'Kembali')}
          className="absolute top-3 left-3 w-10 h-10 rounded-full bg-black/70 text-white flex items-center justify-center cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          data-sfx="confirm"
          onClick={() =>
            setReportTarget({ type: 'circle', id: circle.id, title: circle.name })
          }
          aria-label={t('Report Circle', 'Laporkan Circle')}
          className="absolute top-3 right-3 w-10 h-10 rounded-full bg-black/70 text-amber-300 flex items-center justify-center cursor-pointer"
        >
          <Flag className="w-4 h-4" />
        </button>
      </div>

      <div className="px-3 -mt-8 relative space-y-3">
        <div className="flex items-end justify-between gap-3">
          <CircleMediaImg
            src={circle.avatarUrl}
            alt={circle.name}
            className="w-16 h-16 rounded-2xl object-cover border-2 border-[#00040C] bg-slate-900"
          />
          {!isOwner && (
            <button
              type="button"
              data-sfx="none"
              onClick={handleJoinOrLeave}
              data-testid="circle_join_button"
              className={`min-h-[40px] px-4 rounded-xl text-xs font-bold cursor-pointer ${
                isActiveMember
                  ? 'bg-[#141824] border border-[#242e44] text-slate-200'
                  : myMembership?.status === 'pending'
                  ? 'bg-amber-500/20 border border-amber-400 text-amber-300'
                  : 'bg-[#2596be] text-white'
              }`}
            >
              {isActiveMember
                ? t('Member', 'Anggota')
                : myMembership?.status === 'pending'
                ? t('Pending Approval', 'Menunggu Persetujuan')
                : circle.visibility === 'private'
                ? t('Request to Join', 'Minta Gabung')
                : t('Join Circle', 'Gabung Circle')}
            </button>
          )}
        </div>

        <div>
          <h1 className="text-lg font-black text-white">{circle.name}</h1>
          <p className="text-xs text-slate-400 mt-0.5">{circle.description}</p>
          <div className="text-[11px] text-[#38bdf8] mt-1">
            {tf("membersOwner", "{membersCount} anggota • #{topicTag} • Pemilik: {ownerName}", { membersCount: circle.membersCount, topicTag: circle.topicTag, ownerName: circle.ownerName })}
          </div>
        </div>

        {/* Rules Strip */}
        {circle.rules && circle.rules.length > 0 && (
          <div className="p-3 rounded-2xl bg-[#0c1220] border border-[#242e44] space-y-1">
            <span className="text-[10px] font-bold uppercase text-slate-400">{t('Circle Rules', 'Aturan Circle')}</span>
            {circle.rules.map((r, i) => (
              <div key={i} className="text-[11px] text-slate-200">
                {i + 1}. {r}
              </div>
            ))}
          </div>
        )}

        {/* Circle Internal Tabs */}
        <div className="relative grid grid-cols-4 p-1 rounded-xl bg-[#0c1220] border border-[#242e44] text-[11px] font-bold overflow-hidden">
          <div
            aria-hidden="true"
            style={{
              transform: `translate3d(${
                (['posts', 'rooms', 'events', 'members'] as const).indexOf(activeTab) * 100
              }%, 0, 0)`,
            }}
            className="pointer-events-none absolute top-1 bottom-1 left-1 w-[calc(25%-2px)] rounded-lg bg-[#2596be] transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]"
          />
          <button
            type="button"
            data-sfx="regular"
            onClick={() => handleSelectTab('posts')}
            className={`kuro-press relative z-10 py-2 rounded-lg transition-colors duration-150 cursor-pointer ${
              activeTab === 'posts' ? 'text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            {t('Posts', 'Postingan')}
          </button>
          <button
            type="button"
            data-sfx="regular"
            onClick={() => handleSelectTab('rooms')}
            className={`kuro-press relative z-10 py-2 rounded-lg transition-colors duration-150 cursor-pointer ${
              activeTab === 'rooms' ? 'text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            {t('Chat Rooms', 'Ruang Chat')}
          </button>
          <button
            type="button"
            data-sfx="regular"
            onClick={() => handleSelectTab('events')}
            className={`kuro-press relative z-10 py-2 rounded-lg transition-colors duration-150 cursor-pointer ${
              activeTab === 'events' ? 'text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            {t('Watch Party', 'NobAr')}
          </button>
          <button
            type="button"
            data-sfx="regular"
            onClick={() => handleSelectTab('members')}
            className={`kuro-press relative z-10 py-2 rounded-lg transition-colors duration-150 cursor-pointer ${
              activeTab === 'members' ? 'text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            {t('Members', 'Anggota')}
          </button>
        </div>

        <AnimatedTabContent
          tabKey={activeTab}
          direction={tabDir === 'next' ? 1 : -1}
        >
        {/* TAB 1: Circle Posts Feed */}
        {activeTab === 'posts' && (
          <div className="space-y-3">
            {isActiveMember && (
              <button
                type="button"
                data-sfx="regular"
                onClick={() => {
                  setEditingPost(null);
                  setComposerOpen(true);
                }}
                className="w-full min-h-[44px] px-4 rounded-2xl bg-[#141824] hover:bg-[#1a2234] border border-[#242e44] text-left text-xs text-slate-300 flex items-center justify-between cursor-pointer"
              >
                <span>{tf("shareAPostIn", "Bagikan postingan di {name}...", { name: circle.name })}</span>
                <Plus className="w-4 h-4 text-[#38bdf8]" />
              </button>
            )}

            {posts.length === 0 ? (
              <div className="p-6 rounded-2xl bg-[#0c1220] border border-[#242e44] text-center text-xs text-slate-400">
                {t('No posts in this Circle yet.', 'Belum ada postingan di Circle ini.')}
              </div>
            ) : (
              posts.map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  currentUid={currentUser?.id}
                  isAdmin={currentUser?.role === 'admin'}
                  canPin={isModerator}
                  pinScope="circle"
                  pinScopeId={circle.id}
                  initialLiked={Boolean(engagement.likedIds[post.id])}
                  initialVotedOptionId={engagement.votedOptionByPost[post.id]}
                  onExternalUrlClick={setExternalUrl}
                  onEdit={(p) => {
                    setEditingPost(p);
                    setComposerOpen(true);
                  }}
                  onReportPost={(p) =>
                    setReportTarget({ type: 'post', id: p.id, title: p.content.slice(0, 80) })
                  }
                  onChanged={loadAll}
                />
              ))
            )}
          </div>
        )}

        {/* TAB 2: Multiple Real-Time Chat Rooms */}
        {activeTab === 'rooms' && (
          <div className="space-y-3">
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              {rooms.map((rm) => (
                <button
                  key={rm.id}
                  type="button"
                  data-sfx="regular"
                  onClick={() => setSelectedRoomId(rm.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border whitespace-nowrap inline-flex items-center gap-1 cursor-pointer ${
                    selectedRoomId === rm.id
                      ? 'bg-[#2596be] border-[#38bdf8] text-white'
                      : 'bg-[#0c1220] border-[#242e44] text-slate-300'
                  }`}
                >
                  <Hash className="w-3.5 h-3.5" />
                  <span>{rm.name}</span>
                </button>
              ))}
              {isModerator && (
                <button
                  type="button"
                  data-sfx="regular"
                  onClick={() => setCreateRoomOpen(true)}
                  className="px-3 py-1.5 rounded-xl bg-[#141824] border border-[#242e44] text-[#38bdf8] text-xs font-bold whitespace-nowrap inline-flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{t('New Room', 'Ruang Baru')}</span>
                </button>
              )}
            </div>

            <div className="rounded-2xl bg-[#0c1220] border border-[#242e44] flex flex-col h-[380px] overflow-hidden">
              <AnimatedTabContent
                tabKey={selectedRoomId || 'none'}
                direction={1}
                className="flex-1 overflow-y-auto p-3 space-y-2.5"
              >
                {roomMessages.length === 0 ? (
                  <p className="text-center text-xs text-slate-400 py-8">
                    {t('Chat room is quiet. Say hello to members!', 'Ruang chat masih sepi. Sapa sesama anggota!')}
                  </p>
                ) : (
                  roomMessages.map((msg) => (
                    <div
                      key={msg.id}
                      className="flex items-start justify-between gap-2 text-xs"
                    >
                      <div className="flex items-start gap-2 min-w-0">
                        <Avatar
                          src={msg.senderAvatar}
                          fallbackText={msg.senderName.slice(0, 2).toUpperCase()}
                          size="sm"
                        />
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="font-bold text-[#38bdf8]">{msg.senderName}</span>
                            <span className="text-[10px] text-slate-500">
                              {formatRelativeTime(msg.createdAt, language)}
                            </span>
                          </div>
                          <p
                            className={`break-words ${
                              msg.isDeleted ? 'text-slate-500 italic' : 'text-slate-100'
                            }`}
                          >
                            {msg.isDeleted ? (
                              msg.text
                            ) : (
                              <RichSocialText text={msg.text} onExternalUrlClick={setExternalUrl} />
                            )}
                          </p>
                        </div>
                      </div>
                      {(isModerator || msg.senderUid === currentUser?.id) && !msg.isDeleted && (
                        <button
                          type="button"
                          data-sfx="none"
                          onClick={async () => {
                            await deleteCircleMessage(circle.id, msg.id);
                            soundManager.playCancel();
                          }}
                          aria-label={t('Delete message', 'Hapus pesan')}
                          className="p-1 text-slate-500 hover:text-rose-400 cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  ))
                )}
              </AnimatedTabContent>

              <form
                onSubmit={handleSendRoomMsg}
                className="p-2.5 border-t border-[#242e44] bg-[#070c18] flex items-center gap-2"
              >
                <input
                  type="text"
                  value={roomInput}
                  onChange={(e) => setRoomInput(e.target.value)}
                  disabled={!isActiveMember}
                  placeholder={
                    isActiveMember
                      ? circle.slowModeSec > 0
                        ? tf("writeAMessageSlowModeS", "Tulis pesan (mode lambat {slowModeSec} dtk)...", { slowModeSec: circle.slowModeSec })
                        : t('Send a message to the chat room...', 'Kirim pesan ke ruang chat...')
                      : t('Join Circle to send messages', 'Gabung Circle untuk mengirim pesan')
                  }
                  className="flex-1 rounded-xl bg-[#141824] border border-[#242e44] px-3 py-2 text-xs text-white outline-none disabled:opacity-50"
                />
                <button
                  type="submit"
                  data-sfx="none"
                  disabled={!isActiveMember}
                  aria-label={t('Send room message', 'Kirim pesan ruang')}
                  className="min-w-[40px] min-h-[40px] rounded-xl bg-[#2596be] text-white flex items-center justify-center cursor-pointer disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        )}

        {/* TAB 3: Watch Party Events (Linked to Stage 6 Watch Rooms) */}
        {activeTab === 'events' && (
          <div className="space-y-3">
            {isModerator && (
              <button
                type="button"
                data-sfx="confirm"
                onClick={() => setPartyModalOpen(true)}
                className="w-full min-h-[44px] rounded-xl bg-[#2596be] text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Tv className="w-4 h-4" />
                <span>{t('Schedule Watch Party', 'Jadwalkan Nonton Bareng (Watch Party)')}</span>
              </button>
            )}

            {events.length === 0 ? (
              <div className="p-6 rounded-2xl bg-[#0c1220] border border-[#242e44] text-center text-xs text-slate-400">
                {t('No Watch Party events scheduled yet.', 'Belum ada acara Nonton Bareng terjadwal.')}
              </div>
            ) : (
              events.map((ev) => {
                const isRsvp = Boolean(currentUser && ev.rsvpUids.includes(currentUser.id));
                const isRemind = Boolean(
                  currentUser && (ev.reminderUids || []).includes(currentUser.id)
                );
                return (
                  <div
                    key={ev.id}
                    className="p-3.5 rounded-2xl bg-[#0c1220] border border-[#242e44] space-y-2.5"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={ev.videoThumbnailUrl}
                        alt={ev.videoTitle}
                        className="w-24 aspect-video rounded-xl object-cover shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <h3 className="text-xs sm:text-sm font-bold text-white truncate">
                          {ev.title}
                        </h3>
                        <p className="text-[11px] text-[#38bdf8] truncate">{ev.videoTitle}</p>
                        <p className="text-[10px] text-slate-400 flex items-center gap-1 mt-0.5">
                          <Calendar className="w-3 h-3" />
                          <span>{new Date(ev.scheduledAt).toLocaleString(getIntlLocale(language))}</span>
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2 text-xs">
                      <button
                        type="button"
                        data-sfx="none"
                        onClick={async () => {
                          await toggleEventRsvp(ev.id);
                          if (isRsvp) soundManager.playToggleOff();
                          else soundManager.playToggleOn();
                          addToast(
                            isRsvp
                              ? t('RSVP cancelled.', 'RSVP dibatalkan.')
                              : t('RSVP confirmed!', 'RSVP dikonfirmasi!'),
                            'success'
                          );
                        }}
                        className={`py-2 rounded-xl font-bold border cursor-pointer ${
                          isRsvp
                            ? 'bg-[#2596be]/20 border-[#38bdf8] text-[#38bdf8]'
                            : 'bg-[#141824] border-[#242e44] text-slate-300'
                        }`}
                      >
                        RSVP ({ev.rsvpUids.length})
                      </button>

                      <button
                        type="button"
                        data-sfx="none"
                        onClick={async () => {
                          await toggleEventReminder(ev.id);
                          if (isRemind) soundManager.playToggleOff();
                          else soundManager.playToggleOn();
                          addToast(
                            isRemind
                              ? t('Reminder turned off.', 'Pengingat dimatikan.')
                              : t('Watch Party reminder enabled!', 'Pengingat Watch Party aktif!'),
                            'info'
                          );
                        }}
                        className={`py-2 rounded-xl font-bold border flex items-center justify-center gap-1 cursor-pointer ${
                          isRemind
                            ? 'bg-amber-500/20 border-amber-400 text-amber-300'
                            : 'bg-[#141824] border-[#242e44] text-slate-300'
                        }`}
                      >
                        <Bell className="w-3.5 h-3.5" />
                        <span>{t('Remind', 'Ingatkan')}</span>
                      </button>

                      <button
                        type="button"
                        data-sfx="navigation"
                        onClick={() =>
                          navigate(`/watch/${ev.videoId}?party=1&event=${encodeURIComponent(ev.id)}`)
                        }
                        className="py-2 rounded-xl font-bold bg-[#f472b6] text-white flex items-center justify-center gap-1 cursor-pointer"
                      >
                        <Play className="w-3.5 h-3.5 fill-white" />
                        <span>{t('Join Room', 'Masuk Room')}</span>
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}

        {/* TAB 4: Members & Moderation */}
        {activeTab === 'members' && (
          <CircleModerationTab
            circle={circle}
            members={members}
            isModerator={isModerator}
            isOwner={isOwner}
            onRefresh={loadAll}
          />
        )}
        </AnimatedTabContent>
      </div>

      {/* Create Room Modal */}
      <Modal
        isOpen={createRoomOpen}
        onClose={() => setCreateRoomOpen(false)}
        size="sm"
        title={t('Create New Chat Room', 'Buat Ruang Chat Baru')}
        footer={
          <>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              data-sfx="cancel"
              onClick={() => setCreateRoomOpen(false)}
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
                  const rm = await createCircleRoom(circle.id, newRoomName);
                  soundManager.playConfirm();
                  setNewRoomName('');
                  setCreateRoomOpen(false);
                  setSelectedRoomId(rm.id);
                  addToast(tf("roomCreated", "Ruang #{name} dibuat!", { name: rm.name }), 'success');
                } catch (err: any) {
                  addToast(err?.message || t('Failed to create room.', 'Gagal membuat ruang.'), 'error');
                }
              }}
            >
              {t('Create', 'Buat')}
            </Button>
          </>
        }
      >
        <input
          type="text"
          value={newRoomName}
          onChange={(e) => setNewRoomName(e.target.value)}
          placeholder={t('example: manga-spoilers', 'contoh: spoiler-manga')}
          className="w-full rounded-xl bg-[#0b1120] border border-[#242e44] px-3 py-2 text-xs text-white outline-none"
        />
      </Modal>

      {/* Watch Party Scheduler Modal */}
      <Modal
        isOpen={partyModalOpen}
        onClose={() => setPartyModalOpen(false)}
        size="md"
        title={t('Schedule Watch Party', 'Jadwalkan Nonton Bareng')}
        footer={
          <>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              data-sfx="cancel"
              onClick={() => setPartyModalOpen(false)}
            >
              {t('Cancel', 'Batal')}
            </Button>
            <Button
              type="button"
              variant="primary"
              size="sm"
              data-sfx="none"
              onClick={handleCreateWatchParty}
            >
              {t('Publish Event', 'Terbitkan Acara')}
            </Button>
          </>
        }
      >
        <div className="space-y-3 text-xs">
          <div>
            <label className="font-bold text-slate-300 block mb-1">{t('Event Title', 'Judul Acara')}</label>
            <input
              type="text"
              value={partyTitle}
              onChange={(e) => setPartyTitle(e.target.value)}
              placeholder={t('Example: Special Episode Watch Party', 'Contoh: Nonton Bareng Episode Spesial')}
              className="w-full rounded-xl bg-[#0b1120] border border-[#242e44] px-3 py-2 text-white outline-none"
            />
          </div>
          <div>
            <label className="font-bold text-slate-300 block mb-1">{t('Select Video', 'Pilih Video')}</label>
            <select
              value={partyVideoId}
              onChange={(e) => setPartyVideoId(e.target.value)}
              className="w-full rounded-xl bg-[#0b1120] border border-[#242e44] px-2.5 py-2 text-white outline-none"
            >
              {availableVideos.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.title}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="font-bold text-slate-300 block mb-1">{t('Start Time', 'Waktu Mulai')}</label>
            <input
              type="datetime-local"
              value={partyDateTime}
              onChange={(e) => setPartyDateTime(e.target.value)}
              className="w-full rounded-xl bg-[#0b1120] border border-[#242e44] px-3 py-2 text-white outline-none"
            />
          </div>
        </div>
      </Modal>

      <PostComposerModal
        isOpen={composerOpen}
        onClose={() => setComposerOpen(false)}
        circleId={circle.id}
        circleName={circle.name}
        editingPost={editingPost}
        onSaved={loadAll}
      />
      <ExternalLinkModal url={externalUrl} onClose={() => setExternalUrl(null)} />
      <ReportModal
        isOpen={Boolean(reportTarget)}
        onClose={() => setReportTarget(null)}
        targetType={reportTarget?.type || 'circle'}
        targetId={reportTarget?.id || ''}
        targetTitle={reportTarget?.title}
      />
    </div>
  );
};
