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
    });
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
    }) as Record<string, string>;

    expect(vars["--reader-font-size"]).toBe("20px");
    expect(vars["--reader-font-weight"]).toBe("500");
    expect(vars["--reader-line-height"]).toBe("1.55");
    expect(vars["--reader-letter-spacing"]).toBe("0.04em");
    expect(vars["--reader-max-width"]).toBe("58ch");
    expect(vars["--reader-font-family"]).toContain("--font-literary-sans");
  });

  it("defaults readingMode to classic for missing or unknown values", () => {
    expect(parseReaderPreferences({}).readingMode).toBe("classic");
    expect(parseReaderPreferences({ reading_mode: "unknown" }).readingMode).toBe("classic");
    expect(parseReaderPreferences({ reading_mode: "immersive" }).readingMode).toBe("immersive");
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
