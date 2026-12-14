import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Clock, Download, Film, ListPlus, MoreVertical, Share2 } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { useToastStore } from '../../store/useToastStore';
import { useWindowedItems } from '../common/WindowedList';
import { PlaybackProgressBar } from '../video/PlaybackProgressBar';
import { PlaylistPickerModal } from '../video/PlaylistPickerModal';
import { toggleWatchLater } from '../../services/videoService';
import {
  AnimatedBackdrop,
  AnimatedBottomSheet,
} from '../common/MotionPrimitives';
import { soundManager } from '../../services/soundManager';
import {
  getCachedUserSettings,
  getNetworkEnvironmentInfo,
  resolveEffectiveDownloadQuality,
} from '../../services/settingsService';
import { enSeed, getLocaleUi, localizeRelativeTime, tx, txf, type LocaleBundle } from '../../i18n';

export interface BilibiliVideoItem {
  id: string;
  title: string;
  views: number;
  viewsFormatted: string;
  comments: number;
  commentsFormatted: string;
  date: string; // ISO date string for robust sorting: '2026-11-10'
  dateLabel: string; // e.g. '22 jam lalu', '10-28'
  duration: string; // e.g. '24:18'
  thumbnailUrl: string;
  isPopular?: boolean;
  isPublic: boolean;
}

// 10 Curated Demo Videos (Original KuroTube Anime & Studio Content)
export const DEMO_CHANNEL_VIDEOS: BilibiliVideoItem[] = [
  {
    id: 'bv1',
    title: 'KuroTube Animation Original — "Starlight Journey" Episode 01 [Official Release]',
    views: 342800,
    viewsFormatted: '342.8K',
    comments: 1420,
    commentsFormatted: '1.4K',
    date: '2026-11-10T14:00:00Z',
    dateLabel: '22 jam lalu',
    duration: '09:56',
    thumbnailUrl: './thumbnails/demo_vid_01.jpg',
    isPopular: true,
    isPublic: true,
  },
  {
    id: 'bv2',
    title: 'Cyber Sakura: The Awakening — Theme Song "Neo Tokyo Dream" (Official MV)',
    views: 521300,
    viewsFormatted: '521.3K',
    comments: 2890,
    commentsFormatted: '2.8K',
    date: '2026-11-05T09:30:00Z',
    dateLabel: '7 hari lalu',
    duration: '04:15',
    thumbnailUrl: './thumbnails/demo_vid_05.jpg',
    isPopular: true,
    isPublic: true,
  },
  {
    id: 'bv3',
    title: 'Behind The Scenes: How We Animated The Kuro Mascot 3D Intro Sequence',
    views: 98400,
    viewsFormatted: '98.4K',
    comments: 412,
    commentsFormatted: '412',
    date: '2026-10-28T16:00:00Z',
    dateLabel: '10-28',
    duration: '02:30',
    thumbnailUrl: './thumbnails/demo_vid_04.jpg',
    isPopular: false,
    isPublic: true,
  },
  {
    id: 'bv4',
    title: 'Tako\'s Midnight Kitchen — Cozy Lofi Beats & Rain Animation to Relax/Study',
    views: 745200,
    viewsFormatted: '745.2K',
    comments: 3120,
    commentsFormatted: '3.1K',
    date: '2026-10-20T12:00:00Z',
    dateLabel: '10-20',
    duration: '03:20',
    thumbnailUrl: './thumbnails/demo_vid_11.jpg',
    isPopular: true,
    isPublic: true,
  },
  {
    id: 'bv5',
    title: 'Episode 02: Shadow Syndicate — English & Indonesian Subtitle Preview',
    views: 182000,
    viewsFormatted: '182.0K',
    comments: 670,
    commentsFormatted: '670',
    date: '2026-10-12T10:15:00Z',
    dateLabel: '10-12',
    duration: '12:14',
    thumbnailUrl: './thumbnails/demo_vid_09.jpg',
    isPopular: false,
    isPublic: true,
  },
  {
    id: 'bv6',
    title: 'Hoshino Atelier Vlog #04: New Animation Rig Setup & Audio Recording Studio',
    views: 45600,
    viewsFormatted: '45.6K',
    comments: 185,
    commentsFormatted: '185',
    date: '2026-09-30T08:00:00Z',
    dateLabel: '09-30',
    duration: '10:53',
    thumbnailUrl: './thumbnails/demo_vid_ed.jpg',
    isPopular: false,
    isPublic: true,
  },
  {
    id: 'bv7',
    title: 'Project Phantom X: Teaser Trailer 01 — Coming Winter 2026 [4K 60FPS]',
    views: 890100,
    viewsFormatted: '890.1K',
    comments: 4560,
    commentsFormatted: '4.5K',
    date: '2026-09-15T18:00:00Z',
    dateLabel: '09-15',
    duration: '04:08',
    thumbnailUrl: './thumbnails/demo_vid_08.jpg',
    isPopular: true,
    isPublic: true,
  },
  {
    id: 'bv8',
    title: '[UNRELEASED DRAFT] Project Phantom X: Extended Fight Scene Layout Test',
    views: 3200,
    viewsFormatted: '3.2K',
    comments: 24,
    commentsFormatted: '24',
    date: '2026-11-11T20:00:00Z',
    dateLabel: 'Kemarin',
    duration: '00:46',
    thumbnailUrl: './thumbnails/demo_vid_06.jpg',
    isPopular: false,
    isPublic: false,
  },
  {
    id: 'bv9',
    title: '[CREATOR ONLY ARCHIVE] Hoshino Atelier Anniversary Live Stream RAW Recording',
    views: 12800,
    viewsFormatted: '12.8K',
    comments: 89,
    commentsFormatted: '89',
    date: '2026-08-20T11:00:00Z',
    dateLabel: '08-20',
    duration: '02:45',
    thumbnailUrl: './thumbnails/demo_vid_glacier.jpg',
    isPopular: false,
    isPublic: false,
  },
  {
    id: 'bv10',
    title: 'Classic Anime MV Remaster: "Neon Horizon" 2024 Retrospective Cut',
    views: 615400,
    viewsFormatted: '615.4K',
    comments: 1840,
    commentsFormatted: '1.8K',
    date: '2026-06-10T15:30:00Z',
    dateLabel: '06-10',
    duration: '01:55',
    thumbnailUrl: './thumbnails/demo_vid_10.jpg',
    isPopular: true,
    isPublic: true,
  },
];

