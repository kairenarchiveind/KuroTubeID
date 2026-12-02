import React, { useId } from 'react';
import type { DanmakuVisualStyle } from '../../services/shopDanmakuStickersCatalog';

interface DanmakuArtworkSvgProps {
  preset: DanmakuVisualStyle;
  opacity?: number;
  clipRx?: number;
}

const renderFamilyPattern = (
  familySlug: string,
  a: string,
  s: string
): React.ReactElement => {
  switch (familySlug) {
    case 'base_neon_glow':
      return (
        <g opacity="0.55">
          <rect x="8" y="14" width="184" height="84" rx="10" fill="none" stroke={a} strokeWidth="1" strokeDasharray="10 6" />
          <polygon points="18,90 48,14 58,14 28,90" fill={a} fillOpacity="0.14" />
          <polygon points="154,90 176,14 184,14 162,90" fill={s} fillOpacity="0.14" />
        </g>
      );
    case 'base_pixel_retro':
      return (
        <g opacity="0.55">
          {[14, 30, 46, 146, 162, 178].map((x, idx) => (
            <rect key={x} x={x} y={idx % 2 === 0 ? 16 : 86} width="8" height="8" fill={idx % 2 === 0 ? a : s} fillOpacity="0.4" />
          ))}
          <line x1="12" y1="56" x2="188" y2="56" stroke={a} strokeWidth="1.2" strokeDasharray="4 4" />
        </g>
      );
    case 'base_sakura_gradient':
      return (
        <g opacity="0.62">
          <path d="M 0 84 Q 52 54 108 78 T 200 66" fill="none" stroke={a} strokeWidth="2" />
          {[28, 72, 148, 176].map((x, idx) => (
            <ellipse
              key={x}
              cx={x}
              cy={idx % 2 === 0 ? 22 : 84}
              rx="4.2"
              ry="2.1"
              transform={`rotate(${idx * 35} ${x} ${idx % 2 === 0 ? 22 : 84})`}
              fill={idx % 2 === 0 ? a : s}
            />
          ))}
        </g>
      );
    case 'base_gold_aurora':
      return (
        <g opacity="0.62">
          <path d="M 0 24 C 55 8 135 38 200 16" fill="none" stroke={a} strokeWidth="2.4" />
          <path d="M 0 88 C 70 72 130 96 200 74" fill="none" stroke={s} strokeWidth="2" />
          <polygon points="100,10 103,16 109,17 104,21 106,27 100,24 94,27 96,21 91,17 97,16" fill={a} />
        </g>
      );
    case 'laser':
      return (
        <g opacity="0.58">
          <line x1="0" y1="22" x2="200" y2="38" stroke={a} strokeWidth="1.6" />
          <line x1="0" y1="88" x2="200" y2="66" stroke={s} strokeWidth="1.6" />
          <line x1="20" y1="0" x2="86" y2="112" stroke={a} strokeWidth="1" strokeOpacity="0.45" />
          <line x1="176" y1="0" x2="124" y2="112" stroke={s} strokeWidth="1" strokeOpacity="0.45" />
        </g>
      );
    case 'hologram':
      return (
        <g opacity="0.52">
          {[36, 100, 164].map((x, idx) => (
            <polygon
              key={x}
              points={`${x},16 ${x + 18},56 ${x},96 ${x - 18},56`}
              fill="none"
              stroke={idx % 2 === 0 ? a : s}
              strokeWidth="1.2"
            />
          ))}
        </g>
      );
    case 'koi':
      return (
        <g opacity="0.55">
          {[28, 76, 124, 172].map((x) => (
            <g key={x}>
              <path d={`M ${x - 22} 96 A 22 22 0 0 1 ${x + 22} 96`} fill="none" stroke={a} strokeWidth="1.4" />
              <path d={`M ${x - 14} 96 A 14 14 0 0 1 ${x + 14} 96`} fill="none" stroke={s} strokeWidth="1.2" />
            </g>
          ))}
        </g>
      );
    case 'starburst':
      return (
        <g opacity="0.56">
          {[15, 45, 75, 105, 135, 165].map((deg) => (
            <line
              key={deg}
              x1="100"
              y1="56"
              x2={100 + Math.cos((deg * Math.PI) / 180) * 95}
              y2={56 + Math.sin((deg * Math.PI) / 180) * 60}
              stroke={deg % 30 === 0 ? a : s}
              strokeWidth="1"
              strokeOpacity="0.4"
            />
          ))}
        </g>
      );
    case 'mech':
      return (
        <g opacity="0.6">
          <path d="M 10 26 V 12 H 26 M 190 26 V 12 H 174 M 10 86 V 100 H 26 M 190 86 V 100 H 174" fill="none" stroke={a} strokeWidth="1.6" />
          <polygon points="100,20 120,32 120,80 100,92 80,80 80,32" fill="none" stroke={s} strokeWidth="1.1" strokeDasharray="4 3" />
        </g>
      );
    case 'frost':
      return (
        <g opacity="0.58">
          {[26, 174].map((cx, i) => (
            <g key={cx} stroke={i === 0 ? a : s} strokeWidth="1.3">
              <line x1={cx - 10} y1="56" x2={cx + 10} y2="56" />
              <line x1={cx} y1="46" x2={cx} y2="66" />
              <line x1={cx - 7} y1="49" x2={cx + 7} y2="63" />
              <line x1={cx + 7} y1="49" x2={cx - 7} y2="63" />
            </g>
          ))}
        </g>
      );
    case 'tempest':
      return (
        <g opacity="0.6">
          <polyline points="10,20 34,34 24,52 54,68" fill="none" stroke={a} strokeWidth="1.8" strokeLinejoin="round" />
          <polyline points="190,20 162,36 174,54 146,72" fill="none" stroke={s} strokeWidth="1.8" strokeLinejoin="round" />
        </g>
      );
    case 'ember':
      return (
        <g opacity="0.64">
          {[18, 44, 74, 128, 158, 182].map((x, idx) => (
            <circle key={x} cx={x} cy={22 + ((idx * 19) % 66)} r={1.8 + (idx % 2)} fill={idx % 2 === 0 ? a : s} />
          ))}
          <path d="M 8 92 Q 50 74 96 90 T 192 82" fill="none" stroke={a} strokeWidth="1.5" />
        </g>
      );
    case 'lofi':
      return (
        <g opacity="0.58">
          <circle cx="24" cy="24" r="9" fill="none" stroke={a} strokeWidth="1.4" />
          <circle cx="24" cy="24" r="3" fill={s} />
          <circle cx="176" cy="24" r="9" fill="none" stroke={a} strokeWidth="1.4" />
          <circle cx="176" cy="24" r="3" fill={s} />
          {[72, 82, 92, 102, 112, 122].map((x, idx) => (
            <rect key={x} x={x} y={84 - ((idx % 3) + 1) * 5} width="4" height={((idx % 3) + 1) * 5} rx="1.5" fill={idx % 2 === 0 ? a : s} />
          ))}
        </g>
      );
    case 'prism':
      return (
        <g opacity="0.54">
          <polygon points="12,98 44,18 76,98" fill={a} fillOpacity="0.14" stroke={a} strokeWidth="1" />
          <polygon points="124,98 156,18 188,98" fill={s} fillOpacity="0.14" stroke={s} strokeWidth="1" />
        </g>
      );
    case 'celestial':
    default:
      return (
        <g opacity="0.62">
          <ellipse cx="100" cy="56" rx="84" ry="34" fill="none" stroke={a} strokeWidth="1.1" strokeDasharray="6 4" />
          <path d="M 18 18 A 6 6 0 1 0 24 26 A 4.8 4.8 0 1 1 18 18 Z" fill={s} />
          <circle cx="178" cy="24" r="2" fill="#ffffff" />
          <circle cx="164" cy="84" r="1.8" fill={a} />
        </g>
      );
  }
};

