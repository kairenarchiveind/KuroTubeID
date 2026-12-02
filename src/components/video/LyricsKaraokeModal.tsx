import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  AudioLines,
  Languages,
  Maximize2,
  Minimize2,
  Minus,
  Music,
  Plus,
  RotateCcw,
  X,
} from 'lucide-react';
import { Language, ParsedLyricsTrack, TrackDoc } from '../../types';
import {
  findActiveLyricState,
  findInstrumentalAudioTrack,
  getLyricsOffset,
  loadLyricsTrackContent,
  parseLyricsContent,
  resetLyricsOffset,
  setLyricsOffset,
} from '../../services/lyricsService';
import { formatPlaybackTime } from '../../hooks/usePlaybackPosition';
import { AnimatedBackdrop, AnimatedBottomSheet } from '../common/MotionPrimitives';
import { useToastStore } from '../../store/useToastStore';
import { soundManager } from '../../services/soundManager';
import { tx, txf } from '../../i18n';

interface LyricsKaraokeModalProps {
  videoId: string;
  videoTitle: string;
  currentTimeSec: number;
  lyricsTracks: TrackDoc[];
  audioTracks: TrackDoc[];
  selectedAudioTrackId: string;
  isDubbingDemoActive: boolean;
  onSelectInstrumentalTrack: (trackId: string | null) => void;
  onSeekTo: (sec: number) => void;
  language: Language;
  onClose: () => void;
}

