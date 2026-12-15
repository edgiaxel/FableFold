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
import { useRouter } from "next/navigation";
import {
  AutoScrollIcon,
  BookOpenIcon,
  BookmarkIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CompassIcon,
  ExpandWidthIcon,
  FocusFrameIcon,
  ListIcon,
  PageIcon,
  SlidersIcon,
  SparklesIcon,
} from "@/components/icons";
import { AtmosphereOverlay } from "@/components/reader/atmosphere-overlay";
import {
  AutoScrollBar,
  type AutoScrollStatus,
} from "@/components/reader/auto-scroll-bar";
import {
  BookPagesViewport,
  type BookPagesHandle,
} from "@/components/reader/book-pages-viewport";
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
import type { ChapterSummary, StoryProgressSummary } from "@/lib/data/stories";
import {
  AUTO_SCROLL_MAX_AUTO_ADVANCE_STREAK,
  AUTO_SCROLL_SESSION_STORAGE_KEY,
  AUTO_SCROLL_UPWARD_GRACE_MS,
  adjustWpmFromNudge,
  calculateBlockDwellSeconds,
  calculateBookPageDwellSeconds,
  calculateSummaryDwellSeconds,
  clampAutoScrollWpm,
  computeEndDecelerationMultiplier,
  computeRampMultiplier,
  shouldPauseForIdle,
  smoothVelocity,
} from "@/lib/reader/auto-scroll";
import {
  estimateReadingMinutes,
  extractBlockExcerpt,
  type ReaderBlock,
} from "@/lib/reader/blocks";
import type { FilteredCompanionData } from "@/lib/reader/companion";
import {
  DEFAULT_ACTIVE_SCENE,
  type ActiveSceneState,
  type SceneEffect,
  type SceneMood,
} from "@/lib/reader/immersive";
import {
  computeBlockOffset,
  computeChapterProgress,
  computeScrollTargetY,
  evaluateProgressUpdate,
  isSavedPositionMeaningfullyAhead,
  shouldFlushProgress,
  type ReadingPosition,
} from "@/lib/reader/position";
import {
  preferencesToCssVars,
  READING_WIDTH_MAP,
  READING_WIDTH_ORDER,
} from "@/lib/reader/preferences";
import { parseChapterSummary } from "@/lib/reader/summary";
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
    summary?: string | null;
  };
  blocks: ReaderBlock[];
  chapters: ChapterSummary[];
  previousChapterNumber: number | null;
  nextChapterNumber: number | null;
  savedProgress: ReadingPosition | null;
  initialStoryProgress: StoryProgressSummary | null;
  initialBookmarks: ChapterBookmarkItem[];
  initialTargetBlock: number | null;
  initialTargetOffset: number;
  companion: FilteredCompanionData | null;
}

