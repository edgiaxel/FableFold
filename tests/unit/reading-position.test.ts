import { describe, expect, it } from "vitest";
import {
  clamp01,
  computeBlockOffset,
  computeChapterProgress,
  computeScrollTargetY,
  shouldFlushProgress,
} from "@/lib/reader/position";

describe("reading position math", () => {
  it("clamps offsets and progress cleanly to [0, 1]", () => {
    expect(clamp01(-0.5)).toBe(0);
    expect(clamp01(1.8)).toBe(1);
    expect(clamp01(Number.NaN)).toBe(0);
    expect(clamp01(0.34567)).toBe(0.3457);
  });

  it("computes block offset and restores scroll target across reflow height changes", () => {
    // At narrow font size: block starts at rectTop=60 with height=100, anchorY=120 -> offset 0.6
    const offset = computeBlockOffset(120, 60, 100);
    expect(offset).toBe(0.6);

    // After increasing font size, the same block now has height=200 at absolute top 400 (rectTop=100, scrollY=300)
    const targetScrollY = computeScrollTargetY(100, 300, 200, offset, 120);
    // Expected: 400 + 200 * 0.6 - 120 = 400
    expect(targetScrollY).toBe(400);
  });

  it("computes chapter progress accurately and hits 1 at bottom of page", () => {
    expect(computeChapterProgress(0, 0, 10, false)).toBe(0);
    expect(computeChapterProgress(4, 0.5, 10, false)).toBe(0.45);
    expect(computeChapterProgress(4, 0.5, 10, true)).toBe(1);
    expect(computeChapterProgress(0, 0, 0, false)).toBe(0);
  });

  it("deduplicates insignificant scroll deltas before writing to Supabase", () => {
    const prev = { blockIndex: 5, positionOffset: 0.2, chapterProgress: 0.52 };
    expect(shouldFlushProgress(null, prev)).toBe(true);
    expect(shouldFlushProgress(prev, { blockIndex: 5, positionOffset: 0.21, chapterProgress: 0.525 })).toBe(
      false,
    );
    expect(shouldFlushProgress(prev, { blockIndex: 6, positionOffset: 0.05, chapterProgress: 0.6 })).toBe(
      true,
    );
    expect(shouldFlushProgress(prev, { blockIndex: 5, positionOffset: 0.3, chapterProgress: 0.53 })).toBe(
      true,
    );
  });
});
