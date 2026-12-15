# Fablefold Technical Architecture

## 1. Overview

Fablefold is a Next.js App Router (TypeScript) web application backed by Supabase Authentication and Supabase PostgreSQL.

Key architectural boundaries:
- **No AI generation or agent orchestration:** Fablefold reads already-published fiction stored in Supabase. Content ingestion happens externally via server-side publishing scripts without requiring redeployment.
- **Server-first reads, focused client islands:** Server Components fetch stories, chapters, reading progress, bookmarks, and preferences using `@supabase/ssr`. Interactive client components handle login, library filtering, live reader typography/theme controls, debounced progress sync, and bookmark editing.
- **No hardcoded cast or story data:** Every story, chapter, genre, tag, and dialogue speaker is rendered dynamically from Supabase records.

---

## 2. Authentication & Route Protection

1. **Request Proxy (`src/proxy.ts` -> `src/lib/supabase/proxy.ts`):**
   - Next.js 16 `proxy.ts` runs on matched routes before page rendering.
   - Instantiates `@supabase/ssr` `createServerClient` using `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`.
   - Calls `supabase.auth.getClaims()` to validate JWT claims and refresh expiring session cookies on the response.
   - Redirects unauthenticated page requests to `/login?next=<safePath>` and returns HTTP `401` JSON for unauthenticated `/api/*` requests.
2. **Defense-in-Depth Validation (`src/lib/auth/session.ts` & API routes):**
   - Protected Server Components call `requireAuthenticatedUser()`, which verifies the user with `supabase.auth.getUser()` before executing data queries.
   - API Route Handlers (`/api/progress`, `/api/bookmarks`, `/api/bookmarks/[id]`, `/api/preferences`) also validate `supabase.auth.getUser()` and rely on PostgreSQL RLS policies for strict per-user isolation.
   - No `service_role` or `sb_secret_` key is ever referenced or shipped in the web application.

---

## 3. Application Directory Structure

```text
src/
  proxy.ts                             # Next.js 16 session refresh & route guard
  app/
    layout.tsx                         # Fonts, theme FOUC guard, skip link
    globals.css                        # Light/Sepia/Dark tokens, base a11y, prose CSS
    login/page.tsx                     # Private library sign-in
    (library)/                         # Authenticated library shell + mobile bottom nav
      layout.tsx
      page.tsx                         # Home / Personal Library
      stories/[slug]/page.tsx          # Story details & chapter listing
      stories/[slug]/guide/page.tsx    # Dedicated spoiler-free Story Atlas & Guide page
      bookmarks/page.tsx               # Saved bookmarks & notes
      stats/page.tsx                   # Personal reading stats & habits
      settings/page.tsx                # Live typography preview, settings, sign out
    stories/[slug]/chapters/[chapterNumber]/
      page.tsx                         # Standalone distraction-free reader route
    api/
      analytics/route.ts               # POST aggregated reading time & chapter activity
      progress/route.ts                # GET story progress & POST guarded reading progress upsert
      bookmarks/route.ts               # POST create bookmark
      bookmarks/[id]/route.ts          # PATCH update note / DELETE bookmark
      preferences/route.ts             # PUT upsert reader preferences
  components/
    auth/                              # Login form
    icons/                             # Cohesive editorial SVG icons
    layout/                            # LibraryShell header & mobile bottom nav
    library/                           # StoryCover, ContinueReadingHero, LibraryBrowser
    reader/                            # ChapterContent, ReaderView, Chapter/Controls/Bookmark drawers & Story Guide sidebar/sheet
    bookmarks/                         # BookmarkList with jump, inline edit, delete
    settings/                          # Shared PreferencesControls & SettingsPanel
    story/                             # ChapterList
    ui/                                # Button, Drawer (with focus trap), EmptyState
  hooks/
    use-reader-preferences.tsx         # Context syncing live CSS variables, localStorage, and API
  lib/
    auth/session.ts                    # Server auth guard & safe redirect path helper
    data/                              # Modular Supabase queries separated from UI
    reader/                            # Safe Markdown MDAST parser, position math, prefs validator
    supabase/                          # Browser, server, proxy clients & env validation
    types/database.ts                  # Generated Supabase PostgreSQL schema types
```

---

## 4. Safe Markdown Rendering Pipeline

Chapter Markdown is parsed with `unified`, `remark-parse`, and `remark-gfm` in `src/lib/reader/blocks.ts` into a typed `ReaderBlock[]` array and rendered exclusively via React JSX (`src/components/reader/chapter-content.tsx`).

- **Security:** `dangerouslySetInnerHTML` is never used for story prose. Raw `html` MDAST nodes (such as `<script>`, `<iframe>`, or inline HTML tags) are dropped during AST conversion. Links and images are sanitized (`https:`/`http:` for links, `https:` or safe relative `/` for images).
- **Narrative block classification:**
  - Headings (`h3`/`h4`) are classified as editorial scene headings.
  - Paragraphs beginning with bold speaker notation (`**Name:** ...` or `**Name**: ...`) are parsed dynamically into `dialogue` blocks without any hardcoded character list.
  - Paragraphs consisting solely of italic emphasis (`*...*`) are classified as `action` beats.
  - Remaining paragraphs render as `narration`, alongside `blockquote`, `list`, `code`, and `thematicBreak` blocks.
  - Special fenced code directives (`fablefold-scene`, `fablefold-document`, `fablefold-diagram`) are parsed into structured data blocks (no raw HTML) that degrade cleanly to quiet text in Classic Mode and upgrade into subtle scene moods, tactile document cards, and interactive diagrams in Immersive Mode.

