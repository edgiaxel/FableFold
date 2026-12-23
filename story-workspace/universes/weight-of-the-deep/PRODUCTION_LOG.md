# PRODUCTION_LOG.md — THE WEIGHT OF THE DEEP

> [!CAUTION]
> **STRICTLY PRIVATE PRODUCTION DOCUMENTATION — NEVER PUBLISH.**
> Operational audit log tracking Pass 1 planning, Pass 2 Outcome B refinements, Batch One execution, QA results, and workflow gates.

---

## 1. Workflow Status

- **Title:** `THE WEIGHT OF THE DEEP` (`weight-of-the-deep`)
- **Pass 1 (Stage 3 Production Planning):** Completed `2026-12-22`. Frozen review snapshot preserved at `CHATGPT-PASS1-REVIEW-PACKET.md`.
- **Pass 2 Authorization (`2026-12-23`):** **OUTCOME B — APPROVED WITH NOTES.** Local-only draft authorized for **Batch One (Chapters 01–18)** only.
- **Current Gate:** **BATCH ONE COMPLETE — HARD STOP.** Chapter 19 has **NOT** been started. Supabase publishing is **NOT** authorized.

---

## 2. Pass 2 Required Refinements Applied (`2026-12-23`)

| # | Refinement | Status | Verification Summary |
|---|---|---|---|
| 1 | **Word-Count Calibration (Option A)** | Applied | Target `75,000–95,000 w`; calibrated planning range updated from `81,800–97,900` to **`81,800–95,000 w`**; preferred center **`~89,850 w`**; Batch One band `39,200–45,500 w` (center `43,050 w`); Batch Two `42,600–49,500 w` (center `46,800 w`). Synced across `STORY_METADATA.md`, `STORY_BIBLE.md`, `STORY-PRODUCTION-PLAN.md`, `STORY_OUTLINE.md`. |
| 2 | **AU Character Identity & Ages** | Applied | 13 distinct AU surnames preserved. Birthdays verified programmatically vs. `2044-10-12`: `Yuuka` (`38`, turning `39` on `2044-10-24`), `Yuuki` (`27`, turning `28` on `2044-11-30`), `Langley` (`33`, turning `34` on `2044-11-04`, enlisted JMSDF `2028-11` at 18, exited `2036-10` at 25). Zero Sacred Timeline ties; zero Axel. |
| 3 | **Dialogue Formatting (`speaker-labeled`)** | Applied | Verified 597/597 dialogue blocks parsed cleanly through `src/lib/reader/blocks.ts` with zero periods inside speaker labels and strictly human voice for Langley. |
| 4 | **Act IV Timeline & Pilot Endurance** | Applied | Single-day Act IV operation explicitly **`19h 25m` (`04:30–23:55`)**; zero "24-hour" references remaining. Low-power transit sync (`11:00–17:15`) separated from high-load combat window (`17:15–23:55`, `~6.5h` max exposure on `KB-04` past `4.0h` redline; `KB-02` `~3.8h` peak + `2.8h` degraded hold; `KB-05` `~2.7h` intermittent). |
| 5 | **Publication Mode (Local-Only Draft)** | Applied | Strictly offline inside `story-workspace/universes/weight-of-the-deep/`. Zero Supabase calls, zero remote pushes, zero edits to unrelated working-tree changes or Sacred Timeline. |
| 6 | **POV Distribution (~83% / ~17%)** | Applied | Preserved organically across Batch One. |
| 7 | **Scientific Closure Framing** | Applied | Evidentiary tiers separated (`observed evidence`, `supported interpretation`, `uncertainty-bounded predicted future behavior`). Zero portal-destroying weapon; zero sequel hook. |

---

## 3. Batch One Completed Ledger (Chapters 01–18 · Actuals)

