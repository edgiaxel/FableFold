# Fablefold Database Schema

Database engine: Supabase PostgreSQL (`public` schema).

Schema changes are managed strictly via SQL migrations under `supabase/migrations/`.

---

## 1. Entity Overview

1. `stories`: Reader-facing story metadata, genres, tags, publication status, and completion status.
2. `chapters`: Ordered chapter Markdown content belonging to a story.
3. `reading_progress`: One persistent reading-location record per `(user_id, story_id)` storing `chapter_id`, `block_index`, proportional `position_offset`, and `chapter_progress`.
4. `bookmarks`: Saved passage bookmarks per `(user_id, story_id, chapter_id)` with `block_index`, `position_offset`, `excerpt`, and optional personal `note`.
5. `reader_preferences`: Persistent per-user typography, width, reading mode (`classic` / `immersive`), page style (`scroll` / `book`), atmosphere intensity (`off` / `subtle` / `full`), auto-scroll settings, and theme settings.
6. `story_companions`: Optional per-story structured JSON (`guideConfig`, `map` with optional `levels`/`rooms`, `characters`, `relationships`, `codex`, `timeline`) with chapter unlock gates for the spoiler-free Story Guide and Story Atlas (`/stories/[slug]/guide`).
7. `reading_activity_daily`: Aggregated per-user, per-story, per-day active reading seconds, session counts, and 24-hour distribution (`hourly_seconds[24]`).
8. `chapter_reads`: Per-user, per-chapter active reading seconds, maximum progress reached, and completion timestamp (`completed_at`).

Internal story outlines, character bibles, or AI production artifacts are never stored in these reader-facing tables.

---

## 2. Table Definitions

### `public.stories`

| Column | Type | Constraints | Notes |
|---|---|---|---|
| `id` | `uuid` | `PRIMARY KEY DEFAULT gen_random_uuid()` | Story identifier |
| `title` | `text` | `NOT NULL` | Display title |
| `slug` | `text` | `NOT NULL UNIQUE` | URL slug (`/stories/[slug]`) |
| `synopsis` | `text` | `NOT NULL DEFAULT ''` | Public story summary |
| `cover_url` | `text` | `NULL` | Optional HTTPS cover artwork URL |
| `genres` | `text[]` | `NOT NULL DEFAULT '{}'` | Genre list |
| `tags` | `text[]` | `NOT NULL DEFAULT '{}'` | Arbitrary tag list |
| `publication_status` | `text` | `NOT NULL DEFAULT 'draft' CHECK (in ('draft','published','archived'))` | Only `'published'` is exposed to readers |
| `completion_status` | `text` | `NOT NULL DEFAULT 'ongoing' CHECK (in ('ongoing','completed','hiatus'))` | Editorial completion status |
| `created_at` | `timestamptz` | `NOT NULL DEFAULT now()` | Creation timestamp |
| `published_at` | `timestamptz` | `NULL` | Publication timestamp |
| `updated_at` | `timestamptz` | `NOT NULL DEFAULT now()` | Maintained by `set_updated_at()` trigger |

### `public.chapters`

| Column | Type | Constraints | Notes |
|---|---|---|---|
| `id` | `uuid` | `PRIMARY KEY DEFAULT gen_random_uuid()` | Chapter identifier |
| `story_id` | `uuid` | `NOT NULL REFERENCES public.stories(id) ON DELETE CASCADE` | Parent story |
| `chapter_number` | `integer` | `NOT NULL CHECK (chapter_number > 0)` | 1-based chapter sequence |
| `title` | `text` | `NOT NULL` | Chapter title |
| `content_markdown` | `text` | `NOT NULL` | Untrusted Markdown prose |
| `summary` | `text` | `NULL CHECK (summary IS NULL OR char_length(summary) <= 4000)` | Optional spoiler-collapsed neutral narrator recap |
| `word_count` | `integer` | `NOT NULL DEFAULT 0 CHECK (word_count >= 0)` | Word count for reading time estimate |
| `published_at` | `timestamptz` | `NULL` | Non-null indicates chapter is published |
| `created_at` | `timestamptz` | `NOT NULL DEFAULT now()` | Creation timestamp |
| `updated_at` | `timestamptz` | `NOT NULL DEFAULT now()` | Maintained by `set_updated_at()` trigger |

Additional constraints:
- `UNIQUE (story_id, chapter_number)`
- `UNIQUE (story_id, id)` (supports composite foreign key validation from `reading_progress` and `bookmarks` so a progress/bookmark row can never pair a `chapter_id` with a different `story_id`).

### `public.reading_progress`

