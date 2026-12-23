# Story Universes & `STORY_METADATA.md` Convention

Every Fablefold story lives in its own independent production directory under `story-workspace/universes/<story-slug>/`.

No story is required to use any canon pack. A universe may belong to either:
1. **`SACRED-TIMELINE` (`main-canon`):** Follows the single authoritative Yuu Household timeline in Fukuoka, Japan (`canon-packs/yuu-household/`).
2. **`AU` (`standalone-au` / `standalone-original`):** An independent Alternate Universe (adapting canon-pack characters, blending packs, or creating an entirely original cast with `canon_packs: []`).

If an original cast created inside a universe folder is later reused across other stories, promote its baseline character profiles into a new folder under `story-workspace/canon-packs/<pack-name>/`.

---

## Standard Universe Directory Layout

```text
story-workspace/universes/<story-slug>/
├── STORY_METADATA.md          # Required: title, slug, statuses, continuity category, genres, synopsis
├── STORY-PRODUCTION-PLAN.md   # Private: Pass 1/2 production plan & Creative Director review record
├── STORY_BIBLE.md             # Private: premise, themes, tone, POV/tense, continuity/AU adaptations
├── WORLDBUILDING.md           # Private: setting geography, rules, institutions, daily details
├── TIMELINE.md                # Private: chronological ledger across chapters
├── STORY_OUTLINE.md           # Private: arc and chapter-by-chapter outline
├── CONTINUITY.md              # Private: running ledger of state, relationships, and world shifts
├── CLUE_LEDGER.md             # Private: Reader Attention Details, clues, confirmed plans & speculative opportunities
├── characters/                # Private: local character profiles (or CHARACTERS.md)
└── chapters/                  # Reader-facing finished Markdown chapters (01-slug.md, 02-slug.md, ...)
```

For confirmed multi-story series, multi-season/campaign projects, or shared AU universes, maintain an optional private `UNIVERSE_CONTINUITY.md` in the parent series/universe folder linking established canon, installment dependencies, and speculative opportunities across stories.

Only reader-facing metadata from `STORY_METADATA.md` (`title`, `slug`, `synopsis`, `genres`, `tags`, statuses), approved chapter Markdown + `CHAPTER_SUMMARIES.json`, and strictly chapter-gated `COMPANION_DATA.json` are ever eligible for publication into Supabase. Never publish `STORY-PRODUCTION-PLAN.md`, `CLUE_LEDGER.md`, `UNIVERSE_CONTINUITY.md`, or other private production documents.

---

## `STORY_METADATA.md` Convention

Every story universe must contain a `STORY_METADATA.md` file using YAML frontmatter followed by a concise reader-facing synopsis.

### Field Definitions

