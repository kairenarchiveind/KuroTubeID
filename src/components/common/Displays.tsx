import React, { useState, useEffect, useLayoutEffect, useRef } from 'react';
import { cn } from '../../utils';
import { useMediaUrl } from '../../hooks/useMediaUrl';
import { getAvatarFrameVisual } from '../../services/shopCosmeticStyles';
import { FrameCraftOverlaySvg } from '../gamification/CosmeticVisualPrimitives';
import { useAppStore } from '../../store/useAppStore';
import { tx } from '../../i18n';

// Global Toast Container (disabled per user request — no floating popups)
export const ToastContainer: React.FC = React.memo(() => null);

// Skeleton Shimmer Loader
export interface SkeletonProps {
  width?: string | number;
  height?: string | number;
  rounded?: string;
  className?: string;
}

export const Skeleton: React.FC<SkeletonProps> = React.memo(({
  width = '100%',
  height = '1rem',
  rounded = 'rounded-xl',
  className = '',
}) => {
  return (
    <div
      className={cn('bg-[#1a2030] animate-shimmer overflow-hidden', rounded, className)}
      style={{ width, height }}
    />
  );
});

// Avatar Component
export interface AvatarProps {
  src?: string;
  alt?: string;
  fallbackText?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  online?: boolean;
  frameId?: string | null;
  className?: string;
}

const AVATAR_SIZE_CLASSES = {
  sm: 'w-7 h-7 text-xs',
  md: 'w-9 h-9 text-sm',
  lg: 'w-12 h-12 text-base',
  xl: 'w-16 h-16 text-xl',
};

export const Avatar: React.FC<AvatarProps> = React.memo(({
  src,
  alt,
  fallbackText = 'KT',
  size = 'md',
  online,
  frameId,
  className = '',
}) => {
  const language = useAppStore((s) => s.language);
  const resolvedAlt = alt ?? (tx(language, "User Avatar", "Avatar Pengguna"));
  const isStorage = typeof src === 'string' && (src.startsWith('idb://') || src.startsWith('storage://'));
  const resolvedSrc = useMediaUrl(isStorage ? src : undefined);
  const displaySrc = isStorage ? resolvedSrc : src || '';
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const hasError = Boolean(displaySrc) && failedSrc === displaySrc;

  useEffect(() => {
    if (failedSrc && failedSrc !== displaySrc) {
      setFailedSrc(null);
    }
  }, [displaySrc, failedSrc]);

  const customFrameStyle = frameId ? getAvatarFrameVisual(frameId) : null;

  return (
    <div className={cn('relative inline-flex items-center justify-center shrink-0 rounded-full', className)}>
      <div
        style={
          customFrameStyle
            ? { backgroundImage: customFrameStyle.gradientCss, boxShadow: `0 0 10px ${customFrameStyle.glowColor}` }
            : undefined
        }
        className={cn(
          "rounded-full overflow-hidden flex items-center justify-center font-['KuroFont'] font-bold select-none",
          customFrameStyle ? 'p-[2px]' : 'bg-[#334155]/90 ring-1 ring-white/25 p-[1.5px]',
          AVATAR_SIZE_CLASSES[size]
        )}
      >
        {!hasError && displaySrc ? (
          <img
            src={displaySrc}
            alt={resolvedAlt}
            loading="eager"
            decoding="sync"
            draggable={false}
            onError={() => setFailedSrc(displaySrc)}
            className="w-full h-full object-cover rounded-full block [backface-visibility:hidden]"
          />
        ) : (
          <div className="w-full h-full bg-[#141824] text-slate-100 flex items-center justify-center rounded-full">
            {fallbackText}
          </div>
        )}
      </div>

      {customFrameStyle && (
        <div className="absolute -inset-1 pointer-events-none z-10">
          <FrameCraftOverlaySvg frameStyle={customFrameStyle} />
        </div>
      )}

      {online !== undefined && (
        <span
          className={cn(
            'absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-[#0e121a] z-20',
            online ? 'bg-emerald-400' : 'bg-slate-500'
          )}
        />
      )}
    </div>
  );
});

// Badge Component
export interface BadgeProps {
  children: React.ReactNode;
  variant?: 'ocean' | 'sakura' | 'warning' | 'neutral' | 'live';
  size?: 'sm' | 'md';
  className?: string;
}

const BADGE_VARIANT_STYLES = {
  ocean: 'bg-[#2596be]/20 text-[#38bdf8] border-[#2596be]/40',
  sakura: 'bg-[#f472b6]/20 text-[#f472b6] border-[#f472b6]/40',
  warning: 'bg-[#fbbf24]/20 text-[#fbbf24] border-[#fbbf24]/40',
  neutral: 'bg-slate-800 text-slate-300 border-slate-700',
  live: 'bg-red-500 text-white font-black animate-pulse border-red-600',
};

