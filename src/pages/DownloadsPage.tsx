import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { useWindowedItems } from '../components/common/WindowedList';
import { useToastStore } from '../store/useToastStore';
import { PlaybackProgressBar } from '../components/video/PlaybackProgressBar';
import { storageService } from '../services';
import { soundManager } from '../services/soundManager';
import {
  AnimatedBackdrop,
  AnimatedBottomSheet,
  AnimatedModalDialog,
  AnimatedTabContent,
} from '../components/common/MotionPrimitives';
import { Modal } from '../components/common/Overlays';
import { Button } from '../components/common/Button';
import { TakoMascot } from '../components/mascot/TakoMascot';
import {
  DeviceStorageSummary,
  getDeviceStorageSummary,
  getNetworkEnvironmentInfo,
  resolveEffectiveDownloadQuality,
  useSettingsState,
} from '../services/settingsService';
import { enSeed, localizeRelativeTime, useT } from '../i18n';

export interface OfflineVideoItem {
  id: string;
  title: string;
  channelName: string;
  duration: string;
  fileSizeBytes: number;
  fileSizeFormatted: string;
  quality: string;
  downloadDate: string;
  thumbnailUrl: string;
  videoUrl?: string;
  category: 'anime' | 'mv' | 'original';
}

const INITIAL_OFFLINE_VIDEOS: OfflineVideoItem[] = [
  {
    id: 'h2',
    title: 'Big Buck Bunny 4K 60FPS — Edisi Studio Renderworks',
    channelName: 'Kagero Renderworks',
    duration: '09:56',
    fileSizeBytes: 1310720,
    fileSizeFormatted: '1.3 MB',
    quality: '1080p 60FPS',
    downloadDate: 'Kemarin',
    thumbnailUrl: './thumbnails/demo_vid_01.jpg',
    videoUrl: './KuropeningH.mp4',
    category: 'anime',
  },
  {
    id: 'bv1',
    title: 'Sintel 4K Master — Film Pendek Fantasi Terbuka',
    channelName: 'Kagero Renderworks',
    duration: '14:48',
    fileSizeBytes: 1310720,
    fileSizeFormatted: '1.3 MB',
    quality: '1080p 60FPS',
    downloadDate: '3 hari lalu',
    thumbnailUrl: './thumbnails/demo_vid_03.jpg',
    videoUrl: './KuropeningH.mp4',
    category: 'original',
  },
  {
    id: 'bv2',
    title: 'Hibiki Soundcraft — Konser Simfoni Studio Master HD',
    channelName: 'Hibiki Soundcraft',
    duration: '04:15',
    fileSizeBytes: 1310720,
    fileSizeFormatted: '1.3 MB',
    quality: '1080p',
    downloadDate: '5 hari lalu',
    thumbnailUrl: './thumbnails/demo_vid_05.jpg',
    videoUrl: './KuropeningH.mp4',
    category: 'mv',
  },
  {
    id: 'bv4',
    title: 'Suasana Senja & Rekaman Musik Akustik Studio',
    channelName: 'Hibiki Soundcraft',
    duration: '03:20',
    fileSizeBytes: 1310720,
    fileSizeFormatted: '1.3 MB',
    quality: '720p',
    downloadDate: 'Minggu lalu',
    thumbnailUrl: './thumbnails/demo_vid_11.jpg',
    videoUrl: './KuropeningH.mp4',
    category: 'original',
  },
  {
    id: 'bv7',
    title: 'Tur Stasiun Luar Angkasa ISS Ultra HD [4K 50FPS]',
    channelName: 'Orbital Atlas Media',
    duration: '04:08',
    fileSizeBytes: 1310720,
    fileSizeFormatted: '1.3 MB',
    quality: '1080p 50FPS',
    downloadDate: '2 minggu lalu',
    thumbnailUrl: './thumbnails/demo_vid_08.jpg',
    videoUrl: './KuropeningH.mp4',
    category: 'original',
  },
  {
    id: 'bv10',
    title: 'Oceans & Twilight Shores — Visual Relaksasi HD',
    channelName: 'Pelagic & Polar',
    duration: '01:55',
    fileSizeBytes: 1310720,
    fileSizeFormatted: '1.3 MB',
    quality: '1080p',
    downloadDate: 'Bulan lalu',
    thumbnailUrl: './thumbnails/demo_vid_10.jpg',
    videoUrl: './KuropeningH.mp4',
    category: 'mv',
  },
];

