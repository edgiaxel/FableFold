# Production Log: Hogwarts: The Other Side of the Great Hall

## Project Parameters

- **Series Title:** Hogwarts: The Other Side of the Great Hall
- **Books:** 8 interconnected novels (`book-01` through `book-08`)
- **Planned Chapters:** 148 total (18 / 18 / 18 / 20 / 20 / 18 / 18 / 18)
- **Target Chapter Length:** 2,300 to 2,700 prose words per chapter (excluding fenced `fablefold-*` directive blocks)
- **Target Series Length:** ~340,000 to 400,000 prose words
- **Style Standards:** Simple Conversational Novel Style (`production-guidelines/WRITING_STANDARDS.md`) + `antislop` + `antislop-copywriting` (zero em dashes, zero en dashes, zero double hyphens, everyday clear English, ~50% dialogue and ~50% narration, short mobile-friendly 1-to-3-sentence paragraphs, zero inline boldface outside speaker tags)
- **Canon Baseline:** `yuu-household` adapted cleanly for 13 female students (`she/her`), plus 8 theatrical Harry Potter films (`Philosopher's Stone` through `Deathly Hallows Part 2`).

## Phase Tracking

| Phase / Book | Status | Chapters | Word Count | Story Guide | Notes |
|---|---|---|---|---|---|
| Phase 1: Isolated Worktree Setup | Complete | - | - | - | Worktree active on `story/hogwarts-other-side-great-hall`; npm dependencies installed. |
| Phase 2: Series Foundation & Outlines | Complete | - | - | - | Created bible, roster, worldbuilding, timeline, continuity ledger, metadata, and 148-chapter outline. |
| Book 1: The First Years | Published | 18 / 18 | 45,808 | Complete | QA passed; Story Guide built & verified Ch 1..18; End-State locked in CONTINUITY.md; published to Supabase. |
| Book 2: The Chamber Beneath the Castle | Published | 18 / 18 | 44,774 | Complete | QA passed; Ch 12->13 May 14 curfew seam aligned; Story Guide built & verified Ch 1..18; End-State locked in CONTINUITY.md; published to Supabase. |
| Book 3: Shadows of Azkaban | Published | 18 / 18 | 45,758 | Complete | QA passed; Story Guide built & verified Ch 1..18; End-State locked in CONTINUITY.md; published to Supabase. |
| Book 4: The Tournament Year | Published | 20 / 20 | 49,655 | Complete | QA passed; all 13 girls reach age 15; Story Guide built & verified Ch 1..20; CHAPTER_SUMMARIES.json created; End-State locked in CONTINUITY.md; published to Supabase (`054657ff`). |
| Book 5: The Year of the High Inquisitor | Pending | 0 / 20 | 0 | Pending | - |
| Book 6: The Half-Blood Prince Year | Pending | 0 / 18 | 0 | Pending | - |
| Book 7: The School Under Shadow | Pending | 0 / 18 | 0 | Pending | - |
| Book 8: The Last Night at Hogwarts | Pending | 0 / 18 | 0 | Pending | - |
| Phase 4: Cross-Series QA & Tests | Pending | - | - | - | Cross-series audit and unit tests (`tests/unit/hogwarts-companion.test.ts`). |
| Phase 5: Supabase Publication & Merge | Pending | - | - | - | Live reader verification and merge onto `main` after peer thread finishes. |
