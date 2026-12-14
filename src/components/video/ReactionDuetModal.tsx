import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Camera,
  Columns2,
  Headphones,
  Loader2,
  PictureInPicture2,
  Play,
  Rows2,
  ShieldAlert,
  Square,
  Upload,
  Video as VideoIcon,
  X,
} from 'lucide-react';
import { DuetLayoutMode, Language, VideoItem } from '../../types';
import {
  canDuetVideo,
  checkDuetBrowserSupport,
  clampDuetTrim,
  computeDuetLayoutRects,
  computeDuetSyncTargetTime,
  publishReactionDuet,
} from '../../services/duetService';
import { acquireStudioCameraStream } from '../../utils/studioCamera';
import { formatPlaybackTime } from '../../hooks/usePlaybackPosition';
import { safeMediaUrl, useMediaUrl } from '../../hooks/useMediaUrl';
import { useToastStore } from '../../store/useToastStore';
import { soundManager } from '../../services/soundManager';
import { AnimatedBackdrop, AnimatedBottomSheet } from '../common/MotionPrimitives';
import { releaseCanvasBackingStore, releaseMediaElement } from '../../utils/videoCleanup';
import { getLocaleServices, tx } from '../../i18n';

interface ReactionDuetModalProps {
  video: VideoItem;
  language: Language;
  onClose: () => void;
  onPublished?: (newVideoId: string) => void;
}

