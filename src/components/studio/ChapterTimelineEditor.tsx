import React, { useCallback, useState } from 'react';
import { ChapterDoc } from '../../types';
import { formatDurationSec } from '../../utils/mediaProcessor';
import {
  ChapterIcon,
  PlusIcon,
  TrashIcon,
  ArrowUpIcon,
  ArrowDownIcon,
} from '../icons/KuroIcons';
import { useT } from '../../i18n';

interface ChapterTimelineEditorProps {
  videoId: string;
  durationSec: number;
  chapters: ChapterDoc[];
  onChange: (nextChapters: ChapterDoc[]) => void;
}

export const ChapterTimelineEditor: React.FC<ChapterTimelineEditorProps> = ({
  videoId,
  durationSec,
  chapters,
  onChange,
}) => {
  const { t } = useT();
  const safeDuration = Math.max(10, Math.round(durationSec || 60));
  const [selectedIdx, setSelectedIdx] = useState<number>(0);

  const sorted = [...chapters].sort((a, b) => a.startSec - b.startSec);

  const handleAddChapter = useCallback(() => {
    const lastSec = sorted.length > 0 ? sorted[sorted.length - 1].startSec : -15;
    const nextSec = Math.min(safeDuration - 1, Math.max(0, sorted.length === 0 ? 0 : lastSec + Math.max(5, Math.round(safeDuration / 6))));
    const created: ChapterDoc = {
      id: `ch_${videoId}_${Date.now()}`,
      videoId,
      title: sorted.length === 0 ? t('Intro', 'Pembukaan') : `${t('Chapter', 'Babak')} ${sorted.length + 1}`,
      startSec: nextSec,
      isDemo: false,
    };
    const nextList = [...sorted, created].sort((a, b) => a.startSec - b.startSec);
    onChange(nextList);
    setSelectedIdx(nextList.findIndex((c) => c.id === created.id));
  }, [onChange, safeDuration, sorted, t, videoId]);

  const updateChapterAt = useCallback(
    (idx: number, patch: Partial<ChapterDoc>) => {
      const next = sorted.map((c, i) => (i === idx ? { ...c, ...patch } : c));
      onChange(next.sort((a, b) => a.startSec - b.startSec));
    },
    [onChange, sorted]
  );

  const removeChapterAt = useCallback(
    (idx: number) => {
      const next = sorted.filter((_, i) => i !== idx);
      onChange(next);
      setSelectedIdx(Math.max(0, idx - 1));
    },
    [onChange, sorted]
  );

  const nudgeChapterTime = useCallback(
    (idx: number, deltaSec: number) => {
      const target = sorted[idx];
      if (!target) return;
      const clamped = Math.max(0, Math.min(safeDuration - 1, target.startSec + deltaSec));
      updateChapterAt(idx, { startSec: clamped });
    },
    [safeDuration, sorted, updateChapterAt]
  );

  const handleTimelineKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      nudgeChapterTime(idx, e.shiftKey ? 5 : 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      nudgeChapterTime(idx, e.shiftKey ? -5 : -1);
    }
  };

  return (
    <div className="w-full min-w-0 rounded-2xl bg-[#0b101b] border border-[#242e44] p-3.5 space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-start gap-2 min-w-0">
          <ChapterIcon size={18} className="text-[#38bdf8] shrink-0 mt-0.5" />
          <div className="min-w-0">
            <h4 className="text-sm font-bold text-white">{t('Chapter Editor (Timeline)', 'Editor Babak (Timeline)')}</h4>
            <p className="text-[11px] text-slate-400">
              {t(
                'Use the slider or left/right arrow keys on a marker to shift seconds.',
                'Gunakan slider atau tombol panah kiri/kanan pada penanda untuk menggeser detik.'
              )}
            </p>
          </div>
        </div>
        <button
          type="button"
          data-sfx="confirm"
          onClick={handleAddChapter}
          className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-xl bg-[#183148] hover:bg-[#1f405e] text-[#38bdf8] border border-[#2596be]/40 text-xs font-bold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
        >
          <PlusIcon size={16} />
          <span>{t('Add Chapter', 'Tambah Babak')}</span>
        </button>
      </div>

      {/* Visual interactive timeline bar */}
      <div className="space-y-2">
        <div className="relative h-11 rounded-xl bg-[#141a29] border border-[#242e44] overflow-hidden select-none">
          {sorted.map((ch, idx) => {
            const leftPct = Math.min(97, Math.max(0, (ch.startSec / safeDuration) * 100));
            const nextStart = sorted[idx + 1]?.startSec ?? safeDuration;
            const widthPct = Math.max(2, ((nextStart - ch.startSec) / safeDuration) * 100);
            const isSelected = idx === selectedIdx;
            return (
              <React.Fragment key={ch.id}>
                <div
                  style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
                  className={`absolute top-0 bottom-0 border-r border-[#0b101b] transition-colors ${
                    idx % 2 === 0 ? 'bg-[#2596be]/20' : 'bg-[#f472b6]/15'
                  }`}
                />
                <button
                  type="button"
                  role="slider"
                  data-sfx="regular"
                  aria-label={`${t('Chapter marker', 'Penanda babak')} ${ch.title}`}
                  aria-valuemin={0}
                  aria-valuemax={safeDuration}
                  aria-valuenow={ch.startSec}
                  title={`${ch.title} (${formatDurationSec(ch.startSec)})`}
                  onClick={() => setSelectedIdx(idx)}
                  onKeyDown={(e) => handleTimelineKeyDown(e, idx)}
                  style={{ left: `${leftPct}%` }}
                  className={`absolute top-1 bottom-1 w-3 -ml-1.5 rounded-full transition-transform cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                    isSelected
                      ? 'bg-[#f472b6] scale-110 z-20 shadow-[0_0_10px_rgba(244,114,182,0.7)]'
                      : 'bg-[#38bdf8] z-10 hover:scale-110'
                  }`}
                />
              </React.Fragment>
            );
          })}
        </div>
        <div className="flex justify-between text-[11px] font-mono text-slate-400">
          <span>00:00</span>
          <span>{t('Total Duration:', 'Durasi Total:')} {formatDurationSec(safeDuration)}</span>
        </div>
      </div>

      {/* Chapter list controls */}
      {sorted.length === 0 ? (
        <div className="rounded-xl bg-[#111726] border border-dashed border-[#242e44] p-4 text-center text-xs text-slate-400">
          {t('No chapters yet. Click Add Chapter to split video segments.', 'Belum ada babak. Klik Tambah Babak untuk membagi segmen video.')}
        </div>
      ) : (
        <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
          {sorted.map((ch, idx) => (
            <div
              key={ch.id}
              data-sfx="regular"
              onClick={() => setSelectedIdx(idx)}
              className={`p-3 rounded-xl border transition-colors flex flex-col sm:flex-row sm:items-center gap-2.5 ${
                idx === selectedIdx
                  ? 'bg-[#152236] border-[#38bdf8]/60'
                  : 'bg-[#111726] border-[#242e44]'
              }`}
            >
              <div className="flex items-center gap-2 min-w-0 flex-1">
                <span className="px-2 py-1 rounded-lg bg-[#0b101b] border border-[#242e44] text-[11px] font-mono text-[#38bdf8] shrink-0">
                  {formatDurationSec(ch.startSec)}
                </span>
                <input
                  type="text"
                  value={ch.title}
                  onChange={(e) => updateChapterAt(idx, { title: e.target.value })}
                  placeholder={t('Chapter name', 'Nama babak')}
                  aria-label={`${t('Chapter title', 'Judul babak')} ${idx + 1}`}
                  className="w-full min-w-0 bg-[#0b101b] border border-[#242e44] focus:border-[#38bdf8] rounded-xl px-3 py-2 text-xs text-white outline-none"
                />
              </div>

              <div className="flex items-center gap-1.5 flex-wrap">
                <input
                  type="range"
                  min={0}
                  max={Math.max(1, safeDuration - 1)}
                  value={ch.startSec}
                  onChange={(e) => updateChapterAt(idx, { startSec: Number(e.target.value) })}
                  aria-label={`${t('Start time for chapter', 'Waktu mulai babak')} ${ch.title}`}
                  className="w-24 sm:w-28 accent-[#38bdf8] cursor-pointer"
                />
                <button
                  type="button"
                  data-sfx="regular"
                  onClick={(e) => {
                    e.stopPropagation();
                    nudgeChapterTime(idx, -1);
                  }}
                  title={t('Back 1 second', 'Mundur 1 detik')}
                  aria-label={t('Back 1 second', 'Mundur 1 detik')}
                  className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-xl bg-[#0b101b] border border-[#242e44] text-slate-300 hover:text-white hover:border-[#38bdf8] cursor-pointer"
                >
                  <ArrowDownIcon size={16} />
                </button>
                <button
                  type="button"
                  data-sfx="regular"
                  onClick={(e) => {
                    e.stopPropagation();
                    nudgeChapterTime(idx, 1);
                  }}
                  title={t('Forward 1 second', 'Maju 1 detik')}
                  aria-label={t('Forward 1 second', 'Maju 1 detik')}
                  className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-xl bg-[#0b101b] border border-[#242e44] text-slate-300 hover:text-white hover:border-[#38bdf8] cursor-pointer"
                >
                  <ArrowUpIcon size={16} />
                </button>
                <button
                  type="button"
                  data-sfx="cancel"
                  onClick={(e) => {
                    e.stopPropagation();
                    removeChapterAt(idx);
                  }}
                  title={t('Delete chapter', 'Hapus babak')}
                  aria-label={t('Delete chapter', 'Hapus babak')}
                  className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 hover:bg-rose-500/20 cursor-pointer"
                >
                  <TrashIcon size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
