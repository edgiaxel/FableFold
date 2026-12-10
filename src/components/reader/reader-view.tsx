"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import Link from "next/link";
import {
  BookmarkIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CompassIcon,
  ExpandWidthIcon,
  FocusFrameIcon,
  ListIcon,
  SlidersIcon,
  SparklesIcon,
} from "@/components/icons";
import { ChapterContent } from "@/components/reader/chapter-content";
import {
  CompanionDesktopSidebar,
  CompanionMobileSheet,
} from "@/components/reader/companion-drawer";
import {
  BookmarkDialog,
  ChapterDrawer,
  ReaderControlsSheet,
  type ChapterBookmarkItem,
} from "@/components/reader/reader-drawers";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { useReaderPreferences } from "@/hooks/use-reader-preferences";
import type { ChapterSummary } from "@/lib/data/stories";
import {
  estimateReadingMinutes,
  extractBlockExcerpt,
  type ReaderBlock,
} from "@/lib/reader/blocks";
import type { FilteredCompanionData } from "@/lib/reader/companion";
import type { SceneEffect, SceneMood } from "@/lib/reader/immersive";
import {
  computeBlockOffset,
  computeChapterProgress,
  computeScrollTargetY,
  shouldFlushProgress,
  type ReadingPosition,
} from "@/lib/reader/position";
import {
  preferencesToCssVars,
  READING_WIDTH_MAP,
  READING_WIDTH_ORDER,
} from "@/lib/reader/preferences";
import type { ReadingWidthChoice } from "@/lib/types/database";

const WIDTH_LABELS: Record<ReadingWidthChoice, string> = {
  narrow: "Narrow",
  normal: "Normal",
  wide: "Wide",
  full: "Full",
};

interface ReaderViewProps {
  story: {
    id: string;
    title: string;
    slug: string;
  };
  chapter: {
    id: string;
    chapter_number: number;
    title: string;
    word_count: number;
  };
  blocks: ReaderBlock[];
  chapters: ChapterSummary[];
  previousChapterNumber: number | null;
  nextChapterNumber: number | null;
  savedProgress: ReadingPosition | null;
  initialBookmarks: ChapterBookmarkItem[];
  initialTargetBlock: number | null;
  initialTargetOffset: number;
  companion: FilteredCompanionData | null;
}

function getReadingAnchorY(): number {
  if (typeof window === "undefined") {
    return 140;
  }
  return Math.min(180, Math.round(window.innerHeight * 0.25));
}

