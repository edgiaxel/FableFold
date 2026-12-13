import { describe, expect, it } from "vitest";
import {
  clamp01,
  compareReadingPosition,
  computeBlockOffset,
  computeChapterProgress,
  computeScrollTargetY,
  evaluateProgressUpdate,
  hasReadingEngagement,
  isSavedPositionMeaningfullyAhead,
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

  it("detects reading engagement only after moving past the chapter top", () => {
    expect(hasReadingEngagement({ blockIndex: 0, positionOffset: 0, chapterProgress: 0 })).toBe(false);
    expect(hasReadingEngagement({ blockIndex: 0, positionOffset: 0.05, chapterProgress: 0.01 })).toBe(true);
    expect(hasReadingEngagement({ blockIndex: 1, positionOffset: 0, chapterProgress: 0.05 })).toBe(true);
  });

  it("compares positions monotonically within the same chapter", () => {
    const earlier = { blockIndex: 4, positionOffset: 0.2, chapterProgress: 0.4 };
    const later = { blockIndex: 5, positionOffset: 0.1, chapterProgress: 0.5 };
    const bottom = { blockIndex: 4, positionOffset: 0.8, chapterProgress: 1 };

    expect(compareReadingPosition(later, earlier)).toBeGreaterThan(0);
    expect(compareReadingPosition(earlier, later)).toBeLessThan(0);
    expect(compareReadingPosition(earlier, { ...earlier })).toBe(0);
    expect(compareReadingPosition(bottom, later)).toBeGreaterThan(0);
  });

  it("detects when saved position is meaningfully ahead for stale-tab prompts", () => {
    const current = { blockIndex: 10, positionOffset: 0.2, chapterProgress: 0.3 };
    expect(
      isSavedPositionMeaningfullyAhead(
        { blockIndex: 11, positionOffset: 0.1, chapterProgress: 0.32 },
        current,
      ),
    ).toBe(false);
    expect(
      isSavedPositionMeaningfullyAhead(
        { blockIndex: 13, positionOffset: 0, chapterProgress: 0.34 },
        current,
      ),
    ).toBe(true);
    expect(
      isSavedPositionMeaningfullyAhead(
        { blockIndex: 10, positionOffset: 0.9, chapterProgress: 0.36 },
        current,
      ),
    ).toBe(true);
  });

  it("enforces monotonic +1 auto-advance and jump guard rules", () => {
    const savedAtCh5 = {
      chapterIndex: 4,
      blockIndex: 12,
      positionOffset: 0.4,
      chapterProgress: 0.5,
    };

    // Unread story: first chapter needs scroll engagement; jumping ahead is blocked.
    expect(
      evaluateProgressUpdate(null, {
        chapterIndex: 0,
        blockIndex: 0,
        positionOffset: 0,
        chapterProgress: 0,
      }),
    ).toEqual({ allowed: false, reason: "ignored_unengaged" });
    expect(
      evaluateProgressUpdate(null, {
        chapterIndex: 0,
        blockIndex: 1,
        positionOffset: 0,
        chapterProgress: 0.05,
      }),
    ).toEqual({ allowed: true, reason: "initial_first_chapter" });
    expect(
      evaluateProgressUpdate(null, {
        chapterIndex: 4,
        blockIndex: 2,
        positionOffset: 0.1,
        chapterProgress: 0.2,
      }),
    ).toEqual({ allowed: false, reason: "blocked_jump" });

    // Older chapter never regresses saved progress automatically.
    expect(
      evaluateProgressUpdate(savedAtCh5, {
        chapterIndex: 3,
        blockIndex: 20,
        positionOffset: 0.9,
        chapterProgress: 0.9,
      }),
    ).toEqual({ allowed: false, reason: "stale_chapter" });

    // Same chapter only advances forward.
    expect(
      evaluateProgressUpdate(savedAtCh5, {
        chapterIndex: 4,
        blockIndex: 5,
        positionOffset: 0.2,
        chapterProgress: 0.2,
      }),
    ).toEqual({ allowed: false, reason: "stale_position" });
    expect(
      evaluateProgressUpdate(savedAtCh5, {
        chapterIndex: 4,
        blockIndex: 13,
        positionOffset: 0.1,
        chapterProgress: 0.55,
      }),
    ).toEqual({ allowed: true, reason: "same_chapter_forward" });

    // +1 chapter requires small scroll engagement.
    expect(
      evaluateProgressUpdate(savedAtCh5, {
        chapterIndex: 5,
        blockIndex: 0,
        positionOffset: 0,
        chapterProgress: 0,
      }),
    ).toEqual({ allowed: false, reason: "ignored_unengaged" });
    expect(
      evaluateProgressUpdate(savedAtCh5, {
        chapterIndex: 5,
        blockIndex: 1,
        positionOffset: 0.1,
        chapterProgress: 0.04,
      }),
    ).toEqual({ allowed: true, reason: "next_chapter" });

    // > +1 chapter (e.g. Ch 5 -> Ch 11) is blocked unless forced.
    expect(
      evaluateProgressUpdate(savedAtCh5, {
        chapterIndex: 10,
        blockIndex: 15,
        positionOffset: 0.5,
        chapterProgress: 0.6,
      }),
    ).toEqual({ allowed: false, reason: "blocked_jump" });
    expect(
      evaluateProgressUpdate(
        savedAtCh5,
        {
          chapterIndex: 10,
          blockIndex: 0,
          positionOffset: 0,
          chapterProgress: 0,
        },
        { force: true },
      ),
    ).toEqual({ allowed: true, reason: "forced" });
  });
});
