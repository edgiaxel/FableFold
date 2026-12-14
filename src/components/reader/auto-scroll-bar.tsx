"use client";

import {
  CloseIcon,
  PauseIcon,
  PlayIcon,
} from "@/components/icons";
import {
  AUTO_SCROLL_WPM_MAX,
  AUTO_SCROLL_WPM_MIN,
  AUTO_SCROLL_WPM_STEP,
} from "@/lib/reader/auto-scroll";
import { cn } from "@/lib/utils";

export type AutoScrollStatus =
  | "playing"
  | "paused_user"
  | "paused_hold"
  | "paused_away"
  | "paused_idle"
  | "countdown"
  | "finished";

interface AutoScrollBarProps {
  visible: boolean;
  status: AutoScrollStatus;
  wpm: number;
  adaptive: boolean;
  countdownSeconds: number;
  nextChapterNumber: number | null;
  distractionFree: boolean;
  isBookLayout: boolean;
  onTogglePlayPause: () => void;
  onAdjustWpm: (delta: number) => void;
  onCancelCountdown: () => void;
  onGoNextNow: () => void;
  onStop: () => void;
}

export function AutoScrollBar({
  visible,
  status,
  wpm,
  adaptive,
  countdownSeconds,
  nextChapterNumber,
  distractionFree,
  isBookLayout,
  onTogglePlayPause,
  onAdjustWpm,
  onCancelCountdown,
  onGoNextNow,
  onStop,
}: AutoScrollBarProps) {
  if (!visible) {
    return null;
  }

  const isPlaying = status === "playing";
  const isCountdown = status === "countdown";

  let statusLabel = `${wpm} WPM`;
  if (status === "paused_hold") {
    statusLabel = "Hold pause";
  } else if (status === "paused_away") {
    statusLabel = "Paused (away)";
  } else if (status === "paused_idle") {
    statusLabel = "Still reading?";
  } else if (status === "paused_user") {
    statusLabel = `Paused · ${wpm}`;
  } else if (status === "finished") {
    statusLabel = "End of chapter";
  }

  const bottomOffsetClass = isBookLayout
    ? distractionFree
      ? "bottom-16"
      : "bottom-[116px] md:bottom-16"
    : distractionFree
      ? "bottom-4"
      : "bottom-[64px] md:bottom-5";

  return (
    <div
      role="region"
      aria-label="Auto-scroll controls"
      className={cn(
        "fixed left-1/2 z-30 w-max max-w-[calc(100vw-1rem)] -translate-x-1/2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)]/95 px-2 py-1 text-[var(--text-primary)] shadow-md backdrop-blur-sm",
        bottomOffsetClass,
      )}
    >
      {isCountdown && nextChapterNumber !== null ? (
        <div className="flex items-center gap-1.5 px-1">
          <span
            role="status"
            aria-live="polite"
            className="px-2 text-xs font-medium tabular-nums text-[var(--text-primary)] sm:text-sm"
          >
            Next Ch. {nextChapterNumber} in {countdownSeconds}s
          </span>
          <button
            type="button"
            onClick={onGoNextNow}
            className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[var(--accent-solid)] px-3.5 text-xs font-medium text-[var(--accent-on-solid)] transition-colors hover:bg-[var(--accent-solid-hover)]"
          >
            Go now
          </button>
          <button
            type="button"
            onClick={onCancelCountdown}
            className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 text-xs font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-page)]"
          >
            Cancel
          </button>
        </div>
      ) : (
        <div className="flex items-center gap-0.5 sm:gap-1">
          <button
            type="button"
            onClick={onTogglePlayPause}
            aria-label={isPlaying ? "Pause auto-scroll" : "Resume auto-scroll"}
            className={cn(
              "inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full transition-colors",
              isPlaying
                ? "text-[var(--text-primary)] hover:bg-[var(--bg-surface)]"
                : "bg-[var(--accent-solid)] text-[var(--accent-on-solid)] hover:bg-[var(--accent-solid-hover)]",
            )}
          >
            {isPlaying ? (
              <PauseIcon className="h-4 w-4" />
            ) : (
              <PlayIcon className="h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            onClick={() => onAdjustWpm(-AUTO_SCROLL_WPM_STEP)}
            disabled={wpm <= AUTO_SCROLL_WPM_MIN}
            aria-label="Slower auto-scroll speed"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full text-base font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-surface)] disabled:opacity-40"
          >
            -
          </button>

          <span
            aria-live="polite"
            className="min-w-[78px] px-1 text-center text-xs font-medium tabular-nums text-[var(--text-primary)] sm:min-w-[92px] sm:text-sm"
            title={adaptive ? "Adaptive WPM pacing active" : "Steady WPM pacing"}
          >
            {statusLabel}
          </span>

          <button
            type="button"
            onClick={() => onAdjustWpm(AUTO_SCROLL_WPM_STEP)}
            disabled={wpm >= AUTO_SCROLL_WPM_MAX}
            aria-label="Faster auto-scroll speed"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full text-base font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-surface)] disabled:opacity-40"
          >
            +
          </button>

          <button
            type="button"
            onClick={onStop}
            aria-label="Close auto-scroll"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}