export function ReaderView({
  story,
  chapter,
  blocks,
  chapters,
  previousChapterNumber,
  nextChapterNumber,
  savedProgress,
  initialBookmarks,
  initialTargetBlock,
  initialTargetOffset,
  companion,
}: ReaderViewProps) {
  const { preferences, updatePreferences } = useReaderPreferences();

  const contentRef = useRef<HTMLDivElement>(null);
  const currentAnchorRef = useRef<ReadingPosition>(
    savedProgress ?? { blockIndex: 0, positionOffset: 0, chapterProgress: 0 },
  );
  const lastSavedRef = useRef<ReadingPosition | null>(savedProgress);
  const isProgrammaticScrollRef = useRef(false);
  const debounceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const prevLayoutKeyRef = useRef<string | null>(null);

  const [activeSheet, setActiveSheet] = useState<
    "chapters" | "settings" | "bookmark" | null
  >(null);
  const [guideOpen, setGuideOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const [distractionFree, setDistractionFree] = useState(false);
  const [activeMood, setActiveMood] = useState<SceneMood>("default");
  const [activeEffect, setActiveEffect] = useState<SceneEffect>("none");
  const effectTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [progressPct, setProgressPct] = useState(() =>
    savedProgress ? Math.round(savedProgress.chapterProgress * 100) : 0,
  );
  const [chapterBookmarks, setChapterBookmarks] =
    useState<ChapterBookmarkItem[]>(initialBookmarks);
  const [bookmarkContext, setBookmarkContext] = useState<{
    blockIndex: number;
    positionOffset: number;
    excerpt: string;
  }>({
    blockIndex: 0,
    positionOffset: 0,
    excerpt: extractBlockExcerpt(blocks[0]),
  });
  const [highlightedBlockIndex, setHighlightedBlockIndex] = useState<number | null>(null);
  const [announcement, setAnnouncement] = useState("");

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px)");
    const syncDesktop = () => setIsDesktop(mediaQuery.matches);
    syncDesktop();
    mediaQuery.addEventListener("change", syncDesktop);
    return () => mediaQuery.removeEventListener("change", syncDesktop);
  }, []);

  const layoutKey = useMemo(
    () =>
      [
        preferences.fontFamily,
        preferences.fontSize,
        preferences.fontWeight,
        preferences.lineHeight,
        preferences.letterSpacing,
        preferences.textAlign,
        preferences.readingWidth,
        preferences.readingMode,
        isDesktop && guideOpen ? "guide-open" : "guide-closed",
      ].join("|"),
    [
      preferences.fontFamily,
      preferences.fontSize,
      preferences.fontWeight,
      preferences.lineHeight,
      preferences.letterSpacing,
      preferences.textAlign,
      preferences.readingWidth,
      preferences.readingMode,
      isDesktop,
      guideOpen,
    ],
  );

  const speakerAccentMap = useMemo(() => {
    const map: Record<string, number> = {};
    for (const ch of companion?.characters ?? []) {
      map[ch.name.trim().toLowerCase()] = ch.accentIndex;
    }
    return map;
  }, [companion]);

  const handleTriggerEffect = useCallback((effect: SceneEffect) => {
    if (effect === "none") {
      return;
    }
    setActiveEffect(effect);
    if (effectTimerRef.current) {
      clearTimeout(effectTimerRef.current);
    }
    effectTimerRef.current = setTimeout(() => {
      setActiveEffect("none");
    }, 520);
  }, []);

  useEffect(() => {
    return () => {
      if (effectTimerRef.current) {
        clearTimeout(effectTimerRef.current);
      }
    };
  }, []);

  const captureCurrentPosition = useCallback((): ReadingPosition => {
    const container = contentRef.current;
    if (!container || blocks.length === 0 || typeof window === "undefined") {
      return { blockIndex: 0, positionOffset: 0, chapterProgress: 0 };
    }

    const scrollY = window.scrollY;
    const isAtPageBottom =
      scrollY > 0 &&
      scrollY + window.innerHeight >= document.documentElement.scrollHeight - 24;

    if (scrollY <= 36 && !isAtPageBottom) {
      return { blockIndex: 0, positionOffset: 0, chapterProgress: 0 };
    }

    const blockEls = container.querySelectorAll<HTMLElement>("[data-block-index]");
    if (blockEls.length === 0) {
      return { blockIndex: 0, positionOffset: 0, chapterProgress: 0 };
    }

    const anchorY = getReadingAnchorY();
    let chosenEl = blockEls[0];

    for (const el of blockEls) {
      const rect = el.getBoundingClientRect();
      if (rect.top <= anchorY) {
        chosenEl = el;
      }
      if (rect.top <= anchorY && rect.bottom >= anchorY) {
        chosenEl = el;
        break;
      }
      if (rect.top > anchorY) {
        break;
      }
    }

    const rawIndex = Number(chosenEl.dataset.blockIndex ?? "0");
    const blockIndex = Number.isFinite(rawIndex) ? Math.max(0, rawIndex) : 0;
    const chosenRect = chosenEl.getBoundingClientRect();
    const positionOffset = computeBlockOffset(anchorY, chosenRect.top, chosenRect.height);
    const chapterProgress = computeChapterProgress(
      blockIndex,
      positionOffset,
      blocks.length,
      isAtPageBottom,
    );

    return { blockIndex, positionOffset, chapterProgress };
  }, [blocks.length]);

  const scrollToAnchor = useCallback((blockIndex: number, offset: number) => {
    const container = contentRef.current;
    if (!container || typeof window === "undefined") {
      return;
    }

    const clampedIdx = Math.max(0, Math.min(blocks.length - 1, blockIndex));
    const targetEl =
      container.querySelector<HTMLElement>(`[data-block-index="${clampedIdx}"]`) ??
      container.querySelector<HTMLElement>("[data-block-index]");

    if (!targetEl) {
      return;
    }

    isProgrammaticScrollRef.current = true;
    const rect = targetEl.getBoundingClientRect();
    const targetY = computeScrollTargetY(
      rect.top,
      window.scrollY,
      rect.height,
      offset,
      getReadingAnchorY(),
    );

    window.scrollTo({ top: targetY, behavior: "auto" });
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        isProgrammaticScrollRef.current = false;
      });
    });
  }, [blocks.length]);

  const highlightTemporarily = useCallback((blockIndex: number) => {
    setHighlightedBlockIndex(blockIndex);
    setTimeout(() => {
      setHighlightedBlockIndex((current) => (current === blockIndex ? null : current));
    }, 3500);
  }, []);

  const persistProgress = useCallback(
    async (position: ReadingPosition, force = false) => {
      if (!force && !shouldFlushProgress(lastSavedRef.current, position)) {
        return;
      }

      lastSavedRef.current = position;
      try {
        await fetch("/api/progress", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          keepalive: true,
          body: JSON.stringify({
            storyId: story.id,
            chapterId: chapter.id,
            blockIndex: position.blockIndex,
            positionOffset: position.positionOffset,
            chapterProgress: position.chapterProgress,
          }),
        });
      } catch {
        // Keep reading uninterrupted if a background progress write fails offline.
      }
    },
    [story.id, chapter.id],
  );

  // Restore saved progress or explicit bookmark jump after fonts and layout settle.
  useEffect(() => {
    let cancelled = false;
    let initialRecordTimer: ReturnType<typeof setTimeout> | null = null;

    async function restorePosition() {
      if (typeof document !== "undefined" && "fonts" in document) {
        try {
          await document.fonts.ready;
        } catch {
          // Proceed immediately if font readiness API rejects.
        }
      }
      if (cancelled) {
        return;
      }

      requestAnimationFrame(() => {
        if (cancelled) {
          return;
        }
        if (initialTargetBlock !== null && initialTargetBlock >= 0) {
          scrollToAnchor(initialTargetBlock, initialTargetOffset);
          highlightTemporarily(initialTargetBlock);
          const pos = captureCurrentPosition();
          currentAnchorRef.current = pos;
          setProgressPct(Math.round(pos.chapterProgress * 100));
        } else if (
          savedProgress &&
          (savedProgress.blockIndex > 0 || savedProgress.positionOffset > 0)
        ) {
          scrollToAnchor(savedProgress.blockIndex, savedProgress.positionOffset);
          currentAnchorRef.current = savedProgress;
          setProgressPct(Math.round(savedProgress.chapterProgress * 100));
        } else if (!savedProgress) {
          // Record opening a new chapter so Continue Reading updates across devices.
          initialRecordTimer = setTimeout(() => {
            void persistProgress(currentAnchorRef.current, true);
          }, 1200);
        }
      });
    }

    void restorePosition();

    return () => {
      cancelled = true;
      if (initialRecordTimer) {
        clearTimeout(initialRecordTimer);
      }
    };
    // Run on chapter mount only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chapter.id]);

  // Preserve reading position across typography or width reflows.
  useLayoutEffect(() => {
    if (prevLayoutKeyRef.current === null) {
      prevLayoutKeyRef.current = layoutKey;
      return;
    }
    if (prevLayoutKeyRef.current === layoutKey) {
      return;
    }
    prevLayoutKeyRef.current = layoutKey;

    if (typeof window !== "undefined" && window.scrollY > 40) {
      scrollToAnchor(
        currentAnchorRef.current.blockIndex,
        currentAnchorRef.current.positionOffset,
      );
    }
  }, [layoutKey, scrollToAnchor]);

  // Track scroll position with debounced, periodic, visibility, and unmount flushes.
  useEffect(() => {
    function handleScroll() {
      if (isProgrammaticScrollRef.current) {
        return;
      }
      const nextPos = captureCurrentPosition();
      currentAnchorRef.current = nextPos;
      setProgressPct(Math.round(nextPos.chapterProgress * 100));

      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
      debounceTimerRef.current = setTimeout(() => {
        void persistProgress(currentAnchorRef.current);
      }, 1800);
    }

    function handleVisibilityOrPageHide() {
      if (
        typeof document !== "undefined" &&
        document.visibilityState === "visible"
      ) {
        return;
      }
      void persistProgress(currentAnchorRef.current);
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    document.addEventListener("visibilitychange", handleVisibilityOrPageHide);
    window.addEventListener("pagehide", handleVisibilityOrPageHide);

    const periodicTimer = setInterval(() => {
      void persistProgress(currentAnchorRef.current);
    }, 15000);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("visibilitychange", handleVisibilityOrPageHide);
      window.removeEventListener("pagehide", handleVisibilityOrPageHide);
      clearInterval(periodicTimer);
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
      void persistProgress(currentAnchorRef.current);
    };
  }, [captureCurrentPosition, persistProgress]);

  // Escape exits the desktop Story Guide sidebar or distraction-free mode.
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape" || activeSheet !== null) {
        return;
      }
      if (isDesktop && guideOpen) {
        setGuideOpen(false);
        setAnnouncement("Story Guide hidden.");
        return;
      }
      if (distractionFree) {
        setDistractionFree(false);
        setAnnouncement("Reader controls shown.");
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [distractionFree, activeSheet, isDesktop, guideOpen]);

  function openBookmarkDialog() {
    const pos = captureCurrentPosition();
    currentAnchorRef.current = pos;
    setBookmarkContext({
      blockIndex: pos.blockIndex,
      positionOffset: pos.positionOffset,
      excerpt: extractBlockExcerpt(blocks[pos.blockIndex]),
    });
    setActiveSheet("bookmark");
  }

  function handleBookmarkSaved(saved: ChapterBookmarkItem) {
    setChapterBookmarks((prev) => [saved, ...prev]);
    setAnnouncement("Bookmark saved.");
  }

  const readingMinutes = estimateReadingMinutes(chapter.word_count);
  const isImmersive = preferences.readingMode === "immersive";
  const columnWidth = READING_WIDTH_MAP[preferences.readingWidth];
  const headerWidthClass =
    preferences.readingWidth === "full"
      ? "max-w-none lg:px-14"
      : preferences.readingWidth === "wide"
        ? "max-w-6xl"
        : "max-w-5xl";

  function cycleReadingWidth() {
    const currentIndex = READING_WIDTH_ORDER.indexOf(preferences.readingWidth);
    const nextWidth =
      READING_WIDTH_ORDER[(currentIndex + 1) % READING_WIDTH_ORDER.length];
    updatePreferences({ readingWidth: nextWidth });
    setAnnouncement(`Reading width set to ${WIDTH_LABELS[nextWidth]}.`);
  }

  function toggleReadingMode() {
    const nextMode = isImmersive ? "classic" : "immersive";
    updatePreferences({ readingMode: nextMode });
    setAnnouncement(
      nextMode === "immersive" ? "Immersive reading mode enabled." : "Classic reading mode enabled.",
    );
  }
  const prevHref = previousChapterNumber
    ? `/stories/${story.slug}/chapters/${previousChapterNumber}`
    : null;
  const nextHref = nextChapterNumber
    ? `/stories/${story.slug}/chapters/${nextChapterNumber}`
    : null;

  return (
    <div
      data-scene-mood={isImmersive ? activeMood : undefined}
      className="relative min-h-dvh bg-[var(--bg-page)] text-[var(--text-primary)]"
    >
      {isImmersive ? <div className="reader-ambient-wash" aria-hidden="true" /> : null}
      <div aria-live="polite" className="sr-only">
        {announcement}
      </div>

      {/* Slim reading progress hairline */}
      <div
        role="progressbar"
        aria-valuenow={progressPct}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Chapter reading progress"
        className="fixed inset-x-0 top-0 z-40 h-0.5 bg-[var(--bg-surface)]"
      >
        <div
          className="h-full bg-[var(--accent-solid)] transition-[width] duration-150"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {!distractionFree ? (
        <header className="sticky top-0 z-30 border-b border-[var(--border-subtle)] bg-[var(--bg-page)]/95 backdrop-blur-sm">
          <div className={`mx-auto flex items-center justify-between gap-2 px-3 py-2 sm:px-6 ${headerWidthClass}`}>
            <Link
              href={`/stories/${story.slug}`}
              className="inline-flex min-h-[44px] min-w-0 items-center gap-1.5 rounded-md px-2 text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]"
            >
              <ChevronLeftIcon className="h-4 w-4 shrink-0" />
              <span className="truncate font-serif text-base text-[var(--text-primary)]">
                {story.title}
              </span>
            </Link>

            <div className="hidden items-center gap-1.5 md:flex">
              <span className="px-2 text-xs font-medium text-[var(--text-muted)]">
                Ch. {chapter.chapter_number} · {progressPct}%
              </span>

              <Button
                variant="ghost"
                size="compact"
                onClick={() => setActiveSheet("chapters")}
              >
                <ListIcon className="h-4 w-4" />
                <span>Chapters</span>
              </Button>

              <Button
                variant="ghost"
                size="compact"
                onClick={openBookmarkDialog}
              >
                <BookmarkIcon
                  className="h-4 w-4"
                  filled={chapterBookmarks.length > 0}
                />
                <span>Bookmark</span>
              </Button>

              <Button
                variant={isImmersive ? "secondary" : "ghost"}
                size="compact"
                aria-pressed={isImmersive}
                aria-label={isImmersive ? "Switch to Classic mode" : "Switch to Immersive mode"}
                onClick={toggleReadingMode}
              >
                <SparklesIcon className="h-4 w-4" />
                <span>{isImmersive ? "Immersive" : "Classic"}</span>
              </Button>

              {companion ? (
                <Button
                  variant={guideOpen ? "secondary" : "ghost"}
                  size="compact"
                  aria-expanded={guideOpen}
                  aria-label={
                    guideOpen
                      ? "Hide spoiler-free Story Guide"
                      : "Open spoiler-free Story Guide"
                  }
                  onClick={() => setGuideOpen((prev) => !prev)}
                >
                  <CompassIcon className="h-4 w-4" />
                  <span>Guide</span>
                  {companion.stats.newCountInChapter > 0 ? (
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[var(--accent-solid)]"
                    />
                  ) : null}
                </Button>
              ) : null}

              <Button
                variant="ghost"
                size="compact"
                className="hidden lg:inline-flex"
                aria-label={`Reading width: ${WIDTH_LABELS[preferences.readingWidth]}. Switch width.`}
                onClick={cycleReadingWidth}
              >
                <ExpandWidthIcon className="h-4 w-4" />
                <span>{WIDTH_LABELS[preferences.readingWidth]}</span>
              </Button>

              <Button
                variant="ghost"
                size="compact"
                onClick={() => setActiveSheet("settings")}
              >
                <SlidersIcon className="h-4 w-4" />
                <span>Display</span>
              </Button>

              <Button
                variant="ghost"
                size="icon"
                aria-label="Enter distraction-free mode"
                onClick={() => {
                  setDistractionFree(true);
                  setAnnouncement("Distraction-free reading mode active.");
                }}
              >
                <FocusFrameIcon className="h-4 w-4" />
              </Button>
            </div>

            <div className="flex items-center gap-1 md:hidden">
              <span className="px-1.5 text-xs font-medium text-[var(--text-muted)]">
                {progressPct}%
              </span>
              {companion ? (
                <Button
                  variant={guideOpen ? "secondary" : "ghost"}
                  size="icon"
                  aria-expanded={guideOpen}
                  aria-label={
                    guideOpen
                      ? "Hide spoiler-free Story Guide"
                      : "Open spoiler-free Story Guide"
                  }
                  onClick={() => setGuideOpen((prev) => !prev)}
                >
                  <CompassIcon className="h-4 w-4" />
                </Button>
              ) : null}
              <Button
                variant={isImmersive ? "secondary" : "ghost"}
                size="icon"
                aria-pressed={isImmersive}
                aria-label={isImmersive ? "Switch to Classic mode" : "Switch to Immersive mode"}
                onClick={toggleReadingMode}
              >
                <SparklesIcon className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Enter distraction-free mode"
                onClick={() => {
                  setDistractionFree(true);
                  setAnnouncement("Distraction-free reading mode active.");
                }}
              >
                <FocusFrameIcon className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </header>
      ) : (
        <button
          type="button"
          onClick={() => {
            setDistractionFree(false);
            setAnnouncement("Reader controls shown.");
          }}
          aria-label="Exit distraction-free mode"
          className={`fixed top-4 z-40 inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 text-xs font-medium text-[var(--text-secondary)] shadow-sm hover:text-[var(--text-primary)] ${
            isDesktop && guideOpen
              ? "right-4 lg:right-[416px] xl:right-[456px]"
              : "right-4"
          }`}
        >
          <FocusFrameIcon className="h-4 w-4" />
          <span>Show controls</span>
        </button>
      )}

      <div className="relative z-10 lg:flex lg:items-start">
        <main
          id="main-content"
          tabIndex={-1}
          className="min-w-0 flex-1 px-5 pb-28 pt-8 outline-none sm:px-8 md:pb-20 md:pt-12 lg:px-10 xl:px-14"
        >
        <article
          className={`mx-auto w-full transition-[max-width] duration-200 ${
            isImmersive && activeEffect === "rumble"
              ? "reader-effect-rumble"
              : isImmersive && activeEffect === "flash"
                ? "reader-effect-flash"
                : ""
          }`}
          style={{ maxWidth: columnWidth }}
        >
          <header className="border-b border-[var(--border-subtle)] pb-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-text)]">
              Chapter {chapter.chapter_number} · {readingMinutes} min read
            </p>
            <h1 className="mt-2 font-serif text-3xl font-semibold leading-tight text-[var(--text-primary)] sm:text-4xl">
              {chapter.title}
            </h1>
          </header>

          <div
            ref={contentRef}
            className="reader-prose mt-8 w-full"
            style={preferencesToCssVars(preferences)}
          >
            {blocks.length === 0 ? (
              <EmptyState
                title="Empty chapter"
                description="This chapter does not contain readable text yet."
                actionLabel="Back to story details"
                actionHref={`/stories/${story.slug}`}
              />
            ) : (
              <ChapterContent
                blocks={blocks}
                highlightedBlockIndex={highlightedBlockIndex}
                readingMode={preferences.readingMode}
                speakerAccentMap={speakerAccentMap}
                onActiveMoodChange={setActiveMood}
                onTriggerEffect={handleTriggerEffect}
              />
            )}
          </div>

          <footer
            aria-label="Chapter navigation"
            className="mt-14 border-t border-[var(--border-subtle)] pt-8"
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              {prevHref ? (
                <Link
                  href={prevHref}
                  onClick={() => void persistProgress(currentAnchorRef.current, true)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]"
                >
                  <ChevronLeftIcon className="h-4 w-4" />
                  <span>Previous Chapter</span>
                </Link>
              ) : (
                <span className="text-xs font-medium text-[var(--text-muted)]">
                  Beginning of story
                </span>
              )}

              <Link
                href={`/stories/${story.slug}`}
                className="inline-flex min-h-[44px] items-center justify-center rounded-md px-4 py-2.5 text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]"
              >
                Story details
              </Link>

              {nextHref ? (
                <Link
                  href={nextHref}
                  onClick={() => void persistProgress(currentAnchorRef.current, true)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[var(--accent-solid)] px-5 py-2.5 text-sm font-medium text-[var(--accent-on-solid)] hover:bg-[var(--accent-solid-hover)]"
                >
                  <span>Next Chapter</span>
                  <ChevronRightIcon className="h-4 w-4" />
                </Link>
              ) : (
                <span className="text-xs font-medium text-[var(--text-muted)]">
                  Latest published chapter
                </span>
              )}
            </div>
          </footer>
        </article>
      </main>

      {companion ? (
        <CompanionDesktopSidebar
          open={guideOpen}
          onClose={() => setGuideOpen(false)}
          storyTitle={story.title}
          companion={companion}
          distractionFree={distractionFree}
        />
      ) : null}
    </div>

      {!distractionFree ? (
        <nav
          aria-label="Reader mobile toolbar"
          className="fixed inset-x-0 bottom-0 z-30 border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)] pb-[env(safe-area-inset-bottom)] md:hidden"
        >
          <div className="mx-auto grid max-w-md grid-cols-5">
            {prevHref ? (
              <Link
                href={prevHref}
                aria-label="Previous chapter"
                className="flex min-h-[52px] items-center justify-center text-[var(--text-primary)] hover:bg-[var(--bg-surface)]"
              >
                <ChevronLeftIcon className="h-5 w-5" />
              </Link>
            ) : (
              <button
                type="button"
                disabled
                aria-label="No previous chapter"
                className="flex min-h-[52px] items-center justify-center text-[var(--text-muted)] opacity-45"
              >
                <ChevronLeftIcon className="h-5 w-5" />
              </button>
            )}

            <button
              type="button"
              aria-label="Open chapter list"
              onClick={() => setActiveSheet("chapters")}
              className="flex min-h-[52px] items-center justify-center text-[var(--text-primary)] hover:bg-[var(--bg-surface)]"
            >
              <ListIcon className="h-5 w-5" />
            </button>

            <button
              type="button"
              aria-label="Bookmark current passage"
              onClick={openBookmarkDialog}
              className="flex min-h-[52px] items-center justify-center text-[var(--text-primary)] hover:bg-[var(--bg-surface)]"
            >
              <BookmarkIcon
                className="h-5 w-5"
                filled={chapterBookmarks.length > 0}
              />
            </button>

            <button
              type="button"
              aria-label="Reading display settings"
              onClick={() => setActiveSheet("settings")}
              className="flex min-h-[52px] items-center justify-center font-serif text-base font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-surface)]"
            >
              Aa
            </button>

            {nextHref ? (
              <Link
                href={nextHref}
                aria-label="Next chapter"
                className="flex min-h-[52px] items-center justify-center text-[var(--accent-text)] hover:bg-[var(--bg-surface)]"
              >
                <ChevronRightIcon className="h-5 w-5" />
              </Link>
            ) : (
              <button
                type="button"
                disabled
                aria-label="No next chapter"
                className="flex min-h-[52px] items-center justify-center text-[var(--text-muted)] opacity-45"
              >
                <ChevronRightIcon className="h-5 w-5" />
              </button>
            )}
          </div>
        </nav>
      ) : null}

      {companion && !isDesktop ? (
        <CompanionMobileSheet
          open={guideOpen}
          onClose={() => setGuideOpen(false)}
          storyTitle={story.title}
          companion={companion}
        />
      ) : null}

      <ChapterDrawer
        open={activeSheet === "chapters"}
        onClose={() => setActiveSheet(null)}
        storyTitle={story.title}
        storySlug={story.slug}
        chapters={chapters}
        currentChapterNumber={chapter.chapter_number}
      />

      <ReaderControlsSheet
        open={activeSheet === "settings"}
        onClose={() => setActiveSheet(null)}
      />

      <BookmarkDialog
        open={activeSheet === "bookmark"}
        onClose={() => setActiveSheet(null)}
        storyId={story.id}
        chapterId={chapter.id}
        chapterNumber={chapter.chapter_number}
        chapterTitle={chapter.title}
        blockIndex={bookmarkContext.blockIndex}
        positionOffset={bookmarkContext.positionOffset}
        excerpt={bookmarkContext.excerpt}
        existingBookmarks={chapterBookmarks}
        onSaved={handleBookmarkSaved}
        onJumpToBlock={(blockIdx, offset) => {
          scrollToAnchor(blockIdx, offset);
          highlightTemporarily(blockIdx);
        }}
      />
    </div>
  );
}
