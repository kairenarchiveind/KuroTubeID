import React, { useId } from 'react';
import type { StickerFrameShape } from '../../services/shopDanmakuStickersCatalog';

interface SingleStickerSvgProps {
  universeSlug: string;
  slot: 0 | 1 | 2;
  editionIndex: number;
  frameShape: StickerFrameShape;
  accentColor: string;
  secondaryColor: string;
  size?: number;
  className?: string;
}

const renderStickerFrameContour = (
  shape: StickerFrameShape,
  a: string,
  s: string
): React.ReactElement => {
  switch (shape) {
    case 'circle':
      return (
        <g>
          <circle cx="32" cy="32" r="26.5" fill="#091326" stroke="#f8fafc" strokeWidth="2.4" />
          <circle cx="32" cy="32" r="23" fill="none" stroke={a} strokeWidth="1.4" strokeDasharray="4 2.5" />
        </g>
      );
    case 'scallop':
      return (
        <g>
          <path
            d="M 32 5 Q 40 3 44 10 Q 52 9 53 18 Q 61 21 58 29 Q 63 36 56 42 Q 58 51 49 53 Q 46 61 38 58 Q 32 63 26 58 Q 18 61 15 53 Q 6 51 8 42 Q 1 36 6 29 Q 3 21 11 18 Q 12 9 20 10 Q 24 3 32 5 Z"
            fill="#0b1124"
            stroke="#f8fafc"
            strokeWidth="2.1"
          />
          <circle cx="32" cy="32" r="21.5" fill="none" stroke={a} strokeWidth="1.2" />
        </g>
      );
    case 'ticket':
      return (
        <g>
          <path
            d="M 8 12 H 56 V 26 A 5 5 0 0 0 56 38 V 52 H 8 V 38 A 5 5 0 0 0 8 26 Z"
            fill="#0b1426"
            stroke="#f8fafc"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <rect x="12" y="16" width="40" height="32" rx="2" fill="none" stroke={a} strokeWidth="1.2" strokeDasharray="3 2" />
        </g>
      );
    case 'hex':
      return (
        <g>
          <polygon
            points="32,5 56,18 56,46 32,59 8,46 8,18"
            fill="#081224"
            stroke="#f8fafc"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <polygon points="32,9.5 52,20.5 52,43.5 32,54.5 12,43.5 12,20.5" fill="none" stroke={a} strokeWidth="1.3" />
        </g>
      );
    case 'shield':
      return (
        <g>
          <path
            d="M 32 6 L 54 14 V 33 C 54 46 32 58 32 58 C 32 58 10 46 10 33 V 14 Z"
            fill="#091326"
            stroke="#f8fafc"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M 32 10 L 50 17 V 32 C 50 43 32 53 32 53 C 32 53 14 43 14 32 V 17 Z"
            fill="none"
            stroke={a}
            strokeWidth="1.3"
          />
        </g>
      );
    case 'cloud':
      return (
        <g>
          <path
            d="M 18 51 C 9 51 5 43 9 36 C 5 28 11 19 20 19 C 24 10 39 10 43 19 C 52 18 59 27 55 36 C 59 44 53 51 44 51 Z"
            fill="#0a152b"
            stroke="#f8fafc"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M 20 47 C 13 47 10 41 13 36 C 11 30 15 23 22 23 C 25 16 38 16 41 23 C 48 23 53 29 50 36 C 53 42 49 47 42 47 Z"
            fill="none"
            stroke={s}
            strokeWidth="1.1"
          />
        </g>
      );
    case 'diamond':
      return (
        <g>
          <polygon
            points="32,4 60,32 32,60 4,32"
            fill="#0a1126"
            stroke="#f8fafc"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <polygon points="32,9.5 54.5,32 32,54.5 9.5,32" fill="none" stroke={a} strokeWidth="1.3" />
        </g>
      );
    case 'starburst':
      return (
        <g>
          <polygon
            points="32,3 39,13 51,9 51,21 61,27 54,37 59,48 47,51 42,61 32,55 22,61 17,51 5,48 10,37 3,27 13,21 13,9 25,13"
            fill="#0b1126"
            stroke="#f8fafc"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="32" cy="32" r="20" fill="none" stroke={s} strokeWidth="1.3" />
        </g>
      );
    case 'rounded':
    default:
      return (
        <g>
          <rect x="7" y="7" width="50" height="50" rx="13" fill="#091326" stroke="#f8fafc" strokeWidth="2.3" />
          <rect x="11" y="11" width="42" height="42" rx="10" fill="none" stroke={a} strokeWidth="1.3" />
        </g>
      );
  }
};

