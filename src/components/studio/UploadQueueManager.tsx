import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Compass,
  HardDrive,
  Layers,
  Monitor,
  Pause,
  Pencil,
  Play,
  Plus,
  RotateCcw,
  ShieldCheck,
  Smartphone,
  Trash2,
  Upload,
} from 'lucide-react';
import { storageService } from '../../services';
import { UploadQueueItem, VideoDoc } from '../../types';
import {
  extractVideoMetadataAndCandidates,
  formatBytes,
  formatDurationSec,
  formatEta,
  generateSeekSpriteSheet,
  validateVideoFile,
} from '../../utils/mediaProcessor';
import { createStudioVideoFromUpload } from '../../services/studioService';
import { useToastStore } from '../../store/useToastStore';
import { ZONES, getLocalizedZoneList, getZoneById } from '../../data/zones';
import { AnimatedExpandablePanel } from '../common/MotionPrimitives';
import { soundManager } from '../../services/soundManager';
import { getNetworkEnvironmentInfo, useSettingsState } from '../../services/settingsService';
import { useT } from '../../i18n';

const QUEUE_STORAGE_KEY = 'kurotube_studio_upload_queue_v1';

interface UploadQueueManagerProps {
  initialMode?: 'auto' | 'short' | 'multipart';
  onVideoCreated: (
    video: VideoDoc,
    candidateThumbBlobs?: { timeSec: number; label: string; blob: Blob }[],
    autoOpenDetail?: boolean
  ) => void;
  onSelectForEdit: (
    videoId: string,
    candidateThumbBlobs?: { timeSec: number; label: string; blob: Blob }[]
  ) => void;
}

