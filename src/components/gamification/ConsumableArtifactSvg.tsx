import React, { useId } from 'react';
import type { ConsumableVisualStyle } from '../../services/shopConsumablesCatalog';

interface ConsumableArtifactSvgProps {
  itemVisual: ConsumableVisualStyle;
  wide?: boolean;
  compact?: boolean;
}

const renderFamilyArtifact = (
  familySlug: string,
  tierIdx: number,
  a: string,
  s: string,
  fillGradId: string
): React.ReactElement => {
  const fillScale = 0.25 + (tierIdx / 9) * 0.75;

  switch (familySlug) {
    case 'streak_freeze':
      return (
        <g transform="translate(80, 32)">
          <polygon
            points="0,-20 16,-10 16,10 0,20 -16,10 -16,-10"
            fill={`url(#${fillGradId})`}
            stroke="#e0f2fe"
            strokeWidth="1.6"
          />
          <line x1="-9" y1="0" x2="9" y2="0" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="0" y1="-10" x2="0" y2="10" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="-6" y1="-6" x2="6" y2="6" stroke={s} strokeWidth="1.2" strokeLinecap="round" />
          <line x1="6" y1="-6" x2="-6" y2="6" stroke={s} strokeWidth="1.2" strokeLinecap="round" />
        </g>
      );

    case 'aegis_core':
      return (
        <g transform="translate(80, 32)">
          <path
            d="M 0 -20 L 17 -13 V 2 C 17 12 0 21 0 21 C 0 21 -17 12 -17 2 V -13 Z"
            fill="#07162b"
            stroke={a}
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path
            d="M 0 -13 L 10 -8 V 1 C 10 8 0 14 0 14 C 0 14 -10 8 -10 1 V -8 Z"
            fill={`url(#${fillGradId})`}
            opacity="0.9"
          />
          <circle cx="0" cy="0" r={3 + tierIdx * 0.25} fill="#ffffff" opacity="0.92" />
        </g>
      );

    case 'exp_elixir': {
      const liquidHeight = 8 + Math.round(fillScale * 14);
      return (
        <g transform="translate(80, 33)">
          <rect x="-4" y="-21" width="8" height="4" rx="1.2" fill="#d97706" stroke="#fde68a" strokeWidth="0.9" />
          <path
            d="M -5 -17 H 5 V -10 L 14 7 C 16 12 12 18 0 18 C -12 18 -16 12 -14 7 L -5 -10 Z"
            fill="#071326"
            stroke={a}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <rect
            x="-11"
            y={16 - liquidHeight}
            width="22"
            height={liquidHeight}
            rx="5"
            fill={`url(#${fillGradId})`}
            opacity="0.92"
          />
          <polygon points="1,-8 -4,2 0,2 -2,11 5,-1 1,-1" fill="#ffffff" />
        </g>
      );
    }

    case 'coin_magnet':
      return (
        <g transform="translate(80, 33)">
          <path
            d="M -12 -11 V 3 A 12 12 0 0 0 12 3 V -11"
            fill="none"
            stroke={a}
            strokeWidth="5.4"
            strokeLinecap="butt"
          />
          <rect x="-14.8" y="-15" width="5.6" height="5" fill="#e2e8f0" rx="1" />
          <rect x="9.2" y="-15" width="5.6" height="5" fill="#e2e8f0" rx="1" />
          <circle cx="0" cy="-14" r="5" fill={s} stroke="#fef08a" strokeWidth="1.3" />
          <circle cx="-18" cy="-5" r="3" fill={a} stroke="#ffffff" strokeWidth="0.8" />
          <circle cx="18" cy="-5" r="3" fill={a} stroke="#ffffff" strokeWidth="0.8" />
        </g>
      );

    case 'streak_charm':
      return (
        <g transform="translate(80, 33)">
          <path d="M -3 -20 Q 0 -24 3 -20" fill="none" stroke={s} strokeWidth="1.8" />
          <polygon points="-9,-14 9,-14 13,16 -13,16" fill="#180a12" stroke={a} strokeWidth="1.7" strokeLinejoin="round" />
          <line x1="-11" y1="-7" x2="11" y2="-7" stroke={s} strokeWidth="2.2" />
          <path
            d="M 0 -4 C 6 2 8 9 0 13 C -8 9 -6 2 0 -4 Z"
            fill={`url(#${fillGradId})`}
          />
        </g>
      );

    case 'danmu_boost':
      return (
        <g transform="translate(80, 32)">
          <rect x="-18" y="-11" width="26" height="9" rx="4.5" fill={a} stroke="#ffffff" strokeWidth="1" />
          <rect x="-10" y="2" width="28" height="9" rx="4.5" fill={s} stroke="#ffffff" strokeWidth="1" />
          <line x1="-22" y1="-6.5" x2="-19" y2="-6.5" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
          <line x1="-18" y1="6.5" x2="-12" y2="6.5" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
        </g>
      );

    case 'upload_turbo':
      return (
        <g transform="translate(80, 33) rotate(-18)">
          <path d="M 0 -20 C 8 -10 9 3 6 12 H -6 C -9 3 -8 -10 0 -20 Z" fill={`url(#${fillGradId})`} stroke="#ffffff" strokeWidth="1.3" />
          <polygon points="-6,4 -14,14 -6,12" fill={s} />
          <polygon points="6,4 14,14 6,12" fill={s} />
          <circle cx="0" cy="-4" r="3.2" fill="#061426" stroke="#ffffff" strokeWidth="1.1" />
          <polygon points="-3,13 3,13 0,22" fill="#fde047" />
        </g>
      );

    case 'premiere_pass':
      return (
        <g transform="translate(80, 32) rotate(-8)">
          <path
            d="M -20 -11 H 20 V -4 A 4 4 0 0 0 20 4 V 11 H -20 V 4 A 4 4 0 0 0 -20 -4 Z"
            fill={`url(#${fillGradId})`}
            stroke="#ffffff"
            strokeWidth="1.4"
          />
          <line x1="7" y1="-10" x2="7" y2="10" stroke="#060c18" strokeWidth="1.5" strokeDasharray="2.5 2" />
          <polygon points="-6,-6 -4,-1 1,0 -3,3 -2,8 -6,5 -10,8 -9,3 -13,0 -8,-1" fill="#ffffff" />
        </g>
      );

    case 'live_beacon':
      return (
        <g transform="translate(80, 34)">
          <polygon points="-8,16 0,-6 8,16" fill="none" stroke={a} strokeWidth="2" strokeLinejoin="round" />
          <circle cx="0" cy="-10" r="4" fill={s} stroke="#ffffff" strokeWidth="1.2" />
          <path d="M -10 -16 A 14 14 0 0 0 -10 -4 M 10 -16 A 14 14 0 0 1 10 -4" fill="none" stroke={a} strokeWidth="1.7" strokeLinecap="round" />
          <path d="M -16 -20 A 22 22 0 0 0 -16 0 M 16 -20 A 22 22 0 0 1 16 0" fill="none" stroke={s} strokeWidth="1.4" strokeLinecap="round" opacity="0.75" />
        </g>
      );

    case 'quest_scroll':
      return (
        <g transform="translate(80, 32)">
          <rect x="-13" y="-14" width="26" height="28" rx="2" fill="#182236" stroke={a} strokeWidth="1.5" />
          <rect x="-16" y="-16" width="32" height="4.5" rx="2.2" fill={s} stroke="#070d18" strokeWidth="1" />
          <rect x="-16" y="11.5" width="32" height="4.5" rx="2.2" fill={s} stroke="#070d18" strokeWidth="1" />
          <line x1="-7" y1="-5" x2="7" y2="-5" stroke={a} strokeWidth="1.6" strokeLinecap="round" />
          <line x1="-7" y1="1" x2="5" y2="1" stroke="#cbd5e1" strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="6" cy="6" r="3" fill={a} />
        </g>
      );

    case 'badge_polish':
      return (
        <g transform="translate(80, 32)">
          <polygon points="-7,4 7,4 10,19 0,14 -10,19" fill={s} stroke="#060c18" strokeWidth="1" />
          <circle cx="0" cy="-4" r="12.5" fill={`url(#${fillGradId})`} stroke="#ffffff" strokeWidth="1.5" />
          <polygon points="0,-11 2.4,-6 8,-5.5 3.6,-2 5,3.5 0,0.5 -5,3.5 -3.6,-2 -8,-5.5 -2.4,-6" fill="#ffffff" />
        </g>
      );

    case 'echo_amp':
      return (
        <g transform="translate(80, 32)">
          <rect x="-14" y="-14" width="28" height="28" rx="6" fill="#0d1329" stroke={a} strokeWidth="1.6" />
          <circle cx="0" cy="2" r="8" fill={`url(#${fillGradId})`} stroke="#ffffff" strokeWidth="1.3" />
          <circle cx="0" cy="2" r="3" fill="#070d18" />
          <circle cx="0" cy="-9.5" r="2" fill={s} />
        </g>
      );

    case 'archive_key':
      return (
        <g transform="translate(80, 33) rotate(-32)">
          <circle cx="-10" cy="0" r="8" fill="none" stroke={a} strokeWidth="2.8" />
          <circle cx="-10" cy="0" r="3.2" fill={s} />
          <line x1="-2" y1="0" x2="18" y2="0" stroke={a} strokeWidth="3" strokeLinecap="round" />
          <line x1="11" y1="0" x2="11" y2="6.5" stroke={s} strokeWidth="2.6" strokeLinecap="round" />
          <line x1="16" y1="0" x2="16" y2="5" stroke={a} strokeWidth="2.4" strokeLinecap="round" />
        </g>
      );

    case 'lucky_pearl':
    default:
      return (
        <g transform="translate(80, 34)">
          <path d="M -16 4 C -16 -12 16 -12 16 4 Q 0 12 -16 4 Z" fill="#072226" stroke={a} strokeWidth="1.6" />
          <path d="M -15 6 Q 0 16 15 6 L 11 13 H -11 Z" fill={s} fillOpacity="0.45" stroke={s} strokeWidth="1.3" />
          <circle cx="0" cy="-2" r={6 + (tierIdx >= 7 ? 1.2 : 0)} fill="#f8fafc" stroke={a} strokeWidth="1.4" />
          <circle cx="-2" cy="-4" r="2" fill="#ffffff" />
        </g>
      );
  }
};

