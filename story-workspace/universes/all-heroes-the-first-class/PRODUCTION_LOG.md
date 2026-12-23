# ALL HEROES: THE FIRST CLASS — Pass 2 Production Log

> [!CAUTION]
> **STRICTLY PRIVATE PRODUCTION DOCUMENTATION — NEVER PUBLISH.**
> Tracks Pass 2 refinements, sequential batch drafting, word counts, continuity audits, injuries, knowledge shifts, and QA results.

---

## Pre-Draft Refinements Applied (`R-01`–`R-12`)
- **Date:** Pass 2 Start (`2026-12-23`)
- Updated `STORY-PRODUCTION-PLAN.md`, `STORY_METADATA.md`, `CHARACTER_CONTINUITY.md`, and `TIMELINE_LEDGER.md` to lock `R-01`–`R-12`.
- Specifically verified `R-02` (`L.A.N.G.L.E.Y.` no surname, `AC-04`, `**LANGLEY:**`), `R-03` (Yuume Feb 28 birthday observance in non-leap year PT 95), and `R-11` (`Ch. 20 Sat May 18 10:00–21:58` -> `Ch. 21 Sat May 18 21:58–23:55` -> `Ch. 22 Sun May 19 00:00–08:30`).
- Created `STORY_OUTLINE.md` and `PRODUCTION_LOG.md`.

---

## Batch Progress Table

| Batch | Arc | Chapters | Status | Actual Words (excl. directives) | Reading Time (200–250 wpm) | Batch Audit |
| :--- | :--- | :---: | :--- | :---: | :---: | :--- |
| Batch 1 | Arc I — Arrival | Ch. 1–5 | Complete | `17,501` split / `17,496` regex (`21.9%`) | `~1.17–1.46 hr` | PASS (`CLU-001/002/003` seeded; `R-01..R-12` clean) |
| Batch 2 | Arc II — Learning the System | Ch. 6–10 | Complete | `16,759` split / `16,767` regex (`20.9%`) | `~1.12–1.40 hr` | PASS (limits, rescue, ranking, Baseline, synergies) |
| Batch 3 | Arc III — Outside the Classroom | Ch. 11–15 | Complete | `16,000` split / `16,038` regex (`20.0%`) | `~1.07–1.33 hr` | PASS (agencies, rehab/KEMFA, rail drill, viral cut, Ch. 15 surge) |
| Batch 4 | Arc IV — Pressure and Consequences | Ch. 16–20 | Complete | `15,732` split / `15,849` regex (`19.7%`) | `~1.05–1.31 hr` | PASS (hearing, Turnstile, Osei loft, `CLU-007` resolved, `R-11` crisis lock) |
| Batch 5 | Arc V — First Responsibility | Ch. 21–24 | Complete | `14,044` split / `14,205` regex (`17.5%`) | `~0.94–1.17 hr` | PASS (climax containment, tribunal, probation, standalone closure) |
| **TOTAL** | **All 5 Arcs** | **24 chapters** | **Complete** | **`80,036` split / `80,355` regex** | **`~5.34–6.67 hr`** | **PASS (`80,000–100,000 w` band met on both counters)** |

## Companion & Technical Assets
- `CHAPTER_SUMMARIES.json` — 24 spoiler-free narrator-recap entries (3–4 bullets each).
- `COMPANION_DATA.json` — `map.mode: "location"`, 2 layers (`metro` + `campus`), 34 locations, 35 characters, 6 evolving relationships, 15 codex entries across 5 categories (`ability`, `institution`, `science`, `law`, `record`), 16 timeline entries; zero leaks from `CLUE_LEDGER.md` or `FUTURE_EXPANSION_REGISTER.md`.
- `tests/unit/all-heroes-the-first-class.test.ts` — automated parser, safety, canon-isolation, word-count, summary, and chapter-gated companion test suite.
- Directives used across 24 chapters: `61` `fablefold-scene`, `5` `fablefold-document`, `3` `fablefold-diagram`.

## Outstanding Issues / Minor Observations
- **Minor formatting note (non-blocking):** `**Scoreboard:**` (Ch. 8), `**Squad A:**` / `**Squad B:**` (Ch. 13), and `**Spatial line:**` (Ch. 15) render as bold speaker-labeled blocks in `blocks.ts` (all period-free and valid).
- **Publication gate:** **PUBLISHED** to linked Supabase project `FableFold` (`vgsrlpbheqhlvblaclmh`) on `2026-12-23T15:24:59.777+00:00`:
  - `stories.id`: `7cf3a6f4-db95-44f2-b9b9-14451b2d5f36` (`slug`: `all-heroes-the-first-class`, `publication_status`: `published`, `completion_status`: `completed`)
  - `chapters`: `24` (`seq_ok: true`, `summaries_non_null: 24`, `total_db_words: 80036`)
  - `story_companions`: `34` locations, `35` characters, `15` codex, `16` timeline, `6` relationships
  - Anon RLS verification: `0` rows returned across `stories`, `chapters`, and `story_companions`
  - Zero private production docs uploaded; zero secrets written to disk; zero Git commit created.
