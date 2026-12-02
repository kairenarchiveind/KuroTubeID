import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ThumbsDown, ThumbsUp, UserCheck, UserMinus, UserPlus } from 'lucide-react';
import { EASE_ENTER, TAP_SCALE, useAppReducedMotion } from '../../config/transitions';
import { SfxAttrValue } from '../../config/sfxConfig';

interface BurstParticle {
  id: number;
  angleDeg: number;
  distance: number;
  size: number;
  color: string;
  shape: 'dot' | 'ring' | 'spark';
}

const FOLLOW_PARTICLE_COLORS = ['#38bdf8', '#2596be', '#7dd3fc', '#e2e8f0'];
const UNFOLLOW_PARTICLE_COLORS = ['#64748b', '#94a3b8', '#475569'];
const LIKE_PARTICLE_COLORS = ['#38bdf8', '#2596be', '#7dd3fc', '#bae6fd'];
const DISLIKE_PARTICLE_COLORS = ['#f87171', '#ef4444', '#94a3b8', '#cbd5e1'];

function createParticles(
  seed: number,
  colors: string[],
  count = 8,
  baseDist = 26
): BurstParticle[] {
  return Array.from({ length: count }, (_, idx) => {
    const angleDeg = idx * (360 / count) + (seed % 2 === 0 ? 12 : -12);
    const distance = baseDist + ((idx + seed) % 3) * 6;
    const size = idx % 3 === 0 ? 6 : idx % 2 === 0 ? 5 : 4;
    const shape = idx % 3 === 0 ? 'spark' : idx % 2 === 0 ? 'dot' : 'ring';
    return {
      id: seed * 100 + idx,
      angleDeg,
      distance,
      size,
      color: colors[idx % colors.length],
      shape,
    };
  });
}

const ParticleBurst: React.FC<{
  burstKey: number;
  colors: string[];
  count?: number;
  distance?: number;
  directionBiasY?: number;
}> = ({ burstKey, colors, count = 8, distance = 28, directionBiasY = 0 }) => {
  const reducedMotion = useAppReducedMotion();
  if (burstKey <= 0 || reducedMotion) return null;
  const particles = createParticles(burstKey, colors, count, distance);

  return (
    <span className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-visible z-20">
      {particles.map((p) => {
        const rad = (p.angleDeg * Math.PI) / 180;
        const tx = Math.cos(rad) * p.distance;
        const ty = Math.sin(rad) * p.distance + directionBiasY;
        return (
          <motion.span
            key={p.id}
            initial={{ x: 0, y: 0, scale: 0.35, opacity: 1, rotate: 0 }}
            animate={{
              x: tx,
              y: ty,
              scale: [0.5, 1.25, 0],
              opacity: [1, 0.95, 0],
              rotate: p.shape === 'spark' ? 90 : 0,
            }}
            transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
            style={{
              width: p.size,
              height: p.shape === 'spark' ? p.size * 1.4 : p.size,
              backgroundColor: p.shape === 'ring' ? 'transparent' : p.color,
              border: p.shape === 'ring' ? `1.5px solid ${p.color}` : undefined,
            }}
            className={`absolute ${p.shape === 'spark' ? 'rounded-sm' : 'rounded-full'}`}
          />
        );
      })}
    </span>
  );
};

export interface FollowButtonProps {
  isFollowing: boolean;
  onClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
  followLabel?: string;
  followingLabel?: string;
  followerCountText?: string;
  size?: 'xs' | 'sm' | 'md';
  fullWidth?: boolean;
  glass?: boolean;
  className?: string;
  testId?: string;
  ariaLabel?: string;
  sfx?: SfxAttrValue;
}

