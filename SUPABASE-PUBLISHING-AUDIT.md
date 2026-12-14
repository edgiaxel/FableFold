# Fablefold & Supabase Publishing Audit

**Audit Date:** 2026-12-13  
**Linked Supabase Project Ref:** `vgsrlpbheqhlvblaclmh`  
**Application Stack:** Next.js `16.5.1` (Turbopack), `@supabase/supabase-js` `^2.120.0`, `@supabase/ssr` `^0.12.7`  
**Scope:** Database representation, publishing workflow, out-of-band deletions (`december-at-the-yuu-household` & `ito-college`), schema sufficiency verdict, and live verification results.

---

## 1. Database & Application Architecture

### 1.1 Existing Table Structure (`supabase/migrations/20261209000001`–`20261213000003`)
All 7 migrations are synced locally and remotely (`supabase migration list --linked`):
- **`public.stories`:** Stores `id` (UUID), `title`, `slug` (unique), `synopsis`, `cover_url`, `genres` (`text[]`), `tags` (`text[]`), `publication_status` (`'draft' | 'published' | 'archived'`), `completion_status` (`'ongoing' | 'completed' | 'hiatus'`), `created_at`, `published_at`, `updated_at`.
- **`public.chapters`:** Linked via `story_id -> stories.id on delete cascade`; enforces `unique (story_id, chapter_number)`, `check (chapter_number > 0)`, `title`, `content_markdown`, `summary`, `word_count`, `published_at`.
- **`public.story_companions`:** Linked 1:1 via `story_id -> stories.id on delete cascade`; stores spoiler-gated Story Guide JSONB (`data`).
- **User Reader State Tables:** `reading_progress`, `bookmarks`, `reading_activity_daily`, `chapter_reads`, and `reader_preferences` (all RLS-protected per `auth.uid()`).

### 1.2 Why Zero Schema Changes Are Required
**Verdict: Existing schema is sufficient. No database migration was created.**
- **Sacred Timeline vs. AU separation:** Reader UI presents finished books uniformly while continuity categories (`SACRED-TIMELINE` vs. `AU`), canon-pack references, and timeline placement reside cleanly in `STORY_METADATA.md` / `STORY_BIBLE.md` inside `story-workspace/`.
- **Dynamic reader rendering:** `src/lib/reader/blocks.ts` (`parseChapterMarkdown`) parses speaker labels dynamically without hardcoded cast names; `src/lib/reader/companion.ts` (`filterCompanionForChapter`) scopes Story Guide entities strictly per `story_id`.
- **Publishing flow:** Greg ingests finished stories server-side out-of-band via `@supabase/supabase-js` (`service_role` never exposed to browser or stored in repo files), setting `publication_status`, `published_at`, ordered `chapters`, and `story_companions`. Historical migration `20261213000003_populate_chapter_summaries.sql` remains safely untouched and idempotent (`0` rows touched when removed slugs do not exist).

---

## 2. Outdated Story Deletions Verified in Supabase

Both retired stories were verified by exact UUID + `slug` and deleted in FK-safe dependency order (`bookmarks`, `reading_progress`, `chapter_reads`, `reading_activity_daily`, `story_companions`, `chapters`, then `stories`) with zero truncation or broad queries:

| Story Slug | Exact UUID Removed | Chapters Deleted | Companion Rows Deleted | Reader State Rows Deleted | Local Workspace Action |
| :--- | :--- | :---: | :---: | :---: | :--- |
| **`december-at-the-yuu-household`** | `fafe8ec1-b5c7-46e3-ac86-e1dd2f1b4831` | `32` | `1` | `1` `reading_progress`, `1` `reading_activity_daily`, `1` `chapter_reads`, `0` `bookmarks` | Removed `universes/december-at-the-yuu-household/` *(and owner-deleted `archive/` kept removed)* |
| **`ito-college`** | `55498714-4e37-443c-b94a-8812bd9aba09` | `33` | `1` | `1` `reading_progress`, `0` `reading_activity_daily`, `0` `chapter_reads`, `0` `bookmarks` | Removed `universes/ito-college/` and `tests/unit/ito-college-companion.test.ts` directly without archiving per owner directive |

---

## 3. Post-Consolidation Live Database State (`vgsrlpbheqhlvblaclmh`)

### 3.1 Table Totals & Residual Check
- `stories`: **`6`** (`december-at-the-yuu-household` present: `false`; `ito-college` present: `false`)
- `chapters`: **`131`** (`0` orphaned chapters; sequential `1..N` verified per story)
- `story_companions`: **`6`**
- `reading_progress`: **`4`** (surviving user progress on remaining stories preserved)
- `bookmarks`: **`0`**
- `reading_activity_daily`: **`2`**
- `chapter_reads`: **`4`**
- `reader_preferences`: **`1`** (intact)

### 3.2 Surviving Published Stories Verified in Live DB

| Slug | Title | Chapters (`seqOk`) | DB Words | Summaries | Companion |
| :--- | :--- | :---: | :---: | :---: | :---: |
| `hogwarts-other-side-great-hall-book-1` | *Hogwarts: The Other Side of the Great Hall, Book 1: The First Years* | `18` (`true`) | `46,432` | `18 / 18` | Yes (`29` chars) |
| `hogwarts-other-side-great-hall-book-2` | *Hogwarts: The Other Side of the Great Hall, Book 2: The Chamber Beneath the Castle* | `18` (`true`) | `45,379` | `18 / 18` | Yes (`42` chars) |
| `hogwarts-other-side-great-hall-book-3` | *Hogwarts: The Other Side of the Great Hall, Book 3: Shadows of Azkaban* | `18` (`true`) | `45,758` | `18 / 18` | Yes (`45` chars) |
| `resident-evil-the-last-days` | *Resident Evil: The Last Days* | `21` (`true`) | `86,381` | `21 / 21` | Yes (`31` chars) |
| `the-four-crowns` | *The Four Crowns* | `32` (`true`) | `130,793` | `32 / 32` | Yes (`30` chars) |
| `the-sprite-a-world-divided` | *The Sprite: A World Divided* | `24` (`true`) | `85,259` | `24 / 24` | Yes (`28` chars) |
| **Total** | — | **`131`** | **`440,002`** | **`131 / 131`** | **`6 / 6`** |

---

## 4. Security & Validation Results

- **Anon RLS Enforcement:** Verified `0` rows returned via `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` across all 8 public tables (`stories`, `chapters`, `story_companions`, `reading_progress`, `bookmarks`, `reading_activity_daily`, `chapter_reads`, `reader_preferences`).
- **Publishing Pipeline Readiness:** Updated `PUBLISHING_GUIDELINES.md` and `tests/unit/chapter-summaries.test.ts` (`131` chapters matching live DB).
- **Note on Integration Test File:** `tests/integration/rls-and-db.test.ts` (`4` tests) requires `SUPABASE_SECRET_KEY` and intentionally skips in default `npm test` runs to avoid creating/deleting synthetic users on production Supabase.