const BADGE_SIZE_STYLES = {
  sm: 'text-[11px] px-2 py-1 rounded-md border leading-none',
  md: 'text-xs px-3 py-1.5 rounded-lg border leading-none',
};

export const Badge: React.FC<BadgeProps> = React.memo(({
  children,
  variant = 'ocean',
  size = 'sm',
  className = '',
}) => {
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center font-['KuroFont'] font-semibold tracking-wide select-none leading-none text-center",
        BADGE_VARIANT_STYLES[variant],
        BADGE_SIZE_STYLES[size],
        className
      )}
    >
      <span className="inline-flex items-center justify-center leading-none text-center">{children}</span>
    </span>
  );
});

// Chip (Filter tag / Category pill)
export interface ChipProps {
  label: string;
  active?: boolean;
  onClick?: () => void;
  icon?: React.ReactNode;
  className?: string;
}

export const Chip: React.FC<ChipProps> = React.memo(({
  label,
  active = false,
  onClick,
  icon,
  className = '',
}) => {
  return (
    <button
      onClick={onClick}
      className={cn(
        "kuro-press inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold transition-colors duration-150 select-none outline-none font-['KuroFont'] whitespace-nowrap leading-none text-center cursor-pointer",
        active
          ? 'bg-[#2596be] text-white border border-[#38a9d1]'
          : 'bg-[#1a2030] hover:bg-[#242e44] text-slate-300 border border-[#242e44]/60',
        className
      )}
    >
      {icon && <span className="inline-flex shrink-0 items-center justify-center">{icon}</span>}
      <span className="inline-flex items-center justify-center leading-none text-center">{label}</span>
    </button>
  );
});

// Lazy Image Helper with explicit dimensions and seamless fallback resolution
export interface LazyImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  fallbackSrc?: string;
  aspectRatio?: string; // e.g., '16/9' or '9/16'
  containerClassName?: string;
}

export const LazyImage: React.FC<LazyImageProps> = React.memo(({
  src,
  alt,
  fallbackSrc,
  aspectRatio = '16/9',
  containerClassName = '',
  className = '',
  ...props
}) => {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const resolvedPrimary = useMediaUrl(src);
  const resolvedFallback = useMediaUrl(fallbackSrc);
  const safePrimary =
    resolvedPrimary ||
    (src && !src.startsWith('idb://') && !src.startsWith('storage://') ? src : '');
  const safeFallback =
    resolvedFallback ||
    (fallbackSrc && !fallbackSrc.startsWith('idb://') && !fallbackSrc.startsWith('storage://')
      ? fallbackSrc
      : '');

  const [useFallback, setUseFallback] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  const activeSrc = useFallback || !safePrimary ? safeFallback : safePrimary;

  useEffect(() => {
    setUseFallback(false);
    setHasError(false);
    setIsLoaded(false);
  }, [safePrimary, safeFallback]);

  // Synchronously reveal already-cached / preloaded images even if onLoad fired before listener attached
  useLayoutEffect(() => {
    const img = imgRef.current;
    if (img && activeSrc && img.complete) {
      if (img.naturalWidth > 0) {
        setIsLoaded(true);
        setHasError(false);
      }
    }
  }, [activeSrc]);

  const handleImgError = () => {
    if (!useFallback && safeFallback && safeFallback !== activeSrc) {
      setUseFallback(true);
      setIsLoaded(false);
      setHasError(false);
    } else {
      setHasError(true);
    }
  };

  return (
    <div
      className={cn('relative overflow-hidden bg-[#141824]', containerClassName)}
      style={{ aspectRatio }}
    >
      {!isLoaded && !hasError && (
        <Skeleton className="absolute inset-0 w-full h-full rounded-none" />
      )}

      {hasError ? (
        <div className="relative w-full h-full bg-[#121826] flex items-center justify-center overflow-hidden select-none">
          <div className="w-11 h-11 rounded-full bg-[#1b2436] border border-[#2c3a54] text-[#38bdf8] flex items-center justify-center">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>
      ) : activeSrc ? (
        <img
          ref={imgRef}
          src={activeSrc}
          alt={alt}
          loading="eager"
          decoding="async"
          onLoad={() => {
            setIsLoaded(true);
            setHasError(false);
          }}
          onError={handleImgError}
          className={cn(
            'w-full h-full object-cover transition-opacity duration-200',
            isLoaded ? 'opacity-100' : 'opacity-0',
            className
          )}
          {...props}
        />
      ) : null}
    </div>
  );
});
