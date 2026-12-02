import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../../utils';
import {
  DURATION_REDUCED,
  EASE_ENTER,
  EASE_EXIT,
  applyEphemeralCompositorHint,
  clearEphemeralCompositorHint,
  getBackdropTransition,
  getModalDialogTransition,
  getPopoverTransition,
  useAppReducedMotion,
} from '../../config/transitions';
import { SfxAttrValue } from '../../config/sfxConfig';
import { soundManager } from '../../services/soundManager';
import { useAppStore } from '../../store/useAppStore';
import { tx } from '../../i18n';

// Modal / Accessible Dialog Component
export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: React.ReactNode;
  children: React.ReactNode;
  footer?: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  initialFocusSelector?: string;
}

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export const Modal: React.FC<ModalProps> = React.memo(({
  isOpen,
  onClose,
  title,
  children,
  footer,
  size = 'md',
  className = '',
  initialFocusSelector,
}) => {
  const reduced = useAppReducedMotion();
  const language = useAppStore((s) => s.language);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const scrimRef = useRef<HTMLDivElement | null>(null);
  const prevFocusedRef = useRef<HTMLElement | null>(null);
  const titleId = React.useId();

  useEffect(() => {
    if (isOpen) {
      prevFocusedRef.current = document.activeElement as HTMLElement | null;
      document.body.style.overflow = 'hidden';

      // Move initial focus inside dialog safely after mount frame
      const focusTimer = window.setTimeout(() => {
        const root = dialogRef.current;
        if (!root) return;
        const explicit = initialFocusSelector
          ? root.querySelector<HTMLElement>(initialFocusSelector)
          : null;
        if (explicit) {
          explicit.focus();
          return;
        }
        const first = root.querySelector<HTMLElement>(FOCUSABLE_SELECTOR);
        if (first) first.focus();
        else root.focus();
      }, 20);

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          soundManager.playCancel();
          onClose();
          return;
        }
        if (e.key === 'Tab' && dialogRef.current) {
          const focusables = Array.from(
            dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
          ).filter((el) => el.offsetParent !== null || el === document.activeElement);
          if (focusables.length === 0) {
            e.preventDefault();
            dialogRef.current.focus();
            return;
          }
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (e.shiftKey) {
            if (document.activeElement === first || !dialogRef.current.contains(document.activeElement)) {
              e.preventDefault();
              last.focus();
            }
          } else if (document.activeElement === last || !dialogRef.current.contains(document.activeElement)) {
            e.preventDefault();
            first.focus();
          }
        }
      };

      window.addEventListener('keydown', handleKeyDown);
      return () => {
        window.clearTimeout(focusTimer);
        document.body.style.overflow = '';
        window.removeEventListener('keydown', handleKeyDown);
        // Restore focus to opener trigger on close (B-03)
        try {
          if (prevFocusedRef.current && document.body.contains(prevFocusedRef.current)) {
            prevFocusedRef.current.focus();
          }
        } catch {
          // ignore unmounted target
        }
      };
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose, initialFocusSelector]);

  const sizeClasses = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-lg',
  };

  const backdropCfg = getBackdropTransition(reduced);
  const dialogCfg = getModalDialogTransition(reduced);

  return (
    <AnimatePresence mode="wait">
      {isOpen && (
        <div
          key="modal-root-overlay"
          className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4 select-none pointer-events-auto overflow-hidden"
          style={{ isolation: 'isolate' }}
        >
          {/* Semi-opaque high-contrast scrim */}
          <motion.div
            ref={scrimRef}
            initial={backdropCfg.initial}
            animate={backdropCfg.animate}
            exit={backdropCfg.exit}
            onAnimationStart={() => applyEphemeralCompositorHint(scrimRef.current)}
            onAnimationComplete={() => clearEphemeralCompositorHint(scrimRef.current)}
            className="fixed inset-0 bg-black/82 pointer-events-auto cursor-default"
            data-sfx="cancel"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Modal Container: Height constrained so header & close button are NEVER cut off */}
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={title ? titleId : undefined}
            aria-label={!title ? (tx(language, "Dialog", "Kotak dialog")) : undefined}
            tabIndex={-1}
            initial={dialogCfg.initial}
            animate={dialogCfg.animate}
            exit={dialogCfg.exit}
            onAnimationStart={() => applyEphemeralCompositorHint(dialogRef.current)}
            onAnimationComplete={() => clearEphemeralCompositorHint(dialogRef.current)}
            className={cn(
              "relative w-full max-h-[calc(100dvh-2.5rem)] bg-[#141824] border border-[#242e44] rounded-2xl shadow-2xl z-10 flex flex-col font-['KuroFont'] overflow-hidden my-auto pointer-events-auto select-text focus:outline-none",
              sizeClasses[size],
              className
            )}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Sticky Pinned Header */}
            {title && (
              <div className="flex items-center justify-between px-4 sm:px-5 py-3 border-b border-[#242e44] bg-[#141824] shrink-0 z-20">
                <h2 id={titleId} className="text-sm sm:text-base font-bold text-slate-100 min-w-0 pr-2">
                  {title}
                </h2>
                <button
                  type="button"
                  data-sfx="cancel"
                  onClick={onClose}
                  className="kuro-press kuro-touch-target min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl text-slate-400 hover:text-slate-200 hover:bg-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8] transition-colors shrink-0 cursor-pointer"
                  aria-label={tx(language, "Close modal", "Tutup modal")}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>
            )}

            {/* Scrollable Body: Content never clips header */}
            <div className="p-4 sm:p-5 overflow-y-auto overscroll-contain flex-1 no-scrollbar">
              {children}
            </div>

            {/* Sticky Pinned Footer */}
            {footer && (
              <div className="px-4 sm:px-5 py-3 border-t border-[#242e44] bg-[#00040C]/95 flex items-center justify-end gap-3 shrink-0 z-20">
                {footer}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
});
export const Dialog = Modal;

// Drawer Component (Slide-out from left or right — GPU compositor 60fps)
export interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  position?: 'left' | 'right';
  title?: React.ReactNode;
  children: React.ReactNode;
  width?: string;
  className?: string;
  preloadWhenIdle?: boolean;
}

