# Canon Timeline Update Protocol (`SACRED-TIMELINE`)

This protocol governs how **Greg** updates the Fablefold **Sacred Timeline (`SACRED-TIMELINE`)** whenever a new Sacred Timeline story is completed and **approved** by the Project Owner.

> [!IMPORTANT]
> - **Approval Gate:** Never update `MASTER_EVENT_LEDGER.md`, `MAIN_CANON_TIMELINE.md`, `CHARACTER_LIFECOURSE_REGISTER.md`, or `CURRENT-TIMELINE-HANDOFF.md` from an unapproved draft, outline, or work-in-progress manuscript.
> - **AU Isolation:** Alternate Universe (`AU`) stories maintain their own chronology solely inside `story-workspace/universes/<story-slug>/TIMELINE.md`. **Never** add AU events to the Sacred Timeline ledger or handoff.

---

## Step 1 — Identify Story Placement

Determine from the approved story's `STORY_METADATA.md`, `STORY_BIBLE.md`, `TIMELINE.md`, and final chapters:
1. **Story Date or Date Range** (`YYYY-MM-DD`, month/year, or exact start-to-end range).
2. **Story Era** (Era 1–9 on [`MAIN_CANON_TIMELINE.md`](../canon-packs/yuu-household/MAIN_CANON_TIMELINE.md)).
3. **Characters Involved** (which of the 13 household members, grandparents, parents, or supporting characters appear).
4. **Relevant Existing Events** (`Event ID` references in [`MASTER_EVENT_LEDGER.md`](../canon-packs/yuu-household/MASTER_EVENT_LEDGER.md)).
5. **Relative Chronological Position:** Whether the story takes place **before**, **between**, or **after** existing ledger events.

---

## Step 2 — Validate Chronology

Before extracting events, verify the approved story against:
1. **Character Ages:** Compute exact ages on the story's dates using fixed birth dates and the formula in [`CHARACTER_LIFECOURSE_REGISTER.md`](../canon-packs/yuu-household/CHARACTER_LIFECOURSE_REGISTER.md).
2. **Birthdays:** Check whether any character's birthday occurs during the story window (`2005–2008`, leap-year rule for Yuume).
3. **School & College Stages:** Verify Japanese April–March academic progression and semester placement for that date.
4. **Employment & Career Status:** Check graduation/employment continuity against prior confirmed events.
5. **Living Arrangements:** Verify whether the story precedes phased 2026 move-in (`HOME-0003`), occurs during it, or takes place after full settlement (`HOME-0005` / `HOME-0006`). Also verify Langley Verica's presence (`DROID-0002`, mid–late 2026 onward).
6. **Previously Established Events:** Ensure zero contradictions with prior `CONFIRMED` events.
7. **Real-World Historical Circumstances:** Cross-check [`REAL_WORLD_HISTORICAL_REFERENCES.md`](../canon-packs/yuu-household/REAL_WORLD_HISTORICAL_REFERENCES.md) for relevant Japanese laws, school schedules, COVID-19 measures, or regional Fukuoka events.

---

## Step 3 — Extract New Canon Events

Identify every significant new canon event established by the approved story (e.g., graduations, new jobs, major household milestones, newly confirmed school/family facts, significant relational/character shifts, resolved `UNRESOLVED` details):
1. Assign a **unique, stable Event ID** (`STORY-XXXX` or domain-specific `FAM-XXXX`, `EDU-XXXX`, `HOME-XXXX`, `DROID-XXXX`, `CAR-XXXX`).
2. Record the **Date** and **Date Confidence** (`EXACT`, `MONTH`, `YEAR`, `RANGE`, `PROVISIONAL`, or `UNKNOWN`).
3. Record `Source` (`Approved Story`) and `Story Reference` (`<story-slug>, Ch. N`).
4. Set `Status` to `CONFIRMED` only for events explicitly established in the approved story (never upgrade unrelated `PROVISIONAL` items silently).

---

## Step 4 — Check for Conflicts

Compare all extracted events against [`MASTER_EVENT_LEDGER.md`](../canon-packs/yuu-household/MASTER_EVENT_LEDGER.md):
- Date conflicts or impossible travel/elapsed-time overlaps
- Character age or birthday conflicts
- Education cohort or semester conflicts
- Relationship or family-branch conflicts
- Location or living-arrangement conflicts
- Contradictions with previous Sacred Timeline stories
- Conflicts with real-world Japanese historical facts

**Rule:** Never silently overwrite established canon. If a conflict requires a creative decision or resolution, report it to the Project Owner for explicit approval before updating canon files.

---

## Step 5 — Update Authoritative Documents

Once conflict-free (and approved):
1. Update [`MASTER_EVENT_LEDGER.md`](../canon-packs/yuu-household/MASTER_EVENT_LEDGER.md) in chronological order (marking any newly resolved `PROVISIONAL`/`UNRESOLVED` items if ratified, or logging `SUPERSEDED` provenance if explicitly replaced).
2. Update [`MAIN_CANON_TIMELINE.md`](../canon-packs/yuu-household/MAIN_CANON_TIMELINE.md) era summaries if the story adds a major era milestone or resolves an era boundary (never duplicate the full ledger).
3. Update [`CHARACTER_LIFECOURSE_REGISTER.md`](../canon-packs/yuu-household/CHARACTER_LIFECOURSE_REGISTER.md) if any sister's university/major, graduation, employment, living arrangement, or future milestone was newly confirmed.
4. Update relevant files in `story-workspace/canon-packs/yuu-household/` (such as `CHARACTER_ROSTER.md`, `characters/*.md`, `TIMELINE_DECISIONS_REQUIRED.md`, or `HOUSEHOLD_CANON_DETAILS.md`) if permanent canon details were resolved.
5. Update [`CURRENT-TIMELINE-HANDOFF.md`](../canon-packs/yuu-household/CURRENT-TIMELINE-HANDOFF.md) to reflect the latest approved chronological state (advancing `Current chronological date` only when the approved story advances the household's latest present-day frontier; for historical/flashback stories, record the newly established historical anchor without moving the present-day frontier backward).
6. Update `story-workspace/universes/<story-slug>/STORY_METADATA.md` and `CHANGELOG.md` as appropriate.

---

## Step 6 — Validate and Version

Before finishing the update:
1. Bump the `Snapshot version` in [`CURRENT-TIMELINE-HANDOFF.md`](../canon-packs/yuu-household/CURRENT-TIMELINE-HANDOFF.md) (e.g., `v1.0.0` -> `v1.1.0`) and append an entry to its update log recording:
   - Previous snapshot version
   - New snapshot version
   - Story incorporated (`slug` + title)
   - New Event IDs added
   - Documents changed
   - Any remaining or newly opened unresolved questions
2. Re-verify age math, Japanese school progression, cross-document Markdown links, and zero-Axel hygiene.
