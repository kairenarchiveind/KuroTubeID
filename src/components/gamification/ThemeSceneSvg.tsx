import React, { useId } from 'react';
import type { ThemeVisualStyle } from '../../services/shopFramesThemesCatalog';

interface ThemeSceneSvgProps {
  themeVisual: ThemeVisualStyle;
  clipRx?: number;
}

const renderMoodAtmosphere = (
  moodSlug: string,
  isBaseVariant: ThemeVisualStyle['isBaseVariant'],
  a: string,
  s: string,
  ribbonGradId: string
): React.ReactElement => {
  if (isBaseVariant === 'obsidian') {
    return (
      <g>
        <circle cx="164" cy="22" r="11" fill={a} fillOpacity="0.18" stroke={a} strokeWidth="1.4" />
        <circle cx="164" cy="22" r="18" fill="none" stroke={s} strokeWidth="0.9" strokeDasharray="3 4" opacity="0.6" />
        <polygon points="24,0 56,96 42,96 8,0" fill={a} fillOpacity="0.08" />
        <polygon points="72,0 98,96 86,96 58,0" fill={s} fillOpacity="0.07" />
      </g>
    );
  }
  if (isBaseVariant === 'sakura_night') {
    return (
      <g>
        <circle cx="162" cy="26" r="14" fill="#fbcfe8" fillOpacity="0.22" stroke={a} strokeWidth="1.2" />
        {[
          { x: 34, y: 20, r: -18 },
          { x: 68, y: 34, r: 24 },
          { x: 112, y: 18, r: -28 },
          { x: 132, y: 42, r: 16 },
        ].map((p, idx) => (
          <ellipse
            key={idx}
            cx={p.x}
            cy={p.y}
            rx="3.4"
            ry="1.8"
            transform={`rotate(${p.r} ${p.x} ${p.y})`}
            fill={idx % 2 === 0 ? a : s}
            opacity="0.88"
          />
        ))}
      </g>
    );
  }
  if (isBaseVariant === 'abyss_neon') {
    return (
      <g>
        <line x1="0" y1="30" x2="200" y2="30" stroke={a} strokeWidth="0.7" strokeOpacity="0.3" />
        <line x1="0" y1="48" x2="200" y2="48" stroke={s} strokeWidth="0.7" strokeOpacity="0.26" />
        <polygon points="100,10 118,28 100,46 82,28" fill="none" stroke={a} strokeWidth="1.4" opacity="0.72" />
        <circle cx="100" cy="28" r="5.5" fill={s} opacity="0.85" />
      </g>
    );
  }

  switch (moodSlug) {
    case 'dusk':
      return (
        <g>
          <circle cx="144" cy="46" r="20" fill={a} fillOpacity="0.3" />
          <circle cx="144" cy="46" r="13" fill={s} fillOpacity="0.45" />
          <path d="M 14 28 Q 34 22 52 28 Q 64 24 76 29" fill="none" stroke={a} strokeWidth="2.2" strokeLinecap="round" opacity="0.55" />
        </g>
      );
    case 'midnight':
      return (
        <g>
          <path d="M 38 14 A 9 9 0 1 0 46 27 A 7.2 7.2 0 1 1 38 14 Z" fill={a} opacity="0.92" />
          <polyline points="82,22 108,16 132,29 162,19" fill="none" stroke={s} strokeWidth="0.9" strokeOpacity="0.45" strokeDasharray="2 3" />
          {[
            [82, 22],
            [108, 16],
            [132, 29],
            [162, 19],
            [62, 36],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r={idx % 2 === 0 ? 1.8 : 1.3} fill="#ffffff" opacity="0.85" />
          ))}
        </g>
      );
    case 'aurora':
      return (
        <g>
          <path
            d="M 0 36 C 45 12 85 44 135 18 C 165 5 185 20 200 12 L 200 44 C 165 36 125 58 80 42 C 45 30 20 50 0 46 Z"
            fill={`url(#${ribbonGradId})`}
            opacity="0.72"
          />
          <circle cx="28" cy="18" r="1.5" fill="#ffffff" opacity="0.85" />
          <circle cx="176" cy="24" r="1.8" fill={a} opacity="0.9" />
        </g>
      );
    case 'horizon':
      return (
        <g>
          {[32, 60, 88, 118, 148, 174].map((x, idx) => (
            <line
              key={x}
              x1="100"
              y1="66"
              x2={x}
              y2="4"
              stroke={idx % 2 === 0 ? a : s}
              strokeWidth="1.2"
              strokeOpacity="0.28"
            />
          ))}
          <ellipse cx="100" cy="64" rx="48" ry="12" fill={a} fillOpacity="0.22" />
        </g>
      );
    case 'mirage':
      return (
        <g>
          <circle cx="100" cy="34" r="17" fill="none" stroke={a} strokeWidth="1.6" strokeOpacity="0.75" />
          <circle cx="100" cy="34" r="24" fill="none" stroke={s} strokeWidth="1" strokeDasharray="5 3" strokeOpacity="0.55" />
          <line x1="20" y1="30" x2="180" y2="30" stroke={a} strokeWidth="0.9" strokeOpacity="0.35" />
          <line x1="36" y1="40" x2="164" y2="40" stroke={s} strokeWidth="0.9" strokeOpacity="0.35" />
        </g>
      );
    case 'glow':
      return (
        <g>
          <circle cx="32" cy="26" r="11" fill="none" stroke={a} strokeWidth="1.5" opacity="0.65" />
          <circle cx="32" cy="26" r="19" fill="none" stroke={s} strokeWidth="1" opacity="0.38" />
          <path d="M 118 22 H 158 L 168 32 H 188" fill="none" stroke={a} strokeWidth="1.4" opacity="0.7" />
          <circle cx="158" cy="22" r="2" fill={s} />
        </g>
      );
    case 'frost':
      return (
        <g>
          <polygon points="28,12 46,24 28,38 14,24" fill={a} fillOpacity="0.16" stroke={a} strokeWidth="1" strokeOpacity="0.65" />
          <polygon points="154,10 174,20 162,36 144,24" fill={s} fillOpacity="0.14" stroke={s} strokeWidth="1" strokeOpacity="0.6" />
          {[58, 92, 122, 182].map((x, idx) => (
            <circle key={x} cx={x} cy={14 + (idx % 3) * 10} r="1.6" fill="#ffffff" opacity="0.8" />
          ))}
        </g>
      );
    case 'prism':
      return (
        <g>
          <polygon points="36,0 58,0 24,96 2,96" fill={a} fillOpacity="0.16" />
          <polygon points="84,0 112,0 64,96 40,96" fill={s} fillOpacity="0.14" />
          <polygon points="146,0 164,0 124,96 108,96" fill={a} fillOpacity="0.11" />
        </g>
      );
    case 'eclipse':
      return (
        <g>
          <circle cx="100" cy="30" r="18" fill={s} fillOpacity="0.36" />
          <circle cx="100" cy="30" r="14" fill="none" stroke={a} strokeWidth="2.4" />
          <circle cx="100" cy="30" r="11.5" fill="#04060d" />
          <polygon points="74,30 85,28 85,32" fill={s} />
          <polygon points="126,30 115,28 115,32" fill={s} />
        </g>
      );
    case 'sovereign':
    default:
      return (
        <g>
          <circle cx="100" cy="30" r="21" fill="none" stroke={a} strokeWidth="1.2" strokeOpacity="0.6" />
          <circle cx="100" cy="30" r="15" fill="none" stroke={s} strokeWidth="1" strokeDasharray="3 3" strokeOpacity="0.7" />
          <polygon points="90,28 94,20 100,25 106,20 110,28" fill={a} opacity="0.88" />
          <circle cx="52" cy="20" r="1.8" fill={a} />
          <circle cx="148" cy="20" r="1.8" fill={s} />
        </g>
      );
  }
};