const DRAWER_OPEN_MS = 260;
const DRAWER_CLOSE_MS = 220;
const DRAWER_EASING = 'cubic-bezier(0.22, 1, 0.36, 1)';
const DRAWER_EXIT_EASING = 'cubic-bezier(0.4, 0, 1, 1)';

export const Drawer: React.FC<DrawerProps> = React.memo(({
  isOpen,
  onClose,
  position = 'left',
  title,
  children,
  width = 'w-72 max-w-[85vw]',
  className = '',
  preloadWhenIdle = false,
}) => {
  const reduced = useAppReducedMotion();
  const language = useAppStore((s) => s.language);
  const asideRef = useRef<HTMLElement | null>(null);
  const scrimRef = useRef<HTMLDivElement | null>(null);

  const [hasMounted, setHasMounted] = useState<boolean>(isOpen);
  const [isVisible, setIsVisible] = useState<boolean>(isOpen);
  const [visualOpen, setVisualOpen] = useState<boolean>(isOpen);
  const [isAnimating, setIsAnimating] = useState<boolean>(false);

  const raf1Ref = useRef<number | null>(null);
  const raf2Ref = useRef<number | null>(null);
  const settleTimerRef = useRef<number | null>(null);
  const lockedOverflowRef = useRef<boolean>(false);

  const cancelPendingFrames = () => {
    if (raf1Ref.current !== null) {
      window.cancelAnimationFrame(raf1Ref.current);
      raf1Ref.current = null;
    }
    if (raf2Ref.current !== null) {
      window.cancelAnimationFrame(raf2Ref.current);
      raf2Ref.current = null;
    }
    if (settleTimerRef.current !== null) {
      window.clearTimeout(settleTimerRef.current);
      settleTimerRef.current = null;
    }
  };

  // Pre-warm drawer subtree once during idle so even the very first tap has 0ms mount/SVG paint cost
  useEffect(() => {
    if (hasMounted || !preloadWhenIdle) return;
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (typeof win.requestIdleCallback === 'function') {
      const idleId = win.requestIdleCallback(() => setHasMounted(true), { timeout: 600 });
      return () => {
        win.cancelIdleCallback?.(idleId);
      };
    }
    const timer = window.setTimeout(() => setHasMounted(true), 220);
    return () => window.clearTimeout(timer);
  }, [hasMounted, preloadWhenIdle]);

  // Ensure mounted immediately if opened before idle pre-warm completes
  useEffect(() => {
    if (isOpen && !hasMounted) {
      setHasMounted(true);
    }
  }, [isOpen, hasMounted]);

  // Keyboard Escape handler
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        soundManager.playCancel();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Coordinate compositor-driven open/close without Frame-0 layout thrash
  useEffect(() => {
    if (!hasMounted) return;
    cancelPendingFrames();

    if (isOpen) {
      const wasHidden = !isVisible;
      setIsVisible(true);
      setIsAnimating(true);

      if (wasHidden) {
        // Start from offscreen frame before triggering CSS compositor transition
        setVisualOpen(false);
        raf1Ref.current = window.requestAnimationFrame(() => {
          raf1Ref.current = null;
          raf2Ref.current = window.requestAnimationFrame(() => {
            raf2Ref.current = null;
            setVisualOpen(true);
          });
        });
      } else {
        // Mid-close interruption: reverse immediately from current interpolated position
        setVisualOpen(true);
      }

      const openDur = reduced ? 100 : DRAWER_OPEN_MS;
      settleTimerRef.current = window.setTimeout(() => {
        settleTimerRef.current = null;
        setIsAnimating(false);
        if (document.body.style.overflow !== 'hidden') {
          document.body.style.overflow = 'hidden';
          lockedOverflowRef.current = true;
        }
      }, openDur + 24);
    } else {
      if (lockedOverflowRef.current) {
        if (document.body.style.overflow === 'hidden') {
          document.body.style.overflow = '';
        }
        lockedOverflowRef.current = false;
      }

      if (!isVisible) {
        setVisualOpen(false);
        setIsAnimating(false);
        return;
      }

      setIsAnimating(true);
      setVisualOpen(false);
      const closeDur = reduced ? 100 : DRAWER_CLOSE_MS;
      settleTimerRef.current = window.setTimeout(() => {
        settleTimerRef.current = null;
        setIsAnimating(false);
        setIsVisible(false);
      }, closeDur + 24);
    }

    return () => {
      cancelPendingFrames();
    };
  }, [isOpen, hasMounted, reduced]);

  useEffect(() => {
    return () => {
      cancelPendingFrames();
      if (lockedOverflowRef.current && document.body.style.overflow === 'hidden') {
        document.body.style.overflow = '';
      }
    };
  }, []);

  if (!hasMounted) {
    return null;
  }

  const closedTransform = position === 'left' ? 'translate3d(-100%, 0, 0)' : 'translate3d(100%, 0, 0)';
  const panelTransform = reduced
    ? 'translate3d(0, 0, 0)'
    : visualOpen
    ? 'translate3d(0, 0, 0)'
    : closedTransform;

  const panelOpacity = reduced ? (visualOpen ? 1 : 0) : 1;
  const openMs = reduced ? 100 : DRAWER_OPEN_MS;
  const closeMs = reduced ? 100 : DRAWER_CLOSE_MS;
  const activeMs = visualOpen ? openMs : closeMs;
  const activeEase = visualOpen ? DRAWER_EASING : DRAWER_EXIT_EASING;

  const handlePanelTransitionEnd = (e: React.TransitionEvent<HTMLElement>) => {
    if (e.target !== asideRef.current) return;
    if (e.propertyName !== 'transform' && e.propertyName !== 'opacity') return;
    if (settleTimerRef.current !== null) {
      window.clearTimeout(settleTimerRef.current);
      settleTimerRef.current = null;
    }
    setIsAnimating(false);
    if (isOpen) {
      if (document.body.style.overflow !== 'hidden') {
        document.body.style.overflow = 'hidden';
        lockedOverflowRef.current = true;
      }
    } else {
      setIsVisible(false);
    }
  };

  return (
    <div
      data-testid="mobile_drawer_root"
      aria-hidden={!isOpen}
      style={{
        visibility: isVisible ? 'visible' : 'hidden',
        pointerEvents: isOpen ? 'auto' : 'none',
        contain: 'layout style',
      }}
      className="fixed inset-0 z-[60]"
    >
      {/* Fading Backdrop (pure GPU opacity layer) */}
      <div
        ref={scrimRef}
        data-testid="mobile_drawer_backdrop"
        data-sfx="cancel"
        onClick={onClose}
        aria-hidden="true"
        style={{
          opacity: visualOpen ? 1 : 0,
          transition: `opacity ${activeMs}ms ${activeEase}`,
          willChange: isAnimating ? 'opacity' : 'auto',
          transform: 'translateZ(0)',
          touchAction: 'none',
          overscrollBehavior: 'contain',
          pointerEvents: isOpen ? 'auto' : 'none',
        }}
        className="fixed inset-0 bg-black/80 cursor-pointer"
      />

      {/* Flat non-sticky drawer panel (pre-mounted, GPU-composited 60fps translate3d) */}
      <aside
        ref={asideRef}
        data-testid="mobile_drawer_panel"
        data-open={isOpen ? 'true' : 'false'}
        onTransitionEnd={handlePanelTransitionEnd}
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundColor: '#0e121a',
          transform: panelTransform,
          opacity: panelOpacity,
          transition: reduced
            ? `opacity ${activeMs}ms ${activeEase}`
            : `transform ${activeMs}ms ${activeEase}`,
          willChange: isAnimating ? 'transform' : 'auto',
          backfaceVisibility: 'hidden',
          contain: 'layout style paint',
        }}
        className={cn(
          `fixed top-0 bottom-0 ${position === 'left' ? 'left-0 border-r' : 'right-0 border-l'} ${width} bg-[#0e121a] border-[#242e44] z-50 font-['KuroFont'] flex flex-col`,
          className
        )}
      >
        {/* Fixed Non-Sticky Drawer Header */}
        <div
          style={{ backgroundColor: '#141824' }}
          className="shrink-0 flex items-center justify-between px-4 py-3.5 border-b border-[#242e44] bg-[#141824]"
        >
          <div className="flex items-center">{title}</div>
          <button
            type="button"
            data-sfx="cancel"
            onClick={onClose}
            className="kuro-press min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl text-slate-400 hover:text-white hover:bg-[#1e2638] transition-colors cursor-pointer"
            aria-label={tx(language, "Close drawer", "Tutup panel navigasi")}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Plain Single Scrollable Body */}
        <div
          style={{ backgroundColor: '#0e121a', overscrollBehavior: 'contain' }}
          className="flex-1 overflow-y-auto overscroll-contain p-3 bg-[#0e121a]"
        >
          {children}
        </div>
      </aside>
    </div>
  );
});

