import type { CSSProperties } from "react";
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
import {
  AUTO_SCROLL_WPM_DEFAULT,
  clampAutoScrollWpm,
} from "@/lib/reader/auto-scroll";

export interface ReaderPreferences {
  theme: ThemeMode;
  fontFamily: FontFamilyChoice;
  fontSize: number;
  fontWeight: FontWeightChoice;
  lineHeight: LineHeightChoice;
  letterSpacing: number;
  textAlign: TextAlignChoice;
  readingWidth: ReadingWidthChoice;
  readingMode: ReadingModeChoice;
  pageStyle: PageStyleChoice;
  atmosphereIntensity: AtmosphereIntensityChoice;
  autoScrollWpm: number;
  autoScrollAdaptive: boolean;
  autoOpenSummary: boolean;
  autoAdvanceChapter: boolean;
}

export const PREFERENCES_STORAGE_KEY = "fablefold:preferences";

export const FONT_SIZE_MIN = 14;
export const FONT_SIZE_MAX = 28;
export const LETTER_SPACING_MIN = -0.02;
export const LETTER_SPACING_MAX = 0.12;

export const DEFAULT_READER_PREFERENCES: ReaderPreferences = {
  theme: "light",
  fontFamily: "serif",
  fontSize: 18,
  fontWeight: "regular",
  lineHeight: "comfortable",
  letterSpacing: 0,
  textAlign: "left",
  readingWidth: "normal",
  readingMode: "classic",
  pageStyle: "scroll",
  atmosphereIntensity: "full",
  autoScrollWpm: AUTO_SCROLL_WPM_DEFAULT,
  autoScrollAdaptive: true,
  autoOpenSummary: true,
  autoAdvanceChapter: true,
};

export const FONT_FAMILY_MAP: Record<FontFamilyChoice, string> = {
  serif: "var(--font-literary-serif), Georgia, 'Times New Roman', serif",
  sans: "var(--font-literary-sans), system-ui, -apple-system, sans-serif",
  dyslexic: "var(--font-literary-dyslexic), system-ui, -apple-system, sans-serif",
};

export const FONT_WEIGHT_MAP: Record<FontWeightChoice, number> = {
  regular: 400,
  medium: 500,
};

export const LINE_HEIGHT_MAP: Record<LineHeightChoice, number> = {
  compact: 1.55,
  comfortable: 1.75,
  relaxed: 1.95,
};

export const READING_WIDTH_MAP: Record<ReadingWidthChoice, string> = {
  narrow: "58ch",
  normal: "68ch",
  wide: "96ch",
  full: "100%",
};

export const READING_WIDTH_ORDER: ReadingWidthChoice[] = [
  "narrow",
  "normal",
  "wide",
  "full",
];

const VALID_THEMES = new Set<ThemeMode>(["light", "dark", "sepia"]);
const VALID_FONTS = new Set<FontFamilyChoice>(["serif", "sans", "dyslexic"]);
const VALID_WEIGHTS = new Set<FontWeightChoice>(["regular", "medium"]);
const VALID_LINE_HEIGHTS = new Set<LineHeightChoice>(["compact", "comfortable", "relaxed"]);
const VALID_ALIGN = new Set<TextAlignChoice>(["left", "justify"]);
const VALID_MODES = new Set<ReadingModeChoice>(["classic", "immersive"]);
const VALID_PAGE_STYLES = new Set<PageStyleChoice>(["scroll", "book"]);
const VALID_ATMOSPHERE_INTENSITIES = new Set<AtmosphereIntensityChoice>(["off", "subtle", "full"]);
const VALID_WIDTHS = new Set<ReadingWidthChoice>(READING_WIDTH_ORDER);

function parseBoolean(value: unknown, fallback: boolean): boolean {
  return typeof value === "boolean" ? value : fallback;
}

function clampNumber(value: unknown, min: number, max: number, fallback: number): number {
  const n = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(n)) {
    return fallback;
  }
  return Math.min(max, Math.max(min, n));
}

