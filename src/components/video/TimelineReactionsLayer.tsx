import React, { useEffect, useRef } from 'react';
import {
  TIMELINE_REACTION_EMOJIS,
  TimelineDensityBucket,
} from '../../services/timelineReactionService';
import { TimelineReactionDoc, TimelineReactionEmoji, Language } from '../../types';
import { useAppStore } from '../../store/useAppStore';
import { enSeed, useT, tx } from '../../i18n';

const MAX_POOL = 24;

interface ReactionVisualSpec {
  label: string;
  enLabel: string;
  colorClass: string;
  ringClass: string;
  svgInner: string;
}

const REACTION_SPECS: Record<TimelineReactionEmoji, ReactionVisualSpec> = {
  '🔥': {
    label: 'Hype',
    enLabel: enSeed.ui.timelineReactions.hype,
    colorClass: 'text-orange-400',
    ringClass: 'hover:border-orange-400/70',
    svgInner:
      '<path d="M12 2.2c.4 3.1-1.9 5.2-3.4 7.1-1.1 1.4-1.6 2.9-1.6 4.4a5 5 0 0 0 10 0c0-2.6-1.4-4.7-2.6-6.2-.5 1.3-1.4 2.1-2.4 2.5.4-2.5.8-5.1 0-7.8Z" fill="#f97316"/><path d="M12 10.6c-.9 1.2-1.8 2.4-1.8 4a2.3 2.3 0 0 0 4.6 0c0-1.5-1.2-2.7-2.8-4Z" fill="#fde047"/>',
  },
  '😂': {
    label: 'Ngakak',
    enLabel: enSeed.ui.timelineReactions.funny,
    colorClass: 'text-amber-300',
    ringClass: 'hover:border-amber-300/70',
    svgInner:
      '<circle cx="12" cy="12" r="9.2" fill="#facc15"/><path d="M8 10.2c.6-.7 1.4-.7 2 0M14 10.2c.6-.7 1.4-.7 2 0" stroke="#422006" stroke-width="1.8" stroke-linecap="round" fill="none"/><path d="M7.8 13.6h8.4a4.4 4.4 0 0 1-8.4 0Z" fill="#422006"/><path d="M9.6 15.8c.7-.6 1.5-.8 2.4-.8s1.7.2 2.4.8a3.9 3.9 0 0 1-4.8 0Z" fill="#fb7185"/><path d="M5.6 12.6c-.9.9-1.5 2-.8 2.7.7.7 1.8.1 2.2-.9l-1.4-1.8ZM18.4 12.6c.9.9 1.5 2 .8 2.7-.7.7-1.8.1-2.2-.9l1.4-1.8Z" fill="#38bdf8"/>',
  },
  '😮': {
    label: 'Kagum',
    enLabel: enSeed.ui.timelineReactions.amazed,
    colorClass: 'text-sky-300',
    ringClass: 'hover:border-sky-300/70',
    svgInner:
      '<path d="M12 2.5 14.4 8.6 20.8 11l-6.4 2.4L12 19.5 9.6 13.4 3.2 11l6.4-2.4L12 2.5Z" fill="#38bdf8"/><circle cx="18.2" cy="5.8" r="1.5" fill="#fde047"/><circle cx="5.8" cy="17.2" r="1.3" fill="#a78bfa"/>',
  },
  '😭': {
    label: 'Terharu',
    enLabel: enSeed.ui.timelineReactions.moved,
    colorClass: 'text-indigo-300',
    ringClass: 'hover:border-indigo-300/70',
    svgInner:
      '<path d="M12 3.2c-2.8 4-5.8 7.5-5.8 11.1a5.8 5.8 0 0 0 11.6 0c0-3.6-3-7.1-5.8-11.1Z" fill="#60a5fa"/><path d="M10.2 14.5c0 1.4.8 2.5 1.8 2.5" stroke="#e0f2fe" stroke-width="1.6" stroke-linecap="round" fill="none"/><circle cx="17.2" cy="7.2" r="1.4" fill="#93c5fd"/>',
  },
  '💖': {
    label: 'Suka',
    enLabel: enSeed.ui.timelineReactions.love,
    colorClass: 'text-pink-400',
    ringClass: 'hover:border-pink-400/70',
    svgInner:
      '<path d="M12 20.4s-7.4-4.7-7.4-10.2A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 7.4 3.2c0 5.5-7.4 10.2-7.4 10.2Z" fill="#f472b6"/><path d="M8.5 8.8a1.9 1.9 0 0 1 2.2-.4" stroke="#fdf2f8" stroke-width="1.6" stroke-linecap="round" fill="none"/>',
  },
  '👏': {
    label: 'Mantap',
    enLabel: enSeed.ui.timelineReactions.awesome,
    colorClass: 'text-emerald-300',
    ringClass: 'hover:border-emerald-300/70',
    svgInner:
      '<path d="M7.5 11.2 11.6 5a1.3 1.3 0 0 1 2.2 1.3l-1.9 3.4 3.8-2.3a1.2 1.2 0 0 1 1.4 2l-2.8 2.4 3.2-.6a1.2 1.2 0 0 1 .4 2.3l-3.6 1.1c-.4 2.4-2.1 4.4-4.7 5a5.1 5.1 0 0 1-5.8-3.2c-.5-1.5-.1-3.3 1.2-4.6l2.5-1.6Z" fill="#34d399"/><path d="M5.2 4.5 6.8 6.8M9.3 3.2v2.4M3.2 7.8l2.3.8" stroke="#fde047" stroke-width="1.7" stroke-linecap="round"/>',
  },
};

