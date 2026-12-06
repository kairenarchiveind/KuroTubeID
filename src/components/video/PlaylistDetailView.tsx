import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  Clock,
  Download,
  Equal,
  Globe,
  Link2,
  ListVideo,
  Lock,
  MoreVertical,
  Pencil,
  Play,
  Plus,
  Share2,
  Trash2,
} from 'lucide-react';
import { Language, PlaylistDoc, VideoItem } from '../../types';
import { safeMediaUrl, useMediaUrl } from '../../hooks/useMediaUrl';
import {
  getPublicVideoDocs,
  toggleVideoInPlaylist,
  toggleWatchLater,
  toVideoItem,
} from '../../services/videoService';
import { useToastStore } from '../../store/useToastStore';
import { soundManager } from '../../services/soundManager';
import { AnimatedBackdrop } from '../common/MotionPrimitives';
import { tx, txf } from '../../i18n';

function formatCompactViews(v: number): string {
  const n = Math.max(0, Number(v) || 0);
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1).replace(/\.0$/, '')}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1).replace(/\.0$/, '')}K`;
  return String(Math.round(n));
}

export const PlaylistStackedThumb: React.FC<{
  thumbnailUrl?: string;
  title: string;
  count: number;
  className?: string;
}> = ({ thumbnailUrl, title, count, className = 'w-36 sm:w-40' }) => {
  const resolved = useMediaUrl(thumbnailUrl);
  const src = safeMediaUrl(resolved, thumbnailUrl);

  return (
    <div className={`relative pt-2 shrink-0 ${className}`}>
      {/* Stacked back layers */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-2.5 right-2.5 h-3 rounded-t-lg bg-[#2a344c]/60 border-t border-white/10"
      />
      <div
        aria-hidden="true"
        className="absolute top-1 left-1 right-1 h-3 rounded-t-lg bg-[#1d263b] border-t border-white/10"
      />
      {/* Main 16:9 thumbnail */}
      <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-[#0e1526] border border-[#22304c]">
        {src ? (
          <img
            src={src}
            alt={title}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover block"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#17233b] to-[#0a101d] flex items-center justify-center">
            <ListVideo className="w-6 h-6 text-[#38bdf8]/60" />
          </div>
        )}
        <div className="absolute bottom-1.5 right-1.5 px-1.5 py-0.5 rounded bg-black/80 text-[10px] font-bold text-white flex items-center gap-1 leading-none tabular-nums">
          <ListVideo className="w-3 h-3" />
          <span>{count}</span>
        </div>
      </div>
    </div>
  );
};

interface PlaylistVideoRowProps {
  video: VideoItem;
  isOwner?: boolean;
  language: Language;
  onPlay: () => void;
  onWatchLater: () => void;
  onShare: () => void;
  onRemoveFromPlaylist?: () => void;
}

const PlaylistVideoItemRow: React.FC<PlaylistVideoRowProps> = ({
  video,
  isOwner,
  language,
  onPlay,
  onWatchLater,
  onShare,
  onRemoveFromPlaylist,
}) => {
  const resolved = useMediaUrl(video.thumbnailUrl);
  const thumbSrc = safeMediaUrl(resolved, video.thumbnailUrl) || './thumbnails/demo_vid_01.jpg';
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="relative flex items-center gap-2.5 py-2 px-1 rounded-xl hover:bg-[#0f172a] transition-colors group">
      {isOwner && (
        <span className="text-slate-500 shrink-0 pl-0.5" aria-hidden="true">
          <Equal className="w-4 h-4" />
        </span>
      )}

      <button
        type="button"
        data-sfx="navigation"
        onClick={onPlay}
        className="relative w-32 sm:w-36 aspect-video rounded-xl overflow-hidden bg-[#0d1424] shrink-0 cursor-pointer"
      >
        <img
          src={thumbSrc}
          alt={video.title}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover"
        />
        <span className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-black/80 text-[10px] font-bold text-white tabular-nums leading-none">
          {video.duration}
        </span>
      </button>

      <button
        type="button"
        data-sfx="navigation"
        onClick={onPlay}
        className="flex-1 min-w-0 text-left cursor-pointer space-y-0.5"
      >
        <h4 className="text-xs sm:text-sm font-bold text-white leading-snug line-clamp-2 group-hover:text-[#38bdf8] transition-colors">
          {video.title}
        </h4>
        <p className="text-[11px] text-slate-400 truncate">{video.channelName}</p>
        <p className="text-[11px] text-slate-400 truncate">
          {formatCompactViews(video.views)} • {video.timestamp}
        </p>
      </button>

      <button
        type="button"
        data-sfx="regular"
        onClick={(e) => {
          e.stopPropagation();
          setMenuOpen((p) => !p);
        }}
        aria-label={tx(language, 'Video options', 'Opsi video')}
        className="w-9 h-9 rounded-full text-slate-400 hover:text-white hover:bg-white/10 flex items-center justify-center shrink-0 cursor-pointer"
      >
        <MoreVertical className="w-4 h-4" />
      </button>

      {menuOpen && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setMenuOpen(false)}
          />
          <div className="absolute right-2 top-11 z-50 w-48 rounded-xl bg-[#11192c] border border-[#24324f] shadow-2xl py-1 text-xs">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onWatchLater();
              }}
              className="w-full px-3 py-2.5 flex items-center gap-2 text-slate-200 hover:bg-white/10 text-left cursor-pointer"
            >
              <Clock className="w-3.5 h-3.5 text-[#38bdf8]" />
              <span>{tx(language, 'Save to Watch Later', 'Simpan ke Tonton Nanti')}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onShare();
              }}
              className="w-full px-3 py-2.5 flex items-center gap-2 text-slate-200 hover:bg-white/10 text-left cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5 text-[#38bdf8]" />
              <span>{tx(language, 'Share link', 'Bagikan tautan')}</span>
            </button>
            {isOwner && onRemoveFromPlaylist && (
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onRemoveFromPlaylist();
                }}
                className="w-full px-3 py-2.5 flex items-center gap-2 text-rose-300 hover:bg-rose-500/10 text-left cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>{tx(language, 'Remove from playlist', 'Hapus dari playlist')}</span>
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
};

interface PlaylistDetailViewProps {
  isOpen: boolean;
  playlist: PlaylistDoc | null;
  creatorName: string;
  creatorAvatar?: string;
  isOwner?: boolean;
  language: Language;
  fallbackVideos?: VideoItem[];
  onClose: () => void;
  onPlayVideo: (videoId: string) => void;
  onEditPlaylist?: (playlist: PlaylistDoc) => void;
  onPlaylistUpdated?: () => void;
}

export const PlaylistDetailView: React.FC<PlaylistDetailViewProps> = ({
  isOpen,
  playlist,
  creatorName,
  creatorAvatar,
  isOwner,
  language,
  fallbackVideos,
  onClose,
  onPlayVideo,
  onEditPlaylist,
  onPlaylistUpdated,
}) => {
  const addToast = useToastStore((s) => s.addToast);
  const [videos, setVideos] = useState<VideoItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [descExpanded, setDescExpanded] = useState(false);
  const [headerMenuOpen, setHeaderMenuOpen] = useState(false);
  const [savedFlag, setSavedFlag] = useState(false);

  const isId = language === 'id';

  useEffect(() => {
    if (!isOpen || !playlist) return;
    setDescExpanded(false);
    setHeaderMenuOpen(false);
    let active = true;
    setLoading(true);

    getPublicVideoDocs({ type: 'all', includeUnlisted: true })
      .then((docs) => {
        if (!active) return;
        const map = new Map(docs.map((d) => [d.id, toVideoItem(d, language)]));
        const resolved = (playlist.videoIds || [])
          .map((id) => map.get(id))
          .filter((v): v is VideoItem => Boolean(v));
        if (resolved.length > 0) {
          setVideos(resolved);
        } else if (fallbackVideos && fallbackVideos.length > 0) {
          setVideos(fallbackVideos);
        } else {
          setVideos([]);
        }
      })
      .catch(() => {
        if (active) setVideos(fallbackVideos || []);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [isOpen, playlist, language, fallbackVideos]);

  const coverRaw = playlist?.thumbnailUrl || videos[0]?.thumbnailUrl || './thumbnails/demo_vid_01.jpg';
  const resolvedCover = useMediaUrl(coverRaw);
  const coverSrc = safeMediaUrl(resolvedCover, coverRaw);
  const resolvedCreatorAvatar = useMediaUrl(creatorAvatar);
  const creatorAvatarSrc = safeMediaUrl(resolvedCreatorAvatar, creatorAvatar);

  const totalViews = useMemo(
    () => videos.reduce((acc, v) => acc + (Number(v.views) || 0), 0),
    [videos]
  );

  const visibilityLabel =
    playlist?.visibility === 'private'
      ? tx(language, "Private", "Privat")
      : playlist?.visibility === 'unlisted'
        ? tx(language, "Unlisted", "Tidak Publik")
        : tx(language, "Public", "Publik");

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && playlist && (
        <AnimatedBackdrop
          key="playlist_detail_overlay"
          data-sfx="cancel"
          className="fixed inset-0 z-[100] bg-[#04070f] flex flex-col font-['KuroFont'] overflow-hidden"
          onClick={onClose}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg mx-auto h-full flex flex-col bg-[#04070f] text-slate-100 overflow-y-auto pb-20"
          >
            {/* Top Bar (<- Back and 3-dot Menu — NO Cast Icon) */}
            <div className="sticky top-0 z-20 flex items-center justify-between px-3 py-2.5 bg-[#04070f]/95 border-b border-white/5">
              <button
                type="button"
                data-sfx="navigation"
                data-testid="playlist_detail_back_btn"
                onClick={onClose}
                aria-label={tx(language, "Back", "Kembali")}
                className="kuro-press w-10 h-10 rounded-full hover:bg-white/10 text-white flex items-center justify-center cursor-pointer"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>

              <div className="relative">
                <button
                  type="button"
                  data-sfx="regular"
                  onClick={() => setHeaderMenuOpen((p) => !p)}
                  aria-label={tx(language, "Playlist menu", "Menu playlist")}
                  className="kuro-press w-10 h-10 rounded-full hover:bg-white/10 text-white flex items-center justify-center cursor-pointer"
                >
                  <MoreVertical className="w-5 h-5" />
                </button>

                {headerMenuOpen && (
                  <>
                    <div
                      className="fixed inset-0 z-30"
                      onClick={() => setHeaderMenuOpen(false)}
                    />
                    <div className="absolute right-0 top-11 z-40 w-48 rounded-xl bg-[#121a2d] border border-[#24324f] shadow-2xl py-1 text-xs">
                      <button
                        type="button"
                        onClick={() => {
                          setHeaderMenuOpen(false);
                          navigator.clipboard?.writeText(`${window.location.origin}/#/playlists`).catch(() => {});
                          addToast(tx(language, "Playlist link copied!", "Tautan playlist disalin!"), 'success');
                        }}
                        className="w-full px-3.5 py-2.5 flex items-center gap-2 text-slate-200 hover:bg-white/10 text-left cursor-pointer"
                      >
                        <Share2 className="w-3.5 h-3.5 text-[#38bdf8]" />
                        <span>{tx(language, "Share playlist", "Bagikan playlist")}</span>
                      </button>
                      {isOwner && onEditPlaylist && (
                        <button
                          type="button"
                          onClick={() => {
                            setHeaderMenuOpen(false);
                            onEditPlaylist(playlist);
                          }}
                          className="w-full px-3.5 py-2.5 flex items-center gap-2 text-slate-200 hover:bg-white/10 text-left cursor-pointer"
                        >
                          <Pencil className="w-3.5 h-3.5 text-[#38bdf8]" />
                          <span>{tx(language, "Edit playlist", "Edit detail playlist")}</span>
                        </button>
                      )}
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Hero Gradient Header Card (Image 6 After Detail) */}
            <div className="relative px-4 pt-3 pb-5 bg-gradient-to-b from-[#172844]/90 via-[#0d172b]/80 to-[#04070f]">
              <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-[#0c1220] border border-white/10 shadow-2xl">
                {coverSrc ? (
                  <img
                    src={coverSrc}
                    alt={playlist.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-[#0e1526]">
                    <ListVideo className="w-10 h-10 text-[#38bdf8]/60" />
                  </div>
                )}
                {isOwner && onEditPlaylist && (
                  <button
                    type="button"
                    onClick={() => onEditPlaylist(playlist)}
                    aria-label={tx(language, "Edit playlist", "Edit playlist")}
                    className="absolute bottom-3 right-3 w-10 h-10 rounded-full bg-white text-[#050811] shadow-lg flex items-center justify-center cursor-pointer kuro-press"
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div className="mt-4 space-y-2">
                <h1 className="text-lg sm:text-xl font-black text-white leading-snug">
                  {playlist.title}
                </h1>

                <div className="flex items-center gap-2">
                  {creatorAvatarSrc ? (
                    <img
                      src={creatorAvatarSrc}
                      alt={creatorName}
                      className="w-6 h-6 rounded-full object-cover border border-white/20"
                    />
                  ) : (
                    <div className="w-6 h-6 rounded-full bg-[#2596be]/25 text-[#38bdf8] text-[10px] font-black flex items-center justify-center">
                      {creatorName.slice(0, 1).toUpperCase()}
                    </div>
                  )}
                  <span className="text-xs font-semibold text-slate-200">
                    {txf(language, "by", "oleh {creatorName}", { creatorName })}
                  </span>
                </div>

                <div className="flex items-center flex-wrap gap-1.5 text-[11px] text-slate-300 font-medium">
                  <span className="inline-flex items-center gap-1">
                    {playlist.visibility === 'private' ? (
                      <Lock className="w-3 h-3 text-slate-400" />
                    ) : playlist.visibility === 'unlisted' ? (
                      <Link2 className="w-3 h-3 text-slate-400" />
                    ) : (
                      <Globe className="w-3 h-3 text-slate-400" />
                    )}
                    <span>Playlist</span>
                  </span>
                  <span>•</span>
                  <span>{visibilityLabel}</span>
                  <span>•</span>
                  <span>{videos.length} {tx(language, videos.length === 1 ? 'video' : 'videos', 'video')}</span>
                  {totalViews > 0 && (
                    <>
                      <span>•</span>
                      <span>
                        {formatCompactViews(totalViews)} {tx(language, 'views', 'tayangan')}
                      </span>
                    </>
                  )}
                </div>

                {playlist.description && (
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {descExpanded || playlist.description.length <= 75
                      ? playlist.description
                      : `${playlist.description.slice(0, 75)}...`}{' '}
                    {playlist.description.length > 75 && (
                      <button
                        type="button"
                        onClick={() => setDescExpanded((p) => !p)}
                        className="font-bold text-white cursor-pointer"
                      >
                        {descExpanded
                          ? tx(language, "less", "lebih sedikit")
                          : tx(language, "...more", "...selengkapnya")}
                      </button>
                    )}
                  </p>
                )}

                {/* Action Row: Play all + Circular Action Buttons */}
                <div className="flex items-center gap-2.5 pt-2">
                  <button
                    type="button"
                    data-sfx="navigation"
                    disabled={videos.length === 0}
                    onClick={() => {
                      if (videos[0]) onPlayVideo(videos[0].id);
                    }}
                    className="kuro-press flex-1 min-h-[44px] px-4 rounded-full bg-white hover:bg-slate-200 disabled:opacity-40 text-[#050811] text-xs font-black flex items-center justify-center gap-2 cursor-pointer transition-colors"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    <span>{tx(language, "Play all", "Putar semua")}</span>
                  </button>

                  <button
                    type="button"
                    data-sfx="confirm"
                    onClick={() => {
                      setSavedFlag((p) => !p);
                      soundManager.playToggleOn();
                      addToast(
                        savedFlag
                          ? tx(language, "Removed from saved", "Dihapus dari daftar tersimpan")
                          : tx(language, "Playlist saved to your library", "Playlist disimpan ke koleksi Anda"),
                        'success'
                      );
                    }}
                    aria-label={tx(language, "Save playlist", "Simpan playlist")}
                    className={`kuro-press w-11 h-11 rounded-full flex items-center justify-center cursor-pointer border transition-colors ${
                      savedFlag
                        ? 'bg-[#2596be]/25 border-[#38bdf8] text-[#38bdf8]'
                        : 'bg-[#172136] border-[#263554] text-white hover:bg-[#1f2c48]'
                    }`}
                  >
                    <Plus className="w-4 h-4" />
                  </button>

                  {isOwner && onEditPlaylist && (
                    <button
                      type="button"
                      data-sfx="regular"
                      onClick={() => onEditPlaylist(playlist)}
                      aria-label={tx(language, "Edit playlist", "Edit playlist")}
                      className="kuro-press w-11 h-11 rounded-full bg-[#172136] border border-[#263554] hover:bg-[#1f2c48] text-white flex items-center justify-center cursor-pointer"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                  )}

                  <button
                    type="button"
                    data-sfx="confirm"
                    onClick={() => {
                      navigator.clipboard?.writeText(`${window.location.origin}/#/playlists`).catch(() => {});
                      addToast(tx(language, "Playlist link copied!", "Tautan playlist disalin!"), 'success');
                    }}
                    aria-label={tx(language, "Share", "Bagikan")}
                    className="kuro-press w-11 h-11 rounded-full bg-[#172136] border border-[#263554] hover:bg-[#1f2c48] text-white flex items-center justify-center cursor-pointer"
                  >
                    <Share2 className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    data-sfx="confirm"
                    onClick={() => {
                      addToast(
                        tx(language, "Use video options to download offline.", "Gunakan menu opsi di setiap video untuk menyimpan offline."),
                        'info'
                      );
                    }}
                    aria-label={tx(language, "Download", "Unduh")}
                    className="kuro-press w-11 h-11 rounded-full bg-[#172136] border border-[#263554] hover:bg-[#1f2c48] text-white flex items-center justify-center cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Video List (NO Manual sort dropdown — crossed out in Image 6) */}
            <div className="px-3 pt-1 space-y-1">
              {loading ? (
                <div className="space-y-2.5 py-2">
                  {Array.from({ length: 4 }).map((_, idx) => (
                    <div key={idx} className="h-20 rounded-xl bg-[#0e1526] animate-pulse" />
                  ))}
                </div>
              ) : videos.length === 0 ? (
                <div className="py-10 text-center text-xs text-slate-400">
                  {tx(language, "This playlist has no videos yet.", "Playlist ini belum berisi video.")}
                </div>
              ) : (
                videos.map((v) => (
                  <PlaylistVideoItemRow
                    key={v.id}
                    video={v}
                    isOwner={isOwner}
                    language={language}
                    onPlay={() => onPlayVideo(v.id)}
                    onWatchLater={async () => {
                      try {
                        const added = await toggleWatchLater(v.id);
                        addToast(
                          added
                            ? tx(language, "Saved to Watch Later", "Disimpan ke Tonton Nanti")
                            : tx(language, "Removed from Watch Later", "Dihapus dari Tonton Nanti"),
                          'success'
                        );
                      } catch (err: any) {
                        addToast(
                          err?.message || (tx(language, "Sign in to save", "Masuk akun untuk menyimpan")),
                          'warning'
                        );
                      }
                    }}
                    onShare={() => {
                      navigator.clipboard?.writeText(`${window.location.origin}/#/watch/${v.id}`).catch(() => {});
                      addToast(tx(language, "Video link copied!", "Tautan video disalin!"), 'success');
                    }}
                    onRemoveFromPlaylist={
                      isOwner
                        ? async () => {
                            try {
                              await toggleVideoInPlaylist(playlist.id, v.id);
                              setVideos((prev) => prev.filter((item) => item.id !== v.id));
                              onPlaylistUpdated?.();
                              addToast(
                                tx(language, "Video removed from playlist.", "Video dihapus dari playlist."),
                                'info'
                              );
                            } catch (err: any) {
                              addToast(
                                err?.message || (tx(language, "Failed to remove video.", "Gagal menghapus video.")),
                                'error'
                              );
                            }
                          }
                        : undefined
                    }
                  />
                ))
              )}
            </div>
          </div>
        </AnimatedBackdrop>
      )}
    </AnimatePresence>,
    document.body
  );
};
