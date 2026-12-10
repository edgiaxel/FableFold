# Changelog

All notable changes to Fablefold are documented in this file.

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
