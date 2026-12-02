import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';
import { FeaturedBannerDoc } from '../../types';
import { useMediaUrl } from '../../hooks/useMediaUrl';
import { AnimatedFade } from '../common/MotionPrimitives';
import { useT } from '../../i18n';

interface FeaturedCarouselProps {
  banners: FeaturedBannerDoc[];
}

const BannerSlideImage: React.FC<{ imageUrl: string; alt: string }> = ({
  imageUrl,
  alt,
}) => {
  const resolved = useMediaUrl(imageUrl);
  if (!resolved) {
    return <div className="w-full h-full bg-[#101827]" />;
  }
  return (
    <img
      src={resolved}
      alt={alt}
      className="w-full h-full object-cover"
      loading="eager"
      decoding="async"
    />
  );
};

export const FeaturedCarousel: React.FC<FeaturedCarouselProps> = React.memo(({ banners }) => {
  const navigate = useNavigate();
  const { t } = useT();
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const count = banners.length;
  const safeIndex = count > 0 ? index % count : 0;
  const currentBanner = banners[safeIndex];

  const goPrev = useCallback(() => {
    if (count <= 1) return;
    setIndex((prev) => (prev - 1 + count) % count);
  }, [count]);

  const goNext = useCallback(() => {
    if (count <= 1) return;
    setIndex((prev) => (prev + 1) % count);
  }, [count]);

  useEffect(() => {
    if (count <= 1 || isPaused) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % count);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [count, isPaused]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      }
    },
    [goPrev, goNext]
  );

  const touchStartXRef = useRef<number | null>(null);

  const handleTouchStart = useCallback((e: React.TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
    setIsPaused(true);
  }, []);

  const handleTouchEnd = useCallback(
    (e: React.TouchEvent<HTMLDivElement>) => {
      const startX = touchStartXRef.current;
      touchStartXRef.current = null;
      setIsPaused(false);
      if (startX === null || count <= 1) return;
      const endX = e.changedTouches[0]?.clientX ?? startX;
      const dx = endX - startX;
      if (Math.abs(dx) > 40) {
        if (dx > 0) goPrev();
        else goNext();
      }
    },
    [count, goPrev, goNext]
  );

  if (!currentBanner) return null;

  return (
    <div
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      aria-roledescription="carousel"
      aria-label={t('KuroTube Featured Highlights', 'Sorotan Utama KuroTube')}
      className="relative w-full h-44 rounded-xl overflow-hidden border border-[#242e44] bg-[#0b1120] outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8] group select-none transition-colors"
    >
      <AnimatePresence mode="wait" initial={false}>
        <AnimatedFade
          key={currentBanner.id}
          enterDuration={0.22}
          exitDuration={0.14}
          data-sfx="navigation"
          onClick={() => navigate(currentBanner.targetUrl || '/')}
          className="absolute inset-0 cursor-pointer"
        >
          <BannerSlideImage
            imageUrl={currentBanner.imageUrl}
            alt={currentBanner.title}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#00040C]/95 via-[#00040C]/65 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#00040C]/45 via-transparent to-[#00040C]/60" />

          <div className="absolute inset-y-0 left-0 flex flex-col justify-center gap-1.5 px-4 py-3 max-w-[88%]">
            <h2 className="text-base font-black text-white leading-tight line-clamp-2 drop-shadow">
              {currentBanner.title}
            </h2>
            {currentBanner.subtitle && (
              <p className="text-xs sm:text-sm text-slate-300 leading-snug line-clamp-2">
                {currentBanner.subtitle}
              </p>
            )}

            <div className="pt-0.5">
              <span className="kuro-press inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#2596be] hover:bg-[#1f83a8] text-white text-xs font-bold border border-[#38a9d1] transition-colors duration-150">
                <Play className="w-3.5 h-3.5 fill-white" />
                <span>{t('Watch Now', 'Tonton Sekarang')}</span>
              </span>
            </div>
          </div>
        </AnimatedFade>
      </AnimatePresence>

      {/* Prev / Next Controls */}
      {count > 1 && (
        <>
          <button
            type="button"
            data-sfx="regular"
            onClick={(e) => {
              e.stopPropagation();
              goPrev();
            }}
            aria-label={t('Previous slide', 'Slide sebelumnya')}
            className="kuro-press hidden sm:flex absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 hover:bg-[#2596be] text-white items-center justify-center border border-white/15 opacity-0 group-hover:opacity-100 focus:opacity-100 transition-[opacity,background-color] duration-150 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            data-sfx="regular"
            onClick={(e) => {
              e.stopPropagation();
              goNext();
            }}
            aria-label={t('Next slide', 'Slide berikutnya')}
            className="kuro-press hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 hover:bg-[#2596be] text-white items-center justify-center border border-white/15 opacity-0 group-hover:opacity-100 focus:opacity-100 transition-[opacity,background-color] duration-150 cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Indicator Dots */}
          <div className="absolute bottom-3 right-4 flex items-center gap-1.5">
            {banners.map((b, idx) => (
              <button
                key={b.id}
                type="button"
                data-sfx="regular"
                onClick={(e) => {
                  e.stopPropagation();
                  setIndex(idx);
                }}
                aria-label={`Slide ${idx + 1}`}
                className={`h-1.5 w-4 rounded-full origin-center transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer ${
                  idx === safeIndex
                    ? 'scale-x-100 bg-[#38bdf8]'
                    : 'scale-x-50 bg-white/40 hover:bg-white/70'
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
});
FeaturedCarousel.displayName = 'FeaturedCarousel';