const renderTierEvolutionFrame = (
  tierIdx: number,
  a: string,
  s: string
): React.ReactElement => {
  const pips = tierIdx + 1;
  return (
    <g>
      {/* Tier-progressive framing geometry */}
      {tierIdx >= 1 && (
        <circle cx="80" cy="32" r="27" fill="none" stroke={a} strokeWidth="1" strokeOpacity="0.4" />
      )}
      {tierIdx >= 3 && (
        <polygon
          points="80,3 109,32 80,61 51,32"
          fill="none"
          stroke={s}
          strokeWidth="1.2"
          strokeOpacity="0.52"
        />
      )}
      {tierIdx >= 5 && (
        <g opacity="0.72">
          <path d="M 38 14 L 48 32 L 38 50" fill="none" stroke={a} strokeWidth="1.8" strokeLinecap="round" />
          <path d="M 122 14 L 112 32 L 122 50" fill="none" stroke={a} strokeWidth="1.8" strokeLinecap="round" />
        </g>
      )}
      {tierIdx >= 7 && (
        <polygon
          points="80,2 106,17 106,47 80,62 54,47 54,17"
          fill="none"
          stroke={a}
          strokeWidth="1.3"
          strokeDasharray="6 3"
          opacity="0.8"
        />
      )}
      {tierIdx >= 8 && (
        <g opacity="0.88">
          <path d="M 22 22 C 30 14 38 18 42 28" fill="none" stroke={s} strokeWidth="2" strokeLinecap="round" />
          <path d="M 138 22 C 130 14 122 18 118 28" fill="none" stroke={s} strokeWidth="2" strokeLinecap="round" />
        </g>
      )}
      {tierIdx >= 9 && (
        <polygon
          points="70,8 75,2 80,6 85,2 90,8"
          fill={a}
          stroke="#ffffff"
          strokeWidth="0.7"
        />
      )}

      {/* Exact tier count indicator pips along bottom arc & flanks so Tiers I..X are visibly distinct */}
      {Array.from({ length: Math.min(5, Math.ceil(pips / 2)) }).map((_, idx) => {
        const y = 16 + idx * 8;
        const rightActive = pips >= (idx + 1) * 2;
        return (
          <g key={idx}>
            <circle cx="24" cy={y} r="2.1" fill={a} />
            <circle
              cx="136"
              cy={y}
              r={rightActive ? '2.1' : '1.4'}
              fill={rightActive ? s : '#1e293b'}
              stroke={rightActive ? 'none' : s}
              strokeOpacity="0.45"
              strokeWidth="0.8"
            />
          </g>
        );
      })}
    </g>
  );
};

