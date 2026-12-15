"use client";

import {
  useCallback,
  useEffect,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
  type RefObject,
} from "react";
import Link from "next/link";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/icons";
import { ChapterContent } from "@/components/reader/chapter-content";
import { EmptyState } from "@/components/ui/empty-state";
import type { ReaderBlock } from "@/lib/reader/blocks";
import {
  computeBookChapterProgress,
  computeBookPageLayout,
  computeTotalColumns,
  computeTotalScreens,
  findScreenForColumn,
  type BookPageLayout,
} from "@/lib/reader/book-pagination";
import { countBlockWords } from "@/lib/reader/auto-scroll";
import {
  DEFAULT_ACTIVE_SCENE,
  inferAtmosphereFromMood,
  type ActiveSceneState,
  type SceneEffect,
  type SceneMood,
} from "@/lib/reader/immersive";
import { clamp01, type ReadingPosition } from "@/lib/reader/position";
import { preferencesToCssVars, type ReaderPreferences } from "@/lib/reader/preferences";
import type { ParsedChapterSummary } from "@/lib/reader/summary";

export interface BookScreenInfo {
  currentScreen: number;
  totalScreens: number;
  isLastScreen: boolean;
  estimatedWordsOnScreen: number;
}

export interface BookPagesHandle {
  jumpToBlock: (blockIndex: number, offset: number) => void;
  nextScreen: () => boolean;
  prevScreen: () => boolean;
  getScreenInfo: () => BookScreenInfo;
}

interface BookPagesViewportProps {
  viewportHandleRef: RefObject<BookPagesHandle | null>;
  storySlug: string;
  chapter: {
    id: string;
    chapter_number: number;
    title: string;
  };
  readingMinutes: number;
  blocks: ReaderBlock[];
  preferences: ReaderPreferences;
  layoutKey: string;
  highlightedBlockIndex: number | null;
  speakerAccentMap: Record<string, number>;
  parsedSummary: ParsedChapterSummary | null;
  summaryOpen: boolean;
  onToggleSummary: () => void;
  previousChapterNumber: number | null;
  nextChapterNumber: number | null;
  initialAnchor: ReadingPosition;
  disableKeyboard?: boolean;
  onPositionChange: (pos: ReadingPosition) => void;
  onActiveMoodChange: (mood: SceneMood) => void;
  onActiveSceneChange?: (scene: ActiveSceneState) => void;
  onTriggerEffect: (effect: SceneEffect) => void;
  onPreviousChapterClick: () => void;
  onNextChapterClick: () => void;
  onManualScreenTurn?: (direction: "next" | "prev") => void;
}