const renderChibiTakoHead = (
  a: string,
  s: string,
  eyeMode: 'happy' | 'wink' | 'star' | 'chill' | 'fierce'
): React.ReactElement => (
  <g>
    <ellipse cx="32" cy="36" rx="13" ry="10.5" fill={a} stroke="#070d18" strokeWidth="1.3" />
    <circle cx="23" cy="46" r="3" fill={a} />
    <circle cx="32" cy="47.5" r="3" fill={s} />
    <circle cx="41" cy="46" r="3" fill={a} />
    {eyeMode === 'happy' && (
      <g fill="none" stroke="#070d18" strokeWidth="1.8" strokeLinecap="round">
        <path d="M 24.5 36 Q 27 33 29.5 36" />
        <path d="M 34.5 36 Q 37 33 39.5 36" />
      </g>
    )}
    {eyeMode === 'wink' && (
      <g>
        <circle cx="27" cy="35.5" r="2" fill="#070d18" />
        <circle cx="27.5" cy="34.8" r="0.7" fill="#ffffff" />
        <path d="M 34.5 36 Q 37 33 39.5 36" fill="none" stroke="#070d18" strokeWidth="1.8" strokeLinecap="round" />
      </g>
    )}
    {eyeMode === 'star' && (
      <g>
        <polygon points="27,32 28,34.5 30.5,35 28.5,36.5 29,39 27,37.5 25,39 25.5,36.5 23.5,35 26,34.5" fill="#fef08a" />
        <polygon points="37,32 38,34.5 40.5,35 38.5,36.5 39,39 37,37.5 35,39 35.5,36.5 33.5,35 36,34.5" fill="#fef08a" />
      </g>
    )}
    {eyeMode === 'chill' && (
      <g stroke="#070d18" strokeWidth="1.7" strokeLinecap="round">
        <line x1="24.5" y1="35.5" x2="29.5" y2="35.5" />
        <line x1="34.5" y1="35.5" x2="39.5" y2="35.5" />
      </g>
    )}
    {eyeMode === 'fierce' && (
      <g>
        <line x1="24" y1="32.5" x2="30" y2="35" stroke="#070d18" strokeWidth="1.7" strokeLinecap="round" />
        <line x1="40" y1="32.5" x2="34" y2="35" stroke="#070d18" strokeWidth="1.7" strokeLinecap="round" />
        <circle cx="27" cy="36.5" r="1.7" fill="#070d18" />
        <circle cx="37" cy="36.5" r="1.7" fill="#070d18" />
      </g>
    )}
    <circle cx="23" cy="39" r="1.8" fill="#fb7185" opacity="0.7" />
    <circle cx="41" cy="39" r="1.8" fill="#fb7185" opacity="0.7" />
    <path d="M 29.5 40 Q 32 42.5 34.5 40" fill="none" stroke="#070d18" strokeWidth="1.4" strokeLinecap="round" />
  </g>
);