export const ConsumableArtifactSvg: React.FC<ConsumableArtifactSvgProps> = React.memo(({
  itemVisual,
  wide = false,
  compact = false,
}) => {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, '');
  const auraId = `kuro_cons_aura_${uid}`;
  const fillGradId = `kuro_cons_fill_${uid}`;
  const t = itemVisual.tierIndex;

  if (!wide) {
    const boxW = compact ? 48 : 58;
    const boxH = compact ? 44 : 54;
    return (
      <svg
        width={boxW}
        height={boxH}
        viewBox="46 4 68 56"
        preserveAspectRatio="xMidYMid meet"
        overflow="hidden"
        className="w-full h-full pointer-events-none block"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={auraId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={itemVisual.accentColor} stopOpacity="0.42" />
            <stop offset="100%" stopColor={itemVisual.accentColor} stopOpacity="0" />
          </radialGradient>
          <linearGradient id={fillGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={itemVisual.accentColor} />
            <stop offset="100%" stopColor={itemVisual.secondaryColor} />
          </linearGradient>
        </defs>
        <circle cx="80" cy="32" r="26" fill={`url(#${auraId})`} />
        {renderFamilyArtifact(itemVisual.familySlug, t, itemVisual.accentColor, itemVisual.secondaryColor, fillGradId)}
      </svg>
    );
  }

  return (
    <svg
      width="148"
      height="64"
      viewBox="0 0 160 64"
      preserveAspectRatio="xMidYMid meet"
      overflow="hidden"
      className="w-full h-full pointer-events-none block"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={auraId} cx="50%" cy="50%" r="48%">
          <stop offset="0%" stopColor={itemVisual.accentColor} stopOpacity="0.38" />
          <stop offset="68%" stopColor={itemVisual.secondaryColor} stopOpacity="0.1" />
          <stop offset="100%" stopColor={itemVisual.accentColor} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={fillGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={itemVisual.accentColor} />
          <stop offset="100%" stopColor={itemVisual.secondaryColor} />
        </linearGradient>
      </defs>

      <circle cx="80" cy="32" r="34" fill={`url(#${auraId})`} />
      {renderTierEvolutionFrame(t, itemVisual.accentColor, itemVisual.secondaryColor)}
      {renderFamilyArtifact(itemVisual.familySlug, t, itemVisual.accentColor, itemVisual.secondaryColor, fillGradId)}
    </svg>
  );
});
ConsumableArtifactSvg.displayName = 'ConsumableArtifactSvg';