type FilterTabKey = 'terbaru' | 'terpopuler' | 'terlama' | 'publik' | 'tidak_publik';

interface FilterTab {
  key: FilterTabKey;
  uiKey: keyof LocaleBundle['ui']['channelVideoFilters'];
  labelId: string;
  labelEn: string;
}

const FILTER_TABS: FilterTab[] = [
  { key: 'terbaru', uiKey: 'latest', labelId: 'Terbaru', labelEn: enSeed.ui.channelVideoFilters.latest },
  { key: 'terpopuler', uiKey: 'popular', labelId: 'Terpopuler', labelEn: enSeed.ui.channelVideoFilters.popular },
  { key: 'terlama', uiKey: 'oldest', labelId: 'Terlama', labelEn: enSeed.ui.channelVideoFilters.oldest },
  { key: 'publik', uiKey: 'public', labelId: 'Publik', labelEn: enSeed.ui.channelVideoFilters.public },
  { key: 'tidak_publik', uiKey: 'private', labelId: 'Tidak Publik', labelEn: enSeed.ui.channelVideoFilters.private },
];

export interface BilibiliVideoListProps {
  videos?: BilibiliVideoItem[];
  channelTitle?: string;
}

export const BilibiliVideoList: React.FC<BilibiliVideoListProps> = React.memo(({ videos, channelTitle }) => {
  const navigate = useNavigate();
  const language = useAppStore((s) => s.language);
  const addToast = useToastStore((s) => s.addToast);
  const [activeTab, setActiveTab] = useState<FilterTabKey>('terbaru');
  const [selectedVideoOptions, setSelectedVideoOptions] = useState<BilibiliVideoItem | null>(null);
  const [playlistVideoId, setPlaylistVideoId] = useState<string | null>(null);

  const handleSelectTab = useCallback(
    (nextTab: FilterTabKey) => {
      if (nextTab === activeTab) return;
      setActiveTab(nextTab);
    },
    [activeTab]
  );

  const sourceVideos = useMemo(
    () => (videos && videos.length > 0 ? videos : DEMO_CHANNEL_VIDEOS),
    [videos]
  );

  useEffect(() => {
    if (!selectedVideoOptions) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        soundManager.playCancel();
        setSelectedVideoOptions(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedVideoOptions]);

  // Sorting & Filtering Logic per user brief
  const displayedVideos = useMemo(() => {
    const list = [...sourceVideos];

    switch (activeTab) {
      case 'terbaru':
        return list.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

      case 'terpopuler':
        return list.sort((a, b) => b.views - a.views);

      case 'terlama':
        return list.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

      case 'publik':
        return list
          .filter((v) => v.isPublic)
          .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

      case 'tidak_publik':
        return list
          .filter((v) => !v.isPublic)
          .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

      default:
        return list;
    }
  }, [activeTab, sourceVideos]);

  const { visibleItems: visibleVideos, hasMore, sentinelRef } = useWindowedItems(displayedVideos, 8, 8);

  const handlePlayAll = useCallback(() => {
    if (displayedVideos.length > 0) {
      addToast(
        txf(language, "playingAllVideos", "Memutar semua ({displayedVideosCount} video)", { displayedVideosCount: displayedVideos.length }),
        'info'
      );
      navigate(`/watch/${displayedVideos[0].id}`);
    } else {
      addToast(tx(language, "No videos to play", "Tidak ada video untuk diputar"), 'info');
    }
  }, [displayedVideos, addToast, navigate, language]);

  const sortDescription = useMemo(() => {
    switch (activeTab) {
      case 'terbaru':
        return tx(language, "Newest releases", "Rilis terbaru");
      case 'terpopuler':
        return tx(language, "Most viewed", "Paling banyak ditonton");
      case 'terlama':
        return tx(language, "Oldest releases", "Rilis terlama");
      case 'publik':
        return tx(language, "Public videos", "Video publik");
      case 'tidak_publik':
        return tx(language, "Private videos", "Video privat");
    }
  }, [activeTab, language]);

  return (
    <div className="relative w-full text-slate-100 font-['KuroFont'] select-none">
      {/* 1. Horizontal Filter Slider (Tabs) */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 pt-1 border-b border-[#182030]/80">
        {FILTER_TABS.map((tab) => {
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              data-sfx="navigation"
              onClick={() => handleSelectTab(tab.key)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-colors duration-150 cursor-pointer border ${
                isActive
                  ? 'text-[#38bdf8] bg-[#2596be]/15 border-[#2596be]/60'
                  : 'bg-[#121824] border-[#1f283d] text-slate-400 hover:text-slate-200 hover:bg-[#182133]'
              }`}
            >
              <span>{getLocaleUi(language).channelVideoFilters[tab.uiKey]}</span>
            </button>
          );
        })}
      </div>

      {/* 2. Sub-Header Bar */}
      <div className="flex items-center justify-between py-3 px-0.5">
        <button
          type="button"
          data-sfx="navigation"
          onClick={handlePlayAll}
          className="inline-flex items-center gap-2 group cursor-pointer transition-colors duration-150"
        >
          <div className="w-5 h-5 rounded-full border-2 border-[#2596be] flex items-center justify-center text-[#2596be] group-hover:bg-[#2596be]/20 transition-colors duration-150 shrink-0">
            <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
              <polygon points="6 4 20 12 6 20 6 4" />
            </svg>
          </div>
          <span className="inline-flex items-baseline gap-1 text-xs leading-none">
            <span className="font-bold text-white group-hover:text-[#38bdf8] transition-colors">
              {tx(language, "Play All", "Putar Semua")}
            </span>
            <span className="text-slate-400 font-semibold tabular-nums">
              ({displayedVideos.length})
            </span>
          </span>
        </button>

        <div className="inline-flex items-center gap-1.5 text-xs leading-none text-slate-400">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-500 shrink-0">
            <line x1="4" y1="6" x2="20" y2="6" />
            <line x1="4" y1="12" x2="16" y2="12" />
            <line x1="4" y1="18" x2="11" y2="18" />
          </svg>
          <span className="text-xs font-medium text-slate-400 capitalize leading-none">
            {sortDescription}
          </span>
        </div>
      </div>

      {/* 3. Clean Bilibili-Style Video List Content */}
      <div key={activeTab} className="divide-y divide-[#182030]">
        {displayedVideos.length === 0 ? (
          <div className="text-center py-12 px-4 rounded-2xl bg-[#0f1422]/60 border border-[#1b253b]">
            <div className="w-12 h-12 rounded-2xl bg-[#161f33] border border-[#2596be]/30 text-[#38bdf8] flex items-center justify-center mx-auto mb-2.5">
              <Film className="w-5 h-5" strokeWidth={2.2} />
            </div>
            <h4 className="text-xs font-bold text-white">
              {tx(language, "No Videos", "Tidak Ada Video")}
            </h4>
            <p className="text-[11px] text-slate-400 mt-1">
              {txf(
                language,
                'channelNoVideosInCategory',
                'Tidak ada video yang ditemukan dalam kategori "{category}".',
                {
                  category: (() => {
                    const tabItem = FILTER_TABS.find((tab) => tab.key === activeTab);
                    return tabItem ? getLocaleUi(language).channelVideoFilters[tabItem.uiKey] : '';
                  })(),
                }
              )}
            </p>
          </div>
        ) : (
          <>
          {visibleVideos.map((video) => (
            <div
              key={video.id}
              data-sfx="navigation"
              onClick={() => {
                addToast(txf(language, "playing", "Memutar: {title}", { title: video.title }), 'info');
                navigate(`/watch/${video.id}`);
              }}
              className="flex gap-3 py-3 first:pt-1 group cursor-pointer items-center"
            >
              {/* Left: 16:9 Thumbnail with top-right Popular badge & bottom-right duration */}
              <div className="relative w-36 sm:w-44 aspect-video shrink-0">
                <img
                  src={video.thumbnailUrl}
                  alt={video.title}
                  loading="eager"
                  decoding="sync"
                  className="w-full h-full object-cover rounded-lg border border-[#1b253b] bg-[#0d1424] block"
                />

                {video.isPopular && video.isPublic && (
                  <div className="absolute top-1 right-1 bg-[#ec4899] text-white text-[9px] font-extrabold px-1.5 py-0.5 rounded tracking-tight leading-none">
                    {tx(language, "Popular", "Populer")}
                  </div>
                )}

                {!video.isPublic && (
                  <div className="absolute top-1 left-1 bg-amber-600/90 text-white text-[9px] font-extrabold px-1.5 py-0.5 rounded flex items-center gap-0.5 tracking-tight leading-none">
                    <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                    </svg>
                    <span>{tx(language, "Private", "Privat")}</span>
                  </div>
                )}

                <div className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-black/80 text-[10px] font-bold text-white tracking-wide tabular-nums leading-none">
                  {video.duration}
                </div>
                <PlaybackProgressBar videoId={video.id} />
              </div>

              {/* Right: Symmetrically spaced Title, Relative Date, View & Danmaku Counts + 3-dots */}
              <div className="flex-1 min-w-0 flex flex-col justify-center gap-1.5">
                <h4 className="text-xs sm:text-sm font-semibold text-white leading-snug line-clamp-2 group-hover:text-[#38bdf8] transition-colors">
                  {video.title}
                </h4>

                <div className="text-[11px] text-slate-400 font-medium leading-tight">
                  {localizeRelativeTime(video.dateLabel, language)}
                </div>

                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-4 text-[11px] text-slate-400 font-medium leading-none">
                    <div className="flex items-center gap-1" title={tx(language, "Views", "Tayangan")}>
                      <svg
                        width="13"
                        height="13"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="text-slate-400 group-hover:text-[#38bdf8] transition-colors shrink-0"
                      >
                        <rect x="2" y="5" width="20" height="14" rx="3" />
                        <polygon points="10 9 15 12 10 15 10 9" fill="currentColor" />
                      </svg>
                      <span className="tabular-nums">{video.viewsFormatted}</span>
                    </div>

                    <div className="flex items-center gap-1" title={tx(language, "Comments / Danmaku", "Komentar / Danmaku")}>
                      <svg
                        width="13"
                        height="13"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="text-slate-400 group-hover:text-[#38bdf8] transition-colors shrink-0"
                      >
                        <rect x="3" y="4" width="18" height="13" rx="2" />
                        <path d="M7 17v4l4-4h7" />
                        <line x1="7" y1="8" x2="17" y2="8" />
                        <line x1="7" y1="11" x2="13" y2="11" />
                      </svg>
                      <span className="tabular-nums">{video.commentsFormatted}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    data-sfx="regular"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedVideoOptions(video);
                    }}
                    className="kuro-press p-1 -mr-1 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-colors duration-150 shrink-0 cursor-pointer"
                    title={tx(language, "Video options", "Opsi video")}
                    aria-label={tx(language, "Video options", "Opsi video")}
                  >
                    <MoreVertical className="w-4 h-4" strokeWidth={2.2} />
                  </button>
                </div>
              </div>
            </div>
          ))}
          {hasMore && <div ref={sentinelRef} className="h-4 w-full" aria-hidden="true" />}
          </>
        )}
      </div>

      {/* Video Options Modal Sheet */}
      <AnimatePresence>
        {selectedVideoOptions && (
          <AnimatedBackdrop
            data-sfx="cancel"
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/82"
            onClick={() => setSelectedVideoOptions(null)}
          >
            <AnimatedBottomSheet
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm bg-[#121824] border border-[#212c40] rounded-t-3xl sm:rounded-3xl p-5 shadow-2xl relative"
            >
              <div className="w-10 h-1 bg-slate-700 rounded-full mx-auto mb-4 sm:hidden" />
              <h3 className="text-xs font-bold text-white line-clamp-1 mb-3">
                {selectedVideoOptions.title}
              </h3>

              <div className="space-y-1 text-xs font-semibold text-slate-200">
                <button
                  type="button"
                  data-sfx="none"
                  onClick={async () => {
                    const picked = selectedVideoOptions;
                    setSelectedVideoOptions(null);
                    try {
                      const added = await toggleWatchLater(picked.id);
                      if (added) {
                        soundManager.playToggleOn();
                      } else {
                        soundManager.playToggleOff();
                      }
                      addToast(
                        added
                          ? tx(language, "Saved to Watch Later", "Disimpan ke Tonton Nanti")
                          : tx(language, "Removed from Watch Later", "Dihapus dari Tonton Nanti"),
                        'success'
                      );
                    } catch {
                      soundManager.playToggleOn();
                      addToast(tx(language, "Added to Watch Later", "Ditambahkan ke Tonton Nanti"), 'success');
                    }
                  }}
                  className="w-full flex items-center gap-3 p-2.5 rounded-xl hover:bg-[#1a2334] text-left transition-colors cursor-pointer"
                >
                  <Clock className="w-4 h-4 text-slate-300 shrink-0" strokeWidth={2.2} />
                  <span>{tx(language, "Save to Watch Later", "Simpan ke Tonton Nanti")}</span>
                </button>
                <button
                  type="button"
                  data-sfx="none"
                  onClick={async () => {
                    const picked = selectedVideoOptions;
                    setSelectedVideoOptions(null);
                    const userSettings = getCachedUserSettings();
                    const net = getNetworkEnvironmentInfo();
                    const wifiOnly = Boolean(
                      userSettings.downloads.downloadOverWifiOnly ||
                        userSettings['data-saving'].onlyDownloadOverWifiOrUnrestricted
                    );
                    if (wifiOnly && net.isMeteredCellular) {
                      soundManager.playCancel();
                      addToast(
                        tx(language, "Download paused because \"Download over Wi-Fi only\" is enabled on cellular network.", "Unduhan ditahan karena mode \"Download lewat Wi-Fi saja\" aktif pada jaringan seluler."),
                        'warning'
                      );
                      return;
                    }
                    const effectivePx = resolveEffectiveDownloadQuality(userSettings);
                    let fileSizeBytes = 1310720;
                    try {
                      const res = await fetch('./KuropeningH.mp4');
                      if (res.ok) {
                        const blob = await res.blob();
                        if (blob.size > 0) fileSizeBytes = blob.size;
                      }
                    } catch {}
                    const mb = fileSizeBytes / (1024 * 1024);
                    const fileSizeFormatted = mb >= 1 ? `${mb.toFixed(1)} MB` : `${Math.max(1, Math.round(fileSizeBytes / 1024))} KB`;
                    try {
                      const raw = localStorage.getItem('kurotube_offline_downloads');
                      const list = raw ? JSON.parse(raw) : [];
                      const exists = list.some((item: any) => item.id === picked.id);
                      if (!exists) {
                        list.unshift({
                          id: picked.id,
                          title: picked.title,
                          channelName: channelTitle || 'Hoshino Atelier',
                          duration: picked.duration,
                          fileSizeBytes,
                          fileSizeFormatted,
                          quality: `${effectivePx}p`,
                          downloadDate: tx(language, "Today", "Hari ini"),
                          thumbnailUrl: picked.thumbnailUrl,
                          videoUrl: './KuropeningH.mp4',
                          category: 'original',
                        });
                        localStorage.setItem('kurotube_offline_downloads', JSON.stringify(list));
                        window.dispatchEvent(new CustomEvent('kurotube:downloads-updated'));
                      }
                    } catch (_) {}
                    soundManager.playConfirm();
                    addToast(
                      txf(language, "videoDownloadedPToOfflineCollection", "Video berhasil diunduh ({effectivePx}p) ke koleksi Offline!", { effectivePx }),
                      'success'
                    );
                  }}
                  className="w-full flex items-center gap-3 p-2.5 rounded-xl hover:bg-[#1a2334] text-left transition-colors text-cyan-300 cursor-pointer"
                >
                  <Download className="w-4 h-4 shrink-0" strokeWidth={2.2} />
                  <span>{tx(language, "Download Video (Save Offline)", "Download Video (Simpan Offline)")}</span>
                </button>
                <button
                  type="button"
                  data-sfx="regular"
                  onClick={() => {
                    const picked = selectedVideoOptions;
                    setSelectedVideoOptions(null);
                    setPlaylistVideoId(picked.id);
                  }}
                  className="w-full flex items-center gap-3 p-2.5 rounded-xl hover:bg-[#1a2334] text-left transition-colors cursor-pointer"
                >
                  <ListPlus className="w-4 h-4 text-indigo-300 shrink-0" strokeWidth={2.2} />
                  <span>{tx(language, "Add to Playlist", "Tambahkan ke Playlist")}</span>
                </button>
                <button
                  type="button"
                  data-sfx="confirm"
                  onClick={() => {
                    if (navigator.clipboard) {
                      navigator.clipboard.writeText(`${window.location.origin}/#/watch/${selectedVideoOptions.id}`);
                    }
                    addToast(tx(language, "Video link copied!", "Tautan video berhasil disalin!"), 'success');
                    setSelectedVideoOptions(null);
                  }}
                  className="w-full flex items-center gap-3 p-2.5 rounded-xl hover:bg-[#1a2334] text-left transition-colors cursor-pointer"
                >
                  <Share2 className="w-4 h-4 text-[#38bdf8] shrink-0" strokeWidth={2.2} />
                  <span>{tx(language, "Share Video Link", "Bagikan Tautan Video")}</span>
                </button>
              </div>

              <button
                type="button"
                data-sfx="cancel"
                onClick={() => setSelectedVideoOptions(null)}
                className="kuro-press w-full mt-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-300 transition-colors cursor-pointer"
              >
                {tx(language, "Close", "Tutup")}
              </button>
            </AnimatedBottomSheet>
          </AnimatedBackdrop>
        )}
      </AnimatePresence>

      <PlaylistPickerModal
        isOpen={Boolean(playlistVideoId)}
        videoId={playlistVideoId ?? ''}
        onClose={() => setPlaylistVideoId(null)}
      />
    </div>
  );
});
