# Fablefold Canon Consolidation & Axel Exclusion Report

**Date:** 2026-12-13  
**Reference Canon Source:** `/home/axel/Development/AXELZEED/` *(unmodified, read-only; user VTuber/personal lore untouched)*  
**Target Workspace:** `/home/axel/Development/FableFold/story-workspace/`  
**Outcome:** Consolidated Fablefold fiction onto **one Sacred Timeline** + **independent Alternate Universes (`AU`)**, permanently removing Edgi Axel and Axel Zeed from active Fablefold canon, templates, and eligible stories while preserving owner-authorized exclusions.

---

## 1. Fundamental Decisions Applied

1. **Two Continuity Categories Only (`SACRED-TIMELINE` and `AU`):**
   - Eliminated earlier multi-tier splits (`C1-VTUBER` / `C2-HOUSEHOLD` / `C3-AU` / `ORIGINAL`), parallel household timelines, and `axel_present` vs. `standalone` configuration branching.
   - Established **one Sacred Timeline (`SACRED-TIMELINE`)**: continuous Earth history in **Fukuoka Prefecture, Japan** (shared mansion in **Fukuoka City, Nishi Ward**, Imajuku–Itoshima side) centered on the **13 Yuu Household members** (`12` human first-cousin sisters across six Mizuno family branches retaining their legal surnames + female floating cat-droid **Langley Verica** / `L.A.N.G.L.E.Y.`).
   - Retained **Alternate Universes (`AU`)** as independent, self-contained worlds whose events never modify the Sacred Timeline (including `canon_packs: []` support for original non-Yuu AU casts).
2. **Self-Insert Exclusion in Fablefold Fiction:**
   - Removed all fictional entries, relationship notes, bedroom allocations, motorcycle provenance, VTuber researcher/creator backstories (`Zeryuz Corporation`, `Xapphire Island`, `Project AZ`, `Subject 018`, `Zen.AI`, `HMV`), and generation switches tied to **Edgi Axel** or **Axel Zeed** across `canon-packs/yuu-household/`, `production-guidelines/`, and workspace indices.
   - Enforced the principle that the user is strictly the **reader**, with zero substitute protagonist replacement.
3. **Authorship & Quality Governance Standardized:**
   - Formalized role separation (`ChatGPT` for creative development/outlining -> `Greg` for manuscript production, revision, and publishing -> `Project Owner` as reader) across updated production guidelines and prompt templates.

---

## 2. What Changed

- **`story-workspace/canon-packs/yuu-household/`:**
  - Updated `README.md`, `CANON_OVERVIEW.md`, `CHARACTER_ROSTER.md`, `MAIN_CANON_TIMELINE.md`, `HOUSEHOLD_CANON_DETAILS.md`, `LOCATIONS.md`, `MANSION_LAYOUT.md`, `DAILY_ROUTINES.md`, `RELATIONSHIPS.md`, `SUPPORTING_CHARACTERS.md`, and `VEHICLE_REGISTRY.md` to reflect the consolidated Sacred Timeline (`SACRED-TIMELINE`) vs. `AU` architecture with zero Axel/VTuber lore.
  - Updated all 13 character profiles (`characters/01-yuuna.md`–`13-langley.md`), removing `Continuity 1` VTuber origin blocks and `Axel-Present vs. Standalone` sections while preserving established personalities, speech quirks, hobbies, mentor pairings, sisterhood dynamics, Fukuoka legal surnames, 2026 ages, `she/her` pronouns, and Langley Verica's primary floating cat-droid specs (`robotic cat head`, `compact triangular floating body`, `hover propulsion`, `USB-like mechanical tail`) + `AU`-only options.
- **`story-workspace/production-guidelines/` & Indices:**
  - Updated `story-workspace/README.md`, `canon-packs/README.md`, `universes/README.md`, `CONTINUITY_RULES.md`, `CHARACTER_DESIGN_GUIDELINES.md`, `WRITING_STANDARDS.md`, and `PUBLISHING_GUIDELINES.md`.
  - Updated `STORY_CREATION_WORKFLOW.md` and `STORY_PRODUCTION_PROMPT_TEMPLATE.md` to require `SACRED-TIMELINE` vs. `AU`, explicit timeline placement, canon references, story-specific adaptations, continuity restrictions, and zero Axel-present toggles.
