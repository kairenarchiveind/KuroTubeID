import React from 'react';
import { CostumeFaceSpec, CostumePalette } from './costumeCatalog';

interface MascotCostumeFaceLayerProps {
  face: CostumeFaceSpec;
  palette: CostumePalette;
  isBlinking?: boolean;
}

export const MascotCostumeFaceLayer: React.FC<MascotCostumeFaceLayerProps> = React.memo(
  ({ face, palette, isBlinking = false }) => {
    const eyeFill = palette.eyeColor || '#111827';
    const accent = palette.accent || '#38bdf8';

    const renderEyes = () => {
      if (isBlinking && face.eyeStyle !== 'sleepy_cozy' && face.eyeStyle !== 'calm_zen') {
        return (
          <g>
            <path d="M 27 45 Q 33 46.8 39 45" fill="none" stroke="#111827" strokeWidth="2.8" strokeLinecap="round" />
            <path d="M 57 45 Q 63 46.8 69 45" fill="none" stroke="#111827" strokeWidth="2.8" strokeLinecap="round" />
          </g>
        );
      }

      switch (face.eyeStyle) {
        case 'happy_arc':
          return (
            <g>
              <path d="M 27 45 Q 33 38.5 39 45" fill="none" stroke="#111827" strokeWidth="2.8" strokeLinecap="round" />
              <path d="M 57 45 Q 63 38.5 69 45" fill="none" stroke="#111827" strokeWidth="2.8" strokeLinecap="round" />
            </g>
          );

        case 'determined':
          return (
            <g>
              <ellipse cx="33" cy="45" rx="4.8" ry="5.2" fill="#111827" />
              <ellipse cx="33" cy="45.8" rx="3.1" ry="3.2" fill={palette.primary === '#ffffff' ? accent : palette.primary} opacity="0.65" />
              <circle cx="31.5" cy="42.6" r="1.9" fill="#ffffff" />
              <ellipse cx="63" cy="45" rx="4.8" ry="5.2" fill="#111827" />
              <ellipse cx="63" cy="45.8" rx="3.1" ry="3.2" fill={palette.primary === '#ffffff' ? accent : palette.primary} opacity="0.65" />
              <circle cx="61.5" cy="42.6" r="1.9" fill="#ffffff" />
            </g>
          );

        case 'starry_idol':
          return (
            <g>
              <circle cx="33" cy="44.5" r="5.3" fill="#111827" />
              <path d="M 33 40.5 L 34.3 43.3 L 37.3 44.5 L 34.3 45.7 L 33 48.5 L 31.7 45.7 L 28.7 44.5 L 31.7 43.3 Z" fill="#fde047" />
              <circle cx="30.5" cy="41.8" r="1.1" fill="#ffffff" />
              <circle cx="63" cy="44.5" r="5.3" fill="#111827" />
              <path d="M 63 40.5 L 64.3 43.3 L 67.3 44.5 L 64.3 45.7 L 63 48.5 L 61.7 45.7 L 58.7 44.5 L 61.7 43.3 Z" fill="#fde047" />
              <circle cx="60.5" cy="41.8" r="1.1" fill="#ffffff" />
            </g>
          );

        case 'wink_charm':
          return (
            <g>
              <ellipse cx="33" cy="44.5" rx="4.7" ry="5.3" fill="#111827" />
              <circle cx="31.3" cy="42.5" r="2.1" fill="#ffffff" />
              <circle cx="35" cy="46.8" r="1" fill="#ffffff" opacity="0.7" />
              <path d="M 57 44 Q 63 39.5 69 44" fill="none" stroke="#111827" strokeWidth="2.8" strokeLinecap="round" />
              <path d="M 66.5 42.5 L 69.5 40.5" stroke="#111827" strokeWidth="1.7" strokeLinecap="round" />
            </g>
          );

        case 'focused_squint':
          return (
            <g>
              <path d="M 27.5 43.5 L 38.5 43.5 Q 38 48 33 48 Q 28 48 27.5 43.5 Z" fill="#111827" />
              <circle cx="32" cy="45.2" r="1.4" fill="#ffffff" />
              <path d="M 57.5 43.5 L 68.5 43.5 Q 68 48 63 48 Q 58 48 57.5 43.5 Z" fill="#111827" />
              <circle cx="62" cy="45.2" r="1.4" fill="#ffffff" />
            </g>
          );

        case 'round_shiny':
          return (
            <g>
              <circle cx="33" cy="44.5" r="5.3" fill="#111827" />
              <circle cx="31.2" cy="42.3" r="2.2" fill="#ffffff" />
              <circle cx="35.1" cy="46.5" r="1.1" fill="#ffffff" opacity="0.8" />
              <circle cx="63" cy="44.5" r="5.3" fill="#111827" />
              <circle cx="61.2" cy="42.3" r="2.2" fill="#ffffff" />
              <circle cx="65.1" cy="46.5" r="1.1" fill="#ffffff" opacity="0.8" />
            </g>
          );

        case 'ninja_sharp':
          return (
            <g>
              <polygon points="27,42 38.5,45.5 36.5,48 27.5,46" fill="#111827" />
              <circle cx="34.5" cy="45.5" r="1.3" fill={accent} />
              <polygon points="69,42 57.5,45.5 59.5,48 68.5,46" fill="#111827" />
              <circle cx="61.5" cy="45.5" r="1.3" fill={accent} />
            </g>
          );

        case 'sleepy_cozy':
          return (
            <g>
              <path d="M 27.5 44.5 Q 33 48.2 38.5 44.5" fill="none" stroke="#111827" strokeWidth="2.6" strokeLinecap="round" />
              <path d="M 57.5 44.5 Q 63 48.2 68.5 44.5" fill="none" stroke="#111827" strokeWidth="2.6" strokeLinecap="round" />
              <text x="69" y="37" fontSize="6" fontWeight="900" fill="#bae6fd">z</text>
            </g>
          );

        case 'fierce_flame':
          return (
            <g>
              <circle cx="33" cy="44.8" r="5" fill="#7f1d1d" stroke="#111827" strokeWidth="1.5" />
              <circle cx="33" cy="44.8" r="2.8" fill="#ef4444" />
              <circle cx="31.5" cy="43" r="1.4" fill="#fef08a" />
              <circle cx="63" cy="44.8" r="5" fill="#7f1d1d" stroke="#111827" strokeWidth="1.5" />
              <circle cx="63" cy="44.8" r="2.8" fill="#ef4444" />
              <circle cx="61.5" cy="43" r="1.4" fill="#fef08a" />
            </g>
          );

        case 'spiral_hypno':
          return (
            <g>
              <circle cx="33" cy="44.5" r="5.3" fill="#ffffff" stroke="#111827" strokeWidth="1.5" />
              <path d="M 33 44.5 m -3.5 0 a 3.5 3.5 0 1 0 7 0 a 2 2 0 1 0 -4 0 a 0.8 0.8 0 1 0 1.6 0" fill="none" stroke="#111827" strokeWidth="1.3" />
              <circle cx="63" cy="44.5" r="5.3" fill="#ffffff" stroke="#111827" strokeWidth="1.5" />
              <path d="M 63 44.5 m -3.5 0 a 3.5 3.5 0 1 0 7 0 a 2 2 0 1 0 -4 0 a 0.8 0.8 0 1 0 1.6 0" fill="none" stroke="#111827" strokeWidth="1.3" />
            </g>
          );

        case 'heart_eyes':
          return (
            <g>
              <path d="M 33 43.8 C 33 41 28.5 39 28.5 43 C 28.5 46 33 49 33 49 C 33 49 37.5 46 37.5 43 C 37.5 39 33 41 33 43.8 Z" fill="#f43f5e" stroke="#881337" strokeWidth="0.9" />
              <circle cx="31" cy="42.5" r="1" fill="#ffffff" />
              <path d="M 63 43.8 C 63 41 58.5 39 58.5 43 C 58.5 46 63 49 63 49 C 63 49 67.5 46 67.5 43 C 67.5 39 63 41 63 43.8 Z" fill="#f43f5e" stroke="#881337" strokeWidth="0.9" />
              <circle cx="61" cy="42.5" r="1" fill="#ffffff" />
            </g>
          );

        case 'sparkle_curious':
          return (
            <g>
              <circle cx="33" cy="44.5" r="5.5" fill="#111827" />
              <circle cx="31" cy="42" r="2.3" fill="#ffffff" />
              <path d="M 35 45 L 35.8 46.5 L 37.3 47.2 L 35.8 48 L 35 49.5 L 34.2 48 L 32.7 47.2 L 34.2 46.5 Z" fill="#bae6fd" />
              <circle cx="63" cy="44.5" r="5.5" fill="#111827" />
              <circle cx="61" cy="42" r="2.3" fill="#ffffff" />
              <path d="M 65 45 L 65.8 46.5 L 67.3 47.2 L 65.8 48 L 65 49.5 L 64.2 48 L 62.7 47.2 L 64.2 46.5 Z" fill="#bae6fd" />
            </g>
          );

        case 'calm_zen':
          return (
            <g>
              <path d="M 27.5 44.2 Q 33 41.2 38.5 44.2" fill="none" stroke="#111827" strokeWidth="2.4" strokeLinecap="round" />
              <path d="M 57.5 44.2 Q 63 41.2 68.5 44.2" fill="none" stroke="#111827" strokeWidth="2.4" strokeLinecap="round" />
            </g>
          );

        case 'pixel_optics':
          return (
            <g>
              <rect x="28" y="40" width="9" height="8" rx="1.5" fill="#0f172a" stroke={accent} strokeWidth="1.2" />
              <rect x="30" y="42" width="3" height="3" fill={accent} />
              <rect x="59" y="40" width="9" height="8" rx="1.5" fill="#0f172a" stroke={accent} strokeWidth="1.2" />
              <rect x="61" y="42" width="3" height="3" fill={accent} />
            </g>
          );

        case 'monocle_witty':
          return (
            <g>
              <circle cx="33" cy="44.5" r="4.8" fill="#111827" />
              <circle cx="31.5" cy="42.5" r="1.9" fill="#ffffff" />
              <path d="M 57.5 44 L 68.5 44 Q 68 48 63 48 Q 58 48 57.5 44 Z" fill="#111827" />
              <circle cx="62" cy="45.2" r="1.5" fill="#ffffff" />
            </g>
          );

        case 'shocked_wide':
          return (
            <g>
              <circle cx="33" cy="44.5" r="5.6" fill="#ffffff" stroke="#111827" strokeWidth="1.8" />
              <circle cx="33" cy="44.5" r="2.2" fill="#111827" />
              <circle cx="63" cy="44.5" r="5.6" fill="#ffffff" stroke="#111827" strokeWidth="1.8" />
              <circle cx="63" cy="44.5" r="2.2" fill="#111827" />
            </g>
          );

        case 'cat_slit':
          return (
            <g>
              <ellipse cx="33" cy="44.5" rx="5.1" ry="5" fill={palette.accent === '#ffffff' ? '#facc15' : palette.accent} stroke="#111827" strokeWidth="1.4" />
              <ellipse cx="33" cy="44.5" rx="1.7" ry="4" fill="#111827" />
              <circle cx="31.3" cy="42.5" r="1.2" fill="#ffffff" />
              <ellipse cx="63" cy="44.5" rx="5.1" ry="5" fill={palette.accent === '#ffffff' ? '#facc15' : palette.accent} stroke="#111827" strokeWidth="1.4" />
              <ellipse cx="63" cy="44.5" rx="1.7" ry="4" fill="#111827" />
              <circle cx="61.3" cy="42.5" r="1.2" fill="#ffffff" />
            </g>
          );

        case 'cool_half':
          return (
            <g>
              <line x1="27" y1="42.5" x2="39" y2="42.5" stroke="#111827" strokeWidth="2.3" strokeLinecap="round" />
              <path d="M 28.5 42.8 Q 33 49 37.5 42.8 Z" fill="#111827" />
              <circle cx="31.5" cy="44.5" r="1.2" fill="#ffffff" />
              <line x1="57" y1="42.5" x2="69" y2="42.5" stroke="#111827" strokeWidth="2.3" strokeLinecap="round" />
              <path d="M 58.5 42.8 Q 63 49 67.5 42.8 Z" fill="#111827" />
              <circle cx="61.5" cy="44.5" r="1.2" fill="#ffffff" />
            </g>
          );

        case 'glowing_cyber':
          return (
            <g>
              <ellipse cx="33" cy="44.5" rx="4.9" ry="4.5" fill="#0f172a" stroke={eyeFill === '#111827' ? '#22d3ee' : eyeFill} strokeWidth="1.4" />
              <circle cx="33" cy="44.5" r="2.2" fill={eyeFill === '#111827' ? '#22d3ee' : eyeFill} />
              <ellipse cx="63" cy="44.5" rx="4.9" ry="4.5" fill="#0f172a" stroke={eyeFill === '#111827' ? '#22d3ee' : eyeFill} strokeWidth="1.4" />
              <circle cx="63" cy="44.5" r="2.2" fill={eyeFill === '#111827' ? '#22d3ee' : eyeFill} />
            </g>
          );

        case 'dizzy_spiral':
          return (
            <g>
              <path d="M 29 41 L 37 48 M 37 41 L 29 48" stroke="#111827" strokeWidth="2.4" strokeLinecap="round" />
              <circle cx="63" cy="44.5" r="5" fill="#ffffff" stroke="#111827" strokeWidth="1.5" />
              <circle cx="63" cy="44.5" r="2.1" fill={accent} />
            </g>
          );

        default:
          return (
            <g>
              <circle cx="33" cy="44.5" r="4.8" fill={eyeFill} />
              <circle cx="31.5" cy="42.5" r="1.9" fill="#ffffff" />
              <circle cx="63" cy="44.5" r="4.8" fill={eyeFill} />
              <circle cx="61.5" cy="42.5" r="1.9" fill="#ffffff" />
            </g>
          );
      }
    };

    const renderBrows = () => {
      switch (face.browStyle) {
        case 'determined':
          return (
            <g stroke="#111827" strokeWidth="2.1" strokeLinecap="round">
              <line x1="27" y1="36.8" x2="38" y2="39.5" />
              <line x1="69" y1="36.8" x2="58" y2="39.5" />
            </g>
          );
        case 'fierce':
          return (
            <g stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round">
              <line x1="26" y1="35.8" x2="39" y2="40" />
              <line x1="70" y1="35.8" x2="57" y2="40" />
            </g>
          );
        case 'confident':
          return (
            <g stroke="#111827" strokeWidth="1.8" strokeLinecap="round" fill="none">
              <path d="M 27.5 38 Q 33 35.8 38.5 38" />
              <path d="M 57.5 38 Q 63 35.8 68.5 38" />
            </g>
          );
        case 'curious':
          return (
            <g stroke="#111827" strokeWidth="1.8" strokeLinecap="round" fill="none">
              <path d="M 28 36.2 Q 33 34 38 36.8" />
              <path d="M 58 38 Q 63 36.5 68 38" />
            </g>
          );
        case 'gentle':
          return (
            <g stroke="#1e293b" strokeWidth="1.6" strokeLinecap="round" fill="none">
              <path d="M 28 38.5 Q 33 36.8 38 38" />
              <path d="M 58 38 Q 63 36.8 68 38.5" />
            </g>
          );
        case 'raised_one':
          return (
            <g stroke="#111827" strokeWidth="2" strokeLinecap="round" fill="none">
              <path d="M 28 38.5 L 38 38.5" />
              <path d="M 57.5 36.5 Q 63 33.8 68.5 36.5" />
            </g>
          );
        case 'sleepy':
          return (
            <g stroke="#334155" strokeWidth="1.5" strokeLinecap="round" fill="none">
              <path d="M 28.5 39 Q 33 38 37.5 39.5" />
              <path d="M 58.5 39.5 Q 63 38 67.5 39" />
            </g>
          );
        default:
          return null;
      }
    };

    const renderCheeks = () => {
      switch (face.cheekStyle) {
        case 'soft_blush':
          return (
            <g opacity="0.82">
              <ellipse cx="24.5" cy="51.8" rx="4.2" ry="2.2" fill="#f472b6" />
              <ellipse cx="69.5" cy="51.8" rx="4.2" ry="2.2" fill="#f472b6" />
            </g>
          );
        case 'rosy_glow':
          return (
            <g>
              <ellipse cx="24" cy="51.8" rx="4.8" ry="2.7" fill="#fb7185" opacity="0.9" />
              <line x1="22" y1="52.6" x2="23.5" y2="50.8" stroke="#be123c" strokeWidth="0.9" strokeLinecap="round" />
              <line x1="24.5" y1="52.6" x2="26" y2="50.8" stroke="#be123c" strokeWidth="0.9" strokeLinecap="round" />
              <ellipse cx="70" cy="51.8" rx="4.8" ry="2.7" fill="#fb7185" opacity="0.9" />
              <line x1="68" y1="52.6" x2="69.5" y2="50.8" stroke="#be123c" strokeWidth="0.9" strokeLinecap="round" />
              <line x1="70.5" y1="52.6" x2="72" y2="50.8" stroke="#be123c" strokeWidth="0.9" strokeLinecap="round" />
            </g>
          );
        case 'sports_stripe':
          return (
            <g>
              <rect x="21" y="50.5" width="7" height="2" rx="1" fill="#111827" />
              <rect x="66" y="50.5" width="7" height="2" rx="1" fill="#111827" />
            </g>
          );
        case 'sweat_drop':
          return (
            <g>
              <path d="M 73.5 37 Q 76 41.5 73.5 44 Q 71 44 71 41.5 Z" fill="#e0f2fe" stroke="#0284c7" strokeWidth="0.9" />
            </g>
          );
        case 'star_sticker':
          return (
            <g>
              <path d="M 24.5 48.5 L 25.4 50.6 L 27.5 51.3 L 25.4 52 L 24.5 54 L 23.6 52 L 21.5 51.3 L 23.6 50.6 Z" fill="#fde047" stroke="#ca8a04" strokeWidth="0.6" />
            </g>
          );
        case 'heart_sticker':
          return (
            <g>
              <path d="M 70 50 C 70 48.4 67.5 47.4 67.5 49.6 C 67.5 51.2 70 52.8 70 52.8 C 70 52.8 72.5 51.2 72.5 49.6 C 72.5 47.4 70 48.4 70 50 Z" fill="#f43f5e" />
            </g>
          );
        case 'cat_whiskers':
          return (
            <g stroke="#111827" strokeWidth="1.2" strokeLinecap="round">
              <line x1="19" y1="49" x2="25" y2="50.2" />
              <line x1="18.5" y1="52.5" x2="25" y2="52.5" />
              <line x1="69" y1="50.2" x2="75" y2="49" />
              <line x1="69" y1="52.5" x2="75.5" y2="52.5" />
            </g>
          );
        case 'freckles':
          return (
            <g fill="#b45309" opacity="0.85">
              <circle cx="23" cy="51.2" r="0.8" />
              <circle cx="25.5" cy="52.3" r="0.8" />
              <circle cx="27" cy="50.8" r="0.8" />
              <circle cx="67.5" cy="50.8" r="0.8" />
              <circle cx="69" cy="52.3" r="0.8" />
              <circle cx="71.5" cy="51.2" r="0.8" />
            </g>
          );
        case 'band_aid':
          return (
            <g transform="translate(65.5, 49.5) rotate(-18)">
              <rect x="0" y="0" width="8.5" height="3.8" rx="1.2" fill="#fed7aa" stroke="#c2410c" strokeWidth="0.8" />
              <line x1="3.3" y1="0.8" x2="3.3" y2="3" stroke="#ea580c" strokeWidth="0.7" />
              <line x1="5.2" y1="0.8" x2="5.2" y2="3" stroke="#ea580c" strokeWidth="0.7" />
            </g>
          );
        case 'music_note':
          return (
            <g>
              <path d="M 73 46 V 39 L 77 38 V 45" fill="none" stroke="#fde047" strokeWidth="1.4" strokeLinecap="round" />
              <circle cx="71.8" cy="46" r="1.4" fill="#fde047" />
              <circle cx="75.8" cy="45" r="1.4" fill="#fde047" />
            </g>
          );
        case 'cyber_circuit':
          return (
            <g stroke={accent} strokeWidth="1.2" strokeLinecap="round" fill="none">
              <path d="M 20 51 H 24 L 26 53" />
              <circle cx="26.5" cy="53.5" r="1" fill={accent} />
              <path d="M 74 51 H 70 L 68 53" />
              <circle cx="67.5" cy="53.5" r="1" fill={accent} />
            </g>
          );
        case 'lightning_mark':
          return (
            <g>
              <polygon points="24.5,48.5 22,52 24.2,52 22.8,55.5 27,51.2 24.5,51.2" fill="#facc15" stroke="#ca8a04" strokeWidth="0.5" />
            </g>
          );
        default:
          return null;
      }
    };

    const renderMouth = () => {
      switch (face.mouthStyle) {
        case 'open_cheer':
          return (
            <g>
              <path d="M 42 50.8 Q 46.5 58.2 51 50.8 Z" fill="#111827" />
              <path d="M 43.5 53 Q 46.5 57.5 49.5 53 Z" fill="#f472b6" />
            </g>
          );
        case 'confident_grin':
          return (
            <g>
              <path d="M 41 51.5 Q 46.5 57 52 51 Z" fill="#ffffff" stroke="#111827" strokeWidth="1.6" strokeLinejoin="round" />
            </g>
          );
        case 'cat_uwu':
          return (
            <path d="M 41.5 51.8 Q 44 55 46.5 51.8 Q 49 55 51.5 51.8" fill="none" stroke="#111827" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
          );
        case 'smirk':
          return (
            <path d="M 42.5 53.2 Q 48 54.5 52 50.5" fill="none" stroke="#111827" strokeWidth="2.3" strokeLinecap="round" />
          );
        case 'whistle_blow':
          return (
            <g>
              <circle cx="46.5" cy="53.2" r="2.2" fill="#111827" />
              {/* Silver sports whistle held to mouth */}
              <path d="M 47 53 L 55 52 L 56 56 Q 52 58 49 55 Z" fill="#cbd5e1" stroke="#334155" strokeWidth="1.1" />
              <circle cx="53.5" cy="54.2" r="1" fill="#0f172a" />
            </g>
          );
        case 'chomp_toast':
          return (
            <g>
              <circle cx="46.5" cy="53" r="2.6" fill="#111827" />
              <polygon points="46.5,52 53.5,54 52,58.5 46,56.5" fill="#fde68a" stroke="#b45309" strokeWidth="1" strokeLinejoin="round" />
            </g>
          );
        case 'singing_o':
          return (
            <g>
              <ellipse cx="46.5" cy="53.5" rx="3.2" ry="3.8" fill="#111827" />
              <ellipse cx="46.5" cy="54.8" rx="1.9" ry="1.8" fill="#fb7185" />
            </g>
          );
        case 'serene_smile':
          return (
            <path d="M 42.5 52.2 Q 46.5 55.6 50.5 52.2" fill="none" stroke="#111827" strokeWidth="2.2" strokeLinecap="round" />
          );
        case 'shark_fang':
          return (
            <g>
              <path d="M 41 51.5 Q 46.5 57.5 52 51.5 Z" fill="#111827" />
              <polygon points="42.2,51.7 43.8,51.7 43,54.2" fill="#ffffff" />
              <polygon points="49.2,51.7 50.8,51.7 50,54.2" fill="#ffffff" />
              <path d="M 43.5 54.5 Q 46.5 57.2 49.5 54.5 Z" fill="#f43f5e" />
            </g>
          );
        case 'tongue_blep':
          return (
            <g>
              <path d="M 42 52 Q 46.5 54 51 52" fill="none" stroke="#111827" strokeWidth="2.2" strokeLinecap="round" />
              <path d="M 44.8 53 Q 46.5 58.2 48.2 53 Z" fill="#fb7185" stroke="#be123c" strokeWidth="0.9" />
            </g>
          );
        case 'straw_sip':
          return (
            <g>
              <circle cx="46.5" cy="53.5" r="2" fill="#111827" />
              <path d="M 46.5 53 L 52 46 L 56 46" fill="none" stroke="#f472b6" strokeWidth="1.6" strokeLinecap="round" />
            </g>
          );
        case 'pout_cute':
          return (
            <path d="M 43.5 53.8 Q 46.5 51.6 49.5 53.8" fill="none" stroke="#111827" strokeWidth="2.2" strokeLinecap="round" />
          );
        case 'mustache_smile':
          return (
            <g>
              <path d="M 38.5 52.2 Q 42.5 48.5 46.5 51.8 Q 50.5 48.5 54.5 52.2 Q 50.5 54.5 46.5 52.5 Q 42.5 54.5 38.5 52.2 Z" fill={palette.secondary === '#ffffff' ? '#e2e8f0' : '#1e293b'} stroke="#0f172a" strokeWidth="0.8" />
              <path d="M 43.5 54.5 Q 46.5 56.5 49.5 54.5" fill="none" stroke="#111827" strokeWidth="1.8" strokeLinecap="round" />
            </g>
          );
        case 'excited_shout':
          return (
            <g>
              <path d="M 40.5 50.5 Q 46.5 59.5 52.5 50.5 Z" fill="#111827" />
              <path d="M 42.5 53.5 Q 46.5 58.5 50.5 53.5 Z" fill="#f43f5e" />
              <line x1="42" y1="51.2" x2="51" y2="51.2" stroke="#ffffff" strokeWidth="1.2" />
            </g>
          );
        case 'zen_line':
        default:
          return (
            <path d="M 43.5 53 L 49.5 53" fill="none" stroke="#111827" strokeWidth="2.2" strokeLinecap="round" />
          );
      }
    };

    const renderEyewear = () => {
      switch (face.eyewear) {
        case 'cyber_visor':
          return (
            <g>
              <rect x="23" y="36.5" width="50" height="14" rx="6" fill={palette.primary} fillOpacity="0.42" stroke={palette.accent} strokeWidth="2" />
              <line x1="27" y1="40" x2="40" y2="40" stroke="#e0f2fe" strokeWidth="1.6" strokeLinecap="round" />
              <circle cx="71" cy="43.5" r="1.9" fill="#f43f5e" />
            </g>
          );
        case 'cool_shades':
          return (
            <g>
              <path d="M 24 39.5 H 42 L 40 48.5 Q 33 50 26 48 Z" fill="#0f172a" stroke="#334155" strokeWidth="1.4" />
              <path d="M 54 39.5 H 72 L 70 48 Q 63 50 56 48.5 Z" fill="#0f172a" stroke="#334155" strokeWidth="1.4" />
              <line x1="42" y1="41.5" x2="54" y2="41.5" stroke="#1e293b" strokeWidth="2" />
              <line x1="28" y1="42" x2="33" y2="46.5" stroke="#ffffff" strokeWidth="1.3" opacity="0.6" strokeLinecap="round" />
              <line x1="58" y1="42" x2="63" y2="46.5" stroke="#ffffff" strokeWidth="1.3" opacity="0.6" strokeLinecap="round" />
            </g>
          );
        case 'round_specs':
          return (
            <g fill="none" stroke="#f8fafc" strokeWidth="1.6">
              <circle cx="33" cy="44.5" r="7.2" fill="#ffffff" fillOpacity="0.12" />
              <circle cx="63" cy="44.5" r="7.2" fill="#ffffff" fillOpacity="0.12" />
              <path d="M 40.2 44.5 Q 48 42.5 55.8 44.5" />
            </g>
          );
        case 'swim_goggles':
          return (
            <g>
              <line x1="20" y1="44" x2="25" y2="44" stroke="#1e293b" strokeWidth="2.2" />
              <line x1="71" y1="44" x2="76" y2="44" stroke="#1e293b" strokeWidth="2.2" />
              <ellipse cx="33" cy="44.5" rx="8.2" ry="6.2" fill="#38bdf8" fillOpacity="0.32" stroke={palette.primary} strokeWidth="1.8" />
              <ellipse cx="63" cy="44.5" rx="8.2" ry="6.2" fill="#38bdf8" fillOpacity="0.32" stroke={palette.primary} strokeWidth="1.8" />
              <path d="M 41.2 44 Q 48 42 54.8 44" fill="none" stroke={palette.primary} strokeWidth="2.2" />
            </g>
          );
        case 'aviator_goggles':
        case 'welding_goggles':
          return (
            <g transform="translate(0, -14)">
              <rect x="25" y="38" width="16" height="10" rx="4.5" fill={face.eyewear === 'welding_goggles' ? '#0f172a' : '#38bdf8'} fillOpacity="0.7" stroke={palette.accent} strokeWidth="1.8" />
              <rect x="55" y="38" width="16" height="10" rx="4.5" fill={face.eyewear === 'welding_goggles' ? '#0f172a' : '#38bdf8'} fillOpacity="0.7" stroke={palette.accent} strokeWidth="1.8" />
              <line x1="41" y1="43" x2="55" y2="43" stroke={palette.accent} strokeWidth="2" />
            </g>
          );
        case 'monocle':
          return (
            <g>
              <circle cx="63" cy="44.5" r="7.5" fill="#fef08a" fillOpacity="0.16" stroke="#fbbf24" strokeWidth="1.8" />
              <path d="M 70.2 47 Q 72 56 69 65" fill="none" stroke="#fbbf24" strokeWidth="1.1" strokeDasharray="1.5 1.5" />
            </g>
          );
        case 'vr_headset':
          return (
            <g>
              <rect x="22" y="37" width="52" height="14.5" rx="5.5" fill="#0f172a" stroke="#ec4899" strokeWidth="1.8" />
              <path d="M 26 44 H 70" stroke="#38bdf8" strokeWidth="2.4" strokeLinecap="round" />
              <circle cx="68" cy="41" r="1.4" fill="#ec4899" />
            </g>
          );
        case 'racing_visor':
          return (
            <g>
              <path d="M 24 38 H 72 L 69 49 Q 48 52 27 49 Z" fill="#0f172a" fillOpacity="0.75" stroke="#facc15" strokeWidth="1.6" />
              <line x1="29" y1="41.5" x2="46" y2="41.5" stroke="#ffffff" strokeWidth="1.5" opacity="0.65" strokeLinecap="round" />
            </g>
          );
        case 'night_nvg':
          return (
            <g>
              <rect x="23" y="38.5" width="50" height="11" rx="3" fill="#064e3b" fillOpacity="0.6" stroke="#34d399" strokeWidth="1.5" />
              <circle cx="33" cy="44.5" r="5.5" fill="#022c22" stroke="#10b981" strokeWidth="1.8" />
              <circle cx="33" cy="44.5" r="2.2" fill="#4ade80" />
              <circle cx="63" cy="44.5" r="5.5" fill="#022c22" stroke="#10b981" strokeWidth="1.8" />
              <circle cx="63" cy="44.5" r="2.2" fill="#4ade80" />
            </g>
          );
        case 'heart_glasses':
          return (
            <g>
              <path d="M 33 41.8 C 33 38.2 26.5 36.2 26.5 41.2 C 26.5 45.2 33 49 33 49 C 33 49 39.5 45.2 39.5 41.2 C 39.5 36.2 33 38.2 33 41.8 Z" fill="#f43f5e" fillOpacity="0.3" stroke="#f43f5e" strokeWidth="1.6" />
              <path d="M 63 41.8 C 63 38.2 56.5 36.2 56.5 41.2 C 56.5 45.2 63 49 63 49 C 63 49 69.5 45.2 69.5 41.2 C 69.5 36.2 63 38.2 63 41.8 Z" fill="#f43f5e" fillOpacity="0.3" stroke="#f43f5e" strokeWidth="1.6" />
              <line x1="39.5" y1="41.5" x2="56.5" y2="41.5" stroke="#f43f5e" strokeWidth="1.6" />
            </g>
          );
        case 'star_glasses':
          return (
            <g>
              <polygon points="33,36 35,41 40.5,41.5 36.2,45 37.5,50.5 33,47.5 28.5,50.5 29.8,45 25.5,41.5 31,41" fill="#fde047" fillOpacity="0.28" stroke="#facc15" strokeWidth="1.5" strokeLinejoin="round" />
              <polygon points="63,36 65,41 70.5,41.5 66.2,45 67.5,50.5 63,47.5 58.5,50.5 59.8,45 55.5,41.5 61,41" fill="#fde047" fillOpacity="0.28" stroke="#facc15" strokeWidth="1.5" strokeLinejoin="round" />
              <line x1="40.5" y1="42" x2="55.5" y2="42" stroke="#facc15" strokeWidth="1.5" />
            </g>
          );
        case 'ski_goggles':
          return (
            <g transform="translate(0, -14)">
              <rect x="25" y="36" width="46" height="12" rx="5.5" fill={accent} fillOpacity="0.65" stroke="#f8fafc" strokeWidth="1.8" />
              <line x1="30" y1="39" x2="43" y2="39" stroke="#ffffff" strokeWidth="1.5" opacity="0.8" strokeLinecap="round" />
            </g>
          );
        case 'sleep_mask':
          return (
            <g transform="translate(0, -15)">
              <path d="M 27 38 Q 48 35 69 38 L 68 46 Q 55 48 48 44 Q 41 48 28 46 Z" fill="#a5b4fc" stroke="#4338ca" strokeWidth="1.6" />
              <path d="M 34 42 Q 37 40 40 42" fill="none" stroke="#312e81" strokeWidth="1.4" strokeLinecap="round" />
              <path d="M 56 42 Q 59 40 62 42" fill="none" stroke="#312e81" strokeWidth="1.4" strokeLinecap="round" />
            </g>
          );
        default:
          return null;
      }
    };

    return (
      <g id="costumeFaceLayer">
        {renderEyes()}
        {renderBrows()}
        {renderCheeks()}
        {renderMouth()}
        {renderEyewear()}
      </g>
    );
  }
);
MascotCostumeFaceLayer.displayName = 'MascotCostumeFaceLayer';