export function getReactionLabel(emoji: string, lang?: Language): string {
  const activeLang = lang ?? useAppStore.getState().language;
  const spec = REACTION_SPECS[emoji as TimelineReactionEmoji];
  if (!spec) return tx(activeLang, "Reaction", "Reaksi");
  return activeLang === 'en' ? spec.enLabel : spec.label;
}

const ReactionVectorSvg: React.FC<{ emoji: string; size?: number }> = ({ emoji, size = 18 }) => {
  const spec = REACTION_SPECS[emoji as TimelineReactionEmoji] || REACTION_SPECS['🔥'];
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
      dangerouslySetInnerHTML={{ __html: spec.svgInner }}
    />
  );
};

interface PoolItem {
  active: boolean;
  xPct: number;
  startY: number;
  progress: number;
  speed: number;
  swayOffset: number;
  emoji: TimelineReactionEmoji;
  renderedEmoji: string;
}

interface FloatingStreamProps {
  reactions: TimelineReactionDoc[];
  currentTime: number;
  isPlaying: boolean;
  disabled?: boolean;
  burstSignal: { emoji: string; seq: number } | null;
}

/**
 * High-performance object-pooled rAF vector reaction stream synced to video playback.
 * Zero per-frame React setState calls and zero OS keyboard emoji glyphs.
 */