// Dropdown / Menu
export interface DropdownItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  danger?: boolean;
  sfx?: SfxAttrValue;
  onClick: () => void;
}

export interface DropdownProps {
  trigger: React.ReactNode;
  items: DropdownItem[];
  align?: 'left' | 'right';
  className?: string;
}

export const Dropdown: React.FC<DropdownProps> = React.memo(({
  trigger,
  items,
  align = 'right',
  className = '',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const reduced = useAppReducedMotion();
  const popoverCfg = getPopoverTransition(reduced, -4);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        soundManager.playCancel();
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  return (
    <div ref={containerRef} className="relative inline-block text-left">
      <div
        role="button"
        tabIndex={0}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        data-sfx={isOpen ? 'cancel' : 'regular'}
        onClick={() => setIsOpen((prev) => !prev)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setIsOpen((prev) => !prev);
          }
        }}
        className="cursor-pointer rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
      >
        {trigger}
      </div>

      <AnimatePresence>
        {isOpen && (
          <>
            {/* Invisible backdrop to close on outside click */}
            <div
              data-sfx="cancel"
              className="fixed inset-0 z-40 bg-transparent"
              onClick={() => setIsOpen(false)}
              aria-hidden="true"
            />

            {/* Menu container */}
            <motion.div
              ref={menuRef}
              role="menu"
              initial={popoverCfg.initial}
              animate={popoverCfg.animate}
              exit={popoverCfg.exit}
              onAnimationStart={() => applyEphemeralCompositorHint(menuRef.current)}
              onAnimationComplete={() => clearEphemeralCompositorHint(menuRef.current)}
              className={cn(
                `absolute top-full mt-1.5 w-52 bg-[#141824] border border-[#242e44] rounded-xl shadow-2xl py-1.5 z-50 ${
                  align === 'right' ? 'right-0' : 'left-0'
                } font-['KuroFont']`,
                className
              )}
            >
              {items.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="menuitem"
                  data-sfx={item.sfx}
                  onClick={() => {
                    item.onClick();
                    setIsOpen(false);
                  }}
                  className={cn(
                    'kuro-press kuro-touch-target min-h-[44px] w-full px-3.5 py-2 text-xs sm:text-sm text-left flex items-center gap-2.5 transition-colors cursor-pointer focus:outline-none focus-visible:bg-slate-800',
                    item.danger
                      ? 'text-red-400 hover:bg-red-500/10'
                      : 'text-slate-200 hover:bg-slate-800/80 hover:text-white'
                  )}
                >
                  {item.icon && <span className="inline-flex shrink-0" aria-hidden="true">{item.icon}</span>}
                  <span className="truncate">{item.label}</span>
                </button>
              ))}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
});
export const Menu = Dropdown;

