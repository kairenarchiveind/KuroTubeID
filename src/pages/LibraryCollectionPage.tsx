import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  History,
  Clock,
  ThumbsUp,
  ListVideo,
  Search,
  Pause,
  Play,
  X,
  Sparkles,
  BadgeCheck,
  Film,
  Download,
  Upload,
  Plus,
  MoreVertical,
  ChevronDown,
  Check,
} from 'lucide-react';
import { Language, PlaylistDoc, VideoItem } from '../types';
import { authService } from '../services';
import {
  createPlaylist,
  getAppConfig,
  getPublicVideoDocs,
  getUserHistoryDetails,
  getUserLikedVideos,
  getUserPlaylists,
  getUserWatchLaterVideos,
  HISTORY_UPDATED_EVENT,
  HistoryEntryVideo,
  PLAYLISTS_UPDATED_EVENT,
  removeHistoryItem,
  isWatchHistoryPaused,
  setWatchHistoryPaused,
  toggleWatchLater,
  toVideoItem,
} from '../services/videoService';
import { PLAYBACK_UPDATED_EVENT } from '../hooks/usePlaybackPosition';
import { safeMediaUrl, useMediaUrl } from '../hooks/useMediaUrl';
import { useToastStore } from '../store/useToastStore';
import { useAppStore } from '../store/useAppStore';
import { VideoCard } from '../components/video/VideoCard';
import { TakoMascot } from '../components/mascot/TakoMascot';
import { PlaybackProgressBar } from '../components/video/PlaybackProgressBar';
import { PlaylistDetailView, PlaylistStackedThumb } from '../components/video/PlaylistDetailView';
import {
  buildLibraryPortabilityBundle,
  triggerTextFileDownload,
} from '../utils/libraryPortability';
import { importSubscriptionsAndPlaylists } from '../services/wellbeingService';
import { AnimatedTabContent } from '../components/common/MotionPrimitives';
import { Modal } from '../components/common/Overlays';
import { tx, txf } from '../i18n';

interface LibraryCollectionPageProps {
  mode: 'history' | 'watch-later' | 'liked' | 'playlists';
}

type HistoryFilterTab = 'all' | 'in_progress' | 'completed' | 'videos' | 'shorts';
type PlaylistSortMode = 'recent' | 'az' | 'most_videos';

interface HistoryGroup {
  label: string;
  entries: HistoryEntryVideo[];
}

function getDateBucketLabel(isoDate: string, language: Language): string {
  const isEn = language === 'en';
  const target = new Date(isoDate);
  if (Number.isNaN(target.getTime())) return tx(language, "Today", "Hari Ini");

  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const startOfTarget = new Date(target.getFullYear(), target.getMonth(), target.getDate()).getTime();
  const diffDays = Math.floor((startOfToday - startOfTarget) / 86400_000);

  if (diffDays <= 0) return tx(language, "Today", "Hari Ini");
  if (diffDays === 1) return tx(language, "Yesterday", "Kemarin");
  if (diffDays <= 7) return tx(language, "This Week", "Minggu Ini");
  return tx(language, "Earlier", "Lebih Lama");
}

interface ViewerHistoryCardProps {
  entry: HistoryEntryVideo;
  language: Language;
  onOpen: (videoId: string) => void;
  onRemove: (videoId: string) => void;
  onWatchLater: (videoId: string) => void;
}