| Column | Type | Constraints | Notes |
|---|---|---|---|
| `id` | `uuid` | `PRIMARY KEY DEFAULT gen_random_uuid()` | Record identifier |
| `user_id` | `uuid` | `NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE` | Owner user ID |
| `story_id` | `uuid` | `NOT NULL REFERENCES public.stories(id) ON DELETE CASCADE` | Story reference |
| `chapter_id` | `uuid` | `NOT NULL` | Current chapter reference |
| `block_index` | `integer` | `NOT NULL DEFAULT 0 CHECK (block_index >= 0)` | Stable zero-based Markdown block index |
| `position_offset` | `numeric(6,4)` | `NOT NULL DEFAULT 0 CHECK (0 <= position_offset <= 1)` | Fractional offset within target block |
| `chapter_progress` | `numeric(6,4)` | `NOT NULL DEFAULT 0 CHECK (0 <= chapter_progress <= 1)` | Overall chapter completion ratio |
| `updated_at` | `timestamptz` | `NOT NULL DEFAULT now()` | Maintained by `set_updated_at()` trigger |

Additional constraints:
- `UNIQUE (user_id, story_id)`
- `FOREIGN KEY (story_id, chapter_id) REFERENCES public.chapters(story_id, id) ON DELETE CASCADE`

### `public.bookmarks`

| Column | Type | Constraints | Notes |
|---|---|---|---|
| `id` | `uuid` | `PRIMARY KEY DEFAULT gen_random_uuid()` | Bookmark identifier |
| `user_id` | `uuid` | `NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE` | Owner user ID |
| `story_id` | `uuid` | `NOT NULL REFERENCES public.stories(id) ON DELETE CASCADE` | Story reference |
| `chapter_id` | `uuid` | `NOT NULL` | Chapter reference |
| `block_index` | `integer` | `NOT NULL DEFAULT 0 CHECK (block_index >= 0)` | Saved block index |
| `position_offset` | `numeric(6,4)` | `NOT NULL DEFAULT 0 CHECK (0 <= position_offset <= 1)` | Offset inside block |
| `excerpt` | `text` | `NOT NULL DEFAULT ''` | Plain-text passage preview |
| `note` | `text` | `NULL` | Optional personal reader note |
| `created_at` | `timestamptz` | `NOT NULL DEFAULT now()` | Creation timestamp |

Additional constraint:
- `FOREIGN KEY (story_id, chapter_id) REFERENCES public.chapters(story_id, id) ON DELETE CASCADE`

### `public.reader_preferences`

| Column | Type | Constraints | Notes |
|---|---|---|---|
| `user_id` | `uuid` | `PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE` | Owner user ID |
| `theme` | `text` | `NOT NULL DEFAULT 'light' CHECK (in ('light','dark','sepia'))` | Appearance mode |
| `font_family` | `text` | `NOT NULL DEFAULT 'serif' CHECK (in ('serif','sans','dyslexic'))` | Reader font |
| `font_size` | `integer` | `NOT NULL DEFAULT 18 CHECK (between 14 and 28)` | Font size in px |
| `font_weight` | `text` | `NOT NULL DEFAULT 'regular' CHECK (in ('regular','medium'))` | Font weight |
| `line_height` | `text` | `NOT NULL DEFAULT 'comfortable' CHECK (in ('compact','comfortable','relaxed'))` | Line height preset |
| `letter_spacing` | `numeric(4,3)` | `NOT NULL DEFAULT 0 CHECK (between -0.02 and 0.12)` | Letter spacing in em |
| `text_align` | `text` | `NOT NULL DEFAULT 'left' CHECK (in ('left','justify'))` | Text alignment |
| `reading_width` | `text` | `NOT NULL DEFAULT 'normal' CHECK (in ('narrow','normal','wide','full'))` | Reading column width |
| `reading_mode` | `text` | `NOT NULL DEFAULT 'classic' CHECK (in ('classic','immersive'))` | Classic vs. Immersive scroll mode |
| `page_style` | `text` | `NOT NULL DEFAULT 'scroll' CHECK (in ('scroll','book'))` | Scroll vs. Book Pages paginated layout |
| `atmosphere_intensity` | `text` | `NOT NULL DEFAULT 'full' CHECK (in ('off','subtle','full'))` | Immersive atmosphere & effects intensity |
| `auto_scroll_wpm` | `integer` | `NOT NULL DEFAULT 220 CHECK (between 100 and 420)` | Target hands-free auto-scroll WPM |
| `auto_scroll_adaptive` | `boolean` | `NOT NULL DEFAULT true` | Adaptive WPM pacing & behavioral nudges |
| `auto_open_summary` | `boolean` | `NOT NULL DEFAULT true` | Auto-open Chapter Summary at chapter end |
| `auto_advance_chapter` | `boolean` | `NOT NULL DEFAULT true` | Auto-advance countdown to next chapter |
| `updated_at` | `timestamptz` | `NOT NULL DEFAULT now()` | Maintained by `set_updated_at()` trigger |

### `public.story_companions`

