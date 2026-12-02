import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { viteSingleFile } from 'vite-plugin-singlefile';
import postcss from 'postcss';
import path from 'path';

function clampByte(v: number): number {
  const n = Math.round(v * 255);
  return n < 0 ? 0 : n > 255 ? 255 : n;
}

function srgbGamma(linear: number): number {
  if (linear <= 0.0031308) return 12.92 * linear;
  return 1.055 * Math.pow(linear, 1 / 2.4) - 0.055;
}

function labToSrgb(L: number, a: number, b: number): [number, number, number] {
  const eps = 216 / 24389;
  const kappa = 24389 / 27;
  const fy = (L + 16) / 116;
  const fx = a / 500 + fy;
  const fz = fy - b / 200;
  const fx3 = fx * fx * fx;
  const fz3 = fz * fz * fz;
  const xr = fx3 > eps ? fx3 : (116 * fx - 16) / kappa;
  const yr = L > kappa * eps ? fy * fy * fy : L / kappa;
  const zr = fz3 > eps ? fz3 : (116 * fz - 16) / kappa;

  const X = xr * 0.9642956764295677;
  const Y = yr;
  const Z = zr * 0.8251046025104602;

  const rLin = 3.1338561 * X - 1.6168667 * Y - 0.4906146 * Z;
  const gLin = -0.9787684 * X + 1.9161415 * Y + 0.0334540 * Z;
  const bLin = 0.0719453 * X - 0.2289914 * Y + 1.4052427 * Z;

  return [
    clampByte(srgbGamma(rLin)),
    clampByte(srgbGamma(gLin)),
    clampByte(srgbGamma(bLin)),
  ];
}

function parseAlphaToken(alphaRaw: string | undefined): number {
  if (!alphaRaw) return 1;
  const s = alphaRaw.trim();
  if (s.endsWith('%')) {
    const p = parseFloat(s.slice(0, -1));
    return Number.isFinite(p) ? Math.max(0, Math.min(1, p / 100)) : 1;
  }
  const n = parseFloat(s);
  return Number.isFinite(n) ? Math.max(0, Math.min(1, n)) : 1;
}

function convertLabCalls(value: string): string {
  return value.replace(
    /\blab\(\s*([+-]?(?:\d+\.?\d*|\.\d+)%?)\s+([+-]?(?:\d+\.?\d*|\.\d+))\s+([+-]?(?:\d+\.?\d*|\.\d+))(?:\s*\/\s*([^)]+))?\s*\)/gi,
    (_m, lRaw, aRaw, bRaw, alphaRaw) => {
      const L = lRaw.endsWith('%') ? parseFloat(lRaw) : parseFloat(lRaw);
      const a = parseFloat(aRaw);
      const b = parseFloat(bRaw);
      if (![L, a, b].every(Number.isFinite)) return _m;
      const [r, g, bl] = labToSrgb(L, a, b);
      const alpha = parseAlphaToken(alphaRaw);
      if (alpha >= 0.999) return `rgb(${r}, ${g}, ${bl})`;
      return `rgba(${r}, ${g}, ${bl}, ${Number(alpha.toFixed(4))})`;
    }
  );
}

function parseHexToRgb(hex: string): [number, number, number] | null {
  const clean = hex.replace('#', '').trim();
  if (clean.length === 3) {
    return [
      parseInt(clean[0] + clean[0], 16),
      parseInt(clean[1] + clean[1], 16),
      parseInt(clean[2] + clean[2], 16),
    ];
  }
  if (clean.length === 6) {
    return [
      parseInt(clean.slice(0, 2), 16),
      parseInt(clean.slice(2, 4), 16),
      parseInt(clean.slice(4, 6), 16),
    ];
  }
  return null;
}

function parseRgbString(colorStr: string): [number, number, number] | null {
  const s = colorStr.trim();
  if (s.startsWith('#')) return parseHexToRgb(s);
  const m = s.match(/^rgb\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)$/i);
  if (m) return [Number(m[1]), Number(m[2]), Number(m[3])];
  return null;
}

function convertColorMixCalls(value: string, varMap: Map<string, string>): string {
  if (!value.includes('color-mix(')) return value;
  let updated = value.replace(
    /color-mix\(\s*in\s+(?:oklab|lab|srgb)\s*,\s*(var\([^)]+\)|#[0-9a-fA-F]{3,6}|rgb\([^)]+\))\s+([0-9.]+)%\s*,\s*transparent\s*\)/gi,
    (match, colorExpr, pctRaw) => {
      const pct = parseFloat(pctRaw);
      if (!Number.isFinite(pct)) return match;
      let resolved = colorExpr.trim();
      if (resolved.startsWith('var(')) {
        const varName = resolved.slice(4, -1).trim();
        const lookedUp = varMap.get(varName);
        if (!lookedUp) return match;
        resolved = lookedUp;
      }
      const rgb = parseRgbString(resolved);
      if (!rgb) return match;
      const alpha = Math.max(0, Math.min(1, pct / 100));
      return `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${Number(alpha.toFixed(4))})`;
    }
  );
  // Fallback for color-mix(in oklab, rgba(...) var(--tw-shadow-alpha), transparent) or currentcolor
  updated = updated.replace(
    /color-mix\(\s*in\s+(?:oklab|lab|srgb)\s*,\s*(rgba\([^)]+\))\s+[^,]+,\s*transparent\s*\)/gi,
    '$1'
  );
  updated = updated.replace(
    /color-mix\(\s*in\s+(?:oklab|lab|srgb)\s*,\s*currentcolor\s+([0-9.]+)%\s*,\s*transparent\s*\)/gi,
    'currentcolor'
  );
  return updated;
}

