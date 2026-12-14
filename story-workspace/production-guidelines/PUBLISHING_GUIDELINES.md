# Story Completion & Publishing Guidelines

Fablefold separates offline story production from reader-facing publication. Only finished, reviewed, reader-facing content may enter Supabase.

## 1. Reader-Facing Boundary (Strict Privacy & Spoiler Separation)

**Publish to Supabase ONLY:**
- Story metadata (`stories` table): `title`, `slug`, `synopsis`, `cover_url` (optional HTTPS URL), `genres`, `tags`, `publication_status`, `completion_status`, `published_at`.
- Finished chapter content (`chapters` table): `story_id`, `chapter_number`, `title`, `content_markdown`, `summary`, `word_count`, `published_at`.
- Spoiler-gated Story Guide data (`story_companions` table, optional): `story_id`, `data` loaded from `COMPANION_DATA.json`, where every entry is gated by `unlockChapter` and progressive `updates`.

**NEVER publish or expose to the reader application:**
- `story-workspace/source-material/` or any raw personal reference material.
- `STORY_BIBLE.md`, `OUTLINE.md`, `TIMELINE.md`, `CONTINUITY_LOG.md`, or character secret dossiers.
- Draft notes, revision checklists, prompt logs, or AI production instructions.
- Real-world personal information about any person.

## 2. Pre-Publication Validation Gate

Before a story or chapter is approved for ingestion into Supabase:

1. **Metadata & Continuity Completeness:** Verify `STORY_METADATA.md` defines a unique URL-safe `slug` (lowercase letters, digits, hyphens), non-empty `title`, spoiler-free `synopsis`, valid `publication_status` (`draft`, `published`, or `archived`), valid `completion_status` (`ongoing`, `completed`, or `hiatus`), `genres`/`tags`, and explicit continuity declaration fields (`continuity_category`: `SACRED-TIMELINE` or `AU`, `canon_packs`, `continuity_track`, `langley_form`).
2. **Chapter ordering & integrity:** Confirm chapter files are numbered sequentially starting at `1` (`01-*.md`, `02-*.md`, ...) with no duplicate `chapter_number`, no missing intermediate numbers, and accurate computed `word_count` (excluding top H1 chapter headings if desired or consistently matching workspace rules, and excluding fenced `fablefold-*` directive blocks).
3. **Chapter summary requirement:** Confirm every chapter includes a concise, neutral narrator-recap `summary` (3–5 bullet points or short recap paragraph) verified strictly against that chapter's actual events and revelations with zero future spoilers.
4. **Markdown safety check:** Confirm `content_markdown` contains pure Markdown with zero raw HTML blocks/tags, zero `javascript:`/`data:` URLs, and clean scene/dialogue formatting compatible with Fablefold's reader parser (`src/lib/reader/blocks.ts`).
5. **Immersive directive & Story Guide check:** Confirm every `fablefold-scene`, `fablefold-document`, and `fablefold-diagram` block parses cleanly through `parseChapterMarkdown` (`src/lib/reader/blocks.ts`) with valid JSON, and verify `filterCompanionForChapter(companionData, N)` for every chapter `1..N` exposes zero future locations, characters, relationships, clues, or spoilers from chapters `> N`.
6. **Sanitization & privacy audit:** Verify zero real-world private identities, hardware/personal details, or interactive chat prompt artifacts appear anywhere in metadata, Story Guide JSON, chapter text, or summaries.
7. **Editorial & Continuity QA sign-off:** Publishing must never occur unless all chapters have passed both the editorial checks in `WRITING_STANDARDS.md` and continuity/self-insert exclusion checks in `CONTINUITY_RULES.md` (`SACRED-TIMELINE` chronological consistency or `AU` isolation, plus zero Edgi Axel / Axel Zeed characters).

## 3. Publication Lifecycle

- **Drafting (`publication_status: draft`):** Story stays strictly local in `universes/<story-slug>/` (or unpublished in Supabase, where RLS blocks reader access).
- **Ongoing publication (`publication_status: published`, `completion_status: ongoing`):** Approved chapters are imported with non-null `published_at` timestamps; unapproved future chapters remain unpublished (`published_at: null` or local-only).
- **Completed release (`publication_status: published`, `completion_status: completed`):** All planned chapters are published, final continuity threads are closed, and the synopsis reflects the finished work without spoilers.
- **No app redeploy required:** External publishing uses server-side Supabase credentials outside the Next.js web app (following [`STORY_CREATION_WORKFLOW.md`](./STORY_CREATION_WORKFLOW.md)); Fablefold retrieves published stories dynamically via `src/lib/data/stories.ts`.
- **Safe Archival & Retirement:** When retiring an outdated story, preserve a recoverable backup under `story-workspace/archive/<story-slug>/`, verify foreign-key cascades (`chapters`, `story_companions`, `reading_progress`, `bookmarks`, `reading_activity_daily`, `chapter_reads`), delete only by exact verified `story.id` / `slug` without touching unrelated stories or user preferences, and confirm removal from the library and active workspace.
