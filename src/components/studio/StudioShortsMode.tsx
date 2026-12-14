import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence } from 'framer-motion';
import { acquireSharedAudioContext, releaseSharedAudioContext } from '../../utils/sharedAudioContext';
import {
  Aperture,
  Camera,
  Check,
  ChevronUp,
  Gauge,
  Grid3X3,
  Image as ImageIcon,
  Loader2,
  MessageSquare,
  Mic,
  MicOff,
  Music,
  Play,
  RefreshCw,
  Settings,
  Sparkles,
  Square,
  Sun,
  Timer,
  Upload,
  Volume2,
  Wand2,
  X,
  Zap,
} from 'lucide-react';
import { AuthUser, dataService, storageService } from '../../services';
import { createStudioVideoFromUpload } from '../../services/studioService';
import {
  extractVideoMetadataAndCandidates,
  formatDurationSec,
  validateVideoFile,
} from '../../utils/mediaProcessor';
import {
  acquireStudioCameraStream,
  applyHardwareTorch,
  applyLightingExposure,
} from '../../utils/studioCamera';
import { VideoDoc } from '../../types';
import {
  AnimatedBackdrop,
  AnimatedBottomSheet,
  AnimatedExpandablePanel,
  AnimatedFade,
} from '../common/MotionPrimitives';
import { soundManager } from '../../services/soundManager';
import type { SoundKey } from '../../config/sfxConfig';
import { releaseExclusivePreviewVideo, releaseMediaElement } from '../../utils/videoCleanup';
import { enSeed, getLocaleUi, useT } from '../../i18n';

interface StudioShortsModeProps {
  currentUser: AuthUser | null;
  remixSourceId?: string;
  remixSourceTitle?: string;
  onClose: () => void;
  onOpenEditor: (
    video: VideoDoc,
    thumbs?: { timeSec: number; label: string; blob: Blob }[]
  ) => void;
  onRequireLogin: () => void;
  onModalOpenChange?: (open: boolean) => void;
}

interface AudioTrackPreset {
  id: string;
  title: string;
  titleEn?: string;
  artist: string;
  durationSec: number;
  srcUrl?: string;
  synthBpm?: number;
}

const BUNDLED_AUDIO_PRESETS: AudioTrackPreset[] = [
  {
    id: 'audio_kuro_intro',
    title: 'KuroTube Intro Chime',
    artist: 'KuroTube Sound Lab',
    durationSec: 6,
    srcUrl: './introsfx.mp3',
  },
  {
    id: 'audio_sakura_beat',
    title: 'Gelombang Sakura Lo-Fi',
    titleEn: enSeed.ui.studioShortsMode.audioSakuraBeat,
    artist: 'Hibiki Soundcraft',
    durationSec: 30,
    synthBpm: 92,
  },
  {
    id: 'audio_neon_synth',
    title: 'Neon Tokyo Drive 128 BPM',
    artist: 'Kagero Renderworks',
    durationSec: 60,
    synthBpm: 128,
  },
];

const FILTER_PRESETS = [
  { id: 'normal', label: 'Normal', css: 'none', thumb: './thumbnails/demo_short_12.jpg' },
  {
    id: 'vivid',
    label: 'Vivid',
    css: 'saturate(1.35) contrast(1.08)',
    thumb: './thumbnails/banner_3.jpg',
  },
  {
    id: 'sakura',
    label: 'Sakura',
    css: 'sepia(0.18) saturate(1.25) hue-rotate(-14deg)',
    thumb: './thumbnails/demo_vid_08.jpg',
  },
  {
    id: 'noir',
    label: 'Mono',
    css: 'grayscale(1) contrast(1.18)',
    thumb: './thumbnails/ch_banner_1.jpg',
  },
];

const GREEN_SCREEN_BACKDROPS = [
  { id: 'none', labelId: 'Tanpa Latar', labelEn: enSeed.ui.studioShortsMode.backdrops.none, src: '' },
  { id: 'stage_sakura', labelId: 'Panggung Festival', labelEn: enSeed.ui.studioShortsMode.backdrops.stage_sakura, src: './thumbnails/banner_2.jpg' },
  { id: 'stage_glacier', labelId: 'Kutub Nordik', labelEn: enSeed.ui.studioShortsMode.backdrops.stage_glacier, src: './thumbnails/demo_vid_glacier.jpg' },
  { id: 'stage_aurora', labelId: 'Aurora Borealis', labelEn: enSeed.ui.studioShortsMode.backdrops.stage_aurora, src: './thumbnails/banner_3.jpg' },
];

const DURATION_PRESETS = [15, 30, 60, 90, 120, 180];
const SPEED_STEPS = [0.5, 1, 1.5, 2] as const;
const TIMER_STEPS = [0, 3, 10] as const;

