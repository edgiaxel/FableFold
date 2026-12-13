export interface BookPageLayout {
  columnsPerScreen: 1 | 2;
  pageWidth: number;
  columnGap: number;
  columnStride: number;
  screenStride: number;
}

export function computeBookPageLayout(
  containerWidth: number,
  isDesktopSpread: boolean,
  columnGap = 40,
): BookPageLayout {
  const safeWidth = Number.isFinite(containerWidth) && containerWidth > 0 ? containerWidth : 360;
  const safeGap = Math.max(16, Math.round(columnGap));

  if (isDesktopSpread && safeWidth >= 720) {
    const columnsPerScreen = 2;
    const pageWidth = Math.max(240, Math.floor((safeWidth - safeGap) / 2));
    const columnStride = pageWidth + safeGap;
    return {
      columnsPerScreen,
      pageWidth,
      columnGap: safeGap,
      columnStride,
      screenStride: columnsPerScreen * columnStride,
    };
  }

  const pageWidth = Math.max(220, Math.floor(safeWidth));
  const columnStride = pageWidth + safeGap;
  return {
    columnsPerScreen: 1,
    pageWidth,
    columnGap: safeGap,
    columnStride,
    screenStride: columnStride,
  };
}

export function computeTotalColumns(
  scrollWidth: number,
  pageWidth: number,
  columnGap: number,
): number {
  const stride = Math.max(1, pageWidth + columnGap);
  const safeScrollWidth =
    Number.isFinite(scrollWidth) && scrollWidth > 0 ? scrollWidth : pageWidth;
  return Math.max(1, Math.round((safeScrollWidth + columnGap) / stride));
}

export function computeTotalScreens(
  totalColumns: number,
  columnsPerScreen: 1 | 2,
): number {
  const safeCols = Math.max(1, Math.floor(totalColumns));
  return Math.max(1, Math.ceil(safeCols / columnsPerScreen));
}

export function findScreenForColumn(
  columnIndex: number,
  columnsPerScreen: 1 | 2,
  totalScreens: number,
): number {
  const safeTotal = Math.max(1, Math.floor(totalScreens));
  const safeCol = Math.max(0, Math.floor(columnIndex));
  return Math.max(0, Math.min(safeTotal - 1, Math.floor(safeCol / columnsPerScreen)));
}

export function computeBookChapterProgress(
  currentScreen: number,
  totalScreens: number,
): number {
  const safeTotal = Math.max(1, Math.floor(totalScreens));
  const safeScreen = Math.max(0, Math.min(safeTotal - 1, Math.floor(currentScreen)));

  if (safeScreen === 0) {
    return 0;
  }

  return Math.min(1, Math.round(((safeScreen + 1) / safeTotal) * 10000) / 10000);
}
