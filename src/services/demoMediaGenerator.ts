import {
  pickDemoRecorderMimeType,
  stitchAndMakeSeekableDemoWebm,
} from '../utils/webmFixer';
import { SpriteSheetMeta, VideoQuality } from '../types';
import { acquireSharedAudioContext, releaseSharedAudioContext } from '../utils/sharedAudioContext';
import { logger } from '../utils/logger';
import { lt } from '../i18n/langHelper';
import { enSeed } from '../i18n/locales/en';
import { formatMessage } from '../i18n/phraseIndex';

let cachedMascotImg: HTMLImageElement | null = null;
let mascotLoadAttempted = false;

export function yieldToMain(): Promise<void> {
  return new Promise((resolve) => {
    if (typeof window !== 'undefined' && typeof window.requestAnimationFrame === 'function') {
      window.requestAnimationFrame(() => setTimeout(resolve, 12));
    } else {
      setTimeout(resolve, 16);
    }
  });
}

async function getMascotImage(): Promise<HTMLImageElement | null> {
  if (mascotLoadAttempted) return cachedMascotImg;
  mascotLoadAttempted = true;
  if (typeof Image === 'undefined') return null;

  const candidates = ['./KuroCon.png', '/KuroCon.png', './assets/aistudio/KuroCon_7f86e241.png'];
  for (const src of candidates) {
    try {
      const img = await new Promise<HTMLImageElement>((resolve, reject) => {
        const image = new Image();
        image.crossOrigin = 'anonymous';
        const timer = setTimeout(() => reject(new Error('timeout')), 1500);
        image.onload = () => {
          clearTimeout(timer);
          resolve(image);
        };
        image.onerror = () => {
          clearTimeout(timer);
          reject(new Error('load error'));
        };
        image.src = src;
      });
      cachedMascotImg = img;
      return img;
    } catch {
      // try next candidate
    }
  }
  return null;
}

/**
 * Fallback procedural blue octopus mascot drawing if PNG assets are unavailable
 */
function drawBlueTako(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  mascotImg: HTMLImageElement | null,
  phase = 0,
  tintColor = '#38bdf8'
) {
  ctx.save();
  const bobY = Math.sin(phase) * (radius * 0.08);
  const tilt = Math.sin(phase * 0.7) * 0.06;
  ctx.translate(cx, cy + bobY);
  ctx.rotate(tilt);

  // Soft aura
  const grad = ctx.createRadialGradient(0, 0, radius * 0.2, 0, 0, radius * 1.35);
  grad.addColorStop(0, `${tintColor}55`);
  grad.addColorStop(1, 'transparent');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(0, 0, radius * 1.35, 0, Math.PI * 2);
  ctx.fill();

  if (mascotImg && mascotImg.complete && mascotImg.naturalWidth > 0) {
    const size = radius * 2;
    ctx.drawImage(mascotImg, -size / 2, -size / 2, size, size);
    ctx.restore();
    return;
  }

  // Tentacles
  ctx.fillStyle = '#0284c7';
  for (let i = -2; i <= 2; i++) {
    const tx = i * (radius * 0.34);
    const ty = radius * 0.72 + Math.sin(phase + i) * (radius * 0.08);
    ctx.beginPath();
    ctx.ellipse(tx, ty, radius * 0.2, radius * 0.35, i * 0.2, 0, Math.PI * 2);
    ctx.fill();
  }

  // Head
  const headGrad = ctx.createLinearGradient(-radius, -radius, radius, radius);
  headGrad.addColorStop(0, '#38bdf8');
  headGrad.addColorStop(1, '#2563eb');
  ctx.fillStyle = headGrad;
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.85, 0, Math.PI * 2);
  ctx.fill();

  // Eyes
  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.arc(-radius * 0.28, -radius * 0.05, radius * 0.13, 0, Math.PI * 2);
  ctx.arc(radius * 0.28, -radius * 0.05, radius * 0.13, 0, Math.PI * 2);
  ctx.fill();

  // Eye shine
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(-radius * 0.32, -radius * 0.09, radius * 0.05, 0, Math.PI * 2);
  ctx.arc(radius * 0.24, -radius * 0.09, radius * 0.05, 0, Math.PI * 2);
  ctx.fill();

  // Smile & blush
  ctx.fillStyle = '#f472b6aa';
  ctx.beginPath();
  ctx.ellipse(-radius * 0.44, radius * 0.14, radius * 0.14, radius * 0.08, 0, 0, Math.PI * 2);
  ctx.ellipse(radius * 0.44, radius * 0.14, radius * 0.14, radius * 0.08, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = Math.max(2, radius * 0.07);
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(0, radius * 0.12, radius * 0.16, 0.15, Math.PI - 0.15);
  ctx.stroke();

  ctx.restore();
}

function wrapTextLines(ctx: CanvasRenderingContext2D, text: string, maxWidth: number, maxLines = 2): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const w of words) {
    const test = current ? `${current} ${w}` : w;
    if (ctx.measureText(test).width <= maxWidth) {
      current = test;
    } else {
      if (current) lines.push(current);
      current = w;
      if (lines.length === maxLines - 1) break;
    }
  }
  if (current && lines.length < maxLines) {
    lines.push(current);
  }
  if (lines.length === maxLines && words.length > lines.join(' ').split(/\s+/).length) {
    lines[maxLines - 1] = lines[maxLines - 1].replace(/\s*\S{0,3}$/, '...');
  }
  return lines;
}

