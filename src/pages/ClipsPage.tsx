import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Clock,
  ExternalLink,
  Heart,
  Play,
  Scissors,
  Share2,
  ShieldAlert,
  Trash2,
} from 'lucide-react';
import { SpoilerGuardSettings } from '../types';
import {
  evaluateSpoilerProtection,
  getSpoilerProgressMap,
  getSpoilerSettings,
  subscribeSpoilerSettings,
} from '../services/spoilerGuardService';
import { ClipDoc } from '../types';
import {
  deleteVideoClip,
  getClipById,
  getClipsFeed,
  toggleClipLike,
} from '../services/powerToolsService';
import { authService } from '../services';
import { useToastStore } from '../store/useToastStore';
import { formatTimestampSec } from '../utils/markdownAndTimestamps';
import { safeMediaUrl, useMediaUrl } from '../hooks/useMediaUrl';
import { useInitialListStaggerAllowed } from '../config/transitions';
import { AnimatedListItem } from '../components/common/MotionPrimitives';
import { soundManager } from '../services/soundManager';
import { useT } from '../i18n';

const ClipThumbnail: React.FC<{ src?: string; alt: string }> = ({ src, alt }) => {
  const resolved = useMediaUrl(src);
  const url = safeMediaUrl(resolved, src);
  if (!url) {
    return (
      <div className="w-full h-full bg-[#111827] flex items-center justify-center text-slate-600">
        <Scissors className="w-7 h-7" />
      </div>
    );
  }
  return <img src={url} alt={alt} className="w-full h-full object-cover" />;
};

