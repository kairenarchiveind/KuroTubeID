import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Camera, Captions, Download, Film, Lock, Share2, X } from 'lucide-react';
import { Language, VideoItem } from '../../types';
import { formatPlaybackTime } from '../../hooks/usePlaybackPosition';
import {
  FrameCaptureFormat,
  FrameCaptureResult,
  LoopCaptureResult,
  captureVideoFrame,
  captureVideoLoop,
  saveOrShareCapturedMedia,
} from '../../utils/mediaCapture';
import { useToastStore } from '../../store/useToastStore';
import {
  AnimatedBackdrop,
  AnimatedBottomSheet,
  AnimatedTabContent,
} from '../common/MotionPrimitives';
import { soundManager } from '../../services/soundManager';
import { useSettingsState } from '../../services/settingsService';
import { applyImageWatermarkToBlob } from '../../utils/watermarkHelper';
import { releaseMediaElement } from '../../utils/videoCleanup';
import { tx, txf } from '../../i18n';

interface CaptureModalProps {
  video: VideoItem;
  videoEl: HTMLVideoElement | null;
  mirrorFlip: boolean;
  subtitleTextProvider: (sec: number) => string | null;
  currentTimeSec: number;
  language: Language;
  onClose: () => void;
}

export const CaptureModal: React.FC<CaptureModalProps> = ({
  video,
  videoEl,
  mirrorFlip,
  subtitleTextProvider,
  currentTimeSec,
  language,
  onClose,
}) => {
  const addToast = useToastStore((s) => s.addToast);
  const { settings } = useSettingsState();
  const watermarkPlacement = settings['other-settings'].imageWatermarkPlacement;
  const quickShareEnabled = settings['other-settings'].screenshotQuickSharing;
  const allowCapture = video.allowCapture !== false;

  const [tab, setTab] = useState<'frame' | 'loop'>('frame');
  const [frameFormat, setFrameFormat] = useState<FrameCaptureFormat>('image/png');
  const [includeSubtitles, setIncludeSubtitles] = useState(true);
  const [frameResult, setFrameResult] = useState<FrameCaptureResult | null>(null);
  const [frameError, setFrameError] = useState<string | null>(null);

  const [loopDuration, setLoopDuration] = useState<number>(3);
  const [loopContainer, setLoopContainer] = useState<'webm' | 'mp4'>('webm');
  const [recording, setRecording] = useState(false);
  const [recordProgress, setRecordProgress] = useState(0);
  const [loopResult, setLoopResult] = useState<LoopCaptureResult | null>(null);
  const loopVideoRef = useRef<HTMLVideoElement | null>(null);
  const attachLoopVideoRef = useCallback((el: HTMLVideoElement | null) => {
    if (loopVideoRef.current && loopVideoRef.current !== el) {
      releaseMediaElement(loopVideoRef.current);
    }
    loopVideoRef.current = el;
  }, []);

  useEffect(() => {
    return () => {
      if (loopResult?.url) URL.revokeObjectURL(loopResult.url);
    };
  }, [loopResult]);

  const handleCaptureFrame = async () => {
    if (!allowCapture || !videoEl) return;
    setFrameError(null);
    try {
      const cueText = includeSubtitles ? subtitleTextProvider(videoEl.currentTime || currentTimeSec) : null;
      const res = await captureVideoFrame({
        videoEl,
        format: frameFormat,
        mirrorFlip,
        subtitleText: cueText,
      });
      if (watermarkPlacement !== 'disabled') {
        const nick = settings['account-profile'].nickname || 'KuroTube';
        const watermarkedBlob = await applyImageWatermarkToBlob(
          res.blob,
          watermarkPlacement,
          `KuroTube @${nick}`
        );
        const watermarkedDataUrl = await new Promise<string>((resolve) => {
          const reader = new FileReader();
          reader.onload = () => resolve(String(reader.result || res.dataUrl));
          reader.onerror = () => resolve(res.dataUrl);
          reader.readAsDataURL(watermarkedBlob);
        });
        setFrameResult({
          ...res,
          blob: watermarkedBlob,
          dataUrl: watermarkedDataUrl,
        });
      } else {
        setFrameResult(res);
      }
    } catch (err: any) {
      setFrameError(
        err?.message ||
          (tx(language, "Failed to capture video frame.", "Gagal mengambil tangkapan frame."))
      );
    }
  };

  useEffect(() => {
    if (allowCapture && tab === 'frame' && videoEl) {
      void handleCaptureFrame();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [allowCapture, frameFormat, includeSubtitles, watermarkPlacement]);

  const handleStartLoopRecord = async () => {
    if (!allowCapture || !videoEl || recording) return;
    if (loopResult?.url) {
      URL.revokeObjectURL(loopResult.url);
      setLoopResult(null);
    }
    setRecording(true);
    setRecordProgress(0);
    try {
      const res = await captureVideoLoop({
        videoEl,
        durationSec: loopDuration,
        mirrorFlip,
        preferredContainer: loopContainer,
        subtitleTextProvider: includeSubtitles ? subtitleTextProvider : undefined,
        onProgress: setRecordProgress,
      });
      setLoopResult(res);
      soundManager.playConfirm();
      addToast(
        txf(language, "sLoopReadyToSave", "Loop {durationSec} detik ({extension}) siap disimpan!", { durationSec: res.durationSec, extension: res.extension.toUpperCase() }),
        'success'
      );
    } catch (err: any) {
      addToast(
        err?.message || (tx(language, "Failed to record video loop.", "Gagal merekam loop video.")),
        'error'
      );
    } finally {
      setRecording(false);
    }
  };

  return (
    <AnimatedBackdrop
      data-sfx="cancel"
      className="fixed inset-0 z-[95] bg-black/78 flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={onClose}
    >
      <AnimatedBottomSheet
        ariaLabel={tx(language, "Frame & Loop Capture", "Tangkap Frame & Loop")}
        onClick={(e) => e.stopPropagation()}
        className="w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl bg-[#0b1322] border border-[#223454] p-4 sm:p-5 space-y-4 text-slate-100 shadow-2xl max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-[#2596be]/20 border border-[#38bdf8]/40 text-[#38bdf8] flex items-center justify-center">
              <Camera className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-black text-white">
                {tx(language, "Frame & Loop Capture", "Tangkap Frame & Loop")}
              </h3>
              <p className="text-[11px] text-slate-400">
                {tx(language, "Position", "Posisi")} {formatPlaybackTime(currentTimeSec)}
              </p>
            </div>
          </div>
          <button
            type="button"
            data-sfx="cancel"
            onClick={onClose}
            aria-label={tx(language, "Close", "Tutup")}
            className="w-10 h-10 rounded-full hover:bg-white/10 text-slate-300 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {!allowCapture ? (
          <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 flex items-start gap-3">
            <Lock className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
            <p className="text-xs text-rose-200 leading-relaxed">
              {tx(language, "The video owner disabled frame & loop capture for this video.", "Pemilik video menonaktifkan fitur tangkapan frame & loop untuk video ini.")}
            </p>
          </div>
        ) : (
          <>
            {/* Mode switcher */}
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                data-sfx="regular"
                onClick={() => setTab('frame')}
                className={`kuro-press min-h-[42px] rounded-xl text-xs font-bold border flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                  tab === 'frame'
                    ? 'bg-[#2596be]/25 border-[#38bdf8] text-white'
                    : 'bg-[#101a2e] border-[#1c2b47] text-slate-300'
                }`}
              >
                <Camera className="w-3.5 h-3.5" />
                <span>Frame (PNG / WebP)</span>
              </button>
              <button
                type="button"
                data-sfx="regular"
                onClick={() => setTab('loop')}
                className={`kuro-press min-h-[42px] rounded-xl text-xs font-bold border flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                  tab === 'loop'
                    ? 'bg-[#2596be]/25 border-[#38bdf8] text-white'
                    : 'bg-[#101a2e] border-[#1c2b47] text-slate-300'
                }`}
              >
                <Film className="w-3.5 h-3.5" />
                <span>{tx(language, "Loop (Max 5s)", "Loop (Maks 5 dtk)")}</span>
              </button>
            </div>

            {/* Shared Stage 5 Subtitle Overlay Option */}
            <label className="flex items-center justify-between p-3 rounded-xl bg-[#101a2e] border border-[#1c2b47] cursor-pointer">
              <span className="flex items-center gap-2 text-xs font-bold text-slate-200">
                <Captions className="w-4 h-4 text-[#38bdf8]" />
                <span>
                  {tx(language, "Include active subtitle overlay", "Sertakan overlay subtitle aktif")}
                </span>
              </span>
              <input
                type="checkbox"
                checked={includeSubtitles}
                onChange={(e) => {
                  const next = e.target.checked;
                  if (next) {
                    soundManager.playToggleOn();
                  } else {
                    soundManager.playToggleOff();
                  }
                  setIncludeSubtitles(next);
                }}
                className="w-4 h-4 accent-[#38bdf8]"
              />
            </label>

            <AnimatedTabContent tabKey={tab} direction={tab === 'frame' ? -1 : 1}>
            {tab === 'frame' ? (
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-2">
                  {(
                    [
                      { mime: 'image/png', label: 'PNG (Lossless)' },
                      { mime: 'image/webp', label: tx(language, "WebP (Compact)", "WebP (Ringkas)") },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.mime}
                      type="button"
                      data-sfx="regular"
                      onClick={() => setFrameFormat(opt.mime)}
                      className={`min-h-[40px] rounded-xl text-xs font-bold border cursor-pointer ${
                        frameFormat === opt.mime
                          ? 'bg-white text-[#050811] border-white'
                          : 'bg-[#101a2e] border-[#1c2b47] text-slate-300'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                {frameError ? (
                  <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/30 text-xs text-rose-200">
                    {frameError}
                  </div>
                ) : frameResult?.dataUrl ? (
                  <div className="rounded-2xl overflow-hidden bg-black border border-[#1d2d4a]">
                    <img
                      src={frameResult.dataUrl}
                      alt={tx(language, "Video frame preview", "Pratinjau frame video")}
                      className="w-full max-h-52 object-contain mx-auto"
                    />
                  </div>
                ) : (
                  <button
                    type="button"
                    data-sfx="regular"
                    onClick={handleCaptureFrame}
                    className="w-full min-h-[44px] rounded-xl bg-[#142038] text-xs font-bold text-[#38bdf8] cursor-pointer"
                  >
                    {tx(language, "Retake Frame", "Ambil Ulang Frame")}
                  </button>
                )}

                {frameResult && (
                  <div className="space-y-2">
                    {quickShareEnabled && (
                      <div className="rounded-xl border border-[#38bdf8]/40 bg-[#2596be]/15 px-3 py-2 text-[11px] text-[#bae6fd] flex items-center justify-between gap-2">
                        <span>
                          {tx(language, "Screenshot Quick Sharing is active", "Bagikan Cepat Tangkapan Layar aktif")}
                        </span>
                        <span className="font-mono text-[10px] uppercase text-[#38bdf8]">
                          {watermarkPlacement !== 'disabled' ? watermarkPlacement : 'no-wm'}
                        </span>
                      </div>
                    )}
                    <div className={`grid gap-2 ${quickShareEnabled ? 'grid-cols-2' : 'grid-cols-1'}`}>
                      <button
                        type="button"
                        data-sfx="none"
                        onClick={async () => {
                          const ext = frameResult.mimeType === 'image/webp' ? 'webp' : 'png';
                          await saveOrShareCapturedMedia({
                            blob: frameResult.blob,
                            filename: `kurotube_${video.id}_${Math.round(frameResult.timeSec)}s.${ext}`,
                            title: video.title,
                            mode: 'save',
                          });
                          soundManager.playConfirm();
                          addToast(
                            tx(language, "Frame saved to device.", "Frame disimpan ke perangkat."),
                            'success'
                          );
                        }}
                        className="min-h-[46px] rounded-xl bg-[#2596be] hover:bg-[#38bdf8] text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Download className="w-4 h-4" />
                        <span>{tx(language, "Save", "Simpan")}</span>
                      </button>
                      {quickShareEnabled && (
                        <button
                          type="button"
                          data-sfx="none"
                          onClick={async () => {
                            const ext = frameResult.mimeType === 'image/webp' ? 'webp' : 'png';
                            await saveOrShareCapturedMedia({
                              blob: frameResult.blob,
                              filename: `kurotube_${video.id}_${Math.round(frameResult.timeSec)}s.${ext}`,
                              title: video.title,
                              mode: 'share',
                            });
                            soundManager.playConfirm();
                          }}
                          className="min-h-[46px] rounded-xl bg-[#142038] hover:bg-[#1c2c4d] border border-[#24385e] text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <Share2 className="w-4 h-4" />
                          <span>{tx(language, "Quick Share", "Bagikan Cepat")}</span>
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-3">
                <div className="p-3 rounded-xl bg-[#101a2e] border border-[#1c2b47] space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span>{tx(language, "Loop Duration", "Durasi Loop")}</span>
                    <span className="text-[#38bdf8]">
                      {txf(language, "sMax5s", "{loopDuration} detik (maks 5 dtk)", { loopDuration })}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={5}
                    step={1}
                    value={loopDuration}
                    onChange={(e) => setLoopDuration(Number(e.target.value))}
                    className="w-full accent-[#38bdf8]"
                  />
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    {(['webm', 'mp4'] as const).map((fmt) => (
                      <button
                        key={fmt}
                        type="button"
                        data-sfx="regular"
                        onClick={() => setLoopContainer(fmt)}
                        className={`min-h-[38px] rounded-xl text-xs font-bold uppercase border cursor-pointer ${
                          loopContainer === fmt
                            ? 'bg-white text-[#050811] border-white'
                            : 'bg-[#070b14] border-[#1c2b47] text-slate-300'
                        }`}
                      >
                        {fmt}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  data-sfx="none"
                  disabled={recording}
                  onClick={handleStartLoopRecord}
                  className="w-full min-h-[46px] rounded-xl bg-gradient-to-r from-[#2596be] to-[#38bdf8] disabled:opacity-60 text-white text-xs font-black flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Film className="w-4 h-4" />
                  <span>
                    {recording
                      ? txf(language, "recordingLoop", "Merekam Loop... {value1}%", { value1: Math.round(recordProgress * 100) })
                      : txf(language, "recordSLoop", "Rekam Loop {loopDuration} Detik", { loopDuration })}
                  </span>
                </button>

                {loopResult && (
                  <div className="space-y-2">
                    <video
                      ref={attachLoopVideoRef}
                      src={loopResult.url}
                      controls
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="w-full max-h-48 rounded-2xl bg-black border border-[#1d2d4a]"
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        data-sfx="none"
                        onClick={async () => {
                          await saveOrShareCapturedMedia({
                            blob: loopResult.blob,
                            filename: `kurotube_loop_${video.id}.${loopResult.extension}`,
                            title: video.title,
                            mode: 'save',
                          });
                          soundManager.playConfirm();
                          addToast(
                            tx(language, "Video loop saved.", "Loop video disimpan."),
                            'success'
                          );
                        }}
                        className="min-h-[44px] rounded-xl bg-[#2596be] text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Download className="w-4 h-4" />
                        <span>
                          {txf(language, "save", "Simpan {extension}", { extension: loopResult.extension.toUpperCase() })}
                        </span>
                      </button>
                      <button
                        type="button"
                        data-sfx="none"
                        onClick={async () => {
                          await saveOrShareCapturedMedia({
                            blob: loopResult.blob,
                            filename: `kurotube_loop_${video.id}.${loopResult.extension}`,
                            title: video.title,
                            mode: 'share',
                          });
                          soundManager.playConfirm();
                        }}
                        className="min-h-[44px] rounded-xl bg-[#142038] border border-[#24385e] text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Share2 className="w-4 h-4" />
                        <span>{tx(language, "Share", "Bagikan")}</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
            </AnimatedTabContent>
          </>
        )}
      </AnimatedBottomSheet>
    </AnimatedBackdrop>
  );
};