const renderUniverseSubject = (
  universeSlug: string,
  slot: 0 | 1 | 2,
  a: string,
  s: string
): React.ReactElement => {
  switch (universeSlug) {
    case 'kuro_party':
      if (slot === 0) {
        return (
          <g>
            {renderChibiTakoHead(a, s, 'happy')}
            <polygon points="26,26 32,14 38,26" fill={s} stroke="#070d18" strokeWidth="1.1" />
            <circle cx="32" cy="13.5" r="2.2" fill="#ffffff" />
          </g>
        );
      }
      if (slot === 1) {
        return (
          <g>
            <circle cx="32" cy="32" r="13" fill="#fbbf24" stroke="#92400e" strokeWidth="1.5" />
            <circle cx="32" cy="32" r="9.5" fill="none" stroke="#fef08a" strokeWidth="1.2" />
            <polygon points="32,24 34.5,29.5 40,30 36,34 37,39.5 32,36.5 27,39.5 28,34 24,30 29.5,29.5" fill="#fef08a" />
          </g>
        );
      }
      return (
        <g>
          <polygon points="19,44 27,24 41,38" fill={s} stroke="#ffffff" strokeWidth="1.1" />
          <circle cx="39" cy="20" r="2.6" fill={a} />
          <circle cx="45" cy="26" r="2.2" fill="#fde047" />
          <circle cx="33" cy="18" r="1.8" fill="#f472b6" />
        </g>
      );

    case 'sakura_chibi':
      if (slot === 0) {
        return (
          <g>
            {renderChibiTakoHead(a, s, 'wink')}
            <circle cx="41" cy="26" r="3.6" fill="#fbcfe8" stroke={a} strokeWidth="1" />
            <circle cx="41" cy="26" r="1.4" fill="#fde047" />
          </g>
        );
      }
      if (slot === 1) {
        return (
          <g transform="translate(32, 32)">
            {[0, 72, 144, 216, 288].map((deg) => (
              <ellipse
                key={deg}
                cx="0"
                cy="-9"
                rx="4.5"
                ry="7"
                transform={`rotate(${deg})`}
                fill={a}
                stroke="#fdf2f8"
                strokeWidth="0.9"
              />
            ))}
            <circle cx="0" cy="0" r="3.5" fill="#fde047" />
          </g>
        );
      }
      return (
        <g>
          <line x1="22" y1="46" x2="42" y2="18" stroke="#d97706" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="38" cy="23" r="4.6" fill="#f472b6" stroke="#ffffff" strokeWidth="0.9" />
          <circle cx="32" cy="31" r="4.6" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="0.9" />
          <circle cx="26" cy="39" r="4.6" fill="#4ade80" stroke="#ffffff" strokeWidth="0.9" />
        </g>
      );

    case 'harbor':
      if (slot === 0) {
        return (
          <g>
            {renderChibiTakoHead(a, s, 'happy')}
            <rect x="23" y="21" width="18" height="6" rx="2" fill="#f8fafc" stroke="#0f172a" strokeWidth="1.1" />
            <rect x="21" y="26" width="22" height="2.6" rx="1.2" fill="#0ea5e9" />
          </g>
        );
      }
      if (slot === 1) {
        return (
          <g stroke={a} strokeWidth="2.2" fill="none" strokeLinecap="round">
            <circle cx="32" cy="21" r="3.2" />
            <line x1="32" y1="24.5" x2="32" y2="43" />
            <line x1="25" y1="29" x2="39" y2="29" />
            <path d="M 21 37 Q 32 48 43 37" stroke={s} strokeWidth="2.5" />
          </g>
        );
      }
      return (
        <g>
          <polygon points="27,46 30,22 34,22 37,46" fill="#f8fafc" stroke="#0f172a" strokeWidth="1" />
          <rect x="29" y="30" width="6" height="4" fill={a} />
          <circle cx="32" cy="20" r="3" fill="#fde047" />
        </g>
      );

    case 'boba':
      if (slot === 0) {
        return (
          <g>
            <polygon points="24,25 40,25 37.5,46 26.5,46" fill="#d9f99d" stroke="#14532d" strokeWidth="1.3" />
            <rect x="22.5" y="22.5" width="19" height="3.2" rx="1.5" fill={a} />
            <line x1="35" y1="15" x2="33" y2="23" stroke="#0f172a" strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="29.5" cy="42" r="1.8" fill="#1e293b" />
            <circle cx="34.5" cy="42" r="1.8" fill="#1e293b" />
            <circle cx="32" cy="39" r="1.8" fill="#1e293b" />
          </g>
        );
      }
      if (slot === 1) return renderChibiTakoHead(a, s, 'happy');
      return (
        <g>
          <ellipse cx="30" cy="32" rx="9" ry="6.5" fill="#f59e0b" stroke="#78350f" strokeWidth="1.2" />
          <polygon points="38,32 45,26 45,38" fill="#f59e0b" stroke="#78350f" strokeWidth="1.1" />
          <circle cx="25" cy="31" r="1.3" fill="#78350f" />
        </g>
      );

    case 'console':
      if (slot === 0) {
        return (
          <g>
            <rect x="17" y="24" width="30" height="17" rx="6" fill="#1e293b" stroke={a} strokeWidth="1.6" />
            <line x1="23" y1="32.5" x2="29" y2="32.5" stroke={s} strokeWidth="2.2" />
            <line x1="26" y1="29.5" x2="26" y2="35.5" stroke={s} strokeWidth="2.2" />
            <circle cx="39" cy="30.5" r="2" fill="#ef4444" />
            <circle cx="42.5" cy="34.5" r="2" fill={a} />
          </g>
        );
      }
      if (slot === 1) return renderChibiTakoHead(a, s, 'star');
      return (
        <g>
          <rect x="20" y="21" width="24" height="23" rx="3" fill="#334155" stroke={a} strokeWidth="1.5" />
          <rect x="23" y="24" width="18" height="11" rx="1.5" fill="#060c18" />
          <polygon points="32,25 33.5,28.5 37,29 34.5,31.5 35,35 32,33 29,35 29.5,31.5 27,29 30.5,28.5" fill={s} />
        </g>
      );

    case 'idol':
      if (slot === 0) {
        return (
          <g>
            {renderChibiTakoHead(a, s, 'star')}
            <polygon points="24,25 32,28 24,31" fill={s} />
            <polygon points="40,25 32,28 40,31" fill={s} />
          </g>
        );
      }
      if (slot === 1) {
        return (
          <g transform="rotate(18 32 32)">
            <rect x="29.5" y="31" width="5" height="14" rx="2" fill="#f8fafc" stroke="#334155" strokeWidth="1" />
            <polygon points="32,14 35.5,22 44,23 37.5,28.5 39.5,36 32,32 24.5,36 26.5,28.5 20,23 28.5,22" fill={a} stroke="#ffffff" strokeWidth="1" />
          </g>
        );
      }
      return (
        <g>
          <circle cx="32" cy="24" r="7" fill="#cbd5e1" stroke={a} strokeWidth="1.4" />
          <rect x="30" y="31" width="4" height="14" rx="1.5" fill="#1e293b" />
          <polygon points="26,33 32,35 38,33 32,38" fill={s} />
        </g>
      );

    case 'cyber':
      if (slot === 0) {
        return (
          <g>
            {renderChibiTakoHead(a, s, 'chill')}
            <rect x="22" y="32.5" width="20" height="6" rx="2.5" fill="#061224" stroke={s} strokeWidth="1.4" />
            <line x1="25" y1="35.5" x2="39" y2="35.5" stroke={a} strokeWidth="1.5" />
          </g>
        );
      }
      if (slot === 1) {
        return (
          <g>
            <rect x="21" y="21" width="22" height="22" rx="4" fill="#0b182e" stroke={a} strokeWidth="1.7" />
            <rect x="26" y="26" width="12" height="12" rx="2" fill={s} fillOpacity="0.8" />
            <line x1="16" y1="27" x2="21" y2="27" stroke={a} strokeWidth="1.6" />
            <line x1="16" y1="37" x2="21" y2="37" stroke={a} strokeWidth="1.6" />
            <line x1="43" y1="27" x2="48" y2="27" stroke={a} strokeWidth="1.6" />
            <line x1="43" y1="37" x2="48" y2="37" stroke={a} strokeWidth="1.6" />
          </g>
        );
      }
      return (
        <g>
          <path d="M 20 34 A 12 12 0 0 1 44 34" fill="none" stroke={a} strokeWidth="2.8" strokeLinecap="round" />
          <rect x="17" y="31" width="5.5" height="11" rx="2.5" fill={s} />
          <rect x="41.5" y="31" width="5.5" height="11" rx="2.5" fill={s} />
        </g>
      );

    case 'kotatsu':
      if (slot === 0) {
        return (
          <g>
            {renderChibiTakoHead(a, s, 'chill')}
            <path d="M 18 40 H 46 L 49 48 H 15 Z" fill={s} stroke="#1e293b" strokeWidth="1.2" />
          </g>
        );
      }
      if (slot === 1) {
        return (
          <g>
            <path d="M 19 32 H 45 Q 43 45 32 45 Q 21 45 19 32 Z" fill={a} stroke="#0f172a" strokeWidth="1.3" />
            <ellipse cx="32" cy="32" rx="13" ry="3.5" fill="#fef08a" />
            <line x1="36" y1="20" x2="46" y2="29" stroke="#78350f" strokeWidth="1.8" strokeLinecap="round" />
            <line x1="32" y1="21" x2="44" y2="31" stroke="#78350f" strokeWidth="1.8" strokeLinecap="round" />
          </g>
        );
      }
      return (
        <g>
          <ellipse cx="32" cy="39" rx="9" ry="7" fill="#fb923c" stroke="#9a3412" strokeWidth="1.2" />
          <ellipse cx="32" cy="27" rx="6.5" ry="5" fill="#fbbf24" stroke="#9a3412" strokeWidth="1.2" />
          <circle cx="32" cy="21" r="1.8" fill="#16a34a" />
        </g>
      );

    case 'taiko':
      if (slot === 0) {
        return (
          <g>
            <ellipse cx="32" cy="33" rx="14" ry="12" fill={a} stroke="#7f1d1d" strokeWidth="1.6" />
            <circle cx="32" cy="33" r="8.5" fill="#fef3c7" stroke="#b45309" strokeWidth="1.3" />
            <line x1="21" y1="19" x2="32" y2="32" stroke="#fde68a" strokeWidth="2.3" strokeLinecap="round" />
            <line x1="43" y1="19" x2="32" y2="32" stroke="#fde68a" strokeWidth="2.3" strokeLinecap="round" />
          </g>
        );
      }
      if (slot === 1) return renderChibiTakoHead(a, s, 'happy');
      return (
        <g>
          <ellipse cx="32" cy="33" rx="10" ry="12.5" fill="#ef4444" stroke="#7f1d1d" strokeWidth="1.3" />
          <rect x="27" y="18.5" width="10" height="3.2" rx="1" fill="#111827" />
          <rect x="27" y="44" width="10" height="3.2" rx="1" fill="#111827" />
          <line x1="22.5" y1="30" x2="41.5" y2="30" stroke="#7f1d1d" strokeWidth="1" />
          <line x1="22.5" y1="36" x2="41.5" y2="36" stroke="#7f1d1d" strokeWidth="1" />
        </g>
      );

    case 'cosmos':
      if (slot === 0) {
        return (
          <g>
            <circle cx="32" cy="33" r="15" fill="none" stroke="#e2e8f0" strokeWidth="1.7" />
            {renderChibiTakoHead(a, s, 'star')}
          </g>
        );
      }
      if (slot === 1) {
        return (
          <g>
            <circle cx="32" cy="32" r="9.5" fill={a} stroke="#ffffff" strokeWidth="1.2" />
            <ellipse cx="32" cy="32" rx="18" ry="5" transform="rotate(-22 32 32)" fill="none" stroke={s} strokeWidth="2.2" />
          </g>
        );
      }
      return (
        <g transform="rotate(35 32 32)">
          <path d="M 32 16 C 37 22 37 33 35 40 H 29 C 27 33 27 22 32 16 Z" fill={s} stroke="#ffffff" strokeWidth="1.1" />
          <polygon points="30,40 34,40 32,48" fill="#fde047" />
        </g>
      );

    case 'atelier':
      if (slot === 0) {
        return (
          <g>
            {renderChibiTakoHead(a, s, 'wink')}
            <ellipse cx="34" cy="24" rx="11" ry="4.5" transform="rotate(-12 34 24)" fill={s} stroke="#0f172a" strokeWidth="1.1" />
          </g>
        );
      }
      if (slot === 1) {
        return (
          <g>
            <path d="M 20 34 C 18 22 32 18 42 24 C 48 29 44 43 32 44 C 24 44 21 40 20 34 Z" fill="#fef3c7" stroke="#92400e" strokeWidth="1.2" />
            <circle cx="27" cy="28" r="2.6" fill="#f472b6" />
            <circle cx="35" cy="26" r="2.6" fill="#38bdf8" />
            <circle cx="39" cy="33" r="2.6" fill="#fde047" />
            <circle cx="30" cy="38" r="2.4" fill="#34d399" />
          </g>
        );
      }
      return (
        <g transform="rotate(28 32 32)">
          <polygon points="32,16 38,34 32,45 26,34" fill={a} stroke="#ffffff" strokeWidth="1.1" />
          <line x1="32" y1="16" x2="32" y2="29" stroke="#0f172a" strokeWidth="1.3" />
          <circle cx="32" cy="30" r="1.8" fill="#0f172a" />
        </g>
      );

    case 'dojo':
      if (slot === 0) {
        return (
          <g>
            {renderChibiTakoHead(a, s, 'fierce')}
            <rect x="19" y="25" width="26" height="4.5" rx="1.5" fill={s} stroke="#0f172a" strokeWidth="1" />
          </g>
        );
      }
      if (slot === 1) {
        return (
          <g transform="translate(32, 32)">
            <polygon points="0,-14 3.5,-3.5 14,0 3.5,3.5 0,14 -3.5,3.5 -14,0 -3.5,-3.5" fill="#cbd5e1" stroke={a} strokeWidth="1.4" />
            <circle cx="0" cy="0" r="2.8" fill="#0f172a" />
          </g>
        );
      }
      return (
        <g>
          <rect x="21" y="20" width="22" height="24" rx="2" fill="#fef3c7" stroke="#92400e" strokeWidth="1.3" />
          <rect x="19" y="18" width="26" height="4" rx="1.5" fill={a} />
          <rect x="19" y="42" width="26" height="4" rx="1.5" fill={a} />
          <circle cx="32" cy="32" r="4" fill={s} />
        </g>
      );

    case 'lofi':
      if (slot === 0) {
        return (
          <g>
            {renderChibiTakoHead(a, s, 'chill')}
            <path d="M 19 34 A 13 13 0 0 1 45 34" fill="none" stroke={s} strokeWidth="2.4" />
            <circle cx="19" cy="36" r="3.4" fill={s} />
            <circle cx="45" cy="36" r="3.4" fill={s} />
          </g>
        );
      }
      if (slot === 1) {
        return (
          <g>
            <rect x="17" y="23" width="30" height="19" rx="3" fill="#1e293b" stroke={a} strokeWidth="1.5" />
            <circle cx="26" cy="31" r="3.4" fill={s} />
            <circle cx="38" cy="31" r="3.4" fill={s} />
            <rect x="24" y="37" width="16" height="3" rx="1" fill="#94a3b8" />
          </g>
        );
      }
      return (
        <g>
          <rect x="22" y="28" width="17" height="16" rx="3" fill="#f8fafc" stroke="#334155" strokeWidth="1.3" />
          <path d="M 39 31 C 44 31 44 40 39 40" fill="none" stroke="#f8fafc" strokeWidth="2" />
          <path d="M 27 24 Q 29 20 27 17 M 33 24 Q 35 20 33 17" fill="none" stroke={a} strokeWidth="1.5" strokeLinecap="round" />
        </g>
      );

    case 'reef':
    default:
      if (slot === 0) {
        return (
          <g>
            {renderChibiTakoHead(a, s, 'happy')}
            <ellipse cx="32" cy="35" rx="9" ry="4" fill="#38bdf8" fillOpacity="0.45" stroke="#ffffff" strokeWidth="1.3" />
          </g>
        );
      }
      if (slot === 1) {
        return (
          <g>
            <path d="M 18 37 C 18 22 46 22 46 37 Q 32 45 18 37 Z" fill={a} stroke="#ffffff" strokeWidth="1.2" />
            <circle cx="32" cy="33" r="5" fill="#fefce8" stroke={s} strokeWidth="1.2" />
          </g>
        );
      }
      return (
        <g>
          <path d="M 21 32 C 21 19 43 19 43 32 Z" fill={s} stroke="#ffffff" strokeWidth="1.2" />
          <line x1="25" y1="32" x2="24" y2="45" stroke={a} strokeWidth="1.8" strokeLinecap="round" />
          <line x1="32" y1="32" x2="32" y2="47" stroke={a} strokeWidth="1.8" strokeLinecap="round" />
          <line x1="39" y1="32" x2="40" y2="45" stroke={a} strokeWidth="1.8" strokeLinecap="round" />
        </g>
      );
  }
};

