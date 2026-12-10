# Changelog

All notable changes to Fablefold are documented in this file.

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
