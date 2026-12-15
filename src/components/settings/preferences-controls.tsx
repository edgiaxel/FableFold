"use client";

import { useId } from "react";
import { BookOpenIcon, MoonIcon, PageIcon, SparklesIcon, SunIcon } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { useReaderPreferences } from "@/hooks/use-reader-preferences";
import {
  AUTO_SCROLL_WPM_MAX,
  AUTO_SCROLL_WPM_MIN,
  AUTO_SCROLL_WPM_STEP,
} from "@/lib/reader/auto-scroll";
import {
  FONT_SIZE_MAX,
  FONT_SIZE_MIN,
  LETTER_SPACING_MAX,
  LETTER_SPACING_MIN,
} from "@/lib/reader/preferences";
import type {
  AtmosphereIntensityChoice,
  FontFamilyChoice,
  FontWeightChoice,
  LineHeightChoice,
  PageStyleChoice,
  ReadingModeChoice,
  ReadingWidthChoice,
  TextAlignChoice,
  ThemeMode,
} from "@/lib/types/database";
import { cn } from "@/lib/utils";

const THEME_OPTIONS: { value: ThemeMode; label: string; icon: React.ReactNode }[] = [
  { value: "light", label: "Light", icon: <SunIcon className="h-4 w-4" /> },
  { value: "sepia", label: "Sepia", icon: <PageIcon className="h-4 w-4" /> },
  { value: "dark", label: "Dark", icon: <MoonIcon className="h-4 w-4" /> },
];

const FONT_OPTIONS: { value: FontFamilyChoice; label: string; sampleClass: string }[] = [
  { value: "serif", label: "Serif", sampleClass: "font-serif" },
  { value: "sans", label: "Sans-serif", sampleClass: "font-sans" },
  { value: "dyslexic", label: "Dyslexia-friendly", sampleClass: "font-dyslexic" },
];

const WEIGHT_OPTIONS: { value: FontWeightChoice; label: string }[] = [
  { value: "regular", label: "Regular" },
  { value: "medium", label: "Medium" },
];

const LINE_HEIGHT_OPTIONS: { value: LineHeightChoice; label: string }[] = [
  { value: "compact", label: "Compact" },
  { value: "comfortable", label: "Comfortable" },
  { value: "relaxed", label: "Relaxed" },
];

const ALIGN_OPTIONS: { value: TextAlignChoice; label: string }[] = [
  { value: "left", label: "Left" },
  { value: "justify", label: "Justified" },
];

const WIDTH_OPTIONS: { value: ReadingWidthChoice; label: string }[] = [
  { value: "narrow", label: "Narrow" },
  { value: "normal", label: "Normal" },
  { value: "wide", label: "Wide" },
  { value: "full", label: "Full" },
];

const MODE_OPTIONS: { value: ReadingModeChoice; label: string; icon: React.ReactNode }[] = [
  { value: "classic", label: "Classic", icon: <PageIcon className="h-4 w-4" /> },
  { value: "immersive", label: "Immersive", icon: <SparklesIcon className="h-4 w-4" /> },
];

const PAGE_STYLE_OPTIONS: { value: PageStyleChoice; label: string; icon: React.ReactNode }[] = [
  { value: "scroll", label: "Scroll", icon: <PageIcon className="h-4 w-4" /> },
  { value: "book", label: "Book Pages", icon: <BookOpenIcon className="h-4 w-4" /> },
];

const ATMOSPHERE_OPTIONS: { value: AtmosphereIntensityChoice; label: string }[] = [
  { value: "off", label: "Off" },
  { value: "subtle", label: "Subtle" },
  { value: "full", label: "Full" },
];

