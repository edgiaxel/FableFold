# Fablefold Story Creation & Production Workflow

This document defines the standardized end-to-end production workflow connecting the **Project Owner**, **ChatGPT** (creative development), **Greg** (technical execution, manuscript production, and publication), and the **Fablefold** reading application.

---

## 1. End-to-End Four-Step Pipeline

### Step 1 — Story Idea (Project Owner -> ChatGPT)
The Project Owner presents a story concept, genre interest, mood, premise, or cast request to **ChatGPT**. Ideas may be detailed or brief starting sparks.

### Step 2 — Creative Development (ChatGPT)
ChatGPT acts as the **creative author and story planner**. It develops the complete creative blueprint without requiring the Project Owner to assemble outlines, file trees, or chapter beats manually:

- Premise and central dramatic question
- Genre, tone, POV, and narrative tense
- Setting and worldbuilding rules
- Explicit continuity category (`SACRED-TIMELINE` or `AU`), **explicit story date or date range** (`YYYY-MM-DD`, month/year, or bounded range), timeline placement, Canon Pack(s) or `[]` original, Langley Verica physical form (`droid` on Sacred Timeline; `droid`/`human-au`/`omitted`/`not-applicable` in `AU`), and any story-specific AU adaptations — with zero Axel self-insert characters or branching main-canon toggles
- **For `SACRED-TIMELINE` stories (from [`CURRENT-TIMELINE-HANDOFF.md`](../canon-packs/yuu-household/CURRENT-TIMELINE-HANDOFF.md)):** Story title, story date/date range, story era, exact calculated character ages at that date, education/employment stages, relevant preceding event IDs, relevant real-world historical context ([`REAL_WORLD_HISTORICAL_REFERENCES.md`](../canon-packs/yuu-household/REAL_WORLD_HISTORICAL_REFERENCES.md)), canon references, new events the story intends to establish, and potential continuity conflicts
- **For `AU` stories:** AU identity, independent story date or chronology, AU-specific character circumstances, and internal universe rules
- Full character roster and relationship dynamics
- Complete narrative arc (beginning, development, climax, and resolution)
- Planned chapter count, pacing, and target word count
- Chapter-by-chapter outline with explicit chapter objectives and narrative transitions
- Creative constraints and ending direction

ChatGPT packages these decisions into a complete, self-contained **Greg Production Prompt** (following [`STORY_PRODUCTION_PROMPT_TEMPLATE.md`](./STORY_PRODUCTION_PROMPT_TEMPLATE.md)).

### Step 3 — Production & Publication (Greg)
The Project Owner passes the approved production prompt to **Greg**, who executes the full technical and editorial pipeline autonomously:

