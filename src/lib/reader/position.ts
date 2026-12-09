export interface ReadingPosition {
  blockIndex: number;
  positionOffset: number;
  chapterProgress: number;
}

export function clamp01(value: number): number {
  if (!Number.isFinite(value)) {
    return 0;
  }
  return Math.min(1, Math.max(0, Math.round(value * 10000) / 10000));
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
