# Fablefold Story Workspace

This directory organizes offline story production for Fablefold. It is strictly separated from the Next.js reader application (`src/`) and Supabase database schema (`supabase/`).

## Continuity & Workspace Architecture

Fablefold uses a three-layer production workspace governing **exactly two continuity categories**:
1. **`SACRED-TIMELINE` (Main Canon):** The single continuous, authoritative Earth household timeline of the **thirteen Yuu Household members** in Fukuoka, Japan.
2. **`AU` (Alternate Universes):** Independent, self-contained fictional stories (whether adapting canon-pack characters into an AU setting or creating an entirely original cast and world).

### 1. Production Guidelines (`production-guidelines/`)
Universal rules for writing, characterization, continuity, workflow orchestration, and publishing readiness:
- `WRITING_STANDARDS.md` (Accessible Cinematic Novel Style)
- `IMMERSIVE_COMPONENTS.md`
- `CHARACTER_DESIGN_GUIDELINES.md`
- `CONTINUITY_RULES.md`
- `PUBLISHING_GUIDELINES.md`
- `STORY_CREATION_WORKFLOW.md` (Project Owner -> ChatGPT -> Greg -> Fablefold)
- `STORY_PRODUCTION_PROMPT_TEMPLATE.md` (Reusable prompt contract with no Axel/branching options)

### 2. Canon Packs (`canon-packs/`)
Optional, reusable character collections and world baselines that stories may opt into. No story is required to use a canon pack (`canon_packs: []` supports standalone original AU casts).
- [`yuu-household/`](./canon-packs/yuu-household/README.md): Consolidated Sacred Timeline canon pack for the **twelve human first-cousin sisters** (across six Mizuno family branches retaining their legal surnames) and female floating cat-droid **Langley Verica (`L.A.N.G.L.E.Y.`)** in Fukuoka Prefecture, Japan.

### 3. Story Universes (`universes/`)
Independent production folders for active stories live under `universes/<story-slug>/`. Every story owns its own metadata (`STORY_METADATA.md`), story bible, character docs, worldbuilding, timeline, outline, continuity ledger, optional `COMPANION_DATA.json` Story Guide, `CHAPTER_SUMMARIES.json`, and finished chapter Markdown files.

## Privacy & Content Boundaries (`source-material/` and Self-Insert Exclusion)

- `story-workspace/source-material/` holds historical pre-migration reference material excluded from Git via `.gitignore`; active story-generation agents must never read it or inject unredacted real-world personal details into `canon-packs/`, `universes/`, or published chapters.
- **No self-insert characters:** Real-world owner identities (including Edgi Axel / Axel Zeed) are excluded from Fablefold fiction and must never be added to canon packs, templates, or new stories.
