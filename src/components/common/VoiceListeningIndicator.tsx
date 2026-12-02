import React from 'react';
import { motion } from 'framer-motion';
import { DURATION_POPOVER, DURATION_REDUCED, EASE_ENTER, useAppReducedMotion } from '../../config/transitions';

interface VoiceListeningIndicatorProps {
  label: string;
  stopLabel: string;
  audioLevel?: number;
  audioBands?: number[];
  compact?: boolean;
  onStop?: () => void;
}

const DEFAULT_BANDS = [0.2, 0.35, 0.45, 0.3, 0.2];

export const VoiceListeningBeacon: React.FC<{ audioLevel?: number }> = React.memo(({ audioLevel = 0 }) => {
  const clamped = Math.max(0, Math.min(1, Number.isFinite(audioLevel) ? audioLevel : 0));
  const ringScale = 1 + clamped * 0.85;
  const ringOpacity = 0.35 + clamped * 0.55;
  const coreScale = 1 + clamped * 0.25;

  return (
    <span className="relative flex h-5 w-5 items-center justify-center shrink-0" aria-hidden="true">
      {/* Live audio-reactive outer pulse halo (GPU scale/opacity only) */}
      <span
        className="absolute inline-flex h-4 w-4 rounded-full bg-[#38bdf8] transition-transform duration-75 ease-out"
        style={{
          transform: `translate3d(0,0,0) scale3d(${ringScale}, ${ringScale}, 1)`,
          opacity: ringOpacity,
        }}
      />
      {/* Secondary ambient ping ring */}
      <span className="animate-ping absolute inline-flex h-3.5 w-3.5 rounded-full bg-[#f472b6]/50" />
      {/* Glowing active core */}
      <span
        className="relative inline-flex rounded-full h-2.5 w-2.5 bg-gradient-to-tr from-[#38bdf8] to-[#f472b6] shadow-[0_0_10px_rgba(56,189,248,0.85)] transition-transform duration-75 ease-out"
        style={{
          transform: `translate3d(0,0,0) scale3d(${coreScale}, ${coreScale}, 1)`,
        }}
      />
    </span>
  );
});
VoiceListeningBeacon.displayName = 'VoiceListeningBeacon';

export const VoiceListeningIndicator: React.FC<VoiceListeningIndicatorProps> = React.memo(({
  label,
  stopLabel,
  audioLevel = 0,
  audioBands = DEFAULT_BANDS,
  compact = false,
  onStop,
}) => {
  const reducedMotion = useAppReducedMotion();
  const clampedLevel = Math.max(0, Math.min(1, Number.isFinite(audioLevel) ? audioLevel : 0));
  const bands = Array.isArray(audioBands) && audioBands.length === 5 ? audioBands : DEFAULT_BANDS;

  return (
    <motion.button
      type="button"
      data-sfx="toggleOff"
      onClick={onStop}
      aria-label={stopLabel}
      title={stopLabel}
      role="status"
      aria-live="polite"
      data-testid="voice-listening-indicator"
      data-audio-level={clampedLevel.toFixed(2)}
      initial={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
      animate={reducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }}
      exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
      transition={{ duration: reducedMotion ? DURATION_REDUCED : DURATION_POPOVER, ease: EASE_ENTER }}
      className={`kuro-press inline-flex items-center gap-1.5 rounded-full border border-[#38bdf8]/65 bg-[#2596be]/20 hover:bg-[#2596be]/30 text-[#38bdf8] shadow-[0_0_10px_rgba(56,189,248,0.28)] transition-colors cursor-pointer shrink-0 select-none ${
        compact ? 'px-2 py-1' : 'px-2.5 py-1'
      }`}
    >
      {/* Dynamic 5-bar audio-reactive equalizer using GPU scaleY (zero layout reflow) */}
      <span className="flex items-center gap-[2px] h-4" aria-hidden="true">
        {bands.map((band, idx) => {
          const safeBand = Math.max(0, Math.min(1, Number.isFinite(band) ? band : 0));
          const scaleY = (4 + safeBand * 12) / 16;
          const isPeak = safeBand > 0.65;
          return (
            <span
              key={idx}
              className={`w-[2.5px] h-4 rounded-full origin-center transition-transform duration-75 ease-out ${
                isPeak
                  ? 'bg-gradient-to-t from-[#38bdf8] via-[#f472b6] to-[#fbcfe8]'
                  : 'bg-gradient-to-t from-[#2596be] to-[#38bdf8]'
              }`}
              style={{
                transform: `translate3d(0,0,0) scaleY(${scaleY.toFixed(3)})`,
              }}
            />
          );
        })}
      </span>

      <span className="text-[11px] font-semibold tracking-wide whitespace-nowrap leading-none">
        {label}
      </span>
    </motion.button>
  );
});
VoiceListeningIndicator.displayName = 'VoiceListeningIndicator';
