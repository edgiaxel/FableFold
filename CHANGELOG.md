# Changelog

All notable changes to Fablefold are documented in this file.

## [Unreleased]

### Added
- **Story manuscript, *ONE WARFARE: The Broken Shield*, Campaign II** (`story-workspace/universes/one-warfare-the-broken-shield/`): 24 chapters, about 54,200 words, with chapter summaries, a chapter-gated Story Guide and a unit test. Published to Supabase.
- **Story manuscript, *ONE WARFARE: No Safe Horizon*, Campaign III** (`story-workspace/universes/one-warfare-no-safe-horizon/`): 25 chapters, about 57,500 words, with chapter summaries, a chapter-gated Story Guide and a unit test. Published to Supabase.

## [0.5.2] - 2026-12-23

### Added
- **Story manuscript, *Tokyo Ghoul: The Ghoul Society, Book One: The Cold Room*** (`story-workspace/universes/tokyo-ghoul-the-ghoul-society-book-1/`): 26 chapters, about 94,900 words, with chapter summaries, a chapter-gated Story Guide and a unit test. Published to Supabase.

## [0.5.1] - 2026-12-22

### Changed
- **Story Scope, Reading Experience & Franchise Planning Revision (`story-workspace/production-guidelines/` & `story-workspace/universes/README.md`)**:
  - Updated [`CREATIVE_DIRECTOR_PROMPT_TEMPLATE.md`](./story-workspace/production-guidelines/CREATIVE_DIRECTOR_PROMPT_TEMPLATE.md) to add a mandatory **Stage 1 pre-blueprint, spoiler-free scope consultation** evaluating descriptive narrative scale, expected reading experience (~200–250 wpm reading-time reference table), long-term story potential, and narrative closure—with concise recommendation-first rules and skip/delegation conditions so users are never over-questioned.
  - Updated [`STORY_CREATION_WORKFLOW.md`](./story-workspace/production-guidelines/STORY_CREATION_WORKFLOW.md) to formalize Stages 1–5 (Stage 1 Premise & Scope Consultation -> Stage 2 Creative Blueprint & Pass 1 Prompt -> Stage 3 Greg Production Planning [Pass 1 STOP] -> Stage 4 Creative Director Review & Approval [Pass 2] -> Stage 5 Greg Execution) while preserving the Two-Pass Greg workflow and spoiler-blind protection.
  - Updated [`STORY_PRODUCTION_PROMPT_TEMPLATE.md`](./story-workspace/production-guidelines/STORY_PRODUCTION_PROMPT_TEMPLATE.md) to include agreed narrative scale, reading time, chapter-length distribution, Story Expansion Plan, confirmed vs. speculative continuity plans, Greg's Pass 1 scope-vs-outline alignment check, updated 13-section `STORY-PRODUCTION-PLAN.md` schema, and Pass 2 non-compression / reading-experience QA instructions.
  - Expanded [`UNIVERSAL_STORYTELLING_STANDARDS.md`](./story-workspace/production-guidelines/UNIVERSAL_STORYTELLING_STANDARDS.md) §7–8 with descriptive narrative-scale classifications, approximate reading-time reference table (`15,000`–`150,000` words), and chapter-level planning rules without reintroducing arbitrary hard caps.
  - Expanded [`CONTINUITY_RULES.md`](./story-workspace/production-guidelines/CONTINUITY_RULES.md) §6 and [`CLUE_AND_CONTINUITY_LEDGER_TEMPLATE.md`](./story-workspace/production-guidelines/CLUE_AND_CONTINUITY_LEDGER_TEMPLATE.md) §4 with the 6-level Story Expansion Plan, strict separation of `CONFIRMED CANON`, `PLANNED DEVELOPMENT` (confirmed continuations), and `SPECULATIVE OPPORTUNITY` (optional future ideas), standalone closure rules, and optional universe-level `UNIVERSE_CONTINUITY.md` retrieval for connected series/universes.
  - Synced [`universes/README.md`](./story-workspace/universes/README.md) (added optional scope/expansion metadata fields), [`PUBLISHING_GUIDELINES.md`](./story-workspace/production-guidelines/PUBLISHING_GUIDELINES.md), [`production-guidelines/README.md`](./story-workspace/production-guidelines/README.md), [`story-workspace/README.md`](./story-workspace/README.md), [`WRITING_STANDARDS.md`](./story-workspace/production-guidelines/WRITING_STANDARDS.md), [`CHARACTER_DESIGN_GUIDELINES.md`](./story-workspace/production-guidelines/CHARACTER_DESIGN_GUIDELINES.md), and [`genres/HISTORICAL_FICTION.md`](./story-workspace/production-guidelines/genres/HISTORICAL_FICTION.md).

