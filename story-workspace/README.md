# Fablefold Story Workspace

This directory organizes offline story production for Fablefold. It is strictly separated from the Next.js reader application (`src/`) and Supabase database schema (`supabase/`).

## Three-Layer Architecture

Fablefold supports multiple independent fictional universes, genres, and character collections. No single canon pack is required for any story.

1. **Production Guidelines (`production-guidelines/`):**
   Universal rules for writing, characterization, continuity, revision, and publishing readiness. These apply to every story regardless of genre, cast, or universe.
   - `WRITING_STANDARDS.md`
   - `IMMERSIVE_COMPONENTS.md`
   - `CHARACTER_DESIGN_GUIDELINES.md`
   - `CONTINUITY_RULES.md`
   - `PUBLISHING_GUIDELINES.md`

2. **Canon Packs (`canon-packs/`):**
   Optional, reusable character collections and established relationship baselines that stories may opt into. A story can use zero canon packs, one canon pack, or combine multiple canon packs alongside original characters.
   - Each canon pack provides `CANON_OVERVIEW.md`, `CHARACTER_ROSTER.md`, `RELATIONSHIPS.md`, and `characters/`.

3. **Story Universes (`universes/`):**
   Independent production folders for individual stories. Every story owns its own metadata (`STORY_METADATA.md`), story bible, character docs, worldbuilding, timeline, outline, continuity log, optional `COMPANION_DATA.json` Story Guide, and finished chapter Markdown files.
   - Standalone stories keep all original character definitions inside their own universe folder.
   - An original cast designed for reuse across multiple stories may later be promoted into a dedicated folder under `canon-packs/`.

## Privacy Boundary (`source-material/`)

`source-material/` holds private, unredacted reference notes used only as local input for creating sanitized fictional canon.

- `story-workspace/source-material/` is excluded from Git via `.gitignore`.
- Never copy unredacted real-world personal details from `source-material/` into `canon-packs/`, `universes/`, or published chapters.
- Keep a private backup of raw source material outside this repository.
- Story-producing agents must read only sanitized files in `production-guidelines/`, `canon-packs/`, and `universes/`.
