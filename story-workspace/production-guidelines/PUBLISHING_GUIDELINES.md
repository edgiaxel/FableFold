# Story Completion & Publishing Guidelines

Fablefold separates offline story production from reader-facing publication. Only finished, validated, reader-facing content may enter Supabase.

---

## 1. Reader-Facing Boundary (Strict Privacy & Spoiler Separation)

**Publish to Supabase ONLY:**
- Story metadata (`stories` table): `title`, `slug`, `synopsis`, `cover_url` (optional HTTPS URL), `genres`, `tags`, `publication_status`, `completion_status`, `published_at`.
- Finished chapter content (`chapters` table): `story_id`, `chapter_number`, `title`, `content_markdown`, `summary`, `word_count`, `published_at`.
- Spoiler-gated Story Guide data (`story_companions` table, optional): `story_id`, `data` loaded from `COMPANION_DATA.json`, where every entry is strictly gated by `unlockChapter` and progressive `updates`.

**NEVER publish or expose to the reader application:**
- `story-workspace/source-material/` or any raw personal reference material.
- `STORY-PRODUCTION-PLAN.md`, `STORY_BIBLE.md`, `STORY_OUTLINE.md`, `TIMELINE.md`, `CONTINUITY.md`, `CLUE_LEDGER.md`, `UNIVERSE_CONTINUITY.md`, confirmed continuation plans, or speculative Future Expansion Notes.
- Character secret dossiers, draft notes, revision checklists, prompt logs, or AI production instructions.
- Real-world personal information about any person.

---

## 2. Pre-Publication Validation Gate

Before a story or chapter is approved for ingestion into Supabase:

1. **Metadata & Continuity Completeness:** Verify `STORY_METADATA.md` defines a unique URL-safe `slug` (lowercase letters, digits, hyphens), non-empty `title`, spoiler-free `synopsis`, valid `publication_status` (`draft`, `published`, or `archived`), valid `completion_status` (`ongoing`, `completed`, or `hiatus`), `genres` / `tags`, and explicit continuity fields (`continuity_category`: `SACRED-TIMELINE` or `AU`, `canon_packs`, `continuity_track`, `langley_form`). Where applicable, also record `primary_genre`, `secondary_genres`, `slice_of_life_mode`, `timeline_placement`, `continuation_intent`, `story_expansion_plan`, `narrative_scale`, `estimated_word_count`, `estimated_reading_time`, and `series_or_universe_id`.
2. **Chapter Ordering, Reading-Time Metric & Scope Check:** Confirm chapter files are numbered sequentially starting at `1` (`01-*.md`, `02-*.md`, ...) with no duplicate `chapter_number`, no missing intermediate numbers, and accurately computed `word_count` (excluding fenced `fablefold-*` directive blocks). *Note: `word_count` powers reading-time estimates and analytics only—there is **no** universal chapter word-count cap or floor.* Verify the finished manuscript honors the agreed reading experience from `STORY-PRODUCTION-PLAN.md` (with any significant scope shift documented and justified rather than silently compressed).
3. **Chapter Summary Requirement:** Confirm every chapter includes a concise, neutral narrator-recap `summary` (3–5 bullet points or one brief recap paragraph) verified strictly against that chapter's actual events and revelations with zero future spoilers.
4. **Markdown Safety & Parser Check:** Confirm `content_markdown` contains pure Markdown with zero raw HTML blocks/tags, zero `javascript:`/`data:` URLs, period-free speaker labels where dialogue labels are used, and clean parsing through `parseChapterMarkdown` (`src/lib/reader/blocks.ts`).
5. **Immersive Directive & Story Guide Check:** Confirm every `fablefold-scene`, `fablefold-document`, and `fablefold-diagram` block parses cleanly with valid JSON, and verify `filterCompanionForChapter(companionData, N)` for every chapter `1..N` exposes zero future locations, rooms, characters, relationships, clues, timeline items, or spoilers from chapters `> N`—and zero data copied from the private `CLUE_LEDGER.md`.
6. **Sanitization & Privacy Audit:** Verify zero real-world private identities, hardware/personal details, Axel self-insert characters, or interactive chat prompt artifacts appear anywhere in metadata, Story Guide JSON, chapter text, or summaries.
7. **Dual Editorial & Continuity QA Sign-off:** Publishing must never occur unless all chapters pass:
   - **Continuity QA** ([`CONTINUITY_RULES.md`](./CONTINUITY_RULES.md), [`CHARACTER_DESIGN_GUIDELINES.md`](./CHARACTER_DESIGN_GUIDELINES.md), Timeline Ledger & Clue Ledger audit)
   - **Literary & Prose QA** ([`UNIVERSAL_STORYTELLING_STANDARDS.md`](./UNIVERSAL_STORYTELLING_STANDARDS.md), applicable [`genres/`](./genres/README.md) modules, [`WRITING_STANDARDS.md`](./WRITING_STANDARDS.md))

---

## 3. Publication Lifecycle

- **Drafting (`publication_status: draft`):** Story stays strictly local in `universes/<story-slug>/` (or unpublished in Supabase, where RLS blocks reader access).
- **Ongoing publication (`publication_status: published`, `completion_status: ongoing`):** Approved chapters are imported with non-null `published_at` timestamps; unapproved future chapters remain unpublished (`published_at: null` or local-only).
- **Completed release (`publication_status: published`, `completion_status: completed`):** All planned chapters are published, final continuity threads are reconciled, and the synopsis reflects the finished work without spoilers.
- **No app redeploy required:** External publishing uses server-side Supabase credentials outside the Next.js web app (following [`STORY_CREATION_WORKFLOW.md`](./STORY_CREATION_WORKFLOW.md)); Fablefold retrieves published stories dynamically via `src/lib/data/stories.ts`. Never expose `service_role` or `sb_secret_` keys to browser bundles or commit secrets to Git.
- **Safe Archival & Retirement:** When retiring an outdated story, preserve a recoverable backup under `story-workspace/archive/<story-slug>/`, verify foreign-key cascades (`chapters`, `story_companions`, `reading_progress`, `bookmarks`, `reading_activity_daily`, `chapter_reads`), delete only by exact verified `story.id` / `slug` without touching unrelated stories or user preferences, and confirm removal from the library and active workspace.