const renderEditionBadgeStamp = (
  editionIndex: number,
  a: string,
  s: string
): React.ReactElement => {
  switch (editionIndex % 9) {
    case 0:
      return <circle cx="51" cy="13" r="3" fill={s} stroke="#ffffff" strokeWidth="0.9" />;
    case 1:
      return <path d="M 51 16 C 48 13.5 47.5 10.5 49.5 10 C 50.5 9.8 51 11 51 11 C 51 11 51.5 9.8 52.5 10 C 54.5 10.5 54 13.5 51 16 Z" fill="#f472b6" />;
    case 2:
      return (
        <g fill={s}>
          <circle cx="48" cy="12" r="1.4" />
          <circle cx="52" cy="14" r="1.4" />
          <circle cx="48" cy="16" r="1.4" />
        </g>
      );
    case 3:
      return <rect x="47" y="10" width="7" height="5" rx="1" fill={a} stroke="#ffffff" strokeWidth="0.8" />;
    case 4:
      return <polygon points="50,8 52,13 55,13 50,18 51,14 48,14" fill="#fde047" />;
    case 5:
      return <circle cx="50" cy="13" r="4" fill="none" stroke={a} strokeWidth="1.5" />;
    case 6:
      return (
        <g stroke={s} strokeWidth="1.4" fill="none" strokeLinecap="round">
          <path d="M 48 16 Q 53 13 48 10" />
          <path d="M 51 18 Q 57 13 51 8" />
        </g>
      );
    case 7:
      return <polygon points="46,16 55,9 57,12 48,19" fill={s} opacity="0.85" />;
    case 8:
    default:
      return <polygon points="46,15 48,10 51,13 54,10 56,15" fill="#fde047" stroke="#78350f" strokeWidth="0.6" />;
  }
};