export const StudioShortsMode: React.FC<StudioShortsModeProps> = ({
  currentUser,
  remixSourceId,
  remixSourceTitle,
  onClose,
  onOpenEditor,
  onRequireLogin,
  onModalOpenChange,
}) => {
  const { language, t, tf } = useT();
  const effectLabels = [
    t('No Effect', 'Tanpa Efek'),
    t('Kuro HUD', 'Kuro HUD'),
    t('Sakura Frame', 'Bingkai Sakura'),
    t('Studio Vignette', 'Vignette Studio'),
  ];
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recordedChunksRef = useRef<Blob[]>([]);
  const canvasLoopRafRef = useRef<number | null>(null);
  const compositeStreamRef = useRef<MediaStream | null>(null);
  const shortFileInputRef = useRef<HTMLInputElement>(null);
  const audioFileInputRef = useRef<HTMLInputElement>(null);
  const previewAudioRef = useRef<HTMLAudioElement | null>(null);
  const recordingAudioRef = useRef<HTMLAudioElement | null>(null);
  const synthTimerRef = useRef<number | null>(null);
  const synthCtxRef = useRef<AudioContext | null>(null);
  const backdropImgRef = useRef<HTMLImageElement | null>(null);
  const isMountedRef = useRef(true);

  const attachVideoRef = useCallback((el: HTMLVideoElement | null) => {
    if (videoRef.current && videoRef.current !== el) {
      releaseMediaElement(videoRef.current);
    }
    videoRef.current = el;
  }, []);

  useEffect(() => {
    releaseExclusivePreviewVideo();
  }, []);

  // Camera & Recording State
  const [facingMode, setFacingMode] = useState<'user' | 'environment'>('environment');
  const [cameraStatus, setCameraStatus] = useState<'initializing' | 'live' | 'denied' | 'unavailable'>('initializing');
  const [cameraErrorMsg, setCameraErrorMsg] = useState<string | null>(null);
  const [streamVersion, setStreamVersion] = useState(0);
  const [durationLimitSec, setDurationLimitSec] = useState<number>(15);
  const [showDurationModal, setShowDurationModal] = useState(false);

  // Remix metadata
  const [remixMeta, setRemixMeta] = useState<{ title: string; channelHandle: string } | null>(
    remixSourceTitle ? { title: remixSourceTitle, channelHandle: '' } : null
  );

  // Recording / Countdown
  const [isRecording, setIsRecording] = useState(false);
  const [recordedSec, setRecordedSec] = useState(0);
  const [countdownLeft, setCountdownLeft] = useState<number | null>(null);
  const [isSavingShort, setIsSavingShort] = useState(false);
  const [inlineError, setInlineError] = useState<string | null>(null);

  // Tool Rail State (collapsed by default -> 7 basic features matching Live UI, expand -> 12 full features)
  const [railCollapsed, setRailCollapsed] = useState(true);
  const [speedMultiplier, setSpeedMultiplier] = useState<number>(1);
  const [timerSec, setTimerSec] = useState<number>(0);
  const [effectIndex, setEffectIndex] = useState(0);
  const [greenScreenIdx, setGreenScreenIdx] = useState(0);
  const [retouchOn, setRetouchOn] = useState(false);
  const [filterIdx, setFilterIdx] = useState(0);
  const [lightingBoost, setLightingBoost] = useState<0 | 1 | 2>(0);
  const [flashOn, setFlashOn] = useState(false);
  const [gridOn, setGridOn] = useState(false);
  const [micMuted, setMicMuted] = useState(false);
  const [allowCommentsDefault, setAllowCommentsDefault] = useState(true);

  // Audio Drawer
  const [showAudioSheet, setShowAudioSheet] = useState(false);
  const [selectedAudio, setSelectedAudio] = useState<AudioTrackPreset | null>(null);
  const [playingPreviewId, setPlayingPreviewId] = useState<string | null>(null);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  useEffect(() => {
    if (!remixSourceId) return;
    let active = true;
    dataService
      .getDocument<VideoDoc>('videos', remixSourceId)
      .then((doc) => {
        if (!active || !doc) return;
        setRemixMeta({
          title: doc.title,
          channelHandle: doc.channelHandle || doc.channelName || '',
        });
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [remixSourceId]);

  useEffect(() => {
    onModalOpenChange?.(showDurationModal || showAudioSheet || countdownLeft !== null);
  }, [showDurationModal, showAudioSheet, countdownLeft, onModalOpenChange]);

  useEffect(() => {
    return () => {
      onModalOpenChange?.(false);
    };
  }, [onModalOpenChange]);

  useEffect(() => {
    if (streamRef.current) {
      streamRef.current.getAudioTracks().forEach((trk) => {
        trk.enabled = !micMuted;
      });
    }
  }, [micMuted]);

  const stopAudioPreview = useCallback(() => {
    if (previewAudioRef.current) {
      previewAudioRef.current.pause();
      previewAudioRef.current = null;
    }
    if (synthTimerRef.current !== null) {
      window.clearInterval(synthTimerRef.current);
      synthTimerRef.current = null;
    }
    if (synthCtxRef.current) {
      synthCtxRef.current = null;
      releaseSharedAudioContext('studio-shorts-audition');
    }
  }, []);

  const stopRecordingCanvas = useCallback(() => {
    if (canvasLoopRafRef.current !== null) {
      cancelAnimationFrame(canvasLoopRafRef.current);
      canvasLoopRafRef.current = null;
    }
    if (compositeStreamRef.current) {
      compositeStreamRef.current.getVideoTracks().forEach((trk) => trk.stop());
      compositeStreamRef.current = null;
    }
    if (recordingAudioRef.current) {
      recordingAudioRef.current.pause();
      recordingAudioRef.current = null;
    }
  }, []);

  const startCameraStream = useCallback(async (mode: 'user' | 'environment') => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((trk) => trk.stop());
      streamRef.current = null;
    }
    if (!isMountedRef.current) return;
    setCameraStatus('initializing');
    setCameraErrorMsg(null);

    const res = await acquireStudioCameraStream(mode, { wantAudio: true, noiseSuppression: true });
    if (!isMountedRef.current) {
      if (res.ok) res.stream.getTracks().forEach((trk) => trk.stop());
      return;
    }
    if (res.ok) {
      streamRef.current = res.stream;
      res.stream.getAudioTracks().forEach((trk) => {
        trk.enabled = !micMuted;
      });
      setCameraStatus('live');
      setCameraErrorMsg(null);
      setStreamVersion((v) => v + 1);
      if (flashOn) {
        void applyHardwareTorch(res.stream, true);
      }
      if (lightingBoost > 0) {
        void applyLightingExposure(res.stream, lightingBoost);
      }
    } else {
      setCameraStatus(res.reason);
      setCameraErrorMsg(res.message);
    }
  }, [micMuted, flashOn, lightingBoost]);

  useEffect(() => {
    let active = true;
    const init = async () => {
      if (active) {
        await startCameraStream(facingMode);
      }
    };
    void init();

    return () => {
      active = false;
      stopRecordingCanvas();
      stopAudioPreview();
      if (streamRef.current) {
        void applyHardwareTorch(streamRef.current, false);
        streamRef.current.getTracks().forEach((trk) => trk.stop());
        streamRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [facingMode]);

  // Automatically re-activate live camera when Android permissions change or Activity returns to foreground
  useEffect(() => {
    const handlePermissionOrFocus = () => {
      if (cameraStatus !== 'live') {
        void startCameraStream(facingMode);
      }
    };
    const handleVisibility = () => {
      if (document.visibilityState === 'visible' && cameraStatus !== 'live') {
        void startCameraStream(facingMode);
      }
    };
    window.addEventListener('kurotube:android-permissions-updated', handlePermissionOrFocus);
    window.addEventListener('focus', handlePermissionOrFocus);
    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      window.removeEventListener('kurotube:android-permissions-updated', handlePermissionOrFocus);
      window.removeEventListener('focus', handlePermissionOrFocus);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [cameraStatus, facingMode, startCameraStream]);

  // Attach MediaStream reliably via useLayoutEffect onto always-mounted <video>
  useLayoutEffect(() => {
    const videoEl = videoRef.current;
    const stream = streamRef.current;
    if (!videoEl || !stream) return;
    if (videoEl.srcObject !== stream) {
      videoEl.srcObject = stream;
    }
    videoEl.play().catch(() => {});
  }, [streamVersion, facingMode]);

  // Apply hardware torch and exposure whenever toggled
  useEffect(() => {
    if (cameraStatus === 'live') {
      void applyHardwareTorch(streamRef.current, flashOn);
    }
  }, [flashOn, cameraStatus]);

  useEffect(() => {
    if (cameraStatus === 'live') {
      void applyLightingExposure(streamRef.current, lightingBoost);
    }
  }, [lightingBoost, cameraStatus]);

  // Preload active green-screen backdrop image for canvas compositing during recording
  const activeFilter = FILTER_PRESETS[filterIdx] || FILTER_PRESETS[0];
  const activeBackdrop = GREEN_SCREEN_BACKDROPS[greenScreenIdx] || GREEN_SCREEN_BACKDROPS[0];

  useEffect(() => {
    if (!activeBackdrop.src) {
      backdropImgRef.current = null;
      return;
    }
    const img = new Image();
    img.src = activeBackdrop.src;
    img.onload = () => {
      backdropImgRef.current = img;
    };
  }, [activeBackdrop.src]);

  // Live Recording Timer (scales pace according to selected speedMultiplier)
  useEffect(() => {
    if (!isRecording) return;
    const interval = window.setInterval(() => {
      setRecordedSec((prev) => {
        const next = Number((prev + 0.2 * speedMultiplier).toFixed(1));
        if (next >= durationLimitSec) {
          window.clearInterval(interval);
          void handleStopRecording(durationLimitSec);
          return durationLimitSec;
        }
        return next;
      });
    }, 200);
    return () => window.clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isRecording, durationLimitSec, speedMultiplier]);

  // Countdown before recording
  useEffect(() => {
    if (countdownLeft === null) return;
    if (countdownLeft <= 0) {
      setCountdownLeft(null);
      beginActualRecording();
      return;
    }
    const timer = window.setTimeout(() => {
      setCountdownLeft((c) => (c !== null ? c - 1 : null));
    }, 1000);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [countdownLeft]);

  const combinedCssFilter = useMemo(() => {
    const parts: string[] = [];
    if (activeFilter.css !== 'none') parts.push(activeFilter.css);
    if (retouchOn) parts.push('brightness(1.06) contrast(0.95) saturate(1.08)');
    if (lightingBoost === 1) parts.push('brightness(1.16)');
    if (lightingBoost === 2) parts.push('brightness(1.32)');
    return parts.length > 0 ? parts.join(' ') : 'none';
  }, [activeFilter.css, retouchOn, lightingBoost]);

  const progressRatio = Math.min(1, durationLimitSec > 0 ? recordedSec / durationLimitSec : 0);

  const buildCompositeRecordingStream = (): MediaStream | null => {
    const srcStream = streamRef.current;
    const videoEl = videoRef.current;
    if (!srcStream) return null;

    // Composite onto portrait 720x1280 canvas so CSS filters, retouch, mirror, green screen, & effects bake into the saved Short!
    if (
      videoEl &&
      videoEl.readyState >= 2 &&
      typeof document !== 'undefined' &&
      typeof HTMLCanvasElement.prototype.captureStream === 'function'
    ) {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = 720;
        canvas.height = 1280;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const drawFrame = () => {
            ctx.save();
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.filter = combinedCssFilter !== 'none' ? combinedCssFilter : 'none';

            if (backdropImgRef.current) {
              ctx.drawImage(backdropImgRef.current, 0, 0, canvas.width, canvas.height);
              ctx.globalAlpha = 0.82;
            }

            const vw = videoEl.videoWidth || 720;
            const vh = videoEl.videoHeight || 1280;
            const targetRatio = canvas.width / canvas.height;
            const sourceRatio = vw / vh;
            let sx = 0;
            let sy = 0;
            let sw = vw;
            let sh = vh;
            if (sourceRatio > targetRatio) {
              sw = vh * targetRatio;
              sx = (vw - sw) / 2;
            } else {
              sh = vw / targetRatio;
              sy = (vh - sh) / 2;
            }

            if (facingMode === 'user') {
              ctx.translate(canvas.width, 0);
              ctx.scale(-1, 1);
            }
            ctx.drawImage(videoEl, sx, sy, sw, sh, 0, 0, canvas.width, canvas.height);
            ctx.restore();

            // Draw active studio frame overlay
            if (effectIndex === 1) {
              ctx.save();
              ctx.strokeStyle = 'rgba(56, 189, 248, 0.75)';
              ctx.lineWidth = 4;
              ctx.strokeRect(24, 24, canvas.width - 48, canvas.height - 48);
              ctx.restore();
            } else if (effectIndex === 2) {
              ctx.save();
              ctx.strokeStyle = 'rgba(244, 114, 182, 0.65)';
              ctx.lineWidth = 12;
              ctx.strokeRect(6, 6, canvas.width - 12, canvas.height - 12);
              ctx.restore();
            } else if (effectIndex === 3) {
              ctx.save();
              const grad = ctx.createRadialGradient(
                canvas.width / 2,
                canvas.height / 2,
                canvas.width * 0.35,
                canvas.width / 2,
                canvas.height / 2,
                canvas.height * 0.65
              );
              grad.addColorStop(0, 'rgba(0,0,0,0)');
              grad.addColorStop(1, 'rgba(0,0,0,0.72)');
              ctx.fillStyle = grad;
              ctx.fillRect(0, 0, canvas.width, canvas.height);
              ctx.restore();
            }

            canvasLoopRafRef.current = requestAnimationFrame(drawFrame);
          };

          canvasLoopRafRef.current = requestAnimationFrame(drawFrame);
          const captured = canvas.captureStream(30);
          srcStream.getAudioTracks().forEach((at) => captured.addTrack(at));
          compositeStreamRef.current = captured;
          return captured;
        }
      } catch {
        stopRecordingCanvas();
      }
    }

    return srcStream;
  };

  const beginActualRecording = () => {
    setInlineError(null);
    setRecordedSec(0);
    recordedChunksRef.current = [];

    if (cameraStatus !== 'live' || !streamRef.current) {
      setInlineError(t('Camera is not ready. Enable camera permission to record.', 'Kamera belum siap. Aktifkan izin kamera untuk merekam.'));
      return;
    }

    setIsRecording(true);
    soundManager.playToggleOn();

    if (selectedAudio?.srcUrl) {
      const a = new Audio(selectedAudio.srcUrl);
      a.loop = true;
      a.playbackRate = speedMultiplier;
      a.play().catch(() => {});
      recordingAudioRef.current = a;
    }

    const recordStream = buildCompositeRecordingStream();
    if (recordStream && typeof MediaRecorder !== 'undefined') {
      try {
        const preferredMime = MediaRecorder.isTypeSupported('video/webm;codecs=vp8,opus')
          ? 'video/webm;codecs=vp8,opus'
          : MediaRecorder.isTypeSupported('video/webm')
          ? 'video/webm'
          : '';
        const recorder = preferredMime
          ? new MediaRecorder(recordStream, { mimeType: preferredMime })
          : new MediaRecorder(recordStream);
        recorder.ondataavailable = (e) => {
          if (e.data && e.data.size > 0) recordedChunksRef.current.push(e.data);
        };
        recorder.start(250);
        mediaRecorderRef.current = recorder;
      } catch {
        mediaRecorderRef.current = null;
      }
    }
  };

  const handleToggleRecord = () => {
    if (isSavingShort) return;
    if (countdownLeft !== null) {
      soundManager.playCancel();
      setCountdownLeft(null);
      return;
    }
    if (isRecording) {
      void handleStopRecording(Math.max(1, Math.round(recordedSec)));
      return;
    }
    if (!currentUser) {
      soundManager.playConfirm();
      onRequireLogin();
      return;
    }
    if (cameraStatus !== 'live') {
      soundManager.playConfirm();
      if (window.AndroidPermission?.requestOfficialPermissions) {
        window.AndroidPermission.requestOfficialPermissions();
      }
      void startCameraStream(facingMode);
      return;
    }
    if (timerSec > 0) {
      soundManager.playConfirm();
      setCountdownLeft(timerSec);
    } else {
      beginActualRecording();
    }
  };

  const handleStopRecording = async (finalSec: number) => {
    setIsRecording(false);
    setIsSavingShort(true);
    setInlineError(null);

    try {
      const clampedDuration = Math.max(1, Math.min(180, Math.round(finalSec)));
      let videoUrl = '';
      let storagePath = '';
      let fileSizeBytes = 0;

      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
        await new Promise<void>((resolve) => {
          const rec = mediaRecorderRef.current!;
          rec.onstop = () => resolve();
          rec.stop();
        });
        const blob = new Blob(recordedChunksRef.current, { type: 'video/webm' });
        if (blob.size > 0) {
          storagePath = `/uploads/shorts/short_${Date.now()}.webm`;
          const up = await storageService.uploadBlob(storagePath, blob);
          videoUrl = up.downloadUrl;
          fileSizeBytes = blob.size;
        }
      }

      stopRecordingCanvas();

      if (!videoUrl) {
        setInlineError(t('Recording output is empty. Make sure the camera is active or import a video from gallery.', 'Hasil rekaman kosong. Pastikan kamera aktif atau impor video dari galeri.'));
        return;
      }

      const shortsUi = getLocaleUi(language).studioShortsMode;
      const thumbFallback = activeBackdrop.src || activeFilter.thumb || './thumbnails/demo_short_01.jpg';
      const selectedAudioTitle = selectedAudio
        ? selectedAudio.id === 'audio_sakura_beat'
          ? shortsUi.audioSakuraBeat
          : selectedAudio.titleEn || selectedAudio.title
        : '';
      const defaultTitle = remixMeta
        ? `Remix: ${remixMeta.title}`.slice(0, 95)
        : selectedAudio
        ? `Short • ${selectedAudioTitle}`.slice(0, 95)
        : `KuroTube Short (${clampedDuration}${t('s', 'd')})`;

      const remixDesc = remixMeta
        ? tf("remixFrom", "Remix dari {value1}{title}{value3}", { value1: remixMeta.channelHandle ? `${remixMeta.channelHandle} — ` : '', title: remixMeta.title, value3: selectedAudio ? ` • Audio: ${selectedAudioTitle}` : '' })
        : selectedAudio
        ? tf("audioSpeedX", "Audio: {selectedAudioTitle} ({artist}) • Kecepatan {speedMultiplier}x", { selectedAudioTitle, artist: selectedAudio.artist, speedMultiplier })
        : t(
            `Recorded with KuroTube Studio (${speedMultiplier}x)`,
            `Direkam dengan KuroTube Studio (${speedMultiplier}x)`
          );

      const videoId = `short_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
      const created = await createStudioVideoFromUpload({
        videoId,
        title: defaultTitle,
        description: remixDesc,
        videoUrl,
        storagePath,
        thumbnailUrl: thumbFallback,
        durationSec: clampedDuration,
        width: 720,
        height: 1280,
        codec: 'VP8 / WebM',
        fps: 30,
        fileSizeBytes,
        type: 'short',
        allowComments: allowCommentsDefault,
      });
      soundManager.playConfirm();
      onOpenEditor(created);
    } catch (err: any) {
      stopRecordingCanvas();
      setInlineError(err?.message || t('Failed to save Short recording.', 'Gagal menyimpan rekaman Short.'));
    } finally {
      setIsSavingShort(false);
      setRecordedSec(0);
    }
  };

  const handlePickShortFromGallery = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (!currentUser) {
      onRequireLogin();
      return;
    }
    const check = validateVideoFile(file);
    if (!check.valid) {
      setInlineError(check.error || t('Invalid Short video format.', 'Format video Short tidak valid.'));
      return;
    }
    setIsSavingShort(true);
    setInlineError(null);
    try {
      const meta = await extractVideoMetadataAndCandidates(file);
      const videoId = `short_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
      const path = `/uploads/shorts/${videoId}.mp4`;
      const uploaded = storageService.uploadBlobResumable
        ? await storageService.uploadBlobResumable(path, file, {
            uploadId: videoId,
            chunkSizeBytes: 256 * 1024,
          })
        : await storageService.uploadBlob(path, file);
      let thumbUrl = './thumbnails/demo_short_04.jpg';
      if (meta.candidateThumbnails.length > 0) {
        const upThumb = await storageService.uploadBlob(
          `/uploads/thumbnails/${videoId}_thumb.jpg`,
          meta.candidateThumbnails[0].blob
        );
        thumbUrl = upThumb.downloadUrl;
      }
      const baseTitle = file.name.replace(/\.[^/.]+$/, '').slice(0, 90) || t('New Short', 'Short Baru');
      const created = await createStudioVideoFromUpload({
        videoId,
        title: remixMeta ? `Remix: ${baseTitle}`.slice(0, 95) : baseTitle,
        description: remixMeta ? tf("remixOf", "Remix dari {title}", { title: remixMeta.title }) : '',
        videoUrl: uploaded.downloadUrl,
        storagePath: path,
        thumbnailUrl: thumbUrl,
        durationSec: Math.min(durationLimitSec, Math.max(1, Math.round(meta.durationSec))),
        width: meta.width || 720,
        height: meta.height || 1280,
        codec: meta.codec,
        fps: meta.fps,
        fileSizeBytes: file.size,
        type: 'short',
        allowComments: allowCommentsDefault,
      });
      soundManager.playNavigation();
      onOpenEditor(created, meta.candidateThumbnails);
    } catch (err: any) {
      setInlineError(err?.message || t('Failed to import Short video.', 'Gagal mengimpor video Short.'));
    } finally {
      setIsSavingShort(false);
    }
  };

  const handleAuditionAudio = (track: AudioTrackPreset) => {
    const wasSame = playingPreviewId === track.id;
    stopAudioPreview();
    if (wasSame) {
      setPlayingPreviewId(null);
      return;
    }
    if (track.srcUrl) {
      const audio = new Audio(track.srcUrl);
      audio.onended = () => setPlayingPreviewId(null);
      audio.play().catch(() => {});
      previewAudioRef.current = audio;
    } else if (typeof window !== 'undefined') {
      try {
        const ctx = acquireSharedAudioContext('studio-shorts-audition');
        if (!ctx) return;
        synthCtxRef.current = ctx;
        const bpm = track.synthBpm || 100;
        const beatMs = Math.round(60000 / bpm);
        let step = 0;
        const playBeat = () => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          const notes = track.id.includes('neon') ? [220, 277.18, 329.63, 440] : [261.63, 329.63, 392, 493.88];
          osc.type = track.id.includes('neon') ? 'sawtooth' : 'triangle';
          osc.frequency.value = notes[step % notes.length];
          gain.gain.setValueAtTime(0.08, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
          osc.connect(gain).connect(ctx.destination);
          osc.start();
          osc.stop(ctx.currentTime + 0.26);
          step++;
        };
        playBeat();
        synthTimerRef.current = window.setInterval(() => {
          if (step >= 8) {
            stopAudioPreview();
            setPlayingPreviewId(null);
          } else {
            playBeat();
          }
        }, beatMs);
      } catch {}
    }
    setPlayingPreviewId(track.id);
  };

  const handleUploadCustomAudio = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const url = URL.createObjectURL(file);
    setSelectedAudio({
      id: `custom_${Date.now()}`,
      title: file.name.replace(/\.[^/.]+$/, '').slice(0, 36),
      artist: t('Device Audio', 'Audio Perangkat'),
      durationSec: 30,
      srcUrl: url,
    });
    setShowAudioSheet(false);
  };

  return (
    <div className="fixed inset-0 w-full h-full z-10 overflow-hidden bg-[#05070b] text-white font-['KuroFont'] select-none">
      <input
        ref={shortFileInputRef}
        type="file"
        accept="video/*"
        onChange={handlePickShortFromGallery}
        className="hidden"
      />
      <input
        ref={audioFileInputRef}
        type="file"
        accept="audio/*"
        onChange={handleUploadCustomAudio}
        className="hidden"
      />

      {/* Fullscreen Viewfinder Layer */}
      <div
        className={`absolute inset-0 w-full h-full bg-[#070a10] overflow-hidden ${
          flashOn ? 'ring-8 ring-inset ring-white/45' : ''
        }`}
      >
        {activeBackdrop.src && (
          <img
            src={activeBackdrop.src}
            alt={
              getLocaleUi(language).studioShortsMode.backdrops[
                activeBackdrop.id as keyof ReturnType<typeof getLocaleUi>['studioShortsMode']['backdrops']
              ] || activeBackdrop.labelEn
            }
            style={combinedCssFilter !== 'none' ? { filter: combinedCssFilter } : undefined}
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}

        {/* Always-mounted live hardware camera <video> so stream binding never hits a null ref */}
        <video
          ref={attachVideoRef}
          autoPlay
          muted
          playsInline
          style={{
            ...(combinedCssFilter !== 'none' ? { filter: combinedCssFilter } : {}),
            ...(facingMode === 'user' ? { transform: 'scaleX(-1)' } : {}),
          }}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-200 ${
            cameraStatus !== 'live'
              ? 'opacity-0 pointer-events-none'
              : activeBackdrop.src
              ? 'opacity-80'
              : 'opacity-100'
          }`}
        />

        {/* Initializing Camera State */}
        {cameraStatus === 'initializing' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2.5 bg-[#070a10] z-10 px-6 text-center">
            <Loader2 className="w-8 h-8 text-[#38bdf8] animate-spin" />
            <span className="text-xs font-semibold text-slate-300">
              {t('Connecting device camera...', 'Menghubungkan kamera perangkat...')}
            </span>
          </div>
        )}

        {/* Explicit Permission Required / Hardware Unavailable State (no static demo backdrop) */}
        {(cameraStatus === 'denied' || cameraStatus === 'unavailable') && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#070a10] z-10 px-6 text-center">
            <div className="w-14 h-14 rounded-2xl bg-[#101828] border border-[#24324c] flex items-center justify-center text-[#38bdf8]">
              <Camera className="w-7 h-7" />
            </div>
            <div className="space-y-1 max-w-xs">
              <h3 className="text-sm font-bold text-white">
                {cameraStatus === 'denied'
                  ? t('Enable Camera & Microphone', 'Aktifkan Kamera & Mikrofon')
                  : t('Camera Unavailable', 'Kamera Tidak Tersedia')}
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                {cameraErrorMsg || t('Allow camera and microphone access to start recording Shorts.', 'Izinkan akses kamera dan mikrofon untuk mulai merekam Shorts.')}
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
              <button
                type="button"
                data-sfx="confirm"
                onClick={() => {
                  if (cameraStatus === 'denied' && window.AndroidPermission?.requestOfficialPermissions) {
                    window.AndroidPermission.requestOfficialPermissions();
                  }
                  void startCameraStream(facingMode);
                }}
                className="kuro-press min-h-[42px] px-4 rounded-full bg-white/85 hover:bg-white border border-white backdrop-blur-xl backdrop-saturate-150 shadow-[inset_0_1px_2px_rgba(255,255,255,0.95),0_6px_20px_rgba(0,0,0,0.32)] text-[#050811] text-xs font-bold cursor-pointer inline-flex items-center gap-1.5"
              >
                <Camera className="w-3.5 h-3.5" />
                <span>{cameraStatus === 'denied' ? t('Allow Camera', 'Izinkan Kamera') : t('Try Again', 'Coba Lagi')}</span>
              </button>
              {typeof window !== 'undefined' && window.AndroidPermission?.openAppSettings && (
                <button
                  type="button"
                  data-sfx="navigation"
                  onClick={() => window.AndroidPermission?.openAppSettings()}
                  className="kuro-press min-h-[42px] px-4 rounded-full bg-white/[0.18] hover:bg-white/[0.28] border border-white/35 backdrop-blur-xl backdrop-saturate-150 shadow-[inset_0_1px_1px_rgba(255,255,255,0.42),0_6px_18px_rgba(0,0,0,0.28)] text-white text-xs font-semibold cursor-pointer inline-flex items-center gap-1.5"
                >
                  <Settings className="w-3.5 h-3.5" />
                  <span>{t('Settings', 'Pengaturan')}</span>
                </button>
              )}
            </div>
          </div>
        )}

        {/* Rule of Thirds Grid Guide */}
        {gridOn && (
          <div className="absolute inset-4 rounded-2xl border border-white/25 grid grid-cols-3 grid-rows-3 pointer-events-none z-10">
            <div className="border-r border-b border-white/20" />
            <div className="border-r border-b border-white/20" />
            <div className="border-b border-white/20" />
            <div className="border-r border-b border-white/20" />
            <div className="border-r border-b border-white/20" />
            <div className="border-b border-white/20" />
            <div className="border-r border-white/20" />
            <div className="border-r border-white/20" />
          </div>
        )}

        {/* Active Effect Overlay */}
        {effectIndex === 1 && (
          <div className="absolute inset-4 rounded-3xl border border-[#38bdf8]/60 pointer-events-none flex items-start justify-between p-3 z-10">
            <span className="px-2 py-0.5 rounded bg-black/65 text-[10px] font-mono font-bold text-[#38bdf8]">
              REC // {speedMultiplier}X • {durationLimitSec}S
            </span>
            <img src="./KuroCon.png" alt="" className="w-8 h-8 object-contain" />
          </div>
        )}
        {effectIndex === 2 && (
          <div className="absolute inset-0 pointer-events-none border-[6px] border-pink-400/50 rounded-3xl z-10" />
        )}
        {effectIndex === 3 && (
          <div
            className="absolute inset-0 pointer-events-none z-10"
            style={{ background: 'radial-gradient(circle, rgba(0,0,0,0) 45%, rgba(0,0,0,0.72) 100%)' }}
          />
        )}

        {/* Explicit RGBA linear-gradient Scrims for readability */}
        <div
          className="absolute inset-x-0 top-0 h-28 pointer-events-none z-10"
          style={{
            background: 'linear-gradient(to bottom, rgba(0,0,0,0.68) 0%, rgba(0,0,0,0.24) 55%, rgba(0,0,0,0) 100%)',
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-56 pointer-events-none z-10"
          style={{
            background: 'linear-gradient(to top, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.42) 55%, rgba(0,0,0,0) 100%)',
          }}
        />
      </div>

      {/* Top Recording Progress Bar (0 -> 15..180s) */}
      <div className="absolute top-0 left-0 right-0 z-30 h-1 bg-white/20 overflow-hidden">
        <div
          className="w-full h-full bg-[#ff0033] origin-left transition-transform duration-150"
          style={{ transform: `scaleX(${progressRatio})` }}
        />
      </div>

      {/* Top Bar: X | Tambahkan audio pill | Duration 15..180 pill (Frosted Glassmorphism) */}
      <div className="absolute top-0 left-0 right-0 z-30 pt-3 px-3.5 grid grid-cols-[44px_1fr_44px] items-center gap-2">
        <button
          type="button"
          data-sfx="cancel"
          onClick={onClose}
          aria-label={t('Close Shorts Camera', 'Tutup Kamera Shorts')}
          className="kuro-press w-10 h-10 rounded-full bg-white/[0.18] hover:bg-white/[0.28] border border-white/35 backdrop-blur-xl backdrop-saturate-150 shadow-[inset_0_1px_1px_rgba(255,255,255,0.45),inset_0_-1px_2px_rgba(0,0,0,0.18),0_6px_18px_rgba(0,0,0,0.28)] flex items-center justify-center text-white transition-colors duration-150 cursor-pointer justify-self-start"
        >
          <X className="w-5 h-5" />
        </button>

        <button
          type="button"
          data-testid="shorts_add_audio_button"
          data-sfx="confirm"
          onClick={() => setShowAudioSheet(true)}
          className={`kuro-press justify-self-center max-w-full min-h-[38px] px-4 rounded-full backdrop-blur-xl backdrop-saturate-150 border flex items-center gap-2 text-xs sm:text-sm font-semibold text-white transition-colors duration-150 cursor-pointer ${
            selectedAudio
              ? 'bg-[#2596be]/45 hover:bg-[#2596be]/60 border-[#7dd3fc]/80 shadow-[inset_0_1px_1px_rgba(255,255,255,0.52),0_6px_20px_rgba(37,150,190,0.38)]'
              : 'bg-white/[0.18] hover:bg-white/[0.28] border-white/35 shadow-[inset_0_1px_1px_rgba(255,255,255,0.45),inset_0_-1px_2px_rgba(0,0,0,0.18),0_6px_18px_rgba(0,0,0,0.28)]'
          }`}
        >
          <Music className="w-4 h-4 shrink-0" />
          <span className="truncate">
            {selectedAudio
              ? selectedAudio.id === 'audio_sakura_beat'
                ? getLocaleUi(language).studioShortsMode.audioSakuraBeat
                : selectedAudio.titleEn || selectedAudio.title
              : t('Add sound', 'Tambahkan audio')}
          </span>
        </button>

        <button
          type="button"
          data-testid="shorts_duration_button"
          data-sfx="confirm"
          onClick={() => setShowDurationModal(true)}
          aria-label={tf("shortsDurationSeconds15To180", "Durasi Shorts {durationLimitSec} detik (15 sampai 180 detik)", { durationLimitSec })}
          className="kuro-press w-11 h-11 rounded-full bg-white/[0.18] hover:bg-white/[0.28] border border-white/35 backdrop-blur-xl backdrop-saturate-150 shadow-[inset_0_1px_1px_rgba(255,255,255,0.45),inset_0_-1px_2px_rgba(0,0,0,0.18),0_6px_18px_rgba(0,0,0,0.28)] flex flex-col items-center justify-center text-white transition-colors duration-150 cursor-pointer justify-self-end"
        >
          <span className="text-xs font-bold leading-none tabular-nums">
            {durationLimitSec}
          </span>
          <span className="text-[8px] font-semibold text-white/90 leading-none mt-0.5">{t('sec', 'dtk')}</span>
        </button>
      </div>

      {/* Top Status: Live Recording Timer, Remix Context, Active Effect Pill, or Inline Error */}
      <div className="absolute top-16 left-0 right-0 z-20 px-4 flex flex-col items-center gap-1.5 pointer-events-none">
        {isRecording && (
          <div className="px-3 py-1 rounded-full bg-[#ff0033] text-white text-xs font-mono font-bold flex items-center gap-1.5 shadow-lg">
            <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
            <span>
              {formatDurationSec(recordedSec)} / {formatDurationSec(durationLimitSec)}
            </span>
          </div>
        )}
        {!isRecording && remixMeta && (
          <div className="px-3 py-1 rounded-full bg-black/60 border border-[#38bdf8]/40 text-[11px] font-semibold text-[#38bdf8] max-w-[76%] truncate">
            Remix: {remixMeta.title}
          </div>
        )}
        {!isRecording && effectIndex > 0 && (
          <div className="px-2.5 py-0.5 rounded-full bg-black/55 border border-white/20 text-[10px] font-semibold text-slate-200">
            {effectLabels[effectIndex]}
          </div>
        )}
        {inlineError && (
          <div className="px-3 py-1 rounded-full bg-rose-950/90 border border-rose-500/50 text-[11px] font-semibold text-rose-200 max-w-[82%] text-center">
            {inlineError}
          </div>
        )}
      </div>

      {/* Right Vertical Collapsible Tool Rail — Multi-layered Frosted Glassmorphism */}
      <div className="absolute right-2.5 top-[68px] z-30 flex flex-col justify-start">
        <div className="max-h-[calc(100dvh-268px)] rounded-2xl bg-slate-900/35 border border-white/30 backdrop-blur-xl backdrop-saturate-150 shadow-[inset_0_1px_1px_rgba(255,255,255,0.34),0_10px_28px_rgba(0,0,0,0.34)] flex flex-col items-center w-[58px] overflow-hidden">
          <div className="w-full flex-1 min-h-0 overflow-y-auto no-scrollbar py-1.5 px-1 flex flex-col items-center gap-1">
            <RailActionButton
              label={t('Flip', 'Balik')}
              sfx="regular"
              onClick={() => setFacingMode((f) => (f === 'user' ? 'environment' : 'user'))}
              icon={<RefreshCw className="w-[15px] h-[15px]" />}
            />
            <RailActionButton
              label={t('Speed', 'Kecepatan')}
              sfx="regular"
              badge={`${speedMultiplier}x`}
              active={speedMultiplier !== 1}
              onClick={() => {
                const idx = SPEED_STEPS.indexOf(speedMultiplier as any);
                setSpeedMultiplier(SPEED_STEPS[(idx + 1) % SPEED_STEPS.length]);
              }}
              icon={<Gauge className="w-[15px] h-[15px]" />}
            />
            <RailActionButton
              label={t('Timer', 'Timer')}
              sfx="regular"
              badge={timerSec > 0 ? `${timerSec}${t('s', 'd')}` : undefined}
              active={timerSec > 0}
              onClick={() => {
                const idx = TIMER_STEPS.indexOf(timerSec as any);
                setTimerSec(TIMER_STEPS[(idx + 1) % TIMER_STEPS.length]);
              }}
              icon={<Timer className="w-[15px] h-[15px]" />}
            />
            <RailActionButton
              label={t('Effects', 'Efek')}
              sfx="regular"
              active={effectIndex > 0}
              onClick={() => setEffectIndex((i) => (i + 1) % effectLabels.length)}
              icon={<Sparkles className="w-[15px] h-[15px]" />}
            />
            <RailActionButton
              label={t('Filters', 'Filter')}
              sfx="regular"
              badge={filterIdx > 0 ? activeFilter.label : undefined}
              active={filterIdx > 0}
              onClick={() => setFilterIdx((i) => (i + 1) % FILTER_PRESETS.length)}
              icon={<Aperture className="w-[15px] h-[15px]" />}
            />
            <RailActionButton
              label={t('Backdrop', 'Latar')}
              sfx="regular"
              active={greenScreenIdx > 0}
              onClick={() => setGreenScreenIdx((i) => (i + 1) % GREEN_SCREEN_BACKDROPS.length)}
              icon={<ImageIcon className="w-[15px] h-[15px]" />}
            />
            <RailActionButton
              label={t('Lighting', 'Cahaya')}
              sfx="regular"
              badge={lightingBoost > 0 ? `+${lightingBoost}` : undefined}
              active={lightingBoost > 0}
              onClick={() => setLightingBoost((b) => ((b + 1) % 3) as 0 | 1 | 2)}
              icon={<Sun className="w-[15px] h-[15px]" />}
            />

            <AnimatedExpandablePanel
              isOpen={!railCollapsed}
              className="w-full flex flex-col items-center gap-1 pt-1 border-t border-white/15"
            >
              <RailActionButton
                label={t('Retouch', 'Retouch')}
                sfx={retouchOn ? 'toggleOff' : 'toggleOn'}
                active={retouchOn}
                onClick={() => setRetouchOn((v) => !v)}
                icon={<Wand2 className="w-[15px] h-[15px]" />}
              />
              <RailActionButton
                label="Flash"
                sfx={flashOn ? 'toggleOff' : 'toggleOn'}
                active={flashOn}
                onClick={() => setFlashOn((f) => !f)}
                icon={<Zap className="w-[15px] h-[15px]" />}
              />
              <RailActionButton
                label="Grid"
                sfx={gridOn ? 'toggleOff' : 'toggleOn'}
                active={gridOn}
                onClick={() => setGridOn((g) => !g)}
                icon={<Grid3X3 className="w-[15px] h-[15px]" />}
              />
              <RailActionButton
                label={t('Mic', 'Mikrofon')}
                sfx={micMuted ? 'toggleOn' : 'toggleOff'}
                active={micMuted}
                onClick={() => setMicMuted((m) => !m)}
                icon={micMuted ? <MicOff className="w-[15px] h-[15px]" /> : <Mic className="w-[15px] h-[15px]" />}
              />
              <RailActionButton
                label={t('Comments', 'Komentar')}
                sfx={allowCommentsDefault ? 'toggleOff' : 'toggleOn'}
                active={!allowCommentsDefault}
                onClick={() => setAllowCommentsDefault((c) => !c)}
                icon={<MessageSquare className="w-[15px] h-[15px]" />}
              />
            </AnimatedExpandablePanel>
          </div>

          <button
            type="button"
            data-testid="shorts_rail_toggle"
            data-sfx={railCollapsed ? 'confirm' : 'cancel'}
            onClick={() => setRailCollapsed((c) => !c)}
            className="kuro-press w-full py-1.5 border-t border-white/25 bg-white/[0.14] hover:bg-white/[0.24] backdrop-blur-lg flex flex-col items-center gap-0.5 text-[8.5px] font-semibold text-white cursor-pointer shrink-0 transition-colors"
          >
            <ChevronUp
              className={`w-3.5 h-3.5 transition-transform duration-200 ${
                railCollapsed ? 'rotate-180' : 'rotate-0'
              }`}
            />
            <span>{railCollapsed ? t('More', 'Buka') : t('Less', 'Tutup')}</span>
          </button>
        </div>
      </div>

      {/* Bottom Capture Controls above Mode Bar — Frosted Glassmorphism */}
      <div className="absolute bottom-20 left-0 right-0 z-30 px-4 grid grid-cols-[1fr_auto_1fr] items-center gap-2">
        {/* Left: "Tambahkan" Gallery Picker */}
        <button
          type="button"
          data-sfx="confirm"
          onClick={() => {
            if (!currentUser) {
              onRequireLogin();
              return;
            }
            shortFileInputRef.current?.click();
          }}
          className="kuro-press justify-self-start flex flex-col items-center gap-1 cursor-pointer shrink-0"
        >
          <div className="w-11 h-11 rounded-xl overflow-hidden border-2 border-white/60 bg-white/[0.18] backdrop-blur-xl shadow-[inset_0_1px_1px_rgba(255,255,255,0.45),0_6px_18px_rgba(0,0,0,0.32)] relative">
            <img
              src="./thumbnails/demo_short_04.jpg"
              alt={t('Add from gallery', 'Tambahkan dari galeri')}
              className="w-full h-full object-cover opacity-90"
            />
          </div>
          <span className="text-[11px] font-semibold text-white [text-shadow:0_1px_4px_rgba(0,0,0,0.85)]">
            {t('Add', 'Tambahkan')}
          </span>
        </button>

        {/* Center: Frosted Glass Outer Ring + White Circular Record Button */}
        <button
          type="button"
          data-testid="shorts_record_button"
          data-sfx="none"
          disabled={isSavingShort}
          onClick={handleToggleRecord}
          aria-label={isRecording ? t('Stop Shorts recording', 'Hentikan rekaman Shorts') : t('Start Shorts recording', 'Mulai rekam Shorts')}
          className="kuro-press justify-self-center relative w-[74px] h-[74px] rounded-full bg-white/[0.16] border-4 border-white/65 backdrop-blur-xl backdrop-saturate-150 shadow-[inset_0_1px_2px_rgba(255,255,255,0.5),0_8px_24px_rgba(0,0,0,0.36)] flex items-center justify-center cursor-pointer shrink-0"
        >
          {isSavingShort ? (
            <Loader2 className="w-7 h-7 text-white animate-spin" />
          ) : isRecording ? (
            <span className="w-7 h-7 rounded-md bg-[#ff0033] flex items-center justify-center shadow-md">
              <Square className="w-3.5 h-3.5 text-white fill-white" />
            </span>
          ) : (
            <span className="w-[54px] h-[54px] rounded-full bg-white shadow-[0_2px_10px_rgba(255,255,255,0.4)]" />
          )}
        </button>

        {/* Right: Circular Frosted-Framed Filter Swatches */}
        <div className="justify-self-end flex items-center gap-1.5 overflow-x-auto no-scrollbar max-w-[116px] sm:max-w-[140px]">
          {FILTER_PRESETS.map((preset, idx) => {
            const active = filterIdx === idx;
            return (
              <button
                key={preset.id}
                type="button"
                data-sfx="regular"
                onClick={() => setFilterIdx(idx)}
                aria-label={`Filter ${preset.label}`}
                className={`kuro-press w-9 h-9 rounded-full overflow-hidden border-2 backdrop-blur-md shrink-0 cursor-pointer transition-transform shadow-[0_4px_12px_rgba(0,0,0,0.34)] ${
                  active ? 'border-white scale-110 ring-2 ring-[#38bdf8]/70' : 'border-white/45 opacity-85'
                }`}
              >
                <img
                  src={preset.thumb}
                  alt={preset.label}
                  style={preset.css !== 'none' ? { filter: preset.css } : undefined}
                  className="w-full h-full object-cover"
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Portaled Overlays & Bottom Sheets */}
      {typeof document !== 'undefined' &&
        createPortal(
          <>
            <AnimatePresence>
              {countdownLeft !== null && (
                <AnimatedFade
                  key="shorts-countdown"
                  className="fixed inset-0 z-[90] bg-black/55 flex flex-col items-center justify-center gap-2 pointer-events-auto"
                >
                  <div className="text-7xl font-black text-white tabular-nums">
                    {countdownLeft}
                  </div>
                  <button
                    type="button"
                    data-sfx="cancel"
                    onClick={() => setCountdownLeft(null)}
                    className="kuro-press px-4 py-2 rounded-full bg-white/[0.18] hover:bg-white/[0.28] border border-white/35 backdrop-blur-xl backdrop-saturate-150 shadow-[inset_0_1px_1px_rgba(255,255,255,0.42),0_6px_18px_rgba(0,0,0,0.3)] text-xs font-bold text-white cursor-pointer"
                  >
                    {t('Cancel Timer', 'Batalkan Timer')}
                  </button>
                </AnimatedFade>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {showDurationModal && (
                <AnimatedBackdrop
                  key="shorts-duration-modal"
                  data-sfx="cancel"
                  className="fixed inset-0 z-[90] bg-black/80 flex items-end justify-center p-3 pb-5"
                  onClick={() => setShowDurationModal(false)}
                >
                  <AnimatedBottomSheet
                    ariaLabel={t('Shorts Video Duration', 'Durasi Video Shorts')}
                    onClick={(e) => e.stopPropagation()}
                    className="w-full max-w-md rounded-3xl bg-[#111622] border border-white/15 p-5 space-y-4 shadow-2xl"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-base font-bold text-white">{t('Shorts Video Duration', 'Durasi Video Shorts')}</h3>
                        <p className="text-xs text-slate-400">
                          {t('Choose a recording limit from 15 to 180 seconds', 'Pilih batas durasi rekaman 15 hingga 180 detik')}
                        </p>
                      </div>
                      <button
                        type="button"
                        data-sfx="cancel"
                        onClick={() => setShowDurationModal(false)}
                        aria-label={t('Close duration modal', 'Tutup modal durasi')}
                        className="kuro-press w-9 h-9 rounded-full bg-white/[0.18] hover:bg-white/[0.28] border border-white/35 backdrop-blur-xl backdrop-saturate-150 shadow-[inset_0_1px_1px_rgba(255,255,255,0.42)] flex items-center justify-center text-white cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="text-center py-2">
                      <span className="text-3xl font-black text-white tabular-nums">{durationLimitSec}</span>
                      <span className="text-sm font-semibold text-slate-300 ml-1.5">{t('seconds', 'detik')}</span>
                      <div className="text-[11px] text-slate-400 mt-0.5">
                        ({formatDurationSec(durationLimitSec)} • {t('range 15–180 seconds', 'rentang 15–180 detik')})
                      </div>
                    </div>

                    <input
                      type="range"
                      min={15}
                      max={180}
                      step={5}
                      value={durationLimitSec}
                      onChange={(e) => setDurationLimitSec(Number(e.target.value))}
                      aria-label={t('Shorts video duration slider 15 to 180 seconds', 'Slider durasi Video Shorts 15 hingga 180 detik')}
                      className="w-full accent-white cursor-pointer"
                    />

                    <div className="grid grid-cols-3 gap-2">
                      {DURATION_PRESETS.map((sec) => {
                        const selected = durationLimitSec === sec;
                        return (
                          <button
                            key={sec}
                            type="button"
                            data-sfx="confirm"
                            onClick={() => {
                              setDurationLimitSec(sec);
                              setShowDurationModal(false);
                            }}
                            className={`kuro-press min-h-[42px] rounded-xl text-xs font-bold border backdrop-blur-xl backdrop-saturate-150 transition-colors cursor-pointer ${
                              selected
                                ? 'bg-white/85 text-[#050811] border-white shadow-[inset_0_1px_2px_rgba(255,255,255,0.95),0_6px_18px_rgba(255,255,255,0.25)]'
                                : 'bg-white/[0.14] hover:bg-white/[0.22] text-white border-white/30 shadow-[inset_0_1px_1px_rgba(255,255,255,0.32)]'
                            }`}
                          >
                            {sec} {t('sec', 'detik')}
                          </button>
                        );
                      })}
                    </div>
                  </AnimatedBottomSheet>
                </AnimatedBackdrop>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {showAudioSheet && (
                <AnimatedBackdrop
                  key="shorts-audio-sheet"
                  data-sfx="cancel"
                  className="fixed inset-0 z-[90] bg-black/80 flex items-end justify-center p-3 pb-5"
                  onClick={() => setShowAudioSheet(false)}
                >
                  <AnimatedBottomSheet
                    ariaLabel={t('Add Shorts Audio', 'Tambahkan Audio Shorts')}
                    onClick={(e) => e.stopPropagation()}
                    className="w-full max-w-md rounded-3xl bg-[#111622] border border-white/15 p-5 space-y-3 max-h-[82vh] overflow-y-auto shadow-2xl"
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="text-base font-bold text-white flex items-center gap-2">
                        <Music className="w-4 h-4 text-[#f472b6]" />
                        <span>{t('Add Shorts Audio', 'Tambahkan Audio Shorts')}</span>
                      </h3>
                      <button
                        type="button"
                        data-sfx="cancel"
                        onClick={() => setShowAudioSheet(false)}
                        aria-label={t('Close audio picker', 'Tutup pilihan audio')}
                        className="kuro-press w-9 h-9 rounded-full bg-white/[0.18] hover:bg-white/[0.28] border border-white/35 backdrop-blur-xl backdrop-saturate-150 shadow-[inset_0_1px_1px_rgba(255,255,255,0.42)] flex items-center justify-center text-white cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="space-y-2">
                      {BUNDLED_AUDIO_PRESETS.map((trk) => {
                        const selected = selectedAudio?.id === trk.id;
                        const playing = playingPreviewId === trk.id;
                        const trkTitle =
                          trk.id === 'audio_sakura_beat'
                            ? getLocaleUi(language).studioShortsMode.audioSakuraBeat
                            : trk.titleEn || trk.title;
                        return (
                          <div
                            key={trk.id}
                            className={`p-3 rounded-2xl border flex items-center justify-between gap-2 ${
                              selected
                                ? 'bg-white/15 border-white'
                                : 'bg-white/5 border-white/10'
                            }`}
                          >
                            <button
                              type="button"
                              data-sfx={playing ? 'toggleOff' : 'toggleOn'}
                              onClick={() => handleAuditionAudio(trk)}
                              className="kuro-press w-10 h-10 rounded-xl bg-white/[0.18] hover:bg-white/[0.28] border border-white/30 backdrop-blur-lg shadow-[inset_0_1px_1px_rgba(255,255,255,0.38)] flex items-center justify-center text-white shrink-0 cursor-pointer"
                              aria-label={`${t('Play', 'Putar')} ${trkTitle}`}
                            >
                              {playing ? (
                                <Volume2 className="w-4 h-4 text-[#38bdf8] animate-pulse" />
                              ) : (
                                <Play className="w-4 h-4" />
                              )}
                            </button>
                            <div className="flex-1 min-w-0">
                              <div className="text-xs font-bold text-white truncate">{trkTitle}</div>
                              <div className="text-[11px] text-slate-400 truncate">
                                {trk.artist} • {trk.durationSec}{t('s', 'd')}
                              </div>
                            </div>
                            <button
                              type="button"
                              data-sfx="confirm"
                              onClick={() => {
                                setSelectedAudio(trk);
                                setShowAudioSheet(false);
                              }}
                              className="kuro-press min-h-[36px] px-3.5 rounded-full bg-white/85 hover:bg-white border border-white backdrop-blur-xl shadow-[inset_0_1px_2px_rgba(255,255,255,0.95)] text-[#050811] text-xs font-bold shrink-0 cursor-pointer"
                            >
                              {selected ? <Check className="w-4 h-4" /> : t('Use', 'Pakai')}
                            </button>
                          </div>
                        );
                      })}
                    </div>

                    <div className="flex items-center gap-2 pt-2 border-t border-white/10">
                      <button
                        type="button"
                        data-sfx="confirm"
                        onClick={() => audioFileInputRef.current?.click()}
                        className="kuro-press flex-1 min-h-[42px] rounded-xl bg-white/[0.16] hover:bg-white/[0.26] border border-white/30 backdrop-blur-xl backdrop-saturate-150 shadow-[inset_0_1px_1px_rgba(255,255,255,0.38)] text-xs font-bold text-white flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Upload className="w-4 h-4" />
                        <span>{t('Choose MP3 / Audio from Device', 'Pilih MP3 / Audio dari HP')}</span>
                      </button>
                      {selectedAudio && (
                        <button
                          type="button"
                          data-sfx="cancel"
                          onClick={() => {
                            setSelectedAudio(null);
                            setShowAudioSheet(false);
                          }}
                          className="kuro-press min-h-[42px] px-4 rounded-xl bg-rose-500/25 hover:bg-rose-500/35 border border-rose-400/50 backdrop-blur-xl shadow-[inset_0_1px_1px_rgba(255,255,255,0.25)] text-xs font-bold text-rose-200 cursor-pointer"
                        >
                          {t('Remove Audio', 'Lepas Audio')}
                        </button>
                      )}
                    </div>
                  </AnimatedBottomSheet>
                </AnimatedBackdrop>
              )}
            </AnimatePresence>
          </>,
          document.body
        )}
    </div>
  );
};

interface RailActionButtonProps {
  label: string;
  icon: React.ReactNode;
  active?: boolean;
  badge?: string;
  sfx?: SoundKey | 'none';
  onClick: () => void;
}

const RailActionButton: React.FC<RailActionButtonProps> = ({
  label,
  icon,
  active = false,
  badge,
  sfx,
  onClick,
}) => (
  <button
    type="button"
    data-sfx={sfx}
    onClick={onClick}
    className="kuro-press w-full py-[3px] flex flex-col items-center gap-[3px] text-center cursor-pointer group shrink-0"
  >
    <div
      className={`relative w-[28px] h-[28px] rounded-full flex items-center justify-center border backdrop-blur-lg transition-colors ${
        active
          ? 'bg-white/85 text-[#050811] border-white shadow-[inset_0_1px_2px_rgba(255,255,255,0.95),0_4px_12px_rgba(255,255,255,0.25)]'
          : 'bg-white/[0.16] text-white border-white/30 group-hover:bg-white/[0.28] shadow-[inset_0_1px_1px_rgba(255,255,255,0.38)]'
      }`}
    >
      {icon}
      {badge && (
        <span className="absolute -top-1.5 -right-2 px-1 rounded-full bg-[#38bdf8] text-[#050811] text-[7px] font-black leading-[1.2] shadow-sm">
          {badge}
        </span>
      )}
    </div>
    <span className="text-[8.5px] font-medium text-white/95 leading-[1.1] max-w-[52px] truncate">
      {label}
    </span>
  </button>
);