export function PreferencesControls() {
  const { preferences, saveState, saveError, updatePreferences, resetPreferences } =
    useReaderPreferences();

  const fontSizeId = useId();
  const letterSpacingId = useId();
  const autoScrollWpmId = useId();

  return (
    <div className="space-y-6">
      <section aria-label="Appearance theme">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
          Theme
        </h3>
        <div className="mt-2.5 grid grid-cols-3 gap-2">
          {THEME_OPTIONS.map((option) => {
            const active = preferences.theme === option.value;
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={active}
                onClick={() => updatePreferences({ theme: option.value })}
                className={cn(
                  "flex min-h-[44px] items-center justify-center gap-2 rounded-md border px-3 py-2 text-sm font-medium transition-colors",
                  active
                    ? "border-[var(--accent-solid)] bg-[var(--accent-solid)] text-[var(--accent-on-solid)]"
                    : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-page)]",
                )}
              >
                {option.icon}
                <span>{option.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      <section aria-label="Font family">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
          Font family
        </h3>
        <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
          {FONT_OPTIONS.map((option) => {
            const active = preferences.fontFamily === option.value;
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={active}
                onClick={() => updatePreferences({ fontFamily: option.value })}
                className={cn(
                  "flex min-h-[44px] items-center justify-center rounded-md border px-3 py-2 text-sm transition-colors",
                  option.sampleClass,
                  active
                    ? "border-[var(--accent-solid)] bg-[var(--accent-solid)] font-medium text-[var(--accent-on-solid)]"
                    : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-page)]",
                )}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </section>

      <section aria-label="Font size">
        <div className="flex items-center justify-between gap-2">
          <label
            htmlFor={fontSizeId}
            className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
          >
            Font size
          </label>
          <span className="text-sm font-medium text-[var(--text-primary)]">
            {preferences.fontSize}px
          </span>
        </div>
        <div className="mt-2.5 flex items-center gap-3">
          <Button
            variant="secondary"
            size="icon"
            aria-label="Decrease font size"
            disabled={preferences.fontSize <= FONT_SIZE_MIN}
            onClick={() =>
              updatePreferences({
                fontSize: Math.max(FONT_SIZE_MIN, preferences.fontSize - 1),
              })
            }
          >
            <span aria-hidden="true">A-</span>
          </Button>
          <input
            id={fontSizeId}
            type="range"
            min={FONT_SIZE_MIN}
            max={FONT_SIZE_MAX}
            step={1}
            value={preferences.fontSize}
            onChange={(event) =>
              updatePreferences({ fontSize: Number(event.target.value) })
            }
            className="h-2 w-full accent-[var(--accent-solid)]"
          />
          <Button
            variant="secondary"
            size="icon"
            aria-label="Increase font size"
            disabled={preferences.fontSize >= FONT_SIZE_MAX}
            onClick={() =>
              updatePreferences({
                fontSize: Math.min(FONT_SIZE_MAX, preferences.fontSize + 1),
              })
            }
          >
            <span aria-hidden="true">A+</span>
          </Button>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <section aria-label="Font weight">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
            Font weight
          </h3>
          <div className="mt-2.5 grid grid-cols-2 gap-2">
            {WEIGHT_OPTIONS.map((option) => {
              const active = preferences.fontWeight === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => updatePreferences({ fontWeight: option.value })}
                  className={cn(
                    "flex min-h-[44px] items-center justify-center rounded-md border px-3 py-2 text-sm font-medium transition-colors",
                    active
                      ? "border-[var(--accent-solid)] bg-[var(--accent-solid)] text-[var(--accent-on-solid)]"
                      : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-page)]",
                  )}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </section>

        <section aria-label="Text alignment">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
            Text alignment
          </h3>
          <div className="mt-2.5 grid grid-cols-2 gap-2">
            {ALIGN_OPTIONS.map((option) => {
              const active = preferences.textAlign === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => updatePreferences({ textAlign: option.value })}
                  className={cn(
                    "flex min-h-[44px] items-center justify-center rounded-md border px-3 py-2 text-sm font-medium transition-colors",
                    active
                      ? "border-[var(--accent-solid)] bg-[var(--accent-solid)] text-[var(--accent-on-solid)]"
                      : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-page)]",
                  )}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </section>
      </div>

      <section aria-label="Line height">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
          Line height
        </h3>
        <div className="mt-2.5 grid grid-cols-3 gap-2">
          {LINE_HEIGHT_OPTIONS.map((option) => {
            const active = preferences.lineHeight === option.value;
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={active}
                onClick={() => updatePreferences({ lineHeight: option.value })}
                className={cn(
                  "flex min-h-[44px] items-center justify-center rounded-md border px-2 py-2 text-sm font-medium transition-colors",
                  active
                    ? "border-[var(--accent-solid)] bg-[var(--accent-solid)] text-[var(--accent-on-solid)]"
                    : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-page)]",
                )}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </section>

      <section aria-label="Letter spacing">
        <div className="flex items-center justify-between gap-2">
          <label
            htmlFor={letterSpacingId}
            className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
          >
            Letter spacing
          </label>
          <span className="text-sm font-medium text-[var(--text-primary)]">
            {preferences.letterSpacing.toFixed(2)}em
          </span>
        </div>
        <div className="mt-2.5 flex items-center gap-3">
          <Button
            variant="secondary"
            size="icon"
            aria-label="Decrease letter spacing"
            disabled={preferences.letterSpacing <= LETTER_SPACING_MIN}
            onClick={() =>
              updatePreferences({
                letterSpacing: Math.max(
                  LETTER_SPACING_MIN,
                  Math.round((preferences.letterSpacing - 0.01) * 100) / 100,
                ),
              })
            }
          >
            <span aria-hidden="true">-</span>
          </Button>
          <input
            id={letterSpacingId}
            type="range"
            min={LETTER_SPACING_MIN}
            max={LETTER_SPACING_MAX}
            step={0.01}
            value={preferences.letterSpacing}
            onChange={(event) =>
              updatePreferences({ letterSpacing: Number(event.target.value) })
            }
            className="h-2 w-full accent-[var(--accent-solid)]"
          />
          <Button
            variant="secondary"
            size="icon"
            aria-label="Increase letter spacing"
            disabled={preferences.letterSpacing >= LETTER_SPACING_MAX}
            onClick={() =>
              updatePreferences({
                letterSpacing: Math.min(
                  LETTER_SPACING_MAX,
                  Math.round((preferences.letterSpacing + 0.01) * 100) / 100,
                ),
              })
            }
          >
            <span aria-hidden="true">+</span>
          </Button>
        </div>
      </section>

      <section aria-label="Reading width">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
            Reading width
          </h3>
          <span className="text-xs text-[var(--text-muted)]">Desktop layout</span>
        </div>
        <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {WIDTH_OPTIONS.map((option) => {
            const active = preferences.readingWidth === option.value;
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={active}
                onClick={() => updatePreferences({ readingWidth: option.value })}
                className={cn(
                  "flex min-h-[44px] items-center justify-center rounded-md border px-3 py-2 text-sm font-medium transition-colors",
                  active
                    ? "border-[var(--accent-solid)] bg-[var(--accent-solid)] text-[var(--accent-on-solid)]"
                    : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-page)]",
                )}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </section>

      <section aria-label="Reading mode">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
          Reading mode
        </h3>
        <div className="mt-2.5 grid grid-cols-2 gap-2">
          {MODE_OPTIONS.map((option) => {
            const active = preferences.readingMode === option.value;
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={active}
                onClick={() => updatePreferences({ readingMode: option.value })}
                className={cn(
                  "flex min-h-[44px] items-center justify-center gap-2 rounded-md border px-3 py-2 text-sm font-medium transition-colors",
                  active
                    ? "border-[var(--accent-solid)] bg-[var(--accent-solid)] text-[var(--accent-on-solid)]"
                    : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-page)]",
                )}
              >
                {option.icon}
                <span>{option.label}</span>
              </button>
            );
          })}
        </div>
        <p className="mt-2 text-xs text-[var(--text-muted)]">
          Classic keeps a plain book page. Immersive adds scroll reveals, subtle scene moods, interactive diagrams, and a spoiler-safe Story Guide.
        </p>
      </section>

      <section aria-label="Atmosphere intensity">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
            Atmosphere &amp; effects
          </h3>
          <span className="text-xs text-[var(--text-muted)]">Immersive mode</span>
        </div>
        <div className="mt-2.5 grid grid-cols-3 gap-2">
          {ATMOSPHERE_OPTIONS.map((option) => {
            const active = preferences.atmosphereIntensity === option.value;
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={active}
                onClick={() => updatePreferences({ atmosphereIntensity: option.value })}
                className={cn(
                  "flex min-h-[44px] items-center justify-center rounded-md border px-3 py-2 text-sm font-medium transition-colors",
                  active
                    ? "border-[var(--accent-solid)] bg-[var(--accent-solid)] text-[var(--accent-on-solid)]"
                    : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-page)]",
                )}
              >
                {option.label}
              </button>
            );
          })}
        </div>
        <p className="mt-2 text-xs text-[var(--text-muted)]">
          Controls weather overlays, lighting vignettes, and one-shot scene cues while keeping reading text crisp.
        </p>
      </section>

      <section aria-label="Page style">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
          Page layout
        </h3>
        <div className="mt-2.5 grid grid-cols-2 gap-2">
          {PAGE_STYLE_OPTIONS.map((option) => {
            const active = preferences.pageStyle === option.value;
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={active}
                onClick={() => updatePreferences({ pageStyle: option.value })}
                className={cn(
                  "flex min-h-[44px] items-center justify-center gap-2 rounded-md border px-3 py-2 text-sm font-medium transition-colors",
                  active
                    ? "border-[var(--accent-solid)] bg-[var(--accent-solid)] text-[var(--accent-on-solid)]"
                    : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-page)]",
                )}
              >
                {option.icon}
                <span>{option.label}</span>
              </button>
            );
          })}
        </div>
        <p className="mt-2 text-xs text-[var(--text-muted)]">
          Scroll flows vertically. Book Pages shows one swipeable page on phone and a two-page book spread on desktop.
        </p>
      </section>

      <section aria-label="Auto-scroll settings" className="space-y-4 border-t border-[var(--border-subtle)] pt-5">
        <div>
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor={autoScrollWpmId}
              className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
            >
              Auto-scroll speed
            </label>
            <span className="text-sm font-medium tabular-nums text-[var(--text-primary)]">
              {preferences.autoScrollWpm} WPM
            </span>
          </div>
          <div className="mt-2.5 flex items-center gap-3">
            <Button
              variant="secondary"
              size="compact"
              aria-label="Decrease auto-scroll speed"
              disabled={preferences.autoScrollWpm <= AUTO_SCROLL_WPM_MIN}
              onClick={() =>
                updatePreferences({
                  autoScrollWpm: Math.max(
                    AUTO_SCROLL_WPM_MIN,
                    preferences.autoScrollWpm - AUTO_SCROLL_WPM_STEP,
                  ),
                })
              }
            >
              -
            </Button>
            <input
              id={autoScrollWpmId}
              type="range"
              min={AUTO_SCROLL_WPM_MIN}
              max={AUTO_SCROLL_WPM_MAX}
              step={10}
              value={preferences.autoScrollWpm}
              onChange={(event) =>
                updatePreferences({ autoScrollWpm: Number(event.target.value) })
              }
              className="h-2 flex-1 accent-[var(--accent-solid)]"
            />
            <Button
              variant="secondary"
              size="compact"
              aria-label="Increase auto-scroll speed"
              disabled={preferences.autoScrollWpm >= AUTO_SCROLL_WPM_MAX}
              onClick={() =>
                updatePreferences({
                  autoScrollWpm: Math.min(
                    AUTO_SCROLL_WPM_MAX,
                    preferences.autoScrollWpm + AUTO_SCROLL_WPM_STEP,
                  ),
                })
              }
            >
              +
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          <button
            type="button"
            aria-pressed={preferences.autoScrollAdaptive}
            onClick={() =>
              updatePreferences({
                autoScrollAdaptive: !preferences.autoScrollAdaptive,
              })
            }
            className={cn(
              "flex min-h-[44px] items-center justify-center rounded-md border px-3 py-2 text-xs font-medium transition-colors",
              preferences.autoScrollAdaptive
                ? "border-[var(--accent-solid)] bg-[var(--accent-solid)] text-[var(--accent-on-solid)]"
                : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-page)]",
            )}
          >
            Adaptive pace
          </button>

          <button
            type="button"
            aria-pressed={preferences.autoOpenSummary}
            onClick={() =>
              updatePreferences({
                autoOpenSummary: !preferences.autoOpenSummary,
              })
            }
            className={cn(
              "flex min-h-[44px] items-center justify-center rounded-md border px-3 py-2 text-xs font-medium transition-colors",
              preferences.autoOpenSummary
                ? "border-[var(--accent-solid)] bg-[var(--accent-solid)] text-[var(--accent-on-solid)]"
                : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-page)]",
            )}
          >
            Auto-open summary
          </button>

          <button
            type="button"
            aria-pressed={preferences.autoAdvanceChapter}
            onClick={() =>
              updatePreferences({
                autoAdvanceChapter: !preferences.autoAdvanceChapter,
              })
            }
            className={cn(
              "flex min-h-[44px] items-center justify-center rounded-md border px-3 py-2 text-xs font-medium transition-colors",
              preferences.autoAdvanceChapter
                ? "border-[var(--accent-solid)] bg-[var(--accent-solid)] text-[var(--accent-on-solid)]"
                : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-page)]",
            )}
          >
            Auto-next chapter
          </button>
        </div>

        <p className="text-xs text-[var(--text-muted)]">
          Adaptive pace slows for dialogue, breaks, and upward nudges. Hold touch or Space to pause momentarily; scrolling auto-pauses when you switch tabs.
        </p>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
        <Button variant="ghost" size="compact" onClick={resetPreferences}>
          Reset defaults
        </Button>

        <div aria-live="polite" className="text-xs font-medium">
          {saveState === "saving" ? (
            <span className="text-[var(--text-secondary)]">Saving preferences...</span>
          ) : saveState === "saved" ? (
            <span className="text-[var(--status-success)]">Saved</span>
          ) : saveState === "error" ? (
            <span role="alert" className="text-[var(--status-error)]">
              {saveError ?? "Could not save preferences."}
            </span>
          ) : null}
        </div>
      </div>
    </div>
  );
}