const renderTreatmentMotif = (
  tr: string,
  a: string,
  s: string
): React.ReactElement => {
  switch (tr) {
    case 'stream':
      return (
        <g opacity="0.72">
          <line x1="6" y1="50" x2="36" y2="50" stroke={a} strokeWidth="2.2" strokeLinecap="round" />
          <line x1="12" y1="60" x2="44" y2="60" stroke={s} strokeWidth="1.6" strokeLinecap="round" />
        </g>
      );
    case 'surge':
      return (
        <g opacity="0.82">
          <polyline points="8,44 18,56 8,68" fill="none" stroke={a} strokeWidth="2.2" strokeLinecap="round" />
          <polyline points="192,44 182,56 192,68" fill="none" stroke={s} strokeWidth="2.2" strokeLinecap="round" />
        </g>
      );
    case 'wave':
      return (
        <g opacity="0.75">
          <path d="M 4 36 Q 28 28 52 36 T 100 36 T 148 36 T 196 36" fill="none" stroke={a} strokeWidth="1.4" />
          <path d="M 4 76 Q 28 84 52 76 T 100 76 T 148 76 T 196 76" fill="none" stroke={s} strokeWidth="1.4" />
        </g>
      );
    case 'dash':
      return (
        <g opacity="0.8">
          <polygon points="6,46 30,46 22,52 6,52" fill={a} />
          <polygon points="170,60 194,60 186,66 170,66" fill={s} />
        </g>
      );
    case 'burst':
      return (
        <g opacity="0.72">
          <polygon points="100,26 112,42 132,38 118,56 132,74 112,70 100,86 88,70 68,74 82,56 68,38 88,42" fill="none" stroke={a} strokeWidth="1.3" />
        </g>
      );
    case 'spark':
      return (
        <g opacity="0.86">
          <polygon points="16,44 18,49 23,51 18,53 16,58 14,53 9,51 14,49" fill={a} />
          <polygon points="184,48 186,53 191,55 186,57 184,62 182,57 177,55 182,53" fill={s} />
        </g>
      );
    case 'ribbon':
      return (
        <g opacity="0.76">
          <polygon points="2,42 20,42 14,56 20,70 2,70 8,56" fill={a} fillOpacity="0.45" />
          <polygon points="198,42 180,42 186,56 180,70 198,70 192,56" fill={s} fillOpacity="0.45" />
        </g>
      );
    case 'flash':
      return (
        <g opacity="0.82">
          <rect x="6" y="36" width="188" height="40" fill="none" stroke={a} strokeWidth="1.2" strokeDasharray="16 8 4 8" />
        </g>
      );
    case 'drift':
      return (
        <g opacity="0.78">
          <line x1="12" y1="33" x2="188" y2="33" stroke={a} strokeWidth="2" />
          <line x1="12" y1="79" x2="188" y2="79" stroke={s} strokeWidth="2" />
        </g>
      );
    case 'echo':
      return (
        <g opacity="0.8">
          <rect x="8" y="34" width="184" height="44" rx="22" fill="none" stroke={a} strokeWidth="1.2" strokeOpacity="0.55" />
          <rect x="3" y="30" width="194" height="52" rx="26" fill="none" stroke={s} strokeWidth="0.9" strokeOpacity="0.4" />
        </g>
      );
    default:
      return <g />;
  }
};