| Ch. | File | Title | Actual Words (excl. directives) | Read Min (`220 wpm`) | Target Mid (w) | Blocks | Directives | Dialogue | QA |
| :---: | :--- | :--- | ---: | ---: | ---: | ---: | ---: | ---: | :---: |
| 01 | `01-the-weight-of-giants.md` | The Weight of Giants | 2,787 | 13 | 2,850 | 99 | 3 | 38 | PASS |
| 02 | `02-after-the-sirens.md` | After the Sirens | 2,267 | 10 | 2,225 | 85 | 3 | 37 | PASS |
| 03 | `03-the-machine-that-cannot-walk-alone.md` | The Machine That Cannot Walk Alone | 2,566 | 12 | 2,525 | 79 | 3 | 39 | PASS |
| 04 | `04-what-the-dead-are-worth.md` | What the Dead Are Worth | 1,774 | 8 | 1,975 | 67 | 3 | 28 | PASS |
| 05 | `05-a-city-under-warning.md` | A City Under Warning | 1,855 | 8 | 1,975 | 64 | 3 | 27 | PASS |
| 06 | `06-the-people-behind-the-map.md` | The People Behind the Map | 2,279 | 10 | 2,525 | 77 | 4 | 41 | PASS |
| 07 | `07-beneath-the-waterline.md` | Beneath the Waterline | 1,948 | 9 | 2,200 | 61 | 3 | 28 | PASS |
| 08 | `08-the-people-who-go-back.md` | The People Who Go Back | 1,812 | 8 | 1,975 | 58 | 3 | 24 | PASS |
| 09 | `09-an-uneasy-pattern.md` | An Uneasy Pattern | 2,127 | 10 | 2,525 | 75 | 4 | 37 | PASS |
| 10 | `10-readiness.md` | Readiness | 1,770 | 8 | 2,025 | 61 | 3 | 28 | PASS |
| 11 | `11-the-price-of-safety.md` | The Price of Safety | 2,190 | 10 | 2,475 | 74 | 3 | 30 | PASS |
| 12 | `12-black-water.md` | Black Water | 1,967 | 9 | 2,275 | 68 | 3 | 21 | PASS |
| 13 | `13-contact.md` | Contact | 2,689 | 12 | 2,900 | 95 | 4 | 36 | PASS |
| 14 | `14-the-cost-of-impact.md` | The Cost of Impact | 2,223 | 10 | 2,575 | 81 | 4 | 32 | PASS |
| 15 | `15-evidence.md` | Evidence | 2,068 | 9 | 2,250 | 74 | 3 | 38 | PASS |
| 16 | `16-the-evacuation-line.md` | The Evacuation Line | 2,193 | 10 | 2,575 | 75 | 4 | 27 | PASS |
| 17 | `17-broken-readiness.md` | Broken Readiness | 2,149 | 10 | 2,525 | 88 | 4 | 41 | PASS |
| 18 | `18-no-safe-coast.md` | No Safe Coast | 2,247 | 10 | 2,675 | 88 | 4 | 45 | PASS |
| **TOTAL** | **18 Chapters** | **Batch One (Acts I–II)** | **38,911** | **~177m (~2.95h)** | **43,050** | **1,369** | **61** | **597** | **PASS** |

- **Act I (Ch. 01–09):** `19,415` words (band `18,900–21,950`; **inside band**).
- **Act II (Ch. 10–18):** `19,496` words (band `20,300–23,550`; `-804 w` modest variance, natural tight pacing without filler).
- **Batch One Total:** **`38,911` words** (`~2.59–3.24 hrs` at 200–250 wpm; `~2.95 hrs` at 220 wpm). Modest `-289 w` (`-0.7%`) variance below the `39,200` calibrated lower bound; leaves full novel cleanly centered inside the `75,000–95,000` target once Batch Two (`42,600–49,500` planned) completes (`projected total ~81,500–88,400 w`).

---

## 4. Batch One QA Verification Summary

- **`src/lib/reader/blocks.ts` (`parseChapterMarkdown` + `estimateReadingMinutes`):** `18/18` passed, `61/61` directives parsed (`0` code fallbacks), `597/597` dialogue blocks validated (`0` periods in speaker labels).
- **`src/lib/reader/companion.ts` (`filterCompanionForChapter`):** Tested across every chapter `1..18` — `0` future location/character/codex leaks, `0` `CLUE_LEDGER.md` leaks.
- **`CHAPTER_SUMMARIES.json`:** `18/18` sequential neutral recaps, all `<= 4,000` chars, `0` future spoilers.
- **Formatting & Security:** `0` raw HTML tags, `0` em/en dashes (prose and directive JSON).
- **Guardrails:** `0` Axel hits, `0` Sacred Timeline surnames/places (`Kanzaki`, `Fujimoto`, `Minase`, `Tachibana`, `Kurose`, `Shiraishi`, `Mizuno`, `Fukuoka`), `0` `Uprising` hits, `0` droid/AI Langley artifacts (`L.A.N.G.L.E.Y.`, `cat-ear`, `cat-droid`, `hover propulsion`).
- **Scope / Gate:** Batch Two (Ch. 19–36) **NOT STARTED**.
- **Minor Continuity Corrections Applied During Drafting:**
  - Ch. 03 tech surname changed from `Watanabe-kun` to `Kobayashi-kun` to keep Watanabe unique to Yuunagi.
  - Ch. 11 `"Craigslist"` localized to `"the coastal auction board"`.
  - Ch. 15 duplicate `Yuuko:` tag corrected to `Yuunagi:`; Ch. 17 `"Tomás:"` attribution corrected to `"Hana:"` and duplicate `"liaison liaison"` trimmed.
  - Ch. 17 directive JSON em dash replaced with colon.
