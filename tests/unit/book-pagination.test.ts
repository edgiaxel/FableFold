import { describe, expect, it } from "vitest";
import {
  computeBookChapterProgress,
  computeBookPageLayout,
  computeTotalColumns,
  computeTotalScreens,
  findScreenForColumn,
} from "@/lib/reader/book-pagination";

describe("book pagination math", () => {
  it("computes single-page mobile layout and two-page desktop spread layout", () => {
    const mobile = computeBookPageLayout(360, false, 32);
    expect(mobile).toEqual({
      columnsPerScreen: 1,
      pageWidth: 360,
      columnGap: 32,
      columnStride: 392,
      screenStride: 392,
    });

    const desktop = computeBookPageLayout(1048, true, 48);
    expect(desktop).toEqual({
      columnsPerScreen: 2,
      pageWidth: 500,
      columnGap: 48,
      columnStride: 548,
      screenStride: 1096,
    });
  });

  it("falls back to single-column layout if desktop width is too narrow for a spread", () => {
    const narrowDesktop = computeBookPageLayout(640, true, 48);
    expect(narrowDesktop.columnsPerScreen).toBe(1);
    expect(narrowDesktop.pageWidth).toBe(640);
  });

  it("computes total columns, total spreads, and block-to-screen mapping", () => {
    // 5 columns with 500px page + 48px gap -> scrollWidth = 5*500 + 4*48 = 2692
    const totalCols = computeTotalColumns(2692, 500, 48);
    expect(totalCols).toBe(5);
    expect(computeTotalScreens(totalCols, 2)).toBe(3);
    expect(computeTotalScreens(totalCols, 1)).toBe(5);

    expect(findScreenForColumn(0, 2, 3)).toBe(0);
    expect(findScreenForColumn(1, 2, 3)).toBe(0);
    expect(findScreenForColumn(2, 2, 3)).toBe(1);
    expect(findScreenForColumn(4, 2, 3)).toBe(2);
    expect(findScreenForColumn(99, 2, 3)).toBe(2);
  });

  it("keeps screen 0 at 0% engagement and advances monotonically to 100% on final screen", () => {
    expect(computeBookChapterProgress(0, 6)).toBe(0);
    expect(computeBookChapterProgress(1, 6)).toBe(0.3333);
    expect(computeBookChapterProgress(5, 6)).toBe(1);
    expect(computeBookChapterProgress(0, 1)).toBe(0);
  });
});
