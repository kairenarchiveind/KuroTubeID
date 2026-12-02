import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Users } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { useAppReducedMotion } from '../../config/transitions';
import { AudienceAnalyticsCard } from './AudienceAnalyticsCard';
import { AudienceCategoryDetailModal } from './AudienceCategoryDetailModal';
import {
  AnalyticsPeriod,
  getAudienceAnalyticsCards,
  LiveAudienceMetrics,
} from './audienceAnalyticsData';
import {
  getRealtimeTelemetrySnapshot,
  REALTIME_TELEMETRY_EVENT,
} from '../../services/realtimeTelemetryService';
import { tx } from '../../i18n';

interface AudienceAnalyticsCarouselProps {
  period?: AnalyticsPeriod;
  className?: string;
  liveAnalytics?: LiveAudienceMetrics;
}

export const AudienceAnalyticsCarousel: React.FC<AudienceAnalyticsCarouselProps> = React.memo(
  ({ period = 'all', className = '', liveAnalytics }) => {
    const language = useAppStore((s) => s.language);
    const activeIndex = useAppStore((s) => s.audienceCarouselIndex);
    const setActiveIndex = useAppStore((s) => s.setAudienceCarouselIndex);

    const trackRef = useRef<HTMLDivElement | null>(null);
    const rafRef = useRef<number | null>(null);
    const hasRestoredScrollRef = useRef(false);
    const suppressNextClickRef = useRef(false);
    const dragStateRef = useRef<{
      active: boolean;
      dragging: boolean;
      startX: number;
      startY: number;
      startScrollLeft: number;
    }>({
      active: false,
      dragging: false,
      startX: 0,
      startY: 0,
      startScrollLeft: 0,
    });

    const [isDragging, setIsDragging] = useState(false);
    const prefersReducedMotion = useAppReducedMotion();
    const [detailCardId, setDetailCardId] = useState<string | null>(null);
    const [telemetrySnapshot, setTelemetrySnapshot] = useState(() =>
      getRealtimeTelemetrySnapshot()
    );

    useEffect(() => {
      const onTelemetry = () => setTelemetrySnapshot(getRealtimeTelemetrySnapshot());
      window.addEventListener(REALTIME_TELEMETRY_EVENT, onTelemetry);
      return () => window.removeEventListener(REALTIME_TELEMETRY_EVENT, onTelemetry);
    }, []);

    const mergedLiveMetrics = useMemo<LiveAudienceMetrics>(() => {
      const baseHourly = liveAnalytics?.hourlyWatchSeconds || new Array(24).fill(0);
      const combinedHourly = baseHourly.map(
        (v, h) =>
          v +
          (telemetrySnapshot.todayHourlyWatchSeconds[h] || 0) +
          Math.round((telemetrySnapshot.todayHourlyScreenSeconds[h] || 0) * 0.25)
      );
      return {
        ...liveAnalytics,
        hourlyWatchSeconds: combinedHourly,
      };
    }, [liveAnalytics, telemetrySnapshot.todayHourlyWatchSeconds, telemetrySnapshot.todayHourlyScreenSeconds]);

    const cards = useMemo(
      () => getAudienceAnalyticsCards(language, period, mergedLiveMetrics),
      [language, period, mergedLiveMetrics]
    );

    const clampedIndex = Math.max(0, Math.min(activeIndex, cards.length - 1));

    const getCardOffsetLeft = useCallback((index: number): number => {
      const container = trackRef.current;
      if (!container) return 0;
      const child = container.children[index] as HTMLElement | undefined;
      if (!child) return 0;
      const rect = container.getBoundingClientRect();
      const childRect = child.getBoundingClientRect();
      return Math.max(0, container.scrollLeft + (childRect.left - rect.left));
    }, []);

    const scrollToCard = useCallback(
      (index: number, instant = false) => {
        const container = trackRef.current;
        if (!container) return;
        const nextIdx = Math.max(0, Math.min(index, cards.length - 1));
        setActiveIndex(nextIdx);
        const left = getCardOffsetLeft(nextIdx);
        container.scrollTo({
          left,
          behavior: instant || prefersReducedMotion ? 'auto' : 'smooth',
        });
      },
      [cards.length, getCardOffsetLeft, prefersReducedMotion, setActiveIndex]
    );

    // Restore persisted carousel position cleanly on mount
    useEffect(() => {
      if (hasRestoredScrollRef.current) return;
      const container = trackRef.current;
      if (!container) return;
      hasRestoredScrollRef.current = true;
      if (clampedIndex > 0) {
        requestAnimationFrame(() => {
          const left = getCardOffsetLeft(clampedIndex);
          container.scrollTo({ left, behavior: 'auto' });
        });
      }
    }, [clampedIndex, getCardOffsetLeft]);

    const syncNearestCardFromScroll = useCallback(() => {
      const container = trackRef.current;
      if (!container) return;
      const containerLeft = container.getBoundingClientRect().left;
      let nearestIdx = 0;
      let minDist = Infinity;
      const count = Math.min(container.children.length, cards.length);
      for (let i = 0; i < count; i++) {
        const el = container.children[i] as HTMLElement;
        const dist = Math.abs(el.getBoundingClientRect().left - containerLeft);
        if (dist < minDist) {
          minDist = dist;
          nearestIdx = i;
        }
      }
      if (nearestIdx !== activeIndex) {
        setActiveIndex(nearestIdx);
      }
    }, [activeIndex, cards.length, setActiveIndex]);

    const handleScroll = useCallback(() => {
      if (dragStateRef.current.dragging) return;
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
      rafRef.current = requestAnimationFrame(() => {
        syncNearestCardFromScroll();
      });
    }, [syncNearestCardFromScroll]);

    useEffect(() => {
      return () => {
        if (rafRef.current !== null) {
          cancelAnimationFrame(rafRef.current);
        }
      };
    }, []);

    // Mouse drag-to-scroll while preserving clean card tap-to-detail
    const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
      if (e.button !== 0) return;
      const container = trackRef.current;
      if (!container) return;
      suppressNextClickRef.current = false;
      dragStateRef.current = {
        active: true,
        dragging: false,
        startX: e.clientX,
        startY: e.clientY,
        startScrollLeft: container.scrollLeft,
      };
    };

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
      const state = dragStateRef.current;
      if (!state.active) return;
      const dx = e.clientX - state.startX;
      const dy = e.clientY - state.startY;
      if (!state.dragging) {
        if (Math.abs(dx) > 6 && Math.abs(dx) > Math.abs(dy)) {
          state.dragging = true;
          suppressNextClickRef.current = true;
          setIsDragging(true);
        } else if (Math.abs(dy) > 10) {
          state.active = false;
          return;
        }
      }
      if (state.dragging && trackRef.current) {
        e.preventDefault();
        trackRef.current.scrollLeft = state.startScrollLeft - dx;
      }
    };

    const endMouseDrag = () => {
      const state = dragStateRef.current;
      if (!state.active) return;
      const wasDragging = state.dragging;
      state.active = false;
      state.dragging = false;
      setIsDragging(false);
      if (wasDragging && trackRef.current) {
        const container = trackRef.current;
        const containerLeft = container.getBoundingClientRect().left;
        let nearestIdx = 0;
        let minDist = Infinity;
        for (let i = 0; i < cards.length; i++) {
          const el = container.children[i] as HTMLElement | undefined;
          if (!el) continue;
          const dist = Math.abs(el.getBoundingClientRect().left - containerLeft);
          if (dist < minDist) {
            minDist = dist;
            nearestIdx = i;
          }
        }
        scrollToCard(nearestIdx);
        setTimeout(() => {
          suppressNextClickRef.current = false;
        }, 80);
      }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (detailCardId) return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        scrollToCard(clampedIndex + 1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        scrollToCard(clampedIndex - 1);
      }
    };

    const handleOpenDetail = useCallback(
      (cardId: string) => {
        if (suppressNextClickRef.current) {
          suppressNextClickRef.current = false;
          return;
        }
        const idx = cards.findIndex((c) => c.id === cardId);
        if (idx !== -1) {
          setActiveIndex(idx);
        }
        setDetailCardId(cardId);
      },
      [cards, setActiveIndex]
    );

    const detailIndex = useMemo(() => {
      if (!detailCardId) return -1;
      return cards.findIndex((c) => c.id === detailCardId);
    }, [cards, detailCardId]);

    const detailCard = detailIndex >= 0 ? cards[detailIndex] : null;

    const handleStepDetailCategory = useCallback(
      (nextIndex: number) => {
        const safeIdx = Math.max(0, Math.min(nextIndex, cards.length - 1));
        const nextCard = cards[safeIdx];
        if (!nextCard) return;
        setDetailCardId(nextCard.id);
        scrollToCard(safeIdx, true);
      },
      [cards, scrollToCard]
    );

    const headingText = tx(language, "Your Audience", "Audiens Anda");
    const subtitleText =
      tx(language, "Swipe & tap any card for full details", "Geser & ketuk kartu untuk rincian lengkap");

    return (
      <section
        aria-label={headingText}
        className={`space-y-2 ${className}`}
        onKeyDown={handleKeyDown}
      >
        {/* Section Header */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-xl bg-[#2596be]/15 border border-[#38bdf8]/35 flex items-center justify-center shrink-0">
              <Users className="w-4 h-4 text-[#38bdf8]" strokeWidth={2.2} />
            </div>
            <div className="min-w-0">
              <h3 className="text-sm font-black text-white tracking-tight truncate">
                {headingText}
              </h3>
              <p className="text-[11px] text-slate-400 truncate">{subtitleText}</p>
            </div>
          </div>

          {/* Step Controls for Desktop & Accessibility */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              data-sfx="regular"
              onClick={() => scrollToCard(clampedIndex - 1)}
              disabled={clampedIndex === 0}
              aria-label={
                tx(language, "Previous audience card", "Kartu audiens sebelumnya")
              }
              className={`w-9 h-9 rounded-full border flex items-center justify-center transition-colors ${
                clampedIndex === 0
                  ? 'bg-[#090f1d] border-[#151f36] text-slate-600 cursor-not-allowed'
                  : 'bg-[#10182b] hover:bg-[#192542] border-[#22304f] text-slate-200 hover:text-white cursor-pointer'
              }`}
            >
              <ChevronLeft className="w-4 h-4" strokeWidth={2.3} />
            </button>
            <button
              type="button"
              data-sfx="regular"
              onClick={() => scrollToCard(clampedIndex + 1)}
              disabled={clampedIndex === cards.length - 1}
              aria-label={
                tx(language, "Next audience card", "Kartu audiens berikutnya")
              }
              className={`w-9 h-9 rounded-full border flex items-center justify-center transition-colors ${
                clampedIndex === cards.length - 1
                  ? 'bg-[#090f1d] border-[#151f36] text-slate-600 cursor-not-allowed'
                  : 'bg-[#10182b] hover:bg-[#192542] border-[#22304f] text-slate-200 hover:text-white cursor-pointer'
              }`}
            >
              <ChevronRight className="w-4 h-4" strokeWidth={2.3} />
            </button>
          </div>
        </div>

        {/* Horizontally Swipeable Single-Card Carousel with CSS Scroll-Snap */}
        <div
          ref={trackRef}
          onScroll={handleScroll}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={endMouseDrag}
          onMouseLeave={endMouseDrag}
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label={headingText}
          style={{
            touchAction: 'pan-x pan-y',
            overscrollBehaviorX: 'contain',
          }}
          className={`flex items-stretch gap-3 overflow-x-auto no-scrollbar pb-0.5 focus:outline-none ${
            isDragging
              ? 'cursor-grabbing select-none'
              : 'snap-x snap-mandatory cursor-grab'
          } ${prefersReducedMotion || isDragging ? '' : 'scroll-smooth'}`}
        >
          {cards.map((card, idx) => (
            <AudienceAnalyticsCard
              key={card.id}
              card={card}
              isActive={idx === clampedIndex}
              lang={language}
              prefersReducedMotion={prefersReducedMotion}
              carouselContainerRef={trackRef}
              onOpenDetail={handleOpenDetail}
            />
          ))}
        </div>

        {/* Position Indicator Beneath Cards (Single Compact Symmetrical Row) */}
        <div className="flex items-center justify-center pt-0.5">
          <div
            className="inline-flex items-center justify-center gap-[1px] flex-nowrap max-w-full"
            role="tablist"
            aria-label={
              tx(language, "Audience analytics cards", "Navigasi kartu analitik audiens")
            }
          >
            {cards.map((card, idx) => {
              const active = idx === clampedIndex;
              return (
                <button
                  key={card.id}
                  type="button"
                  role="tab"
                  data-sfx="regular"
                  aria-selected={active}
                  aria-label={card.title}
                  onClick={() => scrollToCard(idx)}
                  className="py-1 px-[2px] flex items-center justify-center shrink-0 cursor-pointer focus:outline-none"
                >
                  <span
                    className={`block h-1.5 rounded-full transition-[width,background-color] ${
                      prefersReducedMotion ? 'duration-0' : 'duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]'
                    } ${
                      active
                        ? 'w-4 bg-[#38bdf8]'
                        : 'w-1.5 bg-[#243454] hover:bg-[#3b5485]'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Full-Screen Detail Screen for Any Tapped Category */}
        <AudienceCategoryDetailModal
          card={detailCard}
          totalCards={cards.length}
          currentIndex={detailIndex >= 0 ? detailIndex : clampedIndex}
          lang={language}
          prefersReducedMotion={prefersReducedMotion}
          onClose={() => setDetailCardId(null)}
          onStepCategory={handleStepDetailCategory}
        />
      </section>
    );
  }
);