export const UploadQueueManager: React.FC<UploadQueueManagerProps> = ({
  initialMode = 'auto',
  onVideoCreated,
  onSelectForEdit,
}) => {
  const { language, t, tf } = useT();
  const addToast = useToastStore((s) => s.addToast);
  const { settings: userSettings } = useSettingsState();
  const [wifiHoldBannerDismissed, setWifiHoldBannerDismissed] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const fileMapRef = useRef<Map<string, File>>(new Map());
  const abortMapRef = useRef<Map<string, AbortController>>(new Map());
  const thumbMapRef = useRef<Map<string, { timeSec: number; label: string; blob: Blob }[]>>(new Map());

  const [queue, setQueue] = useState<UploadQueueItem[]>(() => {
    try {
      const raw = localStorage.getItem(QUEUE_STORAGE_KEY);
      if (!raw) return [];
      const parsed: UploadQueueItem[] = JSON.parse(raw);
      return Array.isArray(parsed)
        ? parsed.map((item) =>
            item.status === 'uploading' || item.status === 'processing' || item.status === 'queued'
              ? { ...item, status: 'needs_reselect', speedBps: 0 }
              : item
          )
        : [];
    } catch {
      return [];
    }
  });

  const [isDragging, setIsDragging] = useState(false);
  const [uploadMode, setUploadMode] = useState<'auto' | 'short' | 'multipart'>(initialMode);
  const [seriesIdInput, setSeriesIdInput] = useState(() => `series_${Date.now().toString().slice(-5)}`);
  const [nextPartNumber, setNextPartNumber] = useState(1);
  const [defaultZone, setDefaultZone] = useState(ZONES[0]?.id || 'anime');
  const [expandedRow, setExpandedRow] = useState<'format' | 'zone' | null>(null);
  const [showMoreOptions, setShowMoreOptions] = useState(false);
  const [quotaInfo, setQuotaInfo] = useState<{ usageBytes: number; quotaBytes: number } | null>(null);

  useEffect(() => {
    setUploadMode(initialMode);
  }, [initialMode]);

  useEffect(() => {
    try {
      localStorage.setItem(QUEUE_STORAGE_KEY, JSON.stringify(queue.slice(0, 30)));
    } catch {}
  }, [queue]);

  useEffect(() => {
    const hasActive = queue.some((q) => q.status === 'uploading' || q.status === 'processing');
    if (!hasActive) return;
    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', onBeforeUnload);
    return () => window.removeEventListener('beforeunload', onBeforeUnload);
  }, [queue]);

  useEffect(() => {
    return () => {
      abortMapRef.current.forEach((ctrl) => ctrl.abort());
      abortMapRef.current.clear();
    };
  }, []);

  useEffect(() => {
    storageService.getStorageQuotaEstimate?.().then(setQuotaInfo).catch(() => {});
  }, [queue.length]);

  const patchItem = useCallback((id: string, patch: Partial<UploadQueueItem>) => {
    setQueue((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, ...patch, updatedAt: new Date().toISOString() } : item
      )
    );
  }, []);

  const runUploadJob = useCallback(
    async (item: UploadQueueItem, file: File, shouldAutoOpen: boolean = false) => {
      const controller = new AbortController();
      abortMapRef.current.set(item.id, controller);
      patchItem(item.id, { status: 'uploading', errorMessage: undefined });

      try {
        let mediaInfo;
        try {
          mediaInfo = await extractVideoMetadataAndCandidates(file, file.name);
        } catch (err: any) {
          throw new Error(err?.message || t('Failed to read video file metadata.', 'Gagal membaca metadata berkas video.'));
        }

        const resolvedType =
          uploadMode === 'short'
            ? 'short'
            : item.detectedType === 'short' || mediaInfo.detectedType === 'short'
            ? 'short'
            : 'video';

        patchItem(item.id, {
          durationSec: mediaInfo.durationSec,
          resolutionWidth: mediaInfo.width,
          resolutionHeight: mediaInfo.height,
          codec: mediaInfo.codec,
          fps: mediaInfo.fps,
          detectedType: resolvedType,
        });

        const uploadFn = storageService.uploadBlobResumable
          ? (cb: any) =>
              storageService.uploadBlobResumable!(item.storagePath, file, {
                uploadId: item.id,
                chunkSizeBytes: 256 * 1024,
                signal: controller.signal,
                onProgress: cb,
              })
          : (cb: any) => storageService.uploadBlob(item.storagePath, file, cb);

        const uploaded = await uploadFn((p: any) => {
          patchItem(item.id, {
            bytesUploaded: p.bytesTransferred,
            totalBytes: p.totalBytes,
            progressPercent: p.progressPercent,
            speedBps: p.speedBps || 0,
            etaSeconds: p.etaSeconds || 0,
            chunkIndex: p.chunkIndex || 0,
            totalChunks: p.totalChunks || 1,
          });
        });

        patchItem(item.id, { status: 'processing', progressPercent: 99, speedBps: 0 });

        const vidId = item.videoId || `vid_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
        let thumbUrl: string | undefined;
        if (mediaInfo.candidateThumbnails.length > 0) {
          thumbMapRef.current.set(vidId, mediaInfo.candidateThumbnails);
          const firstBlob = mediaInfo.candidateThumbnails[0].blob;
          const tUp = await storageService.uploadBlob(`/uploads/thumbnails/${vidId}_auto.jpg`, firstBlob);
          thumbUrl = tUp.downloadUrl;
        }

        const spriteRes = await generateSeekSpriteSheet(file, mediaInfo.durationSec);
        let spriteUrl: string | undefined;
        if (spriteRes?.spriteBlob) {
          const sUp = await storageService.uploadBlob(`/uploads/sprites/${vidId}.jpg`, spriteRes.spriteBlob);
          spriteUrl = sUp.downloadUrl;
        }

        const cleanTitleBase = file.name.replace(/\.[^/.]+$/, '').replace(/[_-]+/g, ' ').trim();
        const titleWithPart =
          item.partNumber && item.seriesId
            ? `${cleanTitleBase} (P${item.partNumber})`
            : cleanTitleBase;

        const createdDoc = await createStudioVideoFromUpload({
          videoId: vidId,
          title: titleWithPart,
          videoUrl: uploaded.downloadUrl,
          storagePath: item.storagePath,
          thumbnailUrl: thumbUrl,
          spriteUrl,
          spriteMeta: spriteRes?.spriteMeta,
          durationSec: mediaInfo.durationSec,
          width: mediaInfo.width,
          height: mediaInfo.height,
          codec: mediaInfo.codec,
          fps: mediaInfo.fps,
          fileSizeBytes: file.size,
          type: resolvedType,
          seriesId: item.seriesId,
          partNumber: item.partNumber,
          zone: defaultZone,
        });

        patchItem(item.id, {
          status: 'ready',
          videoId: createdDoc.id,
          progressPercent: 100,
          bytesUploaded: file.size,
        });

        onVideoCreated(createdDoc, mediaInfo.candidateThumbnails, shouldAutoOpen);
        if (userSettings.notification.uploadServiceNotifications !== false) {
          addToast(
            tf("uploadIsReadyToEditDetails", "Unggahan \"{title}\" siap diatur detailnya", { title: createdDoc.title }),
            'success'
          );
        }
      } catch (err: any) {
        if (err?.name === 'AbortError' || err?.message === 'UPLOAD_PAUSED') {
          patchItem(item.id, { status: 'paused', speedBps: 0 });
        } else {
          patchItem(item.id, {
            status: 'error',
            speedBps: 0,
            errorMessage: err?.message || t('Failed to upload video.', 'Gagal mengunggah video.'),
          });
          addToast(err?.message || t('Failed to upload video file.', 'Gagal mengunggah berkas video.'), 'error');
        }
      } finally {
        abortMapRef.current.delete(item.id);
      }
    },
    [addToast, defaultZone, onVideoCreated, patchItem, t, uploadMode, userSettings.notification.uploadServiceNotifications]
  );

  const enqueueFiles = useCallback(
    (files: FileList | File[]) => {
      const list = Array.from(files);
      if (list.length === 0) return;

      let partCursor = nextPartNumber;
      const newItems: UploadQueueItem[] = [];

      for (const file of list) {
        const validation = validateVideoFile(file, undefined, [...queue, ...newItems]);
        if (!validation.valid) {
          addToast(
            validation.error || t('Invalid file.', 'Berkas tidak valid.'),
            validation.isDuplicateWarning ? 'warning' : 'error'
          );
          continue;
        }

        const uploadId = `upl_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
        const ext = file.name.split('.').pop()?.toLowerCase() || 'mp4';
        const isMultipart = uploadMode === 'multipart';
        const partNumber = isMultipart ? partCursor++ : undefined;
        const seriesId = isMultipart ? seriesIdInput.trim() || `series_${Date.now()}` : undefined;
        const now = new Date().toISOString();

        const item: UploadQueueItem = {
          id: uploadId,
          fileName: file.name,
          fileSizeBytes: file.size,
          mimeType: file.type || 'video/mp4',
          status: 'queued',
          bytesUploaded: 0,
          totalBytes: file.size,
          progressPercent: 0,
          speedBps: 0,
          etaSeconds: 0,
          chunkIndex: 0,
          totalChunks: Math.max(1, Math.ceil(file.size / (256 * 1024))),
          storagePath: `/uploads/videos/${uploadId}.${ext}`,
          detectedType: uploadMode === 'short' ? 'short' : 'video',
          seriesId,
          partNumber,
          createdAt: now,
          updatedAt: now,
        };

        fileMapRef.current.set(uploadId, file);
        newItems.push(item);
      }

      if (newItems.length > 0) {
        if (uploadMode === 'multipart') setNextPartNumber(partCursor);
        const holdForWifi =
          Boolean(userSettings['data-saving'].uploadOverWifiOnly) &&
          getNetworkEnvironmentInfo().isMeteredCellular;

        const queuedItems = holdForWifi
          ? newItems.map((it) => ({
              ...it,
              status: 'paused' as const,
              errorMessage: t(
                'Held (Wi-Fi-only upload is enabled in Data Saving Settings)',
                'Ditahan (Hanya unggah lewat Wi-Fi aktif di Pengaturan Hemat Kuota)'
              ),
            }))
          : newItems;

        setQueue((prev) => [...queuedItems, ...prev]);
        if (holdForWifi) {
          setWifiHoldBannerDismissed(false);
        } else {
          const autoOpenSingle = newItems.length === 1;
          newItems.forEach((item) => {
            const f = fileMapRef.current.get(item.id);
            if (f) runUploadJob(item, f, autoOpenSingle);
          });
        }
      }
    },
    [addToast, nextPartNumber, queue, runUploadJob, seriesIdInput, t, uploadMode, userSettings]
  );

  const handlePause = (id: string) => {
    abortMapRef.current.get(id)?.abort();
  };

  const handleResume = (item: UploadQueueItem) => {
    const file = fileMapRef.current.get(item.id);
    if (!file) {
      const picker = document.createElement('input');
      picker.type = 'file';
      picker.accept = 'video/*';
      picker.onchange = () => {
        const picked = picker.files?.[0];
        if (!picked) return;
        fileMapRef.current.set(item.id, picked);
        runUploadJob(item, picked, false);
      };
      picker.click();
      return;
    }
    runUploadJob(item, file, false);
  };

  const handleCancelOrRemove = async (item: UploadQueueItem) => {
    abortMapRef.current.get(item.id)?.abort();
    await storageService.clearResumableChunks?.(item.id).catch(() => {});
    fileMapRef.current.delete(item.id);
    setQueue((prev) => prev.filter((q) => q.id !== item.id));
    soundManager.playCancel();
  };

  const interruptedCount = queue.filter(
    (q) => q.status === 'needs_reselect' || q.status === 'paused'
  ).length;
  const localizedZones = getLocalizedZoneList(language);
  const activeZoneObj = localizedZones.find((z) => z.id === defaultZone) || getZoneById(defaultZone);

  const formatLabel =
    uploadMode === 'short'
      ? t('Shorts (Vertical 9:16)', 'Shorts (Vertikal 9:16)')
      : uploadMode === 'multipart'
        ? `${t('Multi-Part Series', 'Seri Multi-Part')} (${seriesIdInput || t('New Series', 'Seri Baru')})`
        : t('Auto (16:9 HD / Ratio Detection)', 'Otomatis (16:9 HD / Deteksi Rasio)');

  return (
    <div className="w-full min-w-0 font-['KuroFont'] bg-[#00040C] text-slate-100">
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept="video/mp4,video/webm,video/quicktime,video/x-matroska,.mp4,.webm,.mov,.mkv,.m4v"
        onChange={(e) => {
          if (e.target.files) enqueueFiles(e.target.files);
          e.target.value = '';
        }}
        className="sr-only"
        aria-label={t('Select video files to upload', 'Pilih berkas video untuk diunggah')}
      />

      {/* Edge-to-Edge Media Picker Hero */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          if (e.dataTransfer.files) enqueueFiles(e.dataTransfer.files);
        }}
        className={`relative w-full aspect-video sm:aspect-[21/9] flex flex-col items-center justify-center px-6 py-6 text-center border-b border-[#182133] transition-colors ${
          isDragging ? 'bg-[#0f1c30]' : 'bg-[#050912]'
        }`}
      >
        <button
          type="button"
          data-sfx="confirm"
          onClick={() => fileInputRef.current?.click()}
          aria-label={t('Select video file', 'Pilih berkas video')}
          className="kuro-press w-14 h-14 rounded-full bg-[#151d2e] hover:bg-[#1e2940] border border-[#2a3650] text-white flex items-center justify-center transition-colors duration-150 cursor-pointer"
        >
          {uploadMode === 'short' ? (
            <Smartphone className="w-6 h-6" />
          ) : uploadMode === 'multipart' ? (
            <Layers className="w-6 h-6" />
          ) : (
            <Upload className="w-6 h-6" />
          )}
        </button>

        <h2 className="mt-3 text-base font-bold text-white">
          {uploadMode === 'short'
            ? t('Select 9:16 Shorts Video', 'Pilih Video Shorts 9:16')
            : uploadMode === 'multipart'
              ? t('Select Multi-Part Episodes', 'Pilih Episode Multi-Part')
              : t('Select videos to upload', 'Pilih video untuk diunggah')}
        </h2>
        <p className="mt-1 text-xs text-slate-400 max-w-sm">
          {t('MP4, WEBM, MOV, or MKV • Automatically opens Add details screen', 'MP4, WEBM, MOV, atau MKV • Otomatis membuka layar Tambahkan detail')}
        </p>

        <button
          type="button"
          data-sfx="confirm"
          onClick={() => fileInputRef.current?.click()}
          className="kuro-press mt-4 min-h-[44px] px-7 rounded-full bg-white hover:bg-slate-100 text-[#050811] text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors duration-150 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>{t('Select Files', 'Pilih Berkas')}</span>
        </button>
      </div>

      {/* S08-05 Wi-Fi-only Upload Hold Banner */}
      {userSettings['data-saving'].uploadOverWifiOnly &&
        getNetworkEnvironmentInfo().isMeteredCellular &&
        !wifiHoldBannerDismissed &&
        queue.some((q) => q.status === 'paused') && (
          <div
            data-testid="upload_wifi_hold_banner"
            role="status"
            className="mx-3 mt-3 rounded-2xl border border-amber-500/40 bg-amber-500/10 p-3 flex flex-wrap items-center justify-between gap-2 text-xs text-amber-200"
          >
            <span>
              {t(
                'Uploads are automatically paused because "Upload over Wi-Fi only" mode is active.',
                'Unggahan dijeda otomatis karena mode "Unggah hanya lewat Wi-Fi" aktif.'
              )}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  queue
                    .filter((q) => q.status === 'paused')
                    .forEach((q) => {
                      const f = fileMapRef.current.get(q.id);
                      if (f) void runUploadJob(q, f, false);
                    });
                }}
                className="px-3 py-1.5 rounded-xl bg-amber-400 text-[#050811] font-bold cursor-pointer"
              >
                {t('Upload Now', 'Unggah Sekarang')}
              </button>
              <button
                type="button"
                onClick={() => setWifiHoldBannerDismissed(true)}
                className="px-2 py-1.5 rounded-xl border border-amber-400/40 text-amber-200 cursor-pointer"
              >
                {t('Close', 'Tutup')}
              </button>
            </div>
          </div>
        )}

      {/* Interactive Hairline Studio Upload Menu Rows */}
      <div className="divide-y divide-[#182133]">
        {/* Row 1: Direct Pick File */}
        <button
          type="button"
          data-sfx="confirm"
          onClick={() => fileInputRef.current?.click()}
          className="w-full min-h-[56px] px-4 py-3 flex items-center gap-4 text-left hover:bg-[#090f1c] active:bg-[#0f1829] transition-colors cursor-pointer"
        >
          <Upload className="w-5 h-5 text-slate-200 shrink-0" />
          <div className="flex-1 min-w-0">
            <div className="text-[11px] text-slate-400 leading-tight">{t('New Upload', 'Unggahan Baru')}</div>
            <div className="text-sm font-medium text-white truncate mt-0.5">
              {t('Pick video from gallery / device storage', 'Ambil video dari galeri / penyimpanan perangkat')}
            </div>
          </div>
          <Plus className="w-5 h-5 text-slate-200 shrink-0" />
        </button>

        {/* Row 2: Format Mode */}
        <button
          type="button"
          data-sfx={expandedRow === 'format' ? 'cancel' : 'confirm'}
          onClick={() => setExpandedRow((prev) => (prev === 'format' ? null : 'format'))}
          className="w-full min-h-[56px] px-4 py-3 flex items-center gap-4 text-left hover:bg-[#090f1c] active:bg-[#0f1829] transition-colors cursor-pointer"
        >
          {uploadMode === 'short' ? (
            <Smartphone className="w-5 h-5 text-slate-200 shrink-0" />
          ) : uploadMode === 'multipart' ? (
            <Layers className="w-5 h-5 text-slate-200 shrink-0" />
          ) : (
            <Monitor className="w-5 h-5 text-slate-200 shrink-0" />
          )}
          <div className="flex-1 min-w-0">
            <div className="text-[11px] text-slate-400 leading-tight">{t('Upload Format', 'Format Unggahan')}</div>
            <div className="text-sm font-medium text-white truncate mt-0.5">
              {formatLabel}
            </div>
          </div>
          {expandedRow === 'format' ? (
            <ChevronUp className="w-5 h-5 text-slate-300 shrink-0" />
          ) : (
            <ChevronRight className="w-5 h-5 text-slate-300 shrink-0" />
          )}
        </button>

        <AnimatedExpandablePanel isOpen={expandedRow === 'format'} className="px-4 py-3 bg-[#060a14] space-y-3">
            <div className="divide-y divide-[#182133] rounded-2xl border border-[#1d273b] bg-[#0b101d] overflow-hidden">
              {[
                {
                  id: 'auto' as const,
                  title: t('Auto (16:9 HD / Ratio Detection)', 'Otomatis (16:9 HD / Deteksi Rasio)'),
                  sub: t('Recommended for regular videos & auto-Shorts', 'Rekomendasi untuk video reguler & auto-Shorts'),
                },
                {
                  id: 'short' as const,
                  title: t('Shorts (Vertical 9:16)', 'Shorts (Vertikal 9:16)'),
                  sub: t('Published directly to the KuroTube Shorts feed', 'Masuk langsung ke feed KuroTube Shorts'),
                },
                {
                  id: 'multipart' as const,
                  title: t('Multi-Part Series', 'Seri Multi-Part'),
                  sub: t('Group sequential episodes (P1, P2, etc.)', 'Kelompokkan episode berurutan (P1, P2, dst.)'),
                },
              ].map((opt) => {
                const active = uploadMode === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    data-sfx="regular"
                    onClick={() => setUploadMode(opt.id)}
                    className={`kuro-press w-full px-3.5 py-3 flex items-center justify-between gap-3 text-left transition-colors duration-150 cursor-pointer ${
                      active ? 'bg-[#141d2e]' : 'hover:bg-[#101726]'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-white">{opt.title}</div>
                      <div className="text-[11px] text-slate-400 mt-0.5">{opt.sub}</div>
                    </div>
                    <span
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors duration-150 ${
                        active ? 'border-white' : 'border-slate-500'
                      }`}
                    >
                      <span
                        className={`w-2.5 h-2.5 rounded-full bg-white transition-transform duration-150 ${
                          active ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
                        }`}
                      />
                    </span>
                  </button>
                );
              })}
            </div>

            {uploadMode === 'multipart' && (
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label htmlFor="series-id-input" className="block text-[11px] text-slate-400 mb-1">
                    {t('Series ID', 'ID Seri')}
                  </label>
                  <input
                    id="series-id-input"
                    type="text"
                    value={seriesIdInput}
                    onChange={(e) => setSeriesIdInput(e.target.value)}
                    placeholder="eps_anime_s1"
                    className="w-full min-h-[42px] rounded-xl bg-[#0d1424] border border-[#243047] px-3 text-xs text-white outline-none focus:border-white"
                  />
                </div>
                <div>
                  <label htmlFor="part-start-input" className="block text-[11px] text-slate-400 mb-1">
                    {t('Start Part', 'Mulai Part')}
                  </label>
                  <input
                    id="part-start-input"
                    type="number"
                    min={1}
                    value={nextPartNumber}
                    onChange={(e) => setNextPartNumber(Math.max(1, Number(e.target.value) || 1))}
                    className="w-full min-h-[42px] rounded-xl bg-[#0d1424] border border-[#243047] px-3 text-xs text-white outline-none focus:border-white"
                  />
                </div>
              </div>
            )}
        </AnimatedExpandablePanel>

        {/* Row 3: Default Zone */}
        <button
          type="button"
          data-sfx={expandedRow === 'zone' ? 'cancel' : 'confirm'}
          onClick={() => setExpandedRow((prev) => (prev === 'zone' ? null : 'zone'))}
          className="w-full min-h-[56px] px-4 py-3 flex items-center gap-4 text-left hover:bg-[#090f1c] active:bg-[#0f1829] transition-colors cursor-pointer"
        >
          <Compass className="w-5 h-5 text-slate-200 shrink-0" />
          <div className="flex-1 min-w-0">
            <div className="text-[11px] text-slate-400 leading-tight">{t('Default Publication Zone', 'Zona Publikasi Default')}</div>
            <div className="text-sm font-medium text-white truncate mt-0.5">
              {activeZoneObj?.nameEn || defaultZone}
            </div>
          </div>
          {expandedRow === 'zone' ? (
            <ChevronUp className="w-5 h-5 text-slate-300 shrink-0" />
          ) : (
            <ChevronRight className="w-5 h-5 text-slate-300 shrink-0" />
          )}
        </button>

        <AnimatedExpandablePanel isOpen={expandedRow === 'zone'} className="px-4 py-3 bg-[#060a14] grid grid-cols-2 sm:grid-cols-3 gap-2">
            {localizedZones.map((z) => {
              const selected = defaultZone === z.id;
              return (
                <button
                  key={z.id}
                  type="button"
                  data-sfx="regular"
                  onClick={() => {
                    setDefaultZone(z.id);
                    setExpandedRow(null);
                  }}
                  className={`kuro-press min-h-[42px] px-3 rounded-xl border text-left flex items-center gap-2 cursor-pointer transition-colors duration-150 ${
                    selected
                      ? 'bg-[#17253b] border-white text-white'
                      : 'bg-[#0b101d] border-[#1f293d] text-slate-300 hover:border-slate-500'
                  }`}
                >
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: z.accentColor || '#38bdf8' }}
                  />
                  <span className="text-xs font-medium truncate flex-1">{z.nameEn}</span>
                  {selected && <Check className="w-3.5 h-3.5 text-white shrink-0" />}
                </button>
              );
            })}
        </AnimatedExpandablePanel>

        {/* Collapsible Transcode & Quota Details */}
        <AnimatedExpandablePanel isOpen={showMoreOptions} className="px-4 py-3.5 flex items-start gap-4 bg-[#050912]">
            <HardDrive className="w-5 h-5 text-slate-300 shrink-0 mt-0.5" />
            <div className="min-w-0 flex-1 space-y-1">
              <div className="text-sm font-medium text-white">
                {t('Quota & On-Device Processing', 'Kuota & Pemrosesan Perangkat')}
              </div>
              {quotaInfo && quotaInfo.quotaBytes > 0 && (
                <div className="text-xs text-[#7dd3fc]">
                  {t('Storage used:', 'Penyimpanan terpakai:')} {formatBytes(quotaInfo.usageBytes)} / {formatBytes(quotaInfo.quotaBytes)}
                </div>
              )}
              <p className="text-xs text-slate-400 leading-relaxed">
                {t(
                  'Uploads are split into 256 KB chunks so they can safely resume if disconnected. Thumbnail candidates and seek sprites are extracted directly on-device before opening the Add details screen.',
                  'Unggahan dipecah per chunk 256 KB agar aman dilanjutkan jika koneksi terputus. Kandidat thumbnail dan seek sprite diekstrak langsung di perangkat sebelum membuka layar Tambahkan detail.'
                )}
              </p>
            </div>
        </AnimatedExpandablePanel>
      </div>

      {/* Expand/Collapse Pill + Interrupted Alert */}
      <div className="px-4 py-3.5 border-t border-[#182133] space-y-3">
        <button
          type="button"
          data-sfx={showMoreOptions ? 'cancel' : 'confirm'}
          onClick={() => setShowMoreOptions((prev) => !prev)}
          className="kuro-press w-full min-h-[44px] rounded-full bg-[#1a1f2b] hover:bg-[#232a3a] text-sm font-semibold text-white flex items-center justify-center gap-2 transition-colors duration-150 cursor-pointer"
        >
          <span>{showMoreOptions ? t('Show less', 'Tampilkan lebih sedikit') : t('Show more', 'Tampilkan lebih banyak')}</span>
          {showMoreOptions ? (
            <ChevronUp className="w-4 h-4 text-slate-300" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-300" />
          )}
        </button>

        {interruptedCount > 0 && (
          <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-400/35 flex items-center gap-2.5 text-xs text-amber-200">
            <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
            <span className="leading-snug">
              {tf("uploadSPausedTapResumeTo", "{interruptedCount} unggahan terjeda. Ketuk Lanjutkan untuk menyambung chunk tersimpan.", { interruptedCount })}
            </span>
          </div>
        )}
      </div>

      {/* Antrean & Riwayat List (Hairline Aesthetic) */}
      {queue.length > 0 && (
        <div className="border-t border-[#182133]">
          <div className="px-4 py-2.5 text-[11px] font-bold uppercase tracking-wider text-slate-400 bg-[#050912] border-b border-[#182133]">
            {t('Queue & History', 'Antrean & Riwayat')} ({queue.length})
          </div>

          <div className="divide-y divide-[#182133]">
            {queue.map((item) => (
              <div key={item.id} className="px-4 py-3.5 space-y-2.5">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-sm font-semibold text-white truncate">
                        {item.fileName}
                      </span>
                      <span className="px-1.5 py-0.5 rounded bg-[#151e30] text-slate-300 text-[10px] font-bold uppercase">
                        {item.detectedType === 'short' ? 'Shorts' : 'Video'}
                      </span>
                      {item.partNumber && (
                        <span className="px-1.5 py-0.5 rounded bg-[#2a1633] text-pink-300 text-[10px] font-bold">
                          P{item.partNumber}
                        </span>
                      )}
                      {item.status === 'ready' && item.videoId && (
                        <span className="px-1.5 py-0.5 rounded bg-sky-500/15 text-sky-300 text-[10px] font-semibold inline-flex items-center gap-1">
                          <ShieldCheck className="w-3 h-3" />
                          <span>{t('Pre-Flight QA Ready', 'Siap Pre-Flight QA')}</span>
                        </span>
                      )}
                    </div>
                    <div className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-slate-400">
                      <span>{formatBytes(item.bytesUploaded)} / {formatBytes(item.fileSizeBytes)}</span>
                      {item.durationSec ? <span>• {formatDurationSec(item.durationSec)}</span> : null}
                      {item.resolutionWidth ? <span>• {item.resolutionWidth}x{item.resolutionHeight}</span> : null}
                    </div>
                  </div>

                  <button
                    type="button"
                    data-sfx="none"
                    onClick={() => handleCancelOrRemove(item)}
                    aria-label={t('Remove from queue', 'Hapus dari antrean')}
                    className="min-w-[40px] min-h-[40px] rounded-full text-slate-400 hover:text-rose-300 hover:bg-rose-500/15 flex items-center justify-center shrink-0 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Progress Indicator */}
                <div className="space-y-1">
                  <div className="h-1.5 rounded-full bg-[#151e30] overflow-hidden">
                    <div
                      className={`w-full h-full rounded-full origin-left transition-transform duration-150 ${
                        item.status === 'ready'
                          ? 'bg-emerald-400'
                          : item.status === 'error'
                            ? 'bg-rose-500'
                            : item.status === 'paused' || item.status === 'needs_reselect'
                              ? 'bg-amber-400'
                              : 'bg-white'
                      }`}
                      style={{ transform: `scaleX(${Math.max(0, Math.min(1, item.progressPercent / 100))})` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-200 font-medium flex items-center gap-1.5">
                      {item.status === 'ready' && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                      <span>
                        {item.status === 'ready'
                          ? t('Ready to edit details', 'Siap diatur detailnya')
                          : item.status === 'processing'
                            ? t('Preparing thumbnails...', 'Menyiapkan thumbnail...')
                            : item.status === 'paused'
                              ? `${t('Paused', 'Dijeda')} (${item.chunkIndex}/${item.totalChunks})`
                              : item.status === 'needs_reselect'
                                ? t('Reselect file', 'Pilih ulang berkas')
                                : item.status === 'error'
                                  ? item.errorMessage || t('Upload failed', 'Gagal mengunggah')
                                  : `${item.progressPercent}%`}
                      </span>
                    </span>
                    {item.status === 'uploading' && (
                      <span className="text-slate-400 text-[11px]">
                        {item.speedBps > 0 ? `${formatBytes(item.speedBps)}/s` : ''} {formatEta(item.etaSeconds)}
                      </span>
                    )}
                  </div>
                </div>

                {/* Action Row */}
                {(item.status === 'uploading' ||
                  item.status === 'paused' ||
                  item.status === 'needs_reselect' ||
                  item.status === 'error' ||
                  (item.status === 'ready' && item.videoId)) && (
                  <div className="flex items-center gap-2 pt-0.5">
                    {item.status === 'uploading' && (
                      <button
                        type="button"
                        data-sfx="toggleOff"
                        onClick={() => handlePause(item.id)}
                        className="kuro-press min-h-[40px] px-4 inline-flex items-center gap-1.5 rounded-full bg-[#1a1f2b] text-white text-xs font-semibold cursor-pointer"
                      >
                        <Pause className="w-3.5 h-3.5" />
                        <span>{t('Pause', 'Jeda')}</span>
                      </button>
                    )}

                    {(item.status === 'paused' || item.status === 'needs_reselect' || item.status === 'error') && (
                      <button
                        type="button"
                        data-sfx="confirm"
                        onClick={() => handleResume(item)}
                        className="kuro-press min-h-[40px] px-5 inline-flex items-center gap-1.5 rounded-full bg-white text-[#050811] text-xs font-bold cursor-pointer"
                      >
                        {item.status === 'error' ? <RotateCcw className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                        <span>{item.status === 'error' ? t('Retry', 'Ulangi') : t('Resume', 'Lanjutkan')}</span>
                      </button>
                    )}

                    {item.status === 'ready' && item.videoId && (
                      <button
                        type="button"
                        data-sfx="navigation"
                        onClick={() => onSelectForEdit(item.videoId!, thumbMapRef.current.get(item.videoId!))}
                        className="kuro-press w-full min-h-[42px] px-4 inline-flex items-center justify-center gap-2 rounded-full bg-white hover:bg-slate-100 text-[#050811] text-xs font-bold cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                        <span>{t('Add details', 'Tambahkan detail')}</span>
                      </button>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