const ViewerHistoryCard: React.FC<ViewerHistoryCardProps> = React.memo(({
  entry,
  language,
  onOpen,
  onRemove,
  onWatchLater,
}) => {
  const isEn = language === 'en';
  const { video, watchedLabel, progressRatio, completed, resumeLabel } = entry;
  const resolvedThumb = useMediaUrl(video.thumbnailUrl);
  const thumbSrc = safeMediaUrl(resolvedThumb, video.thumbnailUrl) || './thumbnails/demo_vid_01.jpg';
  const progressPct = Math.min(100, Math.max(0, Math.round(progressRatio * 100)));

  return (
    <div
      data-sfx="navigation"
      onClick={() => onOpen(video.id)}
      className="kuro-press group relative flex gap-3 p-3 rounded-2xl bg-gradient-to-br from-[#0e1628] via-[#0c1322] to-[#0a101d] hover:from-[#131e36] hover:to-[#0e172a] border border-[#1f2c48] hover:border-[#38bdf8]/55 transition-[background-color,border-color] duration-150 cursor-pointer shadow-md min-w-0 overflow-hidden"
    >
      {/* Thumbnail with progress overlay and resume/completed status */}
      <div className="relative w-32 sm:w-44 aspect-video rounded-xl overflow-hidden bg-slate-950 border border-[#243252] shrink-0 shadow-inner">
        <img
          src={thumbSrc}
          alt={video.title}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />

        {completed ? (
          <div className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded-md bg-emerald-600/95 text-white text-[9px] font-extrabold tracking-wide shadow whitespace-nowrap">
            {tx(language, "Completed", "Selesai")}
          </div>
        ) : resumeLabel ? (
          <div className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded-md bg-[#0a101d]/90 border border-[#38bdf8]/45 text-[#38bdf8] text-[9px] font-extrabold tracking-wide shadow whitespace-nowrap">
            {txf(language, "resume", "Lanjut {resumeLabel}", { resumeLabel })}
          </div>
        ) : video.isShort ? (
          <div className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded-md bg-pink-600/90 text-white text-[9px] font-extrabold tracking-wide shadow whitespace-nowrap">
            Shorts
          </div>
        ) : null}

        <div className="absolute bottom-1.5 right-1.5 px-1.5 py-0.5 rounded bg-black/85 text-[10px] font-bold text-white tabular-nums">
          {video.duration}
        </div>
        <PlaybackProgressBar videoId={video.id} />
      </div>

      {/* Metadata & Quick Actions */}
      <div className="flex-1 min-w-0 flex flex-col justify-between gap-2 py-0.5">
        <div className="min-w-0">
          <h3 className="text-xs sm:text-sm font-bold text-white leading-snug line-clamp-2 group-hover:text-[#38bdf8] transition-colors">
            {video.title}
          </h3>
          <div className="flex items-center gap-1 mt-1 text-[11px] text-slate-400 truncate">
            <span className="font-semibold text-slate-300 truncate">{video.channelName}</span>
            {video.isVerified && <BadgeCheck className="w-3.5 h-3.5 text-[#38bdf8] shrink-0" />}
          </div>
        </div>

        <div className="space-y-1.5">
          {(progressPct > 0 || completed) && (
            <div className="w-full h-1.5 rounded-full bg-[#162036] overflow-hidden">
              <div
                className={`w-full h-full rounded-full origin-left transition-transform duration-300 ${
                  completed
                    ? 'bg-gradient-to-r from-emerald-500 to-emerald-400'
                    : 'bg-gradient-to-r from-[#2596be] to-[#38bdf8]'
                }`}
                style={{ transform: `scaleX(${(completed ? 100 : Math.max(4, progressPct)) / 100})` }}
              />
            </div>
          )}

          <div className="flex items-center justify-between gap-2 min-w-0">
            <div className="min-w-0 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[10px] text-slate-400">
              <span className="font-medium text-slate-300 whitespace-nowrap">{watchedLabel}</span>
              {(progressPct > 0 || completed) && (
                <span className={`whitespace-nowrap font-bold ${completed ? 'text-emerald-400' : 'text-[#38bdf8]'}`}>
                  • {completed ? (tx(language, "100% completed", "100% selesai")) : txf(language, "watched", "{progressPct}% ditonton", { progressPct })}
                </span>
              )}
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                data-sfx="regular"
                onClick={(e) => {
                  e.stopPropagation();
                  onWatchLater(video.id);
                }}
                title={tx(language, "Save to Watch Later", "Simpan ke Tonton Nanti")}
                aria-label={tx(language, "Save to Watch Later", "Simpan ke Tonton Nanti")}
                className="w-9 h-9 rounded-xl bg-[#141d31] hover:bg-[#1c2944] text-slate-300 hover:text-[#38bdf8] flex items-center justify-center transition-colors cursor-pointer"
              >
                <Clock className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                data-sfx="cancel"
                onClick={(e) => {
                  e.stopPropagation();
                  onRemove(video.id);
                }}
                title={tx(language, "Remove from history", "Hapus dari riwayat")}
                aria-label={tx(language, "Remove from history", "Hapus dari riwayat")}
                className="w-9 h-9 rounded-xl bg-[#141d31] hover:bg-rose-500/20 text-slate-400 hover:text-rose-400 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

export const LibraryCollectionPage: React.FC<LibraryCollectionPageProps> = ({ mode }) => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const language = useAppStore((s) => s.language);
  const isEn = language === 'en';
  const addToast = useToastStore((s) => s.addToast);

  const [videos, setVideos] = useState<VideoItem[]>([]);
  const [historyEntries, setHistoryEntries] = useState<HistoryEntryVideo[]>([]);
  const [playlists, setPlaylists] = useState<PlaylistDoc[]>([]);
  const [likedVideosList, setLikedVideosList] = useState<VideoItem[]>([]);
  const [watchLaterVideosList, setWatchLaterVideosList] = useState<VideoItem[]>([]);
  const [videoThumbMap, setVideoThumbMap] = useState<Record<string, string>>({});
  const [showDemoBadge, setShowDemoBadge] = useState(true);
  const [loading, setLoading] = useState(true);

  // Enhanced Viewer History state
  const [historyQuery, setHistoryQuery] = useState('');
  const [historyFilter, setHistoryFilter] = useState<HistoryFilterTab>('all');
  const [historyPaused, setHistoryPaused] = useState(() => isWatchHistoryPaused());

  // Playlists UI state
  const [playlistSort, setPlaylistSort] = useState<PlaylistSortMode>('recent');
  const [playlistSortMenuOpen, setPlaylistSortMenuOpen] = useState(false);
  const [playlistHeaderMenuOpen, setPlaylistHeaderMenuOpen] = useState(false);
  const [createPlaylistOpen, setCreatePlaylistOpen] = useState(false);
  const [newPlaylistTitle, setNewPlaylistTitle] = useState('');
  const [newPlaylistVisibility, setNewPlaylistVisibility] = useState<'public' | 'unlisted' | 'private'>('private');
  const [activeDetailPlaylist, setActiveDetailPlaylist] = useState<PlaylistDoc | null>(null);
  const [playlistRowMenuId, setPlaylistRowMenuId] = useState<string | null>(null);
  const playlistImportRef = React.useRef<HTMLInputElement>(null);

  const handleExportPlaylistsJson = () => {
    const bundle = buildLibraryPortabilityBundle({
      subscriptions: [],
      playlists: playlists.map((pl) => ({
        id: pl.id,
        title: pl.title,
        description: pl.description,
        visibility: pl.visibility,
        videoIds: pl.videoIds || [],
      })),
    });
    triggerTextFileDownload(
      `kurotube-playlists-${Date.now()}.json`,
      JSON.stringify(bundle, null, 2),
      'application/json'
    );
    addToast(tx(language, "Playlists exported to JSON!", "Playlist diekspor ke JSON!"), 'success');
  };

  const handleImportPlaylistsFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const text = await file.text();
      const res = await importSubscriptionsAndPlaylists(text);
      addToast(
        txf(language, "importCompletePlaylistsChannels", "Impor selesai: +{importedPlaylists} playlist, +{res} kanal", { importedPlaylists: res.importedPlaylists, res: res.importedSubscriptions }),
        'success'
      );
      load();
    } catch (err: any) {
      addToast(
        err?.message || (tx(language, "Failed to import playlists JSON.", "Gagal mengimpor playlist JSON.")),
        'error'
      );
    }
  };

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const cfg = await getAppConfig();
      setShowDemoBadge(cfg.showDemoBadge !== false);

      if (mode === 'history') {
        const details = await getUserHistoryDetails(language);
        setHistoryEntries(details);
        setVideos(details.map((d) => d.video));
        setHistoryPaused(isWatchHistoryPaused());
      } else if (mode === 'watch-later') {
        setVideos(await getUserWatchLaterVideos(language));
      } else if (mode === 'liked') {
        setVideos(await getUserLikedVideos(language));
      } else if (mode === 'playlists') {
        const [userPls, likedVids, wlVids, pubDocs] = await Promise.all([
          getUserPlaylists(),
          getUserLikedVideos(language).catch(() => []),
          getUserWatchLaterVideos(language).catch(() => []),
          getPublicVideoDocs({ type: 'all', includeUnlisted: true }).catch(() => []),
        ]);
        const thumbs: Record<string, string> = {};
        for (const doc of pubDocs) {
          const item = toVideoItem(doc, language);
          if (item.thumbnailUrl) thumbs[doc.id] = item.thumbnailUrl;
        }
        setVideoThumbMap(thumbs);
        setLikedVideosList(likedVids);
        setWatchLaterVideosList(wlVids);
        setPlaylists(userPls.filter((pl) => !pl.isSystemWatchLater && pl.id !== `wl_${authService.getCurrentUser()?.id || ''}`));
      }
    } finally {
      setLoading(false);
    }
  }, [mode, language]);

  useEffect(() => {
    load();

    const handleSync = () => {
      if (mode === 'history') {
        getUserHistoryDetails(language).then((details) => {
          setHistoryEntries(details);
          setVideos(details.map((d) => d.video));
          setHistoryPaused(isWatchHistoryPaused());
        }).catch(() => {});
      } else if (mode === 'playlists' || mode === 'watch-later' || mode === 'liked') {
        load();
      }
    };

    const unsubAuth = authService.onAuthStateChanged(() => {
      load();
    });

    window.addEventListener(HISTORY_UPDATED_EVENT, handleSync);
    window.addEventListener(PLAYLISTS_UPDATED_EVENT, handleSync);
    window.addEventListener(PLAYBACK_UPDATED_EVENT, handleSync);
    window.addEventListener('storage', handleSync);

    return () => {
      unsubAuth();
      window.removeEventListener(HISTORY_UPDATED_EVENT, handleSync);
      window.removeEventListener(PLAYLISTS_UPDATED_EVENT, handleSync);
      window.removeEventListener(PLAYBACK_UPDATED_EVENT, handleSync);
      window.removeEventListener('storage', handleSync);
    };
  }, [load, mode]);

  useEffect(() => {
    if (mode !== 'playlists') return;
    const openId = searchParams.get('open');
    if (!openId || playlists.length === 0) return;
    const found = playlists.find((pl) => pl.id === openId);
    if (found) {
      setActiveDetailPlaylist(found);
      const next = new URLSearchParams(searchParams);
      next.delete('open');
      setSearchParams(next, { replace: true });
    }
  }, [mode, playlists, searchParams, setSearchParams]);

  const filteredHistoryEntries = useMemo(() => {
    const q = historyQuery.trim().toLowerCase();
    return historyEntries.filter((entry) => {
      if (historyFilter === 'in_progress' && entry.completed) return false;
      if (historyFilter === 'completed' && !entry.completed) return false;
      if (historyFilter === 'shorts' && !entry.video.isShort) return false;
      if (historyFilter === 'videos' && entry.video.isShort) return false;

      if (!q) return true;
      return (
        entry.video.title.toLowerCase().includes(q) ||
        entry.video.channelName.toLowerCase().includes(q) ||
        (entry.video.category || '').toLowerCase().includes(q)
      );
    });
  }, [historyEntries, historyFilter, historyQuery]);

  const groupedHistory = useMemo<HistoryGroup[]>(() => {
    const order = [
      tx(language, 'Today', 'Hari Ini'),
      tx(language, 'Yesterday', 'Kemarin'),
      tx(language, 'This Week', 'Minggu Ini'),
      tx(language, 'Earlier', 'Lebih Lama'),
    ];
    const buckets = new Map<string, HistoryEntryVideo[]>();
    for (const label of order) buckets.set(label, []);

    for (const entry of filteredHistoryEntries) {
      const label = getDateBucketLabel(entry.watchedAt, language);
      const arr = buckets.get(label) || [];
      arr.push(entry);
      buckets.set(label, arr);
    }

    return order
      .map((label) => ({ label, entries: buckets.get(label) || [] }))
      .filter((g) => g.entries.length > 0);
  }, [filteredHistoryEntries, isEn, language]);

  const historyStats = useMemo(() => {
    const total = historyEntries.length;
    const completed = historyEntries.filter((e) => e.completed).length;
    const inProgress = historyEntries.filter((e) => !e.completed && e.progressSeconds > 0).length;
    return { total, completed, inProgress };
  }, [historyEntries]);

  const handleTogglePauseHistory = useCallback(() => {
    const next = !historyPaused;
    setWatchHistoryPaused(next);
    setHistoryPaused(next);
    addToast(
      next
        ? tx(language, "Watch history recording paused.", "Pencatatan riwayat tontonan dijeda.")
        : tx(language, "Watch history recording resumed.", "Pencatatan riwayat tontonan dilanjutkan."),
      'info'
    );
  }, [historyPaused, addToast, isEn]);

  const handleRemoveSingleHistory = useCallback(async (videoId: string) => {
    await removeHistoryItem(videoId);
    addToast(
      tx(language, "Video removed from watch history.", "Video dihapus dari riwayat tontonan."),
      'info'
    );
  }, [addToast, isEn]);

  const handleSaveWatchLater = useCallback(async (videoId: string) => {
    try {
      const added = await toggleWatchLater(videoId);
      addToast(
        added
          ? tx(language, "Saved to Watch Later", "Disimpan ke Tonton Nanti")
          : tx(language, "Removed from Watch Later", "Dihapus dari Tonton Nanti"),
        'success'
      );
    } catch (err: any) {
      addToast(
        err?.message || (tx(language, "Sign in to save to Watch Later", "Masuk ke akun untuk menyimpan ke Tonton Nanti")),
        'info'
      );
    }
  }, [addToast, isEn]);

  const sortedCustomPlaylists = useMemo(() => {
    const copy = [...playlists];
    if (playlistSort === 'az') {
      copy.sort((a, b) => (a.title || '').localeCompare(b.title || ''));
    } else if (playlistSort === 'most_videos') {
      copy.sort((a, b) => (b.videoIds?.length || 0) - (a.videoIds?.length || 0));
    } else {
      copy.sort(
        (a, b) =>
          new Date(b.updatedAt || b.createdAt || 0).getTime() -
          new Date(a.updatedAt || a.createdAt || 0).getTime()
      );
    }
    return copy;
  }, [playlists, playlistSort]);

  const handleCreatePlaylistSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const clean = newPlaylistTitle.trim();
    if (!clean) return;
    try {
      await createPlaylist(clean, newPlaylistVisibility);
      setNewPlaylistTitle('');
      setCreatePlaylistOpen(false);
      addToast(txf(language, "playlistCreated_2", "Playlist \"{clean}\" berhasil dibuat!", { clean }), 'success');
      load();
    } catch (err: any) {
      addToast(
        err?.message || (tx(language, "Sign in to create a playlist.", "Masuk ke akun untuk membuat playlist.")),
        'warning'
      );
    }
  };

  const currentUser = authService.getCurrentUser();

  const meta = {
    history: {
      title: tx(language, "Watch History", "Riwayat Tontonan"),
      desc: tx(language, "Automatically synced for every video and Short you watch.", "Sinkronisasi otomatis setiap video dan Shorts yang Anda putar."),
      icon: <History className="w-5 h-5 text-[#38bdf8]" />,
    },
    'watch-later': {
      title: tx(language, "Watch Later", "Tonton Nanti"),
      desc: tx(language, "Videos you saved to watch later.", "Video yang Anda simpan untuk ditonton di lain waktu."),
      icon: <Clock className="w-5 h-5 text-[#38bdf8]" />,
    },
    liked: {
      title: tx(language, "Liked Videos", "Video Disukai"),
      desc: tx(language, "Collection of videos you have liked.", "Koleksi video yang pernah Anda beri jempol suka."),
      icon: <ThumbsUp className="w-5 h-5 text-pink-400" />,
    },
    playlists: {
      title: tx(language, "Playlists", "Playlist"),
      desc: tx(language, "Your custom playlists and Watch Later collection.", "Daftar putar kustom dan koleksi Tonton Nanti Anda."),
      icon: <ListVideo className="w-5 h-5 text-emerald-400" />,
    },
  }[mode];

  return (
    <div className="w-full min-w-0 max-w-lg mx-auto px-3 py-4 pb-24 font-['KuroFont'] space-y-4 overflow-x-hidden">
      {/* Page Header */}
      {mode === 'playlists' ? (
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h1 className="text-xl font-black text-white flex items-center gap-2">
              {meta.icon}
              <span>{meta.title}</span>
            </h1>

            <div className="flex items-center gap-1 relative">
              <button
                type="button"
                data-sfx="regular"
                data-testid="playlists_create_btn"
                onClick={() => setCreatePlaylistOpen(true)}
                aria-label={tx(language, "Create new playlist", "Buat playlist baru")}
                className="w-10 h-10 rounded-full hover:bg-[#141d31] text-slate-200 flex items-center justify-center cursor-pointer"
              >
                <Plus className="w-5 h-5" />
              </button>

              <button
                type="button"
                data-sfx="regular"
                data-testid="playlists_more_menu_btn"
                onClick={() => setPlaylistHeaderMenuOpen((p) => !p)}
                aria-label={tx(language, "Playlist menu", "Menu playlist")}
                className="w-10 h-10 rounded-full hover:bg-[#141d31] text-slate-200 flex items-center justify-center cursor-pointer"
              >
                <MoreVertical className="w-5 h-5" />
              </button>

              {playlistHeaderMenuOpen && (
                <>
                  <div
                    className="fixed inset-0 z-30"
                    onClick={() => setPlaylistHeaderMenuOpen(false)}
                  />
                  <div className="absolute right-0 top-11 z-40 w-48 rounded-2xl bg-[#11192c] border border-[#24324f] shadow-2xl py-1 text-xs">
                    <button
                      type="button"
                      data-sfx="confirm"
                      data-testid="playlists_export_json_btn"
                      onClick={() => {
                        setPlaylistHeaderMenuOpen(false);
                        handleExportPlaylistsJson();
                      }}
                      className="w-full px-3.5 py-2.5 flex items-center gap-2.5 text-slate-200 hover:bg-white/10 text-left cursor-pointer"
                    >
                      <Download className="w-4 h-4 text-[#38bdf8]" />
                      <span>{tx(language, "Export JSON", "Ekspor JSON")}</span>
                    </button>
                    <button
                      type="button"
                      data-sfx="confirm"
                      data-testid="playlists_import_json_btn"
                      onClick={() => {
                        setPlaylistHeaderMenuOpen(false);
                        playlistImportRef.current?.click();
                      }}
                      className="w-full px-3.5 py-2.5 flex items-center gap-2.5 text-slate-200 hover:bg-white/10 text-left cursor-pointer"
                    >
                      <Upload className="w-4 h-4 text-[#f472b6]" />
                      <span>{tx(language, "Import JSON", "Impor JSON")}</span>
                    </button>
                  </div>
                </>
              )}

              <input
                ref={playlistImportRef}
                type="file"
                accept=".json,.opml,.xml,application/json,text/xml"
                onChange={handleImportPlaylistsFile}
                className="sr-only"
              />
            </div>
          </div>

          {/* Sort Pill */}
          <div className="relative inline-block">
            <button
              type="button"
              data-sfx="regular"
              onClick={() => setPlaylistSortMenuOpen((p) => !p)}
              className="px-3 py-1.5 rounded-xl bg-[#131c30] hover:bg-[#19253f] border border-[#24324d] text-xs font-bold text-slate-100 inline-flex items-center gap-1.5 cursor-pointer"
            >
              <span>
                {playlistSort === 'recent'
                  ? tx(language, "Recently added", "Baru ditambahkan")
                  : playlistSort === 'az'
                    ? 'A - Z'
                    : tx(language, "Most videos", "Terbanyak")}
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-300" />
            </button>

            {playlistSortMenuOpen && (
              <>
                <div
                  className="fixed inset-0 z-30"
                  onClick={() => setPlaylistSortMenuOpen(false)}
                />
                <div className="absolute left-0 top-10 z-40 w-44 rounded-xl bg-[#11192c] border border-[#24324f] shadow-2xl py-1 text-xs">
                  {(
                    [
                      { id: 'recent', label: tx(language, "Recently added", "Baru ditambahkan") },
                      { id: 'az', label: 'A - Z' },
                      { id: 'most_videos', label: tx(language, "Most videos", "Terbanyak") },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        setPlaylistSort(opt.id);
                        setPlaylistSortMenuOpen(false);
                      }}
                      className="w-full px-3 py-2 flex items-center justify-between text-slate-200 hover:bg-white/10 text-left cursor-pointer"
                    >
                      <span>{opt.label}</span>
                      {playlistSort === opt.id && <Check className="w-3.5 h-3.5 text-[#38bdf8]" />}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-black text-white flex items-center gap-2">
              {meta.icon}
              <span>{meta.title}</span>
            </h1>
            <p className="text-xs text-slate-400 mt-0.5">{meta.desc}</p>
          </div>
        </div>
      )}

      {mode === 'history' ? (
        <>
          {/* Summary & Controls Glass Card */}
          <div className="rounded-2xl bg-gradient-to-br from-[#0e1628] via-[#0b1120] to-[#0f1629] border border-[#1f2c48] p-4 space-y-3.5 shadow-lg">
            <div className="grid grid-cols-2 gap-2 w-full">
              <div className="px-3 py-2 rounded-xl bg-[#131d33] border border-[#23314f] flex items-center justify-center gap-2">
                <Film className="w-3.5 h-3.5 text-[#38bdf8]" />
                <span className="text-xs font-black text-white tabular-nums">{historyStats.total}</span>
                <span className="text-[11px] text-slate-400">{tx(language, "Watched", "Ditonton")}</span>
              </div>
              <div className="px-3 py-2 rounded-xl bg-[#131d33] border border-[#23314f] flex items-center justify-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                <span className="text-xs font-black text-white tabular-nums">{historyStats.inProgress}</span>
                <span className="text-[11px] text-slate-400">{tx(language, "In Progress", "Belum Selesai")}</span>
              </div>
            </div>

            <button
              type="button"
              data-sfx={historyPaused ? 'toggleOn' : 'toggleOff'}
              onClick={handleTogglePauseHistory}
              className={`w-full inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                historyPaused
                  ? 'bg-[#2596be]/20 border-[#2596be]/60 text-[#38bdf8]'
                  : 'bg-[#131c30] hover:bg-[#1a2640] border-[#24324f] text-slate-200'
              }`}
            >
              {historyPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
              <span>
                {historyPaused
                  ? tx(language, "Resume History", "Lanjutkan Riwayat")
                  : tx(language, "Pause History", "Jeda Riwayat")}
              </span>
            </button>

            {/* Search & Full-Width 5-Tab Filter Row */}
            <div className="space-y-2.5">
              <div className="relative w-full">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={historyQuery}
                  onChange={(e) => setHistoryQuery(e.target.value)}
                  placeholder={
                    tx(language, "Search video titles or creators in history...", "Cari judul video atau kreator di riwayat...")
                  }
                  className="w-full pl-9 pr-8 py-2 rounded-xl bg-[#080d18] border border-[#1f2c46] focus:border-[#38bdf8] outline-none text-xs text-white placeholder:text-slate-500 transition-colors"
                />
                {historyQuery && (
                  <button
                    type="button"
                    data-sfx="cancel"
                    onClick={() => setHistoryQuery('')}
                    aria-label={tx(language, "Clear search", "Hapus pencarian")}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <div className="grid grid-cols-5 gap-1.5 w-full">
                {([
                  { key: 'all', label: tx(language, "All", "Semua") },
                  { key: 'in_progress', label: tx(language, "Resume", "Lanjutkan") },
                  { key: 'completed', label: tx(language, "Done", "Selesai") },
                  { key: 'videos', label: tx(language, "Videos", "Video") },
                  { key: 'shorts', label: 'Shorts' },
                ] as const).map((tab) => {
                  const active = historyFilter === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      data-sfx="regular"
                      onClick={() => setHistoryFilter(tab.key)}
                      className={`kuro-press w-full px-1 py-1.5 rounded-xl text-[11px] font-bold border transition-colors duration-150 cursor-pointer text-center truncate ${
                        active
                          ? 'bg-[#2596be]/20 border-[#38bdf8]/60 text-[#38bdf8]'
                          : 'bg-[#10182a] border-[#1f2b44] text-slate-400 hover:text-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* History Timeline Groups */}
          {loading ? (
            <div className="grid grid-cols-1 gap-3">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="h-28 rounded-2xl bg-[#0c1322] border border-[#1d2842] animate-pulse" />
              ))}
            </div>
          ) : (
            <AnimatedTabContent
              tabKey={`${groupedHistory.length === 0 ? 'empty' : 'list'}_${historyFilter}`}
              direction={1}
            >
              {groupedHistory.length === 0 ? (
                <div className="p-8 rounded-3xl bg-[#0c1220] border border-[#242e44] text-center space-y-3">
                  <div className="flex justify-center">
                    <TakoMascot expression="happy" size={88} interactive />
                  </div>
                  <p className="text-sm font-bold text-white">
                    {historyQuery || historyFilter !== 'all'
                      ? tx(language, "No history matches your filters.", "Tidak ada riwayat yang cocok dengan filter Anda.")
                      : tx(language, "No watch activity yet.", "Belum ada aktivitas tontonan.")}
                  </p>
                  <p className="text-xs text-slate-400 max-w-md mx-auto">
                    {historyQuery || historyFilter !== 'all'
                      ? tx(language, "Try changing your search keywords or selecting the \"All\" filter.", "Coba ubah kata kunci pencarian atau pilih filter \"Semua\".")
                      : tx(language, "Start watching any video or Short — your activity will appear right here.", "Mulai tonton video atau Shorts apa saja — aktivitas akan langsung tercatat di sini.")}
                  </p>
                  {(historyQuery || historyFilter !== 'all') && (
                    <button
                      type="button"
                      data-sfx="cancel"
                      onClick={() => {
                        setHistoryQuery('');
                        setHistoryFilter('all');
                      }}
                      className="kuro-press px-4 py-2 rounded-xl bg-[#2596be] hover:bg-[#1e7ea1] text-xs font-bold text-white transition-colors duration-150 cursor-pointer"
                    >
                      {tx(language, "Reset Filters", "Reset Filter")}
                    </button>
                  )}
                </div>
              ) : (
                <div className="space-y-6">
                  {groupedHistory.map((group) => (
                    <section key={group.label} className="space-y-3">
                      <div className="flex items-center gap-2.5 px-1">
                        <span className="w-2 h-2 rounded-full bg-[#38bdf8] shadow-[0_0_8px_rgba(56,189,248,0.8)]" />
                        <h2 className="text-sm font-black text-white tracking-tight">{group.label}</h2>
                        <span className="px-2 py-0.5 rounded-full bg-[#131c30] border border-[#22304d] text-[10px] font-bold text-slate-400 tabular-nums">
                          {group.entries.length}
                        </span>
                        <div className="flex-1 h-px bg-[#182236]" />
                      </div>

                      <div className="grid grid-cols-1 gap-3">
                        {group.entries.map((entry) => (
                          <ViewerHistoryCard
                            key={entry.video.id}
                            entry={entry}
                            language={language}
                            onOpen={(id) => navigate(`/watch/${id}`)}
                            onRemove={handleRemoveSingleHistory}
                            onWatchLater={handleSaveWatchLater}
                          />
                        ))}
                      </div>
                    </section>
                  ))}
                </div>
              )}
            </AnimatedTabContent>
          )}
        </>
      ) : loading ? (
        <div className="grid grid-cols-1 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <VideoCard key={i} isLoading />
          ))}
        </div>
      ) : mode === 'playlists' ? (
        <div className="space-y-3">
          {/* System Liked Videos Row */}
          <div
            onClick={() => navigate('/liked')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') navigate('/liked');
            }}
            data-sfx="navigation"
            className="flex items-start gap-3 p-1.5 rounded-2xl hover:bg-[#0e1526] transition-colors cursor-pointer group"
          >
            <PlaylistStackedThumb
              thumbnailUrl={likedVideosList[0]?.thumbnailUrl}
              title={tx(language, "Liked videos", "Video Disukai")}
              count={likedVideosList.length}
              className="w-32 sm:w-36"
            />
            <div className="flex-1 min-w-0 pt-2 space-y-0.5">
              <h3 className="text-xs sm:text-sm font-bold text-white line-clamp-2 group-hover:text-[#38bdf8] transition-colors">
                {tx(language, "Liked videos", "Video Disukai")}
              </h3>
              <p className="text-[11px] text-slate-400">
                {tx(language, "Private", "Privat")} • {likedVideosList.length}{' '}
                {tx(language, likedVideosList.length === 1 ? 'video' : 'videos', 'video')}
              </p>
            </div>
          </div>

          {/* Custom User Playlists */}
          {sortedCustomPlaylists.map((pl) => {
            const thumb = pl.thumbnailUrl || (pl.videoIds?.[0] ? videoThumbMap[pl.videoIds[0]] : undefined);
            const visLabel =
              pl.visibility === 'private'
                ? tx(language, "Private", "Privat")
                : pl.visibility === 'unlisted'
                  ? tx(language, "Unlisted", "Tidak Publik")
                  : tx(language, "Public", "Publik");
            const plCount = pl.videoIds?.length || 0;
            return (
              <div
                key={pl.id}
                onClick={() => setActiveDetailPlaylist(pl)}
                className="relative flex items-start gap-3 p-1.5 rounded-2xl hover:bg-[#0e1526] transition-colors cursor-pointer group"
              >
                <PlaylistStackedThumb
                  thumbnailUrl={thumb}
                  title={pl.title}
                  count={plCount}
                  className="w-32 sm:w-36"
                />
                <div className="flex-1 min-w-0 pt-2 space-y-0.5">
                  <h3 className="text-xs sm:text-sm font-bold text-white line-clamp-2 group-hover:text-[#38bdf8] transition-colors">
                    {pl.title}
                  </h3>
                  <p className="text-[11px] text-slate-400">
                    {visLabel} • {plCount} {tx(language, plCount === 1 ? 'video' : 'videos', 'video')}
                  </p>
                </div>

                <button
                  type="button"
                  data-sfx="regular"
                  onClick={(e) => {
                    e.stopPropagation();
                    setPlaylistRowMenuId((prev) => (prev === pl.id ? null : pl.id));
                  }}
                  aria-label={tx(language, "Playlist options", "Opsi playlist")}
                  className="w-9 h-9 rounded-full text-slate-400 hover:text-white hover:bg-white/10 flex items-center justify-center shrink-0 mt-1 cursor-pointer"
                >
                  <MoreVertical className="w-4 h-4" />
                </button>

                {playlistRowMenuId === pl.id && (
                  <>
                    <div
                      className="fixed inset-0 z-30"
                      onClick={(e) => {
                        e.stopPropagation();
                        setPlaylistRowMenuId(null);
                      }}
                    />
                    <div
                      onClick={(e) => e.stopPropagation()}
                      className="absolute right-2 top-11 z-40 w-44 rounded-xl bg-[#11192c] border border-[#24324f] shadow-2xl py-1 text-xs"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setPlaylistRowMenuId(null);
                          setActiveDetailPlaylist(pl);
                        }}
                        className="w-full px-3 py-2 text-left text-slate-200 hover:bg-white/10 cursor-pointer"
                      >
                        {tx(language, "View playlist details", "Lihat detail playlist")}
                      </button>
                      {pl.videoIds?.[0] && (
                        <button
                          type="button"
                          onClick={() => {
                            setPlaylistRowMenuId(null);
                            navigate(`/watch/${pl.videoIds[0]}`);
                          }}
                          className="w-full px-3 py-2 text-left text-[#38bdf8] hover:bg-white/10 cursor-pointer"
                        >
                          {tx(language, "Play now", "Putar sekarang")}
                        </button>
                      )}
                    </div>
                  </>
                )}
              </div>
            );
          })}

          {/* System Watch Later Row */}
          <div
            onClick={() => navigate('/watch-later')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') navigate('/watch-later');
            }}
            data-sfx="navigation"
            className="flex items-start gap-3 p-1.5 rounded-2xl hover:bg-[#0e1526] transition-colors cursor-pointer group"
          >
            <PlaylistStackedThumb
              thumbnailUrl={watchLaterVideosList[0]?.thumbnailUrl}
              title={tx(language, "Watch later", "Tonton Nanti")}
              count={watchLaterVideosList.length}
              className="w-32 sm:w-36"
            />
            <div className="flex-1 min-w-0 pt-2 space-y-0.5">
              <h3 className="text-xs sm:text-sm font-bold text-white line-clamp-2 group-hover:text-[#38bdf8] transition-colors">
                {tx(language, "Watch later", "Tonton Nanti")}
              </h3>
              <p className="text-[11px] text-slate-400">
                {tx(language, "Private", "Privat")} • {watchLaterVideosList.length}{' '}
                {tx(language, watchLaterVideosList.length === 1 ? 'video' : 'videos', 'video')}
              </p>
            </div>
          </div>
        </div>
      ) : videos.length === 0 ? (
        <div className="p-8 rounded-3xl bg-[#0c1220] border border-[#242e44] text-center space-y-3">
          <div className="flex justify-center">
            <TakoMascot expression="happy" size={88} interactive />
          </div>
          <p className="text-xs text-slate-400">
            {tx(language, "No videos in this collection yet.", "Belum ada video di koleksi ini.")}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-y-5">
          {videos.map((v) => (
            <VideoCard
              key={v.id}
              video={v}
              showDemoBadge={showDemoBadge}
              mobileRounded
              onClick={() => navigate(`/watch/${v.id}`)}
            />
          ))}
        </div>
      )}

      {/* Create Playlist Modal */}
      <Modal
        isOpen={createPlaylistOpen}
        onClose={() => setCreatePlaylistOpen(false)}
        title={tx(language, "New Playlist", "Buat Playlist Baru")}
        size="sm"
      >
        <form onSubmit={handleCreatePlaylistSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-300 block">
              {tx(language, "Playlist Title", "Judul Playlist")}
            </label>
            <input
              type="text"
              autoFocus
              value={newPlaylistTitle}
              onChange={(e) => setNewPlaylistTitle(e.target.value)}
              placeholder={tx(language, "Playlist name...", "Misal: Animasi Favorit...")}
              className="w-full px-3 py-2.5 rounded-xl bg-[#090e1a] border border-[#24324d] focus:border-[#38bdf8] text-xs sm:text-sm text-white outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-300 block">
              {tx(language, "Visibility", "Privasi")}
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { id: 'public', label: tx(language, "Public", "Publik") },
                  { id: 'unlisted', label: tx(language, "Unlisted", "Tidak Publik") },
                  { id: 'private', label: tx(language, "Private", "Privat") },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setNewPlaylistVisibility(opt.id)}
                  className={`py-2 px-2 rounded-xl border text-xs font-bold cursor-pointer ${
                    newPlaylistVisibility === opt.id
                      ? 'bg-[#19304d] border-[#38bdf8] text-[#38bdf8]'
                      : 'bg-[#090e1a] border-[#24324d] text-slate-300'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={() => setCreatePlaylistOpen(false)}
              className="px-4 py-2 rounded-xl text-xs font-bold text-slate-300 hover:bg-[#1a2438] cursor-pointer"
            >
              {tx(language, "Cancel", "Batal")}
            </button>
            <button
              type="submit"
              disabled={!newPlaylistTitle.trim()}
              className="px-4 py-2 rounded-xl bg-[#2596be] hover:bg-[#38bdf8] disabled:opacity-40 text-[#050811] text-xs font-black cursor-pointer"
            >
              {tx(language, "Create", "Buat")}
            </button>
          </div>
        </form>
      </Modal>

      {/* Playlist Detail Overlay */}
      <PlaylistDetailView
        isOpen={Boolean(activeDetailPlaylist)}
        playlist={activeDetailPlaylist}
        creatorName={currentUser?.displayName || (tx(language, "You", "Anda"))}
        creatorAvatar={currentUser?.avatarUrl}
        isOwner
        language={language}
        onClose={() => setActiveDetailPlaylist(null)}
        onPlayVideo={(vidId) => {
          setActiveDetailPlaylist(null);
          navigate(`/watch/${vidId}`);
        }}
        onPlaylistUpdated={load}
      />
    </div>
  );
};