export const ReactionDuetModal: React.FC<ReactionDuetModalProps> = ({
  video,
  language,
  onClose,
  onPublished,
}) => {
  const addToast = useToastStore((s) => s.addToast);
  const duetAllowed = canDuetVideo(video);
  const browserSupport = useMemo(() => checkDuetBrowserSupport(), []);

  const rawOrigSrc = video.videoUrl || video.previewVideoUrl;
  const resolvedOrigSrc = useMediaUrl(rawOrigSrc);
  const originalVideoSrc = safeMediaUrl(resolvedOrigSrc, rawOrigSrc) || './KuropeningH.mp4';

  const [step, setStep] = useState<'setup' | 'recording' | 'review'>('setup');
  const [layout, setLayout] = useState<DuetLayoutMode>(
    video.isShort ? 'vertical' : 'side_by_side'
  );
  const [syncOffsetMs, setSyncOffsetMs] = useState<number>(0);

  // Camera & Recording state
  const [cameraStream, setCameraStream] = useState<MediaStream | null>(null);
  const [cameraBusy, setCameraBusy] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [recordingSec, setRecordingSec] = useState(0);

  // Recorded review + trim + publish state
  const [recordedBlob, setRecordedBlob] = useState<Blob | null>(null);
  const [recordedBlobUrl, setRecordedBlobUrl] = useState<string | null>(null);
  const [recordedDurationSec, setRecordedDurationSec] = useState<number>(0);
  const [trimStartSec, setTrimStartSec] = useState<number>(0);
  const [trimEndSec, setTrimEndSec] = useState<number>(0);
  const [duetTitle, setDuetTitle] = useState<string>(
    `Reaction Duet: ${video.title}`.slice(0, 100)
  );
  const [publishing, setPublishing] = useState(false);

  const origVideoRef = useRef<HTMLVideoElement | null>(null);
  const camVideoRef = useRef<HTMLVideoElement | null>(null);
  const reviewVideoRef = useRef<HTMLVideoElement | null>(null);
  const compositeCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const recordedChunksRef = useRef<Blob[]>([]);
  const rafIdRef = useRef<number | null>(null);
  const recordStartMsRef = useRef<number>(0);
  const cameraStreamRef = useRef<MediaStream | null>(null);
  const recordedBlobUrlRef = useRef<string | null>(null);

  const attachOrigVideoRef = useCallback((el: HTMLVideoElement | null) => {
    if (origVideoRef.current && origVideoRef.current !== el) {
      releaseMediaElement(origVideoRef.current);
    }
    origVideoRef.current = el;
  }, []);

  const attachCamVideoRef = useCallback((el: HTMLVideoElement | null) => {
    if (camVideoRef.current && camVideoRef.current !== el) {
      releaseMediaElement(camVideoRef.current);
    }
    camVideoRef.current = el;
  }, []);

  const attachReviewVideoRef = useCallback((el: HTMLVideoElement | null) => {
    if (reviewVideoRef.current && reviewVideoRef.current !== el) {
      releaseMediaElement(reviewVideoRef.current);
    }
    reviewVideoRef.current = el;
  }, []);

  const attachCompositeCanvasRef = useCallback((el: HTMLCanvasElement | null) => {
    if (compositeCanvasRef.current && compositeCanvasRef.current !== el) {
      releaseCanvasBackingStore(compositeCanvasRef.current);
    }
    compositeCanvasRef.current = el;
  }, []);

  const cleanupMediaResources = useCallback(() => {
    if (rafIdRef.current !== null) {
      window.cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }
    const rec = recorderRef.current;
    if (rec && rec.state !== 'inactive') {
      try {
        rec.stop();
      } catch {}
    }
    recorderRef.current = null;
    if (cameraStreamRef.current) {
      cameraStreamRef.current.getTracks().forEach((t) => {
        try {
          t.stop();
        } catch {}
      });
      cameraStreamRef.current = null;
    }
    releaseMediaElement(origVideoRef.current);
    releaseMediaElement(camVideoRef.current);
    releaseMediaElement(reviewVideoRef.current);
    setCameraStream(null);
  }, []);

  useEffect(() => {
    return () => {
      cleanupMediaResources();
      if (recordedBlobUrlRef.current) {
        URL.revokeObjectURL(recordedBlobUrlRef.current);
        recordedBlobUrlRef.current = null;
      }
    };
  }, [cleanupMediaResources]);

  const handleEnableCamera = async () => {
    if (!duetAllowed || !browserSupport.supported) return;
    setCameraBusy(true);
    setCameraError(null);
    const res = await acquireStudioCameraStream('user', {
      wantAudio: true,
      noiseSuppression: true,
    });
    setCameraBusy(false);
    if (!res.ok) {
      setCameraError(res.message);
      return;
    }
    cameraStreamRef.current = res.stream;
    setCameraStream(res.stream);
    if (camVideoRef.current) {
      camVideoRef.current.srcObject = res.stream;
      camVideoRef.current.muted = true;
      camVideoRef.current.play().catch(() => {});
    }
  };

  useEffect(() => {
    if (cameraStream && camVideoRef.current && camVideoRef.current.srcObject !== cameraStream) {
      camVideoRef.current.srcObject = cameraStream;
      camVideoRef.current.muted = true;
      camVideoRef.current.play().catch(() => {});
    }
  }, [cameraStream, step]);

  // Live canvas composite loop while camera is active or recording
  useEffect(() => {
    if (step === 'review') return;
    const canvas = compositeCanvasRef.current;
    if (!canvas) return;
    const width = layout === 'vertical' ? 720 : 960;
    const height = layout === 'vertical' ? 1080 : 540;
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const drawOnce = () => {
      if (typeof document !== 'undefined' && document.visibilityState === 'hidden') return;
      ctx.fillStyle = '#050811';
      ctx.fillRect(0, 0, width, height);
      const rects = computeDuetLayoutRects(layout, width, height);

      const origEl = origVideoRef.current;
      if (origEl && origEl.readyState >= 2) {
        try {
          ctx.drawImage(
            origEl,
            rects.original.x,
            rects.original.y,
            rects.original.width,
            rects.original.height
          );
        } catch {}
      } else {
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(rects.original.x, rects.original.y, rects.original.width, rects.original.height);
      }

      const camEl = camVideoRef.current;
      if (camEl && camEl.readyState >= 2 && cameraStream) {
        try {
          ctx.drawImage(
            camEl,
            rects.reaction.x,
            rects.reaction.y,
            rects.reaction.width,
            rects.reaction.height
          );
        } catch {}
      } else {
        ctx.fillStyle = '#111c33';
        ctx.fillRect(rects.reaction.x, rects.reaction.y, rects.reaction.width, rects.reaction.height);
      }

      if (step === 'recording') {
        const elapsed = (performance.now() - recordStartMsRef.current) / 1000;
        setRecordingSec(Math.floor(elapsed));
      }
    };

    const origEl = origVideoRef.current;
    const onOrigReady = () => drawOnce();
    origEl?.addEventListener('loadeddata', onOrigReady);
    drawOnce();

    if (!cameraStream && step !== 'recording') {
      return () => {
        origEl?.removeEventListener('loadeddata', onOrigReady);
      };
    }

    const drawFrame = () => {
      drawOnce();
      rafIdRef.current = window.requestAnimationFrame(drawFrame);
    };

    rafIdRef.current = window.requestAnimationFrame(drawFrame);
    return () => {
      origEl?.removeEventListener('loadeddata', onOrigReady);
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
    };
  }, [step, layout, cameraStream]);

  const handleStartRecording = () => {
    if (!duetAllowed || !cameraStream || !compositeCanvasRef.current) return;
    if (!browserSupport.supported) return;

    const canvas = compositeCanvasRef.current;
    const origEl = origVideoRef.current;

    const startTimeSec = computeDuetSyncTargetTime(0, syncOffsetMs);
    if (origEl) {
      try {
        origEl.currentTime = startTimeSec;
        origEl.muted = false;
        origEl.play().catch(() => {});
      } catch {}
    }

    const canvasStream = canvas.captureStream(30);
    const tracks: MediaStreamTrack[] = [...canvasStream.getVideoTracks()];
    cameraStream.getAudioTracks().forEach((t) => tracks.push(t));
    const combinedStream = new MediaStream(tracks);

    let recorder: MediaRecorder;
    try {
      recorder = browserSupport.preferredMimeType
        ? new MediaRecorder(combinedStream, { mimeType: browserSupport.preferredMimeType })
        : new MediaRecorder(combinedStream);
    } catch {
      recorder = new MediaRecorder(combinedStream);
    }

    recordedChunksRef.current = [];
    recorder.ondataavailable = (ev) => {
      if (ev.data && ev.data.size > 0) {
        recordedChunksRef.current.push(ev.data);
      }
    };
    recorder.onstop = () => {
      const elapsedSec = Math.max(1, Math.round((performance.now() - recordStartMsRef.current) / 1000));
      const mime = recorder.mimeType || 'video/webm';
      const blob = new Blob(recordedChunksRef.current, { type: mime });
      if (recordedBlobUrlRef.current) {
        URL.revokeObjectURL(recordedBlobUrlRef.current);
      }
      const nextUrl = URL.createObjectURL(blob);
      recordedBlobUrlRef.current = nextUrl;
      setRecordedBlob(blob);
      setRecordedBlobUrl(nextUrl);
      setRecordedDurationSec(elapsedSec);
      const clamped = clampDuetTrim(0, elapsedSec, elapsedSec);
      setTrimStartSec(clamped.trimStartSec);
      setTrimEndSec(clamped.trimEndSec);
      setStep('review');
    };

    recordStartMsRef.current = performance.now();
    recorderRef.current = recorder;
    setRecordingSec(0);
    setStep('recording');
    recorder.start(250);
    soundManager.playToggleOn();
  };

  const handleStopRecording = () => {
    const origEl = origVideoRef.current;
    if (origEl) {
      try {
        origEl.pause();
      } catch {}
    }
    const rec = recorderRef.current;
    if (rec && rec.state !== 'inactive') {
      try {
        rec.stop();
      } catch {}
    }
    soundManager.playToggleOff();
  };

  const handleRetake = () => {
    if (recordedBlobUrlRef.current) {
      URL.revokeObjectURL(recordedBlobUrlRef.current);
      recordedBlobUrlRef.current = null;
    }
    setRecordedBlob(null);
    setRecordedBlobUrl(null);
    setStep('setup');
  };

  const handlePublish = async () => {
    if (!recordedBlob || publishing) return;
    setPublishing(true);
    try {
      const created = await publishReactionDuet({
        originalVideoId: video.id,
        recordedBlob,
        title: duetTitle,
        layout,
        trimStartSec,
        trimEndSec,
        totalDurationSec: recordedDurationSec,
        syncOffsetMs,
      });
      soundManager.playConfirm();
      addToast(
        tx(language, "Reaction Duet published with original video attribution!", "Reaction Duet berhasil diterbitkan dengan atribusi video asli!"),
        'success'
      );
      cleanupMediaResources();
      onPublished?.(created.id);
      onClose();
    } catch (err: any) {
      addToast(
        err?.message ||
          (tx(language, "Failed to publish Reaction Duet.", "Gagal menerbitkan Reaction Duet.")),
        'error'
      );
    } finally {
      setPublishing(false);
    }
  };

  const trimmedBounds = clampDuetTrim(trimStartSec, trimEndSec, Math.max(1, recordedDurationSec));

  return (
    <AnimatedBackdrop
      data-sfx="cancel"
      className="fixed inset-0 z-[95] bg-black/85 flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={() => {
        cleanupMediaResources();
        onClose();
      }}
    >
      <AnimatedBottomSheet
        ariaLabel={tx(language, "Reaction Duet Studio", "Studio Reaction Duet")}
        onClick={(e) => e.stopPropagation()}
        className="w-full sm:max-w-xl max-h-[92dvh] rounded-t-3xl sm:rounded-3xl bg-[#09101f] border border-[#223454] flex flex-col overflow-hidden text-slate-100 shadow-2xl"
      >
        {/* Header */}
        <div className="px-4 py-3.5 border-b border-[#1b2b46] flex items-center justify-between gap-2 shrink-0">
          <div className="min-w-0">
            <h2 className="text-sm font-black text-white flex items-center gap-2">
              <VideoIcon className="w-4 h-4 text-[#f472b6] shrink-0" />
              <span>Reaction Duet</span>
            </h2>
            <p className="text-[11px] text-slate-400 truncate">
              {tx(language, "Original video", "Video asli")}: {video.title} • {video.channelName}
            </p>
          </div>
          <button
            type="button"
            data-sfx="cancel"
            onClick={() => {
              cleanupMediaResources();
              onClose();
            }}
            aria-label={tx(language, "Close Reaction Duet", "Tutup Reaction Duet")}
            className="w-9 h-9 rounded-full bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-3.5">
          {!duetAllowed ? (
            <div
              data-testid="duet_permission_denied_box"
              className="p-5 rounded-2xl bg-rose-950/30 border border-rose-500/40 text-center space-y-2"
            >
              <ShieldAlert className="w-7 h-7 text-rose-400 mx-auto" />
              <h3 className="text-sm font-black text-white">
                {tx(language, "Reaction Duet Not Allowed", "Reaction Duet Tidak Diizinkan")}
              </h3>
              <p className="text-xs text-slate-300">
                {tx(language, "The original creator disabled Reaction Duet permissions for this video.", "Kreator asli menonaktifkan izin Reaction Duet untuk video ini.")}
              </p>
            </div>
          ) : !browserSupport.supported ? (
            <div
              data-testid="duet_unsupported_browser_box"
              className="p-5 rounded-2xl bg-amber-950/30 border border-amber-500/40 space-y-2 text-xs text-amber-200"
            >
              <div className="flex items-center gap-2 font-black text-sm">
                <AlertTriangle className="w-5 h-5 shrink-0" />
                <span>
                  {tx(language, "Browser Does Not Support Duet Recording", "Peramban Tidak Mendukung Perekaman Duet")}
                </span>
              </div>
              <p>
                {browserSupport.reasonKey
                  ? getLocaleServices(language).duetSupport[browserSupport.reasonKey]
                  : browserSupport.reasonEn}
              </p>
            </div>
          ) : step === 'review' && recordedBlobUrl ? (
            <div className="space-y-3.5" data-testid="duet_review_panel">
              <div className="rounded-2xl overflow-hidden bg-black border border-[#223454]">
                <video
                  ref={attachReviewVideoRef}
                  src={recordedBlobUrl}
                  controls
                  playsInline
                  className="w-full max-h-[300px] object-contain"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-400 block mb-1">
                  {tx(language, "Reaction Duet Title", "Judul Reaction Duet")}
                </label>
                <input
                  type="text"
                  maxLength={100}
                  value={duetTitle}
                  onChange={(e) => setDuetTitle(e.target.value)}
                  className="w-full rounded-xl bg-[#0e172a] border border-[#24385c] px-3 py-2 text-xs text-white outline-none"
                />
              </div>

              <div className="p-3 rounded-2xl bg-[#0e172a] border border-[#223456] space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-white">
                  <span>{tx(language, "Trim Clip Before Publishing", "Pangkas Klip Sebelum Publikasi")}</span>
                  <span className="text-[#38bdf8] font-mono">
                    {formatPlaybackTime(trimmedBounds.trimStartSec)} – {formatPlaybackTime(trimmedBounds.trimEndSec)}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-[11px]">
                  <div>
                    <span className="text-slate-400 block mb-1">
                      {tx(language, "Start (seconds)", "Mulai (detik)")}
                    </span>
                    <input
                      type="number"
                      min={0}
                      max={Math.max(0, recordedDurationSec - 1)}
                      value={trimStartSec}
                      onChange={(e) => setTrimStartSec(Math.max(0, Number(e.target.value) || 0))}
                      className="w-full rounded-xl bg-[#070c17] border border-[#24385c] px-2.5 py-1.5 text-white tabular-nums outline-none"
                    />
                  </div>
                  <div>
                    <span className="text-slate-400 block mb-1">
                      {tx(language, "End (seconds)", "Selesai (detik)")}
                    </span>
                    <input
                      type="number"
                      min={1}
                      max={Math.max(1, recordedDurationSec)}
                      value={trimEndSec}
                      onChange={(e) => setTrimEndSec(Math.max(1, Number(e.target.value) || 1))}
                      className="w-full rounded-xl bg-[#070c17] border border-[#24385c] px-2.5 py-1.5 text-white tabular-nums outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  data-sfx="cancel"
                  onClick={handleRetake}
                  className="min-h-[44px] px-4 rounded-xl bg-[#131d33] border border-[#24385c] text-xs font-bold text-slate-200 cursor-pointer"
                >
                  {tx(language, "Retake", "Rekam Ulang")}
                </button>
                <button
                  type="button"
                  data-sfx="confirm"
                  disabled={publishing || !duetTitle.trim()}
                  data-testid="duet_publish_btn"
                  onClick={handlePublish}
                  className="flex-1 min-h-[44px] px-4 rounded-xl bg-gradient-to-r from-[#2596be] to-[#38bdf8] text-[#050811] text-xs font-black inline-flex items-center justify-center gap-1.5 disabled:opacity-45 cursor-pointer"
                >
                  {publishing ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Upload className="w-4 h-4" />
                  )}
                  <span>
                    {publishing
                      ? tx(language, "Publishing...", "Menerbitkan...")
                      : tx(language, "Publish Reaction Duet", "Terbitkan Reaction Duet")}
                  </span>
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              {/* Headphones Echo Warning */}
              <div className="p-3 rounded-xl bg-amber-950/35 border border-amber-500/40 flex items-start gap-2.5 text-[11px] text-amber-200">
                <Headphones className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                <div>
                  <div className="font-black">
                    {tx(language, "Audio Echo Warning", "Peringatan Gema Audio")}
                  </div>
                  <p className="text-amber-100/90 mt-0.5">
                    {tx(language, "Use headphones/earphones while recording so the original video sound does not feed back into your microphone.", "Gunakan headphone/earphone saat merekam agar suara video asli tidak masuk kembali ke mikrofon Anda.")}
                  </p>
                </div>
              </div>

              {/* Layout Mode Selector */}
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    {
                      id: 'side_by_side',
                      label: tx(language, "Side-by-Side", "Berdampingan"),
                      Icon: Columns2,
                    },
                    { id: 'pip', label: 'Picture-in-Pic', Icon: PictureInPicture2 },
                    { id: 'vertical', label: tx(language, "Vertical", "Vertikal"), Icon: Rows2 },
                  ] as { id: DuetLayoutMode; label: string; Icon: React.FC<{ className?: string }> }[]
                ).map((item) => {
                  const active = layout === item.id;
                  const Icon = item.Icon;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      disabled={step === 'recording'}
                      onClick={() => setLayout(item.id)}
                      data-testid={`duet_layout_${item.id}`}
                      className={`min-h-[42px] px-2.5 py-2 rounded-xl border text-[11px] font-bold flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50 ${
                        active
                          ? 'bg-[#2596be]/25 border-[#38bdf8] text-[#38bdf8]'
                          : 'bg-[#0e172a] border-[#1e2f4f] text-slate-300'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5 shrink-0" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Hidden source videos driving real Canvas compositing */}
              <video
                ref={attachOrigVideoRef}
                src={originalVideoSrc}
                crossOrigin="anonymous"
                playsInline
                preload="metadata"
                className="hidden"
              />
              <video ref={attachCamVideoRef} playsInline muted className="hidden" />

              {/* Composite Live Canvas Preview */}
              <div className="relative rounded-2xl overflow-hidden bg-black border border-[#223454]">
                <canvas
                  ref={attachCompositeCanvasRef}
                  className="w-full max-h-[280px] object-contain mx-auto block"
                />
                {step === 'recording' && (
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-rose-600 text-white text-[11px] font-black flex items-center gap-1.5 shadow">
                    <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                    <span className="tabular-nums">REC {formatPlaybackTime(recordingSec)}</span>
                  </div>
                )}
              </div>

              {/* Latency / Sync Calibration Slider */}
              <div className="p-3 rounded-xl bg-[#0e172a] border border-[#1f3152] space-y-1.5">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-bold text-slate-200">
                    {tx(language, "Audio Sync Calibration", "Kalibrasi Sinkronisasi Audio")}
                  </span>
                  <span className="font-mono font-bold text-[#38bdf8] tabular-nums">
                    {syncOffsetMs >= 0 ? `+${syncOffsetMs} ms` : `${syncOffsetMs} ms`}
                  </span>
                </div>
                <input
                  type="range"
                  min={-500}
                  max={500}
                  step={25}
                  disabled={step === 'recording'}
                  value={syncOffsetMs}
                  onChange={(e) => setSyncOffsetMs(Number(e.target.value))}
                  aria-label={tx(language, "Millisecond sync calibration", "Kalibrasi sinkronisasi milidetik")}
                  className="w-full accent-[#38bdf8]"
                />
              </div>

              {cameraError && (
                <div className="p-3 rounded-xl bg-rose-950/35 border border-rose-500/40 text-xs text-rose-200">
                  {cameraError}
                </div>
              )}

              {/* Explicit Permission + Explicit Record Trigger */}
              {!cameraStream ? (
                <div className="p-3.5 rounded-2xl bg-[#0e172a] border border-[#24385c] space-y-2.5">
                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    {tx(language, "KuroTube needs camera and microphone permission to record your reaction alongside the original video. The camera will not record automatically until you press Record.", "KuroTube membutuhkan izin kamera dan mikrofon untuk merekam reaksi Anda di samping video asli. Kamera tidak akan merekam otomatis sampai Anda menekan tombol Rekam.")}
                  </p>
                  <button
                    type="button"
                    data-sfx="confirm"
                    disabled={cameraBusy}
                    data-testid="duet_enable_camera_btn"
                    onClick={handleEnableCamera}
                    className="w-full min-h-[44px] rounded-xl bg-[#2596be] hover:bg-[#38bdf8] text-[#050811] text-xs font-black inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {cameraBusy ? <Loader2 className="w-4 h-4 animate-spin" /> : <Camera className="w-4 h-4" />}
                    <span>
                      {cameraBusy
                        ? tx(language, "Requesting Camera Permission...", "Meminta Izin Kamera...")
                        : tx(language, "Enable Camera & Microphone", "Aktifkan Kamera & Mikrofon")}
                    </span>
                  </button>
                </div>
              ) : step === 'setup' ? (
                <button
                  type="button"
                  data-sfx="confirm"
                  data-testid="duet_start_recording_btn"
                  onClick={handleStartRecording}
                  className="w-full min-h-[46px] rounded-xl bg-gradient-to-r from-[#f43f5e] to-[#f472b6] text-white text-xs font-black inline-flex items-center justify-center gap-2 cursor-pointer shadow-lg"
                >
                  <Play className="w-4 h-4 fill-white" />
                  <span>{tx(language, "Start Duet Recording", "Mulai Rekam Duet")}</span>
                </button>
              ) : (
                <button
                  type="button"
                  data-sfx="cancel"
                  data-testid="duet_stop_recording_btn"
                  onClick={handleStopRecording}
                  className="w-full min-h-[46px] rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-black inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Square className="w-4 h-4 fill-white" />
                  <span>
                    {tx(language, "Stop & Review Duet", "Hentikan & Tinjau Hasil Duet")}
                  </span>
                </button>
              )}
            </div>
          )}
        </div>
      </AnimatedBottomSheet>
    </AnimatedBackdrop>
  );
};
