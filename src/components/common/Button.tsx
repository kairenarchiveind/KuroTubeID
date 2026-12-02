import React, { useRef, useCallback, useEffect } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils';
import { TAP_SCALE, useAppReducedMotion } from '../../config/transitions';
import { SfxAttrValue } from '../../config/sfxConfig';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'icon' | 'outline' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  sfx?: SfxAttrValue;
  testId?: string;
}

const SIZE_STYLES = {
  sm: 'text-xs px-3.5 py-2 gap-1.5 min-h-[44px]',
  md: 'text-sm px-5 py-2.5 gap-2 min-h-[44px]',
  lg: 'text-base px-6 py-3 gap-2.5 min-h-[48px]',
} as const;

const VARIANT_STYLES = {
  primary:
    'bg-[#2596be] text-white hover:bg-[#1e81a6]',
  secondary:
    'bg-[#162236] text-sky-100 border border-[#2a3f63] hover:bg-[#1d2d47] hover:border-[#38bdf8]/60 hover:text-[#38bdf8]',
  ghost:
    'bg-transparent hover:bg-slate-700/30 text-slate-200 active:bg-slate-700/50',
  outline:
    'bg-transparent border border-slate-700 hover:border-[#2596be] text-slate-200 hover:text-[#38bdf8]',
  danger:
    'bg-red-600 hover:bg-red-700 text-white',
  icon:
    'p-2 bg-slate-800/75 hover:bg-slate-700/80 text-slate-200 rounded-full min-w-[44px] min-h-[44px]',
} as const;

const BASE_STYLES =
  "relative inline-flex items-center justify-center font-['KuroFont',sans-serif] font-semibold rounded-xl overflow-hidden transition-colors duration-150 select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#00040C] disabled:opacity-50 disabled:cursor-not-allowed text-center leading-none cursor-pointer";

export const Button: React.FC<ButtonProps> = React.memo(({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  leftIcon,
  rightIcon,
  className = '',
  disabled,
  onClick,
  onPointerDown,
  sfx,
  testId,
  ...props
}) => {
  const reducedMotion = useAppReducedMotion();
  const rippleLayerRef = useRef<HTMLSpanElement | null>(null);
  const cleanupTimersRef = useRef<Set<ReturnType<typeof setTimeout>>>(new Set());

  useEffect(() => {
    return () => {
      cleanupTimersRef.current.forEach((t) => clearTimeout(t));
      cleanupTimersRef.current.clear();
    };
  }, []);

  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLButtonElement>) => {
      onPointerDown?.(e);
      if (disabled || isLoading) return;
      const host = rippleLayerRef.current;
      if (!host) return;

      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const span = document.createElement('span');
      span.className = 'kuro-ripple';
      span.style.left = `${x}px`;
      span.style.top = `${y}px`;

      const removeSpan = () => {
        span.removeEventListener('animationend', removeSpan);
        if (span.parentNode === host) {
          host.removeChild(span);
        }
      };

      span.addEventListener('animationend', removeSpan, { once: true });
      host.appendChild(span);

      const fallbackTimer = setTimeout(() => {
        cleanupTimersRef.current.delete(fallbackTimer);
        removeSpan();
      }, 550);
      cleanupTimersRef.current.add(fallbackTimer);
    },
    [disabled, isLoading, onPointerDown]
  );

  return (
    <motion.button
      whileTap={disabled || isLoading || reducedMotion ? undefined : { scale: TAP_SCALE }}
      transition={{ duration: 0.12 }}
      className={cn(BASE_STYLES, SIZE_STYLES[size], VARIANT_STYLES[variant], className)}
      disabled={disabled || isLoading}
      onPointerDown={handlePointerDown}
      onClick={onClick}
      {...(props as any)}
      data-testid={testId ?? (props as { 'data-testid'?: string })['data-testid']}
      data-sfx={sfx ?? (props as { 'data-sfx'?: SfxAttrValue })['data-sfx']}
    >
      {/* Zero-React-rerender GPU CSS ripple host */}
      <span
        ref={rippleLayerRef}
        aria-hidden="true"
        className="absolute inset-0 overflow-hidden pointer-events-none"
      />

      {isLoading ? (
        <svg
          className="animate-spin -ml-1 mr-2 h-4 w-4 text-current"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          ></path>
        </svg>
      ) : (
        leftIcon && <span className="inline-flex shrink-0" aria-hidden="true">{leftIcon}</span>
      )}

      <span className="inline-flex items-center justify-center leading-none text-center">
        {children}
      </span>

      {!isLoading && rightIcon && <span className="inline-flex shrink-0" aria-hidden="true">{rightIcon}</span>}
    </motion.button>
  );
});
Button.displayName = 'Button';

const ICON_BTN_SIZES = {
  sm: 'min-w-[44px] min-h-[44px] p-2',
  md: 'min-w-[44px] min-h-[44px] p-2',
  lg: 'min-w-[48px] min-h-[48px] p-2.5',
} as const;

export const IconButton: React.FC<
  Omit<ButtonProps, 'size'> & {
    size?: 'sm' | 'md' | 'lg';
    'aria-label': string;
  }
> = React.memo(({ children, className = '', size = 'md', ...props }) => {
  return (
    <Button
      variant="ghost"
      className={cn('rounded-full !px-0 flex items-center justify-center shrink-0', ICON_BTN_SIZES[size], className)}
      {...props}
    >
      {children}
    </Button>
  );
});
IconButton.displayName = 'IconButton';
