import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import {
  Ban,
  CalendarClock,
  Check,
  Edit3,
  Flag,
  Heart,
  MessageSquare,
  MoreVertical,
  Pin,
  Play,
  Repeat2,
  Send,
  Share2,
  ShieldAlert,
  Trash2,
  VolumeX,
  X,
} from 'lucide-react';
import { Avatar } from '../common/Displays';
import { RichSocialText } from '../common/ExternalLinkModal';
import { Modal } from '../common/Overlays';
import { Button } from '../common/Button';
import { authService } from '../../services';
import {
  AnimatedBackdrop,
  AnimatedExpandablePanel,
  AnimatedModalDialog,
  AnimatedPopover,
} from '../common/MotionPrimitives';
import { CommunityPostDoc, PostCommentDoc, SpoilerGuardSettings } from '../../types';
import {
  evaluateSpoilerProtection,
  getSpoilerSettings,
  subscribeSpoilerSettings,
} from '../../services/spoilerGuardService';
import { formatRelativeTime } from '../../services/videoService';
import { deleteCommunityPost } from '../../services/studioService';
import {
  addPostComment,
  blockOrMuteUser,
  deletePostComment,
  getPostComments,
  repostDynamicPost,
  togglePinCommunityPost,
  togglePostLike,
  votePostPoll,
} from '../../services/socialService';
import { safeMediaUrl, useMediaUrl } from '../../hooks/useMediaUrl';
import { useToastStore } from '../../store/useToastStore';
import { soundManager } from '../../services/soundManager';
import { useT } from '../../i18n';

interface PostCardProps {
  post: CommunityPostDoc;
  currentUid?: string;
  isAdmin?: boolean;
  canPin?: boolean;
  pinScope?: 'channel' | 'circle';
  pinScopeId?: string;
  initialLiked?: boolean;
  initialVotedOptionId?: string;
  onExternalUrlClick: (url: string) => void;
  onEdit?: (post: CommunityPostDoc) => void;
  onReportPost?: (post: CommunityPostDoc) => void;
  onChanged?: () => void;
}

const PostMediaImage: React.FC<{
  src: string;
  alt: string;
  className?: string;
  onClick?: () => void;
  dataSfx?: string;
}> = ({ src, alt, className, onClick, dataSfx }) => {
  const resolved = useMediaUrl(src);
  const safeSrc = safeMediaUrl(resolved, src);
  if (!safeSrc) return null;
  return (
    <img
      src={safeSrc}
      alt={alt}
      loading="lazy"
      decoding="async"
      data-sfx={dataSfx}
      onClick={onClick}
      className={className}
    />
  );
};

