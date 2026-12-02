/**
 * WCAG 2.1 relative luminance & contrast ratio utilities (Part B: B-05)
 */

export interface RgbColor {
  r: number;
  g: number;
  b: number;
}

export function hexToRgb(hex: string): RgbColor | null {
  const cleaned = String(hex || '').trim().replace(/^#/, '');
  if (!/^[0-9a-fA-F]{6}$/.test(cleaned)) return null;
  return {
    r: parseInt(cleaned.slice(0, 2), 16),
    g: parseInt(cleaned.slice(2, 4), 16),
    b: parseInt(cleaned.slice(4, 6), 16),
  };
}

export function rgbToHex(rgb: RgbColor): string {
  const clamp = (n: number) => Math.max(0, Math.min(255, Math.round(n)));
  const toHex = (n: number) => clamp(n).toString(16).padStart(2, '0');
  return `#${toHex(rgb.r)}${toHex(rgb.g)}${toHex(rgb.b)}`;
}

export function relativeLuminance(rgb: RgbColor): number {
  const linearize = (v: number) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * linearize(rgb.r) + 0.7152 * linearize(rgb.g) + 0.0722 * linearize(rgb.b);
}

export function computeContrastRatio(fgHex: string, bgHex: string): number {
  const fg = hexToRgb(fgHex);
  const bg = hexToRgb(bgHex);
  if (!fg || !bg) return 1;
  const l1 = relativeLuminance(fg);
  const l2 = relativeLuminance(bg);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return Number(((lighter + 0.05) / (darker + 0.05)).toFixed(2));
}

/**
 * Adjusts foreground color lightness against background until it meets minRatio (4.5 for AA normal text).
 */
export function autoCorrectForegroundForContrast(
  fgHex: string,
  bgHex: string,
  minRatio = 4.5
): string {
  const fg = hexToRgb(fgHex);
  const bg = hexToRgb(bgHex);
  if (!fg || !bg) return '#38bdf8';

  if (computeContrastRatio(fgHex, bgHex) >= minRatio) {
    return rgbToHex(fg);
  }

  const bgLum = relativeLuminance(bg);
  const lighten = bgLum < 0.5;
  const target: RgbColor = lighten ? { r: 255, g: 255, b: 255 } : { r: 9, g: 13, b: 22 };

  for (let step = 1; step <= 40; step++) {
    const t = step / 40;
    const candidate: RgbColor = {
      r: fg.r + (target.r - fg.r) * t,
      g: fg.g + (target.g - fg.g) * t,
      b: fg.b + (target.b - fg.b) * t,
    };
    const hex = rgbToHex(candidate);
    if (computeContrastRatio(hex, bgHex) >= minRatio) {
      return hex;
    }
  }
  return lighten ? '#ffffff' : '#090d16';
}
