export interface ReadingPosition {
  blockIndex: number;
  positionOffset: number;
  chapterProgress: number;
}

export interface ChapterReadingPosition extends ReadingPosition {
  chapterIndex: number;
}

export type ProgressSaveDecision =
  | {
      allowed: true;
      reason:
        | "forced"
        | "initial_first_chapter"
        | "next_chapter"
        | "same_chapter_forward";
    }
  | {
      allowed: false;
      reason:
        | "ignored_unengaged"
        | "stale_chapter"
        | "stale_position"
        | "blocked_jump";
    };

export function clamp01(value: number): number {
  if (!Number.isFinite(value)) {
    return 0;
  }
  return Math.min(1, Math.max(0, Math.round(value * 10000) / 10000));
}

export function hasReadingEngagement(position: ReadingPosition): boolean {
  const safeBlock = Number.isFinite(position.blockIndex)
    ? Math.max(0, Math.floor(position.blockIndex))
    : 0;
  return (
    safeBlock > 0 ||
    clamp01(position.positionOffset) > 0 ||
    clamp01(position.chapterProgress) > 0
  );
}

export function compareReadingPosition(
  a: ReadingPosition,
  b: ReadingPosition,
): number {
  const aProgress = clamp01(a.chapterProgress);
  const bProgress = clamp01(b.chapterProgress);
  if (aProgress === 1 && bProgress < 1) {
    return 1;
  }
  if (bProgress === 1 && aProgress < 1) {
    return -1;
  }

  const aBlock = Number.isFinite(a.blockIndex) ? Math.max(0, Math.floor(a.blockIndex)) : 0;
  const bBlock = Number.isFinite(b.blockIndex) ? Math.max(0, Math.floor(b.blockIndex)) : 0;
  if (aBlock !== bBlock) {
    return aBlock - bBlock;
  }

  const aOffset = clamp01(a.positionOffset);
  const bOffset = clamp01(b.positionOffset);
  if (aOffset !== bOffset) {
    return aOffset - bOffset;
  }

  return aProgress - bProgress;
}

export function isSavedPositionMeaningfullyAhead(
  saved: ReadingPosition,
  current: ReadingPosition,
): boolean {
  if (compareReadingPosition(saved, current) <= 0) {
    return false;
  }
  const savedBlock = Number.isFinite(saved.blockIndex) ? Math.max(0, Math.floor(saved.blockIndex)) : 0;
  const currentBlock = Number.isFinite(current.blockIndex)
    ? Math.max(0, Math.floor(current.blockIndex))
    : 0;

  return (
    savedBlock - currentBlock >= 3 ||
    clamp01(saved.chapterProgress) - clamp01(current.chapterProgress) >= 0.05
  );
}

export function evaluateProgressUpdate(
  saved: ChapterReadingPosition | null,
  incoming: ChapterReadingPosition,
  options?: { force?: boolean },
): ProgressSaveDecision {
  if (options?.force) {
    return { allowed: true, reason: "forced" };
  }

  if (!saved) {
    if (incoming.chapterIndex === 0) {
      return hasReadingEngagement(incoming)
        ? { allowed: true, reason: "initial_first_chapter" }
        : { allowed: false, reason: "ignored_unengaged" };
    }
    return { allowed: false, reason: "blocked_jump" };
  }

  const chapterDelta = incoming.chapterIndex - saved.chapterIndex;

  if (chapterDelta < 0) {
    return { allowed: false, reason: "stale_chapter" };
  }

  if (chapterDelta === 0) {
    return compareReadingPosition(incoming, saved) > 0
      ? { allowed: true, reason: "same_chapter_forward" }
      : { allowed: false, reason: "stale_position" };
  }

  if (chapterDelta === 1) {
    return hasReadingEngagement(incoming)
      ? { allowed: true, reason: "next_chapter" }
      : { allowed: false, reason: "ignored_unengaged" };
  }

  return { allowed: false, reason: "blocked_jump" };
}

export function computeBlockOffset(anchorY: number, rectTop: number, rectHeight: number): number {
  if (!Number.isFinite(rectHeight) || rectHeight <= 0) {
    return 0;
  }
  return clamp01((anchorY - rectTop) / rectHeight);
}

export function computeScrollTargetY(
  rectTop: number,
  scrollY: number,
  rectHeight: number,
  offset: number,
  anchorY: number,
): number {
  const safeHeight = Number.isFinite(rectHeight) && rectHeight > 0 ? rectHeight : 0;
  const safeOffset = clamp01(offset);
  const absoluteBlockTop = rectTop + scrollY;
  return Math.max(0, Math.round(absoluteBlockTop + safeHeight * safeOffset - anchorY));
}

export function computeChapterProgress(
  blockIndex: number,
  positionOffset: number,
  totalBlocks: number,
  isAtPageBottom = false,
): number {
  if (totalBlocks <= 0) {
    return 0;
  }
  if (isAtPageBottom) {
    return 1;
  }
  const safeIndex = Math.max(0, Math.min(totalBlocks - 1, blockIndex));
  const fractional = (safeIndex + clamp01(positionOffset)) / totalBlocks;
  return clamp01(fractional);
}

export function shouldFlushProgress(
  prev: ReadingPosition | null,
  next: ReadingPosition,
): boolean {
  if (!prev) {
    return true;
  }
  if (prev.blockIndex !== next.blockIndex) {
    return true;
  }
  if (Math.abs(prev.positionOffset - next.positionOffset) >= 0.04) {
    return true;
  }
  if (Math.abs(prev.chapterProgress - next.chapterProgress) >= 0.02) {
    return true;
  }
  return false;
}