export function parseReaderPreferences(input: unknown): ReaderPreferences {
  if (!input || typeof input !== "object") {
    return { ...DEFAULT_READER_PREFERENCES };
  }

  const raw = input as Record<string, unknown>;
  const fontFamilyCandidate = (raw.fontFamily ?? raw.font_family) as FontFamilyChoice;
  const fontSizeCandidate = raw.fontSize ?? raw.font_size;
  const fontWeightCandidate = (raw.fontWeight ?? raw.font_weight) as FontWeightChoice;
  const lineHeightCandidate = (raw.lineHeight ?? raw.line_height) as LineHeightChoice;
  const letterSpacingCandidate = raw.letterSpacing ?? raw.letter_spacing;
  const textAlignCandidate = (raw.textAlign ?? raw.text_align) as TextAlignChoice;
  const readingWidthCandidate = (raw.readingWidth ?? raw.reading_width) as ReadingWidthChoice;
  const readingModeCandidate = (raw.readingMode ?? raw.reading_mode) as ReadingModeChoice;
  const pageStyleCandidate = (raw.pageStyle ?? raw.page_style) as PageStyleChoice;
  const atmosphereIntensityCandidate = (
    raw.atmosphereIntensity ?? raw.atmosphere_intensity
  ) as AtmosphereIntensityChoice;
  const autoScrollWpmCandidate = raw.autoScrollWpm ?? raw.auto_scroll_wpm;
  const autoScrollAdaptiveCandidate = raw.autoScrollAdaptive ?? raw.auto_scroll_adaptive;
  const autoOpenSummaryCandidate = raw.autoOpenSummary ?? raw.auto_open_summary;
  const autoAdvanceChapterCandidate = raw.autoAdvanceChapter ?? raw.auto_advance_chapter;
  const themeCandidate = raw.theme as ThemeMode;

  const roundedLetterSpacing =
    Math.round(
      clampNumber(
        letterSpacingCandidate,
        LETTER_SPACING_MIN,
        LETTER_SPACING_MAX,
        DEFAULT_READER_PREFERENCES.letterSpacing,
      ) * 1000,
    ) / 1000;

  return {
    theme: VALID_THEMES.has(themeCandidate) ? themeCandidate : DEFAULT_READER_PREFERENCES.theme,
    fontFamily: VALID_FONTS.has(fontFamilyCandidate)
      ? fontFamilyCandidate
      : DEFAULT_READER_PREFERENCES.fontFamily,
    fontSize: Math.round(
      clampNumber(
        fontSizeCandidate,
        FONT_SIZE_MIN,
        FONT_SIZE_MAX,
        DEFAULT_READER_PREFERENCES.fontSize,
      ),
    ),
    fontWeight: VALID_WEIGHTS.has(fontWeightCandidate)
      ? fontWeightCandidate
      : DEFAULT_READER_PREFERENCES.fontWeight,
    lineHeight: VALID_LINE_HEIGHTS.has(lineHeightCandidate)
      ? lineHeightCandidate
      : DEFAULT_READER_PREFERENCES.lineHeight,
    letterSpacing: roundedLetterSpacing,
    textAlign: VALID_ALIGN.has(textAlignCandidate)
      ? textAlignCandidate
      : DEFAULT_READER_PREFERENCES.textAlign,
    readingWidth: VALID_WIDTHS.has(readingWidthCandidate)
      ? readingWidthCandidate
      : DEFAULT_READER_PREFERENCES.readingWidth,
    readingMode: VALID_MODES.has(readingModeCandidate)
      ? readingModeCandidate
      : DEFAULT_READER_PREFERENCES.readingMode,
    pageStyle: VALID_PAGE_STYLES.has(pageStyleCandidate)
      ? pageStyleCandidate
      : DEFAULT_READER_PREFERENCES.pageStyle,
    atmosphereIntensity: VALID_ATMOSPHERE_INTENSITIES.has(atmosphereIntensityCandidate)
      ? atmosphereIntensityCandidate
      : DEFAULT_READER_PREFERENCES.atmosphereIntensity,
    autoScrollWpm: clampAutoScrollWpm(
      autoScrollWpmCandidate,
      DEFAULT_READER_PREFERENCES.autoScrollWpm,
    ),
    autoScrollAdaptive: parseBoolean(
      autoScrollAdaptiveCandidate,
      DEFAULT_READER_PREFERENCES.autoScrollAdaptive,
    ),
    autoOpenSummary: parseBoolean(
      autoOpenSummaryCandidate,
      DEFAULT_READER_PREFERENCES.autoOpenSummary,
    ),
    autoAdvanceChapter: parseBoolean(
      autoAdvanceChapterCandidate,
      DEFAULT_READER_PREFERENCES.autoAdvanceChapter,
    ),
  };
}

export function preferencesToCssVars(prefs: ReaderPreferences): CSSProperties {
  return {
    "--reader-font-family": FONT_FAMILY_MAP[prefs.fontFamily],
    "--reader-font-size": `${prefs.fontSize}px`,
    "--reader-font-weight": String(FONT_WEIGHT_MAP[prefs.fontWeight]),
    "--reader-line-height": String(LINE_HEIGHT_MAP[prefs.lineHeight]),
    "--reader-letter-spacing": `${prefs.letterSpacing}em`,
    "--reader-text-align": prefs.textAlign,
    "--reader-max-width": READING_WIDTH_MAP[prefs.readingWidth],
  } as CSSProperties;
}

export function arePreferencesEqual(a: ReaderPreferences, b: ReaderPreferences): boolean {
  return (
    a.theme === b.theme &&
    a.fontFamily === b.fontFamily &&
    a.fontSize === b.fontSize &&
    a.fontWeight === b.fontWeight &&
    a.lineHeight === b.lineHeight &&
    a.letterSpacing === b.letterSpacing &&
    a.textAlign === b.textAlign &&
    a.readingWidth === b.readingWidth &&
    a.readingMode === b.readingMode &&
    a.pageStyle === b.pageStyle &&
    a.autoScrollWpm === b.autoScrollWpm &&
    a.autoScrollAdaptive === b.autoScrollAdaptive &&
    a.autoOpenSummary === b.autoOpenSummary &&
    a.autoAdvanceChapter === b.autoAdvanceChapter
  );
}
