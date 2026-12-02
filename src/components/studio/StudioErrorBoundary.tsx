import { Component, ErrorInfo, ReactNode } from 'react';
import { RetryIcon } from '../icons/KuroIcons';
import { useAppStore } from '../../store/useAppStore';
import { logger } from '../../utils/logger';
import { lt } from '../../i18n';

interface Props {
  children: ReactNode;
  onReset?: () => void;
}

interface State {
  hasError: boolean;
  errorMessage: string;
}

export class StudioErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    errorMessage: '',
  };

  public static getDerivedStateFromError(error: Error): State {
    const lang = useAppStore.getState().language;
    return {
      hasError: true,
      errorMessage:
        error?.message ||
        lt(
          'An issue occurred while loading the KuroTube Studio panel.',
          'Terjadi kendala saat memuat panel KuroTube Studio.',
          lang
        ),
    };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    logger.error('StudioErrorBoundary', 'Uncaught error in Studio', {
      message: error?.message,
      componentStack: errorInfo?.componentStack?.slice(0, 300),
    });
  }

  private handleReset = () => {
    this.setState({ hasError: false, errorMessage: '' });
    this.props.onReset?.();
  };

  public render() {
    if (this.state.hasError) {
      const lang = useAppStore.getState().language;
      return (
        <div className="min-h-[360px] flex flex-col items-center justify-center p-6 rounded-2xl bg-[#0a1222] border border-[#1d2c46] text-center font-['KuroFont']">
          <img
            src="./KuroCon.png"
            alt="Kuro Studio"
            decoding="sync"
            className="w-20 h-20 object-contain"
          />
          <h2 className="mt-4 text-lg font-bold text-white">
            {lt('KuroTube Studio Encountered an Error', 'KuroTube Studio Menemukan Gangguan', lang)}
          </h2>
          <p className="mt-1.5 text-xs sm:text-sm text-slate-400 max-w-md break-words">
            {this.state.errorMessage}
          </p>
          <button
            type="button"
            data-sfx="confirm"
            onClick={this.handleReset}
            className="mt-5 inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-[#2596be] hover:bg-[#38bdf8] text-[#050811] font-bold text-xs sm:text-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
          >
            <RetryIcon size={18} />
            <span>{lt('Reload Studio', 'Muat Ulang Studio', lang)}</span>
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
