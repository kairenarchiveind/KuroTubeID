import React from 'react';
import { MascotCostumeDef } from './costumeCatalog';

interface MascotCostumeItemLayerProps {
  costume: MascotCostumeDef;
}

export const MascotCostumeItemLayer: React.FC<MascotCostumeItemLayerProps> = React.memo(({ costume }) => {
  const { headgear, neckwear, heldProp, palette } = costume;
  const p = palette.primary;
  const s = palette.secondary;
  const a = palette.accent;

  const renderHeadgear = () => {
    switch (headgear) {
      case 'none':
        return null;
      case 'sailor_cap':
        return (
          <g transform="translate(0, -3)">
            <path d="M 27 25 Q 48 11 69 25 L 72 30 Q 48 34 24 30 Z" fill={p} stroke="#1e3a8a" strokeWidth="1.9" strokeLinejoin="round" />
            <path d="M 25 27 Q 48 31 71 27 L 70 30 Q 48 34 26 30 Z" fill={s} />
            <circle cx="48" cy="21" r="2.2" fill={a} stroke="#1e3a8a" strokeWidth="1" />
          </g>
        );
      case 'sakura_bow':
        return (
          <g transform="translate(56, 17) rotate(-14)">
            <path d="M 0 5 L -9 -2 Q -12 5 -9 12 Z" fill={p} stroke={s} strokeWidth="1.4" />
            <path d="M 0 5 L 9 -2 Q 12 5 9 12 Z" fill={p} stroke={s} strokeWidth="1.4" />
            <circle cx="0" cy="5" r="3.2" fill={a} stroke={s} strokeWidth="1.4" />
          </g>
        );
      case 'oni_mask':
        return (
          <g transform="translate(55, 8) rotate(12)">
            <ellipse cx="10" cy="13" rx="11" ry="12" fill={p} stroke="#881337" strokeWidth="1.6" />
            <polygon points="3,4 0,-3 7,2" fill={s} stroke="#881337" strokeWidth="1.2" />
            <polygon points="17,4 20,-3 13,2" fill={s} stroke="#881337" strokeWidth="1.2" />
            <circle cx="6.5" cy="12" r="2" fill="#111827" />
            <circle cx="13.5" cy="12" r="2" fill="#111827" />
            <path d="M 5 18 Q 10 21 15 18" fill="none" stroke={s} strokeWidth="1.8" strokeLinecap="round" />
          </g>
        );
      case 'crown_aurora':
        return (
          <g transform="translate(0, -4)">
            <polygon points="32,27 35,12 43,20 48,9 53,20 61,12 64,27" fill={p} stroke={s} strokeWidth="1.6" strokeLinejoin="round" />
            <circle cx="48" cy="21" r="2.6" fill={a} stroke="#ffffff" strokeWidth="0.9" />
            <circle cx="38" cy="22" r="1.8" fill="#f43f5e" />
            <circle cx="58" cy="22" r="1.8" fill="#34d399" />
          </g>
        );
      case 'sweat_band':
        return (
          <g>
            <path d="M 24 27 Q 48 23 72 27 L 71 32 Q 48 28 25 32 Z" fill={p} stroke="#0f172a" strokeWidth="1.3" />
            <path d="M 25 29 Q 48 25 71 29" fill="none" stroke={s} strokeWidth="1.6" />
          </g>
        );
      case 'basket_band':
        return (
          <g>
            <path d="M 24 27 Q 48 23 72 27 L 71 32 Q 48 28 25 32 Z" fill={p} stroke="#0f172a" strokeWidth="1.3" />
            <circle cx="48" cy="28" r="3" fill="#f97316" stroke="#7c2d12" strokeWidth="0.9" />
          </g>
        );
      case 'karate_hachimaki':
        return (
          <g>
            <path d="M 24 27 Q 48 23 72 27 L 71 32 Q 48 28 25 32 Z" fill="#ffffff" stroke="#0f172a" strokeWidth="1.3" />
            <circle cx="48" cy="27.5" r="2.8" fill="#ef4444" />
            <path d="M 71 29 L 79 25 M 71 31 L 80 32" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        );
      case 'taiko_band':
        return (
          <g>
            <path d="M 24 26.5 Q 48 22.5 72 26.5 L 71 32 Q 48 28 25 32 Z" fill={p} stroke="#0f172a" strokeWidth="1.3" />
            <circle cx="38" cy="27.5" r="1.5" fill={a} />
            <circle cx="48" cy="27" r="1.8" fill={s} />
            <circle cx="58" cy="27.5" r="1.5" fill={a} />
            <path d="M 71 29 L 80 24 M 71 31 L 79 34" stroke={p} strokeWidth="2.5" strokeLinecap="round" />
          </g>
        );
      case 'sushi_band':
        return (
          <g>
            <path d="M 24 26 Q 48 21 72 26 L 71 32 Q 48 28 25 32 Z" fill={p} stroke="#0f172a" strokeWidth="1.3" />
            <circle cx="29" cy="27" r="2.6" fill={a} stroke="#0f172a" strokeWidth="0.9" />
            <line x1="37" y1="27" x2="62" y2="27" stroke={s} strokeWidth="1.4" strokeDasharray="3 2" />
          </g>
        );
      case 'keeper_cap':
        return (
          <g>
            <path d="M 26 26 Q 48 10 70 26 Z" fill={p} stroke="#0f172a" strokeWidth="1.6" strokeLinejoin="round" />
            <path d="M 26 25 Q 48 21 71 25 L 78 28 Q 52 30 25 27 Z" fill={a} stroke="#0f172a" strokeWidth="1.4" />
            <rect x="44" y="16" width="8" height="6" rx="2" fill={s} />
          </g>
        );
      case 'baseball_cap':
        return (
          <g>
            <path d="M 26 26 Q 48 9 70 26 Z" fill={p} stroke="#0f172a" strokeWidth="1.6" />
            <path d="M 48 11 V 25" stroke={s} strokeWidth="1.2" />
            <path d="M 26 25 Q 48 21 71 25 L 77 28 Q 52 29 25 27 Z" fill={s === '#ffffff' ? p : s} stroke="#0f172a" strokeWidth="1.4" />
            <polygon points="48,16 51,21 45,21" fill={a} />
          </g>
        );
      case 'barista_cap':
        return (
          <g>
            <rect x="30" y="14" width="36" height="11" rx="3" fill={p} stroke="#451a03" strokeWidth="1.5" />
            <path d="M 28 25 H 74 L 77 27.5 Q 50 29 27 27 Z" fill={s} stroke="#451a03" strokeWidth="1.3" />
            <ellipse cx="48" cy="19.5" rx="3.2" ry="2.1" fill={a} />
          </g>
        );
      case 'tennis_visor':
        return (
          <g>
            <path d="M 24 26 Q 48 22 72 26" fill="none" stroke={p} strokeWidth="3.4" strokeLinecap="round" />
            <path d="M 26 25 Q 48 21 71 25 L 77 28 Q 52 29 25 27 Z" fill={a} stroke="#0f172a" strokeWidth="1.3" strokeLinejoin="round" />
          </g>
        );
      case 'boxing_headgear':
        return (
          <g>
            <path d="M 22 33 Q 22 14 48 14 Q 74 14 74 33 L 70 34 Q 68 22 48 22 Q 28 22 26 34 Z" fill={p} stroke="#111827" strokeWidth="1.6" />
            <rect x="43" y="15" width="10" height="5" rx="2" fill={s} />
          </g>
        );
      case 'swim_cap':
        return (
          <g>
            <path d="M 24 29 Q 48 11 72 29 Q 48 25 24 29 Z" fill={p} stroke={s} strokeWidth="1.6" />
            <path d="M 35 19 Q 48 15 61 19" fill="none" stroke={a} strokeWidth="1.8" strokeLinecap="round" />
          </g>
        );
      case 'cycling_helmet':
        return (
          <g>
            <path d="M 23 28 Q 48 8 73 27 Q 48 25 23 28 Z" fill={p} stroke="#0f172a" strokeWidth="1.7" />
            <path d="M 34 21 L 41 15 M 48 20 L 48 13 M 62 21 L 55 15" stroke={a} strokeWidth="2.2" strokeLinecap="round" />
          </g>
        );
      case 'skate_helmet':
        return (
          <g>
            <path d="M 23 30 Q 25 11 48 11 Q 71 11 73 30 Q 48 26 23 30 Z" fill={p} stroke="#0f172a" strokeWidth="1.7" />
            <circle cx="38" cy="19" r="1.8" fill={s} />
            <circle cx="48" cy="17" r="1.8" fill={a} />
            <circle cx="58" cy="19" r="1.8" fill={s} />
          </g>
        );
      case 'f1_helmet':
        return (
          <g>
            <path d="M 21 34 Q 21 10 48 10 Q 75 10 75 34 L 71 34 Q 71 19 48 19 Q 25 19 25 34 Z" fill={p} stroke={s === '#ffffff' ? '#1e293b' : s} strokeWidth="1.8" />
            <path d="M 30 22 H 66" stroke={a} strokeWidth="3.5" strokeLinecap="round" />
            <rect x="44" y="11" width="8" height="4" rx="2" fill={s} />
          </g>
        );
      case 'astro_helmet':
        return (
          <g>
            <circle cx="48" cy="36" r="28" fill={a} fillOpacity="0.16" stroke={s === '#ffffff' ? '#e2e8f0' : s} strokeWidth="2" />
            <path d="M 26 20 Q 38 11 56 14" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
          </g>
        );
      case 'chef_toque':
        return (
          <g>
            <path d="M 30 27 L 28 16 Q 26 7 37 10 Q 48 4 59 10 Q 70 7 68 16 L 66 27 Z" fill="#ffffff" stroke="#334155" strokeWidth="1.7" strokeLinejoin="round" />
            <rect x="30" y="24" width="36" height="4.5" rx="1.5" fill="#f1f5f9" stroke="#334155" strokeWidth="1.3" />
          </g>
        );
      case 'detective_deerstalker':
        return (
          <g>
            <path d="M 25 26 Q 48 11 71 26 Z" fill={p} stroke="#451a03" strokeWidth="1.6" />
            <path d="M 20 27 Q 48 22 76 27 Q 48 30 20 27 Z" fill={s} stroke="#451a03" strokeWidth="1.4" />
            <rect x="44" y="13" width="8" height="3.5" rx="1.5" fill={a} />
          </g>
        );
      case 'doctor_mirror':
        return (
          <g>
            <path d="M 25 26 Q 48 23 71 26" fill="none" stroke="#1e293b" strokeWidth="2.8" strokeLinecap="round" />
            <circle cx="48" cy="23" r="6.2" fill="#e2e8f0" stroke="#334155" strokeWidth="1.6" />
            <circle cx="48" cy="23" r="2.2" fill="#38bdf8" />
          </g>
        );
      case 'fire_helmet':
        return (
          <g>
            <path d="M 25 26 Q 48 9 71 26 Z" fill={p} stroke="#450a0a" strokeWidth="1.6" />
            <path d="M 20 27 Q 48 30 76 27" fill="none" stroke={s} strokeWidth="3.2" strokeLinecap="round" />
            <polygon points="48,12 52,18 48,23 44,18" fill={a} />
          </g>
        );
      case 'Hardhat':
        return (
          <g>
            <path d="M 26 26 Q 48 10 70 26 Z" fill={p} stroke="#422006" strokeWidth="1.6" />
            <path d="M 44 12 V 25 M 52 12 V 25" stroke={s} strokeWidth="1.6" />
            <path d="M 22 26 H 74" stroke={p} strokeWidth="3" strokeLinecap="round" />
          </g>
        );
      case 'police_cap':
        return (
          <g>
            <path d="M 24 23 L 31 12 H 65 L 72 23 Z" fill={p} stroke="#0f172a" strokeWidth="1.6" strokeLinejoin="round" />
            <path d="M 25 24 Q 48 29 71 24" fill="none" stroke="#111827" strokeWidth="3" strokeLinecap="round" />
            <polygon points="48,14 52,18 48,22 44,18" fill={s} />
          </g>
        );
      case 'pilot_cap':
        return (
          <g>
            <path d="M 23 23 L 30 11 H 66 L 73 23 Z" fill={p} stroke="#0f172a" strokeWidth="1.6" strokeLinejoin="round" />
            <path d="M 25 24 Q 48 29 71 24" fill="none" stroke="#111827" strokeWidth="2.8" strokeLinecap="round" />
            <path d="M 38 17 L 48 20 L 58 17 L 48 15 Z" fill={a} />
          </g>
        );
      case 'grad_cap':
        return (
          <g>
            <rect x="33" y="21" width="30" height="6" rx="1.5" fill={p} stroke="#0f172a" strokeWidth="1.4" />
            <polygon points="48,9 72,17 48,24 24,17" fill={p} stroke="#334155" strokeWidth="1.5" strokeLinejoin="round" />
            <path d="M 69 17.5 L 71 28" stroke={s} strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="71" cy="28.5" r="1.8" fill={s} />
          </g>
        );
      case 'artist_beret':
      case 'strawberry_beret':
      case 'star_beret':
        return (
          <g transform="rotate(-8 48 22)">
            <path d="M 24 25 Q 25 11 49 11 Q 73 11 71 25 Q 48 28 24 25 Z" fill={p} stroke="#0f172a" strokeWidth="1.6" />
            <line x1="48" y1="8.5" x2="49" y2="12" stroke="#0f172a" strokeWidth="2.2" strokeLinecap="round" />
            {headgear === 'star_beret' && (
              <polygon points="48,15 49.5,18.5 53,19 50.2,21.2 51,24.5 48,22.5 45,24.5 45.8,21.2 43,19 46.5,18.5" fill={s} />
            )}
            {headgear === 'strawberry_beret' && (
              <circle cx="56" cy="18" r="2.3" fill="#ef4444" stroke="#16a34a" strokeWidth="1.1" />
            )}
          </g>
        );
      case 'wizard_hat':
        return (
          <g>
            <ellipse cx="48" cy="26.5" rx="27" ry="4.4" fill={p} stroke="#0f172a" strokeWidth="1.5" />
            <path d="M 32 25 Q 44 12 56 4 Q 53 16 64 25 Z" fill={p} stroke="#0f172a" strokeWidth="1.6" strokeLinejoin="round" />
            <path d="M 34 22 Q 48 24.5 62 22" fill="none" stroke={s} strokeWidth="2.4" />
            <polygon points="47,12 48.5,15.5 52,16 49,18 49.8,21 47,19 44.2,21 45,18 42,16 45.5,15.5" fill={a} />
          </g>
        );
      case 'witch_hat':
        return (
          <g>
            <ellipse cx="48" cy="26.5" rx="30" ry="4.8" fill={p} stroke="#0f172a" strokeWidth="1.5" />
            <path d="M 32 25 L 47 6 L 64 25 Z" fill={p} stroke="#0f172a" strokeWidth="1.6" strokeLinejoin="round" />
            <path d="M 34 22 Q 48 24.5 62 22" fill="none" stroke={a} strokeWidth="2.8" />
            <rect x="44.5" y="19.5" width="7" height="5" rx="1" fill="none" stroke={s} strokeWidth="1.5" />
          </g>
        );
      case 'knight_helm':
        return (
          <g>
            <path d="M 25 28 Q 27 11 48 11 Q 69 11 71 28 Z" fill={p} stroke="#334155" strokeWidth="1.8" />
            <path d="M 48 5 L 55 12 L 48 15 Z" fill={s} />
            <rect x="46" y="13" width="4" height="14" rx="1.5" fill={a} />
          </g>
        );
      case 'elven_circlet':
        return (
          <g>
            <path d="M 26 26 Q 48 21 70 26" fill="none" stroke={s} strokeWidth="2.2" strokeLinecap="round" />
            <path d="M 32 23 Q 27 17 34 15 Q 37 19 34 23 Z" fill={a} />
            <path d="M 64 23 Q 69 17 62 15 Q 59 19 62 23 Z" fill={a} />
            <circle cx="48" cy="22" r="2.6" fill={p} stroke={s} strokeWidth="1.1" />
          </g>
        );
      case 'idol_tiara':
        return (
          <g>
            <path d="M 26 26 Q 48 21 70 26" fill="none" stroke={s} strokeWidth="2.2" strokeLinecap="round" />
            <polygon points="48,12 52,21 48,25 44,21" fill={a} stroke="#ffffff" strokeWidth="1" />
            <polygon points="35,17 38,22 35,24 32,22" fill={p} />
            <polygon points="61,17 64,22 61,24 58,22" fill={p} />
          </g>
        );
      case 'viking_horns':
        return (
          <g>
            <path d="M 27 25 Q 48 13 69 25 Z" fill={p} stroke="#1e293b" strokeWidth="1.6" />
            <path d="M 28 21 Q 17 17 19 8 Q 25 14 31 18 Z" fill="#fef3c7" stroke="#78350f" strokeWidth="1.4" />
            <path d="M 68 21 Q 79 17 77 8 Q 71 14 65 18 Z" fill="#fef3c7" stroke="#78350f" strokeWidth="1.4" />
          </g>
        );
      case 'angel_halo':
        return (
          <ellipse cx="48" cy="11" rx="17" ry="4.2" fill="none" stroke={p} strokeWidth="2.6" />
        );
      case 'demon_horns':
        return (
          <g>
            <path d="M 32 23 Q 25 13 30 7 Q 34 15 38 21 Z" fill={p} stroke="#4c0519" strokeWidth="1.4" />
            <path d="M 64 23 Q 71 13 66 7 Q 62 15 58 21 Z" fill={p} stroke="#4c0519" strokeWidth="1.4" />
          </g>
        );
      case 'jester_hat':
        return (
          <g>
            <path d="M 32 24 Q 20 14 20 8 Q 31 13 42 20 Z" fill={p} stroke="#111827" strokeWidth="1.4" />
            <path d="M 64 24 Q 76 14 76 8 Q 65 13 54 20 Z" fill={a} stroke="#111827" strokeWidth="1.4" />
            <circle cx="20" cy="8" r="2.6" fill={s} />
            <circle cx="76" cy="8" r="2.6" fill={s} />
          </g>
        );
      case 'nekomimi_ears':
        return (
          <g>
            <polygon points="27,25 23,10 38,18" fill={p} stroke="#0f172a" strokeWidth="1.5" strokeLinejoin="round" />
            <polygon points="28,22 26,13 35,18" fill={s} />
            <polygon points="69,25 73,10 58,18" fill={p} stroke="#0f172a" strokeWidth="1.5" strokeLinejoin="round" />
            <polygon points="68,22 70,13 61,18" fill={s} />
          </g>
        );
      case 'fox_ears':
        return (
          <g>
            <polygon points="26,25 19,5 40,17" fill={p} stroke="#0f172a" strokeWidth="1.5" strokeLinejoin="round" />
            <polygon points="27,22 23,9 36,17" fill={a} />
            <polygon points="70,25 77,5 56,17" fill={p} stroke="#0f172a" strokeWidth="1.5" strokeLinejoin="round" />
            <polygon points="69,22 73,9 60,17" fill={a} />
          </g>
        );
      case 'shiba_hood':
        return (
          <g>
            <polygon points="27,25 24,11 39,18" fill={p} stroke="#78350f" strokeWidth="1.5" strokeLinejoin="round" />
            <polygon points="69,25 72,11 57,18" fill={p} stroke="#78350f" strokeWidth="1.5" strokeLinejoin="round" />
            <circle cx="37" cy="22" r="2.2" fill="#fef3c7" />
            <circle cx="59" cy="22" r="2.2" fill="#fef3c7" />
          </g>
        );
      case 'usagi_ears':
        return (
          <g>
            <ellipse cx="34" cy="13" rx="4.6" ry="11" transform="rotate(-14 34 13)" fill={p} stroke="#9d174d" strokeWidth="1.4" />
            <ellipse cx="34" cy="13" rx="2.2" ry="7" transform="rotate(-14 34 13)" fill="#ffffff" />
            <ellipse cx="62" cy="13" rx="4.6" ry="11" transform="rotate(14 62 13)" fill={p} stroke="#9d174d" strokeWidth="1.4" />
            <ellipse cx="62" cy="13" rx="2.2" ry="7" transform="rotate(14 62 13)" fill="#ffffff" />
          </g>
        );
      case 'panda_hood':
        return (
          <g>
            <circle cx="29" cy="17" r="6" fill={s} stroke="#0f172a" strokeWidth="1.4" />
            <circle cx="29" cy="17" r="2.6" fill="#334155" />
            <circle cx="67" cy="17" r="6" fill={s} stroke="#0f172a" strokeWidth="1.4" />
            <circle cx="67" cy="17" r="2.6" fill="#334155" />
          </g>
        );
      case 'bear_hood':
        return (
          <g>
            <circle cx="29" cy="17" r="6" fill={p} stroke="#451a03" strokeWidth="1.4" />
            <circle cx="29" cy="17" r="2.8" fill={a} />
            <circle cx="67" cy="17" r="6" fill={p} stroke="#451a03" strokeWidth="1.4" />
            <circle cx="67" cy="17" r="2.8" fill={a} />
          </g>
        );
      case 'frog_hood':
        return (
          <g>
            <circle cx="33" cy="17" r="5.8" fill={p} stroke="#14532d" strokeWidth="1.5" />
            <circle cx="33" cy="17" r="2.5" fill="#ffffff" />
            <circle cx="33" cy="17" r="1.2" fill="#111827" />
            <circle cx="63" cy="17" r="5.8" fill={p} stroke="#14532d" strokeWidth="1.5" />
            <circle cx="63" cy="17" r="2.5" fill="#ffffff" />
            <circle cx="63" cy="17" r="1.2" fill="#111827" />
          </g>
        );
      case 'dino_hood':
        return (
          <g>
            <polygon points="34,21 38,10 43,19" fill={a} stroke="#0f172a" strokeWidth="1.2" />
            <polygon points="44,19 48,7 52,19" fill={p} stroke="#0f172a" strokeWidth="1.2" />
            <polygon points="53,19 58,10 62,21" fill={a} stroke="#0f172a" strokeWidth="1.2" />
          </g>
        );
      case 'penguin_hood':
        return (
          <g>
            <path d="M 27 25 Q 48 11 69 25 Q 48 22 27 25 Z" fill={p} stroke="#0f172a" strokeWidth="1.5" />
            <polygon points="44,21 52,21 48,25" fill={a} />
          </g>
        );
      case 'bee_antennae':
        return (
          <g>
            <path d="M 38 22 Q 34 11 31 9" fill="none" stroke="#111827" strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="31" cy="9" r="3" fill={p} stroke="#111827" strokeWidth="1.1" />
            <path d="M 58 22 Q 62 11 65 9" fill="none" stroke="#111827" strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="65" cy="9" r="3" fill={p} stroke="#111827" strokeWidth="1.1" />
          </g>
        );
      case 'antenna_bot':
        return (
          <g>
            <line x1="48" y1="22" x2="48" y2="8" stroke={s} strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="48" cy="7" r="3.4" fill={a} stroke="#0f172a" strokeWidth="1.1" />
            <path d="M 41 6 Q 48 2 55 6" fill="none" stroke={a} strokeWidth="1.3" strokeLinecap="round" />
          </g>
        );
      case 'unicorn_horn':
        return (
          <g>
            <polygon points="44,22 48,5 52,22" fill={p} stroke="#7e22ce" strokeWidth="1.3" strokeLinejoin="round" />
            <line x1="45.5" y1="17" x2="50.5" y2="15" stroke={a} strokeWidth="1.2" />
            <line x1="46.5" y1="12" x2="49.5" y2="10.5" stroke={a} strokeWidth="1.2" />
          </g>
        );
      case 'rgb_headset':
        return (
          <g>
            <path d="M 21 36 Q 21 12 48 12 Q 75 12 75 36" fill="none" stroke={s} strokeWidth="3" strokeLinecap="round" />
            <rect x="15.5" y="33" width="6.5" height="14" rx="3" fill={p} stroke={a} strokeWidth="1.6" />
            <rect x="74" y="33" width="6.5" height="14" rx="3" fill={p} stroke={a} strokeWidth="1.6" />
            <path d="M 20 45 Q 25 54 34 55" fill="none" stroke={a} strokeWidth="1.6" strokeLinecap="round" />
          </g>
        );
      case 'dj_cans':
        return (
          <g>
            <path d="M 21 35 Q 21 11 48 11 Q 75 11 75 35" fill="none" stroke={p} strokeWidth="3.6" strokeLinecap="round" />
            <circle cx="18" cy="40" r="6" fill={p} stroke={s} strokeWidth="1.5" />
            <circle cx="78" cy="40" r="6" fill={p} stroke={s} strokeWidth="1.5" />
            <circle cx="18" cy="40" r="2.4" fill={a} />
            <circle cx="78" cy="40" r="2.4" fill={a} />
          </g>
        );
      case 'mecha_crest':
        return (
          <g>
            <polygon points="48,18 27,8 37,22 48,22 59,22 69,8" fill={a} stroke="#1e3a8a" strokeWidth="1.4" strokeLinejoin="round" />
            <circle cx="48" cy="19" r="2.6" fill="#ef4444" stroke="#ffffff" strokeWidth="0.9" />
          </g>
        );
      case 'holo_halo':
        return (
          <g>
            <ellipse cx="48" cy="12" rx="19" ry="4" fill="none" stroke={p} strokeWidth="1.8" strokeDasharray="4 2" />
            <circle cx="29" cy="12" r="2" fill={s} />
            <circle cx="67" cy="12" r="2" fill={s} />
          </g>
        );
      case 'kabuto_crest':
        return (
          <g>
            <path d="M 24 27 Q 48 12 72 27 Z" fill={p} stroke="#111827" strokeWidth="1.6" />
            <path d="M 36 16 Q 48 22 60 16 L 54 11 Q 48 17 42 11 Z" fill={s} stroke="#78350f" strokeWidth="1" />
          </g>
        );
      case 'shinobi_plate':
        return (
          <g>
            <path d="M 24 26 Q 48 23 72 26 L 71 31 Q 48 28 25 31 Z" fill={p} />
            <rect x="38" y="24" width="20" height="6.5" rx="1.5" fill={s} stroke="#0f172a" strokeWidth="1.2" />
            <circle cx="48" cy="27.2" r="1.5" fill={a} />
          </g>
        );
      case 'straw_kasa':
        return (
          <polygon points="48,8 82,25 14,25" fill={p} stroke={s} strokeWidth="1.6" strokeLinejoin="round" />
        );
      case 'rock_spiky_clip':
        return (
          <g>
            <polygon points="40,21 44,10 48,19 53,9 57,21" fill={p} stroke={a} strokeWidth="1.3" strokeLinejoin="round" />
          </g>
        );
      case 'conductor_hat':
        return (
          <g>
            <rect x="33" y="10" width="30" height="14" rx="2" fill={p} stroke="#0f172a" strokeWidth="1.5" />
            <rect x="26" y="23" width="44" height="3.8" rx="1.8" fill={p} stroke="#0f172a" strokeWidth="1.3" />
            <rect x="33" y="20" width="30" height="3" fill={s} />
          </g>
        );
      case 'maiko_kanzashi':
        return (
          <g transform="translate(60, 14)">
            <circle cx="0" cy="4" r="3.5" fill={p} />
            <circle cx="6" cy="7" r="3" fill={s} />
            <circle cx="3" cy="11" r="2.6" fill={a} />
            <line x1="6" y1="9" x2="9" y2="19" stroke={p} strokeWidth="1.4" strokeLinecap="round" />
          </g>
        );
      case 'santa_hat':
        return (
          <g>
            <path d="M 27 25 Q 44 6 69 17 Q 65 24 62 25 Z" fill={p} stroke="#7f1d1d" strokeWidth="1.4" />
            <rect x="25" y="23" width="44" height="5.5" rx="2.7" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
            <circle cx="71" cy="17" r="4" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
          </g>
        );
      case 'pumpkin_stem':
        return (
          <g>
            <path d="M 27 25 Q 48 11 69 25 Z" fill={p} stroke="#9a3412" strokeWidth="1.5" />
            <path d="M 46 15 Q 48 8 53 9" fill="none" stroke="#16a34a" strokeWidth="3.2" strokeLinecap="round" />
          </g>
        );
      case 'pirate_tricorne':
        return (
          <g>
            <path d="M 22 25 Q 48 9 74 25 Q 58 29 48 25 Q 38 29 22 25 Z" fill={p} stroke={a} strokeWidth="1.5" strokeLinejoin="round" />
            <circle cx="48" cy="18" r="2.6" fill={a} />
          </g>
        );
      case 'safari_pith':
        return (
          <g>
            <path d="M 27 24 Q 48 8 69 24 Z" fill={p} stroke="#78350f" strokeWidth="1.5" />
            <ellipse cx="48" cy="24" rx="26" ry="3.8" fill={p} stroke="#78350f" strokeWidth="1.4" />
            <line x1="28" y1="22.5" x2="68" y2="22.5" stroke={s} strokeWidth="2.2" />
          </g>
        );
      case 'cowboy_hat':
        return (
          <g>
            <path d="M 32 24 L 37 11 Q 48 15 59 11 L 64 24 Z" fill={p} stroke="#451a03" strokeWidth="1.5" />
            <path d="M 18 21 Q 32 29 48 25 Q 64 29 78 21 Q 74 28 48 28 Q 22 28 18 21 Z" fill={p} stroke="#451a03" strokeWidth="1.5" />
            <path d="M 32 22.5 H 64" stroke={a} strokeWidth="2.4" />
          </g>
        );
      case 'scuba_mask':
        return (
          <g>
            <rect x="71" y="13" width="4.5" height="24" rx="2" fill={s} stroke="#0f172a" strokeWidth="1.2" />
            <circle cx="73.2" cy="12" r="2.2" fill={a} />
          </g>
        );
      case 'explorer_hood':
        return (
          <g>
            <path d="M 25 27 Q 36 10 48 7 Q 60 10 71 27 Z" fill={p} stroke="#0f172a" strokeWidth="1.5" />
            <path d="M 30 24 Q 48 27 66 24" fill="none" stroke={a} strokeWidth="2.2" />
          </g>
        );
      case 'winter_beanie':
        return (
          <g>
            <path d="M 25 26 Q 48 9 71 26 Z" fill={p} stroke="#0f172a" strokeWidth="1.5" />
            <rect x="24" y="23" width="48" height="5" rx="2.5" fill={s} stroke="#0f172a" strokeWidth="1.2" />
            <circle cx="48" cy="10.5" r="3.8" fill={s} stroke="#0f172a" strokeWidth="1" />
          </g>
        );
      case 'flower_crown':
        return (
          <g>
            <path d="M 27 25 Q 48 21 69 25" fill="none" stroke={s} strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="33" cy="23.5" r="3.1" fill={p} />
            <circle cx="48" cy="22" r="3.4" fill={a} />
            <circle cx="63" cy="23.5" r="3.1" fill={p} />
          </g>
        );
      case 'leaf_sprout':
        return (
          <g>
            <path d="M 48 22 Q 48 13 43 10" fill="none" stroke="#16a34a" strokeWidth="2" strokeLinecap="round" />
            <ellipse cx="42" cy="10" rx="5" ry="2.8" transform="rotate(-25 42 10)" fill="#4ade80" stroke="#15803d" strokeWidth="1" />
            <ellipse cx="52" cy="11" rx="4.5" ry="2.4" transform="rotate(20 52 11)" fill="#86efac" stroke="#15803d" strokeWidth="1" />
          </g>
        );
      case 'towel_onsen':
        return (
          <g>
            <rect x="33" y="16" width="30" height="8" rx="3" fill={p} stroke="#64748b" strokeWidth="1.3" />
            <line x1="36" y1="20" x2="60" y2="20" stroke={s} strokeWidth="1.2" />
          </g>
        );
      case 'ramen_bowl_hat':
        return (
          <g>
            <path d="M 33 15 H 63 Q 60 25 48 25 Q 36 25 33 15 Z" fill={p} stroke="#7f1d1d" strokeWidth="1.4" />
            <ellipse cx="48" cy="15" rx="15" ry="3" fill={s} stroke="#b45309" strokeWidth="1.1" />
            <line x1="53" y1="9" x2="66" y2="15" stroke="#78350f" strokeWidth="1.6" strokeLinecap="round" />
          </g>
        );
      case 'boba_cap':
        return (
          <g>
            <polygon points="38,13 58,13 55,25 41,25" fill={s} stroke="#78350f" strokeWidth="1.3" strokeLinejoin="round" />
            <rect x="36" y="11" width="24" height="3" rx="1.5" fill={p} />
            <line x1="48" y1="5" x2="48" y2="12" stroke="#111827" strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="45" cy="21" r="1.3" fill={a} />
            <circle cx="51" cy="21" r="1.3" fill={a} />
          </g>
        );
      case 'pastry_ribbon':
        return (
          <g>
            <path d="M 33 17 L 48 22 L 63 17 L 59 25 H 37 Z" fill={p} stroke="#9d174d" strokeWidth="1.3" />
            <circle cx="48" cy="17" r="3" fill={a} />
          </g>
        );
      default:
        return null;
    }
  };

  const renderNeckwear = () => {
    switch (neckwear) {
      case 'none':
        return null;
      case 'sailor_kerchief':
        return (
          <g>
            <path d="M 30 58 Q 48 66 66 58 L 64 66 H 32 Z" fill={p} stroke="#0f172a" strokeWidth="1.2" />
            <path d="M 45 64 L 51 64 L 49 74 L 44 72 Z" fill={a} stroke="#0f172a" strokeWidth="1" />
          </g>
        );
      case 'hero_scarf':
        return (
          <g>
            <path d="M 30 58 Q 48 66 66 58 L 63 65 Q 48 70 33 65 Z" fill={p} stroke="#0f172a" strokeWidth="1.2" />
            <path d="M 62 61 L 78 68 L 71 74 L 58 66 Z" fill={p} stroke={a} strokeWidth="1.1" />
          </g>
        );
      case 'chef_scarf':
        return (
          <g>
            <path d="M 33 59 Q 48 65 63 59 L 59 66 Q 48 69 37 66 Z" fill={p} stroke="#0f172a" strokeWidth="1.2" />
            <circle cx="48" cy="64" r="2.4" fill={a} stroke="#0f172a" strokeWidth="0.9" />
          </g>
        );
      case 'scarf_cozy':
        return (
          <g>
            <rect x="30" y="59" width="36" height="7" rx="3.5" fill={p} stroke="#0f172a" strokeWidth="1.2" />
            <rect x="35" y="65" width="7" height="10" rx="2" fill={s} stroke="#0f172a" strokeWidth="1" />
            <line x1="36" y1="60" x2="36" y2="65" stroke={a} strokeWidth="1.8" />
            <line x1="56" y1="60" x2="56" y2="65" stroke={a} strokeWidth="1.8" />
          </g>
        );
      case 'jersey_collar':
        return (
          <g>
            <path d="M 32 60 L 48 70 L 64 60 L 61 67 L 48 74 L 35 67 Z" fill={p} stroke="#0f172a" strokeWidth="1.2" />
            <path d="M 36 62 L 48 70 L 60 62" fill="none" stroke={s} strokeWidth="2" />
          </g>
        );
      case 'referee_stripes':
        return (
          <g>
            <path d="M 32 60 H 64 L 66 72 H 30 Z" fill="#ffffff" stroke="#0f172a" strokeWidth="1.2" />
            <line x1="37" y1="60" x2="37" y2="72" stroke="#111827" strokeWidth="2.4" />
            <line x1="48" y1="60" x2="48" y2="72" stroke="#111827" strokeWidth="2.4" />
            <line x1="59" y1="60" x2="59" y2="72" stroke="#111827" strokeWidth="2.4" />
          </g>
        );
      case 'kimono_eri':
        return (
          <g>
            <path d="M 33 59 L 48 69 L 63 59 L 60 66 L 48 73 L 36 66 Z" fill={p} stroke="#0f172a" strokeWidth="1.2" strokeLinejoin="round" />
            <path d="M 39 62 L 48 69 L 57 62" fill="none" stroke={s} strokeWidth="2.2" />
          </g>
        );
      case 'tux_bowtie':
        return (
          <g transform="translate(48, 63.5)">
            <polygon points="0,0 -8,-4 -8,4" fill={p} stroke="#0f172a" strokeWidth="1.1" />
            <polygon points="0,0 8,-4 8,4" fill={p} stroke="#0f172a" strokeWidth="1.1" />
            <circle cx="0" cy="0" r="2.2" fill={a} />
          </g>
        );
      case 'idol_ribbon':
        return (
          <g transform="translate(48, 63.5)">
            <polygon points="0,0 -9,-5 -9,3" fill={p} stroke={s} strokeWidth="1.1" />
            <polygon points="0,0 9,-5 9,3" fill={p} stroke={s} strokeWidth="1.1" />
            <path d="M -2 2 L -6 10 L -1 8 Z" fill={s} />
            <path d="M 2 2 L 6 10 L 1 8 Z" fill={s} />
            <polygon points="0,-2.5 2.5,0 0,2.5 -2.5,0" fill={a} />
          </g>
        );
      case 'red_tie':
        return (
          <g>
            <polygon points="45,59 51,59 50,64 46,64" fill={p} stroke="#0f172a" strokeWidth="1" />
            <polygon points="46,64 50,64 52,74 48,77 44,74" fill={p} stroke="#0f172a" strokeWidth="1.1" />
          </g>
        );
      case 'stethoscope':
        return (
          <g fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round">
            <path d="M 33 58 Q 33 70 48 70 Q 63 70 63 58" />
            <circle cx="48" cy="72" r="2.8" fill={s} stroke="#334155" strokeWidth="1.2" />
          </g>
        );
      case 'cape_clasp':
        return (
          <g>
            <path d="M 32 61 Q 48 69 64 61" fill="none" stroke={a} strokeWidth="1.8" strokeDasharray="3 2" />
            <circle cx="33" cy="61" r="2.6" fill={p} stroke={a} strokeWidth="1" />
            <circle cx="63" cy="61" r="2.6" fill={p} stroke={a} strokeWidth="1" />
          </g>
        );
      case 'royal_mantle':
        return (
          <g>
            <path d="M 27 59 Q 48 68 69 59 L 70 67 Q 48 75 26 67 Z" fill="#f8fafc" stroke={p} strokeWidth="1.4" />
            <circle cx="35" cy="65" r="1.4" fill="#1e293b" />
            <circle cx="48" cy="67" r="2.2" fill={a} />
            <circle cx="61" cy="65" r="1.4" fill="#1e293b" />
          </g>
        );
      case 'armor_gorget':
        return (
          <g>
            <polygon points="29,59 67,59 62,70 48,74 34,70" fill={p} stroke={s} strokeWidth="1.4" strokeLinejoin="round" />
            <circle cx="36" cy="63" r="1.5" fill={a} />
            <circle cx="60" cy="63" r="1.5" fill={a} />
          </g>
        );
      case 'astro_ring':
        return (
          <g>
            <ellipse cx="48" cy="62" rx="18" ry="4.5" fill="none" stroke={s} strokeWidth="2.8" />
            <circle cx="48" cy="65.5" r="2.5" fill={a} />
          </g>
        );
      case 'cyber_choker':
        return (
          <g>
            <path d="M 32 59 Q 48 66 64 59" fill="none" stroke={p} strokeWidth="3.2" strokeLinecap="round" />
            <rect x="43" y="61.5" width="10" height="4" rx="1.5" fill={a} stroke="#0f172a" strokeWidth="1" />
          </g>
        );
      case 'apron_bib':
        return (
          <g>
            <path d="M 35 61 H 61 L 63 75 Q 48 78 33 75 Z" fill="#ffffff" stroke="#475569" strokeWidth="1.2" />
            <rect x="42" y="66" width="12" height="5.5" rx="1.5" fill={p} opacity="0.85" />
          </g>
        );
      case 'bell_collar':
        return (
          <g>
            <path d="M 33 59 Q 48 66 63 59" fill="none" stroke={s} strokeWidth="2.8" strokeLinecap="round" />
            <circle cx="48" cy="64" r="3.2" fill="#facc15" stroke="#92400e" strokeWidth="1" />
            <circle cx="48" cy="64.8" r="0.9" fill="#451a03" />
          </g>
        );
      case 'hoodie_strings':
        return (
          <g>
            <path d="M 33 59 Q 48 67 63 59" fill="none" stroke={p} strokeWidth="2.8" strokeLinecap="round" />
            <line x1="42" y1="63" x2="42" y2="71" stroke="#f8fafc" strokeWidth="1.6" strokeLinecap="round" />
            <line x1="54" y1="63" x2="54" y2="71" stroke="#f8fafc" strokeWidth="1.6" strokeLinecap="round" />
          </g>
        );
      case 'lei_flowers':
        return (
          <g>
            <circle cx="35" cy="61" r="2.8" fill={p} />
            <circle cx="41.5" cy="64" r="2.8" fill={a} />
            <circle cx="48" cy="65" r="3" fill={s} />
            <circle cx="54.5" cy="64" r="2.8" fill={a} />
            <circle cx="61" cy="61" r="2.8" fill={p} />
          </g>
        );
      default:
        return null;
    }
  };

  const renderHeldProp = () => {
    switch (heldProp) {
      case 'none':
        return null;
      case 'soccer_ball':
        return (
          <g transform="translate(83, 69)">
            <circle cx="0" cy="0" r="8.5" fill="#ffffff" stroke="#0f172a" strokeWidth="1.4" />
            <polygon points="0,-3 2.8,-0.8 1.7,2.4 -1.7,2.4 -2.8,-0.8" fill="#111827" />
            <line x1="0" y1="-3" x2="0" y2="-8" stroke="#111827" strokeWidth="1.1" />
            <line x1="2.8" y1="-0.8" x2="7.5" y2="-2.5" stroke="#111827" strokeWidth="1.1" />
            <line x1="-2.8" y1="-0.8" x2="-7.5" y2="-2.5" stroke="#111827" strokeWidth="1.1" />
          </g>
        );
      case 'keeper_gloves_ball':
        return (
          <g transform="translate(82, 68)">
            <circle cx="0" cy="0" r="7.5" fill="#ffffff" stroke="#0f172a" strokeWidth="1.3" />
            <rect x="-8" y="-3" width="5" height="9" rx="2.5" fill={p} stroke="#0f172a" strokeWidth="1.2" />
          </g>
        );
      case 'basketball':
        return (
          <g transform="translate(83, 69)">
            <circle cx="0" cy="0" r="8.5" fill="#f97316" stroke="#7c2d12" strokeWidth="1.4" />
            <line x1="-8" y1="0" x2="8" y2="0" stroke="#7c2d12" strokeWidth="1.1" />
            <line x1="0" y1="-8" x2="0" y2="8" stroke="#7c2d12" strokeWidth="1.1" />
            <path d="M -5 -6 Q 0 0 -5 6 M 5 -6 Q 0 0 5 6" fill="none" stroke="#7c2d12" strokeWidth="1" />
          </g>
        );
      case 'tennis_racket':
        return (
          <g transform="translate(83, 64) rotate(22)">
            <ellipse cx="0" cy="-6" rx="5.5" ry="7" fill="none" stroke={p} strokeWidth="1.8" />
            <line x1="-3" y1="-6" x2="3" y2="-6" stroke="#e2e8f0" strokeWidth="0.7" />
            <line x1="0" y1="-11" x2="0" y2="-1" stroke="#e2e8f0" strokeWidth="0.7" />
            <line x1="0" y1="1" x2="0" y2="11" stroke="#1e293b" strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="6" cy="-7" r="2.5" fill="#bef264" stroke="#65a30d" strokeWidth="0.8" />
          </g>
        );
      case 'badminton_racket':
        return (
          <g transform="translate(83, 64) rotate(-18)">
            <ellipse cx="0" cy="-6" rx="4.5" ry="6.2" fill="none" stroke={p} strokeWidth="1.6" />
            <line x1="0" y1="0.5" x2="0" y2="11" stroke={s} strokeWidth="2" strokeLinecap="round" />
            <polygon points="-7,-7 -3,-10 -5,-3" fill="#ffffff" stroke={a} strokeWidth="0.8" />
          </g>
        );
      case 'baseball_bat':
        return (
          <g transform="translate(83, 66) rotate(28)">
            <path d="M -2.2 -12 L 2.2 -12 L 1.1 10 L -1.1 10 Z" fill="#d97706" stroke="#78350f" strokeWidth="1.2" />
            <circle cx="-6" cy="-6" r="3.4" fill="#ffffff" stroke="#dc2626" strokeWidth="1" />
          </g>
        );
      case 'boxing_glove':
        return (
          <g transform="translate(83, 69)">
            <ellipse cx="0" cy="0" rx="7.5" ry="6.5" fill={p} stroke="#7f1d1d" strokeWidth="1.4" />
            <rect x="-4" y="4" width="8" height="4" rx="1.5" fill="#ffffff" stroke="#0f172a" strokeWidth="1" />
          </g>
        );
      case 'dumbbell':
        return (
          <g transform="translate(81, 69) rotate(-20)">
            <rect x="-8" y="-1.5" width="16" height="3" fill="#94a3b8" />
            <rect x="-10" y="-5" width="4" height="10" rx="1.2" fill="#1e293b" stroke="#cbd5e1" strokeWidth="0.8" />
            <rect x="6" y="-5" width="4" height="10" rx="1.2" fill="#1e293b" stroke="#cbd5e1" strokeWidth="0.8" />
          </g>
        );
      case 'surfboard':
        return (
          <g transform="translate(84, 65) rotate(14)">
            <ellipse cx="0" cy="0" rx="5.5" ry="16" fill={p} stroke="#ffffff" strokeWidth="1.3" />
            <line x1="0" y1="-13" x2="0" y2="13" stroke={a} strokeWidth="2" />
          </g>
        );
      case 'skateboard':
        return (
          <g transform="translate(83, 68) rotate(-25)">
            <rect x="-10" y="-3.5" width="20" height="7" rx="3.5" fill={p} stroke="#0f172a" strokeWidth="1.2" />
            <circle cx="-6" cy="4.2" r="2" fill={a} />
            <circle cx="6" cy="4.2" r="2" fill={a} />
          </g>
        );
      case 'bow_arrow':
        return (
          <g transform="translate(82, 65)">
            <path d="M -2 -12 Q 7 0 -2 12" fill="none" stroke="#92400e" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="-2" y1="-11" x2="-2" y2="11" stroke="#e2e8f0" strokeWidth="0.9" />
            <line x1="-6" y1="0" x2="7" y2="0" stroke={a} strokeWidth="1.6" />
          </g>
        );
      case 'fencing_foil':
        return (
          <g transform="translate(82, 63) rotate(22)">
            <line x1="0" y1="-16" x2="0" y2="6" stroke="#e2e8f0" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M -4 4 Q 0 1 4 4" fill="none" stroke="#94a3b8" strokeWidth="2" />
            <line x1="0" y1="4.5" x2="0" y2="10" stroke="#1e293b" strokeWidth="2.4" strokeLinecap="round" />
          </g>
        );
      case 'katana':
        return (
          <g transform="translate(82, 63) rotate(22)">
            <path d="M 0 -17 Q 2 -5 0 6" fill="none" stroke="#cbd5e1" strokeWidth="2.4" strokeLinecap="round" />
            <rect x="-3.8" y="4.5" width="7.6" height="2.2" rx="1" fill="#fbbf24" />
            <line x1="0" y1="6.8" x2="0" y2="12" stroke={p} strokeWidth="2.6" strokeLinecap="round" />
          </g>
        );
      case 'baton_music':
        return (
          <g transform="translate(82, 63) rotate(28)">
            <line x1="0" y1="-14" x2="0" y2="7" stroke="#f8fafc" strokeWidth="1.6" strokeLinecap="round" />
            <circle cx="0" cy="-14" r="2.2" fill={a} />
            <rect x="-1.6" y="6" width="3.2" height="5" rx="1.4" fill="#1e293b" />
          </g>
        );
      case 'trophy_gold':
        return (
          <g transform="translate(84, 67)">
            <path d="M -5 -7 H 5 L 4 1 Q 0 5 0 5 Q 0 5 -4 1 Z" fill="#fbbf24" stroke="#92400e" strokeWidth="1.1" />
            <rect x="-1.5" y="4" width="3" height="4" fill="#fbbf24" />
            <rect x="-4" y="8" width="8" height="2.5" rx="1" fill="#78350f" />
          </g>
        );
      case 'whistle_card':
        return (
          <g transform="translate(83, 66)">
            <rect x="-4" y="-7" width="8" height="11" rx="1.2" fill="#facc15" stroke="#854d0e" strokeWidth="1.2" />
            <rect x="0" y="-4" width="7" height="10" rx="1.2" fill="#ef4444" stroke="#7f1d1d" strokeWidth="1.1" />
          </g>
        );
      case 'magnifying_glass':
        return (
          <g transform="translate(82, 66)">
            <circle cx="0" cy="-3" r="5.5" fill="#bae6fd" fillOpacity="0.45" stroke="#78350f" strokeWidth="1.8" />
            <line x1="3.8" y1="1" x2="8.5" y2="6.5" stroke="#451a03" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        );
      case 'frying_pan':
        return (
          <g transform="translate(82, 68)">
            <circle cx="0" cy="-2" r="6.5" fill="#1e293b" stroke="#64748b" strokeWidth="1.4" />
            <line x1="-5" y1="3" x2="-11" y2="8" stroke="#92400e" strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="-1" cy="-2" r="2" fill="#fbbf24" />
            <circle cx="2" cy="-3" r="1.8" fill="#f97316" />
          </g>
        );
      case 'whisk':
        return (
          <g transform="translate(83, 65) rotate(18)">
            <ellipse cx="0" cy="-6" rx="3.8" ry="6" fill="none" stroke="#cbd5e1" strokeWidth="1.4" />
            <line x1="0" y1="-12" x2="0" y2="0" stroke="#cbd5e1" strokeWidth="1.2" />
            <rect x="-1.5" y="0" width="3" height="9" rx="1.5" fill={p === '#ffffff' ? '#ef4444' : p} stroke="#0f172a" strokeWidth="0.9" />
          </g>
        );
      case 'ramen_chopsticks':
      case 'matcha_bowl':
        return (
          <g transform="translate(82, 69)">
            <path d="M -7 -2 H 7 Q 6 6 0 6 Q -6 6 -7 -2 Z" fill={p} stroke="#0f172a" strokeWidth="1.2" />
            <ellipse cx="0" cy="-2" rx="7" ry="2.2" fill={heldProp === 'matcha_bowl' ? '#4ade80' : '#fef08a'} stroke="#0f172a" strokeWidth="1" />
          </g>
        );
      case 'boba_cup':
        return (
          <g transform="translate(83, 68)">
            <polygon points="-5,-6 5,-6 3.8,7 -3.8,7" fill="#fef3c7" stroke="#78350f" strokeWidth="1.2" />
            <rect x="-5.5" y="-7.5" width="11" height="2" rx="1" fill={p} />
            <line x1="1" y1="-12" x2="0" y2="-6" stroke="#111827" strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="-1.5" cy="4" r="1" fill="#451a03" />
            <circle cx="1.5" cy="4" r="1" fill="#451a03" />
          </g>
        );
      case 'ice_cream_cone':
        return (
          <g transform="translate(83, 67)">
            <polygon points="-4.5,0 4.5,0 0,10" fill="#fbbf24" stroke="#b45309" strokeWidth="1.1" />
            <circle cx="0" cy="-2.5" r="4.3" fill="#f472b6" stroke="#9d174d" strokeWidth="1" />
            <circle cx="0" cy="-6.5" r="3.4" fill="#38bdf8" stroke="#0369a1" strokeWidth="1" />
          </g>
        );
      case 'sushi_plate':
        return (
          <g transform="translate(82, 70)">
            <ellipse cx="0" cy="1" rx="8" ry="3.5" fill="#1e293b" stroke="#94a3b8" strokeWidth="1" />
            <rect x="-5" y="-3" width="4.5" height="3.5" rx="1.2" fill="#f97316" />
            <rect x="0.5" y="-3" width="4.5" height="3.5" rx="1.2" fill="#ef4444" />
          </g>
        );
      case 'pizza_slice':
        return (
          <g transform="translate(83, 68) rotate(-12)">
            <polygon points="0,-8 6,6 -6,6" fill="#facc15" stroke="#b45309" strokeWidth="1.2" strokeLinejoin="round" />
            <rect x="-6.5" y="4.5" width="13" height="2.8" rx="1.4" fill="#d97706" />
            <circle cx="0" cy="0" r="1.4" fill="#ef4444" />
          </g>
        );
      case 'baguette':
        return (
          <g transform="translate(83, 66) rotate(28)">
            <ellipse cx="0" cy="0" rx="3.8" ry="11" fill="#f59e0b" stroke="#92400e" strokeWidth="1.2" />
            <line x1="-1.5" y1="-5" x2="1.5" y2="-3" stroke="#78350f" strokeWidth="1" />
            <line x1="-1.5" y1="0" x2="1.5" y2="2" stroke="#78350f" strokeWidth="1" />
          </g>
        );
      case 'coffee_mug':
        return (
          <g transform="translate(82, 69)">
            <rect x="-5" y="-5" width="9" height="10" rx="2" fill="#f8fafc" stroke="#334155" strokeWidth="1.2" />
            <path d="M 4 -3 C 7 -3 7 3 4 3" fill="none" stroke="#334155" strokeWidth="1.4" />
            <path d="M -2 -8 Q 0 -10 -1 -12 M 2 -8 Q 4 -10 3 -12" fill="none" stroke="#bae6fd" strokeWidth="1.1" strokeLinecap="round" />
          </g>
        );
      case 'onigiri':
        return (
          <g transform="translate(83, 69)">
            <path d="M 0 -7 L 6.5 5 H -6.5 Z" fill="#ffffff" stroke="#334155" strokeWidth="1.2" strokeLinejoin="round" />
            <rect x="-3" y="1" width="6" height="4" rx="0.8" fill="#0f172a" />
          </g>
        );
      case 'taiyaki':
        return (
          <g transform="translate(83, 69) rotate(-18)">
            <ellipse cx="-1" cy="0" rx="6" ry="4" fill="#d97706" stroke="#78350f" strokeWidth="1.1" />
            <polygon points="4,0 8,-3.5 8,3.5" fill="#d97706" stroke="#78350f" strokeWidth="1" />
          </g>
        );
      case 'electric_guitar':
        return (
          <g transform="translate(81, 65) rotate(24)">
            <line x1="0" y1="-15" x2="0" y2="3" stroke="#1e293b" strokeWidth="2.4" />
            <path d="M -5 1 L 5 1 L 7 9 L 0 12 L -7 9 Z" fill={p} stroke="#ffffff" strokeWidth="1.2" strokeLinejoin="round" />
          </g>
        );
      case 'microphone':
        return (
          <g transform="translate(83, 65) rotate(14)">
            <rect x="-1.6" y="-1" width="3.2" height="10" rx="1.4" fill="#1e293b" stroke="#64748b" strokeWidth="0.9" />
            <circle cx="0" cy="-4.5" r="4" fill="#94a3b8" stroke="#0f172a" strokeWidth="1.1" />
            <line x1="-3.5" y1="-4.5" x2="3.5" y2="-4.5" stroke="#334155" strokeWidth="1" />
          </g>
        );
      case 'lightstick':
        return (
          <g transform="translate(83, 65) rotate(16)">
            <rect x="-1.6" y="0" width="3.2" height="9" rx="1.4" fill="#f8fafc" stroke="#334155" strokeWidth="0.9" />
            <polygon points="0,-11 2.2,-6.5 7,-6 3.2,-3 4.5,1.5 0,-1 -4.5,1.5 -3.2,-3 -7,-6 -2.2,-6.5" fill={a} stroke="#ffffff" strokeWidth="0.8" />
          </g>
        );
      case 'vinyl_disc':
        return (
          <g transform="translate(83, 69)">
            <circle cx="0" cy="0" r="8" fill="#111827" stroke={p} strokeWidth="1.3" />
            <circle cx="0" cy="0" r="2.8" fill={a} />
            <circle cx="0" cy="0" r="0.9" fill="#111827" />
          </g>
        );
      case 'violin':
        return (
          <g transform="translate(82, 66) rotate(18)">
            <ellipse cx="0" cy="2" rx="4.5" ry="6.5" fill="#92400e" stroke="#451a03" strokeWidth="1.2" />
            <line x1="0" y1="-11" x2="0" y2="-3" stroke="#451a03" strokeWidth="2" />
          </g>
        );
      case 'trumpet':
        return (
          <g transform="translate(82, 68) rotate(-15)">
            <rect x="-7" y="-1.5" width="11" height="3" fill="#facc15" stroke="#92400e" strokeWidth="1" />
            <polygon points="3,-1.5 9,-5.5 9,5.5 3,1.5" fill="#fbbf24" stroke="#92400e" strokeWidth="1" />
          </g>
        );
      case 'drumsticks':
        return (
          <g transform="translate(83, 68)">
            <line x1="-6" y1="6" x2="5" y2="-7" stroke="#fde68a" strokeWidth="2.1" strokeLinecap="round" />
            <line x1="6" y1="6" x2="-5" y2="-7" stroke="#fde68a" strokeWidth="2.1" strokeLinecap="round" />
          </g>
        );
      case 'magic_wand':
        return (
          <g transform="translate(83, 65) rotate(15)">
            <line x1="0" y1="-4" x2="0" y2="11" stroke="#78350f" strokeWidth="2.2" strokeLinecap="round" />
            <polygon points="0,-11 2,-6 7,-5.5 3,-2.5 4.2,2 0,-0.5 -4.2,2 -3,-2.5 -7,-5.5 -2,-6" fill={a} stroke="#ffffff" strokeWidth="0.8" />
          </g>
        );
      case 'crystal_orb':
        return (
          <g transform="translate(83, 68)">
            <circle cx="0" cy="0" r="7" fill={a} fillOpacity="0.85" stroke="#ffffff" strokeWidth="1.4" />
            <circle cx="-2.2" cy="-2.2" r="2" fill="#ffffff" opacity="0.7" />
          </g>
        );
      case 'sword_shield':
        return (
          <g transform="translate(82, 67)">
            <path d="M -5 -6 H 5 V 2 Q 0 8 0 8 Q 0 8 -5 2 Z" fill={p} stroke={a} strokeWidth="1.5" />
            <line x1="0" y1="-13" x2="0" y2="-6" stroke="#e2e8f0" strokeWidth="2.2" strokeLinecap="round" />
          </g>
        );
      case 'potion_flask':
        return (
          <g transform="translate(83, 69)">
            <circle cx="0" cy="2" r="5.8" fill={a} fillOpacity="0.85" stroke="#ffffff" strokeWidth="1.2" />
            <rect x="-2" y="-7" width="4" height="4" fill="#cbd5e1" stroke="#334155" strokeWidth="0.9" />
          </g>
        );
      case 'spellbook':
        return (
          <g transform="translate(82, 69)">
            <path d="M -7 -5 Q -3 -7 0 -4 Q 3 -7 7 -5 L 7 5 Q 3 3 0 6 Q -3 3 -7 5 Z" fill="#fefce8" stroke={p} strokeWidth="1.4" strokeLinejoin="round" />
            <line x1="0" y1="-4" x2="0" y2="6" stroke={p} strokeWidth="1.2" />
            <circle cx="-3.5" cy="-0.5" r="1.3" fill={a} />
          </g>
        );
      case 'book_stack':
        return (
          <g transform="translate(82, 69)">
            <rect x="-7" y="1" width="14" height="4.2" rx="1.2" fill={s} stroke="#0f172a" strokeWidth="1.1" />
            <rect x="-6" y="-3.2" width="12.5" height="4.2" rx="1.2" fill={p} stroke="#0f172a" strokeWidth="1.1" />
            <rect x="-5" y="-7.2" width="11" height="4" rx="1.2" fill={a} stroke="#0f172a" strokeWidth="1.1" />
          </g>
        );
      case 'shuriken':
        return (
          <g transform="translate(83, 68)">
            <polygon points="0,-8 2,-2 8,0 2,2 0,8 -2,2 -8,0 -2,-2" fill="#cbd5e1" stroke="#0f172a" strokeWidth="1.2" />
            <circle cx="0" cy="0" r="1.8" fill="#0f172a" />
          </g>
        );
      case 'paper_fan':
        return (
          <g transform="translate(83, 69)">
            <path d="M 0 6 L -8 -4 Q 0 -10 8 -4 Z" fill={p} stroke={a} strokeWidth="1.3" />
          </g>
        );
      case 'lantern_chochin':
        return (
          <g transform="translate(83, 69)">
            <ellipse cx="0" cy="0" rx="5.5" ry="7" fill="#ef4444" stroke="#7f1d1d" strokeWidth="1.2" />
            <rect x="-3" y="-7.5" width="6" height="2" fill="#111827" />
            <rect x="-3" y="5.5" width="6" height="2" fill="#111827" />
            <line x1="-5" y1="0" x2="5" y2="0" stroke="#7f1d1d" strokeWidth="0.8" />
          </g>
        );
      case 'omikuji':
        return (
          <g transform="translate(83, 68)">
            <polygon points="-4,-6 4,-6 5,5 -5,5" fill="#fef3c7" stroke="#92400e" strokeWidth="1.2" />
            <line x1="0" y1="-10" x2="0" y2="-6" stroke="#b45309" strokeWidth="1.8" strokeLinecap="round" />
            <rect x="-1.5" y="-2" width="3" height="4" fill={p} />
          </g>
        );
      case 'gift_box':
        return (
          <g transform="translate(83, 69)">
            <rect x="-5.5" y="-5.5" width="11" height="11" rx="2" fill={p} stroke="#0f172a" strokeWidth="1.2" />
            <line x1="0" y1="-5.5" x2="0" y2="5.5" stroke={a} strokeWidth="2.2" />
            <line x1="-5.5" y1="0" x2="5.5" y2="0" stroke={a} strokeWidth="2.2" />
          </g>
        );
      case 'candy_bucket':
        return (
          <g transform="translate(83, 69)">
            <path d="M -5.5 -2 Q -6 6 0 6 Q 6 6 5.5 -2 Z" fill="#fb923c" stroke="#9a3412" strokeWidth="1.2" />
            <path d="M -5 -2 Q 0 -7 5 -2" fill="none" stroke="#1e293b" strokeWidth="1.4" />
            <polygon points="-2.5,0 -1,2 -4,2" fill="#111827" />
            <polygon points="2.5,0 4,2 1,2" fill="#111827" />
          </g>
        );
      case 'gamepad':
        return (
          <g transform="translate(82, 70)">
            <rect x="-8" y="-4" width="16" height="8" rx="4" fill="#1e293b" stroke={a} strokeWidth="1.3" />
            <circle cx="-4" cy="0" r="1.4" fill={s} />
            <circle cx="4" cy="-1" r="1.1" fill="#ef4444" />
            <circle cx="5.5" cy="1" r="1.1" fill="#4ade80" />
          </g>
        );
      case 'laser_blaster':
        return (
          <g transform="translate(82, 68)">
            <rect x="-6" y="-4" width="12" height="5" rx="2" fill={p} stroke="#0f172a" strokeWidth="1.2" />
            <rect x="-5" y="1" width="4" height="6" rx="1" fill={s} />
            <circle cx="7" cy="-1.5" r="2.2" fill={a} />
          </g>
        );
      case 'fire_hose':
        return (
          <g transform="translate(82, 68)">
            <rect x="-6" y="-2" width="10" height="4" rx="1.5" fill="#fbbf24" stroke="#78350f" strokeWidth="1.1" />
            <path d="M 4 0 Q 9 -3 11 2" fill="none" stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" />
          </g>
        );
      case 'holo_tablet':
        return (
          <g transform="translate(83, 69) rotate(-10)">
            <rect x="-6.5" y="-5" width="13" height="9.5" rx="1.6" fill="#06b6d4" fillOpacity="0.65" stroke="#e0f2fe" strokeWidth="1.3" />
            <line x1="-3.5" y1="-1.5" x2="3.5" y2="-1.5" stroke="#ffffff" strokeWidth="1.2" />
            <line x1="-3.5" y1="1.5" x2="2" y2="1.5" stroke="#ffffff" strokeWidth="1.2" />
          </g>
        );
      case 'wrench':
        return (
          <g transform="translate(83, 68) rotate(-35)">
            <rect x="-2" y="-4" width="4" height="12" rx="1.5" fill="#94a3b8" stroke="#334155" strokeWidth="1" />
            <circle cx="0" cy="-6" r="4" fill="#cbd5e1" stroke="#334155" strokeWidth="1" />
          </g>
        );
      case 'paintbrush':
        return (
          <g transform="translate(83, 66) rotate(22)">
            <rect x="-1.4" y="-2" width="2.8" height="11" rx="1.2" fill="#92400e" />
            <path d="M -2.5 -2 L 2.5 -2 L 0 -9 Z" fill={p} stroke="#ffffff" strokeWidth="0.9" />
          </g>
        );
      case 'camera':
        return (
          <g transform="translate(82, 69)">
            <rect x="-7" y="-5" width="14" height="10" rx="2" fill="#1e293b" stroke="#94a3b8" strokeWidth="1.2" />
            <circle cx="0" cy="0" r="3.4" fill="#38bdf8" stroke="#ffffff" strokeWidth="1.1" />
          </g>
        );
      case 'clapperboard':
        return (
          <g transform="translate(82, 69)">
            <rect x="-7" y="-5" width="14" height="10" rx="1.4" fill="#0f172a" stroke="#f8fafc" strokeWidth="1.2" />
            <line x1="-7" y1="-2" x2="7" y2="-2" stroke="#facc15" strokeWidth="2" />
          </g>
        );
      case 'syringe':
        return (
          <g transform="translate(83, 67) rotate(35)">
            <rect x="-2.2" y="-6" width="4.4" height="10" rx="1" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.2" />
            <line x1="0" y1="4" x2="0" y2="9" stroke="#64748b" strokeWidth="1.2" />
          </g>
        );
      case 'compass':
        return (
          <g transform="translate(83, 69)">
            <circle cx="0" cy="0" r="6.8" fill="#fbbf24" stroke="#78350f" strokeWidth="1.3" />
            <circle cx="0" cy="0" r="4.6" fill="#fefce8" />
            <polygon points="0,-3.5 1.5,0 0,3.5 -1.5,0" fill="#ef4444" />
          </g>
        );
      case 'treasure_coin':
        return (
          <g transform="translate(83, 69)">
            <circle cx="0" cy="0" r="6.8" fill="#fbbf24" stroke="#92400e" strokeWidth="1.3" />
            <polygon points="0,-3.8 1.2,-1.2 4,-0.8 2,1.2 2.4,4 0,2.5 -2.4,4 -2,1.2 -4,-0.8 -1.2,-1.2" fill="#fef08a" />
          </g>
        );
      case 'gold_medal':
        return (
          <g transform="translate(83, 69)">
            <polygon points="-4,-10 0,-3 4,-10" fill={p} />
            <circle cx="0" cy="1" r="6" fill="#fbbf24" stroke="#92400e" strokeWidth="1.3" />
            <text x="0" y="3" fontSize="6" textAnchor="middle" fill="#78350f" fontWeight="bold">1</text>
          </g>
        );
      case 'fishing_rod':
        return (
          <g transform="translate(83, 64)">
            <path d="M -3 11 L 5 -12" stroke="#92400e" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="5" y1="-12" x2="5" y2="5" stroke="#bae6fd" strokeWidth="0.9" />
            <circle cx="5" cy="6" r="1.8" fill="#ef4444" />
          </g>
        );
      case 'binoculars':
        return (
          <g transform="translate(82, 69)">
            <rect x="-7" y="-4" width="5.5" height="8" rx="2" fill="#334155" stroke="#0f172a" strokeWidth="1.1" />
            <rect x="1.5" y="-4" width="5.5" height="8" rx="2" fill="#334155" stroke="#0f172a" strokeWidth="1.1" />
            <circle cx="-4.2" cy="-3.5" r="1.8" fill="#38bdf8" />
            <circle cx="4.2" cy="-3.5" r="1.8" fill="#38bdf8" />
          </g>
        );
      case 'pillow':
        return (
          <g transform="translate(83, 69) rotate(-14)">
            <rect x="-7" y="-5" width="14" height="10" rx="4" fill="#e0e7ff" stroke="#6366f1" strokeWidth="1.3" />
          </g>
        );
      case 'rubber_duck':
        return (
          <g transform="translate(83, 70)">
            <circle cx="0" cy="1" r="5" fill="#facc15" stroke="#ca8a04" strokeWidth="1" />
            <circle cx="2" cy="-3.5" r="3.4" fill="#facc15" stroke="#ca8a04" strokeWidth="1" />
            <polygon points="4.5,-4 8,-3 4.5,-2" fill="#f97316" />
          </g>
        );
      case 'yarn_ball':
        return (
          <g transform="translate(83, 70)">
            <circle cx="0" cy="0" r="6.5" fill={s} stroke="#0f172a" strokeWidth="1.2" />
            <path d="M -4 -3 Q 0 2 4 -3 M -5 2 Q 0 -2 5 2" fill="none" stroke="#ffffff" strokeWidth="1" />
          </g>
        );
      case 'honey_jar':
        return (
          <g transform="translate(83, 69)">
            <rect x="-5.5" y="-5" width="11" height="11" rx="3" fill="#f59e0b" stroke="#78350f" strokeWidth="1.2" />
            <rect x="-4.5" y="-7" width="9" height="3" rx="1" fill="#fde68a" stroke="#78350f" strokeWidth="1" />
          </g>
        );
      case 'leaf_umbrella':
        return (
          <g transform="translate(83, 63)">
            <path d="M -8 0 Q 0 -10 8 0 Z" fill="#22c55e" stroke="#14532d" strokeWidth="1.2" />
            <line x1="0" y1="0" x2="0" y2="11" stroke="#15803d" strokeWidth="1.8" strokeLinecap="round" />
          </g>
        );
      case 'flower_bouquet':
        return (
          <g transform="translate(83, 68)">
            <polygon points="-4,1 4,1 0,9" fill="#fbcfe8" stroke="#db2777" strokeWidth="1" />
            <circle cx="-2.5" cy="-2" r="2.6" fill="#f472b6" />
            <circle cx="2.5" cy="-2" r="2.6" fill="#facc15" />
            <circle cx="0" cy="-4.5" r="2.6" fill="#38bdf8" />
          </g>
        );
      case 'checkered_flag':
        return (
          <g transform="translate(83, 65) rotate(12)">
            <line x1="-4" y1="-8" x2="-4" y2="11" stroke="#e2e8f0" strokeWidth="1.8" strokeLinecap="round" />
            <rect x="-4" y="-8" width="11" height="7" fill="#ffffff" stroke="#0f172a" strokeWidth="1" />
            <rect x="-4" y="-8" width="3.6" height="3.5" fill="#111827" />
            <rect x="3.2" y="-8" width="3.8" height="3.5" fill="#111827" />
            <rect x="-0.4" y="-4.5" width="3.6" height="3.5" fill="#111827" />
          </g>
        );
      case 'plunger_toy':
        return (
          <g transform="translate(83, 67) rotate(22)">
            <line x1="0" y1="-5" x2="0" y2="10" stroke="#92400e" strokeWidth="2" strokeLinecap="round" />
            <path d="M -5 -4 Q 0 -11 5 -4 Z" fill="#dc2626" stroke="#7f1d1d" strokeWidth="1.1" />
          </g>
        );
      case 'lasso_rope':
        return (
          <g transform="translate(83, 68)">
            <ellipse cx="0" cy="-2" rx="6.5" ry="4.5" fill="none" stroke="#d97706" strokeWidth="2" />
            <path d="M 3 2 Q 4 8 -2 10" fill="none" stroke="#d97706" strokeWidth="1.8" strokeLinecap="round" />
          </g>
        );
      default:
        return null;
    }
  };

  return (
    <g id={`costumeItems_${costume.previewToken}`}>
      {renderNeckwear()}
      {renderHeadgear()}
      {renderHeldProp()}
    </g>
  );
});
MascotCostumeItemLayer.displayName = 'MascotCostumeItemLayer';