## [0.5.0] - 2026-12-21

### Changed
- **Three-Layer, Genre-Aware Storytelling & Production Framework (`story-workspace/production-guidelines/`)**:
  - Added [`production-guidelines/README.md`](./story-workspace/production-guidelines/README.md) with a single-source-of-truth map across Layers 1, 2, and 3.
  - Added [`UNIVERSAL_STORYTELLING_STANDARDS.md`](./story-workspace/production-guidelines/UNIVERSAL_STORYTELLING_STANDARDS.md) (Layer 1): clear narrative direction, default `Ease In -> Develop -> Ease Out` three-stage flow, chronology/5W1H discipline, flexible story structures, and removal of all universal chapter word-count (retired ~2,000 / 1,500–2,500 rule), chapter-count, scene-count, and arc-count restrictions.
  - Added [`genres/`](./story-workspace/production-guidelines/genres/README.md) (Layer 2) with 10 modular genre guides (`SLICE_OF_LIFE.md` with `Daily Chronicle` and `Narrative Slice of Life` modes, `HORROR.md` with the Independent Threat Principle, `MYSTERY_THRILLER.md`, `ACTION_ADVENTURE.md`, `FANTASY.md`, `SCIFI_CYBERPUNK.md`, `MILITARY_WAR.md`, `HISTORICAL_FICTION.md`, `ROMANCE_DRAMA.md`, `COMEDY.md`) and a shared readability rule across Action, Fantasy, Sci-Fi, and Military.
  - Added [`CREATIVE_DIRECTOR_PROMPT_TEMPLATE.md`](./story-workspace/production-guidelines/CREATIVE_DIRECTOR_PROMPT_TEMPLATE.md) (User -> ChatGPT intake with 11 partial-input fields, explicit Creative Director role, spoiler-blind protection) and [`CLUE_AND_CONTINUITY_LEDGER_TEMPLATE.md`](./story-workspace/production-guidelines/CLUE_AND_CONTINUITY_LEDGER_TEMPLATE.md) (private clue/attention details ledger, timeline ledger, and optional future expansion seeds).
  - Revised `STORY_CREATION_WORKFLOW.md`, `STORY_PRODUCTION_PROMPT_TEMPLATE.md` (clean Pass 1 planning / `STORY-PRODUCTION-PLAN.md` schema / Pass 2 Outcomes A–C, removing 1,000+ duplicated lines and stray `yuu house` prefix), `WRITING_STANDARDS.md` (genre-appropriate prose, contextual vocabulary, no rigid 50/50 dialogue or word-count caps, Reader Attention Details, preserved parser/security rules), `CHARACTER_DESIGN_GUIDELINES.md` (configurable AU relationships, retained/modified/discarded declaration, no forced 12/13 plot mechanics), `CONTINUITY_RULES.md` (4 story classifications inside 2 top-level categories, optional future expansion policy), `IMMERSIVE_COMPONENTS.md`, `PUBLISHING_GUIDELINES.md`, `story-workspace/README.md`, and `story-workspace/universes/README.md`.
  - Preserved all existing published manuscripts, canon packs, application code, database schemas, and Supabase publishing workflows unmodified.

## [0.4.6] - 2026-12-16

### Added
- **Immersive Upgrade on *A House Full of December* (Completing All 15 Published Stories)**:
  - Upgraded `story-workspace/universes/a-house-full-of-december/COMPANION_DATA.json` (`Holiday Plan` 2-level `floorplan`, 7 rooms, 6 locations, `Household (15)`, `Traditions & Fleet`, `Dec 19-26 Log`, 12 timeline entries) and all `35` `fablefold-scene` directives across Chapters 1 to 12.
  - Extended `tests/unit/a-house-full-of-december.test.ts` to assert `floorplan` structure, timeline unlocks, and zero-spoiler scene `locationId` and `activeCharacters` references across all 12 chapters.