const renderBiomeLandmarks = (
  biomeSlug: string,
  a: string,
  s: string
): React.ReactElement => {
  switch (biomeSlug) {
    case 'harbor':
      return (
        <g>
          <polygon points="142,26 196,14 196,42 142,30" fill={a} fillOpacity="0.18" />
          <rect x="134" y="26" width="10" height="44" fill="#081326" stroke={a} strokeWidth="1" strokeOpacity="0.65" />
          <polygon points="132,26 146,26 139,18" fill={s} />
          <circle cx="139" cy="28" r="2.6" fill="#fef08a" />
          <path d="M 0 70 H 112" stroke={a} strokeWidth="1.8" strokeOpacity="0.5" />
          <rect x="18" y="64" width="6" height="28" fill="#060f1f" />
          <rect x="48" y="64" width="6" height="28" fill="#060f1f" />
          <rect x="80" y="64" width="6" height="28" fill="#060f1f" />
          <polygon points="58,64 68,46 72,64" fill={s} fillOpacity="0.7" />
          <path d="M 0 82 Q 45 77 95 82 T 200 82" fill="none" stroke={a} strokeWidth="1.2" strokeOpacity="0.45" />
        </g>
      );

    case 'kagero':
      return (
        <g>
          <polygon points="24,0 64,86 44,86 12,0" fill={a} fillOpacity="0.16" />
          <polygon points="176,0 136,86 156,86 188,0" fill={s} fillOpacity="0.16" />
          <rect x="8" y="24" width="12" height="66" fill="#0b081b" stroke={a} strokeWidth="1" strokeOpacity="0.55" />
          <rect x="180" y="24" width="12" height="66" fill="#0b081b" stroke={s} strokeWidth="1" strokeOpacity="0.55" />
          <rect x="52" y="42" width="96" height="32" rx="4" fill="#080614" stroke={a} strokeWidth="1.2" strokeOpacity="0.7" />
          {[64, 76, 88, 100, 112, 124, 134].map((x, idx) => (
            <rect
              key={x}
              x={x}
              y={66 - ((idx * 7) % 18)}
              width="5"
              height={8 + ((idx * 7) % 18)}
              rx="1.5"
              fill={idx % 2 === 0 ? a : s}
              opacity="0.8"
            />
          ))}
        </g>
      );

    case 'polar':
      return (
        <g>
          <polygon points="6,92 34,36 62,92" fill="#0a2236" stroke={a} strokeWidth="1" strokeOpacity="0.6" />
          <polygon points="34,36 46,66 34,92" fill={s} fillOpacity="0.22" />
          <polygon points="56,92 94,22 132,92" fill="#0c2a42" stroke={s} strokeWidth="1.1" strokeOpacity="0.7" />
          <polygon points="94,22 114,62 94,92" fill={a} fillOpacity="0.2" />
          <polygon points="118,92 156,42 194,92" fill="#091d30" stroke={a} strokeWidth="1" strokeOpacity="0.55" />
          <line x1="0" y1="84" x2="200" y2="84" stroke={s} strokeWidth="1.2" strokeOpacity="0.4" />
        </g>
      );

    case 'courtyard':
      return (
        <g>
          <path d="M 6 24 Q 44 28 76 48" fill="none" stroke="#180a1c" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="28" cy="24" r="8" fill={a} fillOpacity="0.4" />
          <circle cx="48" cy="30" r="7" fill={s} fillOpacity="0.38" />
          <circle cx="64" cy="40" r="6" fill={a} fillOpacity="0.35" />
          <path d="M 108 50 L 148 34 L 188 50 Z" fill="#14091b" stroke={a} strokeWidth="1.2" strokeOpacity="0.7" />
          <rect x="122" y="50" width="52" height="34" fill="#100716" stroke={s} strokeWidth="1" strokeOpacity="0.55" />
          <rect x="142" y="56" width="12" height="16" rx="2" fill={a} fillOpacity="0.4" />
          <path d="M 22 86 Q 60 72 98 86" fill="none" stroke={s} strokeWidth="2.4" strokeOpacity="0.65" />
        </g>
      );

    case 'arcade':
      return (
        <g>
          <rect x="20" y="38" width="32" height="52" rx="3" fill="#0d0920" stroke={a} strokeWidth="1.3" />
          <rect x="25" y="45" width="22" height="15" rx="2" fill={a} fillOpacity="0.35" />
          <rect x="148" y="38" width="32" height="52" rx="3" fill="#0d0920" stroke={s} strokeWidth="1.3" />
          <rect x="153" y="45" width="22" height="15" rx="2" fill={s} fillOpacity="0.35" />
          <rect x="66" y="48" width="68" height="20" rx="4" fill="#120c2b" stroke={a} strokeWidth="1.2" />
          <line x1="74" y1="58" x2="126" y2="58" stroke={s} strokeWidth="2.2" strokeDasharray="6 4" />
          <line x1="0" y1="84" x2="200" y2="84" stroke={a} strokeWidth="1" strokeOpacity="0.45" />
        </g>
      );

    case 'trench':
      return (
        <g>
          <path d="M 18 92 C 18 56 54 44 72 92" fill="none" stroke={a} strokeWidth="6" strokeOpacity="0.5" />
          <path d="M 130 92 C 142 52 178 48 186 92" fill="none" stroke={s} strokeWidth="5.5" strokeOpacity="0.5" />
          <path d="M 94 92 L 94 56 M 94 72 L 82 62 M 94 66 L 106 58" fill="none" stroke={a} strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="48" cy="46" r="3" fill={a} fillOpacity="0.6" />
          <circle cx="110" cy="36" r="2.2" fill={s} fillOpacity="0.65" />
          <circle cx="152" cy="44" r="3.4" fill={a} fillOpacity="0.55" />
        </g>
      );

    case 'loft':
      return (
        <g>
          <rect x="12" y="54" width="18" height="38" fill="#090e20" stroke={a} strokeWidth="0.9" strokeOpacity="0.45" />
          <rect x="36" y="42" width="24" height="50" fill="#0a1126" stroke={s} strokeWidth="0.9" strokeOpacity="0.45" />
          <rect x="148" y="46" width="22" height="46" fill="#0a1126" stroke={a} strokeWidth="0.9" strokeOpacity="0.45" />
          <rect x="174" y="56" width="16" height="36" fill="#090e20" stroke={s} strokeWidth="0.9" strokeOpacity="0.45" />
          <line x1="0" y1="74" x2="200" y2="74" stroke={a} strokeWidth="1.6" strokeOpacity="0.65" />
          <line x1="94" y1="74" x2="100" y2="56" stroke={s} strokeWidth="2" />
          <line x1="106" y1="74" x2="100" y2="56" stroke={s} strokeWidth="2" />
          <line x1="88" y1="60" x2="116" y2="48" stroke={a} strokeWidth="4" strokeLinecap="round" />
        </g>
      );

    case 'bamboo':
      return (
        <g>
          {[22, 42, 152, 174].map((x, idx) => (
            <g key={x}>
              <line x1={x} y1="12" x2={x} y2="92" stroke={idx % 2 === 0 ? a : s} strokeWidth="4" strokeOpacity="0.55" strokeDasharray="16 2" />
              <ellipse cx={x + 8} cy={28 + idx * 6} rx="6" ry="2.2" transform={`rotate(-20 ${x + 8} ${28 + idx * 6})`} fill={a} fillOpacity="0.6" />
            </g>
          ))}
          <path d="M 48 84 Q 100 58 152 84" fill="none" stroke={s} strokeWidth="3" strokeOpacity="0.75" />
          <path d="M 58 86 Q 100 66 142 86" fill="none" stroke={a} strokeWidth="1.6" strokeOpacity="0.5" />
        </g>
      );

    case 'shibuya':
      return (
        <g>
          <rect x="10" y="28" width="32" height="58" fill="#0d0d24" stroke={a} strokeWidth="1.1" />
          <rect x="15" y="34" width="22" height="12" fill={a} fillOpacity="0.35" />
          <rect x="158" y="24" width="32" height="62" fill="#0d0d24" stroke={s} strokeWidth="1.1" />
          <rect x="163" y="32" width="22" height="14" fill={s} fillOpacity="0.35" />
          <line x1="0" y1="64" x2="200" y2="64" stroke={a} strokeWidth="2" strokeOpacity="0.65" />
          {[56, 76, 96, 116, 136].map((x) => (
            <polygon key={x} points={`${x},74 ${x + 12},74 ${x + 6},88 ${x - 6},88`} fill="#ffffff" fillOpacity="0.32" />
          ))}
        </g>
      );

    case 'observatory':
      return (
        <g>
          <path d="M 48 76 A 52 46 0 0 1 152 76 Z" fill="#0b0e26" stroke={a} strokeWidth="1.5" strokeOpacity="0.75" />
          <path d="M 78 76 Q 94 34 114 32 L 118 76 Z" fill={s} fillOpacity="0.16" />
          <line x1="100" y1="48" x2="132" y2="24" stroke={a} strokeWidth="4.5" strokeLinecap="round" />
          <rect x="34" y="74" width="132" height="18" fill="#07091b" stroke={s} strokeWidth="1" strokeOpacity="0.5" />
        </g>
      );

    case 'shrine':
      return (
        <g>
          <path d="M 60 32 Q 100 38 140 32 L 136 39 Q 100 43 64 39 Z" fill={a} />
          <rect x="68" y="45" width="64" height="4.5" fill={s} />
          <rect x="76" y="38" width="7" height="44" fill="#180a10" stroke={a} strokeWidth="1" />
          <rect x="117" y="38" width="7" height="44" fill="#180a10" stroke={a} strokeWidth="1" />
          <rect x="30" y="60" width="9" height="12" rx="1.5" fill={s} fillOpacity="0.75" />
          <rect x="161" y="60" width="9" height="12" rx="1.5" fill={s} fillOpacity="0.75" />
        </g>
      );

    case 'vault':
    default:
      return (
        <g>
          <polygon points="14,92 26,26 42,26 48,92" fill="#0c111e" stroke={a} strokeWidth="1.1" strokeOpacity="0.65" />
          <polygon points="152,92 158,26 174,26 186,92" fill="#0c111e" stroke={s} strokeWidth="1.1" strokeOpacity="0.65" />
          <polygon
            points="100,32 128,48 128,78 100,90 72,78 72,48"
            fill="#070a14"
            stroke={a}
            strokeWidth="1.6"
          />
          <polygon points="100,46 112,56 100,72 88,56" fill={s} fillOpacity="0.42" stroke="#ffffff" strokeWidth="0.7" strokeOpacity="0.6" />
        </g>
      );
  }
};

