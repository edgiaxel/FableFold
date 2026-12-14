# Worldbuilding, Timeline & Continuity Rules

Long-form fiction stays immersive when settings, chronology, and character knowledge remain coherent from Chapter 1 to the finale.

---

## 1. Fundamental Two-Category Continuity System

Fablefold has **exactly two continuity categories**:

1. **`SACRED-TIMELINE` — Main Canon (`main-canon`):**
   - The single continuous, authoritative Earth timeline of the **Yuu Household** in **Fukuoka Prefecture, Japan** (`story-workspace/canon-packs/yuu-household/`).
   - Features the **thirteen household members** (`12` human first-cousin sisters across six Mizuno family branches retaining their legal surnames + female floating cat-droid **Langley Verica** / `L.A.N.G.L.E.Y.`), their living Mizuno grandparents and parents, and their shared mansion in Fukuoka City, Nishi Ward.
   - Main-canon stories may take place earlier or later (childhood *Yuu-kai*, high school, family gatherings, move-in, December/seasonal events, daily life, future chapters), but every story **must fit the established Sacred Timeline chronology** and never contradict prior events, relationships, or canon facts.
2. **`AU` — Alternate Universes (`standalone-au` or `standalone-original`):**
   - Independent, self-contained worlds (fantasy, horror, age of sail, school magic, cyberpunk, sci-fi, or completely original stories with `canon_packs: []`).
   - An AU may reinterpret characters, ages, eras, and settings cleanly inside its own `STORY_BIBLE.md` and `CHARACTERS.md`, **but AU events never silently modify or feed back into the Sacred Timeline**.

Do **not** create extra continuity categories, parallel main timelines, or split household branches.

---

## 2. Mandatory Self-Insert Exclusion (No Axel in Fablefold Fiction)

- **Edgi Axel and Axel Zeed are permanently excluded from all Fablefold fictional stories**, the Sacred Timeline, the Yuu Household canon pack, new story prompts, and future AUs.
- Never add Axel-present modes, standalone-vs-Axel household branches, older-cousin/brother-figure roles, researcher/scientist creator backstories, or user narrator avatars.
- Never replace Axel with a renamed substitute character performing the same self-insert role. If a story needs a viewpoint or supporting role, use an appropriate existing household character or an independent supporting character.
- The user is strictly **the reader**, never an in-story character or interactive roleplay participant.

---

## 3. Mandatory Pre-Generation Continuity Declaration

Before outlining or drafting any story, **ChatGPT** (creative authority) and **Greg** (production & QA) must declare these fields explicitly in `STORY_METADATA.md` and `STORY_BIBLE.md`:

1. **Continuity Category:** `SACRED-TIMELINE` or `AU`.
2. **Selected Canon Pack(s):** Exact folder names under `canon-packs/` (e.g., `["yuu-household"]`), or `[]` for an original AU.
3. **Timeline Placement:** Specific era/calendar placement on the Sacred Timeline, or AU-specific chronological baseline.
4. **Character Interpretations & Support Cast:** Human sisters in Fukuoka (`SACRED-TIMELINE`), AU-adapted forms (`AU`), or standalone original cast.
5. **Langley Verica's Physical Form:** Mandatory `droid` (floating cat-droid) on `SACRED-TIMELINE`; `droid`, `human-au`, or `omitted` (or `not-applicable` for original stories) in `AU`.
6. **Story-Specific Restrictions & Adaptations:** Local setting rules and explicit list of anything intentionally adapted for an AU.

**Strict Isolation Guardrails:**
- Do **not** assume all stories share the Sacred Timeline.
- Do **not** allow AU events, deaths, injuries, or secrets to leak into the Sacred Timeline or another unrelated AU.
- Do **not** publish any story or chapter without passing all continuity and quality verification checks in `WRITING_STANDARDS.md` and `PUBLISHING_GUIDELINES.md`.

---

## 4. Canon Layering, Roles & Publishing Gate

- **Canon packs are read-only during story production.** Never modify `canon-packs/yuu-household/` to reflect single-story AU twists.
- **Authoring Role Split:** **ChatGPT** develops the story concept, canon selection, character/world design, and chapter-by-chapter outline; **Greg** executes file creation, manuscript production, revision, continuity validation, and Supabase publication faithfully without overriding approved creative direction (`STORY_CREATION_WORKFLOW.md`).
- **Required Universe Documents:** Every active universe maintains `STORY_METADATA.md`, `STORY_BIBLE.md`, `CHARACTERS.md`, `WORLD_BUILDING.md` (or `WORLDBUILDING.md`), `TIMELINE.md`, `STORY_OUTLINE.md`, `CONTINUITY.md`, and `chapters/*.md`.

---

## 5. Timeline Discipline & Unresolved Details

- **Track elapsed time, whereabouts, and information asymmetry** across chapters in `CONTINUITY.md`.
- **Handle `UNRESOLVED` canon details properly:** Respect explicitly unresolved boundaries on the Sacred Timeline (such as parents' exact workplaces, childhood schools, street address, or external careers) rather than inventing contradicting answers silently. Inside an isolated `AU`, define local details cleanly inside `STORY_BIBLE.md`.
- **Preserve core traits without contradicting `she/her` pronouns:** Keep all twelve sisters (especially **Yuusei**) and **Langley Verica** `she/her` across all stories unless an intentional original character is independently created outside `yuu-household`.