export const TimelineReactionsFloatingOverlay: React.FC<FloatingStreamProps> = ({
  reactions,
  currentTime,
  isPlaying,
  disabled = false,
  burstSignal,
}) => {
  const nodeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const poolRef = useRef<PoolItem[]>(
    Array.from({ length: MAX_POOL }, () => ({
      active: false,
      xPct: 50,
      startY: 88,
      progress: 0,
      speed: 0.35,
      swayOffset: 0,
      emoji: '🔥',
      renderedEmoji: '',
    }))
  );
  const spawnedIdsRef = useRef<Set<string>>(new Set());
  const prevTimeRef = useRef<number>(currentTime);
  const reactionsRef = useRef(reactions);
  const currentTimeRef = useRef(currentTime);
  const isPlayingRef = useRef(isPlaying);

  reactionsRef.current = reactions;
  currentTimeRef.current = currentTime;
  isPlayingRef.current = isPlaying;

  const spawnEmoji = (emojiRaw: string, xSeed?: number) => {
    const emoji: TimelineReactionEmoji =
      emojiRaw in REACTION_SPECS ? (emojiRaw as TimelineReactionEmoji) : '🔥';
    const pool = poolRef.current;
    let slot = pool.find((p) => !p.active);
    if (!slot) {
      slot = pool.reduce((best, cur) => (cur.progress > best.progress ? cur : best), pool[0]);
    }
    slot.active = true;
    slot.emoji = emoji;
    slot.xPct = xSeed ?? 18 + Math.random() * 68;
    slot.startY = 86;
    slot.progress = 0;
    slot.speed = 0.28 + Math.random() * 0.16;
    slot.swayOffset = Math.random() * Math.PI * 2;
  };

  useEffect(() => {
    if (disabled || !burstSignal) return;
    spawnEmoji(burstSignal.emoji, 72 + Math.random() * 14);
  }, [burstSignal, disabled]);

  useEffect(() => {
    if (disabled) return;
    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;

      const t = currentTimeRef.current;
      if (Math.abs(t - prevTimeRef.current) > 2.5) {
        spawnedIdsRef.current.clear();
      }
      prevTimeRef.current = t;

      if (isPlayingRef.current) {
        const list = reactionsRef.current;
        for (let i = 0; i < list.length; i++) {
          const r = list[i];
          if (Math.abs(r.timeSec - t) <= 0.4 && !spawnedIdsRef.current.has(r.id)) {
            spawnedIdsRef.current.add(r.id);
            spawnEmoji(r.emoji);
          }
        }
      }

      const pool = poolRef.current;
      for (let i = 0; i < MAX_POOL; i++) {
        const item = pool[i];
        const el = nodeRefs.current[i];
        if (!el) continue;
        if (!item.active) {
          el.style.opacity = '0';
          continue;
        }
        item.progress += dt * item.speed;
        if (item.progress >= 1) {
          item.active = false;
          el.style.opacity = '0';
          continue;
        }
        const yOffset = -item.progress * 170;
        const xSway = Math.sin(item.progress * 6 + item.swayOffset) * 14;
        const opacity =
          item.progress < 0.15
            ? item.progress / 0.15
            : item.progress > 0.72
            ? Math.max(0, (1 - item.progress) / 0.28)
            : 1;
        if (item.renderedEmoji !== item.emoji) {
          item.renderedEmoji = item.emoji;
          const svgEl = el.firstElementChild as SVGSVGElement | null;
          if (svgEl) {
            svgEl.innerHTML = REACTION_SPECS[item.emoji].svgInner;
          }
        }
        el.style.left = `${item.xPct}%`;
        el.style.top = `${item.startY}%`;
        el.style.opacity = opacity.toFixed(2);
        el.style.transform = `translate3d(${xSway.toFixed(1)}px, ${yOffset.toFixed(1)}px, 0) scale(${(
          0.95 +
          item.progress * 0.25
        ).toFixed(2)})`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [disabled]);

  if (disabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden z-20"
    >
      {Array.from({ length: MAX_POOL }, (_, idx) => (
        <div
          key={idx}
          ref={(el) => {
            nodeRefs.current[idx] = el;
          }}
          style={{ opacity: 0, willChange: 'transform, opacity' }}
          className="absolute drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)] select-none"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" />
        </div>
      ))}
    </div>
  );
};

interface TimelineHeatStripProps {
  buckets: TimelineDensityBucket[];
  durationSec: number;
  disabled?: boolean;
  onSeekTo?: (sec: number) => void;
}

export const TimelineHeatStrip: React.FC<TimelineHeatStripProps> = ({
  buckets,
  disabled = false,
  onSeekTo,
}) => {
  const { language, t, tf } = useT();
  if (disabled || buckets.length === 0) return null;

  const maxBars = 36;
  const displayBuckets: TimelineDensityBucket[] =
    buckets.length <= maxBars
      ? buckets
      : Array.from({ length: maxBars }, (_, idx) => {
          const from = Math.floor((idx * buckets.length) / maxBars);
          const to = Math.max(from + 1, Math.floor(((idx + 1) * buckets.length) / maxBars));
          const slice = buckets.slice(from, to);
          let best = slice[0];
          let sumCount = 0;
          for (const item of slice) {
            sumCount += item.count || 0;
            if ((item.intensity || 0) >= (best.intensity || 0)) {
              best = item;
            }
          }
          return {
            ...best,
            startSec: slice[0].startSec,
            count: sumCount,
          };
        });

  return (
    <div
      data-testid="timeline_heat_strip"
      className="w-full min-w-0 overflow-hidden h-2.5 flex items-end gap-px mb-0.5 pointer-events-auto"
      title={t('Viewer reaction density map on timeline', 'Peta kepadatan reaksi penonton di timeline')}
    >
      {displayBuckets.map((b, idx) => {
        const h = Math.max(20, Math.round((b.intensity || 0) * 100));
        return (
          <button
            key={idx}
            type="button"
            data-sfx="navigation"
            onClick={() => onSeekTo?.(b.startSec)}
            title={`${Math.round(b.startSec)}s • ${b.count} ${t('reactions', 'reaksi')} (${getReactionLabel(b.topEmoji, language)})`}
            className="min-w-0 flex-1 h-full flex items-end group p-0 border-0 bg-transparent cursor-pointer"
          >
            <div
              className={`w-full rounded-t-sm transition-colors ${
                b.intensity >= 0.7
                  ? 'bg-[#38bdf8] group-hover:bg-white'
                  : b.count > 0
                  ? 'bg-[#2596be]/70 group-hover:bg-[#38bdf8]'
                  : 'bg-white/10 group-hover:bg-white/25'
              }`}
              style={{ height: `${h}%` }}
            />
          </button>
        );
      })}
    </div>
  );
};

interface TimelineReactionBarProps {
  disabled?: boolean;
  onReact: (emoji: string) => void;
  totalCount: number;
}

export const TimelineReactionBar: React.FC<TimelineReactionBarProps> = ({
  disabled = false,
  onReact,
  totalCount,
}) => {
  const { isEn, t, tf } = useT();
  if (disabled) return null;

  return (
    <div
      data-testid="timeline_reaction_bar"
      className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[#0b1324] border border-white/10"
    >
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
        {TIMELINE_REACTION_EMOJIS.map((emoji) => {
          const spec = REACTION_SPECS[emoji];
          const label = isEn ? spec.enLabel : spec.label;
          return (
            <button
              key={emoji}
              type="button"
              data-sfx="none"
              data-testid={`timeline_react_btn_${emoji}`}
              onClick={() => onReact(emoji)}
              aria-label={tf("sendReaction", "Kirim reaksi {label}", { label })}
              title={label}
              className={`min-w-[40px] min-h-[38px] px-2 rounded-lg bg-[#070b14] hover:bg-[#132238] border border-white/10 ${spec.ringClass} flex items-center justify-center transition-transform active:scale-125 cursor-pointer`}
            >
              <ReactionVectorSvg emoji={emoji} size={19} />
            </button>
          );
        })}
      </div>
      <span className="text-[11px] font-semibold text-slate-400 shrink-0 tabular-nums">
        {totalCount} {t('reactions', 'reaksi')}
      </span>
    </div>
  );
};
