# Worldbuilding, Continuity & Timeline Rules

Long-form fiction remains immersive when settings, chronology, world rules, and character knowledge stay coherent from Chapter 1 through the finale.

---

## 1. Two-Category Architecture & Four Story Classifications

Fablefold keeps **two top-level `continuity_category` values** for metadata/schema compatibility while supporting **four explicit story classifications**:

| `continuity_category` | Story Classification | `continuity_track` / Metadata | Scope & Isolation Rule |
| :--- | :--- | :--- | :--- |
| **`SACRED-TIMELINE`** | **1. Sacred Timeline / Main Canon** | `continuity_track: "main-canon"` | Single continuous Earth timeline of the **Yuu Household** in **Fukuoka Prefecture, Japan** (`canon-packs/yuu-household/`). Authoritative canon; never create parallel main timelines. |
| **`AU`** | **2. Existing AU** | `continuity_track: "standalone-au"` (or `"standalone-original"`) + `shared_continuity_with: ["<parent-slug>"]` | Sequel, prequel, spin-off, parallel story, or continuation sharing an explicitly declared existing AU's rules and timeline. |
| **`AU`** | **3. New Independent AU** | `continuity_track: "standalone-au"` (or `"standalone-original"`) + `shared_continuity_with: []` | Fresh self-contained fictional world (with `yuu-household`, another canon pack, or `canon_packs: []`) that may support future stories later. |
| **`AU`** | **4. Standalone Story (No Intended Continuation)** | `continuity_track: "standalone-au"` / `"standalone-original"` + `continuation_intent: "standalone"` | Complete self-contained work with zero planned sequel/expansion obligations. Must still resolve cleanly on its own. |

**Strict Isolation Guardrails:**
- Do **not** silently merge independent continuities or modify established canon without explicit authorization.
- **AU events never leak into the Sacred Timeline** or into unrelated AUs.
- Do **not** assume a story uses the Sacred Timeline, Fukuoka, the Mizuno family tree, or the floating cat-droid form unless `continuity_category: "SACRED-TIMELINE"` or the AU brief explicitly chooses them.
- **Independent Threat Principle:** External forces, historical tragedies, conspiracies, or supernatural/horror phenomena do **not** have to originate from the protagonists, their family history, or their cast count (`12`/`13`). A world should feel as though it existed before the characters walked into it (see [`genres/HORROR.md`](./genres/HORROR.md) and [`CHARACTER_DESIGN_GUIDELINES.md`](./CHARACTER_DESIGN_GUIDELINES.md)).

---

## 2. Mandatory Self-Insert Exclusion (No Axel in Fablefold Fiction)

- **Edgi Axel and Axel Zeed are permanently excluded** from all Fablefold fictional stories, the Sacred Timeline, the Yuu Household canon pack, new prompts, and future AUs.
- Never add Axel-present modes, branching main-canon toggles, older-cousin/brother-figure stand-ins, researcher/creator avatars, or user narrator personas.
- The user is strictly **the reader**, never an in-story character or interactive roleplay participant.

---

## 3. Mandatory Pre-Generation Continuity Declaration

Before planning or drafting any story, **ChatGPT** (Creative Director) and **Greg** (Planning & Execution) declare these fields in `STORY_METADATA.md` and `STORY_BIBLE.md`:

1. **Continuity Category & Classification:** `SACRED-TIMELINE` or `AU` + exact classification (`main-canon` / existing AU / new independent AU / standalone no continuation).
2. **Selected Canon Pack(s):** Exact folders under `canon-packs/` (e.g., `["yuu-household"]`) or `[]` for an original cast.
3. **Timeline Placement:** Exact date/date range and Sacred Timeline era, or independent AU chronology.
4. **Character & Relationship Configuration:** Which identities, relationships, surnames, histories, and households are **retained, modified, or discarded** (never assuming Sacred Timeline family ties inside an AU).
5. **Langley Verica's Form (`langley_form`):** Mandatory `droid` (floating cat-droid) on `SACRED-TIMELINE`; `droid`, `human-au`, `omitted`, or `not-applicable` in `AU`.
6. **Genre Selection:** `primary_genre`, `secondary_genres`, and `slice_of_life_mode` (`daily-chronicle` / `narrative` / `combined`, when applicable).
7. **Story-Specific Rules & Restrictions:** Local worldbuilding rules, declared historical fact-vs-fiction notes, or intentional AU adaptations.

---

## 4. Canon Pack Integrity & Sacred Timeline Protocol