- **Preserved AU Metadata Updates (`story-workspace/universes/`):**
  - Updated `continuity_group: "C3-AU"` -> `continuity_category: "AU"` and removed `axel_present: false` across `the-four-crowns/STORY_METADATA.md`, `resident-evil-the-last-days/STORY_METADATA.md` (and reworded line 40 in `STORY_BIBLE.md` / line 45 in `STORY_METADATA.md` to state `"thirteen self-governed members"` without an `"Axel"` token), and `hogwarts-other-side-great-hall/` (`STORY_METADATA.md` + `book-01` through `book-08` `BOOK_METADATA.md`).
- **Tests & Changelog:**
  - Removed `tests/unit/ito-college-companion.test.ts` and updated `tests/unit/chapter-summaries.test.ts` to cover the remaining `6` published stories (`131` chapters).

---

## 3. What Was Preserved vs. Removed

### Removed Permanently (Per Explicit Project Owner Directives)
- **`december-at-the-yuu-household`:** Removed from active workspace and Supabase (`fafe8ec1-b5c7-46e3-ac86-e1dd2f1b4831`, `32` chapters); the owner also deleted `story-workspace/archive/december-at-the-yuu-household/`, which was intentionally not restored.
- **`ito-college` (*Between Classes & Heartbeats*):** Removed directly without creating an archive folder (per explicit owner instruction) from `story-workspace/universes/ito-college/`, `tests/unit/ito-college-companion.test.ts`, and live Supabase (`55498714-4e37-443c-b94a-8812bd9aba09`, `33` chapters, `1` companion, `1` reading progress row). Ready for a future clean AU remake without Axel.

### Preserved Intact
- **`hogwarts-other-side-great-hall` (Books 1–3 published, Books 4–8 draft):** All chapters and AU continuity preserved untouched.
- **`resident-evil-the-last-days` (21 published chapters):** All chapters and 1998 Raccoon City AU continuity preserved untouched.
- **`the-four-crowns` (32 published chapters):** All chapters and age-of-sail AU continuity preserved untouched.
- **`the-sprite-a-world-divided` (24 published chapters):** **Explicit Owner Exclusion** — preserved 100% unmodified in workspace, tests (`tests/unit/the-sprite-companion.test.ts`), and Supabase per explicit direction (`"keep that as it is for the sprite dont modify anything"`).
- **Application Runtime & DB Schema (`src/`, `supabase/migrations/`):** Unmodified; existing schema handles all continuity requirements natively.
- **External Repo (`/home/axel/Development/AXELZEED/`):** Unmodified; user's VTuber and real-world personal lore remain separate from Fablefold.

---

## 4. Remaining Unresolved Sacred Timeline Details (`UNRESOLVED` / `PROPOSED`)

Maintained explicitly without fabrication in `story-workspace/canon-packs/yuu-household/`:
- **`UNRESOLVED`:** Maternal grandparents' ages and detailed biographies (`Mizuno Shigeru`, `Mizuno Fumiko`); birth order and pre-marriage histories of the six Mizuno siblings; all twelve parents' specific professions, workplaces, and marriage stories; founding date/management of `Mizuno Development & Engineering Co., Ltd.`; exact childhood milestones, schools in Fukuoka, childhood friends/rivalries, and *Yuu-kai* incidents; exact 2026 external majors/jobs/romances and budget splits; mansion street address and acquisition history in Nishi Ward; Langley Verica's activation/birthday date, creators, robotics lab details, legal status, and exact dimensions; sisters' canonical hair/eye colors and everyday outfits.
- **`PROPOSED`:** Multi-floor Fukuoka mansion design (`MANSION_LAYOUT.md`), *Mizuno Development & Engineering Co., Ltd.*, Langley Verica's Fukuoka robotics project link, and Langley's `AU`-only Human profile (`age 20`).
- **Flagged Minor Source Note:** `09-yuume.md` preserves `"0% Off Stickers"` from historical source notes as a likely source typo (`50%` or `20%` Off).