function getLocalDateParts(): { activityDate: string; hour: number } {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return {
    activityDate: `${year}-${month}-${day}`,
    hour: now.getHours(),
  };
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
  initialStoryProgress,
  initialBookmarks,
  initialTargetBlock,
  initialTargetOffset,
  companion,
}: ReaderViewProps) {
  const { preferences, updatePreferences } = useReaderPreferences();
  const router = useRouter();

  const contentRef = useRef<HTMLDivElement>(null);
  const summarySectionRef = useRef<HTMLElement | null>(null);
  const bookViewportRef = useRef<BookPagesHandle | null>(null);
  const prefetchedNextHrefRef = useRef<string | null>(null);
  const currentAnchorRef = useRef<ReadingPosition>(
    savedProgress ?? { blockIndex: 0, positionOffset: 0, chapterProgress: 0 },
  );
  const lastSavedRef = useRef<ReadingPosition | null>(savedProgress);
  const storyProgressRef = useRef<StoryProgressSummary | null>(initialStoryProgress);
  const lastSyncCheckAtRef = useRef<number>(0);
  const lastInteractionAtRef = useRef<number>(0);
  const lastTickAtRef = useRef<number>(0);
  const pendingAnalyticsSecondsRef = useRef<number>(0);
  const pendingSessionIncRef = useRef<0 | 1>(0);
  const sessionCountedRef = useRef<boolean>(false);
  const lastSentChapterProgressRef = useRef<number>(0);
  const isProgrammaticScrollRef = useRef(false);
  const debounceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const prevLayoutKeyRef = useRef<string | null>(null);

  const [autoScrollVisible, setAutoScrollVisible] = useState(false);
  const [autoScrollStatus, setAutoScrollStatus] = useState<AutoScrollStatus>("paused_user");
  const [countdownSeconds, setCountdownSeconds] = useState(0);
  const autoScrollVisibleRef = useRef(false);
  const autoScrollStatusRef = useRef<AutoScrollStatus>("paused_user");
  const autoScrollStartAtRef = useRef(0);
  const autoScrollGraceUntilRef = useRef(0);
  const autoScrollLastTickRef = useRef(0);
  const autoScrollCarryRef = useRef(0);
  const autoScrollVelocityRef = useRef(0);
  const autoScrollInteractionAtRef = useRef(0);
  const autoScrollLastNudgeAtRef = useRef(0);
  const consecutiveAutoAdvancesRef = useRef(0);
  const endSequenceTriggeredRef = useRef(false);
  const touchHoldTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const touchHoldActiveRef = useRef(false);
  const touchStartYRef = useRef<number | null>(null);
  const spaceHoldTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const spaceHeldBrakeRef = useRef(false);
  const bookPageElapsedMsRef = useRef(0);
  const wakeLockRef = useRef<{ release: () => Promise<void> } | null>(null);
  const autoAdvanceHandoffTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [storyProgress, setStoryProgress] = useState<StoryProgressSummary | null>(
    initialStoryProgress,
  );
  const [savingOverride, setSavingOverride] = useState(false);
  const [dismissedBannerKey, setDismissedBannerKey] = useState<string | null>(null);
  const [isBehindSavedPosition, setIsBehindSavedPosition] = useState(false);
  const [summaryState, setSummaryState] = useState<{ chapterId: string; open: boolean }>({
    chapterId: chapter.id,
    open: false,
  });
  const summaryOpen = summaryState.chapterId === chapter.id ? summaryState.open : false;
  const toggleSummary = useCallback(() => {
    setSummaryState((prev) => ({
      chapterId: chapter.id,
      open: prev.chapterId === chapter.id ? !prev.open : true,
    }));
  }, [chapter.id]);
  const [activeSheet, setActiveSheet] = useState<
    "chapters" | "settings" | "bookmark" | null
  >(null);
  const [guideOpen, setGuideOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const [distractionFree, setDistractionFree] = useState(false);
  const [activeMood, setActiveMood] = useState<SceneMood>("default");
  const [activeScene, setActiveScene] = useState<ActiveSceneState>(DEFAULT_ACTIVE_SCENE);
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
  const [highlightedBlockIndex, setHighlightedBlockIndex] = useState<number | null>(
    initialTargetBlock !== null && initialTargetBlock >= 0 ? initialTargetBlock : null,
  );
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

  const handleTriggerEffect = useCallback(
    (effect: SceneEffect) => {
      if (effect === "none" || preferences.atmosphereIntensity === "off") {
        return;
      }
      setActiveEffect(effect);
      if (effectTimerRef.current) {
        clearTimeout(effectTimerRef.current);
      }
      effectTimerRef.current = setTimeout(() => {
        setActiveEffect("none");
      }, 760);
    },
    [preferences.atmosphereIntensity],
  );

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
    if (preferences.pageStyle === "book" && bookViewportRef.current) {
      bookViewportRef.current.jumpToBlock(blockIndex, offset);
      return;
    }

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
  }, [blocks.length, preferences.pageStyle]);

  const highlightTemporarily = useCallback((blockIndex: number) => {
    setHighlightedBlockIndex(blockIndex);
    setTimeout(() => {
      setHighlightedBlockIndex((current) => (current === blockIndex ? null : current));
    }, 3500);
  }, []);

  const currentChapterIndex = useMemo(
    () => chapters.findIndex((c) => c.id === chapter.id),
    [chapters, chapter.id],
  );

  const savedChapterIndex = useMemo(() => {
    if (!storyProgress) {
      return -1;
    }
    return chapters.findIndex((c) => c.id === storyProgress.chapterId);
  }, [chapters, storyProgress]);

  const updateAuthoritativeProgress = useCallback(
    (next: StoryProgressSummary | null) => {
      const prev = storyProgressRef.current;
      storyProgressRef.current = next;
      setStoryProgress(next);

      if (next && next.chapterId === chapter.id) {
        const behind = isSavedPositionMeaningfullyAhead(next, currentAnchorRef.current);
        setIsBehindSavedPosition(behind);
        if (
          prev &&
          (prev.chapterId !== next.chapterId || prev.updatedAt !== next.updatedAt) &&
          behind
        ) {
          setDismissedBannerKey(null);
        }
      } else {
        setIsBehindSavedPosition(false);
        if (prev && next && prev.chapterId !== next.chapterId) {
          setDismissedBannerKey(null);
        }
      }
    },
    [chapter.id],
  );

  const persistProgress = useCallback(
    async (
      position: ReadingPosition,
      options?: { skipDedupe?: boolean; force?: boolean },
    ) => {
      const force = options?.force === true;
      const skipDedupe = options?.skipDedupe === true;

      if (!force) {
        const currentSaved = storyProgressRef.current;
        const savedIdx = currentSaved
          ? chapters.findIndex((c) => c.id === currentSaved.chapterId)
          : -1;
        const decision = evaluateProgressUpdate(
          currentSaved && savedIdx >= 0
            ? {
                chapterIndex: savedIdx,
                blockIndex: currentSaved.blockIndex,
                positionOffset: currentSaved.positionOffset,
                chapterProgress: currentSaved.chapterProgress,
              }
            : null,
          {
            chapterIndex: currentChapterIndex >= 0 ? currentChapterIndex : 0,
            blockIndex: position.blockIndex,
            positionOffset: position.positionOffset,
            chapterProgress: position.chapterProgress,
          },
        );

        if (!decision.allowed) {
          return false;
        }
        if (!skipDedupe && !shouldFlushProgress(lastSavedRef.current, position)) {
          return false;
        }
      }

      try {
        const response = await fetch("/api/progress", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          keepalive: true,
          body: JSON.stringify({
            storyId: story.id,
            chapterId: chapter.id,
            blockIndex: position.blockIndex,
            positionOffset: position.positionOffset,
            chapterProgress: position.chapterProgress,
            force,
          }),
        });

        if (!response.ok) {
          return false;
        }

        const body = (await response.json().catch(() => null)) as {
          updated?: boolean;
          progress?: StoryProgressSummary | null;
        } | null;

        if (body?.progress !== undefined) {
          updateAuthoritativeProgress(body.progress);
          if (body.updated && body.progress) {
            lastSavedRef.current = {
              blockIndex: body.progress.blockIndex,
              positionOffset: body.progress.positionOffset,
              chapterProgress: body.progress.chapterProgress,
            };
          }
        }
        return body?.updated === true;
      } catch {
        // Keep reading uninterrupted if a background progress write fails offline.
        return false;
      }
    },
    [story.id, chapter.id, chapters, currentChapterIndex, updateAuthoritativeProgress],
  );

  const syncRemoteProgress = useCallback(async () => {
    const now = Date.now();
    if (now - lastSyncCheckAtRef.current < 5000) {
      return;
    }
    lastSyncCheckAtRef.current = now;

    try {
      const response = await fetch(
        `/api/progress?storyId=${encodeURIComponent(story.id)}`,
        { cache: "no-store" },
      );
      if (!response.ok) {
        return;
      }
      const body = (await response.json().catch(() => null)) as {
        progress?: StoryProgressSummary | null;
      } | null;

      if (!body || body.progress === undefined) {
        return;
      }

      const prev = storyProgressRef.current;
      const next = body.progress;
      const changed =
        prev?.chapterId !== next?.chapterId ||
        prev?.blockIndex !== next?.blockIndex ||
        prev?.positionOffset !== next?.positionOffset ||
        prev?.updatedAt !== next?.updatedAt;

      if (changed) {
        updateAuthoritativeProgress(next);
        if (next && next.chapterId === chapter.id) {
          lastSavedRef.current = {
            blockIndex: next.blockIndex,
            positionOffset: next.positionOffset,
            chapterProgress: next.chapterProgress,
          };
        }
      }
    } catch {
      // Ignore transient network errors when tab regains focus.
    }
  }, [story.id, chapter.id, updateAuthoritativeProgress]);

  async function handleForceSetProgress() {
    if (savingOverride) {
      return;
    }
    setSavingOverride(true);
    const pos =
      preferences.pageStyle === "book" ? currentAnchorRef.current : captureCurrentPosition();
    currentAnchorRef.current = pos;
    const saved = await persistProgress(pos, { skipDedupe: true, force: true });
    setSavingOverride(false);
    if (saved) {
      setDismissedBannerKey(null);
      setIsBehindSavedPosition(false);
      setAnnouncement(`Saved reading progress at Chapter ${chapter.chapter_number}.`);
    }
  }

  const handleJumpToSavedInChapter = useCallback(() => {
    const currentSaved = storyProgressRef.current;
    if (!currentSaved || currentSaved.chapterId !== chapter.id) {
      return;
    }
    const targetPos: ReadingPosition = {
      blockIndex: currentSaved.blockIndex,
      positionOffset: currentSaved.positionOffset,
      chapterProgress: currentSaved.chapterProgress,
    };
    scrollToAnchor(targetPos.blockIndex, targetPos.positionOffset);
    currentAnchorRef.current = targetPos;
    setProgressPct(Math.round(targetPos.chapterProgress * 100));
    setIsBehindSavedPosition(false);
    setDismissedBannerKey(null);
    setAnnouncement(
      `Jumped to saved position at ${Math.round(targetPos.chapterProgress * 100)}%.`,
    );
  }, [chapter.id, scrollToAnchor]);

  const handleNextChapterNavigation = useCallback(() => {
    if (autoScrollVisibleRef.current && autoScrollStatusRef.current === "playing") {
      try {
        sessionStorage.setItem(
          AUTO_SCROLL_SESSION_STORAGE_KEY,
          JSON.stringify({
            storySlug: story.slug,
            streak: consecutiveAutoAdvancesRef.current,
            timestamp: Date.now(),
          }),
        );
      } catch {
        // Ignore session storage restrictions.
      }
    }

    const currentPos = currentAnchorRef.current;
    const hasNoOverflow =
      typeof window !== "undefined" &&
      document.documentElement.scrollHeight <= window.innerHeight + 24;

    if (
      hasNoOverflow &&
      currentPos.blockIndex === 0 &&
      currentPos.positionOffset === 0 &&
      currentPos.chapterProgress === 0
    ) {
      const completedPos: ReadingPosition = {
        blockIndex: Math.max(0, blocks.length - 1),
        positionOffset: 1,
        chapterProgress: 1,
      };
      currentAnchorRef.current = completedPos;
      void persistProgress(completedPos, { skipDedupe: true });
      return;
    }

    void persistProgress(currentPos, { skipDedupe: true });
  }, [blocks.length, persistProgress, story.slug]);

  // Restore saved progress or explicit bookmark jump after fonts and layout settle.
  useEffect(() => {
    let highlightClearTimer: ReturnType<typeof setTimeout> | null = null;
    if (initialTargetBlock !== null && initialTargetBlock >= 0) {
      highlightClearTimer = setTimeout(() => {
        setHighlightedBlockIndex((current) =>
          current === initialTargetBlock ? null : current,
        );
      }, 3500);
    }

    if (preferences.pageStyle === "book") {
      if (initialTargetBlock !== null && initialTargetBlock >= 0) {
        const targetPos: ReadingPosition = {
          blockIndex: initialTargetBlock,
          positionOffset: initialTargetOffset,
          chapterProgress: currentAnchorRef.current.chapterProgress,
        };
        currentAnchorRef.current = targetPos;
        bookViewportRef.current?.jumpToBlock(initialTargetBlock, initialTargetOffset);
      }
      return () => {
        if (highlightClearTimer) {
          clearTimeout(highlightClearTimer);
        }
      };
    }

    let cancelled = false;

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
          const pos = captureCurrentPosition();
          currentAnchorRef.current = pos;
          setProgressPct(Math.round(pos.chapterProgress * 100));
          if (storyProgressRef.current?.chapterId === chapter.id) {
            setIsBehindSavedPosition(
              isSavedPositionMeaningfullyAhead(storyProgressRef.current, pos),
            );
          }
        } else if (
          savedProgress &&
          (savedProgress.blockIndex > 0 || savedProgress.positionOffset > 0)
        ) {
          scrollToAnchor(savedProgress.blockIndex, savedProgress.positionOffset);
          currentAnchorRef.current = savedProgress;
          setProgressPct(Math.round(savedProgress.chapterProgress * 100));
          setIsBehindSavedPosition(false);
        }
      });
    }

    void restorePosition();

    return () => {
      cancelled = true;
      if (highlightClearTimer) {
        clearTimeout(highlightClearTimer);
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

    if (preferences.pageStyle === "scroll" && typeof window !== "undefined" && window.scrollY > 40) {
      scrollToAnchor(
        currentAnchorRef.current.blockIndex,
        currentAnchorRef.current.positionOffset,
      );
    }
  }, [layoutKey, preferences.pageStyle, scrollToAnchor]);

  // Track scroll position with debounced, periodic, visibility, and unmount flushes.
  useEffect(() => {
    lastSyncCheckAtRef.current = Date.now();
    const isBook = preferences.pageStyle === "book";

    function handleScroll() {
      if (isBook || isProgrammaticScrollRef.current) {
        return;
      }
      const nextPos = captureCurrentPosition();
      currentAnchorRef.current = nextPos;
      setProgressPct(Math.round(nextPos.chapterProgress * 100));

      const currentSaved = storyProgressRef.current;
      if (currentSaved && currentSaved.chapterId === chapter.id) {
        setIsBehindSavedPosition(
          isSavedPositionMeaningfullyAhead(currentSaved, nextPos),
        );
      }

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
        void syncRemoteProgress();
        return;
      }
      void persistProgress(currentAnchorRef.current);
    }

    if (!isBook) {
      window.addEventListener("scroll", handleScroll, { passive: true });
    }
    document.addEventListener("visibilitychange", handleVisibilityOrPageHide);
    window.addEventListener("pagehide", handleVisibilityOrPageHide);

    const periodicTimer = setInterval(() => {
      void persistProgress(currentAnchorRef.current);
    }, 15000);

    return () => {
      if (!isBook) {
        window.removeEventListener("scroll", handleScroll);
      }
      document.removeEventListener("visibilitychange", handleVisibilityOrPageHide);
      window.removeEventListener("pagehide", handleVisibilityOrPageHide);
      clearInterval(periodicTimer);
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
      void persistProgress(currentAnchorRef.current);
    };
  }, [chapter.id, preferences.pageStyle, captureCurrentPosition, persistProgress, syncRemoteProgress]);

  // Idle-aware active reading time & completion tracker (off the critical render path).
  useEffect(() => {
    const IDLE_TIMEOUT_MS = 75_000;
    const now = Date.now();
    lastInteractionAtRef.current = now;
    lastTickAtRef.current = now;
    pendingAnalyticsSecondsRef.current = 0;
    pendingSessionIncRef.current = 0;
    sessionCountedRef.current = false;
    lastSentChapterProgressRef.current = 0;

    function markActive() {
      lastInteractionAtRef.current = Date.now();
    }

    function tickActiveTime() {
      const tickNow = Date.now();
      const elapsed = Math.min(
        10,
        Math.max(0, Math.round((tickNow - lastTickAtRef.current) / 1000)),
      );
      lastTickAtRef.current = tickNow;

      if (
        typeof document !== "undefined" &&
        document.visibilityState === "visible" &&
        tickNow - lastInteractionAtRef.current <= IDLE_TIMEOUT_MS
      ) {
        pendingAnalyticsSecondsRef.current += elapsed;
        if (!sessionCountedRef.current && pendingAnalyticsSecondsRef.current >= 10) {
          sessionCountedRef.current = true;
          pendingSessionIncRef.current = 1;
        }
      }
    }

    function flushAnalytics() {
      tickActiveTime();
      const seconds = Math.min(300, Math.floor(pendingAnalyticsSecondsRef.current));
      const sessionInc = pendingSessionIncRef.current;
      const chapterProgress = currentAnchorRef.current.chapterProgress;
      const crossedCompletion =
        chapterProgress >= 0.9 && lastSentChapterProgressRef.current < 0.9;

      if (seconds <= 0 && sessionInc === 0 && !crossedCompletion) {
        return;
      }

      pendingAnalyticsSecondsRef.current = Math.max(
        0,
        pendingAnalyticsSecondsRef.current - seconds,
      );
      pendingSessionIncRef.current = 0;
      lastSentChapterProgressRef.current = Math.max(
        lastSentChapterProgressRef.current,
        chapterProgress,
      );

      const { activityDate, hour } = getLocalDateParts();
      try {
        void fetch("/api/analytics", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          keepalive: true,
          body: JSON.stringify({
            storyId: story.id,
            chapterId: chapter.id,
            activityDate,
            hour,
            seconds,
            sessionInc,
            chapterProgress,
          }),
        });
      } catch {
        // Never interrupt reading if analytics fails offline.
      }
    }

    function handleVisibility() {
      if (document.visibilityState === "visible") {
        const resumeNow = Date.now();
        lastTickAtRef.current = resumeNow;
        lastInteractionAtRef.current = resumeNow;
        return;
      }
      flushAnalytics();
    }

    window.addEventListener("scroll", markActive, { passive: true });
    window.addEventListener("pointerdown", markActive, { passive: true });
    window.addEventListener("keydown", markActive, { passive: true });
    window.addEventListener("touchstart", markActive, { passive: true });
    document.addEventListener("visibilitychange", handleVisibility);
    window.addEventListener("pagehide", flushAnalytics);

    const tickTimer = setInterval(tickActiveTime, 5000);
    const flushTimer = setInterval(flushAnalytics, 30_000);

    return () => {
      window.removeEventListener("scroll", markActive);
      window.removeEventListener("pointerdown", markActive);
      window.removeEventListener("keydown", markActive);
      window.removeEventListener("touchstart", markActive);
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("pagehide", flushAnalytics);
      clearInterval(tickTimer);
      clearInterval(flushTimer);
      flushAnalytics();
    };
  }, [story.id, chapter.id]);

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
    const pos =
      preferences.pageStyle === "book" ? currentAnchorRef.current : captureCurrentPosition();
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

  const parsedSummary = useMemo(
    () => parseChapterSummary(chapter.summary),
    [chapter.summary],
  );

  const readingMinutes = estimateReadingMinutes(chapter.word_count);
  const isImmersive = preferences.readingMode === "immersive";
  const isBookLayout = preferences.pageStyle === "book";
  const columnWidth = READING_WIDTH_MAP[preferences.readingWidth];
  const headerWidthClass =
    preferences.readingWidth === "full"
      ? "max-w-none lg:px-14"
      : preferences.readingWidth === "wide"
        ? "max-w-6xl"
        : "max-w-5xl";

  const handleBookPositionChange = useCallback(
    (pos: ReadingPosition) => {
      currentAnchorRef.current = pos;
      setProgressPct(Math.round(pos.chapterProgress * 100));

      const currentSaved = storyProgressRef.current;
      if (currentSaved && currentSaved.chapterId === chapter.id) {
        setIsBehindSavedPosition(
          isSavedPositionMeaningfullyAhead(currentSaved, pos),
        );
      }

      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
      debounceTimerRef.current = setTimeout(() => {
        void persistProgress(currentAnchorRef.current);
      }, 1200);
    },
    [chapter.id, persistProgress],
  );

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

  function togglePageStyle() {
    const nextStyle = isBookLayout ? "scroll" : "book";
    updatePreferences({ pageStyle: nextStyle });
    setAnnouncement(
      nextStyle === "book" ? "Book pages layout enabled." : "Scroll layout enabled.",
    );
  }

  const prevHref = previousChapterNumber
    ? `/stories/${story.slug}/chapters/${previousChapterNumber}`
    : null;
  const nextHref = nextChapterNumber
    ? `/stories/${story.slug}/chapters/${nextChapterNumber}`
    : null;

  // Prefetch next chapter payload quietly in the background once the reader reaches >= 60%.
  useEffect(() => {
    if (!nextHref || progressPct < 60) {
      return;
    }
    if (prefetchedNextHrefRef.current === nextHref) {
      return;
    }
    prefetchedNextHrefRef.current = nextHref;
    router.prefetch(nextHref, { kind: "full" });
  }, [nextHref, progressPct, router]);

  const setAutoScrollState = useCallback(
    (visible: boolean, status: AutoScrollStatus) => {
      autoScrollVisibleRef.current = visible;
      autoScrollStatusRef.current = status;
      setAutoScrollVisible(visible);
      setAutoScrollStatus(status);
    },
    [],
  );

  const releaseWakeLock = useCallback(() => {
    const lock = wakeLockRef.current;
    wakeLockRef.current = null;
    if (lock) {
      void lock.release().catch(() => {});
    }
  }, []);

  const acquireWakeLock = useCallback(async () => {
    if (typeof navigator === "undefined" || !("wakeLock" in navigator)) {
      return;
    }
    if (wakeLockRef.current || document.visibilityState !== "visible") {
      return;
    }
    try {
      const sentinel = await (
        navigator as Navigator & {
          wakeLock: { request: (type: "screen") => Promise<{ release: () => Promise<void> }> };
        }
      ).wakeLock.request("screen");
      wakeLockRef.current = sentinel;
    } catch {
      // Ignore Wake Lock rejections on unsupported devices or low-power mode.
    }
  }, []);

  const stopAutoScroll = useCallback(
    (clearHandoff = true) => {
      setAutoScrollState(false, "paused_user");
      setCountdownSeconds(0);
      autoScrollVelocityRef.current = 0;
      autoScrollCarryRef.current = 0;
      bookPageElapsedMsRef.current = 0;
      endSequenceTriggeredRef.current = false;
      releaseWakeLock();
      if (clearHandoff) {
        try {
          sessionStorage.removeItem(AUTO_SCROLL_SESSION_STORAGE_KEY);
        } catch {
          // Ignore storage restrictions.
        }
      }
      setAnnouncement("Auto-scroll stopped.");
    },
    [releaseWakeLock, setAutoScrollState],
  );

  const startAutoScroll = useCallback(
    (reason: "manual" | "resume" | "handoff" = "manual") => {
      const now = Date.now();
      autoScrollStartAtRef.current = now;
      autoScrollLastTickRef.current = performance.now();
      autoScrollGraceUntilRef.current = 0;
      autoScrollCarryRef.current = 0;
      bookPageElapsedMsRef.current = 0;
      if (reason !== "handoff") {
        autoScrollInteractionAtRef.current = now;
        consecutiveAutoAdvancesRef.current = 0;
      }
      endSequenceTriggeredRef.current = false;
      setCountdownSeconds(0);
      setAutoScrollState(true, "playing");
      void acquireWakeLock();
      setAnnouncement("Auto-scroll started.");
    },
    [acquireWakeLock, setAutoScrollState],
  );

  const pauseAutoScroll = useCallback(
    (reason: "paused_user" | "paused_hold" | "paused_away" | "paused_idle") => {
      autoScrollVelocityRef.current = 0;
      autoScrollCarryRef.current = 0;
      releaseWakeLock();
      setAutoScrollState(true, reason);
      if (reason === "paused_user") {
        setAnnouncement("Auto-scroll paused.");
      } else if (reason === "paused_idle") {
        setAnnouncement("Auto-scroll paused for a break.");
      }
    },
    [releaseWakeLock, setAutoScrollState],
  );

  const toggleAutoScrollPlayPause = useCallback(() => {
    autoScrollInteractionAtRef.current = Date.now();
    consecutiveAutoAdvancesRef.current = 0;
    if (!autoScrollVisibleRef.current) {
      startAutoScroll("manual");
      return;
    }
    if (autoScrollStatusRef.current === "playing") {
      pauseAutoScroll("paused_user");
    } else {
      startAutoScroll("resume");
    }
  }, [pauseAutoScroll, startAutoScroll]);

  const toggleAutoScrollFeature = useCallback(() => {
    if (!autoScrollVisibleRef.current) {
      startAutoScroll("manual");
    } else if (autoScrollStatusRef.current === "playing") {
      pauseAutoScroll("paused_user");
    } else {
      stopAutoScroll();
    }
  }, [pauseAutoScroll, startAutoScroll, stopAutoScroll]);

  const handleAdjustAutoScrollWpm = useCallback(
    (delta: number) => {
      autoScrollInteractionAtRef.current = Date.now();
      consecutiveAutoAdvancesRef.current = 0;
      const nextWpm = clampAutoScrollWpm(preferences.autoScrollWpm + delta);
      updatePreferences({ autoScrollWpm: nextWpm });
      setAnnouncement(`Auto-scroll speed set to ${nextWpm} words per minute.`);
    },
    [preferences.autoScrollWpm, updatePreferences],
  );

  const executeChapterAdvance = useCallback(
    (isAutoAdvance: boolean) => {
      if (!nextHref) {
        setAutoScrollState(true, "finished");
        releaseWakeLock();
        return;
      }
      if (isAutoAdvance) {
        try {
          sessionStorage.setItem(
            AUTO_SCROLL_SESSION_STORAGE_KEY,
            JSON.stringify({
              storySlug: story.slug,
              streak: consecutiveAutoAdvancesRef.current + 1,
              timestamp: Date.now(),
            }),
          );
        } catch {
          // Ignore storage restrictions.
        }
      }
      handleNextChapterNavigation();
      router.push(nextHref);
    },
    [handleNextChapterNavigation, nextHref, releaseWakeLock, router, setAutoScrollState, story.slug],
  );

  const beginEndOfChapterSequence = useCallback(() => {
    if (endSequenceTriggeredRef.current) {
      return;
    }
    endSequenceTriggeredRef.current = true;
    autoScrollVelocityRef.current = 0;

    const openedSummaryNow =
      preferences.autoOpenSummary && parsedSummary !== null && !summaryOpen;

    if (openedSummaryNow) {
      setSummaryState({ chapterId: chapter.id, open: true });
      if (!isBookLayout) {
        const reduced =
          typeof window !== "undefined" &&
          window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            summarySectionRef.current?.scrollIntoView({
              behavior: reduced ? "auto" : "smooth",
              block: "center",
            });
          });
        });
      }
    }

    if (isBookLayout && openedSummaryNow) {
      // Wait for book layout to re-measure if opening the summary added another page.
      setTimeout(() => {
        const info = bookViewportRef.current?.getScreenInfo();
        if (info && !info.isLastScreen) {
          endSequenceTriggeredRef.current = false;
          bookPageElapsedMsRef.current = 0;
          return;
        }
        if (preferences.autoAdvanceChapter && nextHref) {
          const dwell = calculateSummaryDwellSeconds(parsedSummary, preferences.autoScrollWpm);
          setCountdownSeconds(dwell);
          setAutoScrollState(true, "countdown");
          setAnnouncement(`Opening Chapter ${nextChapterNumber} in ${dwell} seconds.`);
        } else {
          releaseWakeLock();
          setAutoScrollState(true, "finished");
          setAnnouncement("Reached end of chapter.");
        }
      }, 120);
      return;
    }

    if (preferences.autoAdvanceChapter && nextHref) {
      const dwell = calculateSummaryDwellSeconds(
        preferences.autoOpenSummary ? parsedSummary : null,
        preferences.autoScrollWpm,
      );
      setCountdownSeconds(dwell);
      setAutoScrollState(true, "countdown");
      setAnnouncement(`Opening Chapter ${nextChapterNumber} in ${dwell} seconds.`);
    } else {
      releaseWakeLock();
      setAutoScrollState(true, "finished");
      setAnnouncement("Reached end of chapter.");
    }
  }, [
    chapter.id,
    isBookLayout,
    nextChapterNumber,
    nextHref,
    parsedSummary,
    preferences.autoAdvanceChapter,
    preferences.autoOpenSummary,
    preferences.autoScrollWpm,
    releaseWakeLock,
    setAutoScrollState,
    summaryOpen,
  ]);

  // Continue hands-free auto-scroll cleanly after an automatic chapter transition.
  useEffect(() => {
    let raw: string | null = null;
    try {
      raw = sessionStorage.getItem(AUTO_SCROLL_SESSION_STORAGE_KEY);
      if (raw) {
        sessionStorage.removeItem(AUTO_SCROLL_SESSION_STORAGE_KEY);
      }
    } catch {
      raw = null;
    }
    if (!raw) {
      return;
    }
    try {
      const parsed = JSON.parse(raw) as {
        storySlug?: string;
        streak?: number;
        timestamp?: number;
      };
      if (
        parsed.storySlug === story.slug &&
        typeof parsed.timestamp === "number" &&
        Date.now() - parsed.timestamp < 30_000
      ) {
        const streak = typeof parsed.streak === "number" ? parsed.streak : 0;
        consecutiveAutoAdvancesRef.current = streak;
        autoScrollInteractionAtRef.current = Date.now();

        autoAdvanceHandoffTimerRef.current = setTimeout(() => {
          if (streak >= AUTO_SCROLL_MAX_AUTO_ADVANCE_STREAK) {
            setAutoScrollState(true, "paused_idle");
            setAnnouncement("Auto-scroll paused between chapters. Press resume to continue.");
          } else {
            startAutoScroll("handoff");
          }
        }, 900);
      }
    } catch {
      // Ignore malformed sessionStorage payload.
    }

    return () => {
      if (autoAdvanceHandoffTimerRef.current) {
        clearTimeout(autoAdvanceHandoffTimerRef.current);
      }
    };
  }, [chapter.id, setAutoScrollState, startAutoScroll, story.slug]);

  // Countdown tick at the end of a chapter.
  useEffect(() => {
    if (autoScrollStatus !== "countdown") {
      return;
    }
    const delayMs = countdownSeconds <= 0 ? 0 : 1000;
    const timer = setTimeout(() => {
      if (countdownSeconds <= 1) {
        setCountdownSeconds(0);
        executeChapterAdvance(true);
      } else {
        setCountdownSeconds((prev) => Math.max(0, prev - 1));
      }
    }, delayMs);
    return () => clearTimeout(timer);
  }, [autoScrollStatus, countdownSeconds, executeChapterAdvance]);

  // Core adaptive scroll / book-page pacing loop.
  useEffect(() => {
    if (!autoScrollVisible || autoScrollStatus !== "playing") {
      return;
    }

    let rafId = 0;
    autoScrollLastTickRef.current = performance.now();

    const step = (now: number) => {
      if (autoScrollStatusRef.current !== "playing") {
        return;
      }
      const wallNow = Date.now();
      const dtMs = Math.min(80, Math.max(0, now - autoScrollLastTickRef.current));
      autoScrollLastTickRef.current = now;
      const dtSec = dtMs / 1000;

      if (
        shouldPauseForIdle(
          wallNow - autoScrollInteractionAtRef.current,
          consecutiveAutoAdvancesRef.current,
        )
      ) {
        pauseAutoScroll("paused_idle");
        return;
      }

      // Refresh reading analytics heartbeat while reader is actively progressing hands-free.
      lastInteractionAtRef.current = wallNow;

      if (wallNow < autoScrollGraceUntilRef.current) {
        rafId = requestAnimationFrame(step);
        return;
      }

      if (isBookLayout) {
        const info = bookViewportRef.current?.getScreenInfo();
        if (!info) {
          rafId = requestAnimationFrame(step);
          return;
        }
        bookPageElapsedMsRef.current += dtMs;
        const pageDwellMs =
          calculateBookPageDwellSeconds(
            info.estimatedWordsOnScreen,
            preferences.autoScrollWpm,
          ) * 1000;
        if (bookPageElapsedMsRef.current >= pageDwellMs) {
          bookPageElapsedMsRef.current = 0;
          if (info.isLastScreen) {
            beginEndOfChapterSequence();
            return;
          }
          bookViewportRef.current?.nextScreen();
        }
        rafId = requestAnimationFrame(step);
        return;
      }

      const maxScrollY = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      const remainingPx = maxScrollY - window.scrollY;
      if (remainingPx > 140) {
        endSequenceTriggeredRef.current = false;
      }

      if (remainingPx <= 4) {
        beginEndOfChapterSequence();
        return;
      }

      const container = contentRef.current;
      let targetPxPerSec = (preferences.autoScrollWpm / 220) * 58;

      if (container) {
        const anchorY = getReadingAnchorY();
        const blockEls = container.querySelectorAll<HTMLElement>("[data-block-index]");
        let activeEl: HTMLElement | null = null;
        for (const el of blockEls) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= anchorY) {
            activeEl = el;
          }
          if (rect.top <= anchorY && rect.bottom >= anchorY) {
            activeEl = el;
            break;
          }
          if (rect.top > anchorY) {
            break;
          }
        }

        if (activeEl) {
          const idx = Number(activeEl.dataset.blockIndex ?? "0");
          const block = Number.isFinite(idx) ? blocks[idx] : undefined;
          const rect = activeEl.getBoundingClientRect();
          const style = window.getComputedStyle(activeEl);
          const marginBottom = Number.parseFloat(style.marginBottom || "16") || 16;
          const effectiveHeightPx = Math.max(28, rect.height + marginBottom);
          const dwellSeconds = calculateBlockDwellSeconds(
            block,
            preferences.autoScrollWpm,
            preferences.autoScrollAdaptive,
          );
          targetPxPerSec = effectiveHeightPx / Math.max(0.45, dwellSeconds);
        }
      }

      const smoothed = smoothVelocity(autoScrollVelocityRef.current, targetPxPerSec, dtSec);
      autoScrollVelocityRef.current = smoothed;

      const ramp = computeRampMultiplier(wallNow - autoScrollStartAtRef.current);
      const decel = computeEndDecelerationMultiplier(remainingPx);
      const frameDeltaPx = smoothed * ramp * decel * dtSec;

      autoScrollCarryRef.current += frameDeltaPx;
      const wholePx = Math.floor(autoScrollCarryRef.current);
      if (wholePx >= 1) {
        autoScrollCarryRef.current -= wholePx;
        window.scrollBy({ top: wholePx, behavior: "auto" });
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [
    autoScrollStatus,
    autoScrollVisible,
    beginEndOfChapterSequence,
    blocks,
    isBookLayout,
    pauseAutoScroll,
    preferences.autoScrollAdaptive,
    preferences.autoScrollWpm,
  ]);

  // Behavioral adaptation from manual nudges, visibility pause, and Space-bar hold/toggle.
  useEffect(() => {
    if (!autoScrollVisible) {
      return;
    }

    function applyNudge(direction: "faster" | "slower") {
      const now = Date.now();
      autoScrollInteractionAtRef.current = now;
      consecutiveAutoAdvancesRef.current = 0;
      if (autoScrollStatusRef.current !== "playing") {
        return;
      }
      if (direction === "slower") {
        autoScrollGraceUntilRef.current = now + AUTO_SCROLL_UPWARD_GRACE_MS;
      }
      if (now - autoScrollLastNudgeAtRef.current < 900) {
        return;
      }
      autoScrollLastNudgeAtRef.current = now;
      if (!preferences.autoScrollAdaptive) {
        return;
      }
      const nextWpm = adjustWpmFromNudge(preferences.autoScrollWpm, direction);
      if (nextWpm !== preferences.autoScrollWpm) {
        updatePreferences({ autoScrollWpm: nextWpm });
      }
    }

    function onWheel(event: WheelEvent) {
      if (Math.abs(event.deltaY) < 10) {
        return;
      }
      applyNudge(event.deltaY < 0 ? "slower" : "faster");
    }

    function onTouchStart(event: TouchEvent) {
      touchStartYRef.current = event.changedTouches[0]?.clientY ?? null;
    }

    function onTouchMove(event: TouchEvent) {
      const startY = touchStartYRef.current;
      const currentY = event.changedTouches[0]?.clientY;
      if (startY === null || currentY === undefined) {
        return;
      }
      const dy = startY - currentY;
      if (Math.abs(dy) >= 22) {
        touchStartYRef.current = currentY;
        applyNudge(dy < 0 ? "slower" : "faster");
      }
    }

    function onKeyDown(event: KeyboardEvent) {
      if (activeSheet !== null) {
        return;
      }
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }

      if (!isBookLayout) {
        if (event.key === "ArrowUp" || event.key === "PageUp") {
          applyNudge("slower");
          return;
        }
        if (event.key === "ArrowDown" || event.key === "PageDown") {
          applyNudge("faster");
          return;
        }
      }

      if (event.code === "Space") {
        if (target && (target.tagName === "BUTTON" || target.tagName === "A")) {
          return;
        }
        event.preventDefault();
        if (event.repeat) {
          return;
        }
        autoScrollInteractionAtRef.current = Date.now();
        consecutiveAutoAdvancesRef.current = 0;

        if (autoScrollStatusRef.current === "playing") {
          spaceHeldBrakeRef.current = false;
          pauseAutoScroll("paused_hold");
          spaceHoldTimerRef.current = setTimeout(() => {
            spaceHeldBrakeRef.current = true;
          }, 240);
        } else if (
          autoScrollStatusRef.current === "paused_user" ||
          autoScrollStatusRef.current === "paused_away" ||
          autoScrollStatusRef.current === "paused_idle"
        ) {
          startAutoScroll("resume");
        }
      }
    }

    function onKeyUp(event: KeyboardEvent) {
      if (event.code !== "Space") {
        return;
      }
      if (spaceHoldTimerRef.current) {
        clearTimeout(spaceHoldTimerRef.current);
        spaceHoldTimerRef.current = null;
      }
      if (autoScrollStatusRef.current === "paused_hold") {
        if (spaceHeldBrakeRef.current) {
          spaceHeldBrakeRef.current = false;
          startAutoScroll("resume");
        } else {
          setAutoScrollState(true, "paused_user");
          setAnnouncement("Auto-scroll paused.");
        }
      }
    }

    function onVisibilityChange() {
      if (document.visibilityState !== "visible") {
        if (
          autoScrollStatusRef.current === "playing" ||
          autoScrollStatusRef.current === "countdown"
        ) {
          setCountdownSeconds(0);
          pauseAutoScroll("paused_away");
        }
      }
    }

    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      if (spaceHoldTimerRef.current) {
        clearTimeout(spaceHoldTimerRef.current);
        spaceHoldTimerRef.current = null;
      }
    };
  }, [
    activeSheet,
    autoScrollVisible,
    isBookLayout,
    pauseAutoScroll,
    preferences.autoScrollAdaptive,
    preferences.autoScrollWpm,
    setAutoScrollState,
    startAutoScroll,
    updatePreferences,
  ]);

  // Release screen wake lock on unmount.
  useEffect(() => {
    return () => {
      releaseWakeLock();
      if (touchHoldTimerRef.current) {
        clearTimeout(touchHoldTimerRef.current);
      }
    };
  }, [releaseWakeLock]);

  const progressBanner = useMemo(() => {
    if (currentChapterIndex < 0) {
      return null;
    }

    if (!storyProgress) {
      if (currentChapterIndex > 0 && chapters[0]) {
        const key = `unread-jump:${chapter.id}`;
        if (dismissedBannerKey === key) {
          return null;
        }
        return {
          key,
          message: `No saved progress yet. Opening Chapter ${chapter.chapter_number} won't set your place automatically.`,
          jumpHref: `/stories/${story.slug}/chapters/${chapters[0].chapter_number}`,
          jumpLabel: `Go to Ch. ${chapters[0].chapter_number}`,
          overrideLabel: `Start at Ch. ${chapter.chapter_number}`,
        };
      }
      return null;
    }

    if (savedChapterIndex > currentChapterIndex) {
      const savedPct = Math.round(storyProgress.chapterProgress * 100);
      const key = `stale-chapter:${storyProgress.chapterId}:${storyProgress.updatedAt}`;
      if (dismissedBannerKey === key) {
        return null;
      }
      return {
        key,
        message: `You're further ahead: Chapter ${storyProgress.chapterNumber} (${savedPct}%).`,
        jumpHref: `/stories/${story.slug}/chapters/${storyProgress.chapterNumber}`,
        jumpLabel: `Jump to Ch. ${storyProgress.chapterNumber}`,
        overrideLabel: "Set progress here",
      };
    }

    if (savedChapterIndex >= 0 && currentChapterIndex > savedChapterIndex + 1) {
      const savedPct = Math.round(storyProgress.chapterProgress * 100);
      const key = `blocked-jump:${storyProgress.chapterId}:${chapter.id}`;
      if (dismissedBannerKey === key) {
        return null;
      }
      return {
        key,
        message: `Saved progress is Chapter ${storyProgress.chapterNumber} (${savedPct}%). Jumping ahead won't overwrite it.`,
        jumpHref: `/stories/${story.slug}/chapters/${storyProgress.chapterNumber}`,
        jumpLabel: `Back to Ch. ${storyProgress.chapterNumber}`,
        overrideLabel: `Move progress to Ch. ${chapter.chapter_number}`,
      };
    }

    if (storyProgress.chapterId === chapter.id && isBehindSavedPosition) {
      const savedPct = Math.round(storyProgress.chapterProgress * 100);
      const key = `stale-position:${storyProgress.updatedAt}`;
      if (dismissedBannerKey === key) {
        return null;
      }
      return {
        key,
        message: `Newer progress saved in this chapter (${savedPct}%).`,
        jumpHref: null as string | null,
        jumpLabel: `Jump to ${savedPct}%`,
        overrideLabel: "Set progress here",
      };
    }

    return null;
  }, [
    chapter.id,
    chapter.chapter_number,
    chapters,
    currentChapterIndex,
    dismissedBannerKey,
    isBehindSavedPosition,
    savedChapterIndex,
    story.slug,
    storyProgress,
  ]);

  return (
    <div
      data-scene-mood={isImmersive ? activeMood : undefined}
      data-atmosphere-intensity={isImmersive ? preferences.atmosphereIntensity : "off"}
      className={
        isBookLayout
          ? "relative flex h-dvh flex-col overflow-hidden bg-[var(--bg-page)] text-[var(--text-primary)]"
          : "relative min-h-dvh bg-[var(--bg-page)] text-[var(--text-primary)]"
      }
    >
      {isImmersive ? <div className="reader-ambient-wash" aria-hidden="true" /> : null}
      <AtmosphereOverlay
        enabled={isImmersive}
        intensity={preferences.atmosphereIntensity}
        scene={activeScene}
      />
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
        <div className="sticky top-0 z-30">
          <header className="border-b border-[var(--border-subtle)] bg-[var(--bg-page)]/95 backdrop-blur-sm">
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

              <Button
                variant={isBookLayout ? "secondary" : "ghost"}
                size="compact"
                aria-pressed={isBookLayout}
                aria-label={isBookLayout ? "Switch to Scroll layout" : "Switch to Book Pages layout"}
                onClick={togglePageStyle}
              >
                {isBookLayout ? (
                  <BookOpenIcon className="h-4 w-4" />
                ) : (
                  <PageIcon className="h-4 w-4" />
                )}
                <span>{isBookLayout ? "Book" : "Scroll"}</span>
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
                variant={autoScrollVisible ? "secondary" : "ghost"}
                size="compact"
                aria-pressed={autoScrollVisible}
                aria-label={
                  autoScrollVisible ? "Toggle auto-scroll controls" : "Start hands-free auto-scroll"
                }
                onClick={toggleAutoScrollFeature}
              >
                <AutoScrollIcon className="h-4 w-4" />
                <span>{autoScrollStatus === "playing" ? "Scrolling" : "Auto"}</span>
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
                variant={isBookLayout ? "secondary" : "ghost"}
                size="icon"
                aria-pressed={isBookLayout}
                aria-label={isBookLayout ? "Switch to Scroll layout" : "Switch to Book Pages layout"}
                onClick={togglePageStyle}
              >
                {isBookLayout ? (
                  <BookOpenIcon className="h-4 w-4" />
                ) : (
                  <PageIcon className="h-4 w-4" />
                )}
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

          {progressBanner ? (
            <div
              role="status"
              className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 backdrop-blur-sm"
            >
              <div
                className={`mx-auto flex flex-col gap-2 px-3 py-2.5 text-xs sm:flex-row sm:items-center sm:justify-between sm:px-6 ${headerWidthClass}`}
              >
                <p className="font-medium text-[var(--text-primary)]">
                  {progressBanner.message}
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  {progressBanner.jumpHref ? (
                    <Link
                      href={progressBanner.jumpHref}
                      className="inline-flex min-h-[36px] items-center justify-center rounded-md bg-[var(--accent-solid)] px-3 py-1.5 text-xs font-medium text-[var(--accent-on-solid)] hover:bg-[var(--accent-solid-hover)]"
                    >
                      {progressBanner.jumpLabel}
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={handleJumpToSavedInChapter}
                      className="inline-flex min-h-[36px] items-center justify-center rounded-md bg-[var(--accent-solid)] px-3 py-1.5 text-xs font-medium text-[var(--accent-on-solid)] hover:bg-[var(--accent-solid-hover)]"
                    >
                      {progressBanner.jumpLabel}
                    </button>
                  )}
                  <button
                    type="button"
                    disabled={savingOverride}
                    onClick={() => void handleForceSetProgress()}
                    className="inline-flex min-h-[36px] items-center justify-center rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--bg-page)] disabled:opacity-50"
                  >
                    {savingOverride ? "Saving..." : progressBanner.overrideLabel}
                  </button>
                  <button
                    type="button"
                    onClick={() => setDismissedBannerKey(progressBanner.key)}
                    aria-label="Dismiss reading progress notice"
                    className="inline-flex min-h-[36px] items-center justify-center rounded-md px-2.5 py-1.5 text-xs font-medium text-[var(--text-muted)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
                  >
                    Dismiss
                  </button>
                </div>
              </div>
            </div>
          ) : null}
        </div>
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

      <div
        onPointerDown={(event) => {
          if (!autoScrollVisibleRef.current || autoScrollStatusRef.current !== "playing") {
            return;
          }
          const target = event.target as HTMLElement | null;
          if (
            target?.closest(
              "a, button, summary, details, input, textarea, select, [role='button'], nav, aside",
            )
          ) {
            return;
          }
          if (touchHoldTimerRef.current) {
            clearTimeout(touchHoldTimerRef.current);
          }
          touchHoldActiveRef.current = false;
          touchHoldTimerRef.current = setTimeout(() => {
            if (autoScrollStatusRef.current === "playing") {
              touchHoldActiveRef.current = true;
              pauseAutoScroll("paused_hold");
            }
          }, 180);
        }}
        onPointerUp={() => {
          if (touchHoldTimerRef.current) {
            clearTimeout(touchHoldTimerRef.current);
            touchHoldTimerRef.current = null;
          }
          if (touchHoldActiveRef.current) {
            touchHoldActiveRef.current = false;
            if (autoScrollStatusRef.current === "paused_hold") {
              startAutoScroll("resume");
            }
          }
        }}
        onPointerCancel={() => {
          if (touchHoldTimerRef.current) {
            clearTimeout(touchHoldTimerRef.current);
            touchHoldTimerRef.current = null;
          }
          if (touchHoldActiveRef.current) {
            touchHoldActiveRef.current = false;
            if (autoScrollStatusRef.current === "paused_hold") {
              startAutoScroll("resume");
            }
          }
        }}
        className={
          isBookLayout
            ? "relative z-10 flex min-h-0 flex-1 flex-col pb-[53px] md:pb-0 lg:flex-row"
            : "relative z-10 lg:flex lg:items-start"
        }
      >
        {isBookLayout ? (
          <main
            id="main-content"
            tabIndex={-1}
            className="flex min-h-0 min-w-0 flex-1 flex-col outline-none"
          >
            <BookPagesViewport
              viewportHandleRef={bookViewportRef}
              storySlug={story.slug}
              chapter={chapter}
              readingMinutes={readingMinutes}
              blocks={blocks}
              preferences={preferences}
              layoutKey={layoutKey}
              highlightedBlockIndex={highlightedBlockIndex}
              speakerAccentMap={speakerAccentMap}
              parsedSummary={parsedSummary}
              summaryOpen={summaryOpen}
              onToggleSummary={toggleSummary}
              previousChapterNumber={previousChapterNumber}
              nextChapterNumber={nextChapterNumber}
              initialAnchor={
                initialTargetBlock !== null && initialTargetBlock >= 0
                  ? {
                      blockIndex: initialTargetBlock,
                      positionOffset: initialTargetOffset,
                      chapterProgress: 0,
                    }
                  : (savedProgress ?? { blockIndex: 0, positionOffset: 0, chapterProgress: 0 })
              }
              disableKeyboard={activeSheet !== null}
              onPositionChange={handleBookPositionChange}
              onActiveMoodChange={setActiveMood}
              onActiveSceneChange={setActiveScene}
              onTriggerEffect={handleTriggerEffect}
              onPreviousChapterClick={() =>
                void persistProgress(currentAnchorRef.current, { skipDedupe: true })
              }
              onNextChapterClick={handleNextChapterNavigation}
              onManualScreenTurn={(direction) => {
                autoScrollInteractionAtRef.current = Date.now();
                consecutiveAutoAdvancesRef.current = 0;
                bookPageElapsedMsRef.current = 0;
                if (autoScrollVisibleRef.current && preferences.autoScrollAdaptive) {
                  updatePreferences({
                    autoScrollWpm: adjustWpmFromNudge(
                      preferences.autoScrollWpm,
                      direction === "next" ? "faster" : "slower",
                    ),
                  });
                }
              }}
            />
          </main>
        ) : (
          <main
            id="main-content"
            tabIndex={-1}
            className="min-w-0 flex-1 px-5 pb-28 pt-8 outline-none sm:px-8 md:pb-20 md:pt-12 lg:px-10 xl:px-14"
          >
          <article
            className={`mx-auto w-full transition-[max-width] duration-200 ${
              isImmersive && activeEffect !== "none"
                ? `reader-effect-${activeEffect}`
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
                  onActiveSceneChange={setActiveScene}
                  onTriggerEffect={handleTriggerEffect}
                />
              )}
            </div>

            {parsedSummary ? (
              <section
                ref={summarySectionRef}
                aria-labelledby="chapter-summary-toggle"
                className="mt-12 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)]"
              >
                <button
                  id="chapter-summary-toggle"
                  type="button"
                  aria-expanded={summaryOpen}
                  aria-controls="chapter-summary-panel"
                  onClick={toggleSummary}
                  className="flex min-h-[52px] w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors hover:bg-[var(--bg-surface)]/70 sm:px-5"
                >
                  <div>
                    <span className="block text-sm font-semibold text-[var(--text-primary)]">
                      Chapter Summary
                    </span>
                    <span className="block text-xs text-[var(--text-muted)]">
                      {summaryOpen
                        ? "Hide chapter recap"
                        : "Tap to reveal what happened in this chapter"}
                    </span>
                  </div>
                  <ChevronRightIcon
                    className={`h-4 w-4 shrink-0 text-[var(--text-secondary)] transition-transform duration-150 ${
                      summaryOpen ? "rotate-90" : ""
                    }`}
                  />
                </button>

                {summaryOpen ? (
                  <div
                    id="chapter-summary-panel"
                    className="border-t border-[var(--border-subtle)] px-4 py-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:px-5"
                  >
                    {parsedSummary.bullets.length > 0 ? (
                      <ul className="list-disc space-y-2 pl-5">
                        {parsedSummary.bullets.map((item, idx) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ul>
                    ) : null}
                    {parsedSummary.paragraphs.map((para, idx) => (
                      <p key={idx} className={idx > 0 || parsedSummary.bullets.length > 0 ? "mt-2.5" : ""}>
                        {para}
                      </p>
                    ))}
                  </div>
                ) : null}
              </section>
            ) : null}

            <footer
              aria-label="Chapter navigation"
              className="mt-14 border-t border-[var(--border-subtle)] pt-8"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                {prevHref ? (
                  <Link
                    href={prevHref}
                    onClick={() => void persistProgress(currentAnchorRef.current, { skipDedupe: true })}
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
                    onClick={handleNextChapterNavigation}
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
        )}

      {companion ? (
        <CompanionDesktopSidebar
          open={guideOpen}
          onClose={() => setGuideOpen(false)}
          storyTitle={story.title}
          storySlug={story.slug}
          companion={companion}
          activeScene={isImmersive ? activeScene : null}
          distractionFree={distractionFree}
        />
      ) : null}
    </div>

      <AutoScrollBar
        visible={autoScrollVisible}
        status={autoScrollStatus}
        wpm={preferences.autoScrollWpm}
        adaptive={preferences.autoScrollAdaptive}
        countdownSeconds={countdownSeconds}
        nextChapterNumber={nextChapterNumber}
        distractionFree={distractionFree}
        isBookLayout={isBookLayout}
        onTogglePlayPause={toggleAutoScrollPlayPause}
        onAdjustWpm={handleAdjustAutoScrollWpm}
        onCancelCountdown={() => {
          setCountdownSeconds(0);
          pauseAutoScroll("paused_user");
        }}
        onGoNextNow={() => executeChapterAdvance(true)}
        onStop={() => stopAutoScroll()}
      />

      {!distractionFree ? (
        <nav
          aria-label="Reader mobile toolbar"
          className="fixed inset-x-0 bottom-0 z-30 border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)] pb-[env(safe-area-inset-bottom)] md:hidden"
        >
          <div className="mx-auto grid max-w-md grid-cols-6">
            {prevHref ? (
              <Link
                href={prevHref}
                aria-label="Previous chapter"
                onClick={() => void persistProgress(currentAnchorRef.current, { skipDedupe: true })}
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
              aria-pressed={autoScrollVisible}
              aria-label={autoScrollVisible ? "Toggle auto-scroll" : "Start auto-scroll"}
              onClick={toggleAutoScrollFeature}
              className={`flex min-h-[52px] items-center justify-center transition-colors ${
                autoScrollVisible
                  ? "bg-[var(--bg-surface)] text-[var(--accent-text)]"
                  : "text-[var(--text-primary)] hover:bg-[var(--bg-surface)]"
              }`}
            >
              <AutoScrollIcon className="h-5 w-5" />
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
                onClick={() => void persistProgress(currentAnchorRef.current, { skipDedupe: true })}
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
          storySlug={story.slug}
          companion={companion}
          activeScene={isImmersive ? activeScene : null}
        />
      ) : null}

      <ChapterDrawer
        open={activeSheet === "chapters"}
        onClose={() => setActiveSheet(null)}
        storyTitle={story.title}
        storySlug={story.slug}
        chapters={chapters}
        currentChapterNumber={chapter.chapter_number}
        savedChapterNumber={storyProgress?.chapterNumber ?? null}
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
