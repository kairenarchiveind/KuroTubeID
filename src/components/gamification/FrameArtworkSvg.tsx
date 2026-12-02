import React, { useId } from 'react';
import type { FrameVisualStyle } from '../../services/shopFramesThemesCatalog';

interface FrameArtworkSvgProps {
  frameStyle: FrameVisualStyle;
  sizePx?: number;
  hollowCenter?: boolean;
}

const renderCraftGeometry = (
  craft: FrameVisualStyle['craftSlug'],
  a: string,
  s: string,
  t: string,
  ringGradId: string
): React.ReactElement => {
  switch (craft) {
    case 'ocean':
      return (
        <g>
          <circle cx="50" cy="50" r="37" fill="none" stroke={`url(#${ringGradId})`} strokeWidth="4.6" />
          <circle cx="50" cy="50" r="33.5" fill="none" stroke={t} strokeWidth="0.9" strokeOpacity="0.55" />
          <path d="M 10 52 C 7 35 16 20 27 16 C 19 26 17 38 19 52 C 16 44 13 46 10 52 Z" fill={a} />
          <path d="M 90 48 C 93 65 84 80 73 84 C 81 74 83 62 81 48 C 84 56 87 54 90 48 Z" fill={s} />
          <path d="M 38 11 Q 50 5 62 11 Q 50 15 38 11 Z" fill={a} stroke="#ffffff" strokeWidth="0.7" strokeOpacity="0.6" />
          <circle cx="50" cy="87" r="3.4" fill={t} stroke="#06101f" strokeWidth="1" />
          <circle cx="50" cy="87" r="1.4" fill="#ffffff" />
        </g>
      );

    case 'sakura':
      return (
        <g>
          <circle cx="50" cy="50" r="36.5" fill="none" stroke={`url(#${ringGradId})`} strokeWidth="4.2" />
          <path d="M 14 34 Q 18 18 35 13" fill="none" stroke={t} strokeWidth="1.6" strokeLinecap="round" />
          <path d="M 86 66 Q 82 82 65 87" fill="none" stroke={t} strokeWidth="1.6" strokeLinecap="round" />
          {[
            { cx: 22, cy: 22, fill: a, scale: 1 },
            { cx: 78, cy: 78, fill: a, scale: 0.95 },
            { cx: 79, cy: 23, fill: s, scale: 0.72 },
          ].map((b, i) => (
            <g key={i} transform={`translate(${b.cx}, ${b.cy}) scale(${b.scale})`}>
              {[0, 72, 144, 216, 288].map((deg) => (
                <ellipse
                  key={deg}
                  cx="0"
                  cy="-5.2"
                  rx="2.6"
                  ry="4.2"
                  transform={`rotate(${deg})`}
                  fill={b.fill}
                  stroke="#ffffff"
                  strokeWidth="0.5"
                  strokeOpacity="0.6"
                />
              ))}
              <circle cx="0" cy="0" r="2" fill="#fde047" />
            </g>
          ))}
        </g>
      );

    case 'cyber_gold':
      return (
        <g>
          <polygon
            points="50,9 79,21 91,50 79,79 50,91 21,79 9,50 21,21"
            fill="none"
            stroke={`url(#${ringGradId})`}
            strokeWidth="3.6"
            strokeLinejoin="round"
          />
          <circle cx="50" cy="50" r="35" fill="none" stroke={a} strokeWidth="1.5" strokeDasharray="10 4 4 4" />
          <path d="M 34 8 L 50 3 L 66 8 L 62 15 H 38 Z" fill={a} stroke="#070c18" strokeWidth="1.1" />
          <rect x="6" y="45" width="7" height="10" rx="1.5" fill={s} stroke="#070c18" strokeWidth="1" />
          <rect x="87" y="45" width="7" height="10" rx="1.5" fill={s} stroke="#070c18" strokeWidth="1" />
          <polygon points="44,91 56,91 50,97" fill={t} />
        </g>
      );

    case 'aurora':
      return (
        <g>
          <circle cx="50" cy="50" r="36.5" fill="none" stroke={`url(#${ringGradId})`} strokeWidth="4" />
          <path d="M 11 40 C 18 15 50 7 78 19" fill="none" stroke={a} strokeWidth="2.4" strokeLinecap="round" opacity="0.9" />
          <path d="M 89 60 C 82 85 50 93 22 81" fill="none" stroke={t} strokeWidth="2.4" strokeLinecap="round" opacity="0.9" />
          <polygon points="20,20 22,25 27,27 22,29 20,34 18,29 13,27 18,25" fill="#ffffff" />
          <polygon points="80,68 81.8,72 86,73.5 81.8,75 80,79 78.2,75 74,73.5 78.2,72" fill={s} />
        </g>
      );

    case 'crest':
      return (
        <g>
          <circle cx="50" cy="50" r="36" fill="none" stroke={`url(#${ringGradId})`} strokeWidth="4.4" />
          <path d="M 8 44 L 16 32 L 15 50 L 18 66 L 9 54 Z" fill={a} stroke="#060c18" strokeWidth="0.9" />
          <path d="M 92 44 L 84 32 L 85 50 L 82 66 L 91 54 Z" fill={a} stroke="#060c18" strokeWidth="0.9" />
          <polygon points="50,5 58,15 50,20 42,15" fill={s} stroke="#ffffff" strokeWidth="0.7" strokeOpacity="0.6" />
          <path d="M 41 85 L 50 94 L 59 85 L 50 88 Z" fill={t} />
        </g>
      );

    case 'orbit':
      return (
        <g>
          <circle cx="50" cy="50" r="35" fill="none" stroke={`url(#${ringGradId})`} strokeWidth="3.6" />
          <ellipse cx="50" cy="50" rx="44" ry="15" transform="rotate(-26 50 50)" fill="none" stroke={a} strokeWidth="1.7" />
          <ellipse cx="50" cy="50" rx="43" ry="13" transform="rotate(26 50 50)" fill="none" stroke={s} strokeWidth="1.4" strokeDasharray="6 3" />
          <circle cx="15" cy="34" r="4" fill={a} stroke="#060c18" strokeWidth="1.1" />
          <circle cx="85" cy="66" r="3.4" fill={t} stroke="#060c18" strokeWidth="1" />
          <circle cx="77" cy="23" r="2.6" fill="#ffffff" />
        </g>
      );

    case 'prism':
      return (
        <g>
          <polygon
            points="50,11 77,23 89,50 77,77 50,89 23,77 11,50 23,23"
            fill="none"
            stroke={`url(#${ringGradId})`}
            strokeWidth="4.2"
          />
          <polygon points="50,4 54,14 50,18 46,14" fill={a} />
          <polygon points="50,96 54,86 50,82 46,86" fill={s} />
          <polygon points="4,50 14,46 18,50 14,54" fill={t} />
          <polygon points="96,50 86,46 82,50 86,54" fill={t} />
          <polygon points="22,22 27,25 24,29" fill="#ffffff" opacity="0.85" />
          <polygon points="78,78 73,75 76,71" fill="#ffffff" opacity="0.85" />
        </g>
      );

    case 'halo':
      return (
        <g>
          <circle cx="50" cy="50" r="40" fill="none" stroke={a} strokeWidth="1.4" strokeOpacity="0.7" />
          <circle cx="50" cy="50" r="35.5" fill="none" stroke={`url(#${ringGradId})`} strokeWidth="4.2" />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
            <line
              key={deg}
              x1="50"
              y1="8"
              x2="50"
              y2="12.5"
              transform={`rotate(${deg} 50 50)`}
              stroke={deg % 90 === 0 ? s : a}
              strokeWidth={deg % 90 === 0 ? '2.2' : '1.2'}
              strokeLinecap="round"
            />
          ))}
          <ellipse cx="50" cy="9" rx="14" ry="3.2" fill="none" stroke={s} strokeWidth="1.8" />
        </g>
      );

    case 'vortex':
      return (
        <g>
          <circle cx="50" cy="50" r="35.5" fill="none" stroke={`url(#${ringGradId})`} strokeWidth="3.8" />
          {[0, 90, 180, 270].map((deg) => (
            <path
              key={deg}
              d="M 50 11 C 68 11 82 22 86 38 C 77 25 65 18 50 17 Z"
              transform={`rotate(${deg} 50 50)`}
              fill={deg % 180 === 0 ? a : s}
              opacity="0.92"
            />
          ))}
          <circle cx="50" cy="50" r="41" fill="none" stroke={t} strokeWidth="1.2" strokeDasharray="12 8" />
        </g>
      );

    case 'filigree':
      return (
        <g>
          <circle cx="50" cy="50" r="36" fill="none" stroke={`url(#${ringGradId})`} strokeWidth="4" />
          <path d="M 33 14 C 38 7 46 8 50 13 C 54 8 62 7 67 14" fill="none" stroke={a} strokeWidth="2.1" strokeLinecap="round" />
          <path d="M 33 86 C 38 93 46 92 50 87 C 54 92 62 93 67 86" fill="none" stroke={s} strokeWidth="2.1" strokeLinecap="round" />
          <path d="M 14 35 C 7 40 8 47 13 50 C 8 53 7 60 14 65" fill="none" stroke={t} strokeWidth="1.9" strokeLinecap="round" />
          <path d="M 86 35 C 93 40 92 47 87 50 C 92 53 93 60 86 65" fill="none" stroke={t} strokeWidth="1.9" strokeLinecap="round" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <circle
              key={deg}
              cx="50"
              cy="14"
              r="1.7"
              transform={`rotate(${deg} 50 50)`}
              fill="#ffffff"
              opacity="0.88"
            />
          ))}
        </g>
      );

    case 'beacon':
      return (
        <g>
          <circle cx="50" cy="50" r="36" fill="none" stroke={`url(#${ringGradId})`} strokeWidth="4" />
          <polygon points="44,12 56,12 52,5 48,5" fill={a} opacity="0.8" />
          <polygon points="44,88 56,88 52,95 48,95" fill={a} opacity="0.8" />
          <polygon points="12,44 12,56 5,52 5,48" fill={s} opacity="0.8" />
          <polygon points="88,44 88,56 95,52 95,48" fill={s} opacity="0.8" />
          <circle cx="50" cy="50" r="41" fill="none" stroke={t} strokeWidth="1.2" strokeDasharray="3 5" />
        </g>
      );

    case 'lattice':
      return (
        <g>
          <polygon
            points="50,10 78,22 90,50 78,78 50,90 22,78 10,50 22,22"
            fill="none"
            stroke={`url(#${ringGradId})`}
            strokeWidth="3.2"
          />
          <polygon
            points="50,14 75,25 86,50 75,75 50,86 25,75 14,50 25,25"
            fill="none"
            stroke={t}
            strokeWidth="1.2"
            transform="rotate(22.5 50 50)"
          />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <circle
              key={deg}
              cx="50"
              cy="10"
              r="2.2"
              transform={`rotate(${deg} 50 50)`}
              fill={deg % 90 === 0 ? a : s}
              stroke="#060c18"
              strokeWidth="0.7"
            />
          ))}
        </g>
      );

    case 'sigil':
      return (
        <g>
          <circle cx="50" cy="50" r="35" fill="none" stroke={`url(#${ringGradId})`} strokeWidth="4" />
          <circle cx="50" cy="50" r="40.5" fill="none" stroke={a} strokeWidth="1.2" strokeDasharray="4 4" />
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <polygon
              key={deg}
              points="50,6 52.5,11 50,14 47.5,11"
              transform={`rotate(${deg} 50 50)`}
              fill={deg % 120 === 0 ? a : s}
            />
          ))}
          <polygon points="50,83 55,89 50,95 45,89" fill={t} stroke="#ffffff" strokeWidth="0.6" strokeOpacity="0.6" />
        </g>
      );

    case 'crown':
    default:
      return (
        <g>
          <circle cx="50" cy="50" r="35.5" fill="none" stroke={`url(#${ringGradId})`} strokeWidth="4.4" />
          <polygon
            points="31,19 35,7 43,14 50,4 57,14 65,7 69,19"
            fill={a}
            stroke="#060c18"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <circle cx="50" cy="11.5" r="2.2" fill={s} />
          <circle cx="37" cy="13.5" r="1.5" fill={t} />
          <circle cx="63" cy="13.5" r="1.5" fill={t} />
          <path d="M 27 83 Q 50 93 73 83" fill="none" stroke={s} strokeWidth="2.8" strokeLinecap="round" />
          <polygon points="50,86 53.5,91 50,96 46.5,91" fill={a} />
        </g>
      );
  }
};

