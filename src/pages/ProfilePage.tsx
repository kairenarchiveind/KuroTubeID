import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Clock, Play, Trash2, Scissors, NotebookPen, Activity, Sparkles, BookOpen, Lock, CalendarHeart } from 'lucide-react';
import { authService, AuthUser } from '../services';
import {
  getPublicVideoDocs,
  getUserHistoryDetails,
  getUserLikedVideos,
  getUserPlaylists,
  getUserWatchLaterVideos,
  HISTORY_UPDATED_EVENT,
  HistoryEntryVideo,
  PLAYLISTS_UPDATED_EVENT,
  removeHistoryItem,
  toggleWatchLater,
  toVideoItem,
} from '../services/videoService';
import { PlaylistDoc, VideoItem } from '../types';
import { PLAYBACK_UPDATED_EVENT } from '../hooks/usePlaybackPosition';
import { safeMediaUrl, useMediaUrl } from '../hooks/useMediaUrl';
import { soundManager } from '../services/soundManager';
import { useToastStore } from '../store/useToastStore';
import { useInitialListStaggerAllowed } from '../config/transitions';
import {
  AnimatedBackdrop,
  AnimatedBottomSheet,
  AnimatedListItem,
} from '../components/common/MotionPrimitives';
import { KuroProfileCard } from '../components/profile/KuroProfileCard';
import { PlaybackProgressBar } from '../components/video/PlaybackProgressBar';
import { PlaylistStackedThumb } from '../components/video/PlaylistDetailView';
import { CoinIcon } from '../components/icons/KuroIcons';
import { useGamificationStore } from '../store/useGamificationStore';
import { useT } from '../i18n';

interface DynamicCollectionItem {
  id: string;
  title: string;
  subtitle: string;
  thumbnailUrl?: string;
  count: number;
  iconType: 'like' | 'clock' | 'playlist' | 'download' | 'vault';
  targetPath: string;
}

const DEFAULT_OFFLINE_COUNT = 6;
const DEFAULT_OFFLINE_THUMB = './thumbnails/demo_vid_01.jpg';

const CollectionThumb: React.FC<{
  item: DynamicCollectionItem;
}> = React.memo(({ item }) => {
  const resolved = useMediaUrl(item.thumbnailUrl);
  const thumbSrc = safeMediaUrl(resolved, item.thumbnailUrl);

  if (item.iconType === 'playlist' || item.iconType === 'like' || item.iconType === 'clock') {
    return (
      <PlaylistStackedThumb
        thumbnailUrl={thumbSrc || item.thumbnailUrl}
        title={item.title}
        count={item.count}
        className="w-32 sm:w-36"
      />
    );
  }

  return (
    <div className="relative w-32 sm:w-36 aspect-video shrink-0 pt-2">
      <div className="absolute top-0 left-2.5 right-2.5 h-3 bg-[#1b2233] rounded-t-lg opacity-60" />
      <div className="absolute top-1 left-1 right-1 h-3 bg-[#20293d] rounded-t-lg opacity-80" />
      <div className="relative w-full h-full rounded-xl overflow-hidden bg-slate-900 border border-[#242e44]">
        <img
          src={thumbSrc || DEFAULT_OFFLINE_THUMB}
          alt={item.title}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute bottom-1 right-1 p-1 rounded-full bg-black/80 text-white flex items-center justify-center shadow-md">
          {item.iconType === 'download' && (
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-cyan-400">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
          )}
          {item.iconType === 'vault' && (
            <Lock className="w-3 h-3 text-[#38bdf8]" />
          )}
        </div>
      </div>
    </div>
  );
});

interface ProfileHistoryCardProps {
  entry: HistoryEntryVideo;
  onOpen: (videoId: string) => void;
  onOpenOptions: (entry: HistoryEntryVideo) => void;
}