export const SingleStickerSvg: React.FC<SingleStickerSvgProps> = React.memo(({
  universeSlug,
  slot,
  editionIndex,
  frameShape,
  accentColor,
  secondaryColor,
  size = 34,
  className = '',
}) => {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, '');
  const glowId = `kuro_stk_single_${uid}`;

  return (
    <div
      style={{ width: size, height: size }}
      className={className ? `${className} relative flex items-center justify-center shrink-0` : 'relative flex items-center justify-center shrink-0'}
    >
      <svg
        viewBox="0 0 64 64"
        width={size}
        height={size}
        overflow="hidden"
        className="w-full h-full pointer-events-none block"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={glowId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={accentColor} stopOpacity="0.34" />
            <stop offset="100%" stopColor={accentColor} stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="32" cy="32" r="29" fill={`url(#${glowId})`} />
        {renderStickerFrameContour(frameShape, accentColor, secondaryColor)}
        {renderUniverseSubject(universeSlug, slot, accentColor, secondaryColor)}
        {renderEditionBadgeStamp(editionIndex, accentColor, secondaryColor)}
      </svg>
    </div>
  );
});
SingleStickerSvg.displayName = 'SingleStickerSvg';

interface StickerPackTrioSvgProps {
  universeSlug: string;
  editionIndex: number;
  frameShape: StickerFrameShape;
  accentColor: string;
  secondaryColor: string;
  width?: number;
  height?: number;
}

