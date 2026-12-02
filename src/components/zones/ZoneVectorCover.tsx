import React, { useState, useEffect, useMemo } from 'react';
import { getZoneById } from '../../data/zones';

interface ZoneVectorCoverProps {
  zoneId: string;
  accentColor?: string;
  alt?: string;
  className?: string;
}

export function getZoneCoverSrc(zoneId?: string): string {
  const zone = getZoneById(zoneId);
  if (zone?.coverImage) return zone.coverImage;
  return './assets/aistudio/Anime_7503acb8.png';
}

/**
 * Renders the 4:3 (640x480) category cover artwork cleanly,
 * with automatic path & WebP fallback for offline Android assets.
 */
export const ZoneVectorCover: React.FC<ZoneVectorCoverProps> = ({
  zoneId,
  alt = '',
  className = '',
}) => {
  const primarySrc = getZoneCoverSrc(zoneId);
  const candidates = useMemo(() => {
    const rootSrc = primarySrc.startsWith('./') ? primarySrc.slice(1) : primarySrc;
    const webpRelative = primarySrc.replace(/\.png$/i, '.webp');
    const webpRoot = rootSrc.replace(/\.png$/i, '.webp');
    return Array.from(new Set([primarySrc, webpRelative, rootSrc, webpRoot]));
  }, [primarySrc]);

  const [candidateIdx, setCandidateIdx] = useState(0);

  useEffect(() => {
    setCandidateIdx(0);
  }, [primarySrc]);

  const activeSrc = candidates[Math.min(candidateIdx, candidates.length - 1)] || primarySrc;

  return (
    <img
      src={activeSrc}
      alt={alt}
      width={640}
      height={480}
      aria-hidden={alt === '' ? true : undefined}
      loading="eager"
      decoding="sync"
      draggable={false}
      onError={() => {
        if (candidateIdx < candidates.length - 1) {
          setCandidateIdx((prev) => prev + 1);
        }
      }}
      className={`w-full h-full object-cover object-center block select-none ${className}`}
      style={{ backgroundColor: '#09101f' }}
    />
  );
};