export const FollowButton: React.FC<FollowButtonProps> = ({
  isFollowing,
  onClick,
  followLabel = 'Follow',
  followingLabel = 'Following',
  followerCountText,
  size = 'md',
  fullWidth = false,
  glass = false,
  className = '',
  testId,
  ariaLabel,
  sfx,
}) => {
  const reducedMotion = useAppReducedMotion();
  const prevFollowingRef = useRef(isFollowing);
  const [animMode, setAnimMode] = useState<'idle' | 'follow' | 'unfollow'>('idle');
  const [followTick, setFollowTick] = useState(0);
  const [unfollowTick, setUnfollowTick] = useState(0);

  useEffect(() => {
    if (prevFollowingRef.current !== isFollowing) {
      if (reducedMotion) {
        prevFollowingRef.current = isFollowing;
        return;
      }
      if (isFollowing) {
        setAnimMode('follow');
        setFollowTick((t) => t + 1);
      } else {
        setAnimMode('unfollow');
        setUnfollowTick((t) => t + 1);
      }
      prevFollowingRef.current = isFollowing;
      const timer = setTimeout(() => setAnimMode('idle'), 650);
      return () => clearTimeout(timer);
    }
  }, [isFollowing]);

  const paddingClass =
    size === 'xs'
      ? 'px-3 py-1.5 text-[11px] min-h-[34px]'
      : size === 'sm'
      ? 'px-3.5 py-1.5 text-xs min-h-[38px]'
      : 'px-4 py-2 text-xs sm:text-sm min-h-[44px]';

  const iconSize = size === 'xs' ? 13 : size === 'sm' ? 14 : 15;

  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-pressed={isFollowing}
      aria-label={ariaLabel || (isFollowing ? followingLabel : followLabel)}
      data-testid={testId}
      data-sfx={sfx}
      whileTap={reducedMotion ? undefined : { scale: TAP_SCALE }}
      animate={
        reducedMotion
          ? { scale: 1, x: 0, y: 0 }
          : animMode === 'follow'
          ? { scale: [1, 1.1, 0.95, 1.03, 1], y: [0, -2, 0], x: 0 }
          : animMode === 'unfollow'
          ? { x: [0, -5, 5, -3, 2, 0], y: [0, 2, 0], scale: [1, 0.94, 1] }
          : { scale: 1, x: 0, y: 0 }
      }
      transition={{ duration: reducedMotion ? 0.1 : 0.42, ease: EASE_ENTER }}
      className={`relative inline-flex items-center justify-center gap-1.5 rounded-full font-bold select-none overflow-visible transition-colors duration-200 border cursor-pointer ${
        fullWidth ? 'w-full' : 'shrink-0'
      } ${paddingClass} ${
        glass
          ? isFollowing
            ? 'bg-white/[0.18] hover:bg-white/[0.28] text-white border-white/35 backdrop-blur-xl backdrop-saturate-150 shadow-[inset_0_1px_1px_rgba(255,255,255,0.42),0_4px_16px_rgba(0,0,0,0.28)]'
            : 'bg-[#2596be]/45 hover:bg-[#2596be]/60 text-white border-[#7dd3fc]/75 backdrop-blur-xl backdrop-saturate-150 shadow-[inset_0_1px_1px_rgba(255,255,255,0.5),0_6px_18px_rgba(37,150,190,0.35)]'
          : isFollowing
          ? 'bg-[#161c2a] hover:bg-[#1e2638] text-slate-100 border-[#2f3b52]'
          : 'bg-[#2596be] hover:bg-[#1e81a6] text-white border-[#38a9d1]'
      } ${className}`}
    >
      {/* Double concentric expanding ring on Follow */}
      <AnimatePresence>
        {animMode === 'follow' && (
          <>
            <motion.span
              key={`ring-follow-a-${followTick}`}
              initial={{ scale: 0.88, opacity: 0.85 }}
              animate={{ scale: 1.28, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.48, ease: 'easeOut' }}
              className="pointer-events-none absolute inset-0 rounded-full border-2 border-[#38bdf8]"
            />
            <motion.span
              key={`ring-follow-b-${followTick}`}
              initial={{ scale: 0.92, opacity: 0.6 }}
              animate={{ scale: 1.42, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.56, delay: 0.06, ease: 'easeOut' }}
              className="pointer-events-none absolute inset-0 rounded-full border border-[#7dd3fc]"
            />
          </>
        )}
      </AnimatePresence>

      {/* Contracting inward ring on Unfollow */}
      <AnimatePresence>
        {animMode === 'unfollow' && (
          <motion.span
            key={`ring-unfollow-${unfollowTick}`}
            initial={{ scale: 1.15, opacity: 0.65 }}
            animate={{ scale: 0.88, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.36, ease: 'easeOut' }}
            className="pointer-events-none absolute inset-0 rounded-full border border-slate-400"
          />
        )}
      </AnimatePresence>

      {/* Floating +1 indicator on Follow */}
      <AnimatePresence>
        {animMode === 'follow' && (
          <motion.span
            key={`follow-plus-${followTick}`}
            initial={{ y: 2, opacity: 0, scale: 0.7 }}
            animate={{ y: -20, opacity: [0, 1, 0], scale: [0.8, 1.05, 0.95] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.58, ease: 'easeOut' }}
            className="pointer-events-none absolute -top-2 right-2 px-1.5 py-0.5 rounded bg-[#0c1220] border border-[#38bdf8]/60 text-[10px] font-black text-[#38bdf8] leading-none z-30"
          >
            +1
          </motion.span>
        )}
      </AnimatePresence>

      {/* Rich particle burst on Follow, subtle downward scatter on Unfollow */}
      <ParticleBurst burstKey={followTick} colors={FOLLOW_PARTICLE_COLORS} count={8} distance={28} />
      <ParticleBurst
        burstKey={unfollowTick}
        colors={UNFOLLOW_PARTICLE_COLORS}
        count={4}
        distance={18}
        directionBiasY={8}
      />

      {/* Morphing animated state icon */}
      <span className="relative inline-flex items-center justify-center shrink-0">
        <AnimatePresence mode="wait" initial={false}>
          {isFollowing ? (
            <motion.span
              key={`icon-following-${animMode}`}
              initial={{ scale: 0.4, rotate: -30, opacity: 0 }}
              animate={{ scale: [0.65, 1.32, 0.94, 1], rotate: [0, 10, -4, 0], opacity: 1 }}
              exit={{ scale: 0.5, y: 5, opacity: 0 }}
              transition={{ duration: 0.32, ease: 'easeOut' }}
              className="inline-flex items-center justify-center text-[#38bdf8]"
            >
              {animMode === 'follow' ? (
                <Check size={iconSize} strokeWidth={2.8} />
              ) : (
                <UserCheck size={iconSize} strokeWidth={2.3} />
              )}
            </motion.span>
          ) : (
            <motion.span
              key={`icon-follow-${animMode}`}
              initial={{ scale: 0.65, y: -5, opacity: 0 }}
              animate={
                animMode === 'unfollow'
                  ? { scale: [1.15, 0.9, 1], rotate: [0, -14, 10, 0], y: 0, opacity: 1 }
                  : { scale: 1, y: 0, opacity: 1 }
              }
              exit={{ scale: 0.55, rotate: 18, opacity: 0 }}
              transition={{ duration: 0.28, ease: 'easeOut' }}
              className="inline-flex items-center justify-center"
            >
              {animMode === 'unfollow' ? (
                <UserMinus size={iconSize} strokeWidth={2.3} />
              ) : (
                <UserPlus size={iconSize} strokeWidth={2.3} />
              )}
            </motion.span>
          )}
        </AnimatePresence>
      </span>

      {/* Animated label slide */}
      <span className="relative inline-flex items-center overflow-hidden">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={isFollowing ? 'lbl-following' : 'lbl-follow'}
            initial={{ y: isFollowing ? 12 : -12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: isFollowing ? -12 : 12, opacity: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="whitespace-nowrap truncate"
          >
            {isFollowing ? followingLabel : followLabel}
          </motion.span>
        </AnimatePresence>
      </span>

      {followerCountText && (
        <span
          className={`pl-1.5 border-l text-[11px] font-semibold tabular-nums ${
            isFollowing ? 'border-slate-600 text-slate-300' : 'border-white/30 text-white/95'
          }`}
        >
          {followerCountText}
        </span>
      )}
    </motion.button>
  );
};

export interface LikeButtonProps {
  isLiked: boolean;
  countText: string;
  onClick: () => void;
  size?: 'sm' | 'md';
  variant?: 'pill' | 'vertical' | 'tile';
  className?: string;
  testId?: string;
  ariaLabel?: string;
  sfx?: SfxAttrValue;
}

export const LikeButton: React.FC<LikeButtonProps> = ({
  isLiked,
  countText,
  onClick,
  size = 'md',
  variant = 'pill',
  className = '',
  testId,
  ariaLabel,
  sfx,
}) => {
  const reducedMotion = useAppReducedMotion();
  const prevLikedRef = useRef(isLiked);
  const [animState, setAnimState] = useState<'idle' | 'activated' | 'deactivated'>('idle');
  const [likeTick, setLikeTick] = useState(0);
  const [unlikeTick, setUnlikeTick] = useState(0);

  useEffect(() => {
    if (prevLikedRef.current !== isLiked) {
      if (reducedMotion) {
        prevLikedRef.current = isLiked;
        return;
      }
      if (isLiked) {
        setAnimState('activated');
        setLikeTick((t) => t + 1);
      } else {
        setAnimState('deactivated');
        setUnlikeTick((t) => t + 1);
      }
      prevLikedRef.current = isLiked;
      const timer = setTimeout(() => setAnimState('idle'), 580);
      return () => clearTimeout(timer);
    }
  }, [isLiked]);

  if (variant === 'tile') {
    return (
      <motion.button
        type="button"
        onClick={onClick}
        aria-pressed={isLiked}
        aria-label={ariaLabel || 'Like video'}
        data-testid={testId}
        data-sfx={sfx}
        whileTap={reducedMotion ? undefined : { scale: TAP_SCALE }}
        animate={
          reducedMotion
            ? { scale: 1, y: 0 }
            : animState === 'activated'
            ? { scale: [1, 1.09, 0.96, 1] }
            : animState === 'deactivated'
            ? { y: [0, 2, 0] }
            : { scale: 1, y: 0 }
        }
        transition={{ duration: reducedMotion ? 0.1 : 0.34, ease: EASE_ENTER }}
        className={`relative flex flex-col items-center justify-center gap-1 py-1.5 rounded-xl cursor-pointer transition-colors border overflow-visible min-h-[48px] ${
          isLiked
            ? 'bg-[#132234] border-[#2596be]/70 text-[#38bdf8]'
            : 'bg-transparent border-transparent text-slate-300 hover:bg-white/5'
        } ${className}`}
      >
        <AnimatePresence>
          {animState === 'activated' && (
            <motion.span
              key={`tile-like-ring-${likeTick}`}
              initial={{ scale: 0.78, opacity: 0.85 }}
              animate={{ scale: 1.25, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="pointer-events-none absolute inset-0 rounded-xl border border-[#38bdf8]"
            />
          )}
          {animState === 'deactivated' && (
            <motion.span
              key={`tile-unlike-ring-${unlikeTick}`}
              initial={{ scale: 1.05, opacity: 0.55 }}
              animate={{ scale: 0.85, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.32, ease: 'easeOut' }}
              className="pointer-events-none absolute inset-0 rounded-xl border border-slate-500"
            />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {animState === 'activated' && (
            <motion.span
              key={`tile-like-plus-${likeTick}`}
              initial={{ y: 2, opacity: 0, scale: 0.7 }}
              animate={{ y: -18, opacity: [0, 1, 0], scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.52, ease: 'easeOut' }}
              className="pointer-events-none absolute -top-1 right-2 text-[10px] font-black text-[#38bdf8] leading-none z-30"
            >
              +1
            </motion.span>
          )}
        </AnimatePresence>

        <ParticleBurst burstKey={likeTick} colors={LIKE_PARTICLE_COLORS} count={8} distance={24} />
        <ParticleBurst burstKey={unlikeTick} colors={UNFOLLOW_PARTICLE_COLORS} count={4} distance={14} directionBiasY={6} />

        <motion.span
          animate={
            animState === 'activated'
              ? { rotate: [0, -28, 14, -5, 0], y: [0, -6, 1, 0], scale: [1, 1.38, 0.94, 1] }
              : animState === 'deactivated'
              ? { y: [0, 4, 0], rotate: [0, 12, -4, 0], scale: [1, 0.84, 1] }
              : { rotate: 0, y: 0, scale: 1 }
          }
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="inline-flex items-center justify-center"
        >
          <ThumbsUp className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
        </motion.span>

        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={countText}
            initial={{ y: isLiked ? 7 : -7, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: isLiked ? -7 : 7, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="text-[11px] font-bold tabular-nums"
          >
            {countText}
          </motion.span>
        </AnimatePresence>
      </motion.button>
    );
  }

  if (variant === 'vertical') {
    return (
      <motion.button
        type="button"
        onClick={onClick}
        aria-pressed={isLiked}
        aria-label={ariaLabel || 'Like video'}
        data-testid={testId}
        data-sfx={sfx}
        whileTap={reducedMotion ? undefined : { scale: TAP_SCALE }}
        className={`relative flex flex-col items-center gap-0.5 sm:gap-1 group min-w-[48px] cursor-pointer overflow-visible ${className}`}
      >
        <motion.div
          animate={
            animState === 'activated'
              ? { scale: [1, 1.24, 0.93, 1.04, 1] }
              : animState === 'deactivated'
              ? { scale: [1, 0.86, 1.03, 1], y: [0, 3, 0] }
              : { scale: 1, y: 0 }
          }
          transition={{ duration: 0.38, ease: 'easeOut' }}
          className={`relative w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center border backdrop-blur-xl backdrop-saturate-150 transition-colors duration-200 ${
            isLiked
              ? 'bg-[#2596be]/45 text-[#bae6fd] border-[#7dd3fc]/80 shadow-[inset_0_1px_1px_rgba(255,255,255,0.52),0_6px_20px_rgba(37,150,190,0.38)]'
              : 'bg-white/[0.18] text-white border-white/35 group-hover:bg-white/[0.28] shadow-[inset_0_1px_1px_rgba(255,255,255,0.42),inset_0_-1px_2px_rgba(0,0,0,0.18),0_6px_18px_rgba(0,0,0,0.28)]'
          }`}
        >
          <AnimatePresence>
            {animState === 'activated' && (
              <motion.span
                key={`vlike-ring-${likeTick}`}
                initial={{ scale: 0.85, opacity: 0.85 }}
                animate={{ scale: 1.4, opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
                className="pointer-events-none absolute inset-0 rounded-full border-2 border-[#38bdf8]"
              />
            )}
          </AnimatePresence>
          <ParticleBurst burstKey={likeTick} colors={LIKE_PARTICLE_COLORS} count={8} distance={26} />
          <ParticleBurst burstKey={unlikeTick} colors={UNFOLLOW_PARTICLE_COLORS} count={4} distance={15} directionBiasY={6} />
          <motion.span
            animate={
              animState === 'activated'
                ? { rotate: [0, -28, 14, 0], y: [0, -6, 1, 0], scale: [1, 1.36, 1] }
                : animState === 'deactivated'
                ? { y: [0, 4, 0], rotate: [0, 12, 0], scale: [1, 0.85, 1] }
                : { rotate: 0, y: 0, scale: 1 }
            }
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="inline-flex drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]"
          >
            <ThumbsUp className={`w-4 h-4 sm:w-5 sm:h-5 ${isLiked ? 'fill-current' : ''}`} />
          </motion.span>
        </motion.div>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={countText}
            initial={{ y: isLiked ? 6 : -6, opacity: 0.4 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: isLiked ? -6 : 6, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="text-[10px] sm:text-[11px] font-bold text-white tabular-nums [text-shadow:0_1px_5px_rgba(0,0,0,0.9)]"
          >
            {countText}
          </motion.span>
        </AnimatePresence>
      </motion.button>
    );
  }

  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-pressed={isLiked}
      aria-label={ariaLabel || 'Like video'}
      data-testid={testId}
      data-sfx={sfx}
      whileTap={reducedMotion ? undefined : { scale: TAP_SCALE }}
      animate={
        reducedMotion
          ? { scale: 1, y: 0 }
          : animState === 'activated'
          ? { scale: [1, 1.09, 0.97, 1] }
          : animState === 'deactivated'
          ? { y: [0, 2, 0], scale: [1, 0.95, 1] }
          : { scale: 1, y: 0 }
      }
      transition={{ duration: reducedMotion ? 0.1 : 0.34, ease: EASE_ENTER }}
      className={`relative inline-flex items-center gap-1.5 font-semibold border transition-colors duration-200 overflow-visible cursor-pointer ${
        size === 'sm' ? 'px-3 py-2 text-xs min-h-[40px]' : 'px-3.5 py-2 text-xs min-h-[44px]'
      } ${
        isLiked
          ? 'bg-[#16293a] text-[#38bdf8] border-[#2596be]'
          : 'bg-transparent hover:bg-[#181e2c] text-slate-200 border-transparent'
      } ${className}`}
    >
      <AnimatePresence>
        {animState === 'activated' && (
          <motion.span
            key={`like-ring-${likeTick}`}
            initial={{ scale: 0.85, opacity: 0.8 }}
            animate={{ scale: 1.28, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.44, ease: 'easeOut' }}
            className="pointer-events-none absolute inset-0 rounded-full border border-[#38bdf8]"
          />
        )}
      </AnimatePresence>

      <ParticleBurst burstKey={likeTick} colors={LIKE_PARTICLE_COLORS} count={7} distance={22} />
      <ParticleBurst burstKey={unlikeTick} colors={UNFOLLOW_PARTICLE_COLORS} count={4} distance={14} directionBiasY={5} />

      <motion.span
        animate={
          animState === 'activated'
            ? { rotate: [0, -26, 12, 0], y: [0, -5, 1, 0], scale: [1, 1.35, 0.94, 1] }
            : animState === 'deactivated'
            ? { y: [0, 3, 0], rotate: [0, 10, 0], scale: [1, 0.86, 1] }
            : { rotate: 0, y: 0, scale: 1 }
        }
        transition={{ duration: 0.38, ease: 'easeOut' }}
        className="inline-flex items-center justify-center"
      >
        <ThumbsUp size={15} className={isLiked ? 'fill-current' : ''} />
      </motion.span>

      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={countText}
          initial={{ y: isLiked ? 8 : -8, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: isLiked ? -8 : 8, opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="tabular-nums whitespace-nowrap"
        >
          {countText}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );
};

export interface DislikeButtonProps {
  isDisliked: boolean;
  onClick: () => void;
  label?: string;
  countText?: string;
  size?: 'sm' | 'md';
  variant?: 'pill' | 'tile';
  className?: string;
  testId?: string;
  ariaLabel?: string;
  sfx?: SfxAttrValue;
}

export const DislikeButton: React.FC<DislikeButtonProps> = ({
  isDisliked,
  onClick,
  label,
  countText,
  size = 'md',
  variant = 'pill',
  className = '',
  testId,
  ariaLabel,
  sfx,
}) => {
  const reducedMotion = useAppReducedMotion();
  const prevDislikedRef = useRef(isDisliked);
  const [animState, setAnimState] = useState<'idle' | 'activated' | 'deactivated'>('idle');
  const [dislikeTick, setDislikeTick] = useState(0);
  const [undislikeTick, setUndislikeTick] = useState(0);

  useEffect(() => {
    if (prevDislikedRef.current !== isDisliked) {
      if (reducedMotion) {
        prevDislikedRef.current = isDisliked;
        return;
      }
      if (isDisliked) {
        setAnimState('activated');
        setDislikeTick((t) => t + 1);
      } else {
        setAnimState('deactivated');
        setUndislikeTick((t) => t + 1);
      }
      prevDislikedRef.current = isDisliked;
      const timer = setTimeout(() => setAnimState('idle'), 520);
      return () => clearTimeout(timer);
    }
  }, [isDisliked]);

  if (variant === 'tile') {
    return (
      <motion.button
        type="button"
        onClick={onClick}
        aria-pressed={isDisliked}
        aria-label={ariaLabel || label || 'Dislike video'}
        data-testid={testId}
        data-sfx={sfx}
        whileTap={reducedMotion ? undefined : { scale: TAP_SCALE }}
        animate={
          reducedMotion
            ? { x: 0, y: 0 }
            : animState === 'activated'
            ? { x: [0, -4, 4, -2, 0], y: [0, 4, 0] }
            : animState === 'deactivated'
            ? { y: [0, -3, 0] }
            : { x: 0, y: 0 }
        }
        transition={{ duration: reducedMotion ? 0.1 : 0.34, ease: EASE_ENTER }}
        className={`relative flex flex-col items-center justify-center gap-1 py-1.5 rounded-xl cursor-pointer transition-colors border overflow-visible min-h-[48px] ${
          isDisliked
            ? 'bg-[#28161b] border-[#7f333e] text-rose-400'
            : 'bg-transparent border-transparent text-slate-300 hover:bg-white/5'
        } ${className}`}
      >
        <AnimatePresence>
          {animState === 'activated' && (
            <motion.span
              key={`tile-dislike-ring-${dislikeTick}`}
              initial={{ scale: 0.8, opacity: 0.8 }}
              animate={{ scale: 1.24, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.38, ease: 'easeOut' }}
              className="pointer-events-none absolute inset-0 rounded-xl border border-[#f87171]/80"
            />
          )}
          {animState === 'deactivated' && (
            <motion.span
              key={`tile-undislike-ring-${undislikeTick}`}
              initial={{ scale: 1.05, opacity: 0.55 }}
              animate={{ scale: 0.86, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="pointer-events-none absolute inset-0 rounded-xl border border-slate-500"
            />
          )}
        </AnimatePresence>

        <ParticleBurst
          burstKey={dislikeTick}
          colors={DISLIKE_PARTICLE_COLORS}
          count={6}
          distance={20}
          directionBiasY={6}
        />

        <motion.span
          animate={
            animState === 'activated'
              ? { rotate: [0, 22, -12, 4, 0], y: [0, 6, -1, 0], scale: [1, 1.3, 0.94, 1] }
              : animState === 'deactivated'
              ? { y: [0, -4, 0], rotate: [0, -10, 0], scale: [1, 0.88, 1] }
              : { rotate: 0, y: 0, scale: 1 }
          }
          transition={{ duration: 0.38, ease: 'easeOut' }}
          className="inline-flex items-center justify-center"
        >
          <ThumbsDown className={`w-5 h-5 ${isDisliked ? 'fill-current' : ''}`} />
        </motion.span>

        {countText !== undefined ? (
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={countText}
              initial={{ y: isDisliked ? 7 : -7, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: isDisliked ? -7 : 7, opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="text-[11px] font-bold tabular-nums"
            >
              {countText}
            </motion.span>
          </AnimatePresence>
        ) : label ? (
          <span className="text-[11px] font-bold">{label}</span>
        ) : null}
      </motion.button>
    );
  }

  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-pressed={isDisliked}
      aria-label={ariaLabel || label || 'Dislike video'}
      data-testid={testId}
      data-sfx={sfx}
      whileTap={reducedMotion ? undefined : { scale: TAP_SCALE }}
      animate={
        reducedMotion
          ? { x: 0, y: 0 }
          : animState === 'activated'
          ? { x: [0, -4, 4, -2, 0], y: [0, 3, 0] }
          : animState === 'deactivated'
          ? { y: [0, -2, 0] }
          : { x: 0, y: 0 }
      }
      transition={{ duration: reducedMotion ? 0.1 : 0.34, ease: EASE_ENTER }}
      className={`relative inline-flex items-center justify-center gap-1.5 transition-colors duration-200 overflow-visible border cursor-pointer ${
        size === 'sm' ? 'px-3 py-2 min-h-[40px]' : 'px-3.5 py-2 min-h-[44px]'
      } ${
        isDisliked
          ? 'bg-[#2a191d] text-[#f87171] border-[#7f333e]'
          : 'bg-transparent hover:bg-[#181e2c] text-slate-300 border-transparent'
      } ${className}`}
    >
      <AnimatePresence>
        {animState === 'activated' && (
          <motion.span
            key={`dislike-ring-${dislikeTick}`}
            initial={{ scale: 0.85, opacity: 0.75 }}
            animate={{ scale: 1.24, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.38, ease: 'easeOut' }}
            className="pointer-events-none absolute inset-0 rounded-full border border-[#f87171]/75"
          />
        )}
      </AnimatePresence>

      <ParticleBurst
        burstKey={dislikeTick}
        colors={DISLIKE_PARTICLE_COLORS}
        count={6}
        distance={19}
        directionBiasY={5}
      />

      <motion.span
        animate={
          animState === 'activated'
            ? { rotate: [0, 20, -10, 0], y: [0, 5, -1, 0], scale: [1, 1.28, 0.94, 1] }
            : animState === 'deactivated'
            ? { y: [0, -3, 0], rotate: [0, -8, 0] }
            : { rotate: 0, y: 0, scale: 1 }
        }
        transition={{ duration: 0.36, ease: 'easeOut' }}
        className="inline-flex items-center justify-center"
      >
        <ThumbsDown size={15} className={isDisliked ? 'fill-current' : ''} />
      </motion.span>
      {countText !== undefined ? (
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={countText}
            initial={{ y: isDisliked ? 8 : -8, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: isDisliked ? -8 : 8, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="text-xs font-bold tabular-nums whitespace-nowrap"
          >
            {countText}
          </motion.span>
        </AnimatePresence>
      ) : label ? (
        <span className="text-xs font-bold">{label}</span>
      ) : null}
    </motion.button>
  );
};
