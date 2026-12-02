import React, { useMemo, useRef, useState } from 'react';
import { Scissors, Check, Copy, Lock, Play, ShieldAlert, X } from 'lucide-react';
import { Language, VideoItem } from '../../types';
import { formatPlaybackTime } from '../../hooks/usePlaybackPosition';
import {
  CLIP_MAX_DURATION_SEC,
  CLIP_MIN_DURATION_SEC,
  createVideoClip,
  validateClipBounds,
} from '../../services/powerToolsService';
import { useToastStore } from '../../store/useToastStore';
import {
  AnimatedBackdrop,
  AnimatedBottomSheet,
} from '../common/MotionPrimitives';
import { soundManager } from '../../services/soundManager';
import { tx, txf } from '../../i18n';

interface ClipCreatorModalProps {
  video: VideoItem;
  durationSec: number;
  currentTimeSec: number;
  language: Language;
  onSeekTo: (sec: number) => void;
  onClose: () => void;
  onCreated?: (clipId: string) => void;
}

export const ClipCreatorModal: React.FC<ClipCreatorModalProps> = ({
  video,
  durationSec,
  currentTimeSec,
  language,
  onSeekTo,
  onClose,
  onCreated,
}) => {
  const addToast = useToastStore((s) => s.addToast);
  const isEn = language === 'en';
  const safeDuration = Math.max(CLIP_MIN_DURATION_SEC, Math.floor(durationSec || video.durationSeconds || 60));

  const initialStart = Math.max(0, Math.min(safeDuration - CLIP_MIN_DURATION_SEC, Math.floor(currentTimeSec)));
  const initialEnd = Math.min(safeDuration, initialStart + Math.min(20, safeDuration - initialStart));

  const [startSec, setStartSec] = useState<number>(initialStart);
  const [endSec, setEndSec] = useState<number>(Math.max(initialStart + CLIP_MIN_DURATION_SEC, initialEnd));
  const [title, setTitle] = useState<string>('');
  const [isSpoiler, setIsSpoiler] = useState<boolean>(false);
  const [saving, setSaving] = useState(false);
  const [publishedClipId, setPublishedClipId] = useState<string | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const allowClipping = video.allowClipping !== false;
  const validation = useMemo(
    () => validateClipBounds(startSec, endSec, safeDuration),
    [startSec, endSec, safeDuration]
  );

  const handleTrackDrag = (handle: 'start' | 'end', clientX: number) => {
    const rect = trackRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) return;
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const sec = Math.round(ratio * safeDuration);
    if (handle === 'start') {
      const maxStart = Math.max(0, endSec - CLIP_MIN_DURATION_SEC);
      const minStart = Math.max(0, endSec - CLIP_MAX_DURATION_SEC);
      const clamped = Math.max(minStart, Math.min(maxStart, sec));
      setStartSec(clamped);
      onSeekTo(clamped);
    } else {
      const minEnd = Math.min(safeDuration, startSec + CLIP_MIN_DURATION_SEC);
      const maxEnd = Math.min(safeDuration, startSec + CLIP_MAX_DURATION_SEC);
      const clamped = Math.max(minEnd, Math.min(maxEnd, sec));
      setEndSec(clamped);
    }
  };

  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!allowClipping || !validation.valid || saving) return;
    setSaving(true);
    try {
      const clip = await createVideoClip({
        videoId: video.id,
        title: title.trim() || `${tx(language, "Clip", "Klip")} ${video.title.slice(0, 40)}`,
        startSec: validation.startSec,
        endSec: validation.endSec,
        isSpoiler,
      });
      setPublishedClipId(clip.id);
      soundManager.playConfirm();
      addToast(
        tx(language, "Clip published!", "Klip berhasil dipublikasikan!"),
        'success'
      );
      onCreated?.(clip.id);
    } catch (err: any) {
      addToast(err?.message || (tx(language, "Failed to create clip.", "Gagal membuat klip.")), 'error');
    } finally {
      setSaving(false);
    }
  };

  const startPct = (startSec / safeDuration) * 100;
  const endPct = (endSec / safeDuration) * 100;
  const spanSec = Math.max(0, endSec - startSec);
  const shareUrl =
    typeof window !== 'undefined' && publishedClipId
      ? `${window.location.origin}${window.location.pathname}#/clips/${publishedClipId}`
      : '';

  return (
    <AnimatedBackdrop
      data-sfx="cancel"
      className="fixed inset-0 z-[95] bg-black/78 flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={onClose}
    >
      <AnimatedBottomSheet
        ariaLabel={tx(language, "Create Clip", "Buat Klip Segmen")}
        onClick={(e) => e.stopPropagation()}
        className="w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl bg-[#0b1322] border border-[#223454] p-4 sm:p-5 space-y-4 text-slate-100 shadow-2xl"
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-[#2596be]/20 border border-[#38bdf8]/40 text-[#38bdf8] flex items-center justify-center">
              <Scissors className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-black text-white">
                {tx(language, "Create Clip (5–60s)", "Buat Klip Segmen (5–60 dtk)")}
              </h3>
              <p className="text-[11px] text-slate-400 truncate max-w-[230px]">
                {video.title}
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

        {!allowClipping ? (
          <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 flex items-start gap-3">
            <Lock className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
            <div className="text-xs text-rose-200 leading-relaxed">
              {tx(language, "The video owner disabled clip creation for this video.", "Pemilik video menonaktifkan pembuatan klip untuk video ini.")}
            </div>
          </div>
        ) : publishedClipId ? (
          <div className="space-y-3">
            <div className="p-3.5 rounded-2xl bg-emerald-500/15 border border-emerald-500/35 flex items-center gap-2.5 text-xs text-emerald-200">
              <Check className="w-4 h-4 shrink-0 text-emerald-400" />
              <span>
                {txf(language, "sClipIsReadyToShare", "Klip berdurasi {spanSec} detik ({value2} - {value3}) siap dibagikan!", { spanSec, value2: formatPlaybackTime(startSec), value3: formatPlaybackTime(endSec) })}
              </span>
            </div>
            <div className="p-2.5 rounded-xl bg-[#070b14] border border-[#1d2d4a] text-[11px] text-slate-300 break-all">
              {shareUrl}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                data-sfx="none"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(shareUrl);
                    soundManager.playConfirm();
                    addToast(tx(language, "Clip link copied!", "Tautan klip disalin!"), 'success');
                  } catch {
                    addToast(
                      tx(language, "Copy the link above manually.", "Salin manual tautan di atas."),
                      'info'
                    );
                  }
                }}
                className="flex-1 min-h-[44px] rounded-xl bg-[#2596be] hover:bg-[#38bdf8] text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>{tx(language, "Copy Clip Link", "Salin Link Klip")}</span>
              </button>
              <button
                type="button"
                data-sfx="cancel"
                onClick={onClose}
                className="min-h-[44px] px-4 rounded-xl bg-[#142038] text-slate-200 text-xs font-bold cursor-pointer"
              >
                {tx(language, "Done", "Selesai")}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handlePublish} className="space-y-4">
            {/* Interactive Two-Handle Timeline Slider */}
            <div className="p-3.5 rounded-2xl bg-[#101a2e] border border-[#1d2d4a] space-y-3">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-[#38bdf8] tabular-nums">
                  {formatPlaybackTime(startSec)} → {formatPlaybackTime(endSec)}
                </span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                    validation.valid
                      ? 'bg-emerald-500/20 text-emerald-300'
                      : 'bg-rose-500/20 text-rose-300'
                  }`}
                >
                  {spanSec}s (5–60s)
                </span>
              </div>

              <div
                ref={trackRef}
                className="relative h-10 flex items-center select-none touch-none"
              >
                <div className="w-full h-2.5 rounded-full bg-slate-800 relative overflow-hidden">
                  <div
                    style={{ left: `${startPct}%`, width: `${Math.max(2, endPct - startPct)}%` }}
                    className="absolute top-0 bottom-0 bg-gradient-to-r from-[#2596be] to-[#38bdf8]"
                  />
                </div>

                {/* Start Handle */}
                <button
                  type="button"
                  aria-label={tx(language, "Drag clip start", "Geser awal klip")}
                  data-testid="clip_start_handle"
                  onPointerDown={(e) => {
                    e.currentTarget.setPointerCapture(e.pointerId);
                  }}
                  onPointerMove={(e) => {
                    if (e.buttons === 1 || e.pointerType === 'touch') {
                      handleTrackDrag('start', e.clientX);
                    }
                  }}
                  style={{ left: `calc(${startPct}% - 12px)` }}
                  className="absolute w-6 h-8 rounded-lg bg-white border-2 border-[#38bdf8] shadow-lg flex items-center justify-center cursor-ew-resize"
                >
                  <span className="w-0.5 h-3.5 bg-[#0b1322] rounded-full" />
                </button>

                {/* End Handle */}
                <button
                  type="button"
                  aria-label={tx(language, "Drag clip end", "Geser akhir klip")}
                  data-testid="clip_end_handle"
                  onPointerDown={(e) => {
                    e.currentTarget.setPointerCapture(e.pointerId);
                  }}
                  onPointerMove={(e) => {
                    if (e.buttons === 1 || e.pointerType === 'touch') {
                      handleTrackDrag('end', e.clientX);
                    }
                  }}
                  style={{ left: `calc(${endPct}% - 12px)` }}
                  className="absolute w-6 h-8 rounded-lg bg-white border-2 border-[#f472b6] shadow-lg flex items-center justify-center cursor-ew-resize"
                >
                  <span className="w-0.5 h-3.5 bg-[#0b1322] rounded-full" />
                </button>
              </div>

              {/* Fine Nudge & Preview Controls */}
              <div className="grid grid-cols-2 gap-2">
                <div className="flex items-center justify-between gap-1 bg-[#070b14] rounded-xl px-2 py-1.5 border border-[#1c2b47]">
                  <span className="text-[10px] font-bold text-slate-400">
                    {tx(language, "Start", "Mulai")}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      data-sfx="regular"
                      onClick={() => setStartSec((s) => Math.max(0, s - 1))}
                      className="w-7 h-7 rounded-lg bg-[#142038] text-xs font-bold cursor-pointer"
                    >
                      -1
                    </button>
                    <button
                      type="button"
                      data-sfx="regular"
                      onClick={() => setStartSec((s) => Math.min(endSec - CLIP_MIN_DURATION_SEC, s + 1))}
                      className="w-7 h-7 rounded-lg bg-[#142038] text-xs font-bold cursor-pointer"
                    >
                      +1
                    </button>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-1 bg-[#070b14] rounded-xl px-2 py-1.5 border border-[#1c2b47]">
                  <span className="text-[10px] font-bold text-slate-400">
                    {tx(language, "End", "Akhir")}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      data-sfx="regular"
                      onClick={() => setEndSec((eSec) => Math.max(startSec + CLIP_MIN_DURATION_SEC, eSec - 1))}
                      className="w-7 h-7 rounded-lg bg-[#142038] text-xs font-bold cursor-pointer"
                    >
                      -1
                    </button>
                    <button
                      type="button"
                      data-sfx="regular"
                      onClick={() =>
                        setEndSec((eSec) =>
                          Math.min(safeDuration, startSec + CLIP_MAX_DURATION_SEC, eSec + 1)
                        )
                      }
                      className="w-7 h-7 rounded-lg bg-[#142038] text-xs font-bold cursor-pointer"
                    >
                      +1
                    </button>
                  </div>
                </div>
              </div>

              <button
                type="button"
                data-sfx="navigation"
                onClick={() => onSeekTo(startSec)}
                className="w-full min-h-[38px] rounded-xl bg-[#15243e] hover:bg-[#1c3052] text-[11px] font-bold text-[#38bdf8] flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Play className="w-3.5 h-3.5" />
                <span>
                  {tx(language, "Preview from", "Pratinjau dari")} {formatPlaybackTime(startSec)}
                </span>
              </button>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="clip-title-input" className="text-xs font-bold text-slate-300">
                {tx(language, "Clip Title", "Judul Klip")}
              </label>
              <input
                id="clip-title-input"
                type="text"
                data-testid="clip_title_input"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                maxLength={100}
                placeholder={
                  tx(language, "Example: Epic climax battle moment!", "Contoh: Momen epik pertarungan klimaks!")
                }
                required
                className="w-full min-h-[44px] rounded-xl bg-[#070b14] border border-[#223456] focus:border-[#38bdf8] px-3 text-xs text-white outline-none"
              />
            </div>

            <button
              type="button"
              data-sfx={isSpoiler ? 'toggleOff' : 'toggleOn'}
              data-testid="clip_spoiler_toggle"
              aria-pressed={isSpoiler}
              onClick={() => setIsSpoiler((v) => !v)}
              className={`w-full min-h-[44px] px-3 rounded-xl border flex items-center justify-between gap-2 text-xs font-bold cursor-pointer transition-colors ${
                isSpoiler
                  ? 'bg-amber-500/15 border-amber-400/50 text-amber-200'
                  : 'bg-[#070b14] border-[#223456] text-slate-300 hover:border-amber-400/40'
              }`}
            >
              <span className="inline-flex items-center gap-2">
                <ShieldAlert className={`w-4 h-4 ${isSpoiler ? 'text-amber-400' : 'text-slate-400'}`} />
                <span>
                  {tx(language, "Mark Clip as Spoiler", "Tandai Klip Mengandung Spoiler")}
                </span>
              </span>
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                  isSpoiler ? 'bg-amber-400 text-[#050811]' : 'bg-slate-800 text-slate-400'
                }`}
              >
                {isSpoiler ? (tx(language, "ON", "AKTIF")) : 'OFF'}
              </span>
            </button>

            {!validation.valid && (
              <p className="text-xs text-rose-400 font-semibold">{validation.error}</p>
            )}

            <button
              type="submit"
              data-sfx="none"
              disabled={!validation.valid || saving}
              data-testid="clip_publish_button"
              className="kuro-press w-full min-h-[48px] rounded-xl bg-gradient-to-r from-[#2596be] to-[#38bdf8] disabled:opacity-50 text-white text-xs font-black flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Scissors className="w-4 h-4" />
              <span>
                {saving
                  ? tx(language, "Publishing...", "Mempublikasikan...")
                  : tx(language, "Publish Clip", "Publikasikan Klip")}
              </span>
            </button>
          </form>
        )}
      </AnimatedBottomSheet>
    </AnimatedBackdrop>
  );
};
