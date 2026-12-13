# Story Universes & `STORY_METADATA.md` Convention

Every Fablefold story lives in its own independent production directory under `story-workspace/universes/<story-slug>/`.

No story is required to use any canon pack. A universe may:
- Run as a completely standalone story with an original cast.
- Create a brand-new original household or ensemble inside its own folder.
- Opt into a single canon pack (for example, `yuu-household`), with or without additional original characters.
- Combine multiple canon packs inside one crossover universe.

If an original cast created inside a universe folder is later reused across other stories, promote its baseline character profiles into a new folder under `story-workspace/canon-packs/<pack-name>/`.

---

## Standard Universe Directory Layout

```text
story-workspace/universes/<story-slug>/
├── STORY_METADATA.md      # Required: title, slug, statuses, canon packs, cast mode, genres, synopsis
├── STORY_BIBLE.md         # Premise, themes, tone, POV/tense, local canon rules or AU notes
├── WORLDBUILDING.md       # Setting geography, rules, institutions, daily details
├── TIMELINE.md            # Chronological tracker across chapters
├── OUTLINE.md             # Arc and chapter-by-chapter beats
├── CONTINUITY_LOG.md      # Running chapter-by-chapter ledger of state, secrets, and shifts
├── characters/            # Local character profiles (original cast and/or story-specific adaptations)
└── chapters/              # Finished chapter Markdown files (01-slug.md, 02-slug.md, ...)
```

Only reader-facing metadata from `STORY_METADATA.md` and approved files from `chapters/` are ever eligible for publication into Supabase.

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
| `genres` | Yes | Non-empty string array | Primary genres displayed in Fablefold |
| `tags` | No | String array | Descriptive reader-facing tags (avoid plot spoilers) |
| `cover_url` | No | HTTPS URL or `null` | Optional cover artwork URL |
| `pov_and_tense` | Yes | String | Production guide (e.g. `Third-person limited, past tense`) |
| `dialogue_style` | Yes | `literary-prose` \| `speaker-labeled` \| `mixed` | Matches formatting rules in `WRITING_STANDARDS.md` |
| `planned_chapters` | No | Integer or `unspecified` | Estimated chapter count for pacing |
| `continuity_track` | No | `main-canon` \| `standalone-au` | Distinguishes shared main-canon timeline stories from standalone AU/crossover worlds |
| `canon_era` | No | String (e.g. `childhood`, `high-school`, `college-young-adulthood`, `adulthood`) | Era anchor for `main-canon` stories |
| `shared_continuity_with` | No | Array of story slugs or `[]` | Only populated for intentional sequels or direct companion stories |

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
  - "Literary Fiction"
  - "Mystery"
tags:
  - "slow-burn"
  - "coastal"
cover_url: null
pov_and_tense: "Third-person limited, past tense"
dialogue_style: "literary-prose"
planned_chapters: 12
continuity_track: "standalone-au"
shared_continuity_with: []
---

## Reader Synopsis

Write a concise, spoiler-free synopsis here (2 to 4 sentences). This text is reader-facing and maps to `stories.synopsis` upon publication.

## Production Notes (Never Publish)

- Tone and thematic focus:
- Canon pack integration or AU notes (if applicable):
- Core setting summary:
```
