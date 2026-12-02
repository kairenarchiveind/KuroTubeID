export interface VirtualWindowInput {
  totalCount: number;
  scrollOffsetPx: number;
  viewportHeightPx: number;
  estimatedItemHeightPx: number;
  overscan?: number;
  columns?: number;
  gapPx?: number;
  maxMountedItems?: number;
}

export interface VirtualWindowResult {
  startIndex: number;
  endIndex: number;
  topSpacerPx: number;
  bottomSpacerPx: number;
  totalHeightPx: number;
  mountedCount: number;
}

/**
 * Pure window calculation that caps mounted rows/cards to the visible viewport + overscan,
 * guaranteeing <= maxMountedItems DOM nodes even on 1,000+ item feeds or comment threads.
 */
export function computeVirtualWindow(input: VirtualWindowInput): VirtualWindowResult {
  const totalCount = Math.max(0, Math.floor(input.totalCount));
  if (totalCount === 0) {
    return {
      startIndex: 0,
      endIndex: 0,
      topSpacerPx: 0,
      bottomSpacerPx: 0,
      totalHeightPx: 0,
      mountedCount: 0,
    };
  }

  const columns = Math.max(1, Math.floor(input.columns || 1));
  const rowHeight = Math.max(24, input.estimatedItemHeightPx + (input.gapPx || 0));
  const overscanRows = Math.max(1, Math.floor(input.overscan ?? 3));
  const viewportHeight = Math.max(120, input.viewportHeightPx || 800);
  const scrollTop = Math.max(0, input.scrollOffsetPx);
  const totalRows = Math.ceil(totalCount / columns);
  const totalHeightPx = totalRows * rowHeight;

  const visibleRowSpan = Math.max(1, Math.ceil(viewportHeight / rowHeight));
  const maxFirstRow = Math.max(0, totalRows - visibleRowSpan);
  const firstVisibleRow = Math.min(maxFirstRow, Math.floor(scrollTop / rowHeight));
  let startRow = Math.max(0, firstVisibleRow - overscanRows);
  let endRow = Math.min(totalRows, firstVisibleRow + visibleRowSpan + overscanRows);

  const maxItems = Math.max(columns * 2, input.maxMountedItems ?? 40);
  const maxRows = Math.max(1, Math.floor(maxItems / columns));
  if (endRow - startRow > maxRows) {
    endRow = Math.min(totalRows, startRow + maxRows);
  }

  const startIndex = Math.min(totalCount, startRow * columns);
  const endIndex = Math.min(totalCount, endRow * columns);
  const topSpacerPx = startRow * rowHeight;
  const bottomSpacerPx = Math.max(0, (totalRows - endRow) * rowHeight);

  return {
    startIndex,
    endIndex,
    topSpacerPx,
    bottomSpacerPx,
    totalHeightPx,
    mountedCount: Math.max(0, endIndex - startIndex),
  };
}