const ProfileHistoryCard: React.FC<ProfileHistoryCardProps> = React.memo(({
  entry,
  onOpen,
  onOpenOptions,
}) => {
  const { t } = useT();
  const { video, resumeLabel, completed, watchedLabel } = entry;
  const resolvedThumb = useMediaUrl(video.thumbnailUrl);
  const thumbSrc = safeMediaUrl(resolvedThumb, video.thumbnailUrl) || './thumbnails/demo_vid_01.jpg';

  return (
    <div
      data-sfx="navigation"
      onClick={() => onOpen(video.id)}
      className="w-40 sm:w-44 shrink-0 flex flex-col gap-1.5 cursor-pointer group kuro-press"
    >
      <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-slate-900 border border-[#1b2233] group-hover:border-[#2596be]/50 transition-colors">
        <img
          src={thumbSrc}
          alt={video.title}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {completed ? (
          <div className="absolute top-1 left-1 px-1.5 py-0.5 rounded bg-emerald-600/90 text-[9px] font-extrabold text-white shadow">
            {t('Completed', 'Selesai')}
          </div>
        ) : resumeLabel ? (
          <div className="absolute top-1 left-1 px-1.5 py-0.5 rounded bg-[#0c1220]/85 border border-[#38bdf8]/40 text-[9px] font-extrabold text-[#38bdf8] shadow">
            {t('Resume', 'Lanjut')} {resumeLabel}
          </div>
        ) : null}
        <div className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-black/80 text-[10px] font-bold text-white tabular-nums">
          {video.duration}
        </div>
        <PlaybackProgressBar videoId={video.id} />
      </div>

      <div className="flex items-start justify-between gap-1 pt-0.5">
        <div className="min-w-0 flex-1">
          <h3 className="text-xs font-semibold text-white leading-tight line-clamp-2 group-hover:text-cyan-400 transition-colors">
            {video.title}
          </h3>
          <p className="text-[10px] text-slate-400 mt-0.5 truncate">
            {video.channelName} • {watchedLabel}
          </p>
        </div>

        <button
          type="button"
          data-sfx="regular"
          onClick={(e) => {
            e.stopPropagation();
            onOpenOptions(entry);
          }}
          aria-label={t('History options', 'Opsi histori')}
          className="p-1 rounded-full text-slate-400 hover:text-white shrink-0"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
            <circle cx="12" cy="12" r="1.5" fill="currentColor" />
            <circle cx="12" cy="5" r="1.5" fill="currentColor" />
            <circle cx="12" cy="19" r="1.5" fill="currentColor" />
          </svg>
        </button>
      </div>
    </div>
  );
});

const ProfilePageInner: React.FC = () => {
  const navigate = useNavigate();
  const addToast = useToastStore((s) => s.addToast);
  const { language, t } = useT();
  const mountedRef = useRef(true);

  const [currentUser, setCurrentUser] = useState<AuthUser | null>(authService.getCurrentUser());
  const virtualCoins = useGamificationStore((s) => s.profile?.virtualCoins ?? 0);
  const [historyEntries, setHistoryEntries] = useState<HistoryEntryVideo[]>([]);
  const [likedCount, setLikedCount] = useState<number>(0);
  const [likedVideos, setLikedVideos] = useState<VideoItem[]>([]);
  const [watchLaterVideos, setWatchLaterVideos] = useState<VideoItem[]>([]);
  const [customPlaylists, setCustomPlaylists] = useState<PlaylistDoc[]>([]);
  const [videoThumbMap, setVideoThumbMap] = useState<Record<string, string>>({});
  const [downloadMeta, setDownloadMeta] = useState<{ count: number; thumb?: string }>({
    count: DEFAULT_OFFLINE_COUNT,
    thumb: DEFAULT_OFFLINE_THUMB,
  });
  const [selectedHistoryOption, setSelectedHistoryOption] = useState<HistoryEntryVideo | null>(null);
  const allowCollectionStagger = useInitialListStaggerAllowed(true);

  const refreshProfileActivity = useCallback(async () => {
    try {
      const uid = authService.getCurrentUser()?.id;
      const [hist, liked, watchLater, userPls, pubDocs] = await Promise.all([
        getUserHistoryDetails(language),
        getUserLikedVideos(language).catch(() => []),
        getUserWatchLaterVideos(language).catch(() => []),
        getUserPlaylists(uid).catch(() => []),
        getPublicVideoDocs({ type: 'all', includeUnlisted: true }).catch(() => []),
      ]);

      let dlCount = DEFAULT_OFFLINE_COUNT;
      let dlThumb = DEFAULT_OFFLINE_THUMB;
      try {
        const rawDl = localStorage.getItem('kurotube_offline_downloads');
        if (rawDl) {
          const parsedDl = JSON.parse(rawDl);
          if (Array.isArray(parsedDl)) {
            dlCount = parsedDl.length;
            dlThumb = parsedDl[0]?.thumbnailUrl || DEFAULT_OFFLINE_THUMB;
          }
        }
      } catch {}

      const thumbs: Record<string, string> = {};
      for (const doc of pubDocs) {
        const item = toVideoItem(doc, language);
        if (item.thumbnailUrl) thumbs[doc.id] = item.thumbnailUrl;
      }

      if (mountedRef.current) {
        setHistoryEntries(hist);
        setLikedVideos(liked);
        setLikedCount(liked.length);
        setWatchLaterVideos(watchLater);
        setVideoThumbMap(thumbs);
        setDownloadMeta({ count: dlCount, thumb: dlThumb });
        setCustomPlaylists(
          userPls.filter((pl) => !pl.isSystemWatchLater && pl.id !== `wl_${uid || ''}`)
        );
      }
    } catch {
      // keep existing UI state on transient error
    }
  }, [language]);

  useEffect(() => {
    mountedRef.current = true;
    refreshProfileActivity();

    const unsub = authService.onAuthStateChanged((u) => {
      if (mountedRef.current) {
        setCurrentUser(u);
        refreshProfileActivity();
      }
    });

    const handleActivityUpdate = () => {
      refreshProfileActivity();
    };

    window.addEventListener(HISTORY_UPDATED_EVENT, handleActivityUpdate);
    window.addEventListener(PLAYLISTS_UPDATED_EVENT, handleActivityUpdate);
    window.addEventListener(PLAYBACK_UPDATED_EVENT, handleActivityUpdate);
    window.addEventListener('kurotube:downloads-updated', handleActivityUpdate);
    window.addEventListener('storage', handleActivityUpdate);

    return () => {
      mountedRef.current = false;
      unsub();
      window.removeEventListener(HISTORY_UPDATED_EVENT, handleActivityUpdate);
      window.removeEventListener(PLAYLISTS_UPDATED_EVENT, handleActivityUpdate);
      window.removeEventListener(PLAYBACK_UPDATED_EVENT, handleActivityUpdate);
      window.removeEventListener('kurotube:downloads-updated', handleActivityUpdate);
      window.removeEventListener('storage', handleActivityUpdate);
    };
  }, [refreshProfileActivity]);

  const handleNavigateChannel = useCallback(() => navigate('/channel'), [navigate]);

  const handleOpenVideo = useCallback((videoId: string) => {
    navigate(`/watch/${videoId}`);
  }, [navigate]);

  useEffect(() => {
    if (!selectedHistoryOption) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        soundManager.playCancel();
        setSelectedHistoryOption(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedHistoryOption]);

  const handleRemoveHistory = useCallback(async (entry: HistoryEntryVideo) => {
    setSelectedHistoryOption(null);
    await removeHistoryItem(entry.video.id);
    soundManager.playCancel();
    addToast(t('Removed from watch history', 'Dihapus dari riwayat tontonan'), 'info');
  }, [addToast, t]);

  const handleSaveWatchLater = useCallback(async (entry: HistoryEntryVideo) => {
    setSelectedHistoryOption(null);
    try {
      const added = await toggleWatchLater(entry.video.id);
      if (added) soundManager.playToggleOn();
      else soundManager.playToggleOff();
      addToast(
        added
          ? t('Saved to Watch Later', 'Disimpan ke Tonton Nanti')
          : t('Removed from Watch Later', 'Dihapus dari Tonton Nanti'),
        'success'
      );
    } catch (err: any) {
      addToast(
        err?.message || t('Sign in to save to Watch Later', 'Masuk ke akun untuk menyimpan ke Tonton Nanti'),
        'info'
      );
    }
  }, [addToast, t]);

  return (
    <div className="min-h-screen w-full min-w-0 bg-[#00040C] text-slate-100 font-['KuroFont'] pb-28 select-none overflow-x-hidden">
      <div className="w-full min-w-0 max-w-lg mx-auto px-3 pt-3">
        <KuroProfileCard
          currentUser={currentUser}
          onNavigateChannel={handleNavigateChannel}
        />

        {/* Quick Status / Stat Chips */}
        <div className="grid grid-cols-3 gap-2 pb-4">
          <div
            data-sfx="navigation"
            onClick={() => navigate('/history')}
            className="p-2.5 rounded-2xl bg-[#0e1422] border border-[#1b253b] hover:border-cyan-500/40 transition-colors cursor-pointer text-center group kuro-press"
          >
            <span className="text-[10px] text-slate-400 block">{t('Watch History', 'Riwayat Tonton')}</span>
            <span className="text-sm font-black text-white group-hover:text-cyan-400 tabular-nums">
              {historyEntries.length} {t('Videos', 'Video')}
            </span>
          </div>

          <div
            data-sfx="navigation"
            onClick={() => navigate('/liked')}
            className="p-2.5 rounded-2xl bg-[#0e1422] border border-[#1b253b] hover:border-pink-500/40 transition-colors cursor-pointer text-center group kuro-press"
          >
            <span className="text-[10px] text-slate-400 block">{t('Liked', 'Disukai')}</span>
            <span className="text-sm font-black text-white group-hover:text-pink-400 tabular-nums">
              {likedCount} {t('Videos', 'Video')}
            </span>
          </div>

          <div
            data-sfx="navigation"
            onClick={() => navigate('/wallet')}
            className="p-2.5 rounded-2xl bg-[#0e1422] border border-[#1b253b] hover:border-amber-500/40 transition-colors cursor-pointer text-center group kuro-press"
          >
            <span className="text-[10px] text-slate-400 block">{t('Virtual Coins', 'Koin Virtual')}</span>
            <span className="text-sm font-black text-amber-400 inline-flex items-center justify-center gap-1 tabular-nums">
              <CoinIcon size={14} active />
              <span>{virtualCoins}</span>
            </span>
          </div>
        </div>

        {/* Stage 10 + Stage 14 Power Tools Quick Strip (1-row icon-only dock) */}
        <div className="mb-4 grid grid-cols-6 gap-1.5" data-testid="profile_power_tools_strip">
          {[
            { label: t('Clips', 'Klip'), path: '/clips', icon: <Scissors className="w-5 h-5 text-[#38bdf8]" /> },
            { label: t('Notes', 'Catatan'), path: '/notes', icon: <NotebookPen className="w-5 h-5 text-[#f472b6]" /> },
            { label: t('Study', 'Belajar'), path: '/study', icon: <BookOpen className="w-5 h-5 text-emerald-400" /> },
            { label: t('Memories', 'Kenangan'), path: '/memories', icon: <CalendarHeart className="w-5 h-5 text-cyan-300" /> },
            { label: t('Wellbeing', 'Kesehatan'), path: '/wellbeing', icon: <Activity className="w-5 h-5 text-amber-300" /> },
            { label: 'Wrapped', path: '/wrapped', icon: <Sparkles className="w-5 h-5 text-purple-300" /> },
          ].map((tool) => (
            <button
              key={tool.path}
              type="button"
              data-sfx="navigation"
              aria-label={tool.label}
              title={tool.label}
              onClick={() => navigate(tool.path)}
              className="min-h-[48px] w-full rounded-2xl bg-[#0c1424] border border-[#1e2c48] hover:border-[#38bdf8]/50 flex items-center justify-center cursor-pointer kuro-press transition-colors"
            >
              {tool.icon}
            </button>
          ))}
        </div>

        {/* Histori Section (Synchronized live with /history and playback progress) */}
        <div className="pt-1 pb-4">
          <div
            data-sfx="navigation"
            onClick={() => navigate('/history')}
            className="flex items-center justify-between cursor-pointer group mb-3"
          >
            <div className="flex items-center gap-1.5">
              <h2 className="text-base font-black text-white group-hover:text-cyan-400 transition-colors">
                {t('History', 'Histori')}
              </h2>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-white group-hover:translate-x-0.5 transition-transform">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </div>
            <span className="text-xs text-slate-400 hover:text-white font-medium">{t('View all', 'Lihat semua')}</span>
          </div>

          {historyEntries.length === 0 ? (
            <div
              data-sfx="navigation"
              onClick={() => navigate('/history')}
              className="p-4 rounded-2xl bg-[#0c1220] border border-[#1b253b] flex items-center justify-between gap-3 cursor-pointer hover:border-[#2596be]/40 transition-colors"
            >
              <div>
                <p className="text-xs font-bold text-white">{t('Watch history is empty', 'Riwayat tontonan masih kosong')}</p>
                <p className="text-[11px] text-slate-400 mt-0.5">{t('Videos you watch will automatically appear here.', 'Video yang Anda putar akan otomatis muncul di sini.')}</p>
              </div>
              <span className="text-xs font-bold text-[#38bdf8] shrink-0">{t('Open History', 'Buka Histori')}</span>
            </div>
          ) : (
            <div className="flex gap-3 overflow-x-auto scrollbar-none pb-2 -mx-4 px-4">
              {historyEntries.slice(0, 12).map((entry) => (
                <ProfileHistoryCard
                  key={entry.video.id}
                  entry={entry}
                  onOpen={handleOpenVideo}
                  onOpenOptions={setSelectedHistoryOption}
                />
              ))}
            </div>
          )}
        </div>

        {/* Koleksi Section (Live synced with My Playlist, Liked, Watch Later, Downloads) */}
        <div className="pt-3 pb-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-black text-white">{t('Library', 'Koleksi')}</h2>
            <button
              data-sfx="navigation"
              onClick={() => navigate('/playlists')}
              className="text-xs text-slate-400 hover:text-white font-medium cursor-pointer"
            >
              {t('View all', 'Lihat semua')}
            </button>
          </div>

          <div className="space-y-4">
            {[
              {
                id: 'downloads',
                title: t('Downloads', 'Hasil Download'),
                subtitle: `${downloadMeta.count} ${t('videos', 'video')} • ${t('Saved offline', 'Tersimpan offline')}`,
                thumbnailUrl: downloadMeta.thumb,
                count: downloadMeta.count,
                iconType: 'download' as const,
                targetPath: '/downloads',
              },
              {
                id: 'liked',
                title: t('Liked Videos', 'Video Disukai'),
                subtitle: `${t('Private', 'Privat')} • ${likedVideos.length} ${t('videos', 'video')}`,
                thumbnailUrl: likedVideos[0]?.thumbnailUrl,
                count: likedVideos.length,
                iconType: 'like' as const,
                targetPath: '/liked',
              },
              ...customPlaylists.map((pl) => {
                const visLabel =
                  pl.visibility === 'private'
                    ? t('Private', 'Privat')
                    : pl.visibility === 'unlisted'
                      ? t('Unlisted', 'Tidak Publik')
                      : t('Public', 'Publik');
                const count = pl.videoIds?.length || 0;
                const thumb =
                  pl.thumbnailUrl || (pl.videoIds?.[0] ? videoThumbMap[pl.videoIds[0]] : undefined);
                return {
                  id: `pl_${pl.id}`,
                  title: pl.title,
                  subtitle: `${visLabel} • ${count} ${t('videos', 'video')}`,
                  thumbnailUrl: thumb,
                  count,
                  iconType: 'playlist' as const,
                  targetPath: `/playlists?open=${encodeURIComponent(pl.id)}`,
                };
              }),
              {
                id: 'watch-later',
                title: t('Watch Later', 'Tonton Nanti'),
                subtitle: `${t('Private', 'Privat')} • ${watchLaterVideos.length} ${t('videos', 'video')}`,
                thumbnailUrl: watchLaterVideos[0]?.thumbnailUrl,
                count: watchLaterVideos.length,
                iconType: 'clock' as const,
                targetPath: '/watch-later',
              },
              {
                id: 'vault',
                title: t('Private Vault', 'Brankas Pribadi (Private Vault)'),
                subtitle: t('Locked by App Lock PIN', 'Terkunci PIN App Lock'),
                thumbnailUrl: './thumbnails/demo_vid_02.jpg',
                count: 0,
                iconType: 'vault' as const,
                targetPath: '/vault',
              },
            ].map((item, index) => (
              <AnimatedListItem key={item.id} index={index} allowStagger={allowCollectionStagger}>
                <div
                  data-sfx="navigation"
                  onClick={() => navigate(item.targetPath)}
                  className="flex items-center gap-3 group cursor-pointer kuro-press"
                >
                  <CollectionThumb item={item} />

                  <div className="flex-1 min-w-0 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="text-xs sm:text-sm font-bold text-white truncate group-hover:text-cyan-400 transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-[11px] text-slate-400 mt-0.5 truncate">{item.subtitle}</p>
                    </div>

                    <span className="text-xs font-bold text-slate-400 group-hover:text-cyan-400 px-2 shrink-0">
                      {t('Open', 'Buka')}
                    </span>
                  </div>
                </div>
              </AnimatedListItem>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Action Sheet for History Card */}
      <AnimatePresence>
        {selectedHistoryOption && (
          <AnimatedBackdrop
            key="profile_history_sheet_backdrop"
            data-sfx="cancel"
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/80 p-0 sm:p-4"
            onClick={() => setSelectedHistoryOption(null)}
          >
            <AnimatedBottomSheet
              ariaLabel={selectedHistoryOption.video.title}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm bg-[#101624] border border-[#222e47] rounded-t-3xl sm:rounded-3xl p-5 shadow-2xl space-y-2"
            >
              <div className="w-10 h-1 bg-slate-700 rounded-full mx-auto mb-3 sm:hidden" />
              <h3 className="text-xs font-bold text-white line-clamp-1 mb-2">
                {selectedHistoryOption.video.title}
              </h3>

              <button
                type="button"
                data-sfx="navigation"
                onClick={() => {
                  const targetId = selectedHistoryOption.video.id;
                  setSelectedHistoryOption(null);
                  navigate(`/watch/${targetId}`);
                }}
                className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-[#192236] text-xs font-semibold text-white text-left transition-colors kuro-press cursor-pointer"
              >
                <Play className="w-4 h-4 text-[#38bdf8]" />
                <span>
                  {selectedHistoryOption.resumeLabel
                    ? `${t('Resume', 'Lanjutkan')} (${selectedHistoryOption.resumeLabel})`
                    : t('Play Video', 'Putar Video')}
                </span>
              </button>

              <button
                type="button"
                data-sfx="none"
                onClick={() => handleSaveWatchLater(selectedHistoryOption)}
                className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-[#192236] text-xs font-semibold text-slate-200 text-left transition-colors kuro-press cursor-pointer"
              >
                <Clock className="w-4 h-4 text-slate-300" />
                <span>{t('Save to Watch Later', 'Simpan ke Tonton Nanti')}</span>
              </button>

              <button
                type="button"
                data-sfx="none"
                onClick={() => handleRemoveHistory(selectedHistoryOption)}
                className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-rose-500/10 text-xs font-semibold text-rose-400 text-left transition-colors kuro-press cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
                <span>{t('Remove from History', 'Hapus dari Riwayat')}</span>
              </button>

              <button
                type="button"
                data-sfx="cancel"
                onClick={() => setSelectedHistoryOption(null)}
                className="w-full mt-2 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-300 kuro-press transition-colors cursor-pointer"
              >
                {t('Close', 'Tutup')}
              </button>
            </AnimatedBottomSheet>
          </AnimatedBackdrop>
        )}
      </AnimatePresence>
    </div>
  );
};

export const ProfilePage = React.memo(ProfilePageInner);