const renderSeriesEmblemOverlay = (
  seriesSlug: string,
  a: string,
  s: string,
  t: string
): React.ReactElement | null => {
  switch (seriesSlug) {
    case 'arcane':
      return (
        <g>
          <polygon points="21,17 22.8,21 27,22 22.8,23.2 21,27 19.2,23.2 15,22 19.2,21" fill={a} />
          <polygon points="79,73 80.6,76.5 84,77.5 80.6,78.5 79,82 77.4,78.5 74,77.5 77.4,76.5" fill={t} />
        </g>
      );
    case 'solaris':
      return (
        <g>
          <polygon points="15,21 21,16 19,24" fill={a} />
          <polygon points="85,21 79,16 81,24" fill={s} />
          <circle cx="80" cy="80" r="2.6" fill="#fde047" />
        </g>
      );
    case 'glacier':
      return (
        <g stroke={a} strokeWidth="1.4" strokeLinecap="round">
          <line x1="16" y1="74" x2="24" y2="82" />
          <line x1="24" y1="74" x2="16" y2="82" />
          <line x1="20" y1="72.5" x2="20" y2="83.5" />
          <polygon points="81,16 84,21 81,26 78,21" fill="#e0f2fe" stroke="none" />
        </g>
      );
    case 'blossom':
      return (
        <g>
          <circle cx="17" cy="24" r="2.6" fill="#fbcfe8" />
          <circle cx="21" cy="21" r="2.2" fill={s} />
          <circle cx="83" cy="76" r="2.6" fill="#fbcfe8" />
          <circle cx="79" cy="79" r="2.2" fill={a} />
        </g>
      );
    case 'jade':
      return (
        <g>
          <rect x="13" y="70" width="4.5" height="9" rx="2.2" fill={a} stroke="#061f1a" strokeWidth="0.9" />
          <rect x="82.5" y="70" width="4.5" height="9" rx="2.2" fill={t} stroke="#061f1a" strokeWidth="0.9" />
        </g>
      );
    case 'nebula':
      return (
        <g>
          <circle cx="18" cy="20" r="3.4" fill={s} />
          <ellipse cx="18" cy="20" rx="6" ry="2" transform="rotate(-24 18 20)" fill="none" stroke={t} strokeWidth="1.1" />
          <circle cx="83" cy="78" r="2.2" fill={a} />
        </g>
      );
    case 'voltage':
      return (
        <g>
          <polygon points="18,14 14,22 18,22 15,29 22,20 18,20" fill="#bef264" />
          <polygon points="83,70 79,78 83,78 80,85 87,76 83,76" fill={s} />
        </g>
      );
    case 'crimson':
      return (
        <g>
          <path d="M 15 26 Q 11 16 18 11 Q 18 19 21 24 Z" fill={a} />
          <path d="M 85 26 Q 89 16 82 11 Q 82 19 79 24 Z" fill={a} />
        </g>
      );
    case 'coral':
      return (
        <g>
          <path d="M 13 80 Q 19 72 25 80 Z" fill={a} />
          <circle cx="81" cy="21" r="3.2" fill="#fff1f2" stroke={t} strokeWidth="1.2" />
        </g>
      );
    case 'prism':
      return (
        <g>
          <polygon points="15,20 21,15 21,25" fill="#38bdf8" />
          <polygon points="85,20 79,15 79,25" fill="#f472b6" />
          <polygon points="50,94 46,88 54,88" fill="#fde047" />
        </g>
      );
    case 'midnight':
      return (
        <g>
          <path d="M 21 15 A 5.5 5.5 0 1 0 24 23 A 4.2 4.2 0 1 1 21 15 Z" fill={a} />
          <circle cx="81" cy="20" r="1.5" fill="#ffffff" />
          <circle cx="84" cy="78" r="1.8" fill={s} />
        </g>
      );
    default:
      return null;
  }
};

