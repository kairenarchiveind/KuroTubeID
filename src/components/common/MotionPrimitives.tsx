import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  EASE_ENTER,
  EASE_EXIT,
  DURATION_MODAL,
  DURATION_POPOVER,
  DURATION_REDUCED,
  GESTURE_THRESHOLDS,
  SPRING_SHEET,
  STAGGER_LIMIT,
  STAGGER_STEP,
  applyEphemeralCompositorHint,
  clearEphemeralCompositorHint,
  getBackdropTransition,
  getBottomSheetTransition,
  getFadeTransition,
  getFullscreenOverlayTransition,
  getModalDialogTransition,
  getPopoverTransition,
  getTabVariants,
  useAppReducedMotion,
} from '../../config/transitions';
import { usePerformance } from '../../context/PerformanceContext';
import type { SoundKey } from '../../config/sfxConfig';

interface AnimatedTabContentProps {
  tabKey: string | number;
  direction?: number;
  className?: string;
  children: React.ReactNode;
}

export const AnimatedTabContent: React.FC<AnimatedTabContentProps> = ({
  tabKey,
  direction = 1,
  className = '',
  children,
}) => {
  const reduced = useAppReducedMotion();
  const panelRef = useRef<HTMLDivElement | null>(null);
  const variants = getTabVariants(reduced);

  useEffect(() => {
    const el = panelRef.current;
    return () => clearEphemeralCompositorHint(el);
  }, []);

  return (
    <AnimatePresence mode="wait" initial={false} custom={direction}>
      <motion.div
        ref={panelRef}
        key={tabKey}
        custom={direction}
        variants={variants}
        initial="initial"
        animate="animate"
        exit="exit"
        onAnimationStart={() => applyEphemeralCompositorHint(panelRef.current)}
        onAnimationComplete={() => clearEphemeralCompositorHint(panelRef.current)}
        className={className}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
};

interface AnimatedListItemProps {
  index: number;
  allowStagger?: boolean;
  className?: string;
  children: React.ReactNode;
}

export const AnimatedListItem: React.FC<AnimatedListItemProps> = ({
  index,
  allowStagger = true,
  className = '',
  children,
}) => {
  const reduced = useAppReducedMotion();
  const { animationBudget, tier } = usePerformance();
  const effectiveReduced = reduced || animationBudget === 'minimal';
  const itemRef = useRef<HTMLDivElement | null>(null);
  const shouldAnimateRef = useRef<boolean>(
    allowStagger && index < STAGGER_LIMIT && !effectiveReduced && tier !== 'low'
  );
  const shouldAnimate = shouldAnimateRef.current;

  useEffect(() => {
    const el = itemRef.current;
    return () => clearEphemeralCompositorHint(el);
  }, []);

  if (!shouldAnimate) {
    return className ? <div className={className}>{children}</div> : <>{children}</>;
  }

  return (
    <motion.div
      ref={itemRef}
      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
      animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
      transition={{
        duration: reduced ? DURATION_REDUCED : DURATION_MODAL,
        delay: reduced ? 0 : index * STAGGER_STEP,
        ease: EASE_ENTER,
      }}
      onAnimationStart={() => applyEphemeralCompositorHint(itemRef.current)}
      onAnimationComplete={() => clearEphemeralCompositorHint(itemRef.current)}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface AnimatedBackdropProps {
  onClick?: () => void;
  className?: string;
  children?: React.ReactNode;
  'data-sfx'?: SoundKey | 'none';
}

export const AnimatedBackdrop: React.FC<AnimatedBackdropProps> = ({
  onClick,
  className = 'fixed inset-0 bg-black/80',
  children,
  'data-sfx': dataSfx,
}) => {
  const reduced = useAppReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const cfg = getBackdropTransition(reduced);

  useEffect(() => {
    const el = ref.current;
    return () => clearEphemeralCompositorHint(el);
  }, []);

  return (
    <motion.div
      ref={ref}
      initial={cfg.initial}
      animate={cfg.animate}
      exit={cfg.exit}
      onAnimationStart={() => applyEphemeralCompositorHint(ref.current)}
      onAnimationComplete={() => clearEphemeralCompositorHint(ref.current)}
      onClick={onClick}
      data-sfx={dataSfx}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface AnimatedModalDialogProps {
  className?: string;
  onClick?: (e: React.MouseEvent) => void;
  children: React.ReactNode;
  role?: string;
  ariaModal?: boolean;
  ariaLabel?: string;
  dataTestId?: string;
  'data-sfx'?: SoundKey | 'none';
}

export const AnimatedModalDialog: React.FC<AnimatedModalDialogProps> = ({
  className = '',
  onClick,
  children,
  role = 'dialog',
  ariaModal = true,
  ariaLabel,
  dataTestId,
  'data-sfx': dataSfx = 'none',
}) => {
  const reduced = useAppReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const cfg = getModalDialogTransition(reduced);

  useEffect(() => {
    const el = ref.current;
    return () => clearEphemeralCompositorHint(el);
  }, []);

  return (
    <motion.div
      ref={ref}
      role={role}
      aria-modal={ariaModal}
      aria-label={ariaLabel}
      data-testid={dataTestId}
      data-sfx={dataSfx}
      initial={cfg.initial}
      animate={cfg.animate}
      exit={cfg.exit}
      onAnimationStart={() => applyEphemeralCompositorHint(ref.current)}
      onAnimationComplete={() => clearEphemeralCompositorHint(ref.current)}
      onClick={onClick}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface AnimatedBottomSheetProps {
  className?: string;
  onClick?: (e: React.MouseEvent) => void;
  onDismiss?: () => void;
  enableSwipeDismiss?: boolean;
  children: React.ReactNode;
  role?: string;
  ariaModal?: boolean;
  ariaLabel?: string;
  dataTestId?: string;
  'data-sfx'?: SoundKey | 'none';
}

export const AnimatedBottomSheet: React.FC<AnimatedBottomSheetProps> = ({
  className = '',
  onClick,
  onDismiss,
  enableSwipeDismiss = true,
  children,
  role = 'dialog',
  ariaModal = true,
  ariaLabel,
  dataTestId,
  'data-sfx': dataSfx = 'none',
}) => {
  const reduced = useAppReducedMotion();
  const { animationBudget } = usePerformance();
  const effectiveReduced = reduced || animationBudget === 'minimal';
  const ref = useRef<HTMLDivElement | null>(null);
  const cfg = getBottomSheetTransition(effectiveReduced);
  const allowDrag = Boolean(onDismiss && enableSwipeDismiss && !effectiveReduced);

  useEffect(() => {
    const el = ref.current;
    return () => clearEphemeralCompositorHint(el);
  }, []);

  useEffect(() => {
    if (!onDismiss || typeof window === 'undefined') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onDismiss();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onDismiss]);

  return (
    <motion.div
      ref={ref}
      role={role}
      aria-modal={ariaModal}
      aria-label={ariaLabel}
      data-testid={dataTestId}
      data-sfx={dataSfx}
      initial={cfg.initial}
      animate={
        effectiveReduced
          ? cfg.animate
          : {
              opacity: 1,
              y: 0,
              transition: SPRING_SHEET,
            }
      }
      exit={cfg.exit}
      drag={allowDrag ? 'y' : false}
      dragConstraints={allowDrag ? { top: 0, bottom: 260 } : undefined}
      dragElastic={allowDrag ? { top: 0, bottom: 0.25 } : undefined}
      dragSnapToOrigin={allowDrag}
      onDragEnd={
        allowDrag
          ? (_e, info) => {
              if (
                info.offset.y > GESTURE_THRESHOLDS.sheetDismissOffsetY ||
                info.velocity.y > GESTURE_THRESHOLDS.sheetDismissVelocityY
              ) {
                onDismiss?.();
              }
            }
          : undefined
      }
      onAnimationStart={() => applyEphemeralCompositorHint(ref.current)}
      onAnimationComplete={() => clearEphemeralCompositorHint(ref.current)}
      onClick={onClick}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface AnimatedPopoverProps {
  className?: string;
  yOffset?: number;
  onClick?: (e: React.MouseEvent) => void;
  role?: string;
  ariaLabel?: string;
  children: React.ReactNode;
}

export const AnimatedPopover: React.FC<AnimatedPopoverProps> = ({
  className = '',
  yOffset = -4,
  onClick,
  role,
  ariaLabel,
  children,
}) => {
  const reduced = useAppReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const cfg = getPopoverTransition(reduced, yOffset);

  useEffect(() => {
    const el = ref.current;
    return () => clearEphemeralCompositorHint(el);
  }, []);

  return (
    <motion.div
      ref={ref}
      role={role}
      aria-label={ariaLabel}
      initial={cfg.initial}
      animate={cfg.animate}
      exit={cfg.exit}
      onAnimationStart={() => applyEphemeralCompositorHint(ref.current)}
      onAnimationComplete={() => clearEphemeralCompositorHint(ref.current)}
      onClick={onClick}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface AnimatedFadeProps {
  className?: string;
  enterDuration?: number;
  exitDuration?: number;
  onClick?: (e: React.MouseEvent) => void;
  ariaHidden?: boolean;
  dataTestId?: string;
  'data-sfx'?: SoundKey | 'none';
  children?: React.ReactNode;
}

export const AnimatedFade: React.FC<AnimatedFadeProps> = ({
  className = '',
  enterDuration = 0.18,
  exitDuration = 0.14,
  onClick,
  ariaHidden,
  dataTestId,
  'data-sfx': dataSfx,
  children,
}) => {
  const reduced = useAppReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const cfg = getFadeTransition(reduced, enterDuration, exitDuration);

  useEffect(() => {
    const el = ref.current;
    return () => clearEphemeralCompositorHint(el);
  }, []);

  return (
    <motion.div
      ref={ref}
      data-testid={dataTestId}
      data-sfx={dataSfx}
      aria-hidden={ariaHidden}
      initial={cfg.initial}
      animate={cfg.animate}
      exit={cfg.exit}
      onAnimationStart={() => applyEphemeralCompositorHint(ref.current)}
      onAnimationComplete={() => clearEphemeralCompositorHint(ref.current)}
      onClick={onClick}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface AnimatedFullscreenOverlayProps {
  className?: string;
  role?: string;
  ariaModal?: boolean;
  ariaLabel?: string;
  onClick?: (e: React.MouseEvent) => void;
  children: React.ReactNode;
}

export const AnimatedFullscreenOverlay: React.FC<AnimatedFullscreenOverlayProps> = ({
  className = '',
  role = 'dialog',
  ariaModal = true,
  ariaLabel,
  onClick,
  children,
}) => {
  const reduced = useAppReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const cfg = getFullscreenOverlayTransition(reduced);

  useEffect(() => {
    const el = ref.current;
    return () => clearEphemeralCompositorHint(el);
  }, []);

  return (
    <motion.div
      ref={ref}
      role={role}
      aria-modal={ariaModal}
      aria-label={ariaLabel}
      initial={cfg.initial}
      animate={cfg.animate}
      exit={cfg.exit}
      onAnimationStart={() => applyEphemeralCompositorHint(ref.current)}
      onAnimationComplete={() => clearEphemeralCompositorHint(ref.current)}
      onClick={onClick}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface AnimatedExpandablePanelProps {
  isOpen: boolean;
  className?: string;
  children: React.ReactNode;
}

export const AnimatedExpandablePanel: React.FC<AnimatedExpandablePanelProps> = ({
  isOpen,
  className = '',
  children,
}) => {
  const reduced = useAppReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    return () => clearEphemeralCompositorHint(el);
  }, []);

  return (
    <AnimatePresence initial={false}>
      {isOpen && (
        <motion.div
          ref={ref}
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
          animate={{
            opacity: 1,
            y: 0,
            transition: {
              duration: reduced ? DURATION_REDUCED : DURATION_POPOVER,
              ease: EASE_ENTER,
            },
          }}
          exit={
            reduced
              ? {
                  opacity: 0,
                  transition: { duration: DURATION_REDUCED, ease: EASE_EXIT },
                }
              : {
                  opacity: 0,
                  y: -4,
                  transition: { duration: 0.13, ease: EASE_EXIT },
                }
          }
          onAnimationStart={() => applyEphemeralCompositorHint(ref.current)}
          onAnimationComplete={() => clearEphemeralCompositorHint(ref.current)}
          className={className}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