export function BookPagesViewport({
  viewportHandleRef,
  storySlug,
  chapter,
  readingMinutes,
  blocks,
  preferences,
  layoutKey,
  highlightedBlockIndex,
  speakerAccentMap,
  parsedSummary,
  summaryOpen,
  onToggleSummary,
  previousChapterNumber,
  nextChapterNumber,
  initialAnchor,
  disableKeyboard = false,
  onPositionChange,
  onActiveMoodChange,
  onActiveSceneChange,
  onTriggerEffect,
  onPreviousChapterClick,
  onNextChapterClick,
  onManualScreenTurn,
}: BookPagesViewportProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const columnsRef = useRef<HTMLDivElement>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const anchorRef = useRef<ReadingPosition>(initialAnchor);

  const [frameSize, setFrameSize] = useState<{ width: number; height: number }>({
    width: 0,
    height: 0,
  });
  const [totalColumns, setTotalColumns] = useState(1);
  const [currentScreen, setCurrentScreen] = useState(0);

  const isWideFrame = frameSize.width >= 720;
  const columnGap = isWideFrame ? 48 : 28;
  const layout: BookPageLayout = computeBookPageLayout(
    frameSize.width || 360,
    isWideFrame,
    columnGap,
  );
  const totalScreens = computeTotalScreens(totalColumns, layout.columnsPerScreen);
  const safeScreen = Math.min(currentScreen, totalScreens - 1);

  const measureAndSyncAnchor = useCallback(
    (anchorToRestore: ReadingPosition | null) => {
      const columnsEl = columnsRef.current;
      if (!columnsEl || frameSize.width <= 0 || frameSize.height <= 0) {
        return;
      }

      const measuredCols = computeTotalColumns(
        columnsEl.scrollWidth,
        layout.pageWidth,
        layout.columnGap,
      );
      const measuredScreens = computeTotalScreens(measuredCols, layout.columnsPerScreen);
      setTotalColumns(measuredCols);

      if (!anchorToRestore) {
        setCurrentScreen((prev) => Math.min(prev, measuredScreens - 1));
        return;
      }

      if (anchorToRestore.blockIndex <= 0 && anchorToRestore.positionOffset <= 0) {
        setCurrentScreen(0);
        return;
      }

      const clampedIdx = Math.max(0, Math.min(blocks.length - 1, anchorToRestore.blockIndex));
      const targetEl =
        columnsEl.querySelector<HTMLElement>(`[data-block-index="${clampedIdx}"]`) ??
        columnsEl.querySelector<HTMLElement>("[data-block-index]");

      if (!targetEl) {
        setCurrentScreen(0);
        return;
      }

      const columnsRect = columnsEl.getBoundingClientRect();
      const rects = targetEl.getClientRects();
      const rect =
        rects.length > 0
          ? rects[
              Math.min(
                rects.length - 1,
                Math.floor(clamp01(anchorToRestore.positionOffset) * rects.length),
              )
            ]
          : targetEl.getBoundingClientRect();

      const relLeft = rect.left - columnsRect.left;
      const colIndex = Math.max(0, Math.floor((relLeft + 8) / layout.columnStride));
      const targetScreen = findScreenForColumn(
        colIndex,
        layout.columnsPerScreen,
        measuredScreens,
      );
      setCurrentScreen(targetScreen);
    },
    [
      blocks.length,
      frameSize.height,
      frameSize.width,
      layout.columnGap,
      layout.columnStride,
      layout.columnsPerScreen,
      layout.pageWidth,
    ],
  );

  // Measure paper frame size with ResizeObserver so desktop/mobile resize works cleanly.
  useEffect(() => {
    const el = frameRef.current;
    if (!el) {
      return;
    }

    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      const width = Math.floor(rect.width);
      const height = Math.floor(rect.height);
      if (width > 0 && height > 0) {
        setFrameSize((prev) =>
          prev.width === width && prev.height === height ? prev : { width, height },
        );
      }
    };

    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Re-measure columns and keep current reading block on screen after font/layout/summary changes.
  useLayoutEffect(() => {
    measureAndSyncAnchor(anchorRef.current);
  }, [measureAndSyncAnchor, layoutKey, summaryOpen, chapter.id]);

  // Capture the visible block and scene mood whenever the current page changes.
  const capturePagePosition = useCallback(
    (screen: number, screensCount: number): ReadingPosition => {
      const columnsEl = columnsRef.current;
      if (!columnsEl || blocks.length === 0) {
        return { blockIndex: 0, positionOffset: 0, chapterProgress: 0 };
      }

      const columnsRect = columnsEl.getBoundingClientRect();
      const visibleStartPx = screen * layout.screenStride - 4;
      const visibleEndPx =
        screen * layout.screenStride + layout.screenStride - layout.columnGap + 4;

      const blockEls = columnsEl.querySelectorAll<HTMLElement>("[data-block-index]");
      let firstVisibleBlock = 0;
      let foundVisible = false;
      let latestScene: ActiveSceneState = DEFAULT_ACTIVE_SCENE;

      for (const el of blockEls) {
        const rect = el.getBoundingClientRect();
        const relLeft = rect.left - columnsRect.left;
        const relRight = rect.right - columnsRect.left;
        const idx = Number(el.dataset.blockIndex ?? "0");
        const mood = el.dataset.sceneMood as SceneMood | undefined;

        if (relLeft <= visibleEndPx && (el.dataset.sceneJson || mood)) {
          if (el.dataset.sceneJson) {
            try {
              latestScene = JSON.parse(el.dataset.sceneJson) as ActiveSceneState;
            } catch {
              if (mood) {
                latestScene = {
                  mood,
                  atmosphere: inferAtmosphereFromMood(mood),
                  tension: 0,
                };
              }
            }
          } else if (mood) {
            latestScene = {
              mood,
              atmosphere: inferAtmosphereFromMood(mood),
              tension: 0,
            };
          }
        }

        if (!foundVisible && relRight >= visibleStartPx && relLeft <= visibleEndPx) {
          firstVisibleBlock = Number.isFinite(idx) ? Math.max(0, idx) : 0;
          foundVisible = true;
        }
      }

      if (preferences.readingMode === "immersive") {
        onActiveMoodChange(latestScene.mood);
        onActiveSceneChange?.(latestScene);
      } else {
        onActiveMoodChange("default");
        onActiveSceneChange?.(DEFAULT_ACTIVE_SCENE);
      }

      const chapterProgress = computeBookChapterProgress(screen, screensCount);
      return {
        blockIndex: screen === 0 ? 0 : firstVisibleBlock,
        positionOffset: 0,
        chapterProgress,
      };
    },
    [
      blocks.length,
      layout.columnGap,
      layout.screenStride,
      onActiveMoodChange,
      onActiveSceneChange,
      preferences.readingMode,
    ],
  );

  const goToScreen = useCallback(
    (nextScreen: number, source: "manual" | "auto" = "manual") => {
      const clamped = Math.max(0, Math.min(totalScreens - 1, nextScreen));
      if (source === "manual" && clamped !== safeScreen) {
        onManualScreenTurn?.(clamped > safeScreen ? "next" : "prev");
      }
      setCurrentScreen(clamped);
      const pos = capturePagePosition(clamped, totalScreens);
      anchorRef.current = pos;
      onPositionChange(pos);
    },
    [capturePagePosition, onManualScreenTurn, onPositionChange, safeScreen, totalScreens],
  );

  const estimateVisibleWords = useCallback((): number => {
    const columnsEl = columnsRef.current;
    if (!columnsEl || blocks.length === 0) {
      return 160;
    }
    const columnsRect = columnsEl.getBoundingClientRect();
    const visibleStartPx = safeScreen * layout.screenStride - 4;
    const visibleEndPx =
      safeScreen * layout.screenStride + layout.screenStride - layout.columnGap + 4;
    const blockEls = columnsEl.querySelectorAll<HTMLElement>("[data-block-index]");
    let words = 0;
    for (const el of blockEls) {
      const rect = el.getBoundingClientRect();
      const relLeft = rect.left - columnsRect.left;
      const relRight = rect.right - columnsRect.left;
      if (relRight >= visibleStartPx && relLeft <= visibleEndPx) {
        const idx = Number(el.dataset.blockIndex ?? "-1");
        if (Number.isFinite(idx) && idx >= 0 && idx < blocks.length) {
          words += countBlockWords(blocks[idx]);
        }
      }
    }
    return words > 0 ? words : Math.max(60, Math.round(blocks.length * 25 / Math.max(1, totalScreens)));
  }, [blocks, layout.columnGap, layout.screenStride, safeScreen, totalScreens]);

  useImperativeHandle(
    viewportHandleRef,
    () => ({
      jumpToBlock(blockIndex: number, offset: number) {
        const target: ReadingPosition = {
          blockIndex,
          positionOffset: offset,
          chapterProgress: anchorRef.current.chapterProgress,
        };
        anchorRef.current = target;
        measureAndSyncAnchor(target);
      },
      nextScreen() {
        if (safeScreen >= totalScreens - 1) {
          return false;
        }
        goToScreen(safeScreen + 1, "auto");
        return true;
      },
      prevScreen() {
        if (safeScreen <= 0) {
          return false;
        }
        goToScreen(safeScreen - 1, "auto");
        return true;
      },
      getScreenInfo() {
        return {
          currentScreen: safeScreen,
          totalScreens,
          isLastScreen: safeScreen >= totalScreens - 1,
          estimatedWordsOnScreen: estimateVisibleWords(),
        };
      },
    }),
    [estimateVisibleWords, goToScreen, measureAndSyncAnchor, safeScreen, totalScreens],
  );

  useEffect(() => {
    if (disableKeyboard) {
      return;
    }
    function handleKeyDown(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (event.key === "ArrowRight" || event.key === "PageDown") {
        event.preventDefault();
        goToScreen(safeScreen + 1);
      } else if (event.key === "ArrowLeft" || event.key === "PageUp") {
        event.preventDefault();
        goToScreen(safeScreen - 1);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [disableKeyboard, goToScreen, safeScreen]);

  const prevHref = previousChapterNumber
    ? `/stories/${storySlug}/chapters/${previousChapterNumber}`
    : null;
  const nextHref = nextChapterNumber
    ? `/stories/${storySlug}/chapters/${nextChapterNumber}`
    : null;

  const firstPageOnScreen = safeScreen * layout.columnsPerScreen + 1;
  const secondPageOnScreen = Math.min(totalColumns, firstPageOnScreen + 1);
  const pageIndicatorLabel =
    layout.columnsPerScreen === 2 && secondPageOnScreen > firstPageOnScreen
      ? `Pages ${firstPageOnScreen}–${secondPageOnScreen} of ${totalColumns}`
      : `Page ${firstPageOnScreen} of ${totalColumns}`;

  const columnsTrackWidth =
    layout.columnsPerScreen === 2
      ? layout.pageWidth * 2 + layout.columnGap
      : layout.pageWidth;

  return (
    <div className="flex min-h-0 flex-1 flex-col px-3 pb-2 pt-3 sm:px-6 sm:pb-4 sm:pt-4">
      <div
        className={`relative mx-auto flex min-h-0 w-full flex-1 flex-col rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] shadow-sm ${
          isWideFrame ? "max-w-5xl" : "max-w-xl"
        }`}
      >
        {/* Subtle center spine divider on desktop two-page spread */}
        {layout.columnsPerScreen === 2 ? (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-4 left-1/2 z-10 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[var(--border-subtle)] to-transparent"
          />
        ) : null}

        <div
          ref={frameRef}
          onTouchStart={(event) => {
            const touch = event.changedTouches[0];
            if (touch) {
              touchStartRef.current = { x: touch.clientX, y: touch.clientY };
            }
          }}
          onTouchEnd={(event) => {
            const start = touchStartRef.current;
            const touch = event.changedTouches[0];
            touchStartRef.current = null;
            if (!start || !touch) {
              return;
            }
            const dx = touch.clientX - start.x;
            const dy = touch.clientY - start.y;
            if (Math.abs(dx) >= 42 && Math.abs(dx) > Math.abs(dy) * 1.25) {
              if (dx < 0) {
                goToScreen(safeScreen + 1);
              } else {
                goToScreen(safeScreen - 1);
              }
            }
          }}
          onClick={(event) => {
            if (typeof window !== "undefined" && window.getSelection()?.toString().trim()) {
              return;
            }
            const target = event.target as HTMLElement | null;
            if (
              target?.closest(
                "a, button, summary, details, input, textarea, [role='button']",
              )
            ) {
              return;
            }
            const rect = frameRef.current?.getBoundingClientRect();
            if (!rect || rect.width <= 0) {
              return;
            }
            const relX = (event.clientX - rect.left) / rect.width;
            if (relX <= 0.22) {
              goToScreen(safeScreen - 1);
            } else if (relX >= 0.78) {
              goToScreen(safeScreen + 1);
            }
          }}
          className="relative m-4 min-h-0 flex-1 overflow-hidden sm:m-7 lg:m-8"
        >
          {frameSize.width > 0 && frameSize.height > 0 ? (
            <div
              ref={columnsRef}
              className="reader-prose reader-book-columns transition-transform duration-200 ease-out"
              style={{
                height: `${frameSize.height}px`,
                width: `${columnsTrackWidth}px`,
                columnWidth: `${layout.pageWidth}px`,
                columnGap: `${layout.columnGap}px`,
                transform: `translate3d(-${safeScreen * layout.screenStride}px, 0, 0)`,
                ...preferencesToCssVars(preferences),
              }}
            >
              <header className="mb-5 border-b border-[var(--border-subtle)] pb-4">
                <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-text)]">
                  Chapter {chapter.chapter_number} · {readingMinutes} min read
                </p>
                <h1 className="mt-1.5 font-serif text-2xl font-semibold leading-tight text-[var(--text-primary)] sm:text-3xl">
                  {chapter.title}
                </h1>
              </header>

              {blocks.length === 0 ? (
                <EmptyState
                  title="Empty chapter"
                  description="This chapter does not contain readable text yet."
                  actionLabel="Back to story details"
                  actionHref={`/stories/${storySlug}`}
                />
              ) : (
                <ChapterContent
                  blocks={blocks}
                  highlightedBlockIndex={highlightedBlockIndex}
                  readingMode={preferences.readingMode}
                  speakerAccentMap={speakerAccentMap}
                  disableScrollReveal
                  onActiveMoodChange={onActiveMoodChange}
                  onActiveSceneChange={onActiveSceneChange}
                  onTriggerEffect={onTriggerEffect}
                />
              )}

              <div className="reader-book-endcard mt-6 space-y-4 border-t border-[var(--border-subtle)] pt-5">
                {parsedSummary ? (
                  <section
                    aria-labelledby="book-chapter-summary-toggle"
                    className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)]/70"
                  >
                    <button
                      id="book-chapter-summary-toggle"
                      type="button"
                      aria-expanded={summaryOpen}
                      aria-controls="book-chapter-summary-panel"
                      onClick={onToggleSummary}
                      className="flex min-h-[44px] w-full items-center justify-between gap-2 px-3.5 py-2.5 text-left"
                    >
                      <span className="text-sm font-semibold text-[var(--text-primary)]">
                        Chapter Summary
                      </span>
                      <ChevronRightIcon
                        className={`h-4 w-4 shrink-0 text-[var(--text-secondary)] transition-transform duration-150 ${
                          summaryOpen ? "rotate-90" : ""
                        }`}
                      />
                    </button>
                    {summaryOpen ? (
                      <div
                        id="book-chapter-summary-panel"
                        className="max-h-56 overflow-y-auto border-t border-[var(--border-subtle)] px-3.5 py-3 text-xs leading-relaxed text-[var(--text-secondary)]"
                      >
                        {parsedSummary.bullets.length > 0 ? (
                          <ul className="list-disc space-y-1.5 pl-4">
                            {parsedSummary.bullets.map((item, idx) => (
                              <li key={idx}>{item}</li>
                            ))}
                          </ul>
                        ) : null}
                        {parsedSummary.paragraphs.map((para, idx) => (
                          <p key={idx} className={idx > 0 ? "mt-2" : ""}>
                            {para}
                          </p>
                        ))}
                      </div>
                    ) : null}
                  </section>
                ) : null}

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
                  {prevHref ? (
                    <Link
                      href={prevHref}
                      onClick={onPreviousChapterClick}
                      className="inline-flex min-h-[40px] items-center gap-1 rounded-md border border-[var(--border-strong)] bg-[var(--bg-page)] px-3 py-1.5 font-medium text-[var(--text-primary)] hover:bg-[var(--bg-surface)]"
                    >
                      <ChevronLeftIcon className="h-3.5 w-3.5" />
                      <span>Prev Chapter</span>
                    </Link>
                  ) : (
                    <span className="text-[var(--text-muted)]">Start of story</span>
                  )}

                  <Link
                    href={`/stories/${storySlug}`}
                    className="inline-flex min-h-[40px] items-center px-2 font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  >
                    Story details
                  </Link>

                  {nextHref ? (
                    <Link
                      href={nextHref}
                      onClick={onNextChapterClick}
                      className="inline-flex min-h-[40px] items-center gap-1 rounded-md bg-[var(--accent-solid)] px-3.5 py-1.5 font-medium text-[var(--accent-on-solid)] hover:bg-[var(--accent-solid-hover)]"
                    >
                      <span>Next Chapter</span>
                      <ChevronRightIcon className="h-3.5 w-3.5" />
                    </Link>
                  ) : (
                    <span className="text-[var(--text-muted)]">End of published chapters</span>
                  )}
                </div>
              </div>
            </div>
          ) : null}
        </div>

        {/* Book page navigation bar */}
        <div className="flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] px-3 py-2 sm:px-5">
          <button
            type="button"
            disabled={safeScreen === 0}
            onClick={() => goToScreen(safeScreen - 1)}
            aria-label="Previous page"
            className="inline-flex min-h-[40px] items-center gap-1 rounded-md px-2.5 text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--bg-surface)] disabled:opacity-35"
          >
            <ChevronLeftIcon className="h-4 w-4" />
            <span>Prev</span>
          </button>

          <span className="text-xs font-medium text-[var(--text-secondary)]">
            {pageIndicatorLabel}
          </span>

          {safeScreen < totalScreens - 1 ? (
            <button
              type="button"
              onClick={() => goToScreen(safeScreen + 1)}
              aria-label="Next page"
              className="inline-flex min-h-[40px] items-center gap-1 rounded-md px-2.5 text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--bg-surface)]"
            >
              <span>Next</span>
              <ChevronRightIcon className="h-4 w-4" />
            </button>
          ) : nextHref ? (
            <Link
              href={nextHref}
              onClick={onNextChapterClick}
              className="inline-flex min-h-[40px] items-center gap-1 rounded-md bg-[var(--accent-solid)] px-3 text-xs font-medium text-[var(--accent-on-solid)] hover:bg-[var(--accent-solid-hover)]"
            >
              <span>Next Ch.</span>
              <ChevronRightIcon className="h-4 w-4" />
            </Link>
          ) : (
            <button
              type="button"
              disabled
              aria-label="Last page"
              className="inline-flex min-h-[40px] items-center gap-1 rounded-md px-2.5 text-xs font-medium text-[var(--text-muted)] opacity-35"
            >
              <span>Next</span>
              <ChevronRightIcon className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