export const DanmakuArtworkSvg: React.FC<DanmakuArtworkSvgProps> = React.memo(({
  preset,
  opacity = 1,
  clipRx,
}) => {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, '');
  const bgGradId = `kuro_dnm_bg_${uid}`;
  const clipId = clipRx ? `kuro_dnm_clip_${uid}` : undefined;

  return (
    <svg
      viewBox="0 0 200 112"
      preserveAspectRatio="none"
      overflow="hidden"
      style={{ opacity }}
      className="absolute inset-0 w-full h-full pointer-events-none block"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={bgGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={preset.bgFromHex || '#071b33'} />
          <stop offset="58%" stopColor={preset.bgToHex || '#092745'} />
          <stop offset="100%" stopColor="#050b16" />
        </linearGradient>
        {clipId && clipRx && (
          <clipPath id={clipId}>
            <rect x="0" y="0" width="200" height="112" rx={clipRx} />
          </clipPath>
        )}
      </defs>
      {clipId ? (
        <g clipPath={`url(#${clipId})`}>
          <rect width="200" height="112" fill={`url(#${bgGradId})`} />
          {renderFamilyPattern(preset.familySlug, preset.accentColor, preset.secondaryColor)}
          {renderTreatmentMotif(preset.treatmentSlug, preset.accentColor, preset.secondaryColor)}
        </g>
      ) : (
        <>
          <rect width="200" height="112" fill={`url(#${bgGradId})`} />
          {renderFamilyPattern(preset.familySlug, preset.accentColor, preset.secondaryColor)}
          {renderTreatmentMotif(preset.treatmentSlug, preset.accentColor, preset.secondaryColor)}
        </>
      )}
    </svg>
  );
});
DanmakuArtworkSvg.displayName = 'DanmakuArtworkSvg';
