import { describe, expect, it } from "vitest";
import {
  DEFAULT_READER_PREFERENCES,
  parseReaderPreferences,
  preferencesToCssVars,
} from "@/lib/reader/preferences";

describe("reader preferences validation and CSS vars", () => {
  it("returns sensible defaults for missing or malformed input", () => {
    expect(parseReaderPreferences(null)).toEqual(DEFAULT_READER_PREFERENCES);
    expect(parseReaderPreferences("invalid")).toEqual(DEFAULT_READER_PREFERENCES);
  });

  it("accepts snake_case DB columns and clamps out-of-range numeric settings", () => {
    const parsed = parseReaderPreferences({
      theme: "sepia",
      font_family: "dyslexic",
      font_size: 99,
      font_weight: "medium",
      line_height: "relaxed",
      letter_spacing: -1,
      text_align: "justify",
      reading_width: "wide",
      reading_mode: "immersive",
      page_style: "book",
      atmosphere_intensity: "subtle",
      auto_scroll_wpm: 260,
      auto_scroll_adaptive: false,
      auto_open_summary: true,
      auto_advance_chapter: false,
    });

    expect(parsed).toEqual({
      theme: "sepia",
      fontFamily: "dyslexic",
      fontSize: 28,
      fontWeight: "medium",
      lineHeight: "relaxed",
      letterSpacing: -0.02,
      textAlign: "justify",
      readingWidth: "wide",
      readingMode: "immersive",
      pageStyle: "book",
      atmosphereIntensity: "subtle",
      autoScrollWpm: 260,
      autoScrollAdaptive: false,
      autoOpenSummary: true,
      autoAdvanceChapter: false,
    });
  });

  it("clamps autoScrollWpm and falls back cleanly on invalid auto-scroll flags", () => {
    const parsed = parseReaderPreferences({
      auto_scroll_wpm: 999,
      auto_scroll_adaptive: "yes",
      auto_open_summary: null,
      auto_advance_chapter: false,
    });

    expect(parsed.autoScrollWpm).toBe(420);
    expect(parsed.autoScrollAdaptive).toBe(true);
    expect(parsed.autoOpenSummary).toBe(true);
    expect(parsed.autoAdvanceChapter).toBe(false);
  });

  it("maps validated preferences to CSS variables for the reader prose container", () => {
    const vars = preferencesToCssVars({
      theme: "dark",
      fontFamily: "sans",
      fontSize: 20,
      fontWeight: "medium",
      lineHeight: "compact",
      letterSpacing: 0.04,
      textAlign: "left",
      readingWidth: "narrow",
      readingMode: "classic",
      pageStyle: "scroll",
      atmosphereIntensity: "full",
      autoScrollWpm: 220,
      autoScrollAdaptive: true,
      autoOpenSummary: true,
      autoAdvanceChapter: true,
    }) as Record<string, string>;

    expect(vars["--reader-font-size"]).toBe("20px");
    expect(vars["--reader-font-weight"]).toBe("500");
    expect(vars["--reader-line-height"]).toBe("1.55");
    expect(vars["--reader-letter-spacing"]).toBe("0.04em");
    expect(vars["--reader-max-width"]).toBe("58ch");
    expect(vars["--reader-font-family"]).toContain("--font-literary-sans");
  });

  it("defaults readingMode to classic and pageStyle to scroll for missing or unknown values", () => {
    expect(parseReaderPreferences({}).readingMode).toBe("classic");
    expect(parseReaderPreferences({ reading_mode: "unknown" }).readingMode).toBe("classic");
    expect(parseReaderPreferences({ reading_mode: "immersive" }).readingMode).toBe("immersive");
    expect(parseReaderPreferences({}).pageStyle).toBe("scroll");
    expect(parseReaderPreferences({ page_style: "invalid" }).pageStyle).toBe("scroll");
    expect(parseReaderPreferences({ page_style: "book" }).pageStyle).toBe("book");
    expect(parseReaderPreferences({}).atmosphereIntensity).toBe("full");
    expect(parseReaderPreferences({ atmosphere_intensity: "unknown" }).atmosphereIntensity).toBe("full");
    expect(parseReaderPreferences({ atmosphere_intensity: "off" }).atmosphereIntensity).toBe("off");
    expect(parseReaderPreferences({ atmosphere_intensity: "subtle" }).atmosphereIntensity).toBe("subtle");
  });

  it("supports wide and full desktop reading widths", () => {
    const wide = parseReaderPreferences({ reading_width: "wide" });
    const full = parseReaderPreferences({ reading_width: "full" });
    expect(wide.readingWidth).toBe("wide");
    expect(full.readingWidth).toBe("full");

    const wideVars = preferencesToCssVars(wide) as Record<string, string>;
    const fullVars = preferencesToCssVars(full) as Record<string, string>;
    expect(wideVars["--reader-max-width"]).toBe("96ch");
    expect(fullVars["--reader-max-width"]).toBe("100%");
  });
});