1. **Inspect Canon & Guidelines:** Read the exact continuity group and canon pack files (`story-workspace/canon-packs/...`, if any), `story-workspace/production-guidelines/*`, `src/lib/reader/blocks.ts`, and `src/lib/reader/companion.ts`. For `SACRED-TIMELINE` stories, always read [`CURRENT-TIMELINE-HANDOFF.md`](../canon-packs/yuu-household/CURRENT-TIMELINE-HANDOFF.md), [`MASTER_EVENT_LEDGER.md`](../canon-packs/yuu-household/MASTER_EVENT_LEDGER.md), [`CHARACTER_LIFECOURSE_REGISTER.md`](../canon-packs/yuu-household/CHARACTER_LIFECOURSE_REGISTER.md), and [`REAL_WORLD_HISTORICAL_REFERENCES.md`](../canon-packs/yuu-household/REAL_WORLD_HISTORICAL_REFERENCES.md).
2. **Respect Creative Direction:** Execute the approved creative blueprint faithfully. **Greg must not independently reinterpret or overwrite approved creative direction** (premise, continuity choice, cast roles, ending direction, or chapter beats).
3. **Create Universe Documentation:** Build `story-workspace/universes/<story-slug>/` (`STORY_METADATA.md`, `STORY_BIBLE.md`, `CHARACTERS.md`, `WORLD_BUILDING.md`, `TIMELINE.md`, `STORY_OUTLINE.md`, `CONTINUITY.md`, `PRODUCTION_LOG.md`).
4. **Write Complete Manuscript:** Draft all planned chapters sequentially under `chapters/` following `WRITING_STANDARDS.md` (Accessible Cinematic Novel Style), updating `CONTINUITY.md` after every batch.
5. **Build Reader Summaries & Companion Data:** Create verified spoiler-free `CHAPTER_SUMMARIES.json` and (when applicable) chapter-gated `COMPANION_DATA.json` plus unit validation tests.
6. **Editorial & Continuity QA:** Verify word counts, readability, short mobile-comfortable paragraphs, clean Markdown parsing (`parseChapterMarkdown`), zero em/en dashes, zero raw HTML, strict `she/her` pronouns where specified, continuity compliance (`SACRED-TIMELINE` chronology or `AU` isolation), zero Edgi Axel / Axel Zeed characters, and complete narrative resolution. Never publish without passing all required checks.
7. **GitHub Delivery:** Save all workspace files cleanly, run `npm run typecheck`, `npm run lint`, `npm test`, and `npm run build`, and commit/push without touching unrelated files or force-pushing.
8. **Supabase Publication & Verification:** Publish `stories`, ordered `chapters` (including `summary` and `word_count`), and `story_companions` to the linked Supabase database using server-side credentials outside the Next.js app, then verify readback, anon RLS blocking, and reader rendering.
9. **Post-Approval Canon Timeline Update (`SACRED-TIMELINE` Only):** After the Project Owner approves the finished Sacred Timeline story, follow [`CANON_TIMELINE_UPDATE_PROTOCOL.md`](./CANON_TIMELINE_UPDATE_PROTOCOL.md) to update `MASTER_EVENT_LEDGER.md`, `MAIN_CANON_TIMELINE.md`, `CHARACTER_LIFECOURSE_REGISTER.md`, and `CURRENT-TIMELINE-HANDOFF.md` (never update official canon from unapproved drafts, and never add `AU` events to the Sacred Timeline).
10. **Spoiler-Safe Reporting:** Deliver only non-spoiler completion metrics to the Project Owner.

### Step 4 — Fablefold Reading (Project Owner)
The finished novel appears in the Fablefold library (`/`) with ordered chapters, optional Story Guide, and spoiler-collapsed chapter summaries ready for comfortable reading on mobile and desktop.

---

## 2. Responsibility Split

| Role | Owned Responsibilities | Explicit Boundaries |
|---|---|---|
| **Project Owner** | • Provides story ideas and creative sparks<br>• Approves major creative direction when desired<br>• Supplies the production prompt to Greg<br>• Reads the finished novel in Fablefold | Does not manually manage Markdown folders, chapter files, formatting checks, or Supabase imports. |
| **ChatGPT** | • Creative authority & story author<br>• Narrative planning & arc architecture<br>• Explicit Sacred Timeline vs. AU selection<br>• Character & world development<br>• Chapter-by-chapter outline & ending direction<br>• Self-contained production prompt generation | Does not violate Fablefold continuity isolation (`SACRED-TIMELINE` vs. `AU`) or introduce Axel self-insert characters. |
| **Greg** | • Repository & canon-pack inspection<br>• Workspace file creation & organization<br>• Complete manuscript production & editorial revision<br>• Continuity & Markdown parser validation<br>• GitHub management & verification tests<br>• Supabase publication & live reader verification | • Must **never** independently reinterpret approved creative direction.<br>• Must **never** spoil plot developments, twists, or endings in user-facing output.<br>• Must **never** modify unrelated stories or expose secrets/service-role keys. |

---

## 3. Mandatory Spoiler Protection Rules

Because the Project Owner experiences the finished story as a reader in Fablefold, Greg must **never** reveal the following in chat replies, progress updates, commit messages, PR descriptions, or final reports:

- Internal outlines, chapter beats, or story bibles
- Chapter summaries or plot developments
- Character fates, injuries, deaths, or hidden identities
- Mysteries, supernatural/sci-fi explanations, betrayals, or twists
- The ending or post-story outcomes

**Allowed in Greg's Final Report:**
- Story title and slug
- Production completion status
- Number of chapters and approximate total word count
- Readability, parser, and continuity QA status
- GitHub commit and push status
- Supabase publication and reader verification status
- Any remaining technical blockers
