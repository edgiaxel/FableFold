# CLUE, ATTENTION DETAILS, TIMELINE & FUTURE EXPANSION LEDGER (TEMPLATE)

> [!CAUTION]
> **STRICTLY PRIVATE PRODUCTION DOCUMENTATION — NEVER PUBLISH.**
> Copy the relevant sections below into `story-workspace/universes/<story-slug>/CLUE_LEDGER.md` (or private sections of `CONTINUITY.md` and `TIMELINE.md`).
> Never upload, leak, or summarize these private records into Supabase, `CHAPTER_SUMMARIES.json`, `COMPANION_DATA.json`, or reader-facing chat messages.
> Reader-facing `COMPANION_DATA.json` entries contain **only** chapter-gated information already revealed to the reader at or before `unlockChapter`.

Use this template across **all genres**—not only mysteries. In horror, thriller, and detective fiction it tracks evidence and anomalies; in Slice of Life, drama, fantasy, sci-fi, and historical fiction it tracks recurring objects, unusual names, promises, unresolved remarks, locations, relationships, and optional expansion seeds.

---

## 1. Story Identification

- **Story Title / Slug:** `<title>` / `<story-slug>`
- **Primary Genre / Secondary Genres:** `<primary>` / `<secondary...>`
- **Continuity Classification:** `SACRED-TIMELINE` | `existing-au` | `new-au` | `standalone-no-continuation`
- **Story Expansion Plan (1–6):** `standalone` | `standalone-with-potential` | `first-installment` | `series-installment` | `shared-universe` | `multi-season-campaign`
- **Series / Shared Universe ID (if applicable):** `<none | universe-or-series-slug>`
- **Last Updated After Chapter:** `Ch. <N>`

---

## 2. Reader-Facing Details vs. Production-Only Clue Ledger

Keep these two layers strictly separate during drafting and QA:

- **Reader-facing details (inside the manuscript):** What the prose actually shows through description, repetition, contrast, character reaction, contextual exposition, pause, or consequence.
- **Production-only ledger (this file):** Why the detail exists, who knows what at each chapter, whether it is genuine/misleading/incomplete, when it pays off, and whether it is resolved.

| ID | Detail / Clue / Object / Name / Remark | Category (`evidence` \| `anomaly` \| `object` \| `character` \| `location` \| `promise` \| `foreshadowing` \| `continuity-seed`) | First Appearance (`Ch. / Scene`) | Reader-Facing Emphasis Used | What the Reader Knows at Introduction | What Each Key Character Knows | Truth / Actual Significance (SPOILER) | Status Type (`genuine` \| `misleading` \| `incomplete` \| `atmospheric` \| `red-herring`) | Payoff / Relevance Chapter(s) | Resolution Status (`open` \| `partial` \| `resolved` \| `intentionally-open` \| `seed-only`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `CLU-001` | `<example item>` | `object` | `Ch. 1, Sc. 2` | `<contrast / deliberate description>` | `<surface observation>` | `<who noticed vs. who missed it>` | `<hidden truth>` | `genuine` | `Ch. 9, Ch. 14` | `open` |

### Rules for Updating
1. Add entries during Stage 2/3 planning and whenever drafting introduces an emphasized detail.
2. Update `What the Reader Knows`, `What Each Key Character Knows`, and `Resolution Status` after every chapter batch.
3. Before finishing the manuscript, audit every `genuine`, `misleading`, and `incomplete` entry:
   - Genuine clues must pay off or be clearly accounted for.
   - Misleading details / red herrings must be logically explained—never left as sloppy contradictions.
   - `intentionally-open` items must be **deliberate** ambiguity (see `genres/HORROR.md` and `UNIVERSAL_STORYTELLING_STANDARDS.md`), never forgotten plot threads.
4. For **Mystery / Detective / Thriller**, also verify fair-play readability: could an attentive reader recognize the key clues before the reveal?

---

## 3. Production Timeline Ledger

Track every scene's chronological placement so elapsed time, travel, daylight, deadlines, and character whereabouts never drift.

| Chapter | Scene | In-Story Date & Day of Week | Time / Window | Location | Characters Present | Key Events / State Change | Elapsed Time Since Previous Scene | External / Historical / World Notes |
| :---: | :---: | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `1` | `1` | `Monday, YYYY-MM-DD` *(or fictional calendar)* | `06:30` | `<location>` | `<names>` | `<what changes>` | `—` | `<weather, school/work cycle, canon anchor>` |

---

## 4. Long-Term Continuity & Story Expansion Record (Strictly Private)

Use this section for **every** story so future installments can retrieve verified continuity facts without confusing speculative ideas with canon. For pure standalone stories with no planned continuation, keep Sections B and C marked `None — standalone story`.

> **Standalone Closure Rule:** Never plant forced cliffhangers or withhold essential answers simply to force a sequel. Even planned continuations must satisfy on their own terms.
> **Canon Status Discipline:** Label every entry explicitly as **`CONFIRMED CANON`**, **`PLANNED DEVELOPMENT`**, or **`SPECULATIVE OPPORTUNITY`**. Speculative ideas never automatically become canon commitments.

### A. Established Continuity Snapshot (`CONFIRMED CANON` — End of Story)
- **Story Title & Continuity / Expansion Classification:** `<title>` · `<SACRED-TIMELINE | AU>` · `<1–6 Story Expansion Plan>`
- **Established Chronology:** `<start/end dates, era anchor, link to TIMELINE.md>`
- **Established Major Events:**
- **Relevant Characters & Organizations (state/development changes):**
- **Important Historical Events & Major Worldbuilding Facts:**
- **Important Locations (new or altered):**
- **Significant Relationship Shifts:**
- **Important Objects & Discoveries:**
- **Significant Unresolved Developments (deliberate vs. open):**
- **Details Future Installments Must Preserve:**

### B. Confirmed Continuation Plans (`PLANNED DEVELOPMENT`)
*(Only explicitly intended future projects. Leave as `None — standalone story` if none are confirmed.)*

| Plan ID | Type (`sequel` \| `prequel` \| `trilogy-installment` \| `season` \| `campaign` \| `arc` \| `spin-off`) | Planned Title / Working Concept | Status (`confirmed-plan`) | Dependencies on This Story / Other Installments | Details Future Installments Must Preserve |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `PLAN-001` | `sequel` | `<none — example>` | `confirmed-plan` | `<prereq events/states>` | `<rules/chronology/arcs>` |

### C. Deliberately Planted Future-Story Seeds & Potential Opportunities (`SPECULATIVE OPPORTUNITY` — Not Canon Commitments)
*(Optional narrative possibilities only. Do **not** turn every unresolved detail into a sequel hook.)*

| Seed / Opp ID | Category (`sequel` \| `prequel` \| `spin-off` \| `character-continuation` \| `organization` \| `historical-event` \| `location` \| `unresolved-event` \| `worldbuilding-expansion`) | Description | First / Last Reference (`Ch.`) | Narrative Relevance | Potential Future Direction | Status (`speculative-optional`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `OPP-001` | `spin-off` | `<brief description>` | `Ch. 6` | `<why it feels natural in-world>` | `<how a later story could explore it>` | `speculative-optional` |

### D. Natural Closure & Franchise Check
- **Does this story's central conflict resolve cleanly on its own?** `Yes / No — explain`
- **Natural closure point for the broader arc/series/universe (if any):**
- **Connected universe-level record updated (`UNIVERSE_CONTINUITY.md`)?** `Yes (path) / N/A — standalone`
