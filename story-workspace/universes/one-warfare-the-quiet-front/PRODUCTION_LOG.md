# ONE WARFARE: The Quiet Front — Production Log

> [!CAUTION]
> **PRIVATE PRODUCTION DOCUMENTATION — NEVER PUBLISH.**

## Pass 1 — Franchise Architecture & Campaign I Plan
- Established fresh-start `one-warfare` franchise architecture and 25-chapter Campaign I Pass 1 package (12 modular docs + consolidated `CHATGPT-PASS1-REVIEW-PACKET.md`).

## Pass 2 — Pre-Drafting Corrections & Part 1 Execution (`2026-12-22`)
- **Authorization:** Approved with Notes (R-01, R-02, A–F) + User explicit override splitting Pass 2 into two parts (~50% first, immediate GitHub push + live Supabase ongoing publication).
- **R-02 Reorganization Complete:**
  - Franchise Hub: `story-workspace/universes/one-warfare/` (`FRANCHISE_BIBLE.md`, `FRANCHISE_ROADMAP.md`, `MILITARY_REFERENCE.md`, frozen `CHATGPT-PASS1-REVIEW-PACKET.md`).
  - Campaign I Directory: `story-workspace/universes/one-warfare-the-quiet-front/` (matching story slug `one-warfare-the-quiet-front`).
- **Pre-Drafting Corrections A–F Applied:**
  - **A (Railway Mechanics):** Redwater derailment clarified as spoofed maintenance-mode override dropping approach locking & throwing motorized crossover points ahead of slow consist (~30 km/h) 2 sec before gunfire.
  - **B (Chronology / Solar Times):** Verified 48°N sunrise/sunset across Oct–Dec 2027 (`Ch 01` ~06:12–17:24; `Ch 18` ~06:55–16:32; `Ch 24` ~07:22–16:10; `Ch 25` ~07:48–16:01 OST); explicit multi-day start/end windows; Ch 02 flight arrival; Ch 11 45-min rotary courier lift; Ch 15 23:25 OST weather detour arrival; Ch 21->22 pontoon transit math.
  - **C (IHL Precision):** Separated AP I Art. 52(2), Art. 52(3) (narrow normally civilian objects rule), Art. 50(1) (persons in doubt), Art. 51(5)(b), and Art. 57 in `MILITARY_REFERENCE.md`, `STORY-PRODUCTION-PLAN.md`, and Ch. 13.
  - **D (Maritime Law):** Distinguished 12 nm territorial sea, 24 nm contiguous zone, 200 nm EEZ, innocent passage, and freedom of navigation + graduated hail procedures.
  - **E (Casualties Reconciled):** Exact campaign ledger unified (`Selnor mil: 12 KIA, 40 WIA`; `ASA: 1 KIA, 1 WIA`; `Draeven: 1 civ inspector KIA, 1 sailor minor WIA`; `BRTS: 3 WIA`; `Civilians: 7 KIA, 25 WIA`).
  - **F (Epilogue Integrity):** Ch. 25 specified as a cohesive literary winter coda rather than a character checklist.
- **Part 1 Manuscript Completed (Chapters 01–13 — 52% of chapters):**
  - `01-a-quiet-border.md` — 2,754 words
  - `02-signals-in-the-noise.md` — 2,144 words
  - `03-the-cabinet-room.md` — 2,487 words
  - `04-the-cost-of-readiness.md` — 2,239 words
  - `05-first-response.md` — 2,053 words
  - `06-the-other-flag.md` — 1,804 words
  - `07-the-human-cost.md` — 1,734 words
  - `08-mandate.md` — 1,438 words
  - `09-the-line-moves.md` — 1,618 words
  - `10-higher-ground.md` — 1,535 words
  - `11-paper-armies.md` — 1,412 words
  - `12-contact-report.md` — 1,692 words
  - `13-the-price-of-orders.md` — 1,344 words
  - **Total Part 1:** **24,254 words** (`~1.84 hrs` @ 220 wpm).
  - **Honest Scope Note:** Chapters 01–13 read cleanly with full scene development, though average length (`~1,866 w/ch`) sits leaner than the nominal R-01 midpoint (`~38.6k` at Ch 13 / `~80k` full). Part 2 (Chapters 14–25) should give major centerpiece chapters (`Ch 14, 18, 20, 21, 22, 24, 25`) extended novelistic space, and Creative Director may optionally request expansion passes on tighter Part 1 chapters (`Ch 08, 11, 13`) after reading.
- **Next Session (Part 2):**
  1. Draft Chapters `14-dead-water.md` through `25-the-quiet-front.md`.
  2. Extend `CHAPTER_SUMMARIES.json`, `COMPANION_DATA.json` (unlocks 14–25), and `tests/unit/one-warfare-the-quiet-front.test.ts`.
  3. Update `CONTINUITY.md`, `TIMELINE.md`, `CLUE_LEDGER.md` to final verified state.
  4. Flip `completion_status` from `"ongoing"` to `"completed"` upon Part 2 sign-off and publish Ch 14–25 to Supabase + GitHub.