// Tooltip
export interface TooltipProps {
  content: string;
  children: React.ReactNode;
  position?: 'top' | 'bottom' | 'left' | 'right';
  className?: string;
}

export const Tooltip: React.FC<TooltipProps> = React.memo(({
  content,
  children,
  position = 'bottom',
  className = '',
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const reduced = useAppReducedMotion();

  const posClasses = {
    top: 'bottom-full left-1/2 -translate-x-1/2 mb-2',
    bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
    left: 'right-full top-1/2 -translate-y-1/2 mr-2',
    right: 'left-full top-1/2 -translate-y-1/2 ml-2',
  };

  return (
    <div
      className="relative inline-flex items-center justify-center"
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
      onFocus={() => setIsVisible(true)}
      onBlur={() => setIsVisible(false)}
    >
      {children}
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
            animate={{
              opacity: 1,
              scale: 1,
              transition: { duration: reduced ? DURATION_REDUCED : 0.14, ease: EASE_ENTER },
            }}
            exit={
              reduced
                ? { opacity: 0, transition: { duration: DURATION_REDUCED, ease: EASE_EXIT } }
                : { opacity: 0, scale: 0.96, transition: { duration: 0.12, ease: EASE_EXIT } }
            }
            className={cn(
              `absolute ${posClasses[position]} px-2.5 py-1 text-[11px] font-medium text-slate-100 bg-[#1e2738] border border-[#2e3b56] rounded-md shadow-lg pointer-events-none whitespace-nowrap z-50 font-['KuroFont']`,
              className
            )}
          >
            {content}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
});