## [0.4.5] - 2026-12-16

### Added
- **Immersive Upgrade on *Hogwarts: The Other Side of the Great Hall* (Books 1 to 4)**:
  - Upgraded `book-01-first-years/COMPANION_DATA.json` (`Hogwarts & UK`, `First Years (29)`, `Houses & Clues`, `Year 1 Log`, 12 timeline entries) and all `77` `fablefold-scene` directives across Chapters 1 to 18.
  - Upgraded `book-02-chamber-beneath-castle/COMPANION_DATA.json` (`Castle & Track`, `Year 2 Cast`, `Clues & Lore`, `Year 2 Log`, rescaled `100x68` paths, 12 timeline entries) and all `66` `fablefold-scene` directives across Chapters 1 to 18.
  - Upgraded `book-03-shadows-of-azkaban/COMPANION_DATA.json` (`Castle & Village`, `Year 3 Cast`, `Dossiers & Lore`, `Year 3 Log`, rescaled `100x68` paths, 12 timeline entries) and all `80` `fablefold-scene` directives across Chapters 1 to 18.
  - Upgraded `book-04-tournament-year/COMPANION_DATA.json` (`Arena & Grounds`, `Year 4 Cast`, `Tasks & Badges`, `Tournament Log`, rescaled `100x68` paths, 14 timeline entries) and all `80` `fablefold-scene` directives across Chapters 1 to 20.
  - Extended `tests/unit/hogwarts-companion.test.ts` to cover Books 1 to 4 and assert strict chapter-gated scene `locationId` and `activeCharacters`.

## [0.4.4] - 2026-12-16

### Added
- **Immersive Upgrade on *Four Aprils at Seiryo*, *Below the White Meridian*, and *A Little Fright at Home***:
  - Upgraded `story-workspace/universes/four-aprils-at-seiryo/COMPANION_DATA.json` (`Fukuoka Atlas`, `Cast (34)`, `Notes & Circles`, `4-Year Arc`, chapter-gated `locationId` tracking across 34 characters, 20 timeline milestones) and all `144` `fablefold-scene` directives across Chapters 1 to 46 (including filling the missing directive in Ch 1 Section 2).
  - Upgraded `story-workspace/universes/below-the-white-meridian/COMPANION_DATA.json` (`Outpost Plan` 4-level architectural `floorplan`, 10 rooms, `Crew (13)`, `Logs & Seals`, `10-Day Log`, 9 timeline milestones) and all `53` `fablefold-scene` directives across Chapters 1 to 18.
  - Upgraded `story-workspace/universes/a-little-fright-at-home/COMPANION_DATA.json` (`Mansion Plan` 3-level architectural `floorplan`, 7 rooms, `Household (14)`, `Rules & Clues`, `Oct 31 Night`, 8 timeline entries) and all `16` `fablefold-scene` directives across Chapters 1 to 8.
  - Extended `tests/unit/four-aprils-at-seiryo.test.ts`, `tests/unit/below-the-white-meridian.test.ts`, and `tests/unit/a-little-fright-at-home.test.ts` to assert chapter-gated scene locations and active character sync across every chapter.

## [0.4.3] - 2026-12-15

### Added
- **Immersive Upgrade on *The Black Veil*, *The First Boxes*, and *Resident Evil: The Last Days***:
  - Upgraded `story-workspace/universes/the-black-veil/COMPANION_DATA.json` (`Birmingham Grid`, `Principals & CID`, `Case Dossiers`, `1921-1939 Case Log`, `25` character routes, `22` timeline entries) and all `88` `fablefold-scene` directives across Chapters 1 to 28.
  - Upgraded `story-workspace/universes/the-first-boxes/COMPANION_DATA.json` (`Move-In Map`, `Household & Kin`, `Boxes & Fleet`, `2026 Move-In Log`, scaled `100x68` coastlines, `16` character routes, `12` timeline entries) and all `31` `fablefold-scene` directives across Chapters 1 to 12.
  - Upgraded `story-workspace/universes/resident-evil-the-last-days/COMPANION_DATA.json` (`Arklay Map`, `Survivors`, `Field Notes`, `Outbreak Log`, scaled `100x68` paths, `31` character routes, `18` timeline entries) and all `100` `fablefold-scene` directives across Chapters 1 to 21.
  - Extended `tests/unit/the-black-veil.test.ts` and `tests/unit/the-first-boxes.test.ts`, and added `tests/unit/resident-evil-the-last-days.test.ts`.