export const ThemeSceneSvg: React.FC<ThemeSceneSvgProps> = React.memo(({ themeVisual, clipRx }) => {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, '');
  const skyGradId = `kuro_thm_sky_${uid}`;
  const ribbonGradId = `kuro_thm_rib_${uid}`;
  const clipId = clipRx ? `kuro_thm_clip_${uid}` : undefined;

  const { biomeSlug, moodSlug, isBaseVariant, bgDarkHex, bgMidHex, accentHex, secondaryHex } = themeVisual;

  return (
    <svg
      viewBox="0 0 200 96"
      preserveAspectRatio="xMidYMid slice"
      overflow="hidden"
      className="absolute inset-0 w-full h-full pointer-events-none block"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={skyGradId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={bgMidHex || '#0a1830'} />
          <stop offset="58%" stopColor={accentHex} stopOpacity="0.22" />
          <stop offset="100%" stopColor={bgDarkHex || '#040914'} />
        </linearGradient>
        <linearGradient id={ribbonGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={accentHex} stopOpacity="0.58" />
          <stop offset="50%" stopColor={secondaryHex} stopOpacity="0.45" />
          <stop offset="100%" stopColor={accentHex} stopOpacity="0.1" />
        </linearGradient>
        {clipId && clipRx && (
          <clipPath id={clipId}>
            <rect x="0" y="0" width="200" height="96" rx={clipRx} />
          </clipPath>
        )}
      </defs>

      {clipId ? (
        <g clipPath={`url(#${clipId})`}>
          <rect width="200" height="96" fill={`url(#${skyGradId})`} />
          {renderMoodAtmosphere(moodSlug, isBaseVariant, accentHex, secondaryHex, ribbonGradId)}
          {renderBiomeLandmarks(biomeSlug, accentHex, secondaryHex)}
        </g>
      ) : (
        <>
          <rect width="200" height="96" fill={`url(#${skyGradId})`} />
          {renderMoodAtmosphere(moodSlug, isBaseVariant, accentHex, secondaryHex, ribbonGradId)}
          {renderBiomeLandmarks(biomeSlug, accentHex, secondaryHex)}
        </>
      )}
    </svg>
  );
});
ThemeSceneSvg.displayName = 'ThemeSceneSvg';