export const StickerPackTrioSvg: React.FC<StickerPackTrioSvgProps> = React.memo(({
  universeSlug,
  editionIndex,
  frameShape,
  accentColor,
  secondaryColor,
  width = 160,
  height = 56,
}) => {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, '');
  const auraId = `kuro_stk_aura_${uid}`;

  // Rotate which slot is hero center based on editionIndex so editions visually vary even in slot focus
  const leftSlot = (editionIndex % 3) as 0 | 1 | 2;
  const centerSlot = ((editionIndex + 1) % 3) as 0 | 1 | 2;
  const rightSlot = ((editionIndex + 2) % 3) as 0 | 1 | 2;

  const sideSize = Math.round(height * 0.72);
  const heroSize = Math.round(height * 0.96);

  return (
    <div
      style={{ width: '100%', maxWidth: `${width}px`, height: `${height}px` }}
      className="relative mx-auto flex items-center justify-center shrink-0"
    >
      <svg
        viewBox="0 0 160 56"
        preserveAspectRatio="xMidYMid meet"
        width={width}
        height={height}
        overflow="hidden"
        className="absolute inset-0 w-full h-full pointer-events-none block"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={auraId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={accentColor} stopOpacity="0.34" />
            <stop offset="70%" stopColor={secondaryColor} stopOpacity="0.1" />
            <stop offset="100%" stopColor={accentColor} stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="80" cy="28" rx="72" ry="25" fill={`url(#${auraId})`} />
        <circle cx="16" cy="14" r="2" fill={secondaryColor} opacity="0.85" />
        <polygon points="144,10 145.5,13.5 149,15 145.5,16.5 144,20 142.5,16.5 139,15 142.5,13.5" fill={accentColor} />
      </svg>

      <div className="relative flex items-center justify-center w-full h-full">
        <div className="-mr-2 -rotate-6">
          <SingleStickerSvg
            universeSlug={universeSlug}
            slot={leftSlot}
            editionIndex={editionIndex}
            frameShape={frameShape}
            accentColor={secondaryColor}
            secondaryColor={accentColor}
            size={sideSize}
          />
        </div>
        <div className="relative z-[2]">
          <SingleStickerSvg
            universeSlug={universeSlug}
            slot={centerSlot}
            editionIndex={editionIndex}
            frameShape={frameShape}
            accentColor={accentColor}
            secondaryColor={secondaryColor}
            size={heroSize}
          />
        </div>
        <div className="-ml-2 rotate-6">
          <SingleStickerSvg
            universeSlug={universeSlug}
            slot={rightSlot}
            editionIndex={editionIndex}
            frameShape={frameShape}
            accentColor={secondaryColor}
            secondaryColor={accentColor}
            size={sideSize}
          />
        </div>
      </div>
    </div>
  );
});
StickerPackTrioSvg.displayName = 'StickerPackTrioSvg';