## [0.4.2] - 2026-12-15

### Added
- **Immersive Upgrade on *The Sprite: A World Divided* and *The Hunger Game***:
  - Upgraded `story-workspace/universes/the-sprite-a-world-divided/COMPANION_DATA.json` with `guideConfig` (`Sprite Basin`, `Layers & Cast`, `Grid Intel`, `Collapse Log`), `map.mode: "world"`, three-tier `terrainPaths` scaled into `100x68`, chapter-gated `locationId` tracking for all 28 characters, a 20-entry Collapse Log timeline, and all 97 `fablefold-scene` directives across Chapters 1 to 24.
  - Upgraded `story-workspace/universes/the-hunger-game/COMPANION_DATA.json` with `guideConfig` (`Kuroshima Map`, `Contestants`, `Arena Intel`, `48-Hour Clock`), `map.mode: "location"`, scaled island `terrainPaths`, chapter-gated `locationId` tracking for all 12 contestants, a 15-entry 48-Hour Clock timeline, and all 69 `fablefold-scene` directives across Chapters 1 to 22.
  - Extended `tests/unit/the-sprite-companion.test.ts` and `tests/unit/the-hunger-game.test.ts` to validate every chapter scene's unlocked locations and active characters.

## [0.4.1] - 2026-12-15

### Added
- **Immersive Upgrade on *The Four Crowns***:
  - Upgraded `story-workspace/universes/the-four-crowns/COMPANION_DATA.json` with `guideConfig` (`Nacrean Chart`, `Admirals & Envoys`, `Fleets & Dossiers`, `Chronicle`), `map.mode: "sea"`, coastlines/Pearl Current scaled cleanly to the `100x68` viewport, chapter-gated `locationId` tracking for all 30 characters, and a 25-entry spoiler-gated Chronicle timeline across Chapters 1 to 32.
  - Upgraded all 137 `fablefold-scene` directives across Chapters 1 to 32 with maritime moods, atmospheres (`waterline`, `rain`, `thunderstorm`, `fog`, `snow`, `embers`, `sunlight`, `petals`, `sparkles`, `overcast`, `vignette`), tension levels, one-shot effects, live `locationId` sync, `activeCharacters`, and fleet `characterPositions`.
  - Extended `tests/unit/companion.test.ts` to verify all 32 chapters parse cleanly with strict spoiler-gated scene locations and characters.

## [0.4.0] - 2026-12-15

### Added
- **Dynamic Immersive Atmosphere Engine (`src/lib/reader/immersive.ts`, `src/components/reader/atmosphere-overlay.tsx`, `src/app/globals.css`)**:
  - Expanded `fablefold-scene` moods (`sad`, `melancholy`, `fun`, `joyful`, `cozy`, `eerie`, `dread`, `mystery`, `triumph`, `rain`), edge-framed `atmosphere` overlays (`rain`, `thunderstorm`, `sunlight`, `fog`, `waterline`, `flicker`, `snow`, `vignette`, `petals`, `sparkles`, `overcast`, `embers`, `confetti`), `tension` scaling (`0..3`), and one-shot cues (`glow`, `flicker`, `thunder`, `shiver`, `bloom`, `rumble`, `flash`).
  - Added `atmosphere_intensity` (`off` | `subtle` | `full`) user preference via migration `supabase/migrations/20261215000001_reader_atmosphere_intensity.sql` and Display Settings controls.
- **Dynamic Story Guide, Pannable Multi-Floor Maps & Dedicated Atlas Page (`src/lib/reader/companion.ts`, `src/components/reader/interactive-map-viewport.tsx`, `src/app/(library)/stories/[slug]/guide/page.tsx`)**:
  - Added story-defined `guideConfig` (custom tab labels & dynamic codex categories), multi-level `floorplan` support (`levels` + architectural `rooms` with doors/stairs), distinct vehicle/location glyphs, character map tokens with chapter-gated locations, and spoiler-free `timeline` tab.
  - Added touch/mouse pannable & zoomable `InteractiveMapViewport` with an in-reader **Expand map** modal, a dedicated `/stories/[slug]/guide` Story Atlas route strictly clamped to the reader's unlocked chapter progress, and **Follow Scene** auto-focus synced to scrolled `fablefold-scene` blocks (`locationId`, `floorId`, `activeCharacters`).
