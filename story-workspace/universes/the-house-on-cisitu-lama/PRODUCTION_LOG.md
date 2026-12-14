# Production Log: The House on Cisitu Lama (PRIVATE)

## 2026-12-14 — Session 1 (Architecture & Act I: Chapters 1 to 6)

- **Branch & Worktree:** `story/the-house-on-cisitu-lama` in `/home/axel/Development/FableFold-cisitu-lama`.
- **Completed Planning Docs:** `STORY_METADATA.md`, `STORY_BIBLE.md`, `WORLDBUILDING.md`, `CHARACTERS.md`, `TIMELINE.md`, `STORY_OUTLINE.md`, `CONTINUITY.md`.
- **Target Batch:** Draft Chapters 1 to 6 (`1,800–2,200` words each), build spoiler-free `CHAPTER_SUMMARIES.json`, strict Ch 1–6 `COMPANION_DATA.json`, and automated unit tests (`tests/unit/the-house-on-cisitu-lama.test.ts`).
- **Completed Batch Status:** Chapters 1 to 6 drafted and audited (`11,420` words total across 6 chapters); `CHAPTER_SUMMARIES.json`, strict Act I `COMPANION_DATA.json`, and `tests/unit/the-house-on-cisitu-lama.test.ts` created.
- **Publication Gate:** Remains `publication_status: "draft"` and `completion_status: "ongoing"` until full 20-chapter completion and user approval.

## 2026-12-14 — Ongoing Publication (Chapters 1 to 6)

- **Supabase Release (`vgsrlpbheqhlvblaclmh`):** Published *The House on Cisitu Lama* (`563ad81c-e8f7-4e19-8153-ea47b1e83532`) with `publication_status: "published"` and `completion_status: "ongoing"` (`6` chapters, `11,420` words, Act I Story Guide data).
- **Verification:** Confirmed live readback (`6 / 6` sequential published chapters with summaries and spoiler-gated companion data) and `0` rows returned via unauthenticated anon RLS.
- **Git Isolation:** Publication metadata and tests updated solely on `story/the-house-on-cisitu-lama` inside `/home/axel/Development/FableFold-cisitu-lama` without merging to `main` until remaining chapters finish.

## 2026-12-14 — Session 2 (Act II: Chapters 7 to 12)

- **Scope Completed:** Drafted and audited Chapters 7 through 12 (`10,655` words in batch; `22,075` cumulative words across Chapters 1 to 12).
- **Updated Artifacts:** Extended `CHAPTER_SUMMARIES.json` (12 entries), Act II `COMPANION_DATA.json` (strictly `unlockChapter` 1..12), `CONTINUITY.md`, `TIMELINE.md`, `STORY_METADATA.md`, `tests/unit/the-house-on-cisitu-lama.test.ts`, and `tests/unit/chapter-summaries.test.ts` (`215` corpus total).
- **Publication & Merge Boundary:** Chapters 1 to 6 remain live on Supabase (`published` / `ongoing`); Chapters 7 to 12 remain staged strictly on worktree branch `story/the-house-on-cisitu-lama` awaiting user review before Supabase publication or `main` merge.
