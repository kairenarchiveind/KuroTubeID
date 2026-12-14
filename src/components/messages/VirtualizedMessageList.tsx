import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCheck, Edit3, Flag, Play, Reply, Smile, Trash2, X } from 'lucide-react';
import { DirectMessageDoc } from '../../types';
import { Avatar } from '../common/Displays';
import { RichSocialText } from '../common/ExternalLinkModal';
import { safeMediaUrl, useMediaUrl } from '../../hooks/useMediaUrl';
import { useAppReducedMotion } from '../../config/transitions';
import { getIntlLocale, useT } from '../../i18n';

const QUICK_REACTIONS = ['❤️', '😂', '😮', '🔥', '👍'];
const ESTIMATED_ITEM_HEIGHT = 96;
const OVERSCAN_PX = 480;

interface VirtualizedMessageListProps {
  messages: DirectMessageDoc[];
  currentUid: string;
  recipientLastReadIso?: string;
  showReadReceipts: boolean;
  highlightMessageId?: string | null;
  collapseMentionedMessages?: boolean;
  onReply: (msg: DirectMessageDoc) => void;
  onEdit: (msg: DirectMessageDoc) => void;
  onDelete: (msg: DirectMessageDoc) => void;
  onReaction: (messageId: string, emoji: string) => void;
  onReportMessage: (msg: DirectMessageDoc) => void;
  onExternalUrlClick: (url: string) => void;
}

const ChatImage: React.FC<{ src: string; onClick: () => void; dataSfx?: string }> = ({
  src,
  onClick,
  dataSfx = 'regular',
}) => {
  const { t } = useT();
  const resolved = useMediaUrl(src);
  const safeSrc = safeMediaUrl(resolved, src);
  if (!safeSrc) return null;
  return (
    <img
      src={safeSrc}
      alt={t('Chat attachment', 'Lampiran obrolan')}
      loading="lazy"
      decoding="async"
      data-sfx={dataSfx}
      onClick={onClick}
      className="max-w-[230px] max-h-56 rounded-xl object-cover border border-white/10 cursor-pointer"
    />
  );
};

interface MessageRowProps {
  msg: DirectMessageDoc;
  isMine: boolean;
  isReadByOther: boolean;
  highlighted: boolean;
  animateArrival?: 'sent' | 'received' | null;
  collapseMentionedMessages?: boolean;
  onHeightMeasured: (id: string, height: number) => void;
  onReply: (msg: DirectMessageDoc) => void;
  onEdit: (msg: DirectMessageDoc) => void;
  onDelete: (msg: DirectMessageDoc) => void;
  onReaction: (messageId: string, emoji: string) => void;
  onReportMessage: (msg: DirectMessageDoc) => void;
  onExternalUrlClick: (url: string) => void;
  onPreviewImage: (src: string) => void;
}

