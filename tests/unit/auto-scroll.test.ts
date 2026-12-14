import { describe, expect, it } from "vitest";
import {
  AUTO_SCROLL_WPM_DEFAULT,
  AUTO_SCROLL_WPM_MAX,
  AUTO_SCROLL_WPM_MIN,
  adjustWpmFromNudge,
  calculateBlockDwellSeconds,
  calculateBookPageDwellSeconds,
  calculateSummaryDwellSeconds,
  clampAutoScrollWpm,
  computeEndDecelerationMultiplier,
  computeRampMultiplier,
  countBlockWords,
  countWords,
  shouldPauseForIdle,
  smoothVelocity,
} from "@/lib/reader/auto-scroll";
import type { ReaderBlock } from "@/lib/reader/blocks";

describe("adaptive auto-scroll pacing engine", () => {
  it("clamps WPM safely to configured reading bounds", () => {
    expect(clampAutoScrollWpm(50)).toBe(AUTO_SCROLL_WPM_MIN);
    expect(clampAutoScrollWpm(999)).toBe(AUTO_SCROLL_WPM_MAX);
    expect(clampAutoScrollWpm("not-a-number")).toBe(AUTO_SCROLL_WPM_DEFAULT);
    expect(clampAutoScrollWpm(245.6)).toBe(246);
  });

  it("counts words accurately across block types including dialogue speakers", () => {
    const narration: ReaderBlock = {
      index: 0,
      type: "narration",
      children: [{ type: "text", value: "The rain tapped softly against the library skylight." }],
    };
    const dialogue: ReaderBlock = {
      index: 1,
      type: "dialogue",
      speaker: "Yuuna",
      children: [{ type: "text", value: "Stay close to the lantern." }],
    };
    const sceneBreak: ReaderBlock = { index: 2, type: "break" };

    expect(countWords("  one   two three\nfour  ")).toBe(4);
    expect(countBlockWords(narration)).toBe(8);
    expect(countBlockWords(dialogue)).toBe(6);
    expect(countBlockWords(sceneBreak)).toBe(0);
  });

  it("adds adaptive pauses for headings, dialogue, documents, and scene breaks", () => {
    const narration: ReaderBlock = {
      index: 0,
      type: "narration",
      children: [{ type: "text", value: "She walked down the quiet hall without stopping." }],
    };
    const dialogue: ReaderBlock = {
      index: 1,
      type: "dialogue",
      speaker: "Yuuka",
      children: [{ type: "text", value: "Did you check the east corridor already tonight?" }],
    };
    const heading: ReaderBlock = {
      index: 2,
      type: "heading",
      level: 2,
      isSceneHeading: false,
      children: [{ type: "text", value: "Section Two" }],
    };
    const sceneBreak: ReaderBlock = { index: 3, type: "break" };

    const narrationAdaptive = calculateBlockDwellSeconds(narration, 220, true);
    const narrationFlat = calculateBlockDwellSeconds(narration, 220, false);
    const dialogueAdaptive = calculateBlockDwellSeconds(dialogue, 220, true);
    const dialogueFlat = calculateBlockDwellSeconds(dialogue, 220, false);
    const headingAdaptive = calculateBlockDwellSeconds(heading, 220, true);
    const breakAdaptive = calculateBlockDwellSeconds(sceneBreak, 220, true);

    expect(narrationAdaptive).toBeCloseTo(narrationFlat, 2);
    expect(dialogueAdaptive).toBeGreaterThan(dialogueFlat);
    expect(headingAdaptive).toBeGreaterThan(1.0);
    expect(breakAdaptive).toBeGreaterThan(1.2);
  });

  it("adapts baseline WPM asymmetrically on forward vs upward nudges", () => {
    const boosted = adjustWpmFromNudge(220, "faster");
    const slowed = adjustWpmFromNudge(220, "slower");

    expect(boosted).toBeGreaterThan(220);
    expect(slowed).toBeLessThan(220);
    expect(220 - slowed).toBeGreaterThan(boosted - 220);

    expect(adjustWpmFromNudge(AUTO_SCROLL_WPM_MAX, "faster")).toBe(AUTO_SCROLL_WPM_MAX);
    expect(adjustWpmFromNudge(AUTO_SCROLL_WPM_MIN, "slower")).toBe(AUTO_SCROLL_WPM_MIN);
  });

  it("calculates bounded summary dwell and book page dwell times", () => {
    expect(calculateSummaryDwellSeconds(null, 220)).toBe(5);
    const shortSummary = {
      bullets: ["A lantern flickered in the hall."],
      paragraphs: [],
    };
    const longSummary = {
      bullets: Array.from({ length: 12 }, () =>
        "Twelve words describing an intricate sequence of quiet discoveries across the corridors.",
      ),
      paragraphs: [],
    };

    expect(calculateSummaryDwellSeconds(shortSummary, 220)).toBe(5);
    expect(calculateSummaryDwellSeconds(longSummary, 220)).toBe(25);
    expect(calculateBookPageDwellSeconds(220, 220)).toBeGreaterThan(60);
    expect(calculateBookPageDwellSeconds(10, 220)).toBeGreaterThanOrEqual(5.5);
  });

  it("ramps smoothly on start, decelerates near bottom, and guards idle streaks", () => {
    expect(computeRampMultiplier(0)).toBeCloseTo(0.15, 2);
    expect(computeRampMultiplier(1500)).toBe(1);
    expect(computeEndDecelerationMultiplier(300)).toBe(1);
    expect(computeEndDecelerationMultiplier(50)).toBeLessThan(0.5);
    expect(computeEndDecelerationMultiplier(0)).toBe(0);

    const smoothed = smoothVelocity(40, 80, 0.25);
    expect(smoothed).toBeGreaterThan(40);
    expect(smoothed).toBeLessThan(80);

    expect(shouldPauseForIdle(60_000, 0)).toBe(false);
    expect(shouldPauseForIdle(12 * 60 * 1000, 0)).toBe(true);
    expect(shouldPauseForIdle(5_000, 3)).toBe(true);
  });
});