export function formatSecMMSS(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.max(0, Math.min(r, Math.min(w, h) / 2));
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function getInitialsMonogram(title: string): string {
  const words = title
    .replace(/[^A-Za-z0-9\s]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (words.length === 0) return 'KT';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return `${words[0][0]}${words[1][0]}`.toUpperCase();
}

export async function generateChannelAvatarBlob(
  channelTitle: string,
  palette: [string, string],
  seed: number
): Promise<Blob> {
  const mascot = await getMascotImage();
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  const bg = ctx.createRadialGradient(84, 72, 20, 128, 128, 180);
  bg.addColorStop(0, palette[0]);
  bg.addColorStop(0.55, palette[1]);
  bg.addColorStop(1, '#04091a');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 256, 256);

  // Subtle orbital ring + accent arc
  ctx.save();
  ctx.strokeStyle = 'rgba(255,255,255,0.16)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(128, 128, 108, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = `${palette[0]}cc`;
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(128, 128, 108, seed * 0.7, seed * 0.7 + Math.PI * 0.85);
  ctx.stroke();

  // Twinkling constellation dots
  for (let i = 0; i < 6; i++) {
    const angle = seed * 1.1 + i * (Math.PI / 3);
    const dist = 86 + (i % 2) * 14;
    const sx = 128 + Math.cos(angle) * dist;
    const sy = 128 + Math.sin(angle) * dist;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.65)' : `${palette[0]}bb`;
    ctx.beginPath();
    ctx.arc(sx, sy, i % 2 === 0 ? 3 : 2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Centered mascot emblem without blocking text bar
  drawBlueTako(ctx, 128, 126, 72, mascot, seed * 0.9, palette[0]);

  // Sleek corner monogram crest
  const initials = getInitialsMonogram(channelTitle);
  ctx.save();
  ctx.fillStyle = 'rgba(4, 10, 24, 0.85)';
  drawRoundedRectPath(ctx, 168, 182, 62, 42, 14);
  ctx.fill();
  ctx.strokeStyle = `${palette[0]}aa`;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#f8fafc';
  ctx.font = '900 18px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(initials, 199, 204);
  ctx.restore();

  return new Promise((resolve) => {
    canvas.toBlob((b) => resolve(b || new Blob([], { type: 'image/jpeg' })), 'image/jpeg', 0.9);
  });
}

export async function generateChannelBannerBlob(
  channelTitle: string,
  tagline: string,
  palette: [string, string],
  seed: number
): Promise<Blob> {
  const mascot = await getMascotImage();
  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 380;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, 1200, 380);
  grad.addColorStop(0, '#020617');
  grad.addColorStop(0.5, palette[1]);
  grad.addColorStop(1, '#04091a');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1200, 380);

  // Ambient dual glow blooms
  const bloom1 = ctx.createRadialGradient(220, 190, 10, 220, 190, 360);
  bloom1.addColorStop(0, `${palette[0]}66`);
  bloom1.addColorStop(1, 'transparent');
  ctx.fillStyle = bloom1;
  ctx.fillRect(0, 0, 1200, 380);

  const bloom2 = ctx.createRadialGradient(1040, 80, 20, 1040, 80, 400);
  bloom2.addColorStop(0, `${palette[0]}48`);
  bloom2.addColorStop(1, 'transparent');
  ctx.fillStyle = bloom2;
  ctx.fillRect(0, 0, 1200, 380);

  // Perspective geometric horizon lines
  ctx.save();
  ctx.strokeStyle = `${palette[0]}24`;
  ctx.lineWidth = 1.2;
  for (let i = 0; i < 6; i++) {
    const y = 70 + i * 52;
    ctx.beginPath();
    ctx.moveTo(0, y + Math.sin(seed + i) * 18);
    ctx.bezierCurveTo(380, y - 35, 820, y + 35, 1200, y - 10);
    ctx.stroke();
  }
  ctx.restore();

  // Sweeping aurora waves
  for (let w = 0; w < 3; w++) {
    ctx.save();
    ctx.beginPath();
    const baseY = 230 + w * 42;
    ctx.moveTo(0, baseY);
    ctx.bezierCurveTo(
      340,
      baseY - 60 + w * 20,
      780,
      baseY + 55 - w * 18,
      1200,
      baseY - 25
    );
    ctx.lineTo(1200, 380);
    ctx.lineTo(0, 380);
    ctx.closePath();
    ctx.fillStyle = w === 0 ? `${palette[0]}24` : 'rgba(255,255,255,0.035)';
    ctx.fill();
    ctx.restore();
  }

  // Subtle star particles & architectural orbital rings on right
  ctx.save();
  ctx.strokeStyle = `${palette[0]}36`;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(1030, 190, 128, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.12)';
  ctx.beginPath();
  ctx.arc(1030, 190, 86, seed * 0.4, seed * 0.4 + Math.PI * 1.4);
  ctx.stroke();
  ctx.restore();

  for (let i = 0; i < 28; i++) {
    const x = ((i * 173 + seed * 47) % 1160) + 20;
    const y = ((i * 89 + seed * 31) % 340) + 20;
    const r = 1.4 + (i % 4) * 1.3;
    ctx.fillStyle = `rgba(255,255,255,${0.18 + (i % 4) * 0.14})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  drawBlueTako(ctx, 210, 192, 102, mascot, seed, palette[0]);

  ctx.textAlign = 'left';
  ctx.fillStyle = '#ffffff';
  ctx.font = '900 46px sans-serif';
  ctx.fillText(channelTitle, 360, 165);

  ctx.fillStyle = '#cbd5e1';
  ctx.font = '600 21px sans-serif';
  ctx.fillText(tagline, 360, 214);

  // Visual studio spectrum crest (non-cliché emblem bar)
  ctx.save();
  const barColors = [palette[0], '#38bdf8', '#f472b6', '#fbbf24', '#34d399'];
  barColors.forEach((c, idx) => {
    ctx.fillStyle = c;
    drawRoundedRectPath(ctx, 360 + idx * 30, 248, 22, 6, 3);
    ctx.fill();
  });
  ctx.restore();

  return new Promise((resolve) => {
    canvas.toBlob((b) => resolve(b || new Blob([], { type: 'image/jpeg' })), 'image/jpeg', 0.88);
  });
}

type SceneVisualTheme =
  | 'woodland'
  | 'clockwork'
  | 'dragon_ember'
  | 'patagonia'
  | 'cyber_vfx'
  | 'ocean'
  | 'aurora'
  | 'music'
  | 'tech'
  | 'cinema_road';

function pickSceneTheme(title: string, zoneLabel: string, seed: number): SceneVisualTheme {
  const hay = `${title} ${zoneLabel}`.toLowerCase();
  if (/(big buck bunny|hutan akustik|kupu|meadow|kelinci)/.test(hay)) return 'woodland';
  if (/(elephants dream|mekanis|surealis|clockwork)/.test(hay)) return 'clockwork';
  if (/(sintel|naga|fantasi)/.test(hay) && !/(musik|mv|orkestra)/.test(hay)) return 'dragon_ember';
  if (/(caminandes|llama|patagonia)/.test(hay)) return 'patagonia';
  if (/(tears of steel|sci-fi|amsterdam)/.test(hay)) return 'cyber_vfx';
  if (/(laut|samudra|paus|hewan|biota|ocean)/.test(hay)) return 'ocean';
  if (/(aurora|gletser|kutub|antariksa|pengetahuan|greenland|langit)/.test(hay)) return 'aurora';
  if (/(musik|music|mv|tari|orkestra|lofi|synth|beat|ritme|akustik|meltdowns)/.test(hay)) return 'music';
  if (/(quality test|uji kualitas|hdr|blazes|benchmark|tekno|60hz|motion|kontras|resolusi|joyrides|game)/.test(hay)) {
    return 'tech';
  }
  if (/(bullrun|perjalanan|jalan raya|dokumenter|what car|gaya hidup|film)/.test(hay)) return 'cinema_road';
  const cycle: SceneVisualTheme[] = [
    'woodland',
    'dragon_ember',
    'music',
    'ocean',
    'aurora',
    'tech',
    'cyber_vfx',
    'cinema_road',
  ];
  return cycle[Math.abs(seed) % cycle.length];
}

function drawWoodlandTheme(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  seed: number,
  palette: [string, string, string]
) {
  const sky = ctx.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, '#072a24');
  sky.addColorStop(0.55, '#0b4635');
  sky.addColorStop(1, '#051510');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);

  // Warm golden forest sun orb + diagonal god rays
  const sunX = w * 0.74;
  const sunY = h * 0.24;
  const sunGlow = ctx.createRadialGradient(sunX, sunY, 6, sunX, sunY, Math.max(w, h) * 0.52);
  sunGlow.addColorStop(0, 'rgba(253, 224, 71, 0.75)');
  sunGlow.addColorStop(0.35, 'rgba(52, 211, 153, 0.26)');
  sunGlow.addColorStop(1, 'transparent');
  ctx.fillStyle = sunGlow;
  ctx.fillRect(0, 0, w, h);

  for (let r = 0; r < 4; r++) {
    const shift = Math.sin(t * 0.8 + r + seed) * w * 0.03;
    const ray = ctx.createLinearGradient(sunX, sunY, w * (0.1 + r * 0.22) + shift, h);
    ray.addColorStop(0, 'rgba(254, 240, 138, 0.22)');
    ray.addColorStop(1, 'transparent');
    ctx.fillStyle = ray;
    ctx.beginPath();
    ctx.moveTo(sunX - 18, sunY);
    ctx.lineTo(sunX + 24, sunY);
    ctx.lineTo(w * (0.2 + r * 0.23) + shift, h);
    ctx.lineTo(w * (0.04 + r * 0.23) + shift, h);
    ctx.closePath();
    ctx.fill();
  }

  // Layered rolling emerald hills
  const drawHill = (yFrac: number, amp: number, freq: number, color: string) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, h);
    for (let x = 0; x <= w; x += w / 16) {
      const y = h * yFrac - Math.sin((x / w) * Math.PI * freq + seed) * h * amp;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();
  };
  drawHill(0.74, 0.11, 1.8, '#063325');
  drawHill(0.84, 0.08, 2.4, '#031d15');

  // Stylized pine & canopy silhouettes
  for (let i = 0; i < 7; i++) {
    const tx = w * (0.08 + i * 0.145);
    const th = h * (0.28 + ((i + seed) % 3) * 0.09);
    const base = h * 0.85;
    ctx.fillStyle = i % 2 === 0 ? '#042419' : '#02150e';
    ctx.beginPath();
    ctx.moveTo(tx, base - th);
    ctx.lineTo(tx - w * 0.055, base);
    ctx.lineTo(tx + w * 0.055, base);
    ctx.closePath();
    ctx.fill();
  }

  // Fluttering animated morpho butterflies across frames
  for (let b = 0; b < 4; b++) {
    const angle = t * (1.2 + b * 0.3) + b * 1.7 + seed;
    const bx = w * (0.35 + 0.42 * ((Math.sin(angle * 0.7) + 1) / 2));
    const by = h * (0.25 + b * 0.12) + Math.cos(angle * 1.3) * h * 0.06;
    const flap = Math.abs(Math.sin(t * 7 + b * 2));
    const wing = Math.max(6, Math.min(w, h) * 0.032);

    ctx.save();
    ctx.translate(bx, by);
    ctx.rotate(Math.sin(angle) * 0.25);
    ctx.fillStyle = b % 2 === 0 ? '#38bdf8' : palette[2];
    ctx.beginPath();
    ctx.ellipse(-wing * 0.45 * flap, -wing * 0.2, wing * 0.65 * flap, wing * 0.45, -0.4, 0, Math.PI * 2);
    ctx.ellipse(wing * 0.45 * flap, -wing * 0.2, wing * 0.65 * flap, wing * 0.45, 0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

function drawClockworkTheme(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  seed: number,
  palette: [string, string, string]
) {
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, '#070a1c');
  bg.addColorStop(0.55, '#191438');
  bg.addColorStop(1, '#090d1a');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Blueprint technical grid & surreal archways
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.09)';
  ctx.lineWidth = 1;
  const step = Math.max(24, Math.round(Math.min(w, h) * 0.1));
  for (let gx = 0; gx < w; gx += step) {
    ctx.beginPath();
    ctx.moveTo(gx, 0);
    ctx.lineTo(gx, h);
    ctx.stroke();
  }

  const drawGear = (cx: number, cy: number, r: number, teeth: number, rot: number, color: string) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rot);
    ctx.strokeStyle = color;
    ctx.fillStyle = 'rgba(15, 23, 42, 0.65)';
    ctx.lineWidth = Math.max(2, r * 0.06);
    ctx.beginPath();
    for (let i = 0; i < teeth * 2; i++) {
      const a = (i / (teeth * 2)) * Math.PI * 2;
      const rr = i % 2 === 0 ? r : r * 0.82;
      const px = Math.cos(a) * rr;
      const py = Math.sin(a) * rr;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.36, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  };

  drawGear(w * 0.72, h * 0.44, Math.min(w, h) * 0.28, 12, t * 0.65 + seed, '#f59e0b');
  drawGear(w * 0.51, h * 0.68, Math.min(w, h) * 0.18, 9, -t * 0.95 + seed, palette[0]);
  drawGear(w * 0.86, h * 0.72, Math.min(w, h) * 0.15, 8, -t * 1.1 + seed, '#38bdf8');

  // Floating electrical sparks
  for (let s = 0; s < 14; s++) {
    const sx = w * 0.35 + ((s * 67 + Math.round(t * 40)) % Math.round(w * 0.6));
    const sy = h * 0.15 + ((s * 43 + Math.round(Math.sin(t * 2 + s) * 24)) % Math.round(h * 0.7));
    ctx.fillStyle = s % 2 === 0 ? '#fbbf24' : '#38bdf8';
    ctx.beginPath();
    ctx.arc(sx, sy, 2 + (s % 2), 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawDragonEmberTheme(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  seed: number
) {
  const sky = ctx.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, '#120518');
  sky.addColorStop(0.5, '#3b0a26');
  sky.addColorStop(1, '#09040e');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);

  // Crimson eclipse moon
  const mx = w * 0.64;
  const my = h * 0.38;
  const mr = Math.min(w, h) * 0.25;
  const aura = ctx.createRadialGradient(mx, my, mr * 0.2, mx, my, mr * 2.1);
  aura.addColorStop(0, 'rgba(251, 146, 60, 0.82)');
  aura.addColorStop(0.5, 'rgba(244, 63, 94, 0.28)');
  aura.addColorStop(1, 'transparent');
  ctx.fillStyle = aura;
  ctx.beginPath();
  ctx.arc(mx, my, mr * 2.1, 0, Math.PI * 2);
  ctx.fill();

  const moonGrad = ctx.createLinearGradient(mx, my - mr, mx, my + mr);
  moonGrad.addColorStop(0, '#fde68a');
  moonGrad.addColorStop(0.6, '#fb923c');
  moonGrad.addColorStop(1, '#e11d48');
  ctx.fillStyle = moonGrad;
  ctx.beginPath();
  ctx.arc(mx, my, mr, 0, Math.PI * 2);
  ctx.fill();

  // Soaring dragon silhouette passing in front of the glowing eclipse
  const dx = mx + Math.sin(t * 0.9 + seed) * w * 0.08;
  const dy = my + Math.cos(t * 1.4 + seed) * h * 0.05;
  const wingBeat = Math.sin(t * 4.5 + seed) * mr * 0.35;
  ctx.save();
  ctx.translate(dx, dy);
  ctx.fillStyle = '#0c0512';
  ctx.beginPath();
  ctx.moveTo(-mr * 0.7, 0);
  ctx.quadraticCurveTo(-mr * 0.25, -mr * 0.8 + wingBeat, mr * 0.15, -mr * 0.12);
  ctx.quadraticCurveTo(mr * 0.6, -mr * 0.75 + wingBeat, mr * 0.85, -mr * 0.05);
  ctx.lineTo(mr * 0.25, mr * 0.12);
  ctx.lineTo(0, mr * 0.42);
  ctx.lineTo(-mr * 0.25, mr * 0.12);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Jagged volcanic mountain ridge
  ctx.fillStyle = '#07020b';
  ctx.beginPath();
  ctx.moveTo(0, h);
  ctx.lineTo(0, h * 0.75);
  ctx.lineTo(w * 0.2, h * 0.62);
  ctx.lineTo(w * 0.38, h * 0.78);
  ctx.lineTo(w * 0.6, h * 0.58);
  ctx.lineTo(w * 0.82, h * 0.74);
  ctx.lineTo(w, h * 0.64);
  ctx.lineTo(w, h);
  ctx.closePath();
  ctx.fill();

  // Rising glowing embers
  for (let e = 0; e < 22; e++) {
    const ex = ((e * 113 + seed * 37 + Math.sin(t * 1.5 + e) * 22) % w + w) % w;
    const ey = h - (((e * 53 + t * (55 + (e % 4) * 20)) % (h * 0.95)));
    const er = 1.6 + (e % 3) * 1.2;
    ctx.fillStyle = e % 2 === 0 ? 'rgba(253, 224, 71, 0.8)' : 'rgba(249, 115, 22, 0.75)';
    ctx.beginPath();
    ctx.arc(ex, ey, er, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawPatagoniaTheme(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  seed: number,
  palette: [string, string, string]
) {
  const sky = ctx.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, '#0c2d57');
  sky.addColorStop(0.6, '#1d4ed8');
  sky.addColorStop(1, '#0f172a');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);

  // Drifting stylized clouds
  for (let c = 0; c < 4; c++) {
    const cx = ((w * (0.2 + c * 0.25) + t * 28) % (w + 140)) - 70;
    const cy = h * (0.18 + (c % 2) * 0.1);
    ctx.fillStyle = 'rgba(255,255,255,0.18)';
    ctx.beginPath();
    ctx.ellipse(cx, cy, w * 0.1, h * 0.055, 0, 0, Math.PI * 2);
    ctx.ellipse(cx + w * 0.06, cy - h * 0.02, w * 0.07, h * 0.05, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Snow-capped Andean peaks
  ctx.fillStyle = '#0f1c3a';
  ctx.beginPath();
  ctx.moveTo(0, h * 0.76);
  ctx.lineTo(w * 0.24, h * 0.36);
  ctx.lineTo(w * 0.48, h * 0.65);
  ctx.lineTo(w * 0.74, h * 0.31);
  ctx.lineTo(w, h * 0.7);
  ctx.lineTo(w, h);
  ctx.lineTo(0, h);
  ctx.closePath();
  ctx.fill();

  // Snow caps
  ctx.fillStyle = 'rgba(224, 242, 254, 0.75)';
  ctx.beginPath();
  ctx.moveTo(w * 0.24, h * 0.36);
  ctx.lineTo(w * 0.17, h * 0.48);
  ctx.lineTo(w * 0.24, h * 0.45);
  ctx.lineTo(w * 0.31, h * 0.49);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(w * 0.74, h * 0.31);
  ctx.lineTo(w * 0.66, h * 0.44);
  ctx.lineTo(w * 0.74, h * 0.41);
  ctx.lineTo(w * 0.82, h * 0.45);
  ctx.closePath();
  ctx.fill();

  // Playful electric fence arcs & bouncing orb across Patagonia desert floor
  const fenceY = h * 0.76;
  ctx.fillStyle = '#1e1b2e';
  ctx.fillRect(0, fenceY, w, h - fenceY);

  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  for (let x = 0; x <= w; x += w / 24) {
    const jitter = Math.sin(t * 9 + x * 0.15 + seed) * 5;
    const yy = fenceY - h * 0.05 + jitter;
    if (x === 0) ctx.moveTo(x, yy);
    else ctx.lineTo(x, yy);
  }
  ctx.stroke();

  // Bouncing comedy star orb jumping across cable
  const jumpX = w * (0.45 + 0.35 * ((t * 0.35 + seed * 0.2) % 1));
  const jumpY = fenceY - h * 0.08 - Math.abs(Math.sin(t * 3.5 + seed)) * h * 0.22;
  ctx.fillStyle = palette[2];
  ctx.beginPath();
  ctx.arc(jumpX, jumpY, Math.min(w, h) * 0.045, 0, Math.PI * 2);
  ctx.fill();
}

function drawCyberVfxTheme(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  seed: number,
  palette: [string, string, string]
) {
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, '#040615');
  bg.addColorStop(0.55, '#190b33');
  bg.addColorStop(1, '#031224');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Volumetric cyber spotlight cone
  const cone = ctx.createRadialGradient(w * 0.65, h * 0.42, 12, w * 0.65, h * 0.42, w * 0.48);
  cone.addColorStop(0, 'rgba(56, 189, 248, 0.35)');
  cone.addColorStop(0.5, 'rgba(236, 72, 153, 0.18)');
  cone.addColorStop(1, 'transparent');
  ctx.fillStyle = cone;
  ctx.fillRect(0, 0, w, h);

  // Futuristic skyline towers with neon window strips
  const towers = 11;
  for (let i = 0; i < towers; i++) {
    const tw = w / towers;
    const tx = i * tw;
    const th = h * (0.28 + ((i * 7 + seed * 3) % 5) * 0.09);
    const ty = h - th;
    ctx.fillStyle = i % 2 === 0 ? '#070b1a' : '#0b1228';
    ctx.fillRect(tx, ty, tw + 1, th);

    ctx.fillStyle = i % 3 === 0 ? 'rgba(56, 189, 248, 0.55)' : 'rgba(244, 114, 182, 0.45)';
    ctx.fillRect(tx + tw * 0.2, ty + 8, tw * 0.6, 2.5);
  }

  // Rotating orbital holographic VFX target reticle
  const rx = w * 0.64;
  const ry = h * 0.44;
  const rr = Math.min(w, h) * 0.25;
  ctx.save();
  ctx.translate(rx, ry);
  ctx.rotate(t * 0.7 + seed);
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.8)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(0, 0, rr, 0, Math.PI * 1.45);
  ctx.stroke();

  ctx.rotate(-t * 1.5);
  ctx.strokeStyle = palette[2];
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, 0, rr * 0.68, 0.3, Math.PI * 1.2);
  ctx.stroke();
  ctx.restore();

  // Horizontal laser energy streak
  const sweepY = h * (0.25 + 0.45 * ((Math.sin(t * 2 + seed) + 1) / 2));
  const laser = ctx.createLinearGradient(0, sweepY, w, sweepY);
  laser.addColorStop(0, 'transparent');
  laser.addColorStop(0.5, 'rgba(56, 189, 248, 0.55)');
  laser.addColorStop(1, 'transparent');
  ctx.fillStyle = laser;
  ctx.fillRect(0, sweepY, w, 2);
}

function drawCinemaRoadTheme(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  seed: number,
  palette: [string, string, string]
) {
  const sky = ctx.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, '#09061a');
  sky.addColorStop(0.5, '#4c1d3d');
  sky.addColorStop(1, '#0f0b18');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);

  const sunX = w * 0.62;
  const sunY = h * 0.48;
  const sunR = Math.min(w, h) * 0.24;
  const sunGrad = ctx.createLinearGradient(sunX, sunY - sunR, sunX, sunY + sunR);
  sunGrad.addColorStop(0, '#fef08a');
  sunGrad.addColorStop(0.55, '#fb923c');
  sunGrad.addColorStop(1, '#ec4899');
  ctx.fillStyle = sunGrad;
  ctx.beginPath();
  ctx.arc(sunX, sunY, sunR, 0, Math.PI * 2);
  ctx.fill();

  // Canyon mesa silhouettes
  const hy = h * 0.66;
  ctx.fillStyle = '#12081c';
  ctx.beginPath();
  ctx.moveTo(0, hy);
  ctx.lineTo(w * 0.14, hy - h * 0.16);
  ctx.lineTo(w * 0.34, hy - h * 0.16);
  ctx.lineTo(w * 0.46, hy);
  ctx.lineTo(w * 0.72, hy);
  ctx.lineTo(w * 0.82, hy - h * 0.19);
  ctx.lineTo(w, hy - h * 0.15);
  ctx.lineTo(w, hy);
  ctx.closePath();
  ctx.fill();

  // Perspective highway + glowing animated lane streaks
  ctx.fillStyle = '#060812';
  ctx.fillRect(0, hy, w, h - hy);

  ctx.strokeStyle = `${palette[0]}88`;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(w * 0.58, hy);
  ctx.lineTo(w * 0.12, h);
  ctx.moveTo(w * 0.62, hy);
  ctx.lineTo(w * 0.94, h);
  ctx.stroke();

  // Animated center dashed road lines
  for (let d = 0; d < 6; d++) {
    const p = ((d / 6 + t * 0.45 + seed * 0.1) % 1);
    const y0 = hy + Math.pow(p, 1.8) * (h - hy);
    const y1 = hy + Math.pow(Math.min(1, p + 0.08), 1.8) * (h - hy);
    const x0 = w * 0.6 + (w * 0.53 - w * 0.6) * Math.pow(p, 1.8);
    const x1 = w * 0.6 + (w * 0.53 - w * 0.6) * Math.pow(Math.min(1, p + 0.08), 1.8);
    ctx.strokeStyle = '#fde047cc';
    ctx.lineWidth = 2 + p * 3;
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(x1, y1);
    ctx.stroke();
  }
}

function drawOceanTheme(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  seed: number,
  palette: [string, string, string]
) {
  const deep = ctx.createLinearGradient(0, 0, 0, h);
  deep.addColorStop(0, '#043859');
  deep.addColorStop(0.5, '#031d36');
  deep.addColorStop(1, '#020818');
  ctx.fillStyle = deep;
  ctx.fillRect(0, 0, w, h);

  // Volumetric underwater sunbeams
  for (let i = 0; i < 5; i++) {
    const sway = Math.sin(t * 0.7 + i + seed) * w * 0.04;
    const xTop = w * (0.12 + i * 0.19) + sway;
    const beamGrad = ctx.createLinearGradient(xTop, 0, xTop + w * 0.14, h * 0.9);
    beamGrad.addColorStop(0, 'rgba(56, 189, 248, 0.28)');
    beamGrad.addColorStop(0.65, 'rgba(16, 185, 129, 0.1)');
    beamGrad.addColorStop(1, 'transparent');
    ctx.fillStyle = beamGrad;
    ctx.beginPath();
    ctx.moveTo(xTop - w * 0.04, 0);
    ctx.lineTo(xTop + w * 0.05, 0);
    ctx.lineTo(xTop + w * 0.22, h);
    ctx.lineTo(xTop - w * 0.06, h);
    ctx.closePath();
    ctx.fill();
  }

  // Bioluminescent jellyfish drifting on the right
  for (let j = 0; j < 2; j++) {
    const jx = w * (0.72 + j * 0.14) + Math.sin(t * 1.1 + j) * 14;
    const jy = h * (0.28 + j * 0.22) + Math.cos(t * 1.3 + j) * 10;
    const jr = Math.min(w, h) * (0.065 - j * 0.015);
    const jGlow = ctx.createRadialGradient(jx, jy, 2, jx, jy, jr * 2.2);
    jGlow.addColorStop(0, 'rgba(56, 189, 248, 0.6)');
    jGlow.addColorStop(1, 'transparent');
    ctx.fillStyle = jGlow;
    ctx.beginPath();
    ctx.arc(jx, jy, jr * 2.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(125, 211, 252, 0.78)';
    ctx.beginPath();
    ctx.arc(jx, jy, jr, Math.PI, 0);
    ctx.fill();
    ctx.strokeStyle = 'rgba(186, 230, 253, 0.55)';
    ctx.lineWidth = 1.4;
    for (let tent = -1; tent <= 1; tent++) {
      ctx.beginPath();
      ctx.moveTo(jx + tent * jr * 0.45, jy);
      ctx.quadraticCurveTo(
        jx + tent * jr * 0.5 + Math.sin(t * 3 + tent) * 6,
        jy + jr * 0.9,
        jx + tent * jr * 0.35,
        jy + jr * 1.7
      );
      ctx.stroke();
    }
  }

  // Stylized gliding whale silhouette moving smoothly across t
  const progress = ((t * 0.14 + seed * 0.27) % 1.3) - 0.15;
  const wx = w * (0.22 + progress * 0.65);
  const wy = h * 0.48 + Math.sin(t * 1.4 + seed) * h * 0.05;
  const ws = Math.min(w, h) * 0.22;
  ctx.save();
  ctx.translate(wx, wy);
  ctx.rotate(Math.cos(t * 1.1) * 0.05);
  ctx.fillStyle = 'rgba(10, 20, 40, 0.82)';
  ctx.beginPath();
  ctx.ellipse(0, 0, ws * 1.35, ws * 0.42, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-ws * 1.15, 0);
  ctx.quadraticCurveTo(-ws * 1.65, -ws * 0.45, -ws * 1.75, -ws * 0.28);
  ctx.lineTo(-ws * 1.45, 0);
  ctx.lineTo(-ws * 1.75, ws * 0.28);
  ctx.quadraticCurveTo(-ws * 1.65, ws * 0.45, -ws * 1.15, 0);
  ctx.fill();
  ctx.strokeStyle = `${palette[2]}99`;
  ctx.lineWidth = Math.max(1.5, ws * 0.03);
  ctx.beginPath();
  ctx.ellipse(0, 0, ws * 1.35, ws * 0.42, 0, Math.PI * 1.05, Math.PI * 1.88);
  ctx.stroke();
  ctx.restore();

  // Seabed coral ridge silhouette
  ctx.fillStyle = 'rgba(2, 10, 26, 0.88)';
  ctx.beginPath();
  ctx.moveTo(0, h);
  for (let x = 0; x <= w; x += w / 8) {
    const ridgeY = h * 0.82 - Math.abs(Math.sin(x * 0.015 + seed)) * h * 0.14;
    ctx.lineTo(x, ridgeY);
  }
  ctx.lineTo(w, h);
  ctx.closePath();
  ctx.fill();

  // Rising bubbles
  for (let b = 0; b < 18; b++) {
    const bx = ((b * 97 + seed * 43) % (w * 0.92)) + w * 0.04 + Math.sin(t * 2 + b) * 6;
    const by = h - (((b * 61 + t * (48 + (b % 3) * 22)) % (h * 0.95)));
    const br = Math.max(2, Math.min(w, h) * (0.008 + (b % 4) * 0.004));
    ctx.strokeStyle = 'rgba(186, 230, 253, 0.58)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(bx, by, br, 0, Math.PI * 2);
    ctx.stroke();
  }
}

function drawAuroraTheme(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  seed: number,
  palette: [string, string, string]
) {
  const sky = ctx.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, '#020410');
  sky.addColorStop(0.55, '#071b2e');
  sky.addColorStop(1, '#091529');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);

  // Twinkling stars
  for (let s = 0; s < 36; s++) {
    const sx = ((s * 139 + seed * 71) % (w - 16)) + 8;
    const sy = ((s * 59 + seed * 37) % (h * 0.62)) + 6;
    const twinkle = 0.3 + 0.7 * Math.abs(Math.sin(t * 2.2 + s * 0.8));
    ctx.fillStyle = `rgba(241, 245, 249, ${twinkle.toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(sx, sy, s % 3 === 0 ? 1.8 : 1.1, 0, Math.PI * 2);
    ctx.fill();
  }

  // Flowing aurora curtains
  for (let ribbon = 0; ribbon < 3; ribbon++) {
    const phase = t * (0.9 + ribbon * 0.3) + seed + ribbon * 1.4;
    const yBase = h * (0.24 + ribbon * 0.08);
    const aurGrad = ctx.createLinearGradient(0, yBase - h * 0.16, 0, yBase + h * 0.18);
    aurGrad.addColorStop(0, 'transparent');
    aurGrad.addColorStop(0.45, ribbon === 1 ? 'rgba(56, 189, 248, 0.5)' : 'rgba(52, 211, 153, 0.58)');
    aurGrad.addColorStop(0.8, `${palette[2]}33`);
    aurGrad.addColorStop(1, 'transparent');
    ctx.fillStyle = aurGrad;

    ctx.beginPath();
    ctx.moveTo(0, yBase + Math.sin(phase) * h * 0.08);
    ctx.bezierCurveTo(
      w * 0.33,
      yBase - Math.cos(phase + 0.8) * h * 0.13,
      w * 0.66,
      yBase + Math.sin(phase + 1.9) * h * 0.13,
      w,
      yBase - Math.cos(phase + 2.4) * h * 0.08
    );
    ctx.lineTo(w, yBase + h * 0.22);
    ctx.lineTo(0, yBase + h * 0.22);
    ctx.closePath();
    ctx.fill();
  }

  // Faceted Arctic glacier/mountain silhouettes + glowing cyan rim
  const horizonY = h * 0.72;
  ctx.fillStyle = '#040a18';
  ctx.beginPath();
  ctx.moveTo(0, horizonY);
  const peaks = [0.0, 0.16, 0.31, 0.48, 0.65, 0.82, 1.0];
  peaks.forEach((px, idx) => {
    const peakH = idx % 2 === 1 ? h * (0.14 + ((seed + idx) % 3) * 0.05) : h * 0.03;
    ctx.lineTo(w * px, horizonY - peakH);
  });
  ctx.lineTo(w, horizonY);
  ctx.closePath();
  ctx.fill();

  // Water reflection strip
  const waterGrad = ctx.createLinearGradient(0, horizonY, 0, h);
  waterGrad.addColorStop(0, 'rgba(16, 185, 129, 0.3)');
  waterGrad.addColorStop(1, '#020612');
  ctx.fillStyle = waterGrad;
  ctx.fillRect(0, horizonY, w, h - horizonY);
}

function drawMusicTheme(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  seed: number,
  palette: [string, string, string]
) {
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, '#090314');
  bg.addColorStop(0.55, palette[1]);
  bg.addColorStop(1, '#04091b');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Stage spotlight beams
  for (let s = 0; s < 3; s++) {
    const sx = w * (0.2 + s * 0.3);
    const swing = Math.sin(t * 1.4 + s * 1.1 + seed) * w * 0.18;
    const beam = ctx.createLinearGradient(sx, 0, sx + swing, h);
    beam.addColorStop(0, s % 2 === 0 ? `${palette[0]}52` : 'rgba(56, 189, 248, 0.36)');
    beam.addColorStop(1, 'transparent');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(sx - 12, 0);
    ctx.lineTo(sx + 12, 0);
    ctx.lineTo(sx + swing + w * 0.14, h);
    ctx.lineTo(sx + swing - w * 0.14, h);
    ctx.closePath();
    ctx.fill();
  }

  // Flowing sound wave ribbons behind vinyl
  ctx.save();
  ctx.strokeStyle = 'rgba(244, 114, 182, 0.38)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  for (let x = 0; x <= w; x += w / 28) {
    const wy = h * 0.52 + Math.sin(x * 0.025 + t * 3.5 + seed) * h * 0.14;
    if (x === 0) ctx.moveTo(x, wy);
    else ctx.lineTo(x, wy);
  }
  ctx.stroke();
  ctx.restore();

  // Pulsing radial harmonic orb & vinyl disc
  const cx = w * 0.56;
  const cy = h * 0.48;
  const baseR = Math.min(w, h) * 0.24;
  const pulse = 1 + 0.09 * Math.sin(t * 5.2 + seed);

  const halo = ctx.createRadialGradient(cx, cy, baseR * 0.2, cx, cy, baseR * 1.95 * pulse);
  halo.addColorStop(0, `${palette[2]}6e`);
  halo.addColorStop(0.6, `${palette[0]}26`);
  halo.addColorStop(1, 'transparent');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(cx, cy, baseR * 1.95 * pulse, 0, Math.PI * 2);
  ctx.fill();

  const spokes = 42;
  for (let i = 0; i < spokes; i++) {
    const ang = (i / spokes) * Math.PI * 2 + t * 0.55;
    const amp = 0.25 + 0.75 * Math.abs(Math.sin(t * 4.8 + i * 0.55 + seed));
    const r0 = baseR * 1.05;
    const r1 = r0 + amp * baseR * 0.5;
    ctx.strokeStyle = i % 2 === 0 ? '#f472b6dd' : '#38bdf8dd';
    ctx.lineWidth = Math.max(2, Math.min(w, h) * 0.01);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
    ctx.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
    ctx.stroke();
  }

  ctx.fillStyle = '#090d1a';
  ctx.beginPath();
  ctx.arc(cx, cy, baseR * 0.95, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.18)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, baseR * 0.72, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = palette[0];
  ctx.beginPath();
  ctx.arc(cx, cy, baseR * 0.34, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#020617';
  ctx.beginPath();
  ctx.arc(cx, cy, baseR * 0.1, 0, Math.PI * 2);
  ctx.fill();
}

function drawTechTheme(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  seed: number,
  palette: [string, string, string]
) {
  const bg = ctx.createRadialGradient(w * 0.55, h * 0.45, 10, w * 0.55, h * 0.5, w * 0.78);
  bg.addColorStop(0, '#132444');
  bg.addColorStop(0.55, '#070e1d');
  bg.addColorStop(1, '#02040a');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Subtle calibration grid
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.1)';
  ctx.lineWidth = 1;
  const gridStep = Math.max(28, Math.round(Math.min(w, h) * 0.12));
  for (let gx = 0; gx < w; gx += gridStep) {
    ctx.beginPath();
    ctx.moveTo(gx, 0);
    ctx.lineTo(gx, h);
    ctx.stroke();
  }
  for (let gy = 0; gy < h; gy += gridStep) {
    ctx.beginPath();
    ctx.moveTo(0, gy);
    ctx.lineTo(w, gy);
    ctx.stroke();
  }

  // HDR Chromatic Prism + high-motion orbiting spheres
  const cx = w * 0.56;
  const cy = h * 0.46;
  const rad = Math.min(w, h) * 0.25;
  const rot = t * 0.9 + seed * 0.6;

  const glow = ctx.createRadialGradient(cx, cy, 4, cx, cy, rad * 1.9);
  glow.addColorStop(0, `${palette[0]}88`);
  glow.addColorStop(0.5, 'rgba(244, 114, 182, 0.28)');
  glow.addColorStop(1, 'transparent');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(cx, cy, rad * 1.9, 0, Math.PI * 2);
  ctx.fill();

  const offsets = [
    { dx: -5, color: 'rgba(244, 63, 94, 0.78)' },
    { dx: 0, color: 'rgba(56, 189, 248, 0.9)' },
    { dx: 5, color: 'rgba(251, 191, 36, 0.78)' },
  ];
  offsets.forEach(({ dx, color }) => {
    ctx.save();
    ctx.translate(cx + dx, cy);
    ctx.rotate(rot);
    ctx.strokeStyle = color;
    ctx.lineWidth = Math.max(2.2, rad * 0.045);
    ctx.beginPath();
    for (let v = 0; v < 6; v++) {
      const a = (v / 6) * Math.PI * 2;
      const px = Math.cos(a) * rad;
      const py = Math.sin(a) * rad;
      if (v === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.stroke();
    ctx.restore();
  });

  // High-motion calibration trail spheres (visually distinct across frames)
  for (let o = 0; o < 3; o++) {
    const oa = t * (1.8 + o * 0.6) + o * 2.1;
    const ox = cx + Math.cos(oa) * rad * (1.35 + o * 0.14);
    const oy = cy + Math.sin(oa * 1.5) * rad * 0.72;
    ctx.fillStyle = o === 0 ? '#38bdf8' : o === 1 ? '#fbbf24' : '#f472b6';
    ctx.beginPath();
    ctx.arc(ox, oy, Math.max(4, rad * 0.09), 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.strokeStyle = 'rgba(255,255,255,0.45)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(cx, cy, rad * 0.48, 0, Math.PI * 2);
  ctx.stroke();

  const colors = ['#38bdf8', '#22d3ee', '#34d399', '#fbbf24', '#f472b6', '#a855f7'];
  const sw = Math.min(w * 0.28, 160);
  const sh = Math.max(4, Math.round(h * 0.018));
  const sx0 = cx - sw / 2;
  const sy0 = h * 0.84;
  colors.forEach((c, idx) => {
    ctx.fillStyle = c;
    ctx.fillRect(sx0 + idx * (sw / colors.length), sy0, sw / colors.length + 0.5, sh);
  });
}

function drawSceneFrame(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  mascot: HTMLImageElement | null,
  params: {
    title: string;
    zoneLabel: string;
    channelName: string;
    palette: [string, string, string];
    seed: number;
    currentSec: number;
    totalSec: number;
    qualityLabel: string;
    altColorVariant?: boolean;
    hideTopTimerPill?: boolean;
    hideTopPills?: boolean;
    hideOverlayText?: boolean;
    hideProgressBar?: boolean;
    mascotOnRight?: boolean;
  }
) {
  const {
    title,
    zoneLabel,
    channelName,
    palette,
    seed,
    currentSec,
    totalSec,
    qualityLabel,
    altColorVariant,
    hideTopTimerPill,
    hideTopPills,
    hideOverlayText,
    hideProgressBar,
    mascotOnRight,
  } = params;
  const t = currentSec;
  const isPortrait = height > width;
  const theme = altColorVariant ? 'music' : pickSceneTheme(title, zoneLabel, seed);

  // 1. Bespoke Visual Scene Backdrop (zero text on thumbnails/sprites)
  switch (theme) {
    case 'woodland':
      drawWoodlandTheme(ctx, width, height, t, seed, palette);
      break;
    case 'clockwork':
      drawClockworkTheme(ctx, width, height, t, seed, palette);
      break;
    case 'dragon_ember':
      drawDragonEmberTheme(ctx, width, height, t, seed);
      break;
    case 'patagonia':
      drawPatagoniaTheme(ctx, width, height, t, seed, palette);
      break;
    case 'cyber_vfx':
      drawCyberVfxTheme(ctx, width, height, t, seed, palette);
      break;
    case 'ocean':
      drawOceanTheme(ctx, width, height, t, seed, palette);
      break;
    case 'aurora':
      drawAuroraTheme(ctx, width, height, t, seed, palette);
      break;
    case 'music':
      drawMusicTheme(ctx, width, height, t, seed, palette);
      break;
    case 'tech':
      drawTechTheme(ctx, width, height, t, seed, palette);
      break;
    case 'cinema_road':
    default:
      drawCinemaRoadTheme(ctx, width, height, t, seed, palette);
      break;
  }

  // Subtle edge vignette for cinematic depth
  const vignette = ctx.createRadialGradient(
    width * 0.5,
    height * 0.5,
    Math.min(width, height) * 0.25,
    width * 0.5,
    height * 0.5,
    Math.max(width, height) * 0.72
  );
  vignette.addColorStop(0, 'transparent');
  vignette.addColorStop(1, 'rgba(0, 4, 12, 0.42)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, width, height);

  // 2. Mascot integrated gracefully into scene composition
  const mascotRadius = mascotOnRight
    ? Math.min(width, height) * 0.27
    : hideOverlayText
      ? Math.min(width, height) * (isPortrait ? 0.19 : 0.155)
      : Math.min(width, height) * (isPortrait ? 0.21 : 0.19);
  const mascotX = mascotOnRight
    ? width * 0.78
    : hideOverlayText
      ? (isPortrait
          ? width * 0.5 + Math.sin(t * 1.1 + seed) * (width * 0.08)
          : width * (0.19 + ((seed % 2) * 0.04)) + Math.sin(t * 0.85 + seed) * (width * 0.035))
      : isPortrait
        ? width * 0.5 + Math.sin(t * 1.1) * (width * 0.06)
        : width * 0.22 + Math.sin(t * 0.9) * (width * 0.02);
  const mascotY = mascotOnRight
    ? height * 0.52
    : hideOverlayText
      ? (isPortrait ? height * 0.62 : height * 0.62)
      : (isPortrait ? height * 0.35 : height * 0.52);
  drawBlueTako(ctx, mascotX, mascotY, mascotRadius, mascot, t * 2.8 + seed, palette[0]);

  const pad = Math.round(Math.min(width, height) * 0.045);

  // 3. Top Pills (only shown during generated WebM video playback, NOT baked onto thumbnails)
  if (!hideTopPills) {
    const fontSizeSmall = Math.max(11, Math.round(Math.min(width, height) * 0.036));
    ctx.font = `bold ${fontSizeSmall}px sans-serif`;

    if (zoneLabel) {
      const zoneText = zoneLabel.toUpperCase();
      const zW = ctx.measureText(zoneText).width + fontSizeSmall * 1.4;
      const pillH = fontSizeSmall * 1.8;
      ctx.fillStyle = 'rgba(0, 4, 12, 0.72)';
      drawRoundedRectPath(ctx, pad, pad, zW, pillH, 999);
      ctx.fill();
      ctx.fillStyle = '#38bdf8';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(zoneText, pad + fontSizeSmall * 0.7, pad + pillH / 2);
    }

    if (!hideTopTimerPill) {
      const pillH = fontSizeSmall * 1.8;
      const timerStr = `${formatSecMMSS(currentSec)} / ${formatSecMMSS(totalSec)} • ${qualityLabel}`;
      const tW = ctx.measureText(timerStr).width + fontSizeSmall * 1.4;
      ctx.fillStyle = 'rgba(0, 4, 12, 0.78)';
      drawRoundedRectPath(ctx, width - pad - tW, pad, tW, pillH, 999);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      ctx.fillText(timerStr, width - pad - fontSizeSmall * 0.7, pad + pillH / 2);
    }
  }

  // 4. Video Title & Channel Overlay (kept ONLY for generated WebM fallback clips, hidden on thumbnails/sprites)
  if (!hideOverlayText && title) {
    const titleFontSize = Math.max(15, Math.round(Math.min(width, height) * (isPortrait ? 0.055 : 0.062)));
    ctx.font = `800 ${titleFontSize}px sans-serif`;
    ctx.textAlign = isPortrait ? 'center' : 'left';
    ctx.textBaseline = 'top';

    const textStartX = isPortrait ? width * 0.5 : width * 0.42;
    const textMaxW = isPortrait ? width * 0.86 : width * 0.52;
    const textStartY = isPortrait ? height * 0.54 : height * 0.34;
    const lines = wrapTextLines(ctx, title, textMaxW, 3);

    ctx.fillStyle = 'rgba(0,0,0,0.45)';
    lines.forEach((line, idx) => {
      ctx.fillText(line, textStartX + 2, textStartY + idx * titleFontSize * 1.25 + 2);
    });
    ctx.fillStyle = '#ffffff';
    lines.forEach((line, idx) => {
      ctx.fillText(line, textStartX, textStartY + idx * titleFontSize * 1.25);
    });

    if (channelName) {
      ctx.font = `600 ${Math.round(titleFontSize * 0.6)}px sans-serif`;
      ctx.fillStyle = '#cbd5e1';
      ctx.fillText(
        channelName,
        textStartX,
        textStartY + lines.length * titleFontSize * 1.25 + titleFontSize * 0.35
      );
    }
  }

  // 5. Embedded Timeline Progress Strip (only for offline WebM video playback)
  if (!hideProgressBar) {
    const barH = Math.max(4, Math.round(height * 0.012));
    const barY = height - barH - Math.round(pad * 0.45);
    const barX = pad;
    const barW = width - pad * 2;
    const pct = totalSec > 0 ? Math.min(1, Math.max(0.02, currentSec / totalSec)) : 0.05;
    ctx.fillStyle = 'rgba(255,255,255,0.16)';
    ctx.fillRect(barX, barY, barW, barH);
    ctx.fillStyle = altColorVariant ? '#f472b6' : '#38bdf8';
    ctx.fillRect(barX, barY, Math.round(barW * pct), barH);
  }
}

/**
 * Generates a pure visual-first Thumbnail Blob (zero baked-in text) and a 5x2 Sprite Sheet
 * JPEG Blob for interactive timeline scrubbing and mobile live peek previews.
 */
export async function generateThumbnailAndSprite(params: {
  title: string;
  zoneLabel: string;
  channelName: string;
  palette: [string, string, string];
  seed: number;
  totalSec: number;
  isShort: boolean;
  qualityLabel: string;
}): Promise<{ thumbnailBlob: Blob; spriteBlob: Blob; spriteMeta: SpriteSheetMeta }> {
  const mascot = await getMascotImage();
  const thumbW = params.isShort ? 360 : 640;
  const thumbH = params.isShort ? 640 : 360;

  // 1. Clean artwork Thumbnail (no baked text or duplicate pills — DOM handles interactive badges cleanly)
  const tCanvas = document.createElement('canvas');
  tCanvas.width = thumbW;
  tCanvas.height = thumbH;
  const tCtx = tCanvas.getContext('2d')!;
  drawSceneFrame(tCtx, thumbW, thumbH, mascot, {
    ...params,
    currentSec: 2.8 + (params.seed % 5) * 0.45,
    hideTopPills: true,
    hideTopTimerPill: true,
    hideOverlayText: true,
    hideProgressBar: true,
  });

  const thumbnailBlob = await new Promise<Blob>((resolve) => {
    tCanvas.toBlob((b) => resolve(b || new Blob([], { type: 'image/jpeg' })), 'image/jpeg', 0.86);
  });

  // 2. Sprite sheet (5 columns x 2 rows = 10 distinct animated frames spanning full motion cycle)
  const cols = 5;
  const rows = 2;
  const fw = params.isShort ? 90 : 160;
  const fh = params.isShort ? 160 : 90;
  const sCanvas = document.createElement('canvas');
  sCanvas.width = fw * cols;
  sCanvas.height = fh * rows;
  const sCtx = sCanvas.getContext('2d')!;

  const frameCanvas = document.createElement('canvas');
  frameCanvas.width = fw * 2;
  frameCanvas.height = fh * 2;
  const fCtx = frameCanvas.getContext('2d')!;

  const totalFrames = cols * rows;
  for (let i = 0; i < totalFrames; i++) {
    // Use rich phase spacing (0.6s..10.2s) so every frame advances spotlights, wings, whales & prisms dramatically
    const sampleSec = 0.6 + i * 0.95;
    drawSceneFrame(fCtx, frameCanvas.width, frameCanvas.height, mascot, {
      ...params,
      currentSec: sampleSec,
      hideTopPills: true,
      hideTopTimerPill: true,
      hideOverlayText: true,
      hideProgressBar: true,
    });
    const col = i % cols;
    const row = Math.floor(i / cols);
    sCtx.drawImage(frameCanvas, col * fw, row * fh, fw, fh);
  }

  const spriteBlob = await new Promise<Blob>((resolve) => {
    sCanvas.toBlob((b) => resolve(b || new Blob([], { type: 'image/jpeg' })), 'image/jpeg', 0.8);
  });

  return {
    thumbnailBlob,
    spriteBlob,
    spriteMeta: {
      cols,
      rows,
      frameWidth: fw,
      frameHeight: fh,
      intervalSec: Math.max(2, Math.round(params.totalSec / totalFrames)),
      totalFrames,
    },
  };
}

/**
 * Generates a clean Featured Carousel banner background with mascot positioned on the right
 * and zero baked-in text/pills so DOM typography renders cleanly on the left without overlap.
 */
export async function generateFeaturedBannerBlob(params: {
  palette: [string, string, string];
  seed: number;
  title?: string;
  zoneLabel?: string;
  altColorVariant?: boolean;
}): Promise<Blob> {
  const mascot = await getMascotImage();
  const width = 1280;
  const height = 520;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;

  drawSceneFrame(ctx, width, height, mascot, {
    title: params.title || '',
    zoneLabel: params.zoneLabel || '',
    channelName: '',
    palette: params.palette,
    seed: params.seed,
    currentSec: 2.2,
    totalSec: 6,
    qualityLabel: '',
    altColorVariant: params.altColorVariant,
    hideTopPills: true,
    hideOverlayText: true,
    hideProgressBar: true,
    mascotOnRight: true,
  });

  return new Promise((resolve) => {
    canvas.toBlob((b) => resolve(b || new Blob([], { type: 'image/jpeg' })), 'image/jpeg', 0.88);
  });
}

async function recordSingleCanvasClip(params: {
  width: number;
  height: number;
  title: string;
  zoneLabel: string;
  channelName: string;
  palette: [string, string, string];
  seed: number;
  totalDurationSec: number;
  sceneStartSec: number;
  qualityLabel: string;
  altColorVariant?: boolean;
  mascot: HTMLImageElement | null;
  recordWindowMs: number;
  allowAudio: boolean;
}): Promise<{ blob: Blob; mimeType: string; isWebm: boolean; recordedMs: number }> {
  if (typeof MediaRecorder === 'undefined') {
    throw new Error(lt('MediaRecorder is unavailable in this browser', 'MediaRecorder tidak tersedia di browser ini'));
  }

  const canvas = document.createElement('canvas');
  canvas.width = params.width;
  canvas.height = params.height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error(lt('Canvas 2D context is unavailable', 'Canvas 2D context tidak tersedia'));
  }
  if (typeof canvas.captureStream !== 'function') {
    throw new Error(lt('canvas.captureStream is not supported in this WebView', 'canvas.captureStream tidak didukung di WebView ini'));
  }

  const fps = params.width >= 1920 ? 14 : 18;
  let audioCtx: AudioContext | null = null;
  let audioTrack: MediaStreamTrack | null = null;
  let audioStopTimeout: number | null = null;
  let forceResolveTimeout: number | null = null;
  let drawInterval: number | null = null;

  const canvasStream = canvas.captureStream(fps);
  const combinedStream = new MediaStream();
  canvasStream.getVideoTracks().forEach((t) => combinedStream.addTrack(t));

  let hasLiveAudio = false;
  if (params.allowAudio) {
    try {
      audioCtx = acquireSharedAudioContext('demo-media-gen');
      if (audioCtx) {
        if (audioCtx.state === 'suspended') {
          await Promise.race([
            audioCtx.resume().catch(() => {}),
            new Promise((r) => setTimeout(r, 120)),
          ]);
        }

        if (audioCtx.state === 'running') {
          const dest = audioCtx.createMediaStreamDestination();
          const masterGain = audioCtx.createGain();
          masterGain.gain.value = 0.16;
          masterGain.connect(dest);

          // Sub-audible continuous carrier keeps Web Audio clock flowing cleanly across the window
          const carrier = audioCtx.createOscillator();
          const carrierGain = audioCtx.createGain();
          carrierGain.gain.value = 0.0005;
          carrier.frequency.setValueAtTime(110, audioCtx.currentTime);
          carrier.connect(carrierGain);
          carrierGain.connect(masterGain);

          const nowAudio = audioCtx.currentTime;
          const totalAudioSec = (params.recordWindowMs + 150) / 1000;
          carrier.start(nowAudio);
          carrier.stop(nowAudio + totalAudioSec);

          // Unique pentatonic melody based on seed + scene offset
          const scaleHz = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25];
          const stepMs = 190;
          const notesCount = Math.max(3, Math.floor(params.recordWindowMs / stepMs));
          const sceneShift = Math.floor(params.sceneStartSec);

          for (let n = 0; n < notesCount; n++) {
            const osc = audioCtx.createOscillator();
            const noteGain = audioCtx.createGain();
            const freq = scaleHz[(params.seed * 3 + sceneShift + n * 2) % scaleHz.length];
            osc.type = (params.seed + sceneShift) % 2 === 0 ? 'triangle' : 'sine';
            const startT = nowAudio + 0.02 + (n * stepMs) / 1000;
            const endT = startT + 0.16;
            osc.frequency.setValueAtTime(freq, startT);

            noteGain.gain.setValueAtTime(0.001, startT);
            noteGain.gain.exponentialRampToValueAtTime(0.45, startT + 0.025);
            noteGain.gain.exponentialRampToValueAtTime(0.001, endT);

            osc.connect(noteGain);
            noteGain.connect(masterGain);
            osc.start(startT);
            osc.stop(endT + 0.02);
          }

          const candidateTrack = dest.stream.getAudioTracks()[0] || null;
          if (candidateTrack && candidateTrack.readyState === 'live') {
            audioTrack = candidateTrack;
            combinedStream.addTrack(audioTrack);
            hasLiveAudio = true;
          }
        }
      }
    } catch {
      hasLiveAudio = false;
    }
  }

  const { mimeType, isWebm } = pickDemoRecorderMimeType(hasLiveAudio);

  // Draw initial frame immediately before starting recorder
  drawSceneFrame(ctx, params.width, params.height, params.mascot, {
    title: params.title,
    zoneLabel: params.zoneLabel,
    channelName: params.channelName,
    palette: params.palette,
    seed: params.seed,
    currentSec: params.sceneStartSec,
    totalSec: params.totalDurationSec,
    qualityLabel: params.qualityLabel,
    altColorVariant: params.altColorVariant,
  });

  const chunks: BlobPart[] = [];
  const bps =
    params.width >= 3840
      ? 2_800_000
      : params.width >= 1920
        ? 1_500_000
        : params.width >= 1280
          ? 900_000
          : 480_000;

  let recorder: MediaRecorder;
  try {
    recorder = new MediaRecorder(combinedStream, { mimeType, videoBitsPerSecond: bps });
  } catch {
    recorder = new MediaRecorder(combinedStream);
  }

  const rawBlob = await new Promise<Blob>((resolve, reject) => {
    let animId = 0;
    let settled = false;
    const startTs = performance.now();

    const finishSuccess = () => {
      if (settled) return;
      settled = true;
      cancelAnimationFrame(animId);
      if (drawInterval !== null) {
        clearInterval(drawInterval);
        drawInterval = null;
      }
      resolve(new Blob(chunks, { type: recorder.mimeType || mimeType }));
    };

    const finishError = (err: unknown) => {
      if (settled) return;
      settled = true;
      cancelAnimationFrame(animId);
      if (drawInterval !== null) {
        clearInterval(drawInterval);
        drawInterval = null;
      }
      reject(err instanceof Error ? err : new Error('MediaRecorder error'));
    };

    recorder.ondataavailable = (ev) => {
      if (ev.data && ev.data.size > 0) chunks.push(ev.data);
    };

    recorder.onerror = (ev) => {
      finishError(new Error((ev as any)?.error?.message || 'MediaRecorder error'));
    };

    recorder.onstop = () => {
      finishSuccess();
    };

    const drawCurrentFrame = () => {
      if (settled) return;
      const elapsedSec = (performance.now() - startTs) / 1000;
      drawSceneFrame(ctx, params.width, params.height, params.mascot, {
        title: params.title,
        zoneLabel: params.zoneLabel,
        channelName: params.channelName,
        palette: params.palette,
        seed: params.seed,
        currentSec: Math.min(params.totalDurationSec, params.sceneStartSec + elapsedSec),
        totalSec: params.totalDurationSec,
        qualityLabel: params.qualityLabel,
        altColorVariant: params.altColorVariant,
      });
    };

    const renderLoop = () => {
      if (settled) return;
      drawCurrentFrame();
      if (performance.now() - startTs < params.recordWindowMs) {
        animId = requestAnimationFrame(renderLoop);
      }
    };

    // Start MediaRecorder cleanly and keep frame draws ticking even if background rAF throttles
    recorder.start(250);
    drawCurrentFrame();
    animId = requestAnimationFrame(renderLoop);
    drawInterval = window.setInterval(drawCurrentFrame, Math.max(40, Math.round(1000 / fps)));

    audioStopTimeout = window.setTimeout(() => {
      try {
        if (recorder.state !== 'inactive') {
          recorder.stop();
        } else {
          finishSuccess();
        }
      } catch (err) {
        finishError(err);
      }
    }, params.recordWindowMs);

    // Hang watchdog in case onstop never fires in a throttled Android WebView
    forceResolveTimeout = window.setTimeout(() => {
      if (chunks.length > 0) {
        finishSuccess();
      } else {
        finishError(new Error('MediaRecorder onstop timeout'));
      }
    }, params.recordWindowMs + 1800);
  }).finally(() => {
    if (audioStopTimeout !== null) clearTimeout(audioStopTimeout);
    if (forceResolveTimeout !== null) clearTimeout(forceResolveTimeout);
    if (drawInterval !== null) clearInterval(drawInterval);
    combinedStream.getTracks().forEach((t) => t.stop());
    if (audioCtx) {
      audioCtx = null;
      releaseSharedAudioContext('demo-media-gen');
    }
  });

  return {
    blob: rawBlob,
    mimeType: recorder.mimeType || mimeType,
    isWebm,
    recordedMs: params.recordWindowMs,
  };
}

export async function verifyPlayableVideoBlob(blob: Blob): Promise<{ playable: boolean; durationSec: number }> {
  if (typeof document === 'undefined' || blob.size < 1024) {
    return { playable: false, durationSec: 0 };
  }
  return new Promise((resolve) => {
    let url = '';
    const v = document.createElement('video');
    let done = false;
    const cleanup = () => {
      if (url) {
        try {
          URL.revokeObjectURL(url);
        } catch {}
      }
      v.removeAttribute('src');
      try {
        v.load();
      } catch {}
    };
    const finish = (playable: boolean, durationSec: number) => {
      if (done) return;
      done = true;
      window.clearTimeout(timer);
      cleanup();
      resolve({ playable, durationSec });
    };
    const timer = window.setTimeout(() => finish(false, 0), 1800);
    v.preload = 'metadata';
    v.muted = true;
    v.playsInline = true;
    v.onloadedmetadata = () => {
      const hasDims = v.videoWidth > 0 && v.videoHeight > 0;
      const finiteDur = Number.isFinite(v.duration) && v.duration > 0.25 ? v.duration : 0;
      finish(hasDims && finiteDur > 0, finiteDur);
    };
    v.onerror = () => finish(false, 0);
    try {
      url = URL.createObjectURL(blob);
      v.src = url;
    } catch {
      finish(false, 0);
    }
  });
}

export const BUNDLED_DEMO_CLIP_DURATION_SEC = 6;

export async function fetchBundledDemoVideo(
  isPortrait: boolean
): Promise<{ blob: Blob; mimeType: string; durationSec: number }> {
  const candidates = isPortrait
    ? ['./KuropeningV.mp4', '/KuropeningV.mp4']
    : ['./KuropeningH.mp4', '/KuropeningH.mp4'];

  for (const url of candidates) {
    try {
      const resp = await fetch(url);
      if (resp.ok) {
        const raw = await resp.blob();
        if (raw.size > 1024) {
          const mp4Blob = raw.type ? raw : new Blob([raw], { type: 'video/mp4' });
          return {
            blob: mp4Blob,
            mimeType: 'video/mp4',
            durationSec: BUNDLED_DEMO_CLIP_DURATION_SEC,
          };
        }
      }
    } catch {
      // try next candidate
    }
  }
  throw new Error(lt('Failed to load bundled demo video asset', 'Gagal memuat aset video demo bawaan'));
}

/**
 * Generates a real playable & seekable browser video file using Canvas + Web Audio API + MediaRecorder.
 * Verifies the resulting Blob via an offscreen <video> decoder and falls back to the bundled
 * KuropeningH.mp4 / KuropeningV.mp4 clip whenever MediaRecorder is unavailable or unplayable.
 */
export async function generateBrowserDemoVideo(params: {
  width: number;
  height: number;
  title: string;
  zoneLabel: string;
  channelName: string;
  palette: [string, string, string];
  seed: number;
  durationSec: number;
  qualityLabel: VideoQuality | 'alt';
  altColorVariant?: boolean;
  multiScene?: boolean;
}): Promise<{ blob: Blob; mimeType: string; durationSec: number }> {
  const isPortrait = params.height > params.width;
  try {
    const mascot = await getMascotImage();
    const useMultiScene = params.multiScene !== false && params.durationSec >= 18;
    const sceneOffsetsSec = useMultiScene
      ? [0, Math.max(2, Math.round(params.durationSec * 0.52))]
      : [0];
    const recordWindowMs = useMultiScene ? 750 : 900;

    const clips: { blob: Blob; recordedMs: number }[] = [];
    let detectedIsWebm = true;
    let detectedMimeType = 'video/webm';

    for (let sIdx = 0; sIdx < sceneOffsetsSec.length; sIdx++) {
      const sceneStartSec = sceneOffsetsSec[sIdx];
      let attempt = await recordSingleCanvasClip({
        width: params.width,
        height: params.height,
        title: params.title,
        zoneLabel: params.zoneLabel,
        channelName: params.channelName,
        palette: params.palette,
        seed: params.seed,
        totalDurationSec: params.durationSec,
        sceneStartSec,
        qualityLabel: params.qualityLabel.toUpperCase(),
        altColorVariant: params.altColorVariant,
        mascot,
        recordWindowMs,
        allowAudio: true,
      });

      // Retry cleanly in video-only mode if MediaRecorder with Opus returned an empty/broken clip
      if (attempt.blob.size < 1024) {
        attempt = await recordSingleCanvasClip({
          width: params.width,
          height: params.height,
          title: params.title,
          zoneLabel: params.zoneLabel,
          channelName: params.channelName,
          palette: params.palette,
          seed: params.seed,
          totalDurationSec: params.durationSec,
          sceneStartSec,
          qualityLabel: params.qualityLabel.toUpperCase(),
          altColorVariant: params.altColorVariant,
          mascot,
          recordWindowMs,
          allowAudio: false,
        });
      }

      detectedIsWebm = attempt.isWebm;
      detectedMimeType = attempt.mimeType;
      clips.push({ blob: attempt.blob, recordedMs: attempt.recordedMs });

      if (!detectedIsWebm) {
        break;
      }
    }

    const candidateBlob = detectedIsWebm
      ? await stitchAndMakeSeekableDemoWebm(clips, params.durationSec)
      : clips[0].blob;
    const candidateMime = detectedIsWebm ? 'video/webm' : detectedMimeType || 'video/mp4';

    const check = await verifyPlayableVideoBlob(candidateBlob);
    if (check.playable) {
      return {
        blob: candidateBlob,
        mimeType: candidateMime,
        durationSec: detectedIsWebm
          ? params.durationSec
          : Math.max(1, Math.round(check.durationSec)),
      };
    }
  } catch (err) {
    logger.warn('demoMediaGenerator', 'Browser video synth fallback ke MP4 bawaan', { err });
  }

  return fetchBundledDemoVideo(isPortrait);
}

/**
 * Generates a short looping WAV audio track purely via PCM synthesis (< 5ms, no UI blocking)
 * so videos can test multi-audio dubbing switches ("Dubbing Indonesia (demo)", "English (demo)").
 */
export function generateDemoAudioWavBlob(seed: number, variant: 'id' | 'en', durationSec = 8): Blob {
  const sampleRate = 16000;
  const numSamples = Math.floor(sampleRate * durationSec);
  const buffer = new ArrayBuffer(44 + numSamples * 2);
  const view = new DataView(buffer);

  const writeStr = (offset: number, s: string) => {
    for (let i = 0; i < s.length; i++) view.setUint8(offset + i, s.charCodeAt(i));
  };

  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + numSamples * 2, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true); // PCM
  view.setUint16(22, 1, true); // mono
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, 'data');
  view.setUint32(40, numSamples * 2, true);

  const baseFreq = variant === 'id' ? 330 : 440;
  const notes = variant === 'id' ? [1, 1.125, 1.25, 1.5, 1.333] : [1, 1.2, 1.5, 1.66, 2];

  for (let i = 0; i < numSamples; i++) {
    const t = i / sampleRate;
    const beatIdx = Math.floor(t * 2.5 + seed) % notes.length;
    const freq = baseFreq * notes[beatIdx];
    const env = Math.sin(Math.PI * ((t * 2.5) % 1));
    const sample = Math.sin(2 * Math.PI * freq * t) * 0.25 * env;
    view.setInt16(44 + i * 2, Math.max(-32767, Math.min(32767, Math.floor(sample * 32767))), true);
  }

  return new Blob([buffer], { type: 'audio/wav' });
}

function formatVttTimestamp(sec: number): string {
  const clamped = Math.max(0, sec);
  const totalMs = Math.round(clamped * 1000);
  const ms = totalMs % 1000;
  const totalSec = Math.floor(totalMs / 1000);
  const s = totalSec % 60;
  const totalMin = Math.floor(totalSec / 60);
  const m = totalMin % 60;
  const h = Math.floor(totalMin / 60);
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}.${String(ms).padStart(3, '0')}`;
}

export function generateDemoVttBlob(
  title: string,
  durationSec: number,
  lang: 'id' | 'en',
  description?: string
): Blob {
  const safeDur = Math.max(12, Math.round(durationSec || 30));
  const cleanTitle = title.trim();
  const descParts = (description || '')
    .split(/(?<=[.!?])\s+|\s+—\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 4);

  const poolId = [
    `Selamat datang di KuroTube: ${cleanTitle}`,
    ...descParts,
    'Memasuki bagian pembuka dengan detail visual dan tata suara jernih.',
    'Menampilkan adegan utama secara sinkron mengikuti alur pemutaran.',
    'Perhatikan detail gerakan, warna, dan transisi antar adegan.',
    'Kualitas pemutaran adaptif menjaga gambar dan takarir tetap presisi.',
    'Anda dapat mengganti bahasa takarir atau mengaktifkan mode dwibahasa kapan saja.',
    'Memasuki segmen akhir dan ringkasan tayangan.',
    `Terima kasih telah menonton ${cleanTitle} di KuroTube.`,
  ];

  const poolEn = [
    formatMessage(enSeed.demoVtt.welcome, { title: cleanTitle }),
    ...descParts,
    enSeed.demoVtt.opening,
    enSeed.demoVtt.mainScene,
    enSeed.demoVtt.motionClarity,
    enSeed.demoVtt.adaptivePlayback,
    enSeed.demoVtt.switchTracks,
    enSeed.demoVtt.closing,
    formatMessage(enSeed.demoVtt.thanks, { title: cleanTitle }),
  ];

  const templates = lang === 'id' ? poolId : poolEn;
  const cueStep = safeDur <= 24 ? Math.max(4, Math.floor(safeDur / 4)) : 8;
  const lines: string[] = ['WEBVTT', ''];

  let cursor = 0;
  let idx = 0;
  while (cursor < safeDur) {
    const nextCursor =
      safeDur - cursor <= cueStep + 3 ? safeDur : Math.min(safeDur, cursor + cueStep);
    if (nextCursor <= cursor) break;

    let cueText: string;
    if (idx === 0) {
      cueText = templates[0];
    } else if (nextCursor >= safeDur) {
      cueText = templates[templates.length - 1];
    } else {
      const middlePool = templates.slice(1, -1);
      cueText = middlePool[(idx - 1) % middlePool.length] || templates[0];
    }

    lines.push(`${idx + 1}`);
    lines.push(`${formatVttTimestamp(cursor)} --> ${formatVttTimestamp(nextCursor)}`);
    lines.push(cueText);
    lines.push('');

    cursor = nextCursor;
    idx += 1;
  }

  return new Blob([lines.join('\n')], { type: 'text/vtt' });
}

export function canAttempt4KDemo(): boolean {
  try {
    const cores = typeof navigator !== 'undefined' ? navigator.hardwareConcurrency || 2 : 2;
    const devMem = typeof navigator !== 'undefined' ? (navigator as any).deviceMemory : undefined;
    const ua = typeof navigator !== 'undefined' ? navigator.userAgent || '' : '';
    const isAndroidWebView = /Android/i.test(ua) || /\bwv\b/i.test(ua);
    if (isAndroidWebView) return false;
    if (cores < 4) return false;
    if (typeof devMem === 'number' && devMem < 8) return false;
    const testCanvas = document.createElement('canvas');
    testCanvas.width = 3840;
    testCanvas.height = 2160;
    const ctx = testCanvas.getContext('2d');
    const ok = Boolean(ctx);
    testCanvas.width = 1;
    testCanvas.height = 1;
    return ok;
  } catch {
    return false;
  }
}