- **Canon packs are read-only during story production.** Never edit `story-workspace/canon-packs/yuu-household/` to accommodate AU twists or unapproved drafts.
- **Protect `UNRESOLVED` details:** On the `SACRED-TIMELINE`, respect explicitly `UNRESOLVED` fields (parents' exact workplaces, childhood schools, street address, external careers, etc.) instead of silently inventing permanent canon. Inside an isolated `AU`, define local details cleanly in `STORY_BIBLE.md`.
- **Sacred Timeline stories require:** [`CURRENT-TIMELINE-HANDOFF.md`](../canon-packs/yuu-household/CURRENT-TIMELINE-HANDOFF.md), [`MASTER_EVENT_LEDGER.md`](../canon-packs/yuu-household/MASTER_EVENT_LEDGER.md), [`CHARACTER_LIFECOURSE_REGISTER.md`](../canon-packs/yuu-household/CHARACTER_LIFECOURSE_REGISTER.md), and [`REAL_WORLD_HISTORICAL_REFERENCES.md`](../canon-packs/yuu-household/REAL_WORLD_HISTORICAL_REFERENCES.md) — using fixed birth dates (`2005–2008`) and Japan's April–March academic calendar.
- **Post-approval updates only:** After a finished `SACRED-TIMELINE` story receives owner approval, follow [`CANON_TIMELINE_UPDATE_PROTOCOL.md`](./CANON_TIMELINE_UPDATE_PROTOCOL.md). Never update official canon from outlines or unapproved drafts.

---

## 5. Private Production Records (Chronology, Clues & Future Continuity)

Every active story maintains inside `story-workspace/universes/<story-slug>/`:
- `STORY_METADATA.md`, `STORY_BIBLE.md`, `CHARACTERS.md` (or `characters/`), `WORLD_BUILDING.md` (or `WORLDBUILDING.md`), `TIMELINE.md`, `STORY_OUTLINE.md`, `CONTINUITY.md`, `PRODUCTION_LOG.md`, `chapters/*.md`
- `STORY-PRODUCTION-PLAN.md` (Pass 1/2 planning & validation record)
- `CLUE_LEDGER.md` (or private ledger sections inside `CONTINUITY.md` / `TIMELINE.md`) following [`CLUE_AND_CONTINUITY_LEDGER_TEMPLATE.md`](./CLUE_AND_CONTINUITY_LEDGER_TEMPLATE.md)

Track elapsed time, day-of-week/dates, character whereabouts, injuries, physical possessions, and **knowledge asymmetry** (what the reader knows vs. what each character knows vs. what remains hidden).

---

## 6. Story Expansion Plan, Franchise & Long-Term Continuity Policy

Every new story must declare a **Story Expansion Plan** during Stage 1/2 (orthogonally alongside its `SACRED-TIMELINE` or `AU` continuity category—for example, an `AU` can be standalone, a trilogy's first installment, or part of a multi-campaign shared universe):

1. **Standalone** — One complete story with no planned continuation.
2. **Standalone with optional expansion potential** — Complete on its own, with natural room if future stories are ever commissioned.
3. **First installment of a planned continuation** — Opens a confirmed sequel, duology, trilogy, or longer arc while delivering satisfying closure for installment one.
4. **One installment within a planned series** — Belongs to a defined multi-story series or sequence.
5. **Part of a larger shared universe** — One independent or intersecting story inside an established shared fictional setting.
6. **Multi-season or multi-campaign narrative** — Structured across multiple seasons, campaigns, or major eras.

### Separate Confirmed Continuation Plans from Potential Future Opportunities
Every continuity record must keep these three statuses **strictly distinct**:
- **`CONFIRMED CANON`:** Facts and events established inside completed/approved stories (or authoritative `SACRED-TIMELINE` records).
- **`PLANNED DEVELOPMENT` (Confirmed Continuation Plans):** Explicitly intended future projects (e.g., a confirmed sequel, planned second season, trilogy structure, planned prequel, confirmed character spin-off) plus dependencies between installments.
- **`SPECULATIVE OPPORTUNITY` (Potential Future Opportunities):** Narrative possibilities that *may* be explored later (an organization, a secondary character's independent background, a historical conflict, an interesting location, or an unresolved thread).

Rules:
- Potential opportunities **never** automatically become canon commitments.
- Do **not** turn every unresolved detail into a sequel hook.
- Do **not** force franchise expansion where it would damage the original story.
- Keep potential franchise opportunities inside private production notes; never spoil or pitch them unasked to a spoiler-blind reader.

### Standalone Closure & Future Expansion
Future-story potential must **never** undermine the current story's conclusion:
- A story can resolve its central conflict cleanly while leaving a wider world naturally alive (for example: a completed military campaign while a larger organization remains active; a resolved supernatural incident in a world where others may exist; a completed personal journey in a larger universe; a concluded political conflict with unrelated developments elsewhere; a completed mystery with unrelated historical questions remaining).
- Do **not** artificially withhold essential answers simply to force a sequel.
- Every installment must feel satisfying on its own terms.

### Long-Term Continuity Records & Retrieval
- **Per-story record:** Maintain established chronology, confirmed plans, and speculative opportunities in `story-workspace/universes/<story-slug>/CLUE_LEDGER.md` (§4) and `CONTINUITY.md` using [`CLUE_AND_CONTINUITY_LEDGER_TEMPLATE.md`](./CLUE_AND_CONTINUITY_LEDGER_TEMPLATE.md).
- **Multi-story universe/series record (optional, create only when needed):** When a series, multi-season/campaign project, or shared AU spans (or is confirmed to span) multiple installments, maintain a private universe-level continuity index (e.g., `story-workspace/universes/<universe-slug>/UNIVERSE_CONTINUITY.md` or in the parent series folder) linking established canon, confirmed installment dependencies, and speculative opportunities across stories.
- **Mandatory retrieval for future installments:** Whenever a sequel, prequel, spin-off, next season/campaign, or same-universe story is commissioned, **both** ChatGPT (Creative Director) and Greg must consult the relevant `SACRED-TIMELINE` and/or AU continuity records **before** finalizing the new blueprint.
