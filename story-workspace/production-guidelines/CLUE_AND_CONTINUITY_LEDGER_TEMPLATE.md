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
1. Add entries during Stage 1/2 planning and whenever drafting introduces an emphasized detail.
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

## 4. Continuity Record & Optional Future Expansion Notes

Use this section **only** when the story supports future continuity (leave as `None — standalone story` when no continuation is intended).

> **Standalone Closure Rule:** Never plant forced cliffhangers or withhold the central conflict's payoff just to reserve a sequel. A standalone story must remain satisfying even if no follow-up is ever written.

### A. Established Continuity Snapshot (End of Story)
- **Established major events:**
- **Character state & development changes:**
- **Important locations (new or altered):**
- **Significant relationship shifts:**
- **Important objects & discoveries:**
- **Unresolved questions (deliberate vs. open):**

### B. Deliberately Planted Expansion Seeds (Optional)

| Seed ID | Category (`sequel` \| `prequel` \| `spin-off` \| `character-continuation` \| `worldbuilding-expansion` \| `historical-event` \| `secondary-character`) | Seed Description | First / Last Reference (`Ch.`) | Narrative Relevance | Potential Future Development | Required? (`optional` only) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `SEED-001` | `spin-off` | `<brief description>` | `Ch. 6` | `<why it feels natural in-world>` | `<how a later story could explore it>` | `optional` |

### C. Natural Endpoint Confirmation
- **Does this story's central conflict resolve cleanly on its own?** `Yes / No — explain`
- **Natural closure point for the broader arc/franchise (if any):**
