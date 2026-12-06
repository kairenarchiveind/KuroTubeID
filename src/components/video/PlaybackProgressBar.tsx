import React from 'react';
import { useSavedPlaybackPosition, formatPlaybackTime } from '../../hooks/usePlaybackPosition';
import { tx } from '../../i18n';
import type { Language } from '../../types';

interface PlaybackProgressBarProps {
  videoId?: string;
  showResumeBadge?: boolean;
  language?: Language;
}

export const PlaybackProgressBar: React.FC<PlaybackProgressBarProps> = React.memo(
  ({ videoId, showResumeBadge = false, language = 'en' }) => {
    const saved = useSavedPlaybackPosition(videoId);

    if (!saved) return null;

    const percent = saved.completed
      ? 100
      : Math.round(Math.min(100, Math.max(2, saved.progress * 100)));

    if (percent <= 0) return null;

    return (
      <>
        {showResumeBadge && !saved.completed && saved.currentTime > 0 && (
          <div className="absolute bottom-2 left-2 bg-black/80 border border-[#38bdf8]/40 text-[#38bdf8] text-[10px] font-bold px-1.5 py-0.5 rounded-[4px] leading-none select-none pointer-events-none">
            {tx(language, "Resume", "Lanjut")} {formatPlaybackTime(saved.currentTime)}
          </div>
        )}
        <div
          className="absolute bottom-0 left-0 right-0 h-1 bg-black/60 pointer-events-none z-10"
          aria-label={`Playback progress ${percent}%`}
        >
          <div
            className="h-full bg-[#38bdf8]"
            style={{ width: `${percent}%` }}
          />
        </div>
      </>
    );
  }
);