- **Pilot Upgrade on *The House on Cisitu Lama***:
  - Upgraded `story-workspace/universes/the-house-on-cisitu-lama/COMPANION_DATA.json` to a 3-level interactive House No. 19B floorplan (`Ground Floor`, `Upper Floor`, `Cisitu & Sump`) with custom horror categories (`Evidence`, `Anomalies`, `Rules & Terms`, `Archives`), character map placements, and a 14-entry spoiler-gated timeline.
  - Upgraded all 57 `fablefold-scene` directives across Chapters 1 to 20 with live atmosphere, tension, floor, location, and active-character cues.
- **Updated Authoring Guidelines & Tests**:
  - Updated `story-workspace/production-guidelines/IMMERSIVE_COMPONENTS.md`, `STORY_PRODUCTION_PROMPT_TEMPLATE.md`, `docs/ARCHITECTURE.md`, `docs/DATABASE.md`, and added `tests/unit/immersive-engine.test.ts`.

## [0.3.9] - 2026-12-14

### Added
- **Adaptive Hands-Free Auto-Scroll (`src/lib/reader/auto-scroll.ts`, `src/components/reader/auto-scroll-bar.tsx`, `ReaderView`)**:
  - Added WPM-driven per-block pacing (`100` to `420` WPM, default `220`) adapting smoothly across dialogue, headings, scene breaks, documents, diagrams, typography, and viewport sizes, plus Book Pages timed advance.
  - Added non-intrusive behavioral adaptation (nudging faster/slower from manual wheel/touch/arrow scrolls, 1.6s catch-up pause on scroll-up, touch-and-hold and `Space` micro-brakes, tab-away auto-pause, Wake Lock screen keep-awake, and idle-break guard).
  - Added end-of-chapter hands-free sequence: auto-opens `Chapter Summary` when enabled, pauses proportionally to summary length (min `5s`) with a cancellable countdown bar, and smoothly hands off auto-scroll into the next chapter.
  - Added database migration `supabase/migrations/20261214000001_reader_auto_scroll_preferences.sql` and settings UI in `PreferencesControls` + floating reader bar (`tests/unit/auto-scroll.test.ts`, `tests/unit/preferences.test.ts`).

## [0.3.8] - 2026-12-14

### Added
- **Blind-Release AU Novel (`below-the-white-meridian`, Chapters 1 to 18)**: Authored and published *Below the White Meridian* (`18` chapters, `28,121` words, `continuity_category: "AU"`, `publication_status: "published"`, `completion_status: "completed"`), featuring all thirteen household members (`Yuuna` through `Yuunagi` and `L.A.N.G.L.E.Y.`), complete with `CHAPTER_SUMMARIES.json`, chapter-gated `COMPANION_DATA.json`, private continuity logs, and unit validation tests (`tests/unit/below-the-white-meridian.test.ts`, `tests/unit/chapter-summaries.test.ts` updated to `203` published chapters).

## [0.3.7] - 2026-12-14

### Added
- **Completed AU Novel (`the-hunger-game`, Chapters 1 to 22)**: Completed and published the full 48-hour competition manuscript for *The Hunger Game: Twelve Women, One Survivor* (`22` chapters, `35,187` words, `continuity_category: "AU"`, `publication_status: "published"`, `completion_status: "completed"`), extending `CHAPTER_SUMMARIES.json`, chapter-gated `COMPANION_DATA.json`, private continuity/combat trackers, and unit test coverage (`tests/unit/the-hunger-game.test.ts`, `tests/unit/chapter-summaries.test.ts` updated to `185` published chapters).

## [0.3.6] - 2026-12-14

