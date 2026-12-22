# ONE WARFARE — Production Log (Private)

- **Pass 1 (`2026-12-21`):** Workspace inspection completed; `STORY-PRODUCTION-PLAN.md` created and stopped prior to drafting.
- **Pass 2 Outcome B Authorized (`2026-12-22`):**
  - Applied Mandatory Refinements §2.1 (Ch 01 -> Ch 02 monotonic timestamp fix `19:40 AST` -> `19:42 AST`; 69-day campaign period, 59 active conflict calendar days, 9-day aftermath, +40-day epilogue), §2.2 (13 unique AU surnames + supporting collision cleanup), §2.3 (personnel clarifications for Yuuki, Yuurei, Yuunagi, Yuuri), §2.4 (grounded mortality/consequence policy), §2.5 (local-only draft, zero Supabase upload).
  - Created full universe production files and ledgers (`STORY_METADATA.md`, `STORY_BIBLE.md`, `CHARACTERS.md`, `WORLDBUILDING.md`, `MILITARY_ORBAT_AND_EQUIPMENT.md`, `TIMELINE.md`, `STORY_OUTLINE.md`, `CONTINUITY.md`, `CLUE_LEDGER.md`, `CASUALTY_AND_CONSEQUENCE_LEDGER.md`).
  - Generated spoiler-gated `COMPANION_DATA.json` and neutral `CHAPTER_SUMMARIES.json`.
  - Drafted all 18 chapters sequentially (`chapters/01-quiet-before-deployment.md` through `chapters/18-one-warfare.md`).
  - Created `tests/unit/one-warfare.test.ts`.
  - **Initial Pass 2 Published (`2026-12-22`):** 18 chapters (17,784 words) published to Supabase (`defe6844-b540-46d4-9cb1-0957717b169a`) and pushed (`12e958f`).
  - **Novel-Length Expansion Pass (`2026-12-22`):** Expanded all 18 chapters to match the Pass 1 planned scope (~55,000–75,000 words), reaching **64,986 words** (~14–19 min/chapter, ~4.9 hrs total @ 220 wpm) while preserving 100% of plot beats, chronology, unique AU surnames, personnel clarifications, `fablefold-*` directives, casualties/consequences, and ending. Verified 0 em/en dashes, 742 parser-safe speaker labels, 38 valid JSON directives, and zero companion/summary leaks. Republished to Supabase and pushed.