export const LyricsKaraokeModal: React.FC<LyricsKaraokeModalProps> = ({
  videoId,
  videoTitle,
  currentTimeSec,
  lyricsTracks,
  audioTracks,
  selectedAudioTrackId,
  isDubbingDemoActive,
  onSelectInstrumentalTrack,
  onSeekTo,
  language,
  onClose,
}) => {
  const addToast = useToastStore((s) => s.addToast);
  const isEn = language === 'en';
  const [selectedTrackId, setSelectedTrackId] = useState<string>(() => {
    const def = lyricsTracks.find((t) => t.isDefault) || lyricsTracks[0];
    return def?.id || '';
  });
  const [parsedTrack, setParsedTrack] = useState<ParsedLyricsTrack | null>(null);
  const [loading, setLoading] = useState(false);
  const [offsetSec, setOffsetSec] = useState<number>(() =>
    selectedTrackId ? getLyricsOffset(videoId, selectedTrackId) : 0
  );
  const [showSecondary, setShowSecondary] = useState(true);
  const [karaokeFullscreen, setKaraokeFullscreen] = useState(false);

  const lineRefs = useRef<Record<number, HTMLButtonElement | null>>({});

  useEffect(() => {
    if (!lyricsTracks.some((t) => t.id === selectedTrackId)) {
      const def = lyricsTracks.find((t) => t.isDefault) || lyricsTracks[0];
      setSelectedTrackId(def?.id || '');
    }
  }, [lyricsTracks, selectedTrackId]);

  const activeLyricsTrack = useMemo(
    () => lyricsTracks.find((t) => t.id === selectedTrackId) || null,
    [lyricsTracks, selectedTrackId]
  );

  useEffect(() => {
    if (!activeLyricsTrack) {
      setParsedTrack(null);
      return;
    }
    let active = true;
    setLoading(true);
    setOffsetSec(getLyricsOffset(videoId, activeLyricsTrack.id));
    loadLyricsTrackContent(activeLyricsTrack)
      .then((raw) => {
        if (!active) return;
        if (!raw.trim()) {
          setParsedTrack({
            format: 'lrc',
            lines: [],
            hasWordTiming: false,
            errors: [
              tx(language, "Lyrics file content is empty or unreadable.", "Konten file lirik kosong atau tidak dapat dibaca."),
            ],
            warnings: [],
          });
          return;
        }
        const hint =
          activeLyricsTrack.format === 'elrc' ||
          activeLyricsTrack.format === 'lrc' ||
          activeLyricsTrack.format === 'vtt'
            ? activeLyricsTrack.format
            : undefined;
        setParsedTrack(parseLyricsContent(raw, hint ? { hintFormat: hint } : undefined));
      })
      .catch(() => {
        if (active) {
          setParsedTrack({
            format: 'lrc',
            lines: [],
            hasWordTiming: false,
            errors: [
              tx(language, "Failed to load lyrics track.", "Gagal memuat track lirik."),
            ],
            warnings: [],
          });
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [videoId, activeLyricsTrack, isEn]);

  const activeState = useMemo(() => {
    if (!parsedTrack || parsedTrack.lines.length === 0) {
      return { activeLineIndex: -1, activeWordIndex: -1, activeLine: null, adjustedTimeSec: 0 };
    }
    return findActiveLyricState(parsedTrack.lines, currentTimeSec, offsetSec);
  }, [parsedTrack, currentTimeSec, offsetSec]);

  useEffect(() => {
    if (activeState.activeLineIndex < 0) return;
    const node = lineRefs.current[activeState.activeLineIndex];
    if (node && typeof node.scrollIntoView === 'function') {
      try {
        node.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } catch {}
    }
  }, [activeState.activeLineIndex]);

  const instrumentalTrack = useMemo(
    () => findInstrumentalAudioTrack(audioTracks),
    [audioTracks]
  );
  const isInstrumentalOn = Boolean(
    instrumentalTrack && isDubbingDemoActive && selectedAudioTrackId === instrumentalTrack.id
  );

  const adjustOffset = (delta: number) => {
    if (!activeLyricsTrack) return;
    const next = setLyricsOffset(videoId, activeLyricsTrack.id, offsetSec + delta);
    setOffsetSec(next);
  };

  const handleResetOffset = () => {
    if (!activeLyricsTrack) return;
    const next = resetLyricsOffset(videoId, activeLyricsTrack.id);
    setOffsetSec(next);
    soundManager.playConfirm();
  };

  const handleToggleInstrumental = () => {
    if (!instrumentalTrack) {
      addToast(
        tx(language, "No instrumental audio track provided by the creator.", "Track instrumental belum disediakan kreator untuk video ini."),
        'info'
      );
      return;
    }
    if (isInstrumentalOn) {
      onSelectInstrumentalTrack(null);
      soundManager.playToggleOff();
      addToast(tx(language, "Switched back to original vocals", "Kembali ke audio vokal asli"), 'info');
    } else {
      onSelectInstrumentalTrack(instrumentalTrack.id);
      soundManager.playToggleOn();
      addToast(
        txf(language, "switchedToInstrumentalTrack", "Beralih ke track instrumental: {label}", { label: instrumentalTrack.label }),
        'success'
      );
    }
  };

  const hasSecondaryLines = Boolean(
    parsedTrack?.lines.some((line) => Boolean(line.secondaryText))
  );

  return (
    <AnimatedBackdrop
      data-sfx="cancel"
      className="fixed inset-0 z-[95] bg-black/85 flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={onClose}
    >
      <AnimatedBottomSheet
        ariaLabel={tx(language, "Synced Lyrics & Karaoke Mode", "Lirik Sinkron & Mode Karaoke")}
        onClick={(e) => e.stopPropagation()}
        className={`w-full flex flex-col overflow-hidden bg-[#080f1d] border border-[#223454] text-slate-100 shadow-2xl ${
          karaokeFullscreen
            ? 'h-[100dvh] sm:max-w-3xl sm:h-[92dvh] rounded-none sm:rounded-3xl'
            : 'sm:max-w-lg max-h-[88dvh] rounded-t-3xl sm:rounded-3xl'
        }`}
      >
        {/* Top Bar */}
        <div className="px-4 py-3 border-b border-[#1b2b46] flex items-center justify-between gap-2 shrink-0">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <Music className="w-4 h-4 text-[#f472b6] shrink-0" />
              <h2 className="text-sm font-black text-white truncate">
                {karaokeFullscreen
                  ? tx(language, "Fullscreen Karaoke Mode", "Mode Karaoke Layar Penuh")
                  : tx(language, "Synced Lyrics & Karaoke", "Lirik Sinkron & Karaoke")}
              </h2>
              {parsedTrack?.hasWordTiming && (
                <span className="px-1.5 py-0.5 rounded bg-[#f472b6]/20 border border-[#f472b6]/40 text-[#f472b6] text-[9px] font-black shrink-0">
                  WORD SYNC
                </span>
              )}
            </div>
            <p className="text-[11px] text-slate-400 truncate mt-0.5">{videoTitle}</p>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              data-sfx="regular"
              onClick={() => setKaraokeFullscreen((v) => !v)}
              data-testid="lyrics_fullscreen_toggle"
              aria-label={
                karaokeFullscreen
                  ? tx(language, "Exit fullscreen karaoke view", "Perkecil tampilan karaoke")
                  : tx(language, "Fullscreen karaoke mode", "Mode karaoke layar penuh")
              }
              className="w-9 h-9 rounded-full bg-[#111c32] border border-[#24385c] text-slate-200 hover:text-white flex items-center justify-center cursor-pointer"
            >
              {karaokeFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
            <button
              type="button"
              data-sfx="cancel"
              onClick={onClose}
              aria-label={tx(language, "Close lyrics panel", "Tutup panel lirik")}
              className="w-9 h-9 rounded-full bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Track Selector + Sync Controls + Instrumental Toggle */}
        <div className="px-4 py-2.5 bg-[#0c1628] border-b border-[#182742] space-y-2 shrink-0">
          <div className="flex flex-wrap items-center justify-between gap-2">
            {lyricsTracks.length > 1 ? (
              <select
                value={selectedTrackId}
                onChange={(e) => setSelectedTrackId(e.target.value)}
                aria-label={tx(language, "Select lyrics track", "Pilih track lirik")}
                className="rounded-xl bg-[#111d34] border border-[#24395e] px-2.5 py-1.5 text-xs font-bold text-white outline-none"
              >
                {lyricsTracks.map((trk) => (
                  <option key={trk.id} value={trk.id}>
                    {trk.label} ({(trk.format || 'lrc').toUpperCase()})
                  </option>
                ))}
              </select>
            ) : activeLyricsTrack ? (
              <span className="text-[11px] font-bold text-[#38bdf8]">
                {activeLyricsTrack.label} • {(activeLyricsTrack.format || parsedTrack?.format || 'LRC').toUpperCase()}
              </span>
            ) : (
              <span className="text-[11px] text-slate-400">
                {tx(language, "No lyrics track yet", "Belum ada track lirik")}
              </span>
            )}

            <div className="flex items-center gap-1.5">
              {hasSecondaryLines && (
                <button
                  type="button"
                  onClick={() => setShowSecondary((s) => !s)}
                  className={`min-h-[34px] px-2.5 rounded-xl border text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer ${
                    showSecondary
                      ? 'bg-[#2596be]/20 border-[#38bdf8] text-[#38bdf8]'
                      : 'bg-[#111c32] border-[#24385c] text-slate-400'
                  }`}
                >
                  <Languages className="w-3.5 h-3.5" />
                  <span>{tx(language, "Translation", "Terjemahan")}</span>
                </button>
              )}

              <button
                type="button"
                data-testid="lyrics_instrumental_toggle"
                onClick={handleToggleInstrumental}
                disabled={!instrumentalTrack}
                className={`min-h-[34px] px-2.5 rounded-xl border text-[11px] font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                  isInstrumentalOn
                    ? 'bg-[#f472b6]/25 border-[#f472b6] text-[#f472b6]'
                    : 'bg-[#111c32] border-[#24385c] text-slate-200'
                }`}
              >
                <AudioLines className="w-3.5 h-3.5" />
                <span>
                  {instrumentalTrack
                    ? isInstrumentalOn
                      ? tx(language, "Vocals: Off (Instrumental)", "Vokal: Mati (Instrumental)")
                      : tx(language, "Instrumental Mode", "Mode Instrumental")
                    : tx(language, "Instrumental Unavailable", "Instrumental Tdk Tersedia")}
                </span>
              </button>
            </div>
          </div>

          {!instrumentalTrack && audioTracks.length > 0 && (
            <p className="text-[10px] text-slate-400">
              {tx(language, "Note: The creator has not uploaded a dedicated instrumental audio track for this video yet.", "Catatan: Kreator belum mengunggah track audio instrumental khusus untuk video ini.")}
            </p>
          )}

          {/* Persistent Offset Calibrator */}
          <div className="flex items-center justify-between gap-2 text-[11px]">
            <span className="text-slate-300 font-semibold">
              {tx(language, "Sync Adjustment", "Penyesuaian Sinkronisasi")}:{' '}
              <strong className="text-[#38bdf8] tabular-nums">{offsetSec >= 0 ? `+${offsetSec.toFixed(2)}s` : `${offsetSec.toFixed(2)}s`}</strong>
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => adjustOffset(-0.25)}
                aria-label={tx(language, "Delay lyrics 0.25 seconds", "Mundurkan lirik 0.25 detik")}
                data-testid="lyrics_offset_minus"
                className="w-8 h-8 rounded-lg bg-[#142038] hover:bg-[#1c2d4d] border border-[#24385c] flex items-center justify-center text-white cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => adjustOffset(0.25)}
                aria-label={tx(language, "Advance lyrics 0.25 seconds", "Majukan lirik 0.25 detik")}
                data-testid="lyrics_offset_plus"
                className="w-8 h-8 rounded-lg bg-[#142038] hover:bg-[#1c2d4d] border border-[#24385c] flex items-center justify-center text-white cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={handleResetOffset}
                aria-label={tx(language, "Reset lyrics offset", "Reset offset lirik")}
                data-testid="lyrics_offset_reset"
                className="h-8 px-2 rounded-lg bg-[#142038] hover:bg-[#1c2d4d] border border-[#24385c] text-[10px] font-bold text-slate-300 inline-flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset</span>
              </button>
            </div>
          </div>
        </div>

        {/* Body: Warnings & Synced Lyrics Lines */}
        <div className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-2.5">
          {loading ? (
            <div className="py-12 text-center text-xs text-slate-400">
              {tx(language, "Loading and parsing lyrics...", "Memuat dan mengurai lirik...")}
            </div>
          ) : lyricsTracks.length === 0 ? (
            <div className="p-6 rounded-2xl bg-[#0e1729] border border-[#1d2c4a] text-center space-y-2">
              <Music className="w-7 h-7 text-slate-500 mx-auto" />
              <p className="text-xs font-bold text-slate-200">
                {tx(language, "No synced lyrics have been added to this video yet.", "Lirik sinkron belum ditambahkan pada video ini.")}
              </p>
              <p className="text-[11px] text-slate-400">
                {tx(language, "Creators can upload .LRC, Enhanced LRC (<mm:ss.xx>), or .VTT files via Studio Track Manager.", "Kreator dapat mengunggah file .LRC, Enhanced LRC (<mm:ss.xx>), atau .VTT melalui Studio Track Manager.")}
              </p>
            </div>
          ) : (
            <>
              {parsedTrack && parsedTrack.warnings.length > 0 && (
                <div className="p-3 rounded-xl bg-amber-950/35 border border-amber-500/40 text-[11px] text-amber-200 space-y-1">
                  <div className="flex items-center gap-1.5 font-extrabold">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                    <span>{tx(language, "Lyrics Format Warnings", "Peringatan Format Lirik")}</span>
                  </div>
                  {parsedTrack.warnings.slice(0, 3).map((w, idx) => (
                    <div key={idx}>• {w}</div>
                  ))}
                </div>
              )}

              {!parsedTrack || parsedTrack.lines.length === 0 ? (
                <div className="p-6 rounded-2xl bg-[#0e1729] border border-[#1d2c4a] text-center text-xs text-slate-400">
                  {tx(language, "No valid timestamped lyric lines found in this track.", "Tidak ada baris lirik ber-timestamp yang valid ditemukan dalam track ini.")}
                </div>
              ) : (
                <div className={`space-y-1.5 ${karaokeFullscreen ? 'py-6 text-center' : ''}`}>
                  {parsedTrack.lines.map((line, idx) => {
                    const isActiveLine = idx === activeState.activeLineIndex;
                    const seekTarget = Math.max(0, line.startSec - offsetSec);

                    return (
                      <button
                        key={`${idx}_${line.startSec}`}
                        ref={(el) => {
                          lineRefs.current[idx] = el;
                        }}
                        type="button"
                        data-sfx="navigation"
                        onClick={() => onSeekTo(seekTarget)}
                        data-testid={`lyric_line_${idx}`}
                        className={`w-full rounded-2xl px-3.5 py-2.5 transition-all cursor-pointer ${
                          karaokeFullscreen ? 'text-center' : 'text-left'
                        } ${
                          isActiveLine
                            ? 'bg-gradient-to-r from-[#2596be]/25 via-[#183152]/65 to-[#f472b6]/15 border border-[#38bdf8]/60 shadow-lg'
                            : 'bg-transparent hover:bg-[#10192d] border border-transparent opacity-70 hover:opacity-100'
                        }`}
                      >
                        <div className="flex items-baseline gap-2.5 justify-between">
                          <div
                            className={`flex-1 font-extrabold leading-snug ${
                              karaokeFullscreen
                                ? isActiveLine
                                  ? 'text-xl sm:text-2xl text-white'
                                  : 'text-base sm:text-lg text-slate-400'
                                : isActiveLine
                                  ? 'text-sm text-white'
                                  : 'text-xs text-slate-300'
                            }`}
                          >
                            {isActiveLine && line.words && line.words.length > 0 ? (
                              <span className="inline-flex flex-wrap gap-x-1.5">
                                {line.words.map((w, wIdx) => {
                                  const isWordDone = wIdx < activeState.activeWordIndex;
                                  const isWordActive = wIdx === activeState.activeWordIndex;
                                  return (
                                    <span
                                      key={`${idx}_${wIdx}`}
                                      className={`transition-colors duration-100 ${
                                        isWordActive
                                          ? 'text-[#38bdf8] underline decoration-[#f472b6] decoration-2 underline-offset-4'
                                          : isWordDone
                                            ? 'text-white'
                                            : 'text-slate-400'
                                      }`}
                                    >
                                      {w.text}
                                    </span>
                                  );
                                })}
                              </span>
                            ) : (
                              <span>{line.text}</span>
                            )}
                          </div>
                          {!karaokeFullscreen && (
                            <span className="text-[10px] font-mono text-slate-500 shrink-0 tabular-nums">
                              {formatPlaybackTime(line.startSec)}
                            </span>
                          )}
                        </div>

                        {showSecondary && line.secondaryText && (
                          <div
                            className={`mt-1 font-medium ${
                              karaokeFullscreen ? 'text-xs sm:text-sm' : 'text-[11px]'
                            } ${isActiveLine ? 'text-[#f9a8d4]' : 'text-slate-400'}`}
                          >
                            {line.secondaryText}
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </div>
      </AnimatedBottomSheet>
    </AnimatedBackdrop>
  );
};
