import React from 'react';
import { ChapterDoc, CommunitySuggestionDoc } from '../../types';
import { VideoNote } from './playerCapabilities';

interface SeekBarMarkerLayerProps {
  durationSec: number;
  chapters?: ChapterDoc[];
  notes?: VideoNote[];
  skipMarkers?: CommunitySuggestionDoc[];
}

export const SeekBarMarkerLayer: React.FC<SeekBarMarkerLayerProps> = ({
  durationSec,
  chapters = [],
  notes = [],
  skipMarkers = [],
}) => {
  if (!Number.isFinite(durationSec) || durationSec <= 0) return null;

  return (
    <div
      className="absolute inset-0 pointer-events-none"
      aria-hidden="true"
    >
      {/* Approved Skip Intro / Skip Outro Shaded Segments */}
      {skipMarkers
        .filter((s) => s.status === 'approved' && (s.type === 'skip_intro' || s.type === 'skip_outro'))
        .map((m) => {
          const startPct = Math.max(0, Math.min(100, (m.startSec / durationSec) * 100));
          const endSec = Math.max(m.startSec + 1, m.endSec || m.startSec + 10);
          const endPct = Math.max(startPct, Math.min(100, (endSec / durationSec) * 100));
          const widthPct = Math.max(0.8, endPct - startPct);
          return (
            <span
              key={m.id}
              title={m.label}
              style={{ left: `${startPct}%`, width: `${widthPct}%` }}
              className="absolute top-0 bottom-0 bg-emerald-400/75 rounded-sm"
            />
          );
        })}

      {/* Chapter Ticks (Creator + Description + Approved Community) */}
      {chapters.map((ch) => {
        if (ch.startSec <= 0 || ch.startSec >= durationSec) return null;
        const leftPct = Math.min(99, Math.max(1, (ch.startSec / durationSec) * 100));
        return (
          <span
            key={ch.id}
            style={{ left: `${leftPct}%` }}
            className="absolute top-0 bottom-0 w-0.5 bg-white/85"
          />
        );
      })}

      {/* Personal Notes & Colored Bookmarks */}
      {notes.map((n) => {
        const leftPct = Math.min(99, Math.max(1, (n.timeSec / durationSec) * 100));
        const color = n.color || (n.kind === 'bookmark' ? '#38bdf8' : '#a855f7');
        return (
          <span
            key={n.id}
            style={{ left: `calc(${leftPct}% - 3px)`, backgroundColor: color }}
            className="absolute -top-1 w-1.5 h-3 rounded-full border border-black/80 shadow-sm"
          />
        );
      })}
    </div>
  );
};
