import React from 'react';
import ReactDOM from 'react-dom/client';
import { App } from './App';
import './index.css';
import { installGlobalNoEmojiGuard } from './utils/noEmoji';
import {
  hydrateSettingsCacheBeforeFirstPaint,
  initSettingsService,
} from './services/settingsService';
import { logger } from './utils/logger';
import { getLocaleNative, isRtlLanguage, normalizeLanguage } from './i18n/localeRegistry';

installGlobalNoEmojiGuard();

// Synchronous pre-paint hydration of theme, contrast, font scale, motion, and touch target tokens
try {
  hydrateSettingsCacheBeforeFirstPaint();
} catch (err) {
  logger.warn('main', 'Pre-paint settings hydration failed', { err });
}

if (typeof window !== 'undefined') {
  window.addEventListener('error', (ev) => {
    logger.error('window.error', ev.message || 'Unhandled error', {
      filename: ev.filename,
      lineno: ev.lineno,
      colno: ev.colno,
    });
  });
  window.addEventListener('unhandledrejection', (ev) => {
    logger.error('window.unhandledrejection', 'Unhandled promise rejection', {
      reason: ev.reason instanceof Error ? ev.reason.message : String(ev.reason),
    });
  });
}

try {
  initSettingsService();
} catch (err) {
  logger.warn('main', 'Settings service init error', { err });
}

try {
  const initialLang = normalizeLanguage(localStorage.getItem('kurotube_lang'));
  const nativeDict = getLocaleNative(initialLang);
  document.documentElement.lang = initialLang;
  document.documentElement.dir = isRtlLanguage(initialLang) ? 'rtl' : 'ltr';
  const nativeJson = JSON.stringify(nativeDict);
  window.AndroidPermission?.syncNativeStrings?.(nativeJson);
  if (initialLang === 'en') {
    window.AndroidPermission?.syncNativeEnStrings?.(nativeJson);
  }
  window.AndroidPermission?.setAppLanguage?.(initialLang);
} catch {
  // Ignore when native Android bridge is unavailable
}

if (import.meta.env.DEV) {
  void import('./utils/devPerfMonitor').then((m) => m.initDevPerfMonitor());
}

// Safe PWA Service Worker registration (skip inside Android WebView where WebViewClient handles virtual host assets)
const isAndroidWebViewEnv =
  typeof window !== 'undefined' &&
  (Boolean((window as any).AndroidSplash?.isAvailable?.()) ||
    Boolean((window as any).AndroidPlayer?.isAvailable?.()) ||
    window.location.protocol === 'file:');

if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
  if (isAndroidWebViewEnv) {
    navigator.serviceWorker
      .getRegistrations()
      .then((regs) => regs.forEach((reg) => void reg.unregister()))
      .catch(() => undefined);
  } else if (window.location.protocol.startsWith('http') && !import.meta.env.DEV) {
    window.addEventListener('load', () => {
      navigator.serviceWorker
        .register('./sw.js')
        .then((reg) => {
          reg.addEventListener('updatefound', () => {
            const nextWorker = reg.installing;
            if (!nextWorker) return;
            nextWorker.addEventListener('statechange', () => {
              if (nextWorker.state === 'installed' && navigator.serviceWorker.controller) {
                window.dispatchEvent(
                  new CustomEvent('kurotube:sw-update-available', { detail: { registration: reg } })
                );
              }
            });
          });
        })
        .catch((err) => {
          logger.debug('main', 'Service Worker registration skipped', { err });
        });
    });
  }
}

let isMounted = false;

function renderNativeMountFallback(rootElement: HTMLElement, err: unknown) {
  const msg = err instanceof Error ? err.message : String(err || 'Unknown mount error');
  try {
    (window as any).__kuroBootError = msg.slice(0, 240);
  } catch (winErr) {
    logger.debug('main', 'Unable to attach __kuroBootError', { winErr });
  }
  rootElement.innerHTML = '';
  const box = document.createElement('div');
  box.setAttribute('data-testid', 'boot_fallback_overlay');
  box.style.cssText =
    'min-height:100vh;width:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px;background:#00040C;color:#f1f5f9;text-align:center;font-family:sans-serif;box-sizing:border-box;';
  const fallbackLang = (() => {
    try {
      const stored = localStorage.getItem('kurotube_lang');
      if (stored) return normalizeLanguage(stored);
      return normalizeLanguage(document.documentElement.lang);
    } catch {
      return normalizeLanguage(document.documentElement.lang);
    }
  })();
  const fallbackNative = getLocaleNative(fallbackLang);
  const title = document.createElement('h2');
  title.style.cssText = 'margin:0 0 8px;font-size:18px;font-weight:700;';
  title.textContent = fallbackNative.bootFailedTitle;
  const detail = document.createElement('p');
  detail.style.cssText = 'margin:0 0 18px;font-size:13px;color:#94a3b8;max-width:360px;word-break:break-word;';
  detail.textContent = msg;
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.style.cssText =
    'min-height:48px;padding:0 24px;border:none;border-radius:999px;background:#2596be;color:#fff;font-size:14px;font-weight:600;cursor:pointer;';
  btn.textContent = fallbackNative.bootReload;
  btn.onclick = () => window.location.reload();
  box.appendChild(title);
  box.appendChild(detail);
  box.appendChild(btn);
  rootElement.appendChild(box);
}

function mount(): boolean {
  if (isMounted) return true;
  const rootElement = document.getElementById('root');
  if (rootElement) {
    isMounted = true;
    try {
      ReactDOM.createRoot(rootElement).render(
        <React.StrictMode>
          <App />
        </React.StrictMode>
      );
      (window as any).__kuroAppMounted = true;
      (window as any).__kuroBootError = null;
      requestAnimationFrame(() => {
        try {
          window.AndroidSplash?.onSplashReady?.();
        } catch (splashErr) {
          logger.debug('main', 'AndroidSplash bridge unavailable', { splashErr });
        }
      });
      logger.info('main', 'KuroTube mounted successfully');
    } catch (err) {
      logger.error('main', 'KuroTube mount error', { err });
      renderNativeMountFallback(rootElement, err);
    }
    return true;
  }
  return false;
}

function startMounting() {
  if (mount()) return;

  // Poll until #root element is ready in DOM
  const interval = setInterval(() => {
    if (mount()) {
      clearInterval(interval);
    }
  }, 16);

  setTimeout(() => clearInterval(interval), 5000);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', startMounting);
} else {
  startMounting();
}