export const ClipsPage: React.FC = () => {
  const { clipId } = useParams<{ clipId?: string }>();
  const navigate = useNavigate();
  const addToast = useToastStore((s) => s.addToast);
  const { t, tf } = useT();
  const currentUser = authService.getCurrentUser();

  const [clips, setClips] = useState<ClipDoc[]>([]);
  const [featuredClip, setFeaturedClip] = useState<ClipDoc | null>(null);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [spoilerSettings, setSpoilerSettings] = useState<SpoilerGuardSettings>(() =>
    getSpoilerSettings()
  );
  const [progressMap, setProgressMap] = useState<Record<string, number>>({});
  const [revealedClipIds, setRevealedClipIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setSpoilerSettings(getSpoilerSettings());
    return subscribeSpoilerSettings(() => setSpoilerSettings(getSpoilerSettings()));
  }, []);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [feed, pMap] = await Promise.all([
        getClipsFeed(80),
        getSpoilerProgressMap().catch(() => ({})),
      ]);
      setClips(feed);
      setProgressMap(pMap);
      if (clipId) {
        const found = feed.find((c) => c.id === clipId) || (await getClipById(clipId));
        setFeaturedClip(found);
      } else {
        setFeaturedClip(feed[0] || null);
      }
    } finally {
      setLoading(false);
    }
  }, [clipId]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const filteredClips = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return clips;
    return clips.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.videoTitle.toLowerCase().includes(q) ||
        c.channelName.toLowerCase().includes(q) ||
        c.creatorName.toLowerCase().includes(q)
    );
  }, [clips, searchTerm]);

  const allowClipsStagger = useInitialListStaggerAllowed(!loading && filteredClips.length > 0);

  const handleLike = async (clip: ClipDoc) => {
    const wasLiked = Boolean(currentUser && clip.likedByUids?.includes(currentUser.id));
    try {
      const updated = await toggleClipLike(clip.id);
      if (!updated) return;
      if (wasLiked) {
        soundManager.playToggleOff();
      } else {
        soundManager.playToggleOn();
      }
      setClips((prev) => prev.map((c) => (c.id === updated.id ? updated : c)));
      if (featuredClip?.id === updated.id) setFeaturedClip(updated);
    } catch (err: any) {
      addToast(err?.message || t('Sign in to like clips.', 'Masuk untuk menyukai klip.'), 'warning');
    }
  };

  const handleShare = async (clip: ClipDoc) => {
    const shareUrl = `${window.location.origin}/#/clips/${clip.id}`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${clip.title} — ${t('KuroTube Clip', 'Klip KuroTube')}`,
          text: t(
            `Watch clip ${formatTimestampSec(clip.startSec)} - ${formatTimestampSec(clip.endSec)} from "${clip.videoTitle}"`,
            `Tonton klip ${formatTimestampSec(clip.startSec)} - ${formatTimestampSec(clip.endSec)} dari "${clip.videoTitle}"`
          ),
          url: shareUrl,
        });
        return;
      } catch {}
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      addToast(t('Clip link copied to clipboard!', 'Tautan klip disalin ke papan klip!'), 'success');
    } catch {
      addToast(shareUrl, 'info');
    }
  };

  const handleDelete = async (clip: ClipDoc) => {
    try {
      await deleteVideoClip(clip.id);
      soundManager.playCancel();
      setClips((prev) => prev.filter((c) => c.id !== clip.id));
      if (featuredClip?.id === clip.id) {
        setFeaturedClip(null);
        if (clipId) navigate('/clips', { replace: true });
      }
      addToast(t('Clip deleted.', 'Klip dihapus.'), 'info');
    } catch (err: any) {
      addToast(err?.message || t('Failed to delete clip.', 'Gagal menghapus klip.'), 'error');
    }
  };

  const handleOpenInPlayer = (clip: ClipDoc) => {
    navigate(`/watch/${clip.videoId}?clip=${clip.id}`);
  };

  return (
    <div
      data-testid="clips_page"
      className="w-full min-w-0 max-w-lg mx-auto px-3 py-4 pb-24 font-['KuroFont'] space-y-4 overflow-x-hidden"
    >
      {/* Header */}
      <div className="flex items-center gap-3 pb-3 border-b border-[#242e44]">
        <div className="min-w-0 flex-1">
          <h1 className="text-lg font-extrabold text-white flex items-center gap-2">
            <Scissors className="w-5 h-5 text-[#38bdf8] shrink-0" />
            <span>{t('Community Clips', 'Klip Komunitas')}</span>
          </h1>
          <p className="text-xs text-slate-400">
            {t(
              'Best 5–60 second highlight moments straight from the native player',
              'Segmen momen terbaik 5–60 detik langsung dari pemutar video asli'
            )}
          </p>
        </div>
      </div>

      {/* Featured Clip Spotlight */}
      {featuredClip && (() => {
        const featSpoiler = evaluateSpoilerProtection({
          settings: spoilerSettings,
          contentIsSpoiler: Boolean(featuredClip.isSpoiler),
          contentTimestampSec: featuredClip.endSec,
          maxReachedSec: progressMap[featuredClip.videoId] || 0,
          isManuallyRevealed: Boolean(revealedClipIds[featuredClip.id]),
        });
        return (
        <div
          data-testid="featured_clip_card"
          className="rounded-2xl bg-[#0c1220] border border-[#2596be]/40 overflow-hidden shadow-lg"
        >
          <div
            data-sfx="navigation"
            onClick={() => {
              if (featSpoiler.shouldConceal) {
                setRevealedClipIds((prev) => ({ ...prev, [featuredClip.id]: true }));
                return;
              }
              handleOpenInPlayer(featuredClip);
            }}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                if (featSpoiler.shouldConceal) {
                  setRevealedClipIds((prev) => ({ ...prev, [featuredClip.id]: true }));
                } else {
                  handleOpenInPlayer(featuredClip);
                }
              }
            }}
            className="relative aspect-video bg-black cursor-pointer group overflow-hidden"
          >
            <div className={`w-full h-full ${featSpoiler.shouldConceal ? 'blur-xl scale-105' : ''}`}>
              <ClipThumbnail src={featuredClip.videoThumbnailUrl} alt={featuredClip.title} />
            </div>
            {featSpoiler.shouldConceal ? (
              <div className="absolute inset-0 bg-[#070b14]/80 flex flex-col items-center justify-center gap-2 p-4 text-center">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/50 text-amber-300 text-xs font-extrabold">
                  <ShieldAlert className="w-3.5 h-3.5" />
                  <span>{featSpoiler.badgeLabel || t('Contains Spoilers', 'Mengandung Spoiler')}</span>
                </span>
                <span className="text-xs font-bold text-[#38bdf8]">
                  {t('Tap to Reveal Clip', 'Ketuk untuk Tampilkan Klip')}
                </span>
              </div>
            ) : (
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent flex flex-col justify-between p-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <span className="px-2.5 py-1 rounded-full bg-[#38bdf8] text-[#050811] text-[10px] font-black uppercase">
                    {t('Featured Clip', 'Klip Pilihan')} • {featuredClip.durationSec}{t('s', 'd')}
                  </span>
                  {featuredClip.isSpoiler && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-[10px] font-bold">
                      <ShieldAlert className="w-3 h-3" />
                      <span>Spoiler</span>
                    </span>
                  )}
                </div>
                <span className="px-2 py-1 rounded-lg bg-black/75 text-white font-mono text-[11px]">
                  {formatTimestampSec(featuredClip.startSec)} – {formatTimestampSec(featuredClip.endSec)}
                </span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <h2 className="text-sm sm:text-base font-extrabold text-white line-clamp-2">
                    {featuredClip.title}
                  </h2>
                  <p className="text-[11px] text-slate-300 truncate mt-0.5">
                    {t('Clipped by', 'Dipotong oleh')} {featuredClip.creatorName} • {t('Source', 'Sumber')}: {featuredClip.channelName}
                  </p>
                </div>
                <span className="w-12 h-12 rounded-full bg-white text-[#050811] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform shadow-md">
                  <Play className="w-5 h-5 fill-current ml-0.5" />
                </span>
              </div>
            </div>
            )}
          </div>

          <div className="p-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#1c263b]">
            <button
              type="button"
              data-sfx="navigation"
              onClick={() => handleOpenInPlayer(featuredClip)}
              className="kuro-press flex-1 min-h-[48px] px-4 rounded-xl bg-gradient-to-r from-[#2596be] to-[#38bdf8] text-white text-xs font-extrabold flex items-center justify-center gap-2 cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>{t('Play Clip Segment', 'Putar Segmen Klip')}</span>
            </button>

            <button
              type="button"
              data-sfx="navigation"
              onClick={() => navigate(`/watch/${featuredClip.videoId}`)}
              className="kuro-press min-h-[48px] px-3 rounded-xl bg-[#141824] border border-[#242e44] text-slate-200 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              title={t('Open Source Video', 'Buka Video Sumber')}
            >
              <ExternalLink className="w-4 h-4 text-[#38bdf8]" />
              <span>{t('Original Video', 'Video Asli')}</span>
            </button>

            <button
              type="button"
              data-sfx="none"
              onClick={() => handleLike(featuredClip)}
              aria-label={t('Like clip', 'Sukai klip')}
              className={`kuro-press min-h-[48px] px-3 rounded-xl border text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors ${
                currentUser && featuredClip.likedByUids?.includes(currentUser.id)
                  ? 'bg-pink-500/20 border-pink-400/50 text-pink-300'
                  : 'bg-[#141824] border-[#242e44] text-slate-200'
              }`}
            >
              <Heart className="w-4 h-4" />
              <span>{featuredClip.likesCount || 0}</span>
            </button>

            <button
              type="button"
              data-sfx="confirm"
              onClick={() => handleShare(featuredClip)}
              aria-label={t('Share clip', 'Bagikan klip')}
              className="kuro-press min-w-[48px] min-h-[48px] rounded-xl bg-[#141824] border border-[#242e44] text-slate-200 flex items-center justify-center cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>
        );
      })()}

      {/* Search Clips */}
      <input
        type="search"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder={t('Search clip title, source video, or creator...', 'Cari judul klip, video sumber, atau pembuat...')}
        aria-label={t('Search clips', 'Cari klip')}
        className="w-full min-h-[48px] rounded-xl bg-[#0c1220] border border-[#242e44] px-3.5 text-xs sm:text-sm text-white placeholder:text-slate-400 outline-none focus:border-[#38bdf8]"
      />

      {/* Clips Feed */}
      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, idx) => (
            <div key={idx} className="h-28 rounded-2xl bg-[#0c1220] border border-[#242e44] animate-pulse" />
          ))}
        </div>
      ) : filteredClips.length === 0 ? (
        <div className="p-8 rounded-2xl bg-[#0c1220] border border-dashed border-[#242e44] text-center space-y-2">
          <Scissors className="w-8 h-8 text-slate-500 mx-auto" />
          <p className="text-sm font-bold text-white">{t('No clips published yet', 'Belum ada klip yang dipublikasikan')}</p>
          <p className="text-xs text-slate-400">
            {t(
              'Open any video and press the Clip button in the player to trim a 5–60 second segment.',
              'Buka video apa saja lalu tekan tombol Klip di pemutar untuk memotong segmen 5–60 detik.'
            )}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredClips.map((clip, index) => {
            const isLiked = Boolean(currentUser && clip.likedByUids?.includes(currentUser.id));
            const canDelete = Boolean(
              currentUser && (currentUser.id === clip.creatorUid || currentUser.role === 'admin')
            );
            const clipSpoiler = evaluateSpoilerProtection({
              settings: spoilerSettings,
              contentIsSpoiler: Boolean(clip.isSpoiler),
              contentTimestampSec: clip.endSec,
              maxReachedSec: progressMap[clip.videoId] || 0,
              isManuallyRevealed: Boolean(revealedClipIds[clip.id]),
            });
            return (
              <AnimatedListItem key={clip.id} index={index} allowStagger={allowClipsStagger}>
              <div
                data-testid={`clip_card_${clip.id}`}
                className={`p-3 rounded-2xl border transition-colors ${
                  featuredClip?.id === clip.id
                    ? 'bg-[#101c30] border-[#38bdf8]/60'
                    : 'bg-[#0c1220] border-[#242e44]'
                }`}
              >
                {clipSpoiler.shouldConceal ? (
                  <button
                    type="button"
                    data-sfx="regular"
                    onClick={() => setRevealedClipIds((prev) => ({ ...prev, [clip.id]: true }))}
                    className="w-full p-3 rounded-xl bg-[#090e1a] border border-amber-500/35 flex items-center justify-between gap-2 text-left cursor-pointer"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0" />
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-amber-200 truncate">
                          {clipSpoiler.badgeLabel || t('Clip Contains Spoilers', 'Klip Mengandung Spoiler')}
                        </div>
                        <div className="text-[10px] text-slate-400 truncate">
                          {t('Source', 'Sumber')}: {clip.videoTitle} • {clip.durationSec}{t('s', 'd')}
                        </div>
                      </div>
                    </div>
                    <span className="text-[11px] font-bold text-[#38bdf8] shrink-0">
                      {t('Reveal Clip', 'Tampilkan Klip')}
                    </span>
                  </button>
                ) : (
                <div className="flex gap-3">
                  <button
                    type="button"
                    data-sfx="navigation"
                    onClick={() => handleOpenInPlayer(clip)}
                    className="relative w-32 aspect-video rounded-xl overflow-hidden bg-black shrink-0 cursor-pointer"
                  >
                    <ClipThumbnail src={clip.videoThumbnailUrl} alt={clip.title} />
                    <span className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-black/80 text-[10px] font-mono text-white">
                      {clip.durationSec}{t('s', 'd')}
                    </span>
                  </button>

                  <div className="min-w-0 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start gap-1.5 flex-wrap">
                        <button
                          type="button"
                          data-sfx="navigation"
                          onClick={() => navigate(`/clips/${clip.id}`)}
                          className="text-left text-xs sm:text-sm font-bold text-white line-clamp-2 hover:text-[#38bdf8] cursor-pointer"
                        >
                          {clip.title}
                        </button>
                        {clip.isSpoiler && (
                          <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-amber-500/15 border border-amber-400/40 text-amber-300 text-[9px] font-bold">
                            <ShieldAlert className="w-2.5 h-2.5" />
                            <span>Spoiler</span>
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-400 truncate mt-0.5">
                        Video: {clip.videoTitle}
                      </p>
                      <div className="flex items-center gap-2 text-[10px] text-slate-400 mt-1">
                        <span className="inline-flex items-center gap-1 font-mono text-[#38bdf8]">
                          <Clock className="w-3 h-3" />
                          {formatTimestampSec(clip.startSec)}–{formatTimestampSec(clip.endSec)}
                        </span>
                        <span>• {t('by', 'oleh')} {clip.creatorName}</span>
                      </div>
                    </div>
                  </div>
                </div>
                )}

                <div className="mt-2.5 pt-2.5 border-t border-[#1b2438] flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      data-sfx="navigation"
                      onClick={() => handleOpenInPlayer(clip)}
                      className="kuro-press min-h-[40px] px-3 rounded-lg bg-[#2596be]/20 border border-[#38bdf8]/40 text-[#38bdf8] text-[11px] font-bold flex items-center gap-1.5 cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>{t('Play', 'Putar')}</span>
                    </button>
                    <button
                      type="button"
                      data-sfx="navigation"
                      onClick={() => navigate(`/watch/${clip.videoId}`)}
                      className="kuro-press min-h-[40px] px-2.5 rounded-lg bg-[#141824] border border-[#242e44] text-slate-300 text-[11px] font-semibold cursor-pointer"
                    >
                      {t('Source', 'Sumber')}
                    </button>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      data-sfx="none"
                      onClick={() => handleLike(clip)}
                      aria-label={tf("likeClip", "Sukai klip {title}", { title: clip.title })}
                      className={`kuro-press min-h-[40px] px-2.5 rounded-lg border text-[11px] font-bold flex items-center gap-1 cursor-pointer transition-colors ${
                        isLiked
                          ? 'bg-pink-500/20 border-pink-400/50 text-pink-300'
                          : 'bg-[#141824] border-[#242e44] text-slate-300'
                      }`}
                    >
                      <Heart className="w-3.5 h-3.5" />
                      <span>{clip.likesCount || 0}</span>
                    </button>
                    <button
                      type="button"
                      data-sfx="confirm"
                      onClick={() => handleShare(clip)}
                      aria-label={tf("shareClip", "Bagikan klip {title}", { title: clip.title })}
                      className="kuro-press min-w-[40px] min-h-[40px] rounded-lg bg-[#141824] border border-[#242e44] text-slate-300 flex items-center justify-center cursor-pointer"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                    </button>
                    {canDelete && (
                      <button
                        type="button"
                        data-sfx="none"
                        onClick={() => handleDelete(clip)}
                        aria-label={tf("deleteClip", "Hapus klip {title}", { title: clip.title })}
                        className="kuro-press min-w-[40px] min-h-[40px] rounded-lg bg-rose-500/15 border border-rose-500/35 text-rose-300 flex items-center justify-center cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
              </AnimatedListItem>
            );
          })}
        </div>
      )}
    </div>
  );
};