export const FrameArtworkSvg: React.FC<FrameArtworkSvgProps> = React.memo(({
  frameStyle,
  sizePx = 70,
  hollowCenter = false,
}) => {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, '');
  const ringGradId = `kuro_frm_ring_${uid}`;
  const auraGradId = `kuro_frm_aura_${uid}`;
  const { seriesSlug, craftSlug, accentHex, secondaryHex, tertiaryHex } = frameStyle;

  return (
    <svg
      viewBox="0 0 100 100"
      width={sizePx}
      height={sizePx}
      overflow="hidden"
      className="w-full h-full pointer-events-none block"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={ringGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={accentHex} />
          <stop offset="50%" stopColor={secondaryHex} />
          <stop offset="100%" stopColor={tertiaryHex} />
        </linearGradient>
        <radialGradient id={auraGradId} cx="50%" cy="50%" r="50%">
          <stop offset="56%" stopColor={accentHex} stopOpacity="0.34" />
          <stop offset="85%" stopColor={secondaryHex} stopOpacity="0.1" />
          <stop offset="100%" stopColor={accentHex} stopOpacity="0" />
        </radialGradient>
      </defs>

      {!hollowCenter && <circle cx="50" cy="50" r="46" fill={`url(#${auraGradId})`} />}
      {!hollowCenter && (
        <circle
          cx="50"
          cy="50"
          r="33"
          fill="#060c18"
          stroke={secondaryHex}
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
      )}

      {renderCraftGeometry(craftSlug, accentHex, secondaryHex, tertiaryHex, ringGradId)}
      {renderSeriesEmblemOverlay(seriesSlug, accentHex, secondaryHex, tertiaryHex)}
    </svg>
  );
});
FrameArtworkSvg.displayName = 'FrameArtworkSvg';
