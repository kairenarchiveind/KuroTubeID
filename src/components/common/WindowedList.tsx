import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import {
  computeVirtualWindow,
  type VirtualWindowInput,
  type VirtualWindowResult,
} from '../../utils/virtualWindow';

export { computeVirtualWindow, type VirtualWindowInput, type VirtualWindowResult };

export interface VirtualWindowListProps<T> {
  items: readonly T[];
  estimateItemHeight: number;
  overscan?: number;
  columns?: number;
  gapPx?: number;
  maxMountedItems?: number;
  virtualizeThreshold?: number;
  className?: string;
  getItemKey?: (item: T, index: number) => string | number;
  renderItem: (item: T, index: number) => React.ReactNode;
  testId?: string;
}

export function VirtualWindowList<T>({
  items,
  estimateItemHeight,
  overscan = 3,
  columns = 1,
  gapPx = 0,
  maxMountedItems = 36,
  virtualizeThreshold = 24,
  className = '',
  getItemKey,
  renderItem,
  testId,
}: VirtualWindowListProps<T>) {
  const safeItems = Array.isArray(items) ? items : [];
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [scrollOffsetPx, setScrollOffsetPx] = useState(0);
  const [viewportHeightPx, setViewportHeightPx] = useState(() =>
    typeof window !== 'undefined' && window.innerHeight > 0 ? window.innerHeight : 800
  );

  const shouldVirtualize = safeItems.length > virtualizeThreshold;

  const recalcOffset = useCallback(() => {
    if (!shouldVirtualize || typeof window === 'undefined') return;
    const el = containerRef.current;
    const vh = window.innerHeight || 800;
    setViewportHeightPx(vh);
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const scrolledPastContainerTop = Math.max(0, -rect.top);
    setScrollOffsetPx((prev) =>
      Math.abs(prev - scrolledPastContainerTop) >= 16 ? scrolledPastContainerTop : prev
    );
  }, [shouldVirtualize]);

  useEffect(() => {
    if (!shouldVirtualize || typeof window === 'undefined') return;
    recalcOffset();
    let rafId: number | null = null;
    const schedule = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(() => {
        rafId = null;
        recalcOffset();
      });
    };
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [shouldVirtualize, recalcOffset, safeItems.length]);

  const windowSlice = useMemo(() => {
    if (!shouldVirtualize) {
      return {
        startIndex: 0,
        endIndex: safeItems.length,
        topSpacerPx: 0,
        bottomSpacerPx: 0,
        totalHeightPx: 0,
        mountedCount: safeItems.length,
      };
    }
    return computeVirtualWindow({
      totalCount: safeItems.length,
      scrollOffsetPx,
      viewportHeightPx,
      estimatedItemHeightPx: estimateItemHeight,
      overscan,
      columns,
      gapPx,
      maxMountedItems,
    });
  }, [
    shouldVirtualize,
    safeItems.length,
    scrollOffsetPx,
    viewportHeightPx,
    estimateItemHeight,
    overscan,
    columns,
    gapPx,
    maxMountedItems,
  ]);

  const visibleSlice = useMemo(
    () => safeItems.slice(windowSlice.startIndex, windowSlice.endIndex),
    [safeItems, windowSlice.startIndex, windowSlice.endIndex]
  );

  return (
    <div
      ref={containerRef}
      data-testid={testId}
      data-virtualized={shouldVirtualize ? 'true' : 'false'}
      data-total-items={safeItems.length}
      data-mounted-items={visibleSlice.length}
    >
      {windowSlice.topSpacerPx > 0 && (
        <div style={{ height: `${windowSlice.topSpacerPx}px` }} aria-hidden="true" />
      )}
      <div className={className}>
        {visibleSlice.map((item, offset) => {
          const actualIndex = windowSlice.startIndex + offset;
          const key = getItemKey ? getItemKey(item, actualIndex) : actualIndex;
          return <React.Fragment key={key}>{renderItem(item, actualIndex)}</React.Fragment>;
        })}
      </div>
      {windowSlice.bottomSpacerPx > 0 && (
        <div style={{ height: `${windowSlice.bottomSpacerPx}px` }} aria-hidden="true" />
      )}
    </div>
  );
}

/**
 * Progressive incremental window hook for compact/secondary lists.
 * Caps active DOM window via sliding slice when lists exceed maxWindowSize.
 */
export function useWindowedItems<T>(
  items: readonly T[],
  initialCount: number = 12,
  batchSize: number = 12
) {
  const safeItems = Array.isArray(items) ? items : [];
  const [visibleCount, setVisibleCount] = useState<number>(initialCount);
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setVisibleCount((prev) => (prev < initialCount ? initialCount : prev));
  }, [initialCount, safeItems.length]);

  const totalCount = safeItems.length;
  const hasMore = visibleCount < totalCount;

  useEffect(() => {
    if (!hasMore) return;
    const node = sentinelRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      const id = window.setTimeout(() => {
        setVisibleCount((prev) => Math.min(prev + batchSize, totalCount));
      }, 150);
      return () => window.clearTimeout(id);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (let i = 0; i < entries.length; i++) {
          if (entries[i].isIntersecting) {
            setVisibleCount((prev) => Math.min(prev + batchSize, totalCount));
            break;
          }
        }
      },
      { rootMargin: '250px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [hasMore, batchSize, totalCount]);

  const visibleItems = useMemo(
    () => safeItems.slice(0, Math.min(visibleCount, totalCount)),
    [safeItems, visibleCount, totalCount]
  );

  return {
    visibleItems,
    hasMore,
    sentinelRef,
    totalCount,
  };
}
