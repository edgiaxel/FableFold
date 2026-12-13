# Changelog

All notable changes to Fablefold are documented in this file.

## [0.3.0] - 2026-12-13

### Added
- **Main Household Canon & Multiverse Architecture** (`story-workspace/`): separated `Track A (main-canon)` continuous household timeline (`MAIN_CANON_TIMELINE.md`, `HOUSEHOLD_CANON_DETAILS.md`, `MANSION_LAYOUT.md`, `VEHICLE_REGISTRY.md`, `DAILY_ROUTINES.md`, `SUPPORTING_CHARACTERS.md`, `LOCATIONS.md`, `december-at-the-yuu-household/HOUSEHOLD_STATE.md`) from `Track B (standalone-au)` alternate universes while tagging all universe `STORY_METADATA.md` and `BOOK_METADATA.md` files explicitly.
- **Collapsible Chapter Summaries**: added `chapters.summary` (`supabase/migrations/20261213000001_chapter_summaries.sql`, populated across all 196 published chapters via `supabase/migrations/20261213000003_populate_chapter_summaries.sql`), parser/formatter (`src/lib/reader/summary.ts`), and collapsed-by-default `Chapter Summary` recap card in both Scroll and Book Pages views.
- **Book Pages Reading Layout** (`pageStyle: "scroll" | "book"` persisted in `reader_preferences.page_style` via `supabase/migrations/20261213000002_reader_page_style.sql`): single responsive page on mobile (swipe/edge-tap) and two-page spread with central spine and arrow-key navigation on desktop (`src/components/reader/book-pages-viewport.tsx`, `src/lib/reader/book-pagination.ts`), independent of Classic/Immersive reading mode.
- **Background Next-Chapter Prefetching**: `ReaderView` prefetches the next chapter (`router.prefetch(nextHref, { kind: "full" })`) once per chapter upon reaching `>= 60%` progress.

### Changed
- Revised `story-workspace/production-guidelines/WRITING_STANDARDS.md` and `PUBLISHING_GUIDELINES.md` to Accessible Cinematic Novel Style (~2,000-word target per future chapter, `1,800-2,200` preferred) with mandatory chapter summaries while leaving existing manuscripts untouched.

## [0.2.2] - 2026-12-12

### Added
- Lightweight, aggregated **Reading Stats** (`/stats`, `src/components/stats/reading-stats-view.tsx`, `src/lib/reader/analytics.ts`, `src/lib/data/analytics.ts`, `POST /api/analytics`): tracks idle-filtered active reading time (`75s` inactivity pause), reading streaks, 28-day daily activity, time-of-day habits (`hourly_seconds[24]`), estimated reading pace (WPM), chapters finished, favorite genres, and most-read stories via `supabase/migrations/20261212000001_reading_analytics.sql`.

### Changed
- Made reading progress monotonic with a sequential `+1` jump guard (`src/lib/reader/position.ts`, `src/lib/data/progress.ts`, `src/app/api/progress/route.ts`): older chapters and stale tabs no longer auto-regress saved progress, same-chapter auto-saves advance forward-only, `+1` chapter advances require scroll engagement past the chapter header, and multi-chapter jumps (`> +1`) require explicit confirmation instead of overwriting progress on misclick.
- Added `GET /api/progress?storyId=...` tab-focus sync checks and non-blocking reader banners (`src/components/reader/reader-view.tsx`) for catching up to newer cross-device progress, guarding accidental chapter jumps, or explicitly setting progress manually (`Set progress here` / `Move progress`), plus a `Saved` indicator in `ChapterDrawer`.
- Cut server-side loading waterfalls by deduplicating `requireAuthenticatedUser()`, `getStoryBySlug`, and `getChapterForReading` per request with React `cache()`, and parallelizing chapter bookmark queries inside `getChapterForReading`.

## [0.2.1] - 2026-12-10