### Added
- **Initial Ongoing AU Publication (`the-hunger-game`, Chapters 1 to 3)**: Authored and published Chapters 1 through 3 of *The Hunger Game: Twelve Women, One Survivor* (`3` chapters, `5,562` words, `continuity_category: "AU"`, `publication_status: "published"`, `completion_status: "ongoing"`), complete with `CHAPTER_SUMMARIES.json`, chapter-gated `COMPANION_DATA.json`, private internal continuity/combat tracking, and unit validation tests (`tests/unit/the-hunger-game.test.ts`, `tests/unit/chapter-summaries.test.ts` updated to `166` published chapters).

## [0.3.5] - 2026-12-13

### Added
- **Third Published Sacred Timeline Novel (`a-little-fright-at-home`)**: Authored and published *A Little Fright at Home* (`8` chapters, `14,262` words, `SACRED-TIMELINE`, Saturday `2026-10-31` Halloween celebration before full settlement `HOME-0005`), complete with `CHAPTER_SUMMARIES.json`, chapter-gated `COMPANION_DATA.json`, `CONTINUITY_AND_QUALITY_REPORT.md`, and unit validation tests (`tests/unit/a-little-fright-at-home.test.ts`, `tests/unit/chapter-summaries.test.ts` updated to `163` published chapters).

### Changed
- **Sacred Timeline Canon Update (`v1.2.0` -> `v1.3.0`)**: Executed `CANON_TIMELINE_UPDATE_PROTOCOL.md` following Project Owner approval, inserting `HOME-0008` (`2026-10-31`, `EXACT`, `CONFIRMED`) chronologically before `HOME-0005` in `MASTER_EVENT_LEDGER.md` without modifying `HOME-0007`, and updating `MAIN_CANON_TIMELINE.md` and `CURRENT-TIMELINE-HANDOFF.md` (`v1.3.0`, `3` active published Sacred Timeline stories, chronological frontier `2026-12-26`).

## [0.3.4] - 2026-12-13

### Added
- **Second Published Sacred Timeline Novel (`the-first-boxes`)**: Authored and published *The First Boxes* (`12` chapters, `19,983` words, `SACRED-TIMELINE`, `2026-04-18` to `2026-12-01` prequel to *A House Full of December*), complete with `TIMELINE.md` chronology proposal, `CHAPTER_SUMMARIES.json`, chapter-gated `COMPANION_DATA.json`, `CONTINUITY_AND_QUALITY_REPORT.md`, and unit validation tests (`tests/unit/the-first-boxes.test.ts`, `tests/unit/chapter-summaries.test.ts` updated to `155` published chapters).

### Changed
- **Sacred Timeline Canon Update (`v1.1.0` -> `v1.2.0`)**: Executed `CANON_TIMELINE_UPDATE_PROTOCOL.md` following Project Owner approval, registering `PROVISIONAL` phased move-in events `HOME-0003A`–`HOME-0003G`, `HOME-0004A`, and `DROID-0002` date proposal in `MASTER_EVENT_LEDGER.md`, updating `MAIN_CANON_TIMELINE.md`, `CHARACTER_LIFECOURSE_REGISTER.md`, and `CURRENT-TIMELINE-HANDOFF.md` (`v1.2.0`, `2` active published Sacred Timeline stories, chronological frontier `2026-12-26`).

## [0.3.3] - 2026-12-13

### Added
- **First Published Sacred Timeline Novel (`a-house-full-of-december`)**: Authored and published *A House Full of December* (`12` chapters, `19,957` words, `SACRED-TIMELINE`, `2026-12-19` to `2026-12-26`), complete with `CHAPTER_SUMMARIES.json`, chapter-gated `COMPANION_DATA.json`, `CONTINUITY_AND_QUALITY_REPORT.md`, and unit validation tests (`tests/unit/a-house-full-of-december.test.ts`, `tests/unit/chapter-summaries.test.ts` updated to `143` published chapters).

### Changed
- **Sacred Timeline Canon Update (`v1.0.0` -> `v1.1.0`)**: Executed `CANON_TIMELINE_UPDATE_PROTOCOL.md` following Project Owner approval, recording `HOME-0007` in `MASTER_EVENT_LEDGER.md`, advancing `MAIN_CANON_TIMELINE.md` and `CURRENT-TIMELINE-HANDOFF.md` (`v1.1.0`, chronological frontier `2026-12-26`, `1` active published Sacred Timeline story).