export const PostCard: React.FC<PostCardProps> = ({
  post,
  currentUid,
  isAdmin,
  canPin,
  pinScope = 'channel',
  pinScopeId,
  initialLiked = false,
  initialVotedOptionId,
  onExternalUrlClick,
  onEdit,
  onReportPost,
  onChanged,
}) => {
  const navigate = useNavigate();
  const addToast = useToastStore((s) => s.addToast);
  const { language, t, tf } = useT();

  const [liked, setLiked] = useState(initialLiked);
  const [likesCount, setLikesCount] = useState(post.likesCount || 0);
  const [pollOptions, setPollOptions] = useState(post.pollOptions || []);
  const [votedOptionId, setVotedOptionId] = useState<string | undefined>(initialVotedOptionId);
  const [repostCount, setRepostCount] = useState(post.repostCount || 0);
  const [commentsCount, setCommentsCount] = useState(post.commentsCount || 0);

  const [commentsOpen, setCommentsOpen] = useState(false);
  const [comments, setComments] = useState<PostCommentDoc[]>([]);
  const [commentText, setCommentText] = useState('');
  const [loadingComments, setLoadingComments] = useState(false);
  const [expandedText, setExpandedText] = useState(false);
  const commentInputRef = useRef<HTMLInputElement | null>(null);

  const [menuOpen, setMenuOpen] = useState(false);
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [quoteComment, setQuoteComment] = useState('');
  const [lightboxUrl, setLightboxUrl] = useState<string | null>(null);
  const [spoilerSettings, setSpoilerSettings] = useState<SpoilerGuardSettings>(() =>
    getSpoilerSettings()
  );
  const [revealedSpoiler, setRevealedSpoiler] = useState(false);
  const activeUser = authService.getCurrentUser();

  useEffect(() => {
    setSpoilerSettings(getSpoilerSettings());
    return subscribeSpoilerSettings(() => setSpoilerSettings(getSpoilerSettings()));
  }, []);

  useEffect(() => {
    setLiked(initialLiked);
    setVotedOptionId(initialVotedOptionId);
  }, [initialLiked, initialVotedOptionId]);

  useEffect(() => {
    setLikesCount(post.likesCount || 0);
    setPollOptions(post.pollOptions || []);
    setRepostCount(post.repostCount || 0);
    setCommentsCount(post.commentsCount || 0);
  }, [post]);

  const images =
    post.imageUrls && post.imageUrls.length > 0
      ? post.imageUrls
      : post.imageUrl
      ? [post.imageUrl]
      : [];

  const isOwner = Boolean(currentUid && (post.ownerUid === currentUid || isAdmin));
  const withinEditWindow =
    isOwner &&
    (!post.editExpiresAt || Date.now() <= new Date(post.editExpiresAt).getTime() || Boolean(isAdmin));

  const handleToggleLike = async () => {
    try {
      const res = await togglePostLike(post.id);
      if (res.liked) soundManager.playToggleOn();
      else soundManager.playToggleOff();
      setLiked(res.liked);
      setLikesCount(res.likesCount);
    } catch (err: any) {
      addToast(err?.message || t('Sign in to like posts.', 'Masuk untuk menyukai postingan.'), 'warning');
    }
  };

  const handleVote = async (optionId: string) => {
    try {
      const res = await votePostPoll(post.id, optionId);
      soundManager.playConfirm();
      setVotedOptionId(res.votedOptionId);
      setPollOptions(res.pollOptions);
    } catch (err: any) {
      addToast(err?.message || t('Sign in to vote in polls.', 'Masuk untuk memilih polling.'), 'warning');
    }
  };

  const handleOpenComments = async (focusInput = false) => {
    const next = focusInput ? true : !commentsOpen;
    setCommentsOpen(next);
    if (next) {
      if (focusInput) {
        setTimeout(() => commentInputRef.current?.focus(), 80);
      }
      if (comments.length === 0) {
        setLoadingComments(true);
        try {
          const list = await getPostComments(post.id);
          setComments(list);
        } finally {
          setLoadingComments(false);
        }
      }
    }
  };

  const handleSharePost = async () => {
    const shareUrl = `${window.location.origin}/#/channel/${encodeURIComponent(
      post.authorUsername || post.channelId
    )}?tab=postingan`;
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareUrl);
      }
    } catch {
      // ignore clipboard errors
    }
    soundManager.playConfirm();
    addToast(t('Post link copied!', 'Tautan postingan disalin!'), 'success');
  };

  const handleSendComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    try {
      const created = await addPostComment(post.id, commentText);
      soundManager.playSend();
      setComments((prev) => [...prev, created]);
      setCommentsCount((c) => c + 1);
      setCommentText('');
    } catch (err: any) {
      addToast(err?.message || t('Failed to send comment.', 'Gagal mengirim komentar.'), 'error');
    }
  };

  const handleQuickRepost = async () => {
    try {
      await repostDynamicPost(post.id, '');
      soundManager.playConfirm();
      setRepostCount((c) => c + 1);
      addToast(t('Reposted to feed!', 'Berhasil di-repost ke feed!'), 'success');
      onChanged?.();
    } catch (err: any) {
      addToast(err?.message || t('Failed to repost.', 'Gagal repost.'), 'error');
    }
  };

  const handleQuoteRepost = async () => {
    try {
      await repostDynamicPost(post.id, quoteComment);
      soundManager.playConfirm();
      setRepostCount((c) => c + 1);
      setQuoteComment('');
      setQuoteModalOpen(false);
      addToast(t('Quote repost published!', 'Quote repost diterbitkan!'), 'success');
      onChanged?.();
    } catch (err: any) {
      addToast(err?.message || t('Failed to quote repost.', 'Gagal quote repost.'), 'error');
    }
  };

  const totalPollVotes = pollOptions.reduce((sum, o) => sum + (o.votes || 0), 0);
  const targetChannelHandle = post.authorUsername || post.channelId;
  const spoilerEval = evaluateSpoilerProtection({
    settings: spoilerSettings,
    contentIsSpoiler: Boolean(post.isSpoiler),
    isManuallyRevealed: revealedSpoiler,
  });

  return (
    <article
      data-testid={`post_card_${post.id}`}
      className="rounded-2xl bg-[#0c1220] border border-[#242e44] p-4 space-y-3 font-['KuroFont']"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <button
          type="button"
          data-sfx="navigation"
          onClick={() => navigate(`/channel/${encodeURIComponent(targetChannelHandle)}`)}
          className="flex items-center gap-2.5 min-w-0 text-left cursor-pointer"
        >
          <Avatar
            src={post.authorAvatar}
            fallbackText={(post.authorName || 'KT').slice(0, 2).toUpperCase()}
            size="md"
          />
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-xs sm:text-sm font-bold text-white truncate hover:text-[#38bdf8]">
                {post.authorName}
              </span>
              {post.pinned && (
                <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#2596be]/20 border border-[#38bdf8]/40 text-[9px] font-bold text-[#38bdf8]">
                  <Pin className="w-2.5 h-2.5" />
                  {t('Pinned', 'Disematkan')}
                </span>
              )}
              {post.status === 'scheduled' && (
                <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-amber-500/20 border border-amber-400/40 text-[9px] font-bold text-amber-300">
                  <CalendarClock className="w-2.5 h-2.5" />
                  {t('Scheduled', 'Terjadwal')}
                </span>
              )}
              {post.isSpoiler && (
                <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-amber-500/15 border border-amber-400/40 text-[9px] font-bold text-amber-300">
                  <ShieldAlert className="w-2.5 h-2.5" />
                  Spoiler
                </span>
              )}
              {post.circleName && (
                <span
                  data-sfx="navigation"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (post.circleId) navigate(`/circles/${post.circleId}`);
                  }}
                  className="px-1.5 py-0.5 rounded bg-[#f472b6]/15 border border-[#f472b6]/35 text-[9px] font-bold text-[#f472b6] hover:underline"
                >
                  {post.circleName}
                </span>
              )}
            </div>
            <div className="text-[11px] text-slate-400 flex items-center gap-1.5 flex-wrap">
              <span>{formatRelativeTime(post.createdAt, language)}</span>
              {post.editedAt && <span className="text-slate-500">({t('edited', 'diedit')})</span>}
              <span>•</span>
              <span className="text-slate-500">@{post.authorUsername || post.channelId}</span>
            </div>
          </div>
        </button>

        {/* Actions Menu */}
        <div className="relative shrink-0">
          <button
            type="button"
            data-sfx={menuOpen ? 'cancel' : 'regular'}
            onClick={() => setMenuOpen((p) => !p)}
            aria-label={t('Post options', 'Opsi postingan')}
            className="kuro-press min-w-[40px] min-h-[40px] rounded-xl text-slate-400 hover:text-white hover:bg-[#1a2234] transition-colors duration-150 flex items-center justify-center cursor-pointer"
          >
            <MoreVertical className="w-4 h-4" />
          </button>

          <AnimatePresence>
            {menuOpen && (
              <>
                <div data-sfx="cancel" className="fixed inset-0 z-20" onClick={() => setMenuOpen(false)} />
                <AnimatedPopover className="absolute right-0 top-10 z-30 w-48 rounded-xl bg-[#141824] border border-[#242e44] shadow-2xl py-1 text-xs">
                  {withinEditWindow && onEdit && (
                    <button
                      type="button"
                      data-sfx="regular"
                      onClick={() => {
                        setMenuOpen(false);
                        onEdit(post);
                      }}
                      className="kuro-press w-full px-3 py-2 flex items-center gap-2 text-slate-200 hover:bg-white/10 transition-colors duration-150 text-left cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5 text-[#38bdf8]" />
                      <span>{t('Edit Post', 'Edit Postingan')}</span>
                    </button>
                  )}

                  {(canPin || isOwner) && (
                    <button
                      type="button"
                      data-sfx="none"
                      onClick={async () => {
                        setMenuOpen(false);
                        const pinnedNow = await togglePinCommunityPost(
                          post.id,
                          pinScope,
                          pinScopeId || post.circleId || post.channelId
                        );
                        if (pinnedNow) soundManager.playToggleOn();
                        else soundManager.playToggleOff();
                        addToast(pinnedNow ? t('Post pinned.', 'Postingan disematkan.') : t('Post unpinned.', 'Sematan dilepas.'), 'info');
                        onChanged?.();
                      }}
                      className="kuro-press w-full px-3 py-2 flex items-center gap-2 text-slate-200 hover:bg-white/10 transition-colors duration-150 text-left cursor-pointer"
                    >
                      <Pin className="w-3.5 h-3.5 text-[#38bdf8]" />
                      <span>{post.pinned ? t('Unpin', 'Lepas Sematan') : t('Pin', 'Sematkan')}</span>
                    </button>
                  )}

                  {isOwner && (
                    <button
                      type="button"
                      data-sfx="none"
                      onClick={async () => {
                        setMenuOpen(false);
                        await deleteCommunityPost(post.id);
                        soundManager.playCancel();
                        addToast(t('Post deleted.', 'Postingan dihapus.'), 'info');
                        onChanged?.();
                      }}
                      className="kuro-press w-full px-3 py-2 flex items-center gap-2 text-rose-300 hover:bg-rose-500/10 transition-colors duration-150 text-left cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>{t('Delete Post', 'Hapus Postingan')}</span>
                    </button>
                  )}

                  {!isOwner && currentUid && (
                    <>
                      <button
                        type="button"
                        data-sfx="none"
                        onClick={async () => {
                          setMenuOpen(false);
                          await blockOrMuteUser({
                            targetUid: post.ownerUid,
                            targetName: post.authorName,
                            targetUsername: post.authorUsername,
                            targetAvatar: post.authorAvatar,
                            mode: 'mute',
                          });
                          soundManager.playCancel();
                          addToast(tf("muted", "{authorName} dibisukan.", { authorName: post.authorName }), 'info');
                          onChanged?.();
                        }}
                        className="kuro-press w-full px-3 py-2 flex items-center gap-2 text-amber-300 hover:bg-white/10 transition-colors duration-150 text-left cursor-pointer"
                      >
                        <VolumeX className="w-3.5 h-3.5" />
                        <span>{t('Mute User', 'Bisukan Pengguna')}</span>
                      </button>
                      <button
                        type="button"
                        data-sfx="none"
                        onClick={async () => {
                          setMenuOpen(false);
                          await blockOrMuteUser({
                            targetUid: post.ownerUid,
                            targetName: post.authorName,
                            targetUsername: post.authorUsername,
                            targetAvatar: post.authorAvatar,
                            mode: 'block',
                          });
                          soundManager.playCancel();
                          addToast(tf("blocked", "{authorName} diblokir.", { authorName: post.authorName }), 'warning');
                          onChanged?.();
                        }}
                        className="kuro-press w-full px-3 py-2 flex items-center gap-2 text-rose-300 hover:bg-rose-500/10 transition-colors duration-150 text-left cursor-pointer"
                      >
                        <Ban className="w-3.5 h-3.5" />
                        <span>{t('Block User', 'Blokir Pengguna')}</span>
                      </button>
                    </>
                  )}

                  {onReportPost && (
                    <button
                      type="button"
                      data-sfx="regular"
                      onClick={() => {
                        setMenuOpen(false);
                        onReportPost(post);
                      }}
                      className="kuro-press w-full px-3 py-2 flex items-center gap-2 text-slate-200 hover:bg-white/10 transition-colors duration-150 text-left cursor-pointer"
                    >
                      <Flag className="w-3.5 h-3.5 text-amber-400" />
                      <span>{t('Report Post', 'Laporkan Postingan')}</span>
                    </button>
                  )}
                </AnimatedPopover>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>

      {spoilerEval.shouldConceal ? (
        <button
          type="button"
          data-sfx="regular"
          data-testid={`post_spoiler_reveal_${post.id}`}
          onClick={() => setRevealedSpoiler(true)}
          className="w-full p-4 rounded-xl bg-[#070c18] border border-amber-500/40 hover:border-amber-400 text-left space-y-2 cursor-pointer transition-colors"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 text-xs font-extrabold">
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>{spoilerEval.badgeLabel || t('Post Contains Spoilers', 'Postingan Mengandung Spoiler')}</span>
            </span>
            <span className="text-xs font-bold text-[#38bdf8]">{t('Tap to reveal', 'Ketuk untuk lihat')}</span>
          </div>
          {post.content && (
            <p className="text-xs text-slate-400 blur-sm select-none pointer-events-none line-clamp-2">
              {post.content}
            </p>
          )}
        </button>
      ) : (
        <>
          {/* Text Content with #hashtags, @mentions, external URLs + ...Selengkapnya toggle */}
          {post.content && (() => {
            const isLongContent = post.content.length > 210 || post.content.split('\n').length > 4;
            return (
              <div className="space-y-1">
                <div
                  className="text-xs sm:text-sm text-slate-100 leading-relaxed whitespace-pre-line break-words"
                  style={
                    !expandedText && isLongContent
                      ? {
                          display: '-webkit-box',
                          WebkitLineClamp: 4,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                        }
                      : undefined
                  }
                >
                  <RichSocialText text={post.content} onExternalUrlClick={onExternalUrlClick} />
                </div>
                {isLongContent && (
                  <button
                    type="button"
                    data-sfx="regular"
                    onClick={() => setExpandedText((e) => !e)}
                    className="text-xs font-bold text-slate-400 hover:text-[#38bdf8] cursor-pointer"
                  >
                    {expandedText ? t('Show less', 'Tampilkan lebih sedikit') : t('...Read more', '...Selengkapnya')}
                  </button>
                )}
              </div>
            );
          })()}

      {/* Quoted Repost Embedded Card */}
      {post.repostOfId && (
        <div className="p-3 rounded-xl bg-[#070c18] border border-[#1f2c48] space-y-1.5">
          <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#38bdf8]">
            <Repeat2 className="w-3.5 h-3.5" />
            <span>{post.repostAuthorName || t('User', 'Pengguna')}</span>
            {post.repostAuthorUsername && (
              <span className="text-slate-400 font-normal">@{post.repostAuthorUsername}</span>
            )}
          </div>
          {post.repostContentPreview && (
            <p className="text-xs text-slate-300 line-clamp-3">{post.repostContentPreview}</p>
          )}
          {post.repostImagePreview && (
            <PostMediaImage
              src={post.repostImagePreview}
              alt={t('Repost preview', 'Pratinjau repost')}
              className="w-full max-h-40 object-cover rounded-lg border border-[#242e44]"
            />
          )}
        </div>
      )}

      {/* Multi-Image Grid (up to 9 images) */}
      {images.length > 0 && (
        <div
          className={`grid gap-1.5 ${
            images.length === 1 ? 'grid-cols-1' : images.length === 2 || images.length === 4 ? 'grid-cols-2' : 'grid-cols-3'
          }`}
        >
          {images.slice(0, 9).map((url, idx) => (
            <div
              key={`${url}_${idx}`}
              className={`overflow-hidden rounded-xl border border-[#242e44] bg-slate-900 ${
                images.length === 1 ? 'max-h-80' : 'aspect-square'
              }`}
            >
              <PostMediaImage
                src={url}
                alt={`${t('Photo', 'Foto')} ${idx + 1}`}
                dataSfx="confirm"
                onClick={() => setLightboxUrl(url)}
                className="w-full h-full object-cover cursor-pointer hover:scale-[1.02] transition-transform"
              />
            </div>
          ))}
        </div>
      )}

      {/* Shared Video Rich Card */}
      {post.sharedVideo && (
        <div
          data-sfx="navigation"
          onClick={() =>
            navigate(
              post.sharedVideo!.startAtSec
                ? `/watch/${post.sharedVideo!.videoId}?t=${post.sharedVideo!.startAtSec}`
                : `/watch/${post.sharedVideo!.videoId}`
            )
          }
          className="rounded-xl overflow-hidden bg-[#070c18] border border-[#243252] hover:border-[#38bdf8] flex items-center gap-3 p-2.5 cursor-pointer transition-colors"
        >
          <div className="relative w-28 aspect-video rounded-lg overflow-hidden bg-slate-900 shrink-0">
            <PostMediaImage
              src={post.sharedVideo.thumbnailUrl}
              alt={post.sharedVideo.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
              <Play className="w-5 h-5 text-white fill-white" />
            </div>
          </div>
          <div className="min-w-0 flex-1 space-y-0.5">
            <div className="text-xs font-bold text-white line-clamp-2">{post.sharedVideo.title}</div>
            <div className="text-[11px] text-[#38bdf8] truncate">{post.sharedVideo.channelName}</div>
            {post.sharedVideo.startAtSec ? (
              <div className="text-[10px] text-amber-300 font-semibold">
                {t('Starts at', 'Mulai pada')} {Math.floor(post.sharedVideo.startAtSec / 60)}:
                {String(post.sharedVideo.startAtSec % 60).padStart(2, '0')}
              </div>
            ) : null}
          </div>
        </div>
      )}

      {/* Poll Options */}
      {pollOptions.length > 0 && (
        <div className="space-y-1.5">
          {pollOptions.map((opt) => {
            const pct = totalPollVotes > 0 ? Math.round((opt.votes / totalPollVotes) * 100) : 0;
            const isChosen = votedOptionId === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                data-sfx="none"
                onClick={() => handleVote(opt.id)}
                className={`kuro-press relative w-full text-left px-3 py-2.5 rounded-xl border overflow-hidden transition-colors duration-150 cursor-pointer ${
                  isChosen
                    ? 'border-[#38bdf8] bg-[#0e2038]'
                    : 'border-[#242e44] bg-[#070c18] hover:border-[#38bdf8]/40'
                }`}
              >
                {votedOptionId && (
                  <div className="absolute inset-0 pointer-events-none">
                    <div
                      className={`w-full h-full origin-left transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isChosen ? 'bg-[#2596be]/30' : 'bg-slate-700/30'
                      }`}
                      style={{ transform: `scaleX(${Math.max(0, Math.min(1, pct / 100))})` }}
                    />
                  </div>
                )}
                <div className="relative z-10 flex items-center justify-between text-xs">
                  <span className="font-bold text-white flex items-center gap-1.5">
                    {isChosen && <Check className="w-3.5 h-3.5 text-[#38bdf8]" />}
                    <span>{opt.text}</span>
                  </span>
                  {votedOptionId && (
                    <span className="font-black text-[#38bdf8] tabular-nums">{pct}%</span>
                  )}
                </div>
              </button>
            );
          })}
          <div className="text-[10px] text-slate-400">{totalPollVotes} {t('votes', 'suara')}</div>
        </div>
      )}
        </>
      )}

      {/* Footer Actions (Balanced Reference-2 Hierarchy + KuroTube Repost/Quote) */}
      <div className="flex items-center justify-between pt-2 border-t border-[#1e2942] text-xs gap-1">
        <div className="flex items-center gap-1">
          <button
            type="button"
            data-sfx="none"
            onClick={handleToggleLike}
            className={`kuro-press min-h-[40px] px-2.5 rounded-xl flex items-center gap-1.5 font-bold transition-colors duration-150 cursor-pointer ${
              liked ? 'text-[#f472b6]' : 'text-slate-300 hover:text-white'
            }`}
          >
            <Heart className={`w-4 h-4 ${liked ? 'fill-[#f472b6]' : ''}`} />
            <span className="tabular-nums">{likesCount}</span>
          </button>

          <button
            type="button"
            data-sfx="none"
            onClick={handleQuickRepost}
            aria-label="Repost"
            className="kuro-press min-h-[40px] px-2.5 rounded-xl flex items-center gap-1.5 font-bold text-slate-400 hover:text-emerald-400 transition-colors duration-150 cursor-pointer"
          >
            <Repeat2 className="w-4 h-4" />
            <span className="tabular-nums">{repostCount}</span>
          </button>

          <button
            type="button"
            data-sfx="regular"
            onClick={() => setQuoteModalOpen(true)}
            className="kuro-press min-h-[40px] px-2 rounded-xl text-[11px] font-bold text-slate-400 hover:text-[#38bdf8] transition-colors duration-150 cursor-pointer"
          >
            Quote
          </button>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            data-sfx="none"
            onClick={handleSharePost}
            aria-label={t('Share post', 'Bagikan postingan')}
            className="kuro-press min-w-[40px] min-h-[40px] px-2 rounded-xl flex items-center justify-center text-slate-400 hover:text-white transition-colors duration-150 cursor-pointer"
          >
            <Share2 className="w-4 h-4" />
          </button>

          <button
            type="button"
            data-sfx={commentsOpen ? 'cancel' : 'regular'}
            onClick={() => handleOpenComments(false)}
            className={`kuro-press min-h-[40px] px-2.5 rounded-xl flex items-center gap-1.5 font-bold transition-colors duration-150 cursor-pointer ${
              commentsOpen ? 'text-[#38bdf8]' : 'text-slate-300 hover:text-white'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            <span className="tabular-nums">{commentsCount}</span>
          </button>
        </div>
      </div>

      {/* Embedded Komentar Quick-Bar (Reference 2) when Drawer is Collapsed */}
      {!commentsOpen && (
        <div
          className="rounded-xl p-3 space-y-2"
          style={{
            backgroundColor: '#080e1c',
            border: '1px solid #19243d',
          }}
        >
          <div className="flex items-center justify-between text-xs font-bold text-white">
            <span>
              {t('Comments', 'Komentar')}{commentsCount > 0 ? ` (${commentsCount})` : ''}
            </span>
            {commentsCount > 0 && (
              <button
                type="button"
                data-sfx="regular"
                onClick={() => handleOpenComments(false)}
                className="text-[11px] font-bold text-[#38bdf8] cursor-pointer"
              >
                {t('View all', 'Lihat semua')}
              </button>
            )}
          </div>
          <button
            type="button"
            data-sfx="regular"
            onClick={() => handleOpenComments(true)}
            className="w-full flex items-center gap-2.5 text-left cursor-pointer"
          >
            <Avatar
              src={activeUser?.avatarUrl || './thumbnails/avatar_crest.jpg'}
              fallbackText={(activeUser?.displayName || 'KT').slice(0, 2).toUpperCase()}
              size="sm"
            />
            <span
              className="flex-1 rounded-full px-3.5 py-2 text-xs text-slate-400 truncate"
              style={{
                backgroundColor: '#121b2e',
                border: '1px solid #223150',
              }}
            >
              {t('Write a comment...', 'Tulis komentar...')}
            </span>
          </button>
        </div>
      )}

      {/* Comments Drawer */}
      <AnimatedExpandablePanel isOpen={commentsOpen}>
        <div className="pt-2.5 border-t border-[#1e2942] space-y-2.5">
          {loadingComments ? (
            <p className="text-[11px] text-slate-400">{t('Loading comments...', 'Memuat komentar...')}</p>
          ) : comments.length === 0 ? (
            <p className="text-[11px] text-slate-400">{t('No comments yet. Be the first!', 'Belum ada komentar. Jadilah yang pertama!')}</p>
          ) : (
            <div className="space-y-2 max-h-60 overflow-y-auto">
              {comments.map((c) => (
                <div
                  key={c.id}
                  className="p-2.5 rounded-xl bg-[#070c18] border border-[#192338] flex items-start justify-between gap-2 text-xs"
                >
                  <div className="min-w-0 flex-1 space-y-0.5">
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold text-[#38bdf8] truncate">{c.authorName}</span>
                      <span className="text-[10px] text-slate-500">
                        {formatRelativeTime(c.createdAt, language)}
                      </span>
                    </div>
                    <p className="text-slate-200 break-words">{c.text}</p>
                  </div>
                  {(c.authorUid === currentUid || isAdmin) && (
                    <button
                      type="button"
                      data-sfx="none"
                      onClick={async () => {
                        await deletePostComment(c.id, post.id);
                        soundManager.playCancel();
                        setComments((prev) => prev.filter((x) => x.id !== c.id));
                        setCommentsCount((cnt) => Math.max(0, cnt - 1));
                      }}
                      aria-label={t('Delete comment', 'Hapus komentar')}
                      className="kuro-press p-1 text-slate-500 hover:text-rose-400 transition-colors duration-150 cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}

          <form onSubmit={handleSendComment} className="flex items-center gap-2">
            <input
              ref={commentInputRef}
              type="text"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder={t('Write a comment...', 'Tulis komentar...')}
              className="flex-1 rounded-full bg-[#070c18] border border-[#242e44] focus:border-[#38bdf8] px-3.5 py-2 text-xs text-white outline-none transition-colors duration-150"
            />
            <button
              type="submit"
              data-sfx="none"
              aria-label={t('Send comment', 'Kirim komentar')}
              className="kuro-press min-w-[40px] min-h-[40px] rounded-full bg-[#2596be] text-white flex items-center justify-center cursor-pointer shrink-0 transition-colors duration-150"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </AnimatedExpandablePanel>

      {/* Quote Repost Modal */}
      <Modal
        isOpen={quoteModalOpen}
        onClose={() => setQuoteModalOpen(false)}
        size="sm"
        title="Quote Repost"
        footer={
          <>
            <Button type="button" variant="ghost" size="sm" data-sfx="cancel" onClick={() => setQuoteModalOpen(false)}>
              {t('Cancel', 'Batal')}
            </Button>
            <Button type="button" variant="primary" size="sm" data-sfx="none" onClick={handleQuoteRepost}>
              {t('Repost', 'Bagikan Ulang')}
            </Button>
          </>
        }
      >
        <div className="space-y-3">
          <textarea
            rows={3}
            value={quoteComment}
            onChange={(e) => setQuoteComment(e.target.value)}
            placeholder={t('Add your quote comment...', 'Tambahkan komentar kutipan Anda...')}
            className="w-full rounded-xl bg-[#0b1120] border border-[#242e44] p-3 text-xs text-white outline-none resize-none"
          />
          <div className="p-2.5 rounded-xl bg-[#070c18] border border-[#242e44] text-xs text-slate-300 line-clamp-3">
            <strong>{post.authorName}:</strong> {post.content}
          </div>
        </div>
      </Modal>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxUrl && (
          <AnimatedBackdrop
            data-sfx="cancel"
            onClick={() => setLightboxUrl(null)}
            className="fixed inset-0 z-[130] bg-black/92 flex items-center justify-center p-4"
          >
            <button
              type="button"
              data-sfx="cancel"
              onClick={() => setLightboxUrl(null)}
              aria-label={t('Close preview', 'Tutup pratinjau')}
              className="kuro-press absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 text-white flex items-center justify-center cursor-pointer transition-colors duration-150"
            >
              <X className="w-5 h-5" />
            </button>
            <AnimatedModalDialog
              ariaLabel={t('Image preview', 'Pratinjau gambar')}
              className="flex items-center justify-center max-w-full max-h-[85vh]"
            >
              <PostMediaImage
                src={lightboxUrl}
                alt={t('Image preview', 'Pratinjau gambar')}
                className="max-w-full max-h-[85vh] object-contain rounded-xl"
              />
            </AnimatedModalDialog>
          </AnimatedBackdrop>
        )}
      </AnimatePresence>
    </article>
  );
};