const MessageRow: React.FC<MessageRowProps> = React.memo(
  ({
    msg,
    isMine,
    isReadByOther,
    highlighted,
    animateArrival,
    collapseMentionedMessages,
    onHeightMeasured,
    onReply,
    onEdit,
    onDelete,
    onReaction,
    onReportMessage,
    onExternalUrlClick,
    onPreviewImage,
  }) => {
    const { language, t } = useT();
    const reducedMotion = useAppReducedMotion();
    const navigate = useNavigate();
    const rowRef = useRef<HTMLDivElement>(null);
    const [showReactBar, setShowReactBar] = useState(false);
    const [revealedCollapsed, setRevealedCollapsed] = useState(false);
    const isSmartFiltered = Boolean((msg as any).filteredBySmartFilter);
    const isMentionCollapsed = Boolean(collapseMentionedMessages && !isMine && (msg.text || '').includes('@'));
    const shouldCollapse = !msg.isDeleted && !revealedCollapsed && (isSmartFiltered || isMentionCollapsed);

    useEffect(() => {
      const el = rowRef.current;
      if (!el) return;
      const measure = () => {
        const h = el.getBoundingClientRect().height;
        if (h > 0) onHeightMeasured(msg.id, h);
      };
      measure();
      if (typeof ResizeObserver !== 'undefined') {
        const ro = new ResizeObserver(measure);
        ro.observe(el);
        return () => ro.disconnect();
      }
      return undefined;
    }, [msg.id, onHeightMeasured, msg.text, msg.imageUrl, msg.sharedVideo, msg.isDeleted]);

    const reactionEntries = Object.entries(msg.reactions || {}).filter(([, uids]) => uids.length > 0);
    const timeStr = new Date(msg.createdAt).toLocaleTimeString(getIntlLocale(language), {
      hour: '2-digit',
      minute: '2-digit',
    });

    const initialMotion =
      !animateArrival || reducedMotion
        ? false
        : animateArrival === 'sent'
          ? { opacity: 0, y: 18, x: 22, scale: 0.86 }
          : { opacity: 0, y: 14, x: -22, scale: 0.9 };

    return (
      <motion.div
        ref={rowRef}
        data-testid={`dm_msg_${msg.id}`}
        initial={initialMotion}
        animate={{ opacity: 1, y: 0, x: 0, scale: 1 }}
        transition={
          reducedMotion
            ? { duration: 0.1 }
            : { type: 'spring', stiffness: 430, damping: 26, mass: 0.72 }
        }
        className={`px-3 py-1.5 flex items-end gap-2 ${
          isMine ? 'justify-end' : 'justify-start'
        } ${highlighted ? 'bg-[#2596be]/20 rounded-xl' : ''}`}
      >
        {!isMine && (
          <Avatar
            src={msg.senderAvatar}
            fallbackText={(msg.senderName || 'KU').slice(0, 2).toUpperCase()}
            size="sm"
          />
        )}

        <div className={`max-w-[78%] flex flex-col ${isMine ? 'items-end' : 'items-start'}`}>
          {!isMine && (
            <span className="text-[10px] font-bold text-[#38bdf8] mb-0.5 px-1">
              {msg.senderName}
            </span>
          )}

          <div className="relative">
            {animateArrival && !reducedMotion && (
              <motion.span
                aria-hidden="true"
                initial={{ opacity: 0.75, scale: 0.94 }}
                animate={{ opacity: 0, scale: 1.09 }}
                transition={{ duration: 0.65, ease: 'easeOut' }}
                className={`pointer-events-none absolute -inset-0.5 rounded-2xl border-2 ${
                  animateArrival === 'sent'
                    ? 'border-[#38bdf8] shadow-[0_0_20px_rgba(56,189,248,0.55)]'
                    : 'border-cyan-300 shadow-[0_0_18px_rgba(34,211,238,0.45)]'
                }`}
              />
            )}
          <div
            className={`relative rounded-2xl px-3 py-2 space-y-1.5 border ${
              msg.isDeleted
                ? 'bg-[#0b1120]/60 border-[#1c2538] text-slate-500 italic'
                : isMine
                ? 'bg-[#17334d] border-[#2596be]/45 text-white'
                : 'bg-[#141824] border-[#242e44] text-slate-100'
            }`}
          >
            {msg.replyTo && !msg.isDeleted && (
              <div className="px-2 py-1 rounded-lg bg-black/30 border-l-2 border-[#38bdf8] text-[10px] text-slate-300">
                <div className="font-bold text-[#38bdf8]">{msg.replyTo.senderName}</div>
                <div className="truncate">{msg.replyTo.textPreview}</div>
              </div>
            )}

            {msg.imageUrl && !msg.isDeleted && (
              <ChatImage src={msg.imageUrl} onClick={() => onPreviewImage(msg.imageUrl!)} />
            )}

            {msg.sharedVideo && !msg.isDeleted && (
              <div
                data-sfx="navigation"
                onClick={() =>
                  navigate(
                    msg.sharedVideo!.startAtSec
                      ? `/watch/${msg.sharedVideo!.videoId}?t=${msg.sharedVideo!.startAtSec}`
                      : `/watch/${msg.sharedVideo!.videoId}`
                  )
                }
                className="p-2 rounded-xl bg-[#070c18] border border-[#243252] hover:border-[#38bdf8] flex items-center gap-2.5 cursor-pointer"
              >
                <div className="relative w-20 aspect-video rounded-lg overflow-hidden shrink-0 bg-slate-900">
                  <img
                    src={msg.sharedVideo.thumbnailUrl}
                    alt={msg.sharedVideo.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                    <Play className="w-4 h-4 text-white fill-white" />
                  </div>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] font-bold text-white line-clamp-2">
                    {msg.sharedVideo.title}
                  </div>
                  <div className="text-[10px] text-[#38bdf8] truncate">
                    {msg.sharedVideo.channelName}
                  </div>
                  {msg.sharedVideo.startAtSec ? (
                    <div className="text-[9px] text-amber-300 font-semibold">
                      {t('Starts at', 'Mulai')} {Math.floor(msg.sharedVideo.startAtSec / 60)}:
                      {String(msg.sharedVideo.startAtSec % 60).padStart(2, '0')}
                    </div>
                  ) : null}
                </div>
              </div>
            )}

            {shouldCollapse ? (
              <button
                type="button"
                onClick={() => setRevealedCollapsed(true)}
                className="text-xs text-amber-300 hover:underline font-semibold text-left cursor-pointer"
              >
                {isSmartFiltered
                  ? t(
                      'Message filtered (Smart Filter / Blocked Words) — Tap to show',
                      'Pesan difilter (Filter Pintar / Kata Blokir) — Ketuk untuk tampilkan'
                    )
                  : t(
                      'Mention (@) message collapsed — Tap to show',
                      'Pesan sebutan (@) diciutkan — Ketuk untuk tampilkan'
                    )}
              </button>
            ) : (
              msg.text && (
                <div className="text-xs sm:text-sm leading-relaxed whitespace-pre-wrap break-words">
                  {msg.isDeleted ? (
                    msg.text
                  ) : (
                    <RichSocialText text={msg.text} onExternalUrlClick={onExternalUrlClick} />
                  )}
                </div>
              )
            )}

            <div className="flex items-center justify-end gap-1.5 text-[9px] text-slate-400">
              {msg.isEdited && !msg.isDeleted && <span>{t('edited', 'diedit')}</span>}
              <span>{timeStr}</span>
              {isMine && !msg.isDeleted && (
                <motion.span
                  initial={animateArrival === 'sent' && !reducedMotion ? { scale: 0.4, opacity: 0 } : false}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.12, type: 'spring', stiffness: 520, damping: 22 }}
                  className="inline-flex"
                >
                  <CheckCheck
                    className={`w-3 h-3 ${
                      isReadByOther || animateArrival === 'sent' ? 'text-[#38bdf8]' : 'text-slate-500'
                    }`}
                  />
                </motion.span>
              )}
            </div>
          </div>
          </div>

          {/* Emoji Reactions & Quick Actions */}
          {!msg.isDeleted && (
            <div className="flex flex-wrap items-center gap-1 mt-1 px-1">
              {reactionEntries.map(([emoji, uids]) => (
                <button
                  key={emoji}
                  type="button"
                  data-sfx="regular"
                  onClick={() => onReaction(msg.id, emoji)}
                  className="px-1.5 py-0.5 rounded-full bg-[#141824] border border-[#242e44] text-[10px] text-slate-200 cursor-pointer"
                >
                  {emoji} {uids.length}
                </button>
              ))}

              <button
                type="button"
                data-sfx={showReactBar ? 'cancel' : 'regular'}
                onClick={() => setShowReactBar((p) => !p)}
                aria-label={t('Emoji reaction', 'Reaksi emoji')}
                className="p-1 text-slate-500 hover:text-slate-200 cursor-pointer"
              >
                <Smile className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                data-sfx="regular"
                onClick={() => onReply(msg)}
                aria-label={t('Reply to message', 'Balas pesan')}
                className="p-1 text-slate-500 hover:text-[#38bdf8] cursor-pointer"
              >
                <Reply className="w-3.5 h-3.5" />
              </button>
              {isMine && (
                <>
                  <button
                    type="button"
                    data-sfx="regular"
                    onClick={() => onEdit(msg)}
                    aria-label={t('Edit message', 'Edit pesan')}
                    className="p-1 text-slate-500 hover:text-[#38bdf8] cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    data-sfx="cancel"
                    onClick={() => onDelete(msg)}
                    aria-label={t('Delete message', 'Hapus pesan')}
                    className="p-1 text-slate-500 hover:text-rose-400 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </>
              )}
              {!isMine && (
                <button
                  type="button"
                  data-sfx="regular"
                  onClick={() => onReportMessage(msg)}
                  aria-label={t('Report message', 'Laporkan pesan')}
                  className="p-1 text-slate-500 hover:text-amber-400 cursor-pointer"
                >
                  <Flag className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          )}

          {showReactBar && (
            <div className="flex items-center gap-1 mt-1 px-2 py-1 rounded-full bg-[#141824] border border-[#242e44]">
              {QUICK_REACTIONS.map((em) => (
                <button
                  key={em}
                  type="button"
                  data-sfx="regular"
                  onClick={() => {
                    onReaction(msg.id, em);
                    setShowReactBar(false);
                  }}
                  className="text-sm hover:scale-125 transition-transform cursor-pointer px-1"
                >
                  {em}
                </button>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    );
  }
);
MessageRow.displayName = 'MessageRow';

export const VirtualizedMessageList: React.FC<VirtualizedMessageListProps> = ({
  messages,
  currentUid,
  recipientLastReadIso,
  showReadReceipts,
  highlightMessageId,
  collapseMentionedMessages,
  onReply,
  onEdit,
  onDelete,
  onReaction,
  onReportMessage,
  onExternalUrlClick,
}) => {
  const { t } = useT();
  const scrollRef = useRef<HTMLDivElement>(null);
  const heightsRef = useRef<Record<string, number>>({});
  const [measureVersion, setMeasureVersion] = useState(0);
  const [scrollTop, setScrollTop] = useState(0);
  const [viewportHeight, setViewportHeight] = useState(520);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [recentAnimations, setRecentAnimations] = useState<Record<string, 'sent' | 'received'>>({});
  const knownMsgIdsRef = useRef<Set<string>>(new Set());
  const hydratedListRef = useRef<boolean>(false);
  const prevCountRef = useRef(0);

  useEffect(() => {
    if (messages.length === 0) {
      knownMsgIdsRef.current.clear();
      hydratedListRef.current = false;
      return;
    }
    if (!hydratedListRef.current) {
      hydratedListRef.current = true;
      knownMsgIdsRef.current = new Set(messages.map((m) => m.id));
      return;
    }
    const newlyArrived: Record<string, 'sent' | 'received'> = {};
    for (const m of messages) {
      if (!knownMsgIdsRef.current.has(m.id)) {
        knownMsgIdsRef.current.add(m.id);
        newlyArrived[m.id] = m.senderUid === currentUid ? 'sent' : 'received';
      }
    }
    const newKeys = Object.keys(newlyArrived);
    if (newKeys.length > 0) {
      setRecentAnimations((prev) => ({ ...prev, ...newlyArrived }));
      const timer = window.setTimeout(() => {
        setRecentAnimations((prev) => {
          const next = { ...prev };
          for (const k of newKeys) delete next[k];
          return next;
        });
      }, 1200);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [messages, currentUid]);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const updateSize = () => setViewportHeight(el.clientHeight || 520);
    updateSize();
    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(updateSize);
      ro.observe(el);
      return () => ro.disconnect();
    }
    return undefined;
  }, []);

  const handleHeightMeasured = useCallback((id: string, height: number) => {
    const prev = heightsRef.current[id];
    if (!prev || Math.abs(prev - height) > 2) {
      heightsRef.current[id] = height;
      setMeasureVersion((v) => v + 1);
    }
  }, []);

  // Prefix offsets computed cleanly for O(log N) windowing across 1000s of items
  const layout = useMemo(() => {
    const offsets: number[] = new Array(messages.length);
    const heights: number[] = new Array(messages.length);
    let y = 0;
    for (let i = 0; i < messages.length; i++) {
      const h = heightsRef.current[messages[i].id] || ESTIMATED_ITEM_HEIGHT;
      offsets[i] = y;
      heights[i] = h;
      y += h;
    }
    return { offsets, heights, totalHeight: y };
  }, [messages, measureVersion]);

  // Auto-scroll to bottom when new message arrives or jump to highlighted search hit
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    if (highlightMessageId) {
      const idx = messages.findIndex((m) => m.id === highlightMessageId);
      if (idx >= 0) {
        el.scrollTop = Math.max(0, (layout.offsets[idx] || 0) - 80);
        return;
      }
    }
    if (messages.length > prevCountRef.current) {
      el.scrollTop = layout.totalHeight;
    }
    prevCountRef.current = messages.length;
  }, [messages.length, highlightMessageId, layout.offsets, layout.totalHeight, messages]);

  const startY = Math.max(0, scrollTop - OVERSCAN_PX);
  const endY = scrollTop + viewportHeight + OVERSCAN_PX;

  // Binary search first visible index
  let startIdx = 0;
  let lo = 0;
  let hi = Math.max(0, messages.length - 1);
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    const bottom = (layout.offsets[mid] || 0) + (layout.heights[mid] || ESTIMATED_ITEM_HEIGHT);
    if (bottom < startY) {
      startIdx = mid + 1;
      lo = mid + 1;
    } else {
      hi = mid - 1;
    }
  }

  let endIdx = startIdx;
  while (endIdx < messages.length && (layout.offsets[endIdx] || 0) <= endY) {
    endIdx++;
  }

  const visibleMessages = messages.slice(startIdx, endIdx);
  const recipientReadMs = recipientLastReadIso ? new Date(recipientLastReadIso).getTime() : 0;

  return (
    <div
      ref={scrollRef}
      onScroll={(e) => setScrollTop(e.currentTarget.scrollTop)}
      className="flex-1 overflow-y-auto overscroll-contain relative"
    >
      {messages.length === 0 ? (
        <div className="h-full flex items-center justify-center p-6 text-center text-xs text-slate-400">
          {t('No messages yet. Start a conversation or share your favorite video!', 'Belum ada pesan. Mulailah percakapan atau bagikan video favorit Anda!')}
        </div>
      ) : (
        <div style={{ height: layout.totalHeight, position: 'relative' }}>
          {visibleMessages.map((msg, i) => {
            const absIdx = startIdx + i;
            const top = layout.offsets[absIdx] || 0;
            const isMine = msg.senderUid === currentUid;
            const isReadByOther =
              showReadReceipts &&
              Boolean(recipientReadMs) &&
              new Date(msg.createdAt).getTime() <= recipientReadMs;
            return (
              <div
                key={msg.id}
                style={{
                  position: 'absolute',
                  top,
                  left: 0,
                  right: 0,
                }}
              >
                <MessageRow
                  msg={msg}
                  isMine={isMine}
                  isReadByOther={isReadByOther}
                  highlighted={highlightMessageId === msg.id}
                  animateArrival={recentAnimations[msg.id] || null}
                  collapseMentionedMessages={collapseMentionedMessages}
                  onHeightMeasured={handleHeightMeasured}
                  onReply={onReply}
                  onEdit={onEdit}
                  onDelete={onDelete}
                  onReaction={onReaction}
                  onReportMessage={onReportMessage}
                  onExternalUrlClick={onExternalUrlClick}
                  onPreviewImage={setPreviewImage}
                />
              </div>
            );
          })}
        </div>
      )}

      {previewImage && (
        <div
          data-sfx="cancel"
          onClick={() => setPreviewImage(null)}
          className="fixed inset-0 z-[130] bg-black/92 flex items-center justify-center p-4"
        >
          <button
            type="button"
            data-sfx="cancel"
            onClick={() => setPreviewImage(null)}
            aria-label={t('Close image', 'Tutup gambar')}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 text-white flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <ChatImage src={previewImage} dataSfx="cancel" onClick={() => setPreviewImage(null)} />
        </div>
      )}
    </div>
  );
};
