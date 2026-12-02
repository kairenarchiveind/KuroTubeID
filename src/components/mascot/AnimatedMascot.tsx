import React from 'react';
import { useAppStore } from '../../store/useAppStore';
import { tx } from '../../i18n';

export type MascotState =
  | 'idle'
  | 'covering_eyes'
  | 'peeking'
  | 'happy'
  | 'sad'
  | 'excited'
  | 'thinking';

interface AnimatedMascotProps {
  state?: MascotState;
  size?: number;
  className?: string;
  onClick?: () => void;
}

export const AnimatedMascot: React.FC<AnimatedMascotProps> = React.memo(({
  state = 'idle',
  size = 120,
  className = '',
  onClick,
}) => {
  const language = useAppStore((s) => s.language);
  const getAnimClass = () => {
    switch (state) {
      case 'excited':
      case 'happy':
        return 'animate-kuro-excited';
      case 'sad':
        return 'animate-kuro-sad';
      default:
        return 'animate-kuro-idle';
    }
  };

  return (
    <div
      onClick={onClick}
      className={`relative inline-flex items-center justify-center select-none ${onClick ? 'cursor-pointer' : ''} ${getAnimClass()} ${className}`}
      style={{ width: size, height: size }}
      aria-label={tx(language, 'Kuro Mascot', 'Maskot Kuro')}
    >
      <svg
        viewBox="0 0 120 120"
        className="w-full h-full overflow-visible drop-shadow-[0_6px_14px_rgba(37,150,190,0.35)]"
      >
        <defs>
          <radialGradient id="kuroHeadGrad" cx="38%" cy="28%" r="68%">
            <stop offset="0%" stopColor="#60d5ff" />
            <stop offset="55%" stopColor="#2596be" />
            <stop offset="100%" stopColor="#0f4c75" />
          </radialGradient>
          <linearGradient id="kuroBandGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="50%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
          <linearGradient id="kuroTextGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#f472b6" />
          </linearGradient>
        </defs>

        {/* Bottom Tentacles */}
        <g>
          <path
            d="M26 78 C14 84, 14 98, 26 98 C34 98, 36 88, 38 82 Z"
            fill="#19769d"
            stroke="#082f49"
            strokeWidth="2.5"
          />
          <path
            d="M42 84 C36 96, 40 107, 50 105 C56 104, 56 93, 55 85 Z"
            fill="#2596be"
            stroke="#082f49"
            strokeWidth="2.5"
          />
          <path
            d="M65 85 C64 93, 64 104, 70 105 C80 107, 84 96, 78 84 Z"
            fill="#2596be"
            stroke="#082f49"
            strokeWidth="2.5"
          />
          <path
            d="M82 82 C84 88, 86 98, 94 98 C106 98, 106 84, 94 78 Z"
            fill="#19769d"
            stroke="#082f49"
            strokeWidth="2.5"
          />
        </g>

        {/* Head Body */}
        <ellipse
          cx="60"
          cy="56"
          rx="38"
          ry="34"
          fill="url(#kuroHeadGrad)"
          stroke="#082f49"
          strokeWidth="3"
        />

        {/* Gloss Highlight */}
        <ellipse
          cx="44"
          cy="34"
          rx="11"
          ry="5.5"
          transform="rotate(-22 44 34)"
          fill="#ffffff"
          opacity="0.35"
        />

        {/* Headband */}
        <path
          d="M23 45 Q60 39 97 45 L97 54 Q60 48 23 54 Z"
          fill="url(#kuroBandGrad)"
          stroke="#020617"
          strokeWidth="2"
        />
        {/* Headband Knot */}
        <path
          d="M97 47 L108 42 L106 50 L110 56 L97 52 Z"
          fill="#1e293b"
          stroke="#020617"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <text
          x="60"
          y="50.5"
          textAnchor="middle"
          fontSize="8.2"
          fontWeight="800"
          fill="url(#kuroTextGrad)"
          letterSpacing="0.3"
        >
          KuroTube
        </text>

        {/* Rosy Cheeks */}
        <ellipse cx="35" cy="69" rx="5.5" ry="3" fill="#f472b6" opacity="0.65" />
        <ellipse cx="85" cy="69" rx="5.5" ry="3" fill="#f472b6" opacity="0.65" />

        {/* Facial Expressions */}
        {state === 'covering_eyes' && (
          <g>
            <ellipse cx="43" cy="63" rx="11" ry="8" fill="#38bdf8" stroke="#082f49" strokeWidth="2.5" />
            <ellipse cx="77" cy="63" rx="11" ry="8" fill="#38bdf8" stroke="#082f49" strokeWidth="2.5" />
            <path d="M55 73 Q60 76 65 73" fill="none" stroke="#082f49" strokeWidth="2.4" strokeLinecap="round" />
          </g>
        )}

        {state === 'peeking' && (
          <g>
            <ellipse cx="43" cy="63" rx="11" ry="8" fill="#38bdf8" stroke="#082f49" strokeWidth="2.5" />
            <circle cx="75" cy="63" r="6.5" fill="#0f172a" />
            <circle cx="73" cy="60.5" r="2.3" fill="#ffffff" />
            <circle cx="77" cy="65.5" r="1.1" fill="#ffffff" />
            <ellipse cx="78" cy="70" rx="10" ry="6" fill="#38bdf8" stroke="#082f49" strokeWidth="2.2" />
            <path d="M55 73 Q60 77 65 73" fill="none" stroke="#082f49" strokeWidth="2.4" strokeLinecap="round" />
          </g>
        )}

        {(state === 'idle' || state === 'thinking') && (
          <g>
            <circle cx="44" cy="63" r="6" fill="#0f172a" />
            <circle cx="42" cy="60.5" r="2.2" fill="#ffffff" />
            <circle cx="45.8" cy="65.2" r="1" fill="#ffffff" />

            <circle cx="76" cy="63" r="6" fill="#0f172a" />
            <circle cx="74" cy="60.5" r="2.2" fill="#ffffff" />
            <circle cx="77.8" cy="65.2" r="1" fill="#ffffff" />

            {state === 'thinking' ? (
              <>
                <path d="M56 74 Q60 72 64 74" fill="none" stroke="#082f49" strokeWidth="2.4" strokeLinecap="round" />
                <circle cx="96" cy="24" r="2.8" fill="#38bdf8" opacity="0.85" />
                <circle cx="104" cy="16" r="4" fill="#38bdf8" opacity="0.9" />
              </>
            ) : (
              <path d="M54 71 Q60 77 66 71 Z" fill="#0f172a" />
            )}
          </g>
        )}

        {state === 'happy' && (
          <g>
            <path d="M38 64 Q44 57 50 64" fill="none" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" />
            <path d="M70 64 Q76 57 82 64" fill="none" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" />
            <path d="M53 70 Q60 79 67 70 Z" fill="#0f172a" />
            <path d="M55.5 73 Q60 78 64.5 73 Z" fill="#f472b6" />
          </g>
        )}

        {state === 'excited' && (
          <g>
            <path
              d="M44 56 L46 61 L51 63 L46 65 L44 70 L42 65 L37 63 L42 61 Z"
              fill="#facc15"
              stroke="#0f172a"
              strokeWidth="1.2"
            />
            <path
              d="M76 56 L78 61 L83 63 L78 65 L76 70 L74 65 L69 63 L74 61 Z"
              fill="#facc15"
              stroke="#0f172a"
              strokeWidth="1.2"
            />
            <path d="M52 70 Q60 80 68 70 Z" fill="#0f172a" />
            <path d="M54.5 73 Q60 79 65.5 73 Z" fill="#fb7185" />
          </g>
        )}

        {state === 'sad' && (
          <g>
            <ellipse cx="44" cy="63" rx="5.5" ry="6" fill="#0f172a" />
            <circle cx="42.5" cy="60.8" r="2" fill="#ffffff" />
            <ellipse cx="76" cy="63" rx="5.5" ry="6" fill="#0f172a" />
            <circle cx="74.5" cy="60.8" r="2" fill="#ffffff" />
            <path d="M39 67 Q37 73 39 76 Q42 76 41 72 Z" fill="#bae6fd" />
            <path d="M81 67 Q83 73 81 76 Q78 76 79 72 Z" fill="#bae6fd" />
            <path d="M54 76 Q60 71 66 76" fill="none" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        )}
      </svg>
    </div>
  );
});

AnimatedMascot.displayName = 'AnimatedMascot';