### Changed
- Replaced the desktop full-screen Story Guide modal overlay with a docked side-by-side right sidebar (`CompanionDesktopSidebar`) on viewports `>= 1024px` (`lg:400px` / `xl:440px`), shifting the reading column smoothly via `layoutKey` anchor preservation while allowing simultaneous reading and scrolling, and keeping distraction-free controls clear of the sidebar.
- Kept phones and tablets (`< 1024px`) on a compact bottom-sheet Story Guide (`CompanionMobileSheet`, `75dvh` max height, softer backdrop, subtle mobile drag handle) mounted only below the `lg` breakpoint so desktop scroll is never locked.
- Updated global production guidelines (`story-workspace/production-guidelines/WRITING_STANDARDS.md`, `PUBLISHING_GUIDELINES.md`, and `story-workspace/README.md`) to standardize `IMMERSIVE_COMPONENTS.md` and `COMPANION_DATA.json` across future stories.
- Expanded spoiler-gated `COMPANION_DATA.json` (`17` locations, `15` routes, `30` characters, `28` relationships, `31` codex entries) and rolled out verified Tier 3 interactive Markdown directives (`134` scene moods, `38` document cards, `19` interactive diagrams) across all 32 chapters of `the-four-crowns` in Supabase.

## [0.2.0] - 2026-12-10

### Added
- Reusable 3-Tier **Immersive Reading Mode** toggle (`Classic` / `Immersive`) persisted per user via `reader_preferences.reading_mode` (`supabase/migrations/20261210000002_immersive_reader_and_companions.sql`), featuring scroll-triggered block reveals, deterministic WCAG AA per-speaker dialogue accent borders, ambient scene moods, and optional one-shot visual cues honoring `prefers-reduced-motion: reduce`.
- Server-gated, zero-spoiler **Story Guide** drawer (`Map`, `Characters`, and `Clues & Notes` tabs) powered generically by `public.story_companions` and `src/lib/reader/companion.ts`, stripping future-chapter metadata and showing locked fog-of-war regions without spoilers.
- Safe author-directed Markdown directives (`fablefold-scene`, `fablefold-document`, `fablefold-diagram`) in `src/lib/reader/blocks.ts` with clean Classic Mode fallbacks and interactive Immersive dispatch cards / tactical & timeline diagrams.
- Authoring guide (`story-workspace/production-guidelines/IMMERSIVE_COMPONENTS.md`) and live Chapters 1 and 2 trial companion data + interactive directives for `the-four-crowns`.

## [0.1.1] - 2026-12-10

### Added
- Expanded desktop reader width customization with wider `Wide` (`96ch`) and new `Full` (`100%`) presets, Supabase migration (`supabase/migrations/20261210000001_expand_reading_width_full.sql`), synced header width alignment, and a one-click desktop width cycle control in the reader top bar.

## [0.1.0] - 2026-12-09

### Added
- Initial Next.js 16 App Router foundation with TypeScript, Tailwind CSS v4, and selective accessible UI primitives.
- Supabase PostgreSQL initial migration (`supabase/migrations/20261209000001_initial_schema.sql`) defining `stories`, `chapters`, `reading_progress`, `bookmarks`, and `reader_preferences` with composite foreign keys, triggers, indexes, and strict per-user RLS policies.
- Supabase Auth integration using `@supabase/ssr`, `src/proxy.ts` JWT claims refresh/route guard, server-side `requireAuthenticatedUser()` checks, and `/login` sign-in flow.
- Personal Library (`/`), Story Details (`/stories/[slug]`), Bookmarks (`/bookmarks`), and Settings (`/settings`) views with responsive mobile navigation.
- Safe MDAST Markdown reader pipeline (`src/lib/reader/blocks.ts`) stripping raw HTML and unsafe URLs while providing distinct typography for narration, dynamic character dialogue, action beats, and scene headings.
- Immersive Reader (`/stories/[slug]/chapters/[chapterNumber]`) featuring live Light, Sepia, and warm Dark themes, full typography controls, distraction-free mode, chapter drawer, bookmark dialog, and debounced block-anchored reading progress that preserves reading position across layout reflows.
- Unit tests (`tests/unit/`), ESLint, TypeScript checks, and project documentation (`docs/ARCHITECTURE.md`, `docs/DATABASE.md`, `docs/DESIGN_SYSTEM.md`, `README.md`).