## [0.3.2] - 2026-12-13

### Added
- **Living Sacred Timeline System (`story-workspace/canon-packs/yuu-household/`, `story-workspace/production-guidelines/`)**: Added `TIMELINE_FOUNDATION_AUDIT.md`, `MASTER_EVENT_LEDGER.md` (with `EXACT`/`MONTH`/`YEAR`/`RANGE`/`PROVISIONAL`/`UNKNOWN` date confidence and `CONFIRMED`/`PROVISIONAL`/`UNRESOLVED`/`SUPERSEDED` statuses), `CHARACTER_LIFECOURSE_REGISTER.md` (dynamic age calculation and Japanese School Education Act April–March progression), `CURRENT-TIMELINE-HANDOFF.md` (`v1.0.0`, anchored to `2026-12-13`), `REAL_WORLD_HISTORICAL_REFERENCES.md`, `TIMELINE_DECISIONS_REQUIRED.md`, and `CANON_TIMELINE_UPDATE_PROTOCOL.md`.

### Changed
- **Fixed Birth-Year Reconciliation & Workflow Integration**: Locked single fixed Sacred Timeline birth years (`2005–2008`, resolving biological sibling gaps across all six Mizuno branches while keeping day/month birthdays and `2008-02-29` for Yuume) across `MAIN_CANON_TIMELINE.md`, `CANON_OVERVIEW.md`, `CHARACTER_ROSTER.md`, `README.md`, and `characters/01-yuuna.md`–`12-yuunagi.md`; updated `STORY_CREATION_WORKFLOW.md` and `STORY_PRODUCTION_PROMPT_TEMPLATE.md` to require explicit story dates, handoff loading, and post-approval ledger updates.

## [0.3.1] - 2026-12-13

### Changed
- **Sacred Timeline Consolidation & Axel Exclusion (`story-workspace/canon-packs/yuu-household/`)**: Consolidated Fablefold fiction onto **two continuity categories only** (`SACRED-TIMELINE` and independent `AU`), eliminating `C1-VTUBER` / `Axel-Present vs. Standalone` splits and removing Edgi Axel / Axel Zeed from Fablefold canon (`13` female members in Fukuoka Prefecture / Nishi Ward across 6 Mizuno branches with retained legal surnames, *Yuu-kai* identity origin, reconciled 2026 ages `18–21`, and **Langley Verica** `L.A.N.G.L.E.Y.` as floating cat-droid).
- **Production Guidelines & Templates (`story-workspace/production-guidelines/`)**: Updated `CONTINUITY_RULES.md`, `CHARACTER_DESIGN_GUIDELINES.md`, `WRITING_STANDARDS.md`, `PUBLISHING_GUIDELINES.md`, `STORY_CREATION_WORKFLOW.md`, `STORY_PRODUCTION_PROMPT_TEMPLATE.md`, and workspace/canon/universe `README.md` guides to enforce Sacred Timeline vs. AU separation, zero self-insert characters, and ChatGPT -> Greg workflow ownership.
- **Universe Metadata Alignment**: Tagged preserved AU metadata (`hogwarts-other-side-great-hall` Books 1–8, `resident-evil-the-last-days`, `the-four-crowns`) with `continuity_category: "AU"` without altering chapters; preserved `the-sprite-a-world-divided` completely untouched as an owner-approved exclusion.

### Removed
- **Retired Superseded Stories (`december-at-the-yuu-household`, `ito-college`)**: Removed obsolete `december-at-the-yuu-household` (`fafe8ec1-b5c7-46e3-ac86-e1dd2f1b4831`, 32 chapters) and `ito-college` (`55498714-4e37-443c-b94a-8812bd9aba09`, 33 chapters) from active `story-workspace/universes/` and live Supabase; deleted `tests/unit/ito-college-companion.test.ts` and updated `tests/unit/chapter-summaries.test.ts` to validate the remaining `6` published stories (`131` chapters).

### Audited
- Added root consolidation and audit reports: `FABLEFOLD-CANON-CONSOLIDATION-REPORT.md`, `STORY-WORKSPACE-AUDIT.md`, `STORY-CONTINUITY-AUDIT.md`, and `SUPABASE-PUBLISHING-AUDIT.md` (confirming no application or database schema changes were required).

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
