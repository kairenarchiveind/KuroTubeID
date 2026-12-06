import { Component, ErrorInfo, ReactNode } from 'react';
import { logger } from '../../utils/logger';
import { useAppStore } from '../../store/useAppStore';
import { tx, normalizeLanguage } from '../../i18n';
import type { Language } from '../../types';

interface Props {
  children: ReactNode;
  fallbackTitle?: string;
  onReset?: () => void;
  resetKey?: string | number;
  compact?: boolean;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

function getLang(): Language {
  try {
    return normalizeLanguage(useAppStore.getState().language);
  } catch {
    return 'en';
  }
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidUpdate(prevProps: Props) {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false, error: null });
    }
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    logger.error('ErrorBoundary', 'KuroTube caught an unhandled UI error', {
      message: error?.message,
      componentStack: errorInfo?.componentStack?.slice(0, 600),
    });
    try {
      (window as any).__kuroLastError = error?.message || String(error);
    } catch {}
  }

  private handleReset = () => {
    this.setState({ hasError: false, error: null });
    this.props.onReset?.();
  };

  private handleGoHome = () => {
    try {
      window.location.hash = '#/';
    } catch {}
    this.setState({ hasError: false, error: null });
    this.props.onReset?.();
  };

  public render() {
    if (this.state.hasError) {
      const lang = getLang();
      if (this.props.compact) {
        return (
          <div className="p-3 rounded-xl bg-[#141824] border border-red-500/30 text-center font-['KuroFont']">
            <p className="text-xs font-bold text-slate-200 mb-2">
              {this.props.fallbackTitle || tx(lang, 'Component failed to load', 'Komponen gagal dimuat')}
            </p>
            <button
              type="button"
              data-sfx="confirm"
              onClick={this.handleReset}
              className="min-h-[44px] px-4 py-2 rounded-full bg-[#2596be] hover:bg-[#1f7fa3] text-white text-xs font-bold cursor-pointer"
            >
              {tx(lang, 'Reload', 'Muat Ulang')}
            </button>
          </div>
        );
      }

      const errorText =
        typeof this.state.error?.message === 'string' && this.state.error.message.trim().length > 0
          ? this.state.error.message
          : tx(
              lang,
              'Tako noticed an unexpected issue loading this view. Use the actions below to recover.',
              'Maaf, Tako mendeteksi gangguan saat memuat halaman ini. Silakan klik tombol di bawah untuk mencoba kembali.'
            );
      const sanitizedStack = (this.state.error?.stack || '')
        .split('\n')
        .slice(0, 6)
        .join('\n')
        .replace(/token=[^&\s]+/gi, 'token=[redacted]');

      return (
        <div
          data-testid="error_boundary_fallback"
          className="min-h-[55vh] w-full flex flex-col items-center justify-center p-6 text-center bg-[#00040C] text-slate-100 font-['KuroFont']"
        >
          <div className="mb-4 w-20 h-20 rounded-2xl bg-[#111827] border border-[#2596be]/40 flex items-center justify-center">
            <svg viewBox="0 0 64 64" className="w-12 h-12 text-[#38bdf8]" fill="none" aria-hidden="true">
              <circle cx="32" cy="28" r="18" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="2.5" />
              <circle cx="25" cy="27" r="2.5" fill="currentColor" />
              <circle cx="39" cy="27" r="2.5" fill="currentColor" />
              <path d="M25 36c2-2.5 12-2.5 14 0" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M18 44c0 4 4 7 6 7M28 45c0 4 1 7 2 7M36 45c0 4-1 7-2 7M46 44c0 4-4 7-6 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          </div>

          <h2 className="text-xl sm:text-2xl font-bold text-slate-100 mb-2 font-['KuroFont']">
            {this.props.fallbackTitle || tx(lang, 'Oops! Something went wrong', 'Aduh! Terjadi Kesalahan')}
          </h2>

          <p className="text-sm text-slate-400 max-w-md mb-4 break-words">
            {errorText}
          </p>

          {sanitizedStack && (
            <details className="w-full max-w-md mb-5 text-left rounded-xl border border-[#242e44] bg-[#141824] p-3 text-[11px] text-slate-400">
              <summary className="cursor-pointer font-semibold text-slate-200">
                {tx(lang, 'Technical details', 'Detail teknis')}
              </summary>
              <pre className="mt-2 whitespace-pre-wrap break-all font-mono text-[10px] text-slate-400">
                {sanitizedStack}
              </pre>
            </details>
          )}

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              data-sfx="confirm"
              onClick={this.handleReset}
              className="min-h-[48px] px-6 py-2.5 rounded-full bg-[#2596be] hover:bg-[#1f7fa3] text-white text-sm font-bold cursor-pointer"
            >
              {tx(lang, 'Try Again', 'Coba Lagi')}
            </button>
            <button
              type="button"
              data-sfx="navigation"
              onClick={this.handleGoHome}
              className="min-h-[48px] px-6 py-2.5 rounded-full bg-white/10 hover:bg-white/15 text-slate-200 text-sm font-bold cursor-pointer"
            >
              {tx(lang, 'Go Home', 'Ke Beranda')}
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
