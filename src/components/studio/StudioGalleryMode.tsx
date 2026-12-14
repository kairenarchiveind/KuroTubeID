import React, { useMemo, useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import {
  Check,
  ChevronDown,
  Film,
  FolderOpen,
  LayoutGrid,
  Loader2,
  SlidersHorizontal,
  Upload,
  X,
} from 'lucide-react';
import { VideoDoc } from '../../types';
import { AuthUser, storageService } from '../../services';
import { createStudioVideoFromUpload } from '../../services/studioService';
import {
  extractVideoMetadataAndCandidates,
  formatDurationSec,
  generateSeekSpriteSheet,
  validateVideoFile,
} from '../../utils/mediaProcessor';
import { useToastStore } from '../../store/useToastStore';
import { useMediaUrl } from '../../hooks/useMediaUrl';
import { AnimatedFade, AnimatedPopover, AnimatedTabContent } from '../common/MotionPrimitives';
import { soundManager } from '../../services/soundManager';
import { enSeed, getLocaleUi, useT } from '../../i18n';

export type StudioHubSection = 'upload' | 'content' | 'analytics' | 'premiere' | 'appeals';

interface BundledGalleryClip {
  id: string;
  title: string;
  titleEn: string;
  thumbnailUrl: string;
  videoUrl: string;
  durationSec: number;
  durationFormatted: string;
  width: number;
  height: number;
  type: 'video' | 'short';
  album: 'video' | 'shorts' | 'koleksi';
  zone: string;
}

const BUNDLED_STUDIO_CLIPS: BundledGalleryClip[] = [
  {
    id: 'clip_spring_opener',
    title: 'Opening Sinematik KuroTube Horizontal',
    titleEn: enSeed.ui.studioGalleryClips.clip_spring_opener,
    thumbnailUrl: './thumbnails/demo_vid_06.jpg',
    videoUrl: './KuropeningH.mp4',
    durationSec: 7,
    durationFormatted: '0:07',
    width: 1280,
    height: 720,
    type: 'video',
    album: 'video',
    zone: 'anime',
  },
  {
    id: 'clip_synth_session',
    title: 'Rekaman Synth & Audio Live Studio',
    titleEn: enSeed.ui.studioGalleryClips.clip_synth_session,
    thumbnailUrl: './thumbnails/demo_vid_05.jpg',
    videoUrl: './KuropeningH.mp4',
    durationSec: 25,
    durationFormatted: '0:25',
    width: 1280,
    height: 720,
    type: 'video',
    album: 'video',
    zone: 'music',
  },
  {
    id: 'clip_elephants_reel',
    title: 'Reel Animasi Mecha & Render 3D',
    titleEn: enSeed.ui.studioGalleryClips.clip_elephants_reel,
    thumbnailUrl: './thumbnails/demo_vid_14.jpg',
    videoUrl: './KuropeningH.mp4',
    durationSec: 122,
    durationFormatted: '2:02',
    width: 1920,
    height: 1080,
    type: 'video',
    album: 'video',
    zone: 'anime',
  },
  {
    id: 'clip_sakura_concert',
    title: 'Highlight Festival Malam Kuro Matsuri',
    titleEn: enSeed.ui.studioGalleryClips.clip_sakura_concert,
    thumbnailUrl: './thumbnails/banner_2.jpg',
    videoUrl: './KuropeningH.mp4',
    durationSec: 122,
    durationFormatted: '2:02',
    width: 1920,
    height: 1080,
    type: 'video',
    album: 'koleksi',
    zone: 'music',
  },
  {
    id: 'clip_glacier_expedition',
    title: 'Dokumenter Laut & Kutub Utara',
    titleEn: enSeed.ui.studioGalleryClips.clip_glacier_expedition,
    thumbnailUrl: './thumbnails/demo_vid_glacier.jpg',
    videoUrl: './KuropeningH.mp4',
    durationSec: 64,
    durationFormatted: '1:04',
    width: 1920,
    height: 1080,
    type: 'video',
    album: 'video',
    zone: 'documentary',
  },
  {
    id: 'clip_vertical_short',
    title: 'Klip Vertikal KuroTube Shorts',
    titleEn: enSeed.ui.studioGalleryClips.clip_vertical_short,
    thumbnailUrl: './thumbnails/demo_short_01.jpg',
    videoUrl: './KuropeningV.mp4',
    durationSec: 6,
    durationFormatted: '0:06',
    width: 720,
    height: 1280,
    type: 'short',
    album: 'shorts',
    zone: 'gaming',
  },
  {
    id: 'clip_moon_tycho',
    title: 'Timelapse Kawah Bulan Tycho HD',
    titleEn: enSeed.ui.studioGalleryClips.clip_moon_tycho,
    thumbnailUrl: './thumbnails/demo_vid_11.jpg',
    videoUrl: './KuropeningH.mp4',
    durationSec: 48,
    durationFormatted: '0:48',
    width: 1920,
    height: 1080,
    type: 'video',
    album: 'koleksi',
    zone: 'science',
  },
  {
    id: 'clip_fractal_cube',
    title: 'Simulasi Shader Fractal Kubus 60FPS',
    titleEn: enSeed.ui.studioGalleryClips.clip_fractal_cube,
    thumbnailUrl: './thumbnails/demo_vid_08.jpg',
    videoUrl: './KuropeningH.mp4',
    durationSec: 34,
    durationFormatted: '0:34',
    width: 1920,
    height: 1080,
    type: 'video',
    album: 'video',
    zone: 'tech',
  },
  {
    id: 'clip_ocean_splash',
    title: 'Gerak Lambat Ombak Samudra 120FPS',
    titleEn: enSeed.ui.studioGalleryClips.clip_ocean_splash,
    thumbnailUrl: './thumbnails/demo_vid_10.jpg',
    videoUrl: './KuropeningH.mp4',
    durationSec: 19,
    durationFormatted: '0:19',
    width: 1280,
    height: 720,
    type: 'video',
    album: 'koleksi',
    zone: 'nature',
  },
  {
    id: 'clip_short_cosplay',
    title: 'Teaser Kostum Karakter KuroTube',
    titleEn: enSeed.ui.studioGalleryClips.clip_short_cosplay,
    thumbnailUrl: './thumbnails/demo_short_12.jpg',
    videoUrl: './KuropeningV.mp4',
    durationSec: 15,
    durationFormatted: '0:15',
    width: 720,
    height: 1280,
    type: 'short',
    album: 'shorts',
    zone: 'anime',
  },
  {
    id: 'clip_bbb_nest',
    title: 'Cutscene Animasi Klasik Pagi',
    titleEn: enSeed.ui.studioGalleryClips.clip_bbb_nest,
    thumbnailUrl: './thumbnails/demo_vid_01.jpg',
    videoUrl: './KuropeningH.mp4',
    durationSec: 6,
    durationFormatted: '0:06',
    width: 1280,
    height: 720,
    type: 'video',
    album: 'koleksi',
    zone: 'anime',
  },
  {
    id: 'clip_kangaroo_wild',
    title: 'Klip Alam Liar & Satwa Australia',
    titleEn: enSeed.ui.studioGalleryClips.clip_kangaroo_wild,
    thumbnailUrl: './thumbnails/demo_vid_09.jpg',
    videoUrl: './KuropeningH.mp4',
    durationSec: 28,
    durationFormatted: '0:28',
    width: 1280,
    height: 720,
    type: 'video',
    album: 'video',
    zone: 'nature',
  },
];

interface CreatorThumbTileProps {
  video: VideoDoc;
  onClick: () => void;
}

const CreatorThumbTile: React.FC<CreatorThumbTileProps> = ({ video, onClick }) => {
  const resolvedThumb = useMediaUrl(video.thumbnailUrl);
  return (
    <button
      type="button"
      data-sfx="navigation"
      onClick={onClick}
      className="kuro-press relative aspect-[3/4] w-full bg-[#111622] overflow-hidden group cursor-pointer focus:outline-none focus:ring-2 focus:ring-white"
    >
      <img
        src={resolvedThumb || video.thumbnailUrl || './thumbnails/demo_vid_01.jpg'}
        alt={video.title}
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/80 via-black/35 to-transparent pointer-events-none" />
      <div className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded bg-black/75 text-[9px] font-bold text-[#38bdf8] border border-white/10">
        {video.type === 'short' ? 'SHORTS' : 'DRAFT'}
      </div>
      <span className="absolute bottom-1.5 right-1.5 px-1.5 py-0.5 rounded bg-black/80 text-[11px] font-mono font-semibold text-white">
        {video.durationFormatted || formatDurationSec(video.duration || 0)}
      </span>
    </button>
  );
};

interface StudioGalleryModeProps {
  currentUser: AuthUser | null;
  videos: VideoDoc[];
  onClose: () => void;
  onOpenEditor: (
    video: VideoDoc,
    thumbs?: { timeSec: number; label: string; blob: Blob }[]
  ) => void;
  onOpenHub: (section: StudioHubSection) => void;
  onRequireLogin: () => void;
}

export const StudioGalleryMode: React.FC<StudioGalleryModeProps> = ({
  currentUser,
  videos,
  onClose,
  onOpenEditor,
  onOpenHub,
  onRequireLogin,
}) => {
  const addToast = useToastStore((s) => s.addToast);
  const { language, t, tf } = useT();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [albumFilter, setAlbumFilter] = useState<'video' | 'all'>('video');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [busyClipId, setBusyClipId] = useState<string | null>(null);
  const [uploadProgressText, setUploadProgressText] = useState<string | null>(null);

  const filteredCreatorVideos = useMemo(() => {
    if (albumFilter === 'video') {
      return videos.filter((v) => v.type !== 'short');
    }
    return videos;
  }, [videos, albumFilter]);

  const filteredBundledClips = useMemo(() => {
    if (albumFilter === 'video') {
      return BUNDLED_STUDIO_CLIPS.filter((c) => c.album === 'video' || c.album === 'shorts');
    }
    return BUNDLED_STUDIO_CLIPS;
  }, [albumFilter]);

  const handlePickDeviceVideo = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (!currentUser) {
      onRequireLogin();
      return;
    }

    const check = validateVideoFile(file);
    if (!check.valid) {
      addToast(check.error || t('Unsupported video format.', 'Format video tidak didukung.'), 'error');
      return;
    }

    const videoId = `vid_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    const storagePath = `/uploads/videos/${videoId}.${file.name.split('.').pop()?.toLowerCase() || 'mp4'}`;

    setBusyClipId('device_upload');
    setUploadProgressText(t('Analyzing video...', 'Menganalisis video...'));

    try {
      const meta = await extractVideoMetadataAndCandidates(file);
      setUploadProgressText(t('Uploading video...', 'Mengunggah video...'));
      const uploaded = storageService.uploadBlobResumable
        ? await storageService.uploadBlobResumable(storagePath, file, {
            uploadId: videoId,
            chunkSizeBytes: 256 * 1024,
            onProgress: (p: { progressPercent: number }) => {
              setUploadProgressText(tf("uploading_2", "Mengunggah {value1}%...", { value1: Math.round(p.progressPercent) }));
            },
          })
        : await storageService.uploadBlob(storagePath, file, (p) => {
            setUploadProgressText(tf("uploading_2", "Mengunggah {value1}%...", { value1: Math.round(p.progressPercent) }));
          });

      setUploadProgressText(t('Generating thumbnail & sprite...', 'Membuat thumbnail & sprite...'));
      let thumbnailUrl = '';
      if (meta.candidateThumbnails.length > 0) {
        const tUp = await storageService.uploadBlob(
          `/uploads/thumbnails/${videoId}_auto.jpg`,
          meta.candidateThumbnails[0].blob
        );
        thumbnailUrl = tUp.downloadUrl;
      }

      const sprite = await generateSeekSpriteSheet(file, meta.durationSec).catch(() => null);
      let spriteUrl: string | undefined;
      if (sprite?.spriteBlob) {
        const sUp = await storageService.uploadBlob(`/uploads/sprites/${videoId}_sprite.jpg`, sprite.spriteBlob);
        spriteUrl = sUp.downloadUrl;
      }

      const created = await createStudioVideoFromUpload({
        videoId,
        title: file.name.replace(/\.[^/.]+$/, '').replace(/[_-]+/g, ' ').slice(0, 90) || t('New Video', 'Video Baru'),
        videoUrl: uploaded.downloadUrl,
        storagePath,
        thumbnailUrl,
        spriteUrl,
        spriteMeta: sprite?.spriteMeta,
        durationSec: meta.durationSec,
        width: meta.width,
        height: meta.height,
        codec: meta.codec,
        fps: meta.fps,
        fileSizeBytes: file.size,
        type: meta.height > meta.width * 1.05 ? 'short' : 'video',
      });

      addToast(t('Video ready! Complete details before publishing.', 'Video siap! Lengkapi detail sebelum dipublikasikan.'), 'success');
      soundManager.playNavigation();
      onOpenEditor(created, meta.candidateThumbnails);
    } catch (err: any) {
      addToast(err?.message || t('Failed to process gallery video.', 'Gagal memproses video dari galeri.'), 'error');
    } finally {
      setBusyClipId(null);
      setUploadProgressText(null);
    }
  };

  const handleSelectBundledClip = async (clip: BundledGalleryClip) => {
    if (!currentUser) {
      soundManager.playConfirm();
      onRequireLogin();
      return;
    }
    if (busyClipId) return;

    setBusyClipId(clip.id);
    setUploadProgressText(t('Preparing Add details screen...', 'Menyiapkan ruang Tambah detail...'));
    try {
      const videoId = `vid_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
      const localizedClips = getLocaleUi(language).studioGalleryClips;
      const clipTitle =
        localizedClips[clip.id as keyof typeof localizedClips] || clip.titleEn;
      const created = await createStudioVideoFromUpload({
        videoId,
        title: clipTitle,
        videoUrl: clip.videoUrl,
        storagePath: clip.videoUrl,
        thumbnailUrl: clip.thumbnailUrl,
        durationSec: clip.durationSec,
        width: clip.width,
        height: clip.height,
        codec: 'H.264 / AVC',
        fps: 30,
        fileSizeBytes: 2_400_000,
        type: clip.type,
        zone: clip.zone,
      });
      soundManager.playNavigation();
      onOpenEditor(created);
    } catch (err: any) {
      addToast(err?.message || t('Failed to prepare video draft.', 'Gagal menyiapkan draf video.'), 'error');
    } finally {
      setBusyClipId(null);
      setUploadProgressText(null);
    }
  };

  return (
    <div className="relative min-h-screen w-full bg-black text-white pb-24 font-['KuroFont'] select-none">
      {/* Hidden native device picker */}
      <input
        ref={fileInputRef}
        type="file"
        accept="video/*"
        onChange={handlePickDeviceVideo}
        className="hidden"
      />

      {/* Top Row matching reference Screenshot: X + Manage Studio shortcut */}
      <div className="sticky top-0 z-30 bg-black/95 border-b border-white/5">
        <div className="px-3.5 pt-2.5 pb-1 flex items-center justify-between">
          <button
            type="button"
            data-sfx="cancel"
            onClick={onClose}
            aria-label={t('Close KuroTube Studio', 'Tutup KuroTube Studio')}
            className="kuro-press min-w-[44px] min-h-[44px] -ml-1.5 inline-flex items-center justify-center rounded-full text-white hover:bg-white/10 transition-colors duration-150 cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            type="button"
            data-sfx="navigation"
            onClick={() => onOpenHub('content')}
            className="kuro-press inline-flex items-center gap-1.5 min-h-[36px] px-3 rounded-full bg-white/10 hover:bg-white/20 text-xs font-semibold text-white transition-colors duration-150 cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>{t('Manage Studio', 'Kelola Studio')}</span>
          </button>
        </div>

        {/* Title Row: "Upload dari galeri" + Floating "Video v" Dropdown */}
        <div className="relative px-4 py-2.5 flex items-center justify-between gap-2 border-b border-white/10">
          <h1 className="text-lg sm:text-xl font-bold text-white tracking-tight">
            {t('Upload from gallery', 'Upload dari galeri')}
          </h1>

          <button
            type="button"
            data-testid="studio_album_dropdown_btn"
            data-sfx={isDropdownOpen ? 'cancel' : 'regular'}
            onClick={() => setIsDropdownOpen((prev) => !prev)}
            className="kuro-press inline-flex items-center gap-1.5 min-h-[40px] px-3 rounded-xl bg-white/10 hover:bg-white/15 text-sm font-semibold text-white transition-colors duration-150 cursor-pointer"
          >
            <span>{albumFilter === 'video' ? t('Videos', 'Video') : t('All albums', 'Semua album')}</span>
            <ChevronDown
              className={`w-4 h-4 text-slate-200 transition-transform duration-200 ${
                isDropdownOpen ? 'rotate-180' : 'rotate-0'
              }`}
            />
          </button>

          {/* Top-Right Floating Album Menu (matching 1_1__07e21155.png Video UI) */}
          <AnimatePresence>
            {isDropdownOpen && (
              <>
                <AnimatedFade
                  data-sfx="cancel"
                  className="fixed inset-0 z-30"
                  onClick={() => setIsDropdownOpen(false)}
                />
                <AnimatedPopover
                  className="origin-top-right absolute right-4 top-12 z-40 w-60 rounded-2xl bg-[#222429] border border-white/15 shadow-2xl py-2 overflow-hidden"
                >
                <button
                  type="button"
                  data-sfx="regular"
                  onClick={() => {
                    setAlbumFilter('video');
                    setIsDropdownOpen(false);
                  }}
                  className="w-full min-h-[46px] px-4 flex items-center justify-between text-left hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-3 text-sm font-medium text-white">
                    <Film className="w-4 h-4 text-slate-200" />
                    <span>{t('Videos', 'Video')}</span>
                  </span>
                  {albumFilter === 'video' && <Check className="w-4 h-4 text-white" />}
                </button>

                <button
                  type="button"
                  data-sfx="regular"
                  onClick={() => {
                    setAlbumFilter('all');
                    setIsDropdownOpen(false);
                  }}
                  className="w-full min-h-[46px] px-4 flex items-center justify-between text-left hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-3 text-sm font-medium text-white">
                    <LayoutGrid className="w-4 h-4 text-slate-200" />
                    <span>{t('All albums', 'Semua album')}</span>
                  </span>
                  {albumFilter === 'all' && <Check className="w-4 h-4 text-white" />}
                </button>

                <div className="my-1 border-t border-white/10" />

                <button
                  type="button"
                  data-sfx="confirm"
                  onClick={() => {
                    setIsDropdownOpen(false);
                    fileInputRef.current?.click();
                  }}
                  className="w-full min-h-[46px] px-4 flex items-center gap-3 text-left text-sm font-medium text-[#38bdf8] hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <FolderOpen className="w-4 h-4 shrink-0" />
                  <span>{t('Choose file from device...', 'Pilih file dari perangkat...')}</span>
                </button>

                <button
                  type="button"
                  data-sfx="navigation"
                  onClick={() => {
                    setIsDropdownOpen(false);
                    onOpenHub('upload');
                  }}
                  className="w-full min-h-[44px] px-4 flex items-center gap-3 text-left text-xs font-medium text-slate-300 hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <Upload className="w-4 h-4 shrink-0" />
                  <span>{t('Chunked Upload Queue', 'Antrean Unggah Chunked')}</span>
                </button>
                </AnimatedPopover>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Processing Banner */}
      <AnimatePresence>
        {uploadProgressText && (
          <AnimatedFade className="mx-3 my-2 px-3.5 py-2.5 rounded-xl bg-[#142238] border border-[#38bdf8]/40 flex items-center gap-2.5 text-xs font-semibold text-white">
            <Loader2 className="w-4 h-4 text-[#38bdf8] animate-spin shrink-0" />
            <span>{uploadProgressText}</span>
          </AnimatedFade>
        )}
      </AnimatePresence>

      {/* 3-Column Tight Gallery Grid matching Screenshot */}
      <AnimatedTabContent
        tabKey={albumFilter}
        direction={albumFilter === 'all' ? 1 : -1}
        className="grid grid-cols-3 gap-[2px] bg-black"
      >
        {/* Tile 1: Real Device Gallery Picker */}
        <button
          type="button"
          data-sfx="confirm"
          onClick={() => {
            if (!currentUser) {
              onRequireLogin();
              return;
            }
            fileInputRef.current?.click();
          }}
          className="kuro-press relative aspect-[3/4] w-full bg-[#131823] border border-dashed border-white/20 flex flex-col items-center justify-center gap-2 p-2 text-center hover:bg-[#1a2233] transition-colors duration-150 cursor-pointer"
        >
          <div className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center">
            <Upload className="w-5 h-5 text-white" />
          </div>
          <span className="text-[11px] font-bold text-white leading-tight">
            {t('Pick Device Video', 'Pilih Video HP')}
          </span>
          <span className="text-[9px] text-slate-400">MP4 / WebM</span>
        </button>

        {/* User's Existing Creator Videos */}
        {filteredCreatorVideos.map((v) => (
          <CreatorThumbTile
            key={v.id}
            video={v}
            onClick={() => onOpenEditor(v)}
          />
        ))}

        {/* KuroTube Real Gallery Clips */}
        {filteredBundledClips.map((clip) => (
          <button
            key={clip.id}
            type="button"
            data-sfx="none"
            disabled={busyClipId !== null}
            onClick={() => handleSelectBundledClip(clip)}
            className="kuro-press relative aspect-[3/4] w-full bg-[#0c1018] overflow-hidden group cursor-pointer disabled:opacity-60"
          >
            <img
              src={clip.thumbnailUrl}
              alt={
                getLocaleUi(language).studioGalleryClips[
                  clip.id as keyof ReturnType<typeof getLocaleUi>['studioGalleryClips']
                ] || clip.titleEn
              }
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/85 to-transparent pointer-events-none" />
            <div className="absolute bottom-1.5 left-1.5 right-12 flex items-center gap-1 min-w-0">
              <img
                src="./KuroCon.png"
                alt=""
                className="w-3.5 h-3.5 object-contain shrink-0 opacity-90"
              />
              <span className="text-[9px] font-semibold text-white/85 truncate">
                {clip.type === 'short' ? 'Short' : 'Studio'}
              </span>
            </div>
            <span className="absolute bottom-1.5 right-1.5 px-1.5 py-0.5 rounded bg-black/80 text-[11px] font-mono font-semibold text-white">
              {clip.durationFormatted}
            </span>
          </button>
        ))}
      </AnimatedTabContent>
    </div>
  );
};
