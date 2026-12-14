import type { InlineNode, ReaderBlock } from "@/lib/reader/blocks";
import type { ParsedChapterSummary } from "@/lib/reader/summary";

export const AUTO_SCROLL_WPM_MIN = 100;
export const AUTO_SCROLL_WPM_MAX = 420;
export const AUTO_SCROLL_WPM_DEFAULT = 220;
export const AUTO_SCROLL_WPM_STEP = 20;

export const AUTO_SCROLL_RAMP_MS = 1500;
export const AUTO_SCROLL_UPWARD_GRACE_MS = 1600;
export const AUTO_SCROLL_IDLE_PAUSE_MS = 12 * 60 * 1000;
export const AUTO_SCROLL_MAX_AUTO_ADVANCE_STREAK = 3;
export const AUTO_SCROLL_SESSION_STORAGE_KEY = "fablefold:autoscroll:continue";

export function clampAutoScrollWpm(value: unknown, fallback = AUTO_SCROLL_WPM_DEFAULT): number {
  const numeric = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(numeric)) {
    return fallback;
  }
  return Math.round(Math.min(AUTO_SCROLL_WPM_MAX, Math.max(AUTO_SCROLL_WPM_MIN, numeric)));
}

export function countWords(text: string | null | undefined): number {
  if (!text) {
    return 0;
  }
  const trimmed = text.trim();
  if (!trimmed) {
    return 0;
  }
  return trimmed.split(/\s+/).length;
}

function inlineNodesToText(nodes: InlineNode[]): string {
  return nodes
    .map((node) => {
      switch (node.type) {
        case "text":
        case "code":
          return node.value;
        case "break":
          return " ";
        case "image":
          return node.alt;
        case "emphasis":
        case "strong":
        case "delete":
        case "link":
          return inlineNodesToText(node.children);
      }
    })
    .join(" ");
}

export function getBlockTextForWordCount(block: ReaderBlock): string {
  switch (block.type) {
    case "heading":
    case "action":
    case "narration":
      return inlineNodesToText(block.children);
    case "dialogue": {
      const spoken = inlineNodesToText(block.children);
      return block.speaker ? `${block.speaker} ${spoken}` : spoken;
    }
    case "blockquote":
      return block.blocks.map(inlineNodesToText).join(" ");
    case "list":
      return block.items.map(inlineNodesToText).join(" ");
    case "code":
      return block.value;
    case "break":
      return "";
    case "scene":
      return block.label ?? "";
    case "document":
      return [block.title, block.subtitle ?? "", block.date ?? "", ...block.lines]
        .filter(Boolean)
        .join(" ");
    case "diagram":
      return [
        block.title,
        block.caption ?? "",
        ...block.nodes.map((n) => `${n.label} ${n.detail ?? ""}`),
        ...block.links.map((l) => l.label ?? ""),
      ]
        .filter(Boolean)
        .join(" ");
  }
}

export function countBlockWords(block: ReaderBlock | undefined): number {
  if (!block) {
    return 0;
  }
  return countWords(getBlockTextForWordCount(block));
}

export function calculateBlockDwellSeconds(
  block: ReaderBlock | undefined,
  wpm: number,
  adaptive: boolean,
): number {
  const safeWpm = clampAutoScrollWpm(wpm);
  if (!block) {
    return 1.0;
  }

  const words = countBlockWords(block);
  const rawSeconds = (words / safeWpm) * 60;

  if (!adaptive) {
    if (block.type === "break") {
      return 0.9;
    }
    return Math.max(0.45, rawSeconds);
  }

  switch (block.type) {
    case "break":
      return 1.35;
    case "heading":
      return Math.max(1.1, rawSeconds + 0.75);
    case "scene":
      return Math.max(1.3, rawSeconds * 1.05 + 0.85);
    case "dialogue":
      return Math.max(0.8, rawSeconds + 0.3);
    case "blockquote":
      return Math.max(0.95, rawSeconds * 1.08 + 0.35);
    case "document":
    case "diagram":
      return Math.max(1.4, rawSeconds * 1.15 + 0.8);
    case "list":
    case "code":
      return Math.max(0.75, rawSeconds * 1.08 + 0.25);
    case "action":
    case "narration":
      return Math.max(0.55, rawSeconds);
  }
}

export function calculateBookPageDwellSeconds(wordsOnScreen: number, wpm: number): number {
  const safeWpm = clampAutoScrollWpm(wpm);
  const safeWords = Math.max(0, wordsOnScreen);
  return Math.max(5.5, Math.min(90, (safeWords / safeWpm) * 60 + 1.2));
}

export function calculateSummaryDwellSeconds(
  summary: ParsedChapterSummary | null,
  wpm: number,
): number {
  if (!summary) {
    return 5;
  }
  const safeWpm = clampAutoScrollWpm(wpm);
  const text = [...summary.bullets, ...summary.paragraphs].join(" ");
  const words = countWords(text);
  const readingSeconds = (words / safeWpm) * 60;
  return Math.ceil(Math.max(5, Math.min(25, readingSeconds + 2)));
}

export function adjustWpmFromNudge(
  currentWpm: number,
  direction: "faster" | "slower",
): number {
  const safeCurrent = clampAutoScrollWpm(currentWpm);
  const delta = direction === "faster" ? 12 : -18;
  return clampAutoScrollWpm(safeCurrent + delta);
}

export function computeRampMultiplier(
  elapsedActiveMs: number,
  rampDurationMs = AUTO_SCROLL_RAMP_MS,
): number {
  if (rampDurationMs <= 0) {
    return 1;
  }
  const t = Math.max(0, Math.min(1, elapsedActiveMs / rampDurationMs));
  const eased = 1 - Math.pow(1 - t, 2);
  return 0.15 + 0.85 * eased;
}

export function computeEndDecelerationMultiplier(remainingScrollPx: number): number {
  if (remainingScrollPx <= 0) {
    return 0;
  }
  if (remainingScrollPx >= 220) {
    return 1;
  }
  const t = remainingScrollPx / 220;
  return 0.28 + 0.72 * t;
}

export function smoothVelocity(
  currentPxPerSec: number,
  targetPxPerSec: number,
  dtSeconds: number,
): number {
  if (currentPxPerSec <= 0) {
    return targetPxPerSec;
  }
  const alpha = 1 - Math.exp(-Math.max(0, dtSeconds) * 4.5);
  return currentPxPerSec + (targetPxPerSec - currentPxPerSec) * alpha;
}

export function shouldPauseForIdle(
  elapsedSinceInteractionMs: number,
  consecutiveAutoAdvances: number,
  maxIdleMs = AUTO_SCROLL_IDLE_PAUSE_MS,
  maxStreak = AUTO_SCROLL_MAX_AUTO_ADVANCE_STREAK,
): boolean {
  return elapsedSinceInteractionMs >= maxIdleMs || consecutiveAutoAdvances >= maxStreak;
}
