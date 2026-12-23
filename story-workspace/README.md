# Fablefold Story Workspace

This directory organizes offline story production for Fablefold. It is strictly separated from the Next.js reader application (`src/`) and Supabase database schema (`supabase/`).

## Continuity & Workspace Architecture

Fablefold uses a three-layer workspace governing **two top-level `continuity_category` values** (`SACRED-TIMELINE` and `AU`) supporting four story classifications (Main Canon, Existing AU, New Independent AU, Standalone with no continuation):
1. **`SACRED-TIMELINE` (Main Canon):** The single continuous, authoritative Earth household timeline of the **thirteen Yuu Household members** in Fukuoka, Japan.
2. **`AU` (Alternate Universes):** Independent, self-contained fictional stories (adapting canon-pack characters with flexible relationships or creating an entirely original cast with `canon_packs: []`).

### 1. Production Guidelines (`production-guidelines/`)
Three-layer, genre-aware storytelling framework (see [`production-guidelines/README.md`](./production-guidelines/README.md) for the single-source-of-truth map):
- **Layer 1 · Universal:** `UNIVERSAL_STORYTELLING_STANDARDS.md` (quality standards, `Ease In -> Develop -> Ease Out`, chronology, narrative scope & reading-time planning reference, zero arbitrary length caps), `WRITING_STANDARDS.md` (accessible genre-appropriate prose, Reader Attention Details, Markdown parser syntax), `CHARACTER_DESIGN_GUIDELINES.md` (configurable relationships, no forced 12/13 plot mechanics), `CONTINUITY_RULES.md` (isolation + 6-level Story Expansion Plan separating confirmed vs. speculative continuity), `CANON_TIMELINE_UPDATE_PROTOCOL.md`
- **Layer 2 · Genre-Specific:** `genres/` (`10` flexible modules including `SLICE_OF_LIFE.md` with `Daily Chronicle` & `Narrative Slice of Life`, `HORROR.md` with the Independent Threat Principle, `MYSTERY_THRILLER.md`, `ACTION_ADVENTURE.md`, `FANTASY.md`, `SCIFI_CYBERPUNK.md`, `MILITARY_WAR.md`, `HISTORICAL_FICTION.md`, `ROMANCE_DRAMA.md`, `COMEDY.md`)
- **Workflow, Prompts & Tech:** `STORY_CREATION_WORKFLOW.md` (Stage 1 Scope Consultation + Two-Pass Greg Production Workflow), `CREATIVE_DIRECTOR_PROMPT_TEMPLATE.md` (User -> ChatGPT), `STORY_PRODUCTION_PROMPT_TEMPLATE.md` (Pass 1 & Pass 2 ChatGPT -> Greg), `CLUE_AND_CONTINUITY_LEDGER_TEMPLATE.md` (private ledgers, confirmed continuation plans & speculative opportunities), `IMMERSIVE_COMPONENTS.md`, `PUBLISHING_GUIDELINES.md`

### 2. Canon Packs (`canon-packs/`)
Optional, reusable character collections and world baselines that stories may opt into. No story is required to use a canon pack (`canon_packs: []` supports standalone original AU casts), and AU stories may freely reinterpret relationships and histories.
- [`yuu-household/`](./canon-packs/yuu-household/README.md): Consolidated Sacred Timeline canon pack for the **twelve human first-cousin sisters** (across six Mizuno family branches retaining their legal surnames) and female floating cat-droid **Langley Verica (`L.A.N.G.L.E.Y.`)** in Fukuoka Prefecture, Japan.

### 3. Story Universes (`universes/`)
Independent production folders for active stories live under `universes/<story-slug>/`. Every new story owns its own metadata (`STORY_METADATA.md`), Pass 1/2 plan (`STORY-PRODUCTION-PLAN.md`), story bible, character docs, worldbuilding, timeline, outline, continuity ledger, private `CLUE_LEDGER.md`, optional chapter-gated `COMPANION_DATA.json` Story Guide, `CHAPTER_SUMMARIES.json`, and finished chapter Markdown files.

## Privacy & Content Boundaries (`source-material/` and Self-Insert Exclusion)

- `story-workspace/source-material/` holds historical pre-migration reference material excluded from Git via `.gitignore`; active story-generation agents must never read it or inject unredacted real-world personal details into `canon-packs/`, `universes/`, or published chapters.
- **No self-insert characters:** Real-world owner identities (including Edgi Axel / Axel Zeed) are excluded from Fablefold fiction and must never be added to canon packs, templates, or new stories.
