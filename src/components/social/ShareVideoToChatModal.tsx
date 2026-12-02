import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, MessageCircle, Search, Send, Sparkles } from 'lucide-react';
import { Modal } from '../common/Overlays';
import { Avatar } from '../common/Displays';
import { authService, AuthUser } from '../../services';
import {
  buildSharedVideoSnapshot,
  createOrOpenDirectConversation,
  getUserDirectory,
  saveDynamicPost,
  sendDirectMessage,
  subscribeConversationsForUser,
} from '../../services/socialService';
import { ConversationDoc, ConversationMemberInfo, VideoItem } from '../../types';
import { useToastStore } from '../../store/useToastStore';
import { recordGamificationAction } from '../../services/gamificationService';
import { soundManager } from '../../services/soundManager';
import { useT } from '../../i18n';

interface ShareVideoToChatModalProps {
  isOpen: boolean;
  onClose: () => void;
  video: VideoItem;
  currentTimeSec: number;
}

export const ShareVideoToChatModal: React.FC<ShareVideoToChatModalProps> = ({
  isOpen,
  onClose,
  video,
  currentTimeSec,
}) => {
  const navigate = useNavigate();
  const addToast = useToastStore((s) => s.addToast);
  const { t, tf } = useT();
  const [currentUser] = useState<AuthUser | null>(() => authService.getCurrentUser());
  const [conversations, setConversations] = useState<ConversationDoc[]>([]);
  const [directory, setDirectory] = useState<ConversationMemberInfo[]>([]);
  const [search, setSearch] = useState('');
  const [includeTimestamp, setIncludeTimestamp] = useState(currentTimeSec >= 5);
  const [note, setNote] = useState('');
  const [sendingTarget, setSendingTarget] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen || !currentUser?.id) return;
    setIncludeTimestamp(currentTimeSec >= 5);
    const unsub = subscribeConversationsForUser(currentUser.id, setConversations);
    getUserDirectory().then(setDirectory).catch(() => {});
    return unsub;
  }, [isOpen, currentUser?.id, currentTimeSec]);

  const timestampSec = includeTimestamp ? Math.floor(currentTimeSec) : undefined;
  const formattedTs = `${Math.floor((currentTimeSec || 0) / 60)}:${String(
    Math.floor(currentTimeSec || 0) % 60
  ).padStart(2, '0')}`;

  const handleSendToConversation = async (convId: string) => {
    setSendingTarget(convId);
    try {
      const snapshot = buildSharedVideoSnapshot(video, timestampSec);
      await sendDirectMessage({
        conversationId: convId,
        text: note.trim(),
        sharedVideo: snapshot,
      });
      soundManager.playSend();
      void recordGamificationAction('share_video', { targetId: video.id });
      addToast(t('Video shared to conversation!', 'Video dibagikan ke percakapan!'), 'success');
      onClose();
      navigate(`/messages/${convId}`);
    } catch (err: any) {
      addToast(err?.message || t('Failed to share video to chat.', 'Gagal membagikan video ke chat.'), 'error');
    } finally {
      setSendingTarget(null);
    }
  };

  const handleStartDmAndShare = async (targetUid: string) => {
    setSendingTarget(targetUid);
    try {
      const conv = await createOrOpenDirectConversation(targetUid);
      const snapshot = buildSharedVideoSnapshot(video, timestampSec);
      await sendDirectMessage({
        conversationId: conv.id,
        text: note.trim(),
        sharedVideo: snapshot,
      });
      soundManager.playSend();
      void recordGamificationAction('share_video', { targetId: video.id });
      addToast(t('Video sent to new chat!', 'Video dikirim ke obrolan baru!'), 'success');
      onClose();
      navigate(`/messages/${conv.id}`);
    } catch (err: any) {
      addToast(err?.message || t('Failed to send to this user.', 'Gagal mengirim ke pengguna ini.'), 'error');
    } finally {
      setSendingTarget(null);
    }
  };

  const handleShareAsDynamicPost = async () => {
    setSendingTarget('post');
    try {
      const snapshot = buildSharedVideoSnapshot(video, timestampSec);
      await saveDynamicPost({
        content: note.trim() || `${t('Watching', 'Menonton')} "${video.title}" ${t('on KuroTube', 'di KuroTube')}! #Anime`,
        sharedVideo: snapshot,
      });
      soundManager.playConfirm();
      void recordGamificationAction('share_video', { targetId: video.id });
      addToast(t('Video shared to Dynamic Posts feed!', 'Video dibagikan ke feed Postingan Dinamika!'), 'success');
      onClose();
      navigate('/subscriptions?tab=posts');
    } catch (err: any) {
      addToast(err?.message || t('Sign in to share posts.', 'Masuk akun untuk membagikan postingan.'), 'error');
    } finally {
      setSendingTarget(null);
    }
  };

  const filteredDirectory = directory.filter(
    (u) =>
      u.uid !== currentUser?.id &&
      (!search.trim() ||
        u.displayName.toLowerCase().includes(search.toLowerCase()) ||
        u.username.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="md"
      title={
        <div className="flex items-center gap-2 text-white">
          <MessageCircle className="w-4 h-4 text-[#38bdf8]" />
          <span>{t('Share Video to Chat / Post', 'Bagikan Video ke Chat / Postingan')}</span>
        </div>
      }
    >
      <div className="space-y-3.5 font-['KuroFont']">
        {/* Video Preview */}
        <div className="p-2.5 rounded-xl bg-[#0b1120] border border-[#242e44] flex items-center gap-3">
          <img
            src={video.thumbnailUrl}
            alt={video.title}
            className="w-20 aspect-video rounded-lg object-cover shrink-0"
          />
          <div className="min-w-0 flex-1">
            <div className="text-xs font-bold text-white line-clamp-2">{video.title}</div>
            <div className="text-[11px] text-slate-400 truncate">{video.channelName}</div>
          </div>
        </div>

        {/* Timestamp toggle */}
        <label className="flex items-center justify-between p-3 rounded-xl bg-[#0b1120] border border-[#242e44] cursor-pointer">
          <span className="flex items-center gap-2 text-xs font-bold text-slate-200">
            <Clock className="w-4 h-4 text-[#38bdf8]" />
            <span>{tf("startAt", "Mulai di menit {formattedTs}", { formattedTs })}</span>
          </span>
          <input
            type="checkbox"
            checked={includeTimestamp}
            onChange={(e) => {
              const checked = e.target.checked;
              setIncludeTimestamp(checked);
              if (checked) soundManager.playToggleOn();
              else soundManager.playToggleOff();
            }}
            className="w-4 h-4 accent-[#38bdf8]"
          />
        </label>

        {/* Optional Note */}
        <input
          type="text"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder={t('Add a short note (optional)...', 'Tambahkan komentar singkat (opsional)...')}
          className="w-full rounded-xl bg-[#0b1120] border border-[#242e44] focus:border-[#38bdf8] px-3 py-2 text-xs text-white outline-none"
        />

        {/* Quick Share as Dynamic Post */}
        <button
          type="button"
          data-sfx="none"
          disabled={sendingTarget === 'post'}
          onClick={handleShareAsDynamicPost}
          className="kuro-press w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-gradient-to-r from-[#2596be]/25 to-[#f472b6]/20 border border-[#38bdf8]/40 hover:border-[#38bdf8] transition-colors duration-150 flex items-center justify-between text-xs font-bold text-white cursor-pointer"
        >
          <span className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#f472b6]" />
            <span>{t('Share to Dynamic Posts Feed', 'Bagikan ke Feed Postingan Dinamika')}</span>
          </span>
          <Send className="w-4 h-4 text-[#38bdf8]" />
        </button>

        {!currentUser ? (
          <div className="p-4 rounded-xl bg-[#0b1120] border border-[#242e44] text-center text-xs text-slate-400">
            {t('Sign in to send videos to direct or group chats.', 'Masuk akun untuk mengirim video ke chat pribadi atau grup.')}
          </div>
        ) : (
          <div className="space-y-2.5">
            {conversations.length > 0 && (
              <div className="space-y-1.5">
                <p className="text-[10px] font-bold uppercase text-slate-400">{t('Recent Conversations', 'Percakapan Terbaru')}</p>
                <div className="space-y-1.5 max-h-40 overflow-y-auto">
                  {conversations.map((conv) => {
                    const other = conv.participants.find((p) => p.uid !== currentUser.id);
                    const label =
                      conv.type === 'group' ? conv.title || t('Group Chat', 'Grup Chat') : other?.displayName || 'Chat';
                    return (
                      <button
                        key={conv.id}
                        type="button"
                        data-sfx="none"
                        disabled={sendingTarget === conv.id}
                        onClick={() => handleSendToConversation(conv.id)}
                        className="kuro-press w-full p-2.5 rounded-xl bg-[#0b1120] hover:bg-[#1a2234] border border-[#242e44] transition-colors duration-150 flex items-center justify-between gap-2 text-left cursor-pointer"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <Avatar
                            src={other?.avatarUrl}
                            fallbackText={label.slice(0, 2).toUpperCase()}
                            size="sm"
                          />
                          <span className="text-xs font-bold text-white truncate">{label}</span>
                        </div>
                        <span className="px-2.5 py-1 rounded-lg bg-[#2596be] text-white text-[11px] font-bold shrink-0">
                          {t('Send', 'Kirim')}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="space-y-1.5">
              <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-[#0b1120] border border-[#242e44]">
                <Search className="w-3.5 h-3.5 text-[#38bdf8]" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={t('Search users to DM...', 'Cari pengguna untuk kirim DM...')}
                  className="flex-1 bg-transparent text-xs text-white outline-none"
                />
              </div>
              <div className="space-y-1 max-h-36 overflow-y-auto">
                {filteredDirectory.slice(0, 8).map((u) => (
                  <button
                    key={u.uid}
                    type="button"
                    data-sfx="none"
                    disabled={sendingTarget === u.uid}
                    onClick={() => handleStartDmAndShare(u.uid)}
                    className="kuro-press w-full p-2 rounded-xl hover:bg-[#1a2234] transition-colors duration-150 flex items-center justify-between gap-2 text-left cursor-pointer"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <Avatar
                        src={u.avatarUrl}
                        fallbackText={u.displayName.slice(0, 2).toUpperCase()}
                        size="sm"
                      />
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-white truncate">{u.displayName}</div>
                        <div className="text-[10px] text-slate-400 truncate">@{u.username}</div>
                      </div>
                    </div>
                    <Send className="w-3.5 h-3.5 text-[#38bdf8] shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
};