| Field | Required | Allowed Values / Format | Description |
|---|---|---|---|
| `title` | Yes | String | Public reader-facing story title |
| `slug` | Yes | Lowercase kebab-case (`a-z`, `0-9`, `-`) | Unique URL slug matching the universe folder name and Supabase `stories.slug` |
| `publication_status` | Yes | `draft` \| `published` \| `archived` | Publishing visibility gate (`draft` is never shown in the reader) |
| `completion_status` | Yes | `ongoing` \| `completed` \| `hiatus` | Editorial completion state |
| `canon_packs` | Yes | Array of canon-pack folder names, or `[]` | Optional canon packs referenced (e.g. `[]`, `["yuu-household"]`, or multiple packs) |
| `original_cast` | Yes | `true` \| `false` | `true` if the story creates original characters (either standalone or alongside a canon pack); `false` if using imported canon pack(s) only |
| `cast_mode` | Yes | `standalone-original` \| `canon-pack` \| `hybrid` \| `multi-pack` | Declares how the story assembles its cast |
| `genres` | Yes | Non-empty string array | Primary/display genres shown in Fablefold |
| `primary_genre` | Recommended | String | Authoritative Layer 2 primary genre module for production |
| `secondary_genres` | Recommended | String array or `[]` | Supporting Layer 2 genre modules blended into the story |
| `slice_of_life_mode` | Conditional | `daily-chronicle` \| `narrative` \| `combined` \| `n/a` | Required when Slice of Life is primary or secondary |
| `tags` | No | String array | Descriptive reader-facing tags (avoid plot spoilers) |
| `cover_url` | No | HTTPS URL or `null` | Optional cover artwork URL |
| `pov_and_tense` | Yes | String | Production guide (e.g. `Third-person limited, past tense`) |
| `dialogue_style` | Yes | `literary-prose` \| `speaker-labeled` \| `mixed` | Matches formatting rules in `WRITING_STANDARDS.md` |
| `planned_chapters` | No | Integer or `unspecified` | Planning estimate only (**never** a hard cap; do not substitute for manuscript length) |
| `narrative_scale` | Recommended | `short-story` \| `extended-short-story` \| `novella` \| `standard-novel` \| `long-form-novel` \| `multi-part-novel` \| `multi-season` \| `multi-campaign` \| `ongoing-universe` | Descriptive narrative scope classification (never a rigid word-count bracket) |
| `estimated_word_count` | No | String range (e.g. `"50000-65000"`) or `unspecified` | Approximate planning reference only (**never** a hard cap or floor) |
| `estimated_reading_time` | No | String (e.g. `"~3.3-5.4 hours"`) or `unspecified` | Approximate total reading time (~200–250 wpm planning assumption) |
| `continuity_category` | Yes | `SACRED-TIMELINE` \| `AU` | Explicitly places the story on the Sacred Timeline or in an independent Alternate Universe |
| `continuity_track` | Yes | `main-canon` \| `standalone-au` \| `standalone-original` | Distinguishes Sacred Timeline stories (`main-canon`) from independent AUs |
| `continuation_intent` | Recommended | `sacred-timeline` \| `existing-au` \| `new-au` \| `standalone` | Clarifies whether the story continues an AU, launches a reusable AU, or is standalone with no intended sequel |
| `story_expansion_plan` | Recommended | `standalone` \| `standalone-with-potential` \| `first-installment` \| `series-installment` \| `shared-universe` \| `multi-season-campaign` | Six-level Story Expansion Plan classification (see [`CONTINUITY_RULES.md`](../production-guidelines/CONTINUITY_RULES.md)) |
| `series_or_universe_id` | No | Lowercase kebab-case slug or `null` | Shared identifier connecting confirmed sequels, seasons, campaigns, or same-universe stories |
| `langley_form` | Recommended | `droid` \| `human-au` \| `omitted` \| `not-applicable` | Physical interpretation for Langley Verica (`L.A.N.G.L.E.Y.`); must be `droid` on `SACRED-TIMELINE` |
| `timeline_placement` | No | String (e.g. `childhood`, `late-2026-december`, `post-2026`) | Explicit chronological placement for `SACRED-TIMELINE` or AU era anchor |
| `shared_continuity_with` | No | Array of story slugs or `[]` | Only populated for intentional sequels, series, or shared-universe installments |

### Copy-Ready Template (`STORY_METADATA.md`)

```markdown
---
title: "Example Story Title"
slug: "example-story-title"
publication_status: "draft"
completion_status: "ongoing"
canon_packs: []
original_cast: true
cast_mode: "standalone-original"
genres:
  - "Mystery"
  - "Horror"
primary_genre: "Horror"
secondary_genres:
  - "Mystery"
slice_of_life_mode: "n/a"
tags:
  - "slow-burn"
  - "coastal"
cover_url: null
pov_and_tense: "Third-person limited, past tense"
dialogue_style: "speaker-labeled"
planned_chapters: unspecified
narrative_scale: "standard-novel"
estimated_word_count: "unspecified"
estimated_reading_time: "unspecified"
continuity_category: "AU"
continuity_track: "standalone-original"
continuation_intent: "standalone"
story_expansion_plan: "standalone"
series_or_universe_id: null
langley_form: "not-applicable"
shared_continuity_with: []
---

## Reader Synopsis

Write a concise, spoiler-free synopsis here (2 to 4 sentences). This text is reader-facing and maps to `stories.synopsis` upon publication.

## Production Notes (Never Publish)

- Tone and thematic focus:
- Canon pack integration or AU notes (if applicable):
- Core setting summary:
```