function stripModernColorSpaceInGradients(value: string): string {
  if (!value.includes('oklab') && !value.includes('oklch') && !value.includes('lab')) {
    return value;
  }
  return value.replace(
    /\s+in\s+(?:oklab|lab|oklch|lch|srgb(?:-linear)?|hsl|hwb)(?:\s+(?:shorter|longer|increasing|decreasing)\s+hue)?\b/gi,
    ''
  );
}

function transformCssForAndroidWebView(rawCss: string): string {
  const root = postcss.parse(rawCss);

  // 1. Unwrap all @layer blocks in declaration/cascade order; drop empty/statement layers
  let foundLayer = true;
  while (foundLayer) {
    foundLayer = false;
    root.walkAtRules('layer', (atRule) => {
      foundLayer = true;
      if (!atRule.nodes || atRule.nodes.length === 0) {
        atRule.remove();
      } else {
        atRule.replaceWith(atRule.nodes);
      }
    });
  }

  // 2. Unwrap Tailwind's --tw-* property defaults @supports wrapper so Chrome 80+ always defines them
  root.walkAtRules('supports', (atRule) => {
    if (
      atRule.params.includes('-webkit-hyphens:none') &&
      atRule.params.includes('margin-trim:block') &&
      atRule.nodes &&
      atRule.nodes.length > 0
    ) {
      atRule.replaceWith(atRule.nodes);
    }
  });

  // 3. Convert lab() -> rgb()/rgba() everywhere & strip oklab from gradient interpolation
  root.walkDecls((decl) => {
    if (decl.value.includes('lab(')) {
      decl.value = convertLabCalls(decl.value);
    }
    if (
      decl.prop === '--tw-gradient-position' ||
      decl.value.includes('gradient(') ||
      decl.value.includes(' in oklab')
    ) {
      decl.value = stripModernColorSpaceInGradients(decl.value);
    }
  });

  // 4. Collect theme color variables for resolving color-mix(in oklab, var(--color-...) P%, transparent)
  const themeVars = new Map<string, string>();
  root.walkDecls((decl) => {
    if (decl.prop.startsWith('--color-') && !decl.value.includes('color-mix(')) {
      themeVars.set(decl.prop, decl.value.trim());
    }
  });

  // 5. Convert color-mix(..., transparent) to rgba(...)
  root.walkDecls((decl) => {
    if (decl.value.includes('color-mix(')) {
      decl.value = convertColorMixCalls(decl.value, themeVars);
    }
  });

  // 6. Unwrap @supports (color:lab(...)) and @supports (color:color-mix(...)) if children are now sRGB-compatible
  root.walkAtRules('supports', (atRule) => {
    if (
      atRule.params.includes('lab(') ||
      atRule.params.includes('color-mix(')
    ) {
      let hasModernColor = false;
      atRule.walkDecls((d) => {
        if (
          d.value.includes('lab(') ||
          d.value.includes('oklab(') ||
          d.value.includes('oklch(') ||
          d.value.includes('color-mix(')
        ) {
          hasModernColor = true;
        }
      });
      if (!hasModernColor && atRule.nodes && atRule.nodes.length > 0) {
        atRule.replaceWith(atRule.nodes);
      }
    }
  });

  // 7. Add vh fallback immediately before any dvh declaration (Chromium < 108)
  root.walkDecls((decl) => {
    if (/\d+(?:\.\d+)?dvh\b/i.test(decl.value) && decl.parent) {
      const fallbackVal = decl.value.replace(/(\d+(?:\.\d+)?)dvh\b/gi, '$1vh');
      const prev = decl.prev();
      if (!(prev && prev.type === 'decl' && prev.prop === decl.prop && prev.value === fallbackVal)) {
        decl.cloneBefore({ value: fallbackVal });
      }
    }
  });

  return root.toString();
}

function androidWebViewCssCompat(): Plugin {
  return {
    name: 'android-webview-css-compat',
    enforce: 'post',
    generateBundle(_options, bundle) {
      for (const item of Object.values(bundle)) {
        if (item.type === 'asset' && item.fileName.endsWith('.css') && typeof item.source === 'string') {
          item.source = transformCssForAndroidWebView(item.source);
        } else if (item.type === 'asset' && item.fileName.endsWith('.html') && typeof item.source === 'string') {
          item.source = item.source.replace(
            /<style([^>]*)>([\s\S]*?)<\/style>/gi,
            (_m, attrs, css) => `<style${attrs}>${transformCssForAndroidWebView(css)}</style>`
          );
        }
      }
    },
    transformIndexHtml(html) {
      return html.replace(
        /<style([^>]*)>([\s\S]*?)<\/style>/gi,
        (_m, attrs, css) => `<style${attrs}>${transformCssForAndroidWebView(css)}</style>`
      );
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    viteSingleFile(),
    androidWebViewCssCompat(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
  base: './',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    target: 'es2020',
    cssTarget: 'chrome80',
    modulePreload: false,
  },
  server: {
    port: 3000,
    host: '0.0.0.0',
  },
});
