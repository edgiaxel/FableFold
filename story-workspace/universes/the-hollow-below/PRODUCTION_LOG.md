# PRODUCTION_LOG.md — THE HOLLOW BELOW

> **STRICTLY PRIVATE PRODUCTION DOCUMENTATION — NEVER PUBLISH.**

## Execution Milestones
- **2026-12-22:** Pass 1 planning complete (`STORY-PRODUCTION-PLAN.md` + 7 support docs + `CHATGPT-PASS1-HANDOFF.md`). Zero chapters drafted.
- **2026-12-23:** Pass 2 Authorization received (`APPROVED WITH NOTES`).
  - **Refinement #1 applied:** Dual-POV scenes added inside existing chapters for **Yuunagi Benali (Ch. 23, Sc. 2)**, **Yuuki Petrov (Ch. 28, Sc. 2)**, and **Yuusha Callahan (Ch. 29, Sc. 3)** — **all 13/13 principals** hold dedicated POV scenes alongside **18/32 chapters** featuring supporting POVs.
  - **Refinement #2 applied:** Supporting-cast count reconciled cleanly everywhere to **30 named supporting characters = 26 core recurring + 4 cohort, wing, and civic regulars** (`Priya Subramanian`, `Sander Bakker`, `Devon Brooks`, `Councilwoman Elena Vega`), plus 3 minor background cockpit partners (`Mina Ota`, `Gideon Okafor`, `Staff Sgt. Marco Bellini`). Zero characters removed.
  - **Refinement #3 locked:** `publication_status: draft`, strictly local-only, zero Supabase upload, zero public deployment, zero Sacred Timeline changes.
  - Created repository-convention docs: `STORY_BIBLE.md`, `CHARACTERS.md`, `WORLD_BUILDING.md`, `STORY_OUTLINE.md`, `CONTINUITY.md`, `PRODUCTION_LOG.md`.
  - Drafted all **32 sequential chapters** under `chapters/01-*.md` through `chapters/32-*.md` with progressive deepening passes ensuring authentic long-form novel density (`>= 85,000` prose body words, zero silent compression, zero em/en dashes, zero duplicate lines, zero raw HTML, period-free speaker tags, valid `fablefold-*` JSON directives).
  - Generated spoiler-free `CHAPTER_SUMMARIES.json` (32 entries) and strictly chapter-gated `COMPANION_DATA.json` (verified zero future/ledger leaks).
  - Reconciled `CONTINUITY.md`, `CLUE_LEDGER.md` (`CLU-001` through `CLU-012` resolved; `CLU-013`/`CLU-015` intentionally open; `CLU-014` speculative seed only), `TIMELINE.md`, and `STORY_METADATA.md` (`completion_status: "completed"`, `publication_status: "draft"`).
  - Added automated suite `tests/unit/the-hollow-below.test.ts` validating `parseChapterMarkdown`, word counts, zero leaks, summaries, and `filterCompanionForChapter`.

## Publication Record
- **2026-12-23:** User explicitly approved and authorized publication (`"approved, publish"`).
- `publication_status`: **`published`** · `completion_status`: **`completed`**
- Supabase project: `vgsrlpbheqhlvblaclmh` (`FableFold`, production)
- Story UUID: `e96ba07d-355d-4fc6-8121-0929e24c3a5b` (`slug: "the-hollow-below"`)
- Published rows verified via read-only SQL: `1` `stories` row, `32/32` sequential `chapters` (`published_at` non-null, `32/32` summaries, `85,075` total body words), `1` `story_companions` row (`20` characters, `12` timeline entries).
- Row Level Security: confirmed `rowsecurity = true` on `stories`, `chapters`, and `story_companions`.
- Sacred Timeline edits: **NONE** (isolated New Independent AU).
- Private docs excluded from Supabase: `STORY-PRODUCTION-PLAN.md`, `STORY_BIBLE.md`, `CHARACTERS.md`, `CHARACTER_ROSTER.md`, `WORLD_BUILDING.md`, `TIMELINE.md`, `STORY_OUTLINE.md`, `CONTINUITY.md`, `CLUE_LEDGER.md`, `PRODUCTION_LOG.md`, `CHATGPT-PASS1-HANDOFF.md`.