- **Server-Gated Spoiler-Free Story Guide & Atlas**
  - Optional `public.story_companions` JSONB records store `guideConfig` (story-specific tabs & codex categories), `map` (`world` / `sea` / `floorplan` / `location` with multi-level `levels`, architectural `rooms`, vehicle/landmark `locations`, and `routes`), `characters` (with chapter-gated map positions), `relationships`, `codex`, and `timeline` tagged with `unlockChapter` and progressive `updates`.
  - `src/lib/reader/companion.ts` filters companion payloads strictly on the server in `src/app/stories/[slug]/chapters/[chapterNumber]/page.tsx` and `src/app/(library)/stories/[slug]/guide/page.tsx` (clamping `?chapter=N` to the reader's unlocked progress) so future chapters are excluded and locked locations/rooms expose only anonymous geometry and `lockedLabel`.
  - `src/components/reader/interactive-map-viewport.tsx` renders a touch/mouse pannable & zoomable SVG map/floorplan with level tabs, distinct vehicle/landmark glyphs, fanned character tokens, and live **Follow Scene** auto-focus synced to the reader's active scrolled `fablefold-scene` (`locationId`, `floorId`, `activeCharacters`).
  - `src/components/reader/atmosphere-overlay.tsx` renders edge-framed weather, lighting, vignette, waterline, sunlight, petals, sparkles, confetti, and one-shot scene effects controlled by `preferences.atmosphereIntensity` (`off` | `subtle` | `full`) and `prefers-reduced-motion`.
- `src/components/reader/companion-drawer.tsx` renders shared `CompanionPanelContent` inside a docked side-by-side `CompanionDesktopSidebar` on desktop (`>= 1024px`, toggled without locking body scroll) and mounts `CompanionMobileSheet` only when `!isDesktop` (`matchMedia("(min-width: 1024px)")`).
- `src/components/reader/reader-view.tsx` includes desktop Story Guide open/closed state in `layoutKey` so toggling the sidebar reflows the reading column without losing the reader's `(blockIndex, positionOffset)` scroll anchor.

---

## 6. Reading Progress & Position Stability

- Every block element renders with a deterministic `data-block-index` attribute.
- During reading, `src/components/reader/reader-view.tsx` tracks the block intersecting a comfortable top sightline (`min(180px, 25vh)`) and computes a normalized `positionOffset` (`0..1`) within that block (`src/lib/reader/position.ts`).
- Automatic progress updates (`POST /api/progress` and `evaluateProgressUpdate` in `src/lib/reader/position.ts`) follow a monotonic high-water mark with a sequential jump guard:
  - Older chapters never auto-regress saved progress, and same-chapter updates only auto-advance forward so stale tabs on other devices cannot pull back newer progress.
  - Advancing to the next sequential chapter (`+1`) or starting the first chapter requires scroll engagement past the top of the chapter (`scrollY > 36` or page bottom).
  - Larger forward jumps (`> +1` chapter, or jumping into a later chapter of an unread story) never overwrite saved progress automatically; the reader displays a non-blocking notice banner with explicit jump-back and manual override (`force: true`) actions.
- When a reader tab regains visibility (`visibilitychange`), `GET /api/progress?storyId=...` checks for newer cross-device progress and surfaces a catch-up prompt if another device read further.
- Updates flush via `POST /api/progress` using an `1800ms` scroll debounce, `15s` periodic checks, and `keepalive` flushes on `visibilitychange`, `pagehide`, chapter navigation, and unmount.
- When font size, line height, or reading width changes, `useLayoutEffect` recalculates the scroll offset for the saved `(blockIndex, positionOffset)` anchor so the reader stays on the exact passage after reflow.

---

## 7. Lightweight Reading Analytics & Chapter Navigation Performance

- **Idle-aware tracking:** `ReaderView` tracks active reading seconds using a passive interaction window (`75s` idle timeout while `visibilityState === "visible"`), flushing increments every `30s` and on `visibilitychange` / `pagehide` / unmount to `POST /api/analytics`.
- **Aggregated storage:** `public.record_reading_activity(...)` atomically updates daily per-story rows (`reading_activity_daily`, including a 24-hour bucket array) and per-chapter completion/time (`chapter_reads`), avoiding raw event log bloat.
- **Isolated stats view:** `/stats` queries and aggregates analytics only when visited, keeping library and reader routes fast.
- **Request deduplication:** `requireAuthenticatedUser()` (`src/lib/auth/session.ts`) and `getStoryBySlug` / `getChapterForReading` (`src/lib/data/stories.ts`) use React `cache()` to deduplicate auth and DB reads across `layout`, `generateMetadata`, and `page` renders, while `getChapterForReading` fetches chapter bookmarks in parallel with chapter metadata.
- **Hybrid content storage + background next-chapter prefetch:** Canonical story manuscripts and `CHAPTER_SUMMARIES.json` files live in `story-workspace/` while published reader data is served from Supabase (`public.chapters` with `summary`). Because reader routes are authenticated and `force-dynamic`, `ReaderView` triggers `router.prefetch(nextHref, { kind: "full" })` once per chapter when reading progress reaches `>= 60%`, keeping chapter transitions immediate without shifting manuscripts away from Supabase RLS.
- **Book Pages pagination (`pageStyle = 'book'`):** `src/components/reader/book-pages-viewport.tsx` and `src/lib/reader/book-pagination.ts` use responsive CSS multi-column layout (`1` readable page on mobile with swipe/edge tap; `2`-page spread with spine rule and arrow-key navigation on desktop) anchored to `(blockIndex, positionOffset)` so progress sync, bookmarks, font changes, themes, and Classic/Immersive styling remain synchronized across reflows and resize events.