const DOWNLOAD_FILTER_TABS = [
  { id: 'all' as const, labelId: 'Semua', labelEn: enSeed.ui.downloadFilterTabs.all },
  { id: 'anime' as const, labelId: 'Anime', labelEn: enSeed.ui.downloadFilterTabs.anime },
  { id: 'original' as const, labelId: 'Original', labelEn: enSeed.ui.downloadFilterTabs.original },
  { id: 'mv' as const, labelId: 'MV & Musik', labelEn: enSeed.ui.downloadFilterTabs.mv },
];

const STORAGE_KEY = 'kurotube_offline_downloads';
const FALLBACK_THUMB = './thumbnails/demo_vid_01.jpg';

const DownloadsPageInner: React.FC = () => {
  const navigate = useNavigate();
  const addToast = useToastStore((s) => s.addToast);
  const { language, t, tf } = useT();

  const [videos, setVideos] = useState<OfflineVideoItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved !== null) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore storage error
    }
    return INITIAL_OFFLINE_VIDEOS;
  });

  const [wifiDownloadNotice, setWifiDownloadNotice] = useState('');

  const { settings: userSettings } = useSettingsState();
  const effectiveDownloadPx = useMemo(
    () => resolveEffectiveDownloadQuality(userSettings),
    [userSettings]
  );
  const [storageSummary, setStorageSummary] = useState<DeviceStorageSummary | null>(null);
  const [confirmClearAllOpen, setConfirmClearAllOpen] = useState(false);

  const [filterCategory, setFilterCategory] = useState<'all' | 'anime' | 'mv' | 'original'>('all');
  const [tabDir, setTabDir] = useState<'next' | 'prev'>('next');
  const [selectedVideoOptions, setSelectedVideoOptions] = useState<OfflineVideoItem | null>(null);
  const [detailsModalVideo, setDetailsModalVideo] = useState<OfflineVideoItem | null>(null);

  useEffect(() => {
    getDeviceStorageSummary().then(setStorageSummary).catch(() => {});
    const onDownloadsUpdated = () => {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed)) setVideos(parsed);
        } else {
          setVideos([]);
        }
      } catch {}
      getDeviceStorageSummary().then(setStorageSummary).catch(() => {});
    };
    window.addEventListener('kurotube:downloads-updated', onDownloadsUpdated);
    return () => window.removeEventListener('kurotube:downloads-updated', onDownloadsUpdated);
  }, []);

  const handleSelectDownloadCategory = useCallback(
    (nextCat: 'all' | 'anime' | 'mv' | 'original') => {
      const prevIdx = DOWNLOAD_FILTER_TABS.findIndex((t) => t.id === filterCategory);
      const nextIdx = DOWNLOAD_FILTER_TABS.findIndex((t) => t.id === nextCat);
      setTabDir(nextIdx >= prevIdx ? 'next' : 'prev');
      setFilterCategory(nextCat);
    },
    [filterCategory]
  );

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(videos));
    } catch {
      // ignore quota error
    }
  }, [videos]);

  useEffect(() => {
    if (!selectedVideoOptions && !detailsModalVideo) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        soundManager.playCancel();
        setSelectedVideoOptions(null);
        setDetailsModalVideo(null);
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [selectedVideoOptions, detailsModalVideo]);

  const totalUsedBytes = useMemo(
    () => videos.reduce((acc, v) => acc + (v?.fileSizeBytes || 0), 0),
    [videos]
  );

  const totalUsedFormatted = useMemo(() => {
    const mb = totalUsedBytes / (1024 * 1024);
    if (mb >= 1024) {
      return `${(mb / 1024).toFixed(2)} GB`;
    }
    if (mb >= 10) {
      return `${Math.round(mb)} MB`;
    }
    if (mb >= 0.1) {
      return `${mb.toFixed(1)} MB`;
    }
    return `${Math.round(totalUsedBytes / 1024)} KB`;
  }, [totalUsedBytes]);

  const filteredVideos = useMemo(() => {
    if (filterCategory === 'all') return videos;
    return videos.filter((v) => v.category === filterCategory);
  }, [videos, filterCategory]);

  const { visibleItems: visibleVideos, hasMore, sentinelRef } = useWindowedItems(
    filteredVideos,
    12,
    12
  );

  const handleBack = useCallback(() => navigate(-1), [navigate]);

  const handleDeleteVideo = useCallback(
    (id: string, title: string) => {
      setVideos((prev) => prev.filter((v) => v.id !== id));
      storageService.deleteBlob(`/offline/${id}`).catch(() => {});
      addToast(
        tf("removedFromOfflineStorage", "\"{title}\" berhasil dihapus dari memori offline", { title }),
        'info'
      );
      setSelectedVideoOptions(null);
    },
    [addToast, t]
  );

  const confirmDeleteAllDownloads = useCallback(() => {
    setVideos([]);
    storageService.deleteBlobsByPrefix('/offline/').catch(() => {});
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('kurotube:downloads-updated'));
    }
    soundManager.playCancel();
    setConfirmClearAllOpen(false);
    addToast(t('All offline videos removed', 'Seluruh video offline telah dihapus'), 'info');
  }, [addToast, t]);

  const handleResetDemo = useCallback(() => {
    setVideos(INITIAL_OFFLINE_VIDEOS);
    addToast(t('Offline demo downloads restored', 'Koleksi video download offline berhasil dipulihkan'), 'success');
  }, [addToast, t]);

  const handlePlayVideo = useCallback(
    (video: OfflineVideoItem) => {
      addToast(`${t('Playing offline', 'Memutar offline')}: ${video.title}`, 'success');
      navigate(`/watch/${video.id}`);
    },
    [addToast, navigate, t]
  );

  const handlePlayAll = useCallback(() => {
    if (filteredVideos.length > 0) {
      addToast(
        tf("playingAllOfflineVideosVideos", "Memutar semua video offline ({filteredVideosCount} video)", { filteredVideosCount: filteredVideos.length }),
        'info'
      );
      navigate(`/watch/${filteredVideos[0].id}`);
    } else {
      addToast(t('No offline videos to play', 'Tidak ada video offline untuk diputar'), 'info');
    }
  }, [filteredVideos, addToast, navigate, t]);

  const storagePercent = useMemo(
    () => Math.min(100, Math.max(8, (totalUsedBytes / (5 * 1024 * 1024 * 1024)) * 100)),
    [totalUsedBytes]
  );

  return (
    <div className="min-h-screen w-full min-w-0 bg-[#00040C] text-slate-100 font-['KuroFont'] pb-28 select-none overflow-x-hidden">
      {/* Top Header App Bar (no backdrop-blur overdraw) */}
      <div className="sticky top-0 z-30 flex items-center justify-between px-3 py-2.5 bg-[#00040C]/95 border-b border-[#1b2233]">
        <div className="flex items-center gap-2">
          <button
            data-sfx="navigation"
            onClick={handleBack}
            className="kuro-press p-1.5 rounded-full hover:bg-white/10 transition-colors text-slate-200 cursor-pointer"
            aria-label={t('Back', 'Kembali')}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
          </button>
          <div className="flex items-center gap-2">
            <h1 className="text-base sm:text-lg font-black text-white">{t('Downloads', 'Hasil Download')}</h1>
          </div>
        </div>
      </div>

      <div className="w-full min-w-0 max-w-lg mx-auto px-3 pt-3">
        {/* Offline Status & Storage Card */}
        <div className="p-4 rounded-2xl bg-gradient-to-r from-[#0d1527] to-[#0a101f] border border-[#1d2942] shadow-lg mb-4">
          <div className="flex items-center justify-between gap-3">
            <div className="w-9 h-9 rounded-xl bg-cyan-500/15 border border-cyan-500/30 text-cyan-400 flex items-center justify-center shrink-0">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
            </div>

            <div className="flex-1 min-w-0">
              <div className="w-full h-2.5 rounded-full bg-[#141b2c] overflow-hidden p-[1px] border border-[#212c44]">
                <div
                  className="h-full w-full origin-left rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 shadow-[0_0_8px_rgba(0,229,255,0.4)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{ transform: `scaleX(${Math.max(0, Math.min(1, storagePercent / 100))})` }}
                />
              </div>
              <div className="flex justify-between items-center text-[10px] text-slate-400 mt-1.5 font-medium flex-wrap gap-1">
                <span>{t('Target Quality', 'Target Resolusi')}: {effectiveDownloadPx}p</span>
                <span>
                  {userSettings.downloads.downloadOverWifiOnly || userSettings['data-saving'].onlyDownloadOverWifiOrUnrestricted
                    ? t('Wi-Fi Only On', 'Hanya Wi-Fi Aktif')
                    : t('Wi-Fi & Cellular', 'Wi-Fi & Seluler')}{' '}
                  • {userSettings.device.useSdCard && storageSummary?.hasSdCard ? 'SD Card' : 'Internal'}
                </span>
              </div>
            </div>

            <span className="text-[10px] font-bold px-2.5 py-1.5 rounded-lg bg-[#162238] border border-[#233555] text-slate-200 shrink-0 tabular-nums">
              {storageSummary
                ? `${(storageSummary.internalFreeBytes / (1024 * 1024 * 1024)).toFixed(1)} GB ${t('Free', 'Bebas')}`
                : `42.4 GB ${t('Free', 'Bebas')}`}
            </span>
          </div>

          <div className="hidden">
          </div>

          <div className="mt-3 pt-3 border-t border-[#172238] flex items-center justify-between gap-2 text-[11px] text-slate-300">
            <div className="flex items-center gap-2 min-w-0">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-cyan-400 shrink-0">
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
              </svg>
              <span>
                {t(
                  'Videos below can be played anytime without internet connection or mobile data.',
                  'Video di bawah dapat diputar kapan saja tanpa koneksi internet atau kuota.'
                )}
              </span>
            </div>
            <button
              type="button"
              onClick={() => navigate('/settings/downloads')}
              className="text-[#38bdf8] font-bold hover:underline shrink-0 cursor-pointer"
            >
              {t('Manage', 'Atur')}
            </button>
          </div>
        </div>

        {/* Action Dock: Play All + Filter Chips */}
        <div className="flex items-center justify-between gap-2 mb-3 flex-wrap">
          <button
            data-sfx="navigation"
            onClick={handlePlayAll}
            disabled={filteredVideos.length === 0}
            className={`kuro-press py-2 px-3.5 rounded-xl font-black text-xs flex items-center gap-2 transition-colors cursor-pointer ${
              filteredVideos.length > 0
                ? 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white shadow-md shadow-cyan-500/20'
                : 'bg-slate-800 text-slate-500 cursor-not-allowed'
            }`}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
              <polygon points="6 4 20 12 6 20 6 4" />
            </svg>
            <span>{t('Play All', 'Putar Semua')} ({filteredVideos.length})</span>
          </button>

          <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none py-1">
            {DOWNLOAD_FILTER_TABS.map((tab) => {
              const isActive = filterCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  data-sfx="regular"
                  onClick={() => handleSelectDownloadCategory(tab.id)}
                  className={`kuro-press relative px-3 py-1.5 rounded-lg text-xs font-bold transition-colors duration-150 cursor-pointer whitespace-nowrap border ${
                    isActive
                      ? 'border-cyan-500/60 text-cyan-300'
                      : 'bg-[#121929] border-[#1c263d] text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute inset-0 rounded-lg bg-cyan-500/20 transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'
                    }`}
                  />
                  <span className="relative z-10">{t(tab.labelEn, tab.labelId)}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Video List */}
        <AnimatedTabContent tabKey={filterCategory} direction={tabDir === 'next' ? 1 : -1}>
        {filteredVideos.length === 0 ? (
          <div className="text-center py-12 px-4 rounded-2xl bg-[#0c1220]/60 border border-[#1a2338] my-4">
            <div className="flex justify-center mb-3">
              <TakoMascot expression="thinking" size={88} interactive />
            </div>
            <h3 className="text-sm font-bold text-white">{t('No Downloaded Videos Yet', 'Belum Ada Video Download')}</h3>
            <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
              {filterCategory === 'all'
                ? t(
                    'All offline videos were removed. Download your favorite videos to watch without mobile data.',
                    'Semua video offline telah dihapus. Unduh video anime favorit Anda untuk menonton tanpa kuota.'
                  )
                : t(`No videos in the "${filterCategory}" category.`, `Tidak ada video dalam kategori "${filterCategory}".`)}
            </p>
            <button
              data-sfx="confirm"
              onClick={handleResetDemo}
              className="kuro-press mt-4 py-2 px-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-xs font-bold shadow-lg shadow-cyan-500/20 transition-colors cursor-pointer"
            >
              {t('Restore Offline Demo Collection', 'Pulihkan Koleksi Demo Offline')}
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {visibleVideos.map((video) => (
              <div
                key={video.id}
                data-sfx="navigation"
                onClick={() => handlePlayVideo(video)}
                className="kuro-row-item flex gap-3 p-2.5 rounded-2xl bg-[#0e1526]/80 hover:bg-[#131d33] border border-[#1b253c] hover:border-cyan-500/30 transition-colors cursor-pointer group"
              >
                <div className="relative w-32 aspect-video rounded-xl overflow-hidden bg-slate-900 shrink-0 border border-[#1f2b44]">
                  <img
                    src={video.thumbnailUrl}
                    alt={video.title}
                    loading="lazy"
                    decoding="async"
                    onError={(e) => {
                      e.currentTarget.src = FALLBACK_THUMB;
                    }}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />

                  <div className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-black/80 text-[10px] font-bold text-white">
                    {video.duration}
                  </div>
                  <PlaybackProgressBar videoId={video.id} />
                </div>

                <div className="flex-1 min-w-0 flex items-start justify-between gap-1 pt-0.5">
                  <div className="min-w-0 flex-1">
                    <h3 className="text-xs sm:text-sm font-bold text-white leading-snug line-clamp-2 group-hover:text-cyan-300 transition-colors">
                      {video.title}
                    </h3>

                    <p className="text-[11px] text-slate-400 mt-1 font-medium truncate">
                      {video.channelName}
                    </p>

                    <div className="flex items-center gap-2 text-[10px] text-slate-400 mt-1.5 flex-wrap">
                      <span className="px-1.5 py-0.5 rounded bg-[#162035] border border-[#22304d] text-cyan-300 font-bold">
                        {video.quality}
                      </span>
                      <span>•</span>
                      <span>{localizeRelativeTime(video.downloadDate, language)}</span>
                    </div>
                  </div>

                  <button
                    data-sfx="confirm"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedVideoOptions(video);
                    }}
                    className="kuro-press p-1.5 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-colors shrink-0 cursor-pointer"
                    title={t('Offline video options', 'Opsi video offline')}
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                      <circle cx="12" cy="12" r="1.5" fill="currentColor" />
                      <circle cx="12" cy="5" r="1.5" fill="currentColor" />
                      <circle cx="12" cy="19" r="1.5" fill="currentColor" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
            {hasMore && (
              <div ref={sentinelRef} className="h-8 flex items-center justify-center text-xs text-slate-500">
                {t('Loading more downloaded videos...', 'Memuat video download lainnya...')}
              </div>
            )}
          </div>
        )}
        </AnimatedTabContent>

        {/* S09-03 Recommended Downloads */}
        {userSettings.downloads.recommendedDownloads && (() => {
          const existingIds = new Set(videos.map((v) => v.id));
          const recommendedPool = INITIAL_OFFLINE_VIDEOS.filter((v) => !existingIds.has(v.id)).slice(0, 3);
          if (recommendedPool.length === 0) return null;
          const wifiOnlyActive = Boolean(
            userSettings.downloads.downloadOverWifiOnly ||
              userSettings['data-saving'].onlyDownloadOverWifiOrUnrestricted
          );
          return (
            <section
              data-testid="recommended_downloads_section"
              className="mt-6 rounded-2xl border border-[#1d2942] bg-[#0b1120] p-4 space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h2 className="text-xs font-black text-white">{t('Smart Recommended Downloads', 'Download Rekomendasi Cerdas')}</h2>
                  <p className="text-[11px] text-slate-400">
                    {tf("offlineSuggestionsMatchingYourQualityPreference", "Saran tontonan offline sesuai preferensi kualitas ({effectiveDownloadPx}p)", { effectiveDownloadPx })}
                  </p>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-cyan-500/15 border border-cyan-500/35 text-cyan-300">
                  S09-03
                </span>
              </div>

              {wifiDownloadNotice && (
                <div
                  role="alert"
                  className="rounded-xl border border-amber-500/40 bg-amber-500/15 px-3 py-2 text-[11px] text-amber-200"
                >
                  {wifiDownloadNotice}
                </div>
              )}

              <div className="space-y-2.5">
                {recommendedPool.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-3 p-2.5 rounded-xl bg-[#10182b] border border-[#1d2842]"
                  >
                    <img
                      src={item.thumbnailUrl}
                      alt={item.title}
                      className="w-20 aspect-video rounded-lg object-cover shrink-0 border border-[#24324d]"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-bold text-white line-clamp-1">{item.title}</div>
                      <div className="text-[11px] text-slate-400 truncate">
                        {item.channelName} • {effectiveDownloadPx}p
                      </div>
                    </div>
                    <button
                      type="button"
                      data-sfx="confirm"
                      onClick={() => {
                        const net = getNetworkEnvironmentInfo();
                        if (wifiOnlyActive && net.isMeteredCellular) {
                          const msg = t(
                            'Download paused because "Download over Wi-Fi only" is enabled on a cellular connection.',
                            'Unduhan ditahan karena "Download lewat Wi-Fi saja" aktif dan jaringan saat ini seluler.'
                          );
                          setWifiDownloadNotice(msg);
                          addToast(msg, 'warning');
                          return;
                        }
                        setWifiDownloadNotice('');
                        const added: OfflineVideoItem = {
                          ...item,
                          quality: `${effectiveDownloadPx}p`,
                          downloadDate: t('Just now', 'Baru saja'),
                        };
                        setVideos((prev) => [added, ...prev.filter((v) => v.id !== added.id)]);
                        window.dispatchEvent(new CustomEvent('kurotube:downloads-updated'));
                        soundManager.playConfirm();
                      }}
                      className="min-h-[40px] px-3 rounded-xl bg-[#2596be] hover:bg-[#38bdf8] text-[#050811] text-xs font-bold shrink-0 cursor-pointer"
                    >
                      {t('Save', 'Simpan')}
                    </button>
                  </div>
                ))}
              </div>
            </section>
          );
        })()}
      </div>

      {/* Video Options Bottom Sheet */}
      <AnimatePresence>
        {selectedVideoOptions && (
          <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
            <AnimatedBackdrop
              data-sfx="cancel"
              className="fixed inset-0 bg-black/80"
              onClick={() => setSelectedVideoOptions(null)}
            />
            <AnimatedBottomSheet
              ariaLabel={selectedVideoOptions.title}
              onClick={(e) => e.stopPropagation()}
              className="relative z-10 w-full max-w-sm bg-[#111726] border border-[#1f2b42] rounded-t-3xl sm:rounded-3xl p-5 shadow-2xl"
            >
              <div className="w-10 h-1 bg-slate-700 rounded-full mx-auto mb-4 sm:hidden" />
              <h3 className="text-xs font-bold text-white line-clamp-1 mb-3">
                {selectedVideoOptions.title}
              </h3>

              <div className="space-y-1 text-xs font-semibold text-slate-200">
                <button
                  data-sfx="navigation"
                  onClick={() => {
                    handlePlayVideo(selectedVideoOptions);
                    setSelectedVideoOptions(null);
                  }}
                  className="kuro-press w-full flex items-center gap-3 p-2.5 rounded-xl hover:bg-[#192338] text-left transition-colors text-cyan-300 cursor-pointer"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <polygon points="6 4 20 12 6 20 6 4" />
                  </svg>
                  <span>{t('Play Offline Video', 'Putar Video Offline')}</span>
                </button>

                <button
                  data-sfx="confirm"
                  onClick={() => {
                    setDetailsModalVideo(selectedVideoOptions);
                    setSelectedVideoOptions(null);
                  }}
                  className="kuro-press w-full flex items-center gap-3 p-2.5 rounded-xl hover:bg-[#192338] text-left transition-colors cursor-pointer"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="16" x2="12" y2="12" />
                    <line x1="12" y1="8" x2="12.01" y2="8" />
                  </svg>
                  <span>{t('Offline File Details', 'Rincian Berkas Offline')}</span>
                </button>

                <button
                  data-sfx="cancel"
                  onClick={() => {
                    handleDeleteVideo(selectedVideoOptions.id, selectedVideoOptions.title);
                  }}
                  className="kuro-press w-full flex items-center gap-3 p-2.5 rounded-xl hover:bg-rose-950/40 text-rose-400 text-left transition-colors cursor-pointer"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="3 6 5 6 21 6" />
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                  </svg>
                  <span>{t('Remove from Offline Storage', 'Hapus dari Penyimpanan Offline')}</span>
                </button>
              </div>

              <button
                data-sfx="cancel"
                onClick={() => setSelectedVideoOptions(null)}
                className="kuro-press w-full mt-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-300 cursor-pointer"
              >
                {t('Close', 'Tutup')}
              </button>
            </AnimatedBottomSheet>
          </div>
        )}
      </AnimatePresence>

      {/* Video Details Modal */}
      <AnimatePresence>
        {detailsModalVideo && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <AnimatedBackdrop
              data-sfx="cancel"
              className="fixed inset-0 bg-black/85"
              onClick={() => setDetailsModalVideo(null)}
            />
            <AnimatedModalDialog
              ariaLabel={t('Offline File Details', 'Rincian Berkas Offline')}
              onClick={(e) => e.stopPropagation()}
              className="relative z-10 w-full max-w-sm bg-[#111726] border border-[#202d46] rounded-2xl p-5 shadow-2xl"
            >
              <h3 className="text-sm font-bold text-white mb-3">{t('Offline File Details', 'Rincian Berkas Offline')}</h3>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between py-1.5 border-b border-[#1b263b]">
                  <span className="text-slate-400">{t('Title', 'Judul')}</span>
                  <span className="text-white font-semibold line-clamp-1 max-w-[180px]">{detailsModalVideo.title}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-[#1b263b]">
                  <span className="text-slate-400">{t('File Size', 'Ukuran Berkas')}</span>
                  <span className="text-cyan-300 font-bold">{detailsModalVideo.fileSizeFormatted}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-[#1b263b]">
                  <span className="text-slate-400">{t('Resolution', 'Resolusi')}</span>
                  <span className="text-white font-semibold">{detailsModalVideo.quality}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-[#1b263b]">
                  <span className="text-slate-400">{t('Format & Codec', 'Format & Codec')}</span>
                  <span className="text-white font-semibold">MP4 (AVC / AAC)</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-[#1b263b]">
                  <span className="text-slate-400">{t('Downloaded', 'Waktu Download')}</span>
                  <span className="text-white font-semibold">{localizeRelativeTime(detailsModalVideo.downloadDate, language)}</span>
                </div>
                <div className="flex justify-between py-1.5">
                  <span className="text-slate-400">{t('Storage', 'Penyimpanan')}</span>
                  <span className="text-emerald-400 font-semibold">{t('Internal App Storage', 'Penyimpanan Internal Aplikasi')}</span>
                </div>
              </div>

              <button
                data-sfx="cancel"
                onClick={() => setDetailsModalVideo(null)}
                className="kuro-press w-full mt-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs cursor-pointer shadow-md"
              >
                {t('Done', 'Selesai')}
              </button>
            </AnimatedModalDialog>
          </div>
        )}
      </AnimatePresence>
      {/* Accessible Delete All Downloads Confirmation (S09-05, focuses No/Cancel by default) */}
      <Modal
        isOpen={confirmClearAllOpen}
        onClose={() => setConfirmClearAllOpen(false)}
        title={t('Delete all downloaded videos?', 'Hapus semua hasil unduhan?')}
      >
        <div className="space-y-4 text-xs text-slate-200">
          <p className="leading-relaxed">
            {tf("allOfflineVideosWillBeRemoved", "Semua {videosCount} video offline ({totalUsedFormatted}) akan dihapus dari penyimpanan lokal perangkat ini.", { videosCount: videos.length, totalUsedFormatted })}
          </p>
          <div className="flex justify-end gap-2">
            <Button
              variant="secondary"
              size="sm"
              autoFocus
              onClick={() => setConfirmClearAllOpen(false)}
            >
              {t('No', 'Tidak')}
            </Button>
            <Button variant="danger" size="sm" onClick={confirmDeleteAllDownloads}>
              {t('Yes, Delete All', 'Ya, Hapus Semua')}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export const DownloadsPage = React.memo(DownloadsPageInner);