| Column | Type | Constraints | Notes |
|---|---|---|---|
| `story_id` | `uuid` | `PRIMARY KEY REFERENCES public.stories(id) ON DELETE CASCADE` | Parent story |
| `data` | `jsonb` | `NOT NULL DEFAULT '{}'::jsonb` | Interactive map, cast graph, and codex gated by `unlockChapter` |
| `updated_at` | `timestamptz` | `NOT NULL DEFAULT now()` | Maintained by `set_updated_at()` trigger |

### `public.reading_activity_daily`

| Column | Type | Constraints | Notes |
|---|---|---|---|
| `id` | `uuid` | `PRIMARY KEY DEFAULT gen_random_uuid()` | Record identifier |
| `user_id` | `uuid` | `NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE` | Owner user ID |
| `story_id` | `uuid` | `NOT NULL REFERENCES public.stories(id) ON DELETE CASCADE` | Story reference |
| `activity_date` | `date` | `NOT NULL` | Reader local calendar date (`YYYY-MM-DD`) |
| `active_seconds` | `integer` | `NOT NULL DEFAULT 0 CHECK (active_seconds >= 0)` | Idle-filtered active reading seconds |
| `sessions_count` | `integer` | `NOT NULL DEFAULT 0 CHECK (sessions_count >= 0)` | Active sessions recorded that day |
| `hourly_seconds` | `integer[]` | `NOT NULL DEFAULT array_fill(0, array[24])` | 24-bucket hourly reading distribution |
| `updated_at` | `timestamptz` | `NOT NULL DEFAULT now()` | Maintained by `set_updated_at()` trigger |

Additional constraint:
- `UNIQUE (user_id, story_id, activity_date)`

### `public.chapter_reads`

| Column | Type | Constraints | Notes |
|---|---|---|---|
| `user_id` | `uuid` | `NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE` | Owner user ID |
| `story_id` | `uuid` | `NOT NULL REFERENCES public.stories(id) ON DELETE CASCADE` | Story reference |
| `chapter_id` | `uuid` | `NOT NULL` | Chapter reference |
| `active_seconds` | `integer` | `NOT NULL DEFAULT 0 CHECK (active_seconds >= 0)` | Active seconds spent in chapter |
| `max_progress` | `numeric(6,4)` | `NOT NULL DEFAULT 0 CHECK (0 <= max_progress <= 1)` | Highest chapter completion ratio reached |
| `completed_at` | `timestamptz` | `NULL` | Timestamp when `max_progress >= 0.9` was first reached |
| `first_read_at` | `timestamptz` | `NOT NULL DEFAULT now()` | First recorded read timestamp |
| `last_read_at` | `timestamptz` | `NOT NULL DEFAULT now()` | Most recent read timestamp |

Additional constraints:
- `PRIMARY KEY (user_id, chapter_id)`
- `FOREIGN KEY (story_id, chapter_id) REFERENCES public.chapters(story_id, id) ON DELETE CASCADE`

Atomic updates run through the `security invoker` RPC `public.record_reading_activity(...)`.

---

## 3. Row Level Security (RLS)

RLS is enabled on all tables, with zero policies granted to `anon`:

- `stories`: `authenticated` users may `SELECT` only rows where `publication_status = 'published'`.
- `chapters`: `authenticated` users may `SELECT` only rows where `published_at IS NOT NULL` and the parent story has `publication_status = 'published'`.
- `reading_progress`: `authenticated` users may `SELECT`, `INSERT`, `UPDATE`, `DELETE` only rows where `(select auth.uid()) = user_id` (using PostgreSQL `InitPlan` optimization), and writes additionally verify the target `(story_id, chapter_id)` belongs to a published chapter of a published story.
- `bookmarks`: `authenticated` users may `SELECT`, `INSERT`, `UPDATE`, `DELETE` only rows where `(select auth.uid()) = user_id`, and writes verify the target chapter is published.
- `reader_preferences`: `authenticated` users may `SELECT`, `INSERT`, `UPDATE`, `DELETE` only rows where `(select auth.uid()) = user_id`.
- `story_companions`: `authenticated` users may `SELECT` only rows belonging to a story where `publication_status = 'published'`.
- `reading_activity_daily`: `authenticated` users may `SELECT`, `INSERT`, `UPDATE`, `DELETE` only rows where `(select auth.uid()) = user_id`, and writes verify the target story is published.
- `chapter_reads`: `authenticated` users may `SELECT`, `INSERT`, `UPDATE`, `DELETE` only rows where `(select auth.uid()) = user_id`, and writes verify the target chapter is published.

Writes into `stories`, `chapters`, and `story_companions` happen out-of-band via an external publishing pipeline using server-side credentials (outside this web application).

---

## 4. Migration Workflow

1. Create new migrations under `supabase/migrations/`.
2. Preview changes: `supabase db push --linked --dry-run`
3. Apply to linked project: `supabase db push --linked`
4. Regenerate TypeScript schema types: `supabase gen types typescript --linked --schema public`
