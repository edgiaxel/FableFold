# ALL HEROES: THE FIRST CLASS — Consolidated Pass 1 Review Packet (For ChatGPT Creative Director)

> [!CAUTION]
> **STRICTLY PRIVATE PRODUCTION BUNDLE — NEVER PUBLISH TO SUPABASE OR SHOW TO A SPOILER-BLIND READER.**
> This single Markdown file bundles **all 9 Pass 1 production documents** for **ALL HEROES: THE SUPERPOWERED SOCIETY** (`all-heroes`) and **Season 1: *The First Class*** (`all-heroes-the-first-class`) verbatim, so the entire Pass 1 package can be handed to ChatGPT in one attachment for Creative Director review and Pass 2 authorization.
>
> **Source-of-truth note:** Individual modular files live under `story-workspace/universes/all-heroes-the-first-class/`. Edit those source files directly during Pass 2 rather than treating this snapshot bundle as a separate canon source.
>
> **Workflow Gate:** **PASS 1 COMPLETE — STOP BEFORE DRAFTING.** Zero manuscript chapters, prologues, opening scenes, or scripted manuscript dialogue exist.

## Packet Contents (Review Order)

1. [`STORY-PRODUCTION-PLAN.md`](#doc-01) (92,030 bytes)
2. [`STORY_METADATA.md`](#doc-02) (3,337 bytes)
3. [`WORLD_BIBLE.md`](#doc-03) (15,354 bytes)
4. [`ABILITY_REGISTER.md`](#doc-04) (26,890 bytes)
5. [`INSTITUTION_REGISTER.md`](#doc-05) (12,595 bytes)
6. [`CHARACTER_CONTINUITY.md`](#doc-06) (28,820 bytes)
7. [`TIMELINE_LEDGER.md`](#doc-07) (11,933 bytes)
8. [`CLUE_LEDGER.md`](#doc-08) (7,944 bytes)
9. [`FUTURE_EXPANSION_REGISTER.md`](#doc-09) (6,185 bytes)

---

## Pass 2 Creative Director Review Checklist (Quick Reference)
- Review `STORY-PRODUCTION-PLAN.md` (all 13 Fablefold template sections + all 26 brief items + complete 24-chapter outline).
- Confirm or adjust **`R-01`** (staggered Ch. 2–3 intro split across 12 protagonists).
- Confirm **`R-02`** (`L.A.N.G.L.E.Y.` surname isolation: `AC-04`, zero `Verica` imported vs. alternative).
- Confirm **`R-03`** (4-year collegiate academy, ages 18–19 entering, gap years for Yuuna & Yuusei, preserved day/month birthdays shifted to `PT 75–76`).
- Confirm **`R-04`** (fictional cosmopolitan **Commonwealth of Aldera / Korshaven** & `PT 94–95` calendar mapped to `2114–2115` Gregorian parity).
- Confirm **`R-08`** (`COMPANION_DATA.json` map mode & custom codex categories for Pass 2), **`R-09`** (post-S1 sibling vs. nested folder strategy), **`R-10`** (unforced romance policy), and **`R-11`** (shifting Ch. 20 to `Sat, May 18 10:00–21:58` for a seamless overnight crisis clock).
- Verify `CHARACTER_CONTINUITY.md` (zero Sacred Timeline kinship/surnames, `she/her` for all 12 + `L.A.N.G.L.E.Y.`, zero self-insert).
- Verify `CLUE_LEDGER.md` & `FUTURE_EXPANSION_REGISTER.md` (fair-play payoffs, confirmed vs. speculative strictly separated, standalone Season 1 closure).
- Return one spoiler-free Pass 2 authorization outcome (**Approved**, **Approved with Notes**, or **Revision Required**) without exposing plot details to the reader.


---

<a id="doc-01"></a>

## [DOCUMENT 01 / 09] `STORY-PRODUCTION-PLAN.md`

**Source path:** `story-workspace/universes/all-heroes-the-first-class/STORY-PRODUCTION-PLAN.md`

---

# ALL HEROES: THE FIRST CLASS — Pass 1 Story Production Plan

> [!CAUTION]
> **STRICTLY PRIVATE PRODUCTION DOCUMENTATION — NEVER PUBLISH.**
> **WORKFLOW GATE: PASS 1 COMPLETE — STOP BEFORE DRAFTING.**
> Zero manuscript chapters, prologues, opening scenes, scripted dialogue, or Supabase records have been created.

---

## Schema Cross-Reference (Template §2 × Brief §14)

This plan satisfies **both** Fablefold's 13-section `STORY_PRODUCTION_PROMPT_TEMPLATE.md` schema and all 26 numbered items from the Creative Director's Pass 1 brief:

| Template §2 Section | Brief §14 Items Covered | Dedicated Companion Record |
| :--- | :--- | :--- |
| **1. Story Metadata** | #1 Project Identity, #4 Genre Classification | `STORY_METADATA.md` |
| **2. Applicable Genre Standards** | #4 Genre Classification, Writing/Readability Standards | `story-workspace/production-guidelines/genres/` |
| **3. Canon, Continuity & Story Expansion Classification** | #2 Continuity Classification, #23 Continuity Requirements | `CHARACTER_CONTINUITY.md`, `FUTURE_EXPANSION_REGISTER.md` |
| **4. Setting & Timeline** | #9 Worldbuilding Foundation, #20 Timeline Baseline | `WORLD_BIBLE.md`, `TIMELINE_LEDGER.md` |
| **5. Character & Relationship Configuration** | #12 Character Roster, #13 AU Identities, #14 Ability Register, #15 Relationships | `CHARACTER_CONTINUITY.md`, `ABILITY_REGISTER.md` |
| **6. Worldbuilding Requirements** | #9 Worldbuilding, #10 Scientific & Ability Framework, #11 Political & Institutional Framework, #16 Antagonist Architecture, #17 Central & Secondary Conflicts | `WORLD_BIBLE.md`, `ABILITY_REGISTER.md`, `INSTITUTION_REGISTER.md` |
| **7. Supplied Chapter-by-Chapter Outline** | #18 Season Arc Structure, #19 Detailed 24-Chapter Outline | *Inline in §7 below* |
| **8. Chapter-Specific Production Notes** | #8 Chapter Structure, Scene Flow, Immersive/Companion Unlock Plan | *Inline in §8 below* |
| **9. Important Clues & Continuity Details** | #21 Private Clue Ledger | `CLUE_LEDGER.md` |
| **10. Narrative, Scope & Technical Risks** | #24 Production Risks, #25 Scope-Alignment Audit | *Inline in §10 below* |
| **11. Suggested Improvements** | Targeted Pass 1 Recommendations (CD retains authority) | *Inline in §11 below* |
| **12. Agreed Manuscript Scope & Reading Experience Plan** | #5 Narrative Scope, #6 Expected Word Count, #7 Estimated Reading Time, #25 Scope-Alignment Assessment, #26 Recommended Production Sequence | *Inline in §12 below* |
| **13. Long-Term Continuity & Franchise Plan** | #22 Future Expansion Register, Franchise Roadmap | `FUTURE_EXPANSION_REGISTER.md` |

---

## 1. Story Metadata

- **Franchise:** All Heroes: The Superpowered Society (`series_or_universe_id: "all-heroes"`)
- **Season Title:** *All Heroes: The First Class* (Season 1)
- **Working Slug & Workspace Directory:** `all-heroes-the-first-class` -> `story-workspace/universes/all-heroes-the-first-class/`
- **Publication / Completion Status:** `draft` / `ongoing` (Pass 1 Planning Only)
- **POV & Tense:** Third-person limited, past tense (deliberate rotating ensemble POVs; one POV anchor per scene, clean breaks between switches)
- **Dialogue Style:** `speaker-labeled` (strictly period-free speaker tags per `src/lib/reader/blocks.ts`, max 5 words / 48 chars; e.g., `**Yuuna:**`, `**LANGLEY:**`, `**Capt Santos:**`, `**Dev:**`)
- **Language:** English (Accessible Cinematic Novel Style — clean, modern, emotionally grounded, contextual technical vocabulary, zero jargon dumps; default preference for periods, commas, and colons over em/en dashes inside prose and `fablefold-*` directive JSON)
- **Immersive Components Plan (Pass 2):** Optional `fablefold-scene`, `fablefold-document`, `fablefold-diagram`, and strictly chapter-gated `COMPANION_DATA.json` (recommended `map.mode: "location"` or `"world"` with Korshaven 6-ward layer + KCA campus layer; see Risk `R-08`).
- **Spoiler-Blind Reader:** **YES** — zero plot, twist, clue, fate, or future-expansion disclosures in user-facing reports.
- **Modular Record Mapping (Avoiding Duplication in Pass 2):**
  - `WORLD_BIBLE.md` + `INSTITUTION_REGISTER.md` + `ABILITY_REGISTER.md` -> serve as the Pass 2 worldbuilding/setting bible (`WORLDBUILDING.md` / `STORY_BIBLE.md` references, no duplicate copy-paste).
  - `CHARACTER_CONTINUITY.md` -> serves as Pass 2 `CHARACTERS.md` + relationship/physical continuity ledger.
  - `TIMELINE_LEDGER.md` -> serves as Pass 2 `TIMELINE.md`.
  - `CLUE_LEDGER.md` -> remains strictly private (`CLUE_LEDGER.md`).
  - `FUTURE_EXPANSION_REGISTER.md` -> remains strictly private long-term roadmap alongside `CONTINUITY.md`.
  - `STORY_OUTLINE.md`, `PRODUCTION_LOG.md`, `CHAPTER_SUMMARIES.json`, `COMPANION_DATA.json`, and `chapters/01-*.md`..`24-*.md` are created **only after Pass 2 authorization**.

---

## 2. Applicable Genre Standards

- **Primary Genre:** **Science Fiction** -> `story-workspace/production-guidelines/genres/SCIFI_CYBERPUNK.md`
  - Governs the coherent extraterrestrial biological phenomenon (`1I-C/Ophir`, `ORM`/`RCC`), energy conservation, everyday infrastructural integration, medical/insurance consequences, and synthetic AI legal personhood questions.
- **Secondary Genres:**
  - **Action / Adventure** -> `story-workspace/production-guidelines/genres/ACTION_ADVENTURE.md` (clear spatial choreography, tactical constraints, rescue/evacuation stakes, earned physical toll).
  - **Drama (via Romance / Drama module)** -> `story-workspace/production-guidelines/genres/ROMANCE_DRAMA.md` (earned relationships, interpersonal friction, institutional/family pressure, emotional aftermath; romance strictly organic and optional, zero forced pairing).
  - **Mystery / Thriller** -> `story-workspace/production-guidelines/genres/MYSTERY_THRILLER.md` (fair-play clue tracking, knowledge asymmetry, institutional cover-up investigation, private `CLUE_LEDGER.md`).
- **Political Fiction Pillar:** No dedicated Layer 2 political module currently exists (`genres/README.md` §5 lists Political / Intrigue / Espionage as a candidate future module). Handled as a **Layer 3 narrative pillar** governed by the brief's §9.4 rules (credible multi-stakeholder institutions, competent sincere officials alongside compromised ones, zero cartoonish corruption). See Risk `R-05`.
- **Slice of Life Mode:** `n/a` (while everyday academy life, transit, meals, music rooms, and recovery receive full breathing room per Layer 1 standards!).
- **Loaded Layer 1 Standards:** `UNIVERSAL_STORYTELLING_STANDARDS.md`, `WRITING_STANDARDS.md`, `CHARACTER_DESIGN_GUIDELINES.md`, `CONTINUITY_RULES.md`, `CLUE_AND_CONTINUITY_LEDGER_TEMPLATE.md`, `IMMERSIVE_COMPONENTS.md`, `PUBLISHING_GUIDELINES.md`.
- **Shared Readability Rule:** Every action, rescue, field-exam, and technical sequence satisfies all six points (geography, objective, situation, capabilities/limits, obstacles, consequence) with contextual terminology introduced organically.

---

## 3. Canon, Continuity & Story Expansion Classification

- **Continuity Category:** `AU` (`continuity_track: "standalone-au"`, `continuation_intent: "new-au"`)
- **Story Classification:** **New Independent AU** (`shared_continuity_with: []`)
- **Story Expansion Plan:** **Level 6 — `multi-season-campaign`** (current production commitment: **Season 1 only**; `series_or_universe_id: "all-heroes"`)
- **Canon Pack(s):** `["yuu-household"]` (strictly **read-only** behavioral/name baseline; **zero** edits made to `story-workspace/canon-packs/`)
- **Cast Mode:** `hybrid` (`original_cast: true`: 12 unrelated AU women + droid `L.A.N.G.L.E.Y.` + 23 original recurring supporting characters + minor family touchstones)
- **Repository & Isolation Audit Results:**
  - **Existing slug collision check (`all-heroes-the-first-class` / `all-heroes`):** **PASS — zero existing references anywhere** in `story-workspace/`, `src/`, `tests/`, `docs/`, or `supabase/`.
  - **Fresh-start check:** **PASS** — zero manuscripts, outlines, antagonists, or plots reused from other stories.
  - **Sacred Timeline isolation:** **PASS** — zero Mizuno family tree, zero biological/cousin kinship among the 12, zero Fukuoka childhood, zero shared mansion, zero *Yuu-kai*, zero Sacred Timeline surnames (`Kanzaki`, `Fujimoto`, `Minase`, `Tachibana`, `Kurose`, `Shiraishi`, `Mizuno`, `Verica` all excluded — verified programmatically zero-collision!).
  - **Self-insert exclusion:** **PASS** — Edgi Axel, Axel Zeed, older-brother figures, creator stand-ins, and user avatars permanently excluded.
  - **Zero forced 12/13 mechanics:** **PASS** — entering cohort is **138** (6 sections of ~23 across 3 tracks); total enrollment ~560; ability taxonomy uses **10 domains + Unclassified**; licensing uses **7 tiers**; city has **6 wards**. Nothing in the world's lore, law, or threats depends on the numbers 12 or 13.
  - **Unrelated repository files untouched:** **PASS** — zero edits to `src/`, `supabase/`, `docs/`, canon packs, or existing universes (note: pre-existing working-tree modifications in `CHANGELOG.md`, `story-workspace/production-guidelines/`, and untracked `story-workspace/universes/one-warfare/` were observed and left strictly untouched).

---

## 4. Setting & Timeline

- **World & Nation:** Independent AU Earth, **Commonwealth of Aldera** (cosmopolitan democratic maritime federation).
- **Primary City:** **Korshaven Metropolitan Region** (~4.8M pop.), six distinct wards: **Northgate Heights**, **Midtown Civic Quarter**, **Harborhead**, **Foundry Flats**, **Cedar Terrace**, and **South Dock Reclaim**. *(Full details in `WORLD_BIBLE.md` §4.)*
- **Primary Institution:** **Korshaven Civic Academy for Specialized Response (`KCA`)** — public-charter 4-year collegiate specialized academy (ages 18–22 typical; ~560 enrolled; entering cohort 138 across 3 tracks and 6 homerooms).
- **Calendar Epoch & Verification:** **Post-Transit (`PT`)**, starting **14 October, PT 0** (*The Pellucid Transit*). Season 1 spans **Sunday, Sep 2, PT 94** through **Monday, Jun 17, PT 95** (**288 days**, 9.5-month collegiate year). Weekday and leap-year parity anchored 1:1 to Gregorian **`2114–2115`** (`PT 76` = leap year `2096` parity for Yuume's Feb 29 DOB). All 24 chapter dates verified programmatically.
- **Draft Timeline Ledger Summary:** Complete scene/date/day/time/location/travel/availability table maintained in `TIMELINE_LEDGER.md`. Transit baseline prevents instantaneous cross-ward teleporting (*The Spine* rail 14–22 min between core wards; South Dock surface spur 26 min normal / 45–55 min squall detour; ferries suspended in force-7+ gales).

---

## 5. Character & Relationship Configuration

*Complete bios, Retained/Modified/Discarded matrix, 23 original supporting characters, and physical/psychological trackers live in `CHARACTER_CONTINUITY.md`. Complete ability rules and 12 bespoke designs live in `ABILITY_REGISTER.md`.*

### 5.1 Ensemble Roster Summary (12 Unrelated Women + `L.A.N.G.L.E.Y.`, All `she/her`)

| # | AU Full Name | Age (Start -> End) | Ward / Socioeconomic Baseline | KCA Track & Section | Ability & Domain Tags |
| :---: | :--- | :---: | :--- | :--- | :--- |
| 01 | **Yuuna Arakawa** | 19 -> 20 *(1 yr gap)* | Foundry Flats (working-class welder family) | Field Response `1-B` | *Seamline* (`MAT`, `PHYS`) |
| 02 | **Yuuri Kitamura** | 18 -> 19 | Cedar Terrace (modest, aunt-raised) | Rescue & Civil Ops `1-C` | *Whisperglass* (`SENS`) |
| 03 | **Yuuka Nishimura** | 18 -> 19 | Harborhead (lower-mid civil-service family) | Rescue & Civil Ops `1-C` | *Equilibrium Ledger* (`DEF`, `SPAT`) |
| 04 | **Yuuki Hoshino** | 18 -> 19 | Midtown edge (tired night-shift tech parents) | Policy/Forensics/Tech `1-F` | *Thermal Drift* (`ENGY`) |
| 05 | **Yuura Oshiro** | 18 -> 19 | South Dock Reclaim (low-income courier family) | Field Response `1-B` | *Ricochet Step* (`PHYS`, `SPAT`) |
| 06 | **Yuumi Sakurai** | 18 -> 19 | Northgate Heights (affluent PR/media family) | Field Response `1-A` | *Refractive Plane* (`ENGY`, `DEF`) |
| 07 | **Yuusei Morimoto** | 19 -> 20 *(1 yr gap)* | Midtown-East (EMS paramedic family; scholarship) | Policy/Forensics/Tech `1-E` | *Tempo Splice* (`COG`, `PHYS`) |
| 08 | **Yuuko Hasegawa** | 18 -> 19 | Northgate Univ. enclave (academic `KIRB` parents) | Policy/Forensics/Tech `1-E` | *Cross-Section* (`COG`, `SPAT`) |
| 09 | **Yuume Sugimoto** | 18 -> 19 *(Feb 29 leap)* | Foundry Flats border (squeezed hardware shop) | Field Response `1-A` | *Ballast Grip* (`MAT`, `PHYS`) |
| 10 | **Yuusha Takeda** | 18 -> 18 *(turns 19 Jul)* | Harborhead (*Saltline Room* indie music venue) | Rescue & Civil Ops `1-D` | *Sympathetic Chord* (`ENGY`, `MAT`) |
| 11 | **Yuurei Kishimoto** | 18 -> 19 | Old Midtown (civic-law & archive old money) | Policy/Forensics/Tech `1-F` | *Afterimage Index* (`COG`, `SENS`) |
| 12 | **Yuunagi Matsuda** | 18 -> 19 | Cedar Terrace edge (park ranger & botanist) | Rescue & Civil Ops `1-D` | *Canopy Pulse* (`BIO`, `ENV`) |
| 13 | **L.A.N.G.L.E.Y.** (`AC-04`) | Activated PT 88 (6 yrs) | Independent Municipal Auditor Fellowship (`IOD`) | *Not KCA enrolled / Observer* | Synthetic AI (floating cat-droid; **zero ORM**) |

### 5.2 Relationship Baseline & Trajectory
- **Sparse Pre-Admission Connections:** Only **Yuuna <-> Yuura** (casual Foundry/South Dock repair familiarity) and **Yuumi <-> Yuurei** (guarded gala acquaintance) have met face-to-face prior to Ch. 3. Everyone else enters as **strangers**.
- **Cross-Track Bonding:** Core emergency labs, municipal town halls, and cross-track field assessments weave shifting alliances organically — zero forced "all twelve eat lunch together every day."
- **Wide Supporting Ecosystem:** **23 original supporting characters** spanning KCA faculty (`Solis`, `Okada`, `Nair`, `Delgado`, `Al-Mansoor`), classmates (`Dev Patel` [Baseline], `Eri Fujii` [rival]), city/government (`Vance`, `Takahashi`, `Sora Watanabe`, `Alvarez`, `Dr. Okafor`, `Dr. Halvorsen`), pros/media (`Capt. Santos`, `Breakwater / Mei-Ling Zhou`, `Jonas Lind`, `Tessa Byrne`, `Det. Novak`), gray-area vigilante (`Rui "Turnstile" Calder`), and antagonist/victim tiers (`Caleb Osei`, `Tomasz Kowal`, `Mina Cho`, `Nadia Kestrel`).
- **Romance:** Strictly unforced/open unless CD specifies otherwise (`R-10`).

---

## 6. Worldbuilding, Scientific, Institutional & Antagonist Architecture

### 6.1 Worldbuilding & Scientific System Summary (`WORLD_BIBLE.md`, `ABILITY_REGISTER.md`)
- **Extraterrestrial Cause:** Earth crossed the outer debris ribbon of interstellar filament **`1I-C/Ophir`** on **14 October, PT 0**. Trace **Ophir-class Resonant Micronuclei (`ORMs`)** bind inside divalent-iron neural/mitochondrial pockets under physiological stress, forming **Resonant Cellular Complexes (`RCCs`)** acting as micro-scale energy transducers.
- **Conservation & Non-Magic Guarantee:** Zero energy/mass created ex nihilo. Every ability spends ATP, glycogen, heat, elastic inertia, vocal/optic strain, or living plant nutrients.
- **Demographic Balance:** ~38% global Vectored (~41% Korshaven), ~14% Latent, ~48% Baseline — ensuring ordinary unpowered citizens remain roughly half of society and central to law, engineering, medicine, and journalism.
- **Suppression Tech:** Official **Phase-Lock** / **Sub-Hertz Pylon** / **B-Series** dampeners carry real medical ceilings (~20–40 min risk window). Black-market **Brassline** thermal-bypass units cause violent failure spikes (**Ch. 21**).
- **Fact vs. Hypothesis vs. Unresolved:** Clear distinction between proven RCC physics, *Passive Equilibrium* vs. *Pruning Trigger* hypotheses, and the strictly unresolved PT 0 Antarctic ice-core anomaly (`CLU-010`).

### 6.2 Political & Institutional Framework (`INSTITUTION_REGISTER.md`)
- **4 Layers:** International (`GROTO`, weak enforcement) -> National (`FAGSA`, `SRD`, `IOD`) -> Municipal (`KEMFA`, Municipal Council, Civic General / Harbor Rehab, *The Harbor Ledger*) -> Educational (`KCA`, 3 tracks, sponsor tension) & Private (`Aethelgard Security & Heroics`, `Portline Civic Cooperative`, `Meridian Actuarial`).
- **7 Licensing Tiers:** Clearly separates Students (1), Provisional Trainees (2), Licensed Pro Heroes (3), Specialized Response Personnel (4), Independent Contractors (5), Government-Affiliated Operators (6), and Illegal Unlicensed Vigilantes (7).
- **Accountability Lever:** Mandatory unredacted **Incident Output Packets** under the *Civic Parity & Open Dispatch Act (PT 71/84)*.

### 6.3 Antagonist Architecture & Central / Secondary Conflicts
- **Central Question:** *When extraordinary abilities become part of ordinary civilization, who has the authority to decide how those abilities should be used?*
- **Central Conflict (Appropriately Scaled for Season 1!):** The collision between **institutional negligence & public-trust erosion** (deferred South Dock maintenance by `FAGSA`/`Vance` + `Aethelgard` liability-margin cuts) and **radicalized vigilantism/extremism** (**Caleb Osei**'s *Ledger Breaker Circle*, a Korshaven splinter of the wider **Vanguard of Threshold** movement). No world-ending superweapon; the climax targets a real neighborhood's aging flood barrier (**Storm Gate Four / Substation 9**) during peak king-tide storm surge.
- **Nuanced Ecosystem (No Mega-Villain Monolith):**
  - *Operational antagonist:* **Caleb Osei** (scapegoated after PT 90 collapse; coherent grievance, unacceptable methods).
  - *Background ideological movement:* **Vanguard of Threshold** (fragmented; remote strategist **Nadia Kestrel** only briefly traceable).
  - *Independent profit criminals:* **Brassline Syndicate** (sold Osei defective dampeners strictly for cash — causing unintended lethality).
  - *Coerced insider:* **Mina Cho** (expelled transfer forced to leak access codes to pay brother's `AVB-5` medical debt).
  - *Gray-area vigilante foil:* **Rui "Turnstile" Calder** (protects South Dock neighbors, despises Threshold *and* Aethelgard).
  - *Compromised institution:* **Harland Vance** & **Jonas Lind** (PR-obsessed risk-minimizers, *not* comic-book villains; marquee hero **Breakwater** ultimately breaks rank on conscience in Ch. 21!).
- **Secondary Conflicts:** Scholarship burnout (**Yuusei**), family hardware-shop debt & ranking commercialization (**Yuume**, **Yuumi**, **Eri**), Baseline civic exclusion (**Dev**, **Sora**, **Hector**), AI legal status (**`L.A.N.G.L.E.Y.`**), interpersonal distrust across socioeconomic divides (**Yuuna/Yuuko**, **Yuumi/Yuume**, **Yuura/Yuusha**).

---

## 7. Detailed Chapter-by-Chapter Outline (5 Arcs · 24 Chapters)

> *All word counts and reading times (~200–250 wpm) are **planning references only, never hard caps**. No scripted manuscript dialogue appears below.*

### Arc I — ARRIVAL (`Ch. 1–5` · ~17,900 w · ~19.6% of Season)

#### Chapter 1: An Ordinary Extraordinary World
- **Date / Day / Time / Location(s):** Sun, Sep 2, PT 94 · `07:15–19:30` · *The Spine* rail, Harborhead ferry plaza, Midtown Civic Quarter, Foundry Flats edge.
- **Characters Involved:** Ordinary citizens (street sweepers, Baseline rail mechanic, minor Vectored transit clerk, harbor commuters), brief distant glimpse of **Breakwater** (*Mei-Ling Zhou*) commercial & patrol; passing exterior glimpses of **Principal Solis** banner & **Storm Gate Four** maintenance placard. *(Ensemble held back until Ch. 2!)*
- **Narrative Purpose:** Ground the superpowered civilization as lived-in, regulated, insured, and ordinary before centering the academy cast.
- **Ease In:** Morning commute rush along *The Spine* showing reinforced stanchions, Drift-Advisory signage, sensory-quiet rail car etiquette, and commuters treating everyday minor Vectors like umbrellas or traffic lights.
- **Develop:** Follow three linked slices across the day: (a) a low-key licensed containment response in Midtown where paperwork, crowd barricades, and insurance adjusters move almost as fast as the hero; (b) a Baseline mechanic fixing a transit brace faster than an over-cautious Vectored inspector; (c) dusk billboard glow contrasting glossy **Aethelgard** sponsorships with wet, dim **South Dock** harbor distance.
- **Ease Out:** Quiet evening view looking uphill toward **Korshaven Civic Academy** lighting up for admissions week, tying ordinary city infrastructure directly to the incoming class.
- **Character Progression:** City establishes its own pulse — establishes emotional stakes for the ordinary public whom the protagonists will later serve.
- **Worldbuilding Contribution:** Transit codes, Baseline/Vectored parity (~40/48), hero sponsorship visibility, public fatigue with celebrity patrols, regulatory signage (zero encyclopedia dumps).
- **Clues / Reader Attention Details:** `CLU-001` (painted-over PT 89 inspection placard glimpsed from ferry/rail bridge).
- **Relative Length & Connection:** Standard atmospheric opener (~3,400 w · ~14–17 min). Establishes tone and visual grammar for the entire franchise.

#### Chapter 2: Different Starting Lines
- **Date / Day / Time / Location(s):** Mon, Sep 3, PT 94 · `06:00–22:00` · Foundry Flats, South Dock Reclaim, Cedar Terrace, Harborhead, Northgate Heights, Old Midtown.
- **Characters Involved:** Focal staggered vignettes introducing **Yuuna** (+ Daichi/Kaito), **Yuura** (+ Mrs. Oshiro), **Yuume** (+ parents' shop), **Yuuka** (home budget), **Yuumi** (media-PR dinner pressure), **Yuuri** (aunt Fumiko), **Yuusei** (last EMS dispatch shift), **Yuunagi** (watershed morning); brief intersecting glimpses positioning **Yuuki**, **Yuuko**, **Yuusha**, and **Yuurei** on transit/prep tracks (full spotlight completed seamlessly in Ch. 3 — **no roll call!**).
- **Narrative Purpose:** Demonstrate stark socioeconomic disparity and personal, non-cliché reasons for applying to KCA.
- **Ease In:** Pre-dawn clatter inside Foundry Flats garage (**Yuuna** fixing a fishing winch while rejecting a slick recruiter flyer).
- **Develop:** Cross-cut cleanly by time stamps (`07:30`, `11:00`, `14:30`, `18:00`, `21:00`) across neighborhoods: **Yuura** racing courier parcels along flood-worn South Dock stairs; **Yuume** closing her parents' hardware receipt book after an `AVB` insurance surcharge notice; **Yuuka** organizing family transit bills; **Yuumi** fielding her parents' talk of agency pipelines; **Yuuri** rehearsing calmly with molded earplugs; **Yuusei** handing off her EMS headset while fighting tremor fatigue; **Yuunagi** tending salt-damaged coastal marsh grass.
- **Ease Out:** Evening calm across separate bedrooms and train stops — eight distinct motives converging silently on Wednesday's KCA exam, with four remaining entrants queued on campus approach notes.
- **Character Progression:** Establishes baseline pride, anxiety, class consciousness, and independence before anyone meets.
- **Worldbuilding Contribution:** Six-ward contrast, `AVB` insurance squeeze, Baseline family realities, gap-year vocational paths.
- **Clues / Reader Attention Details:** `CLU-002` (unmarked copper-ring dampener casing tossed in Foundry Flats scrap bin).
- **Relative Length & Connection:** Extended multi-thread chapter (~4,100 w · ~16–21 min). Sets up the emotional cost of rankings and South Dock later.

#### Chapter 3: Admission
- **Date / Day / Time / Location(s):** Wed, Sep 5, PT 94 · `07:45–17:30` · KCA Main Courtyard, Practical Evaluation Halls, Policy Annex.
- **Characters Involved:** All 12 protagonists arriving across **three separate track exams** (completing spotlights for **Yuuki**, **Yuuko**, **Yuusha**, and **Yuurei**), **Principal Solis**, **Instructor Okada**, **Dev Patel** (Baseline entrant), **Eri Fujii** (flashy rival), and **`L.A.N.G.L.E.Y.` (`AC-04`)** first observed on the catwalk.
- **Narrative Purpose:** Show KCA's admissions philosophy: raw power spectacle vs. practical civic judgment, medical screening, and Baseline Policy inclusion.
- **Ease In:** Morning crush at KCA gates (`138` finalists + parents/observers); **Yuuki** groggily holding a coffee thermos, **Yuuko** cataloging ceiling ductwork, **Yuurei** arriving unhurriedly in gloves, **Yuusha** misplacing her admission badge beside her bass strap.
- **Develop:** Three staggered practical modules (zero Battle Royale): (1) *Structural & Mobility Assessment* where **Eri** dazzles spectators while **Yuuna** spots a bolt seam flaw and **Yuura** improvises vertical tagging; (2) *Containment & Triage Scenario* testing **Yuuri**, **Yuuka**, **Yuunagi**, and **Yuumi** on prioritizing trapped civilians over points; (3) *Policy/Dispatch Case Simulation* where Baseline **Dev Patel**, **Yuusei**, **Yuuko**, **Yuuki**, and **Yuurei** clash over conflicting municipal data. High above, **`L.A.N.G.L.E.Y.`** quietly logs telemetry anomalies and drops one sharp remark at Okada's clipboard.
- **Ease Out:** Exhausted applicants filing out past wet courtyards as **Solis** signs final track placements, quietly resisting a board sponsor's note asking why "low-output" applicants scored high on triage.
- **Character Progression:** First hint that flashiness (`Eri`) ≠ reliability; **Dev** proves Baseline candidates earn seats directly.
- **Worldbuilding Contribution:** Multi-track admissions, medical baseline screening, statutory observer presence.
- **Clues / Reader Attention Details:** **`L.A.N.G.L.E.Y.`**'s independent court badge noticed briefly by **Yuurei** (not KCA-issued!).
- **Relative Length & Connection:** Extended multi-scene chapter (~4,000 w · ~16–20 min). Launches the formal academy arc cleanly.

#### Chapter 4: First Impressions
- **Date / Day / Time / Location(s):** Mon, Sep 10, PT 94 · `08:30–19:00` · KCA Homerooms (`1-A` through `1-F`), Central Commons, Northgate Transit Cafe.
- **Characters Involved:** Rotating cross-section (1-A: **Yuumi**, **Yuume**, **Eri**; 1-B: **Yuuna**, **Yuura**; 1-C: **Yuuka**, **Yuuri**; 1-D: **Yuunagi**, **Yuusha**; 1-E: **Yuusei**, **Yuuko**, **Dev**; 1-F: **Yuuki**, **Yuurei**); **Coach Delgado**.
- **Narrative Purpose:** Create believable first meetings, sharp personality clashes, small misunderstandings, and independent cliques — **never** an instant happy squad.
- **Ease In:** First official morning homerooms post-placement; awkward icebreakers and **Coach Delgado**'s brisk no-nonsense conditioning check stripping away high-school swagger.
- **Develop:** Organic friction scenes: **Yuume** snaps defensively when **Yuumi** compliments her "vintage" battered boots; **Yuuna** interrupts **Yuuko**'s structural over-explanation over lunch; **Yuuki** quietly negotiates minimum-effort seating near the heater opposite polite **Yuurei**; **Yuura** drags a hesitant **Yuusha** into greeting quiet **Yuuri** (accidentally startling her before **Yuunagi** steps smoothly in with chamomile tea). **Yuuka** and **Yuusei** trade notes on schedule juggling without pretending to be best friends yet.
- **Ease Out:** Evening commute scatter — half the group heading back to separate wards, keeping their private lives intact rather than moving into one magical dorm suite.
- **Character Progression:** Distinct voices and early rivalries lock in cleanly for readers without flattening traits.
- **Worldbuilding Contribution:** Daily collegiate life (commuters vs. dorm wings, locker fees, transit pass tiers, ordinary classmates around the margins).
- **Clues / Reader Attention Details:** Subtle contrast between well-funded Field Response gear bays and older Policy Annex wiring.
- **Relative Length & Connection:** Standard ensemble chapter (~3,300 w · ~13–17 min). Gives reader room to memorize track pairings.

#### Chapter 5: The Institution
- **Date / Day / Time / Location(s):** Wed, Sep 12, PT 94 · `09:00–18:00` · KCA Assembly Hall, Law Lecture Room, IOD Transit Annex.
- **Characters Involved:** Cohort overview + focal scenes with **Yuurei**, **Yuuka**, **Yuusei**, **Yuuki**, **Yuuna**, **Principal Solis**, **Prof. Al-Mansoor**, **Instructor Nair**, **Deputy Commissioner Harland Vance**, and **`L.A.N.G.L.E.Y.`**.
- **Narrative Purpose:** Establish that hero education is a serious regulated profession with law, ethics, insurance, corporate sponsors, and oversight friction.
- **Ease In:** Formal convocation with **Vance** praising public confidence, **Aethelgard** grant plaques gleaming behind **Solis**'s podium.
- **Develop:** Shift sharply into **Prof. Al-Mansoor**'s first Ability Law lecture covering the **7 licensing tiers** and the Good Samaritan ceiling (`Tier 1` students cannot chase suspects!). Afternoon brings an optional/assigned safety-audit orientation where **Yuurei**, **Yuuki**, and **Yuuna** cross into the cramped **IOD Transit Annex** — meeting **`L.A.N.G.L.E.Y.`** formally as a court-chartered *independent observer* who dryly clarifies she does **not** fetch KCA coffee, does **not** belong to Solis, and views corporate grant banners with measurable disdain.
- **Ease Out:** **Solis** and **Vance** exchange a tense, polite hallway disagreement over public telemetry transparency — invisible to most freshmen, caught only in **Yuurei**'s periphery.
- **Character Progression:** **Yuurei** finds a worthy analytical sparring partner in `L.A.N.G.L.E.Y.`; **Yuuna** dislikes **Vance**'s polish instantly; **Yuuka** feels the weight of real civic statutes.
- **Worldbuilding Contribution:** Charter politics, `FAGSA`/`IOD`/`KCA` triangle, `Re: Unit AC-04` court ruling explained cleanly in context.
- **Clues / Reader Attention Details:** `CLU-003` (`L.A.N.G.L.E.Y.`'s dry remark about a 3.4-second dispatch timestamp lag in last quarter's South Dock sample file).
- **Relative Length & Connection:** Compact-standard institutional chapter (~3,100 w · ~12–16 min). Closes **Arc I** with rules clearly set before practical strain begins.

---

### Arc II — LEARNING THE SYSTEM (`Ch. 6–10` · ~18,200 w · ~19.9% of Season)

#### Chapter 6: What an Ability Cannot Do
- **Date / Day / Time / Location(s):** Mon, Sep 24, PT 94 · `09:00–16:30` · KCA Practical Stress Yards & Triage Clinic.
- **Characters Involved:** **Yuuna**, **Yuura**, **Yuuri**, **Yuuki**, **Yuume**, **Yuumi**, **Instructor Okada**, **Instructor Nair**, **Coach Delgado**, background classmates.
- **Narrative Purpose:** Smash rookie myths about superpowers — force conservation, organ strain, medium dependency, failure curves, and real recovery time.
- **Ease In:** First wet-autumn outdoor stress diagnostic; cold concrete, damp air, clinic gurneys staged visibly beside the yard.
- **Develop:** Series of crisp paired failure drills: **Yuuna** tries hitting ductile rubberized barrier vs. rigid steel (stinging wrist bruising teaches contact-read limits); **Yuura** pushes a 4th elastic jump on slick wet aggregate, slips, and **sprains her ankle** (3-day light duty, zero instant healing!); **Yuuri** hits sensory whiteout under siren feedback and must exit calmly via **Nair**'s protocol; **Yuuki** dumps too much heat into a damp test rig and starts shivering clumsily; **Yuume** bends a hollow cheap brace instead of anchoring safely.
- **Ease Out:** Quiet clinic waiting bench with ice packs, athletic wraps, and **Okada**'s blunt debrief: careers end on careless ceilings long before villains arrive.
- **Character Progression:** **Yuura** experiences real physical consequence; **Yuuri** feels embarrassed yet receives dignified medical guidance, not pity.
- **Worldbuilding Contribution:** RCC conservation laws, physical therapy routines, medical ceilings rendered tangibly in action (zero lecture walls).
- **Clues / Reader Attention Details:** `CLU-010` (brief passing mention of **Yuuko** borrowing an old `KIRB` textbook carrying a footnote on PT 0 isotopic anomalies).
- **Relative Length & Connection:** Full training chapter (~3,600 w · ~14–18 min). Grounds power limitations for the entire series.

#### Chapter 7: Beyond Combat
- **Date / Day / Time / Location(s):** Mon, Oct 8, PT 94 · `08:30–17:00` · KCA Rescue Trench, Trauma Sim Lab, Ethics Seminar.
- **Characters Involved:** **Yuuka**, **Yuuri**, **Yuunagi**, **Yuusha**, **Yuusei**, **Dev Patel**, **Instructor Nair**, **Prof. Al-Mansoor** (brief ethics wrap).
- **Narrative Purpose:** Prove heroism is overwhelmingly rescue, triage, communication, infrastructure, and legal restraint — not knocking opponents out.
- **Ease In:** Simulated collapsed tenement trench filled with harmless theater smoke, shivering mannequins, and noisy radio static.
- **Develop:** Mixed-track lab pairs Rescue (`1-C/D`) with Policy/Tech (`1-E`). **Yuuri** maps trapped "victims" beneath debris (forcing herself to speak up over loud static when she detects tapping!); **Yuuka** stabilizes shifting timber framing via *Equilibrium Ledger* alongside **Yuunagi**'s woven living moss-mats cushioning loose concrete; **Yuusei** runs triage dispatch with crisp *Tempo Splice* timing while **Dev** flies a Baseline thermal drone overhead; **Yuusha** accidentally rattles a mocked skylight panel learning pitch discipline. Post-drill debrief shifts to trauma law: what happens if a rescuer breaks a private storefront wall unnecessarily.
- **Ease Out:** Smudged, tired students washing dust off forearms — **Yuuka** realizes she carried 65% of the beam load silently instead of signaling **Yuunagi**, earning a calm gentle warning from **Nair**.
- **Character Progression:** First genuine cross-track trust sparks between **Yuuka**, **Yuuri**, **Yuunagi**, **Yuusei**, and **Dev**.
- **Worldbuilding Contribution:** Emergency triage colors, Baseline drone integration, liability inside civilian rescue.
- **Clues / Reader Attention Details:** **Yuuri** hears subtle pipe-stress ticks early — foreshadowing her critical South Dock ear role (`CLU-006`).
- **Relative Length & Connection:** Full rescue-focused chapter (~3,700 w · ~15–19 min). Demonstrates the Shared Readability Rule on non-combat action.

#### Chapter 8: The Ranking Problem
- **Date / Day / Time / Location(s):** Mon, Oct 22, PT 94 · `10:00–20:00` · KCA Broadcast Arena, Corridor Scoreboards, Dining Hall.
- **Characters Involved:** Broad cohort; focal on **Yuumi**, **Yuume**, **Eri Fujii**, **Yuunagi**, **Yuuna**, **Yuusei**, **Yuurei**, **Principal Solis** (watching sponsor box), **`L.A.N.G.L.E.Y.`**.
- **Narrative Purpose:** Expose how televised metrics, sponsor funding, and numeric rankings distort student incentives and hide quiet competence.
- **Ease In:** Bright arena lights, invited regional press cameras, glowing leaderboard walls translating messy civic rescue into clean flash-value points.
- **Develop:** Timed multi-objective Fall Metric Assessment. **Eri Fujii** dominates visual speed/flash metrics with risky clearance margins — winning roar from the sponsor balcony. **Yuumi** pushes geometric pane perfection too tightly to beat Eri, taking an **optic scotoma shatter flash** that leaves her blinking blind spots in humiliation. **Yuume**, desperate for top-20 scholarship stipend, over-anchors on an interior floor slab and **cracks municipal tile** (logging a stingy repair deduction!). When **Eri** nearly fires an arc too close to a pinned Rescue team during an unscripted jam, **Yuunagi** steps silently into her path — flat dead-eyed whisper freezing the entire floor until safety holds reset.
- **Ease Out:** Quiet dining hall glare under posted numbers; **Yuumi** quietly hates seeing her parents text "impressive cameras" instead of asking about her eyes; **Yuume** enters the tile bill angrily into her pocket notebook (`CLU-012`). *(Off-page note: Yuuka's 19th birthday falls Oct 24 shortly afterward.)*
- **Character Progression:** Establishes **Yuunagi**'s unforgettable "quiet steel" boundary, deepens **Yuumi/Yuume** friction, highlights **Eri**'s real talent + blind spot.
- **Worldbuilding Contribution:** Academy fundraising tension, metric distortion, scholarship financial stakes.
- **Clues / Reader Attention Details:** `CLU-012` (Yuume's pocket repair ledger); **`L.A.N.G.L.E.Y.`** quietly flags **Solis** that Rescue accuracy correlates *negatively* with sponsor airtime.
- **Relative Length & Connection:** Extended-standard chapter (~3,800 w · ~15–19 min). Connects academic pressure directly to Season 1's institutional theme.

#### Chapter 9: Unpowered
- **Date / Day / Time / Location(s):** Mon, Nov 5, PT 94 · `09:30–20:30` · KCA Policy Seminar, South Dock Community Hall, *Saltline Room*.
- **Characters Involved:** **Dev Patel**, **Yuuko**, **Yuura**, **Yuuri**, **Yuusei**, **Yuusha**, **Councilwoman Ruth Takahashi**, **Sora Watanabe**, brief glimpse of **Mina Cho** at community clinic desk.
- **Narrative Purpose:** Center Baseline perspectives honestly — nuanced, varied, non-stereotypical — while showing socioeconomic reality outside Northgate Heights.
- **Ease In:** Morning CAD/policy seminar where **Dev** casually catches a load-path error **Yuuko** skipped while showing off raw wireframe overlays — jarring **Yuuko** into genuine respect.
- **Develop:** Afternoon municipal civic-service trip down to **South Dock Community Hall** for **Takahashi**'s public town hall on transit & flood-insurance equity. Multiple credible Baseline voices clash productively: a dock mechanic angry at `AVB` hiring waivers, a tired mother praising licensed rescue crews while resenting corporate billboards, **Sora Watanabe** arguing calmly for statutory Baseline board parity. **Yuuko** tries quoting citywide statistics and falls flat emotionally until **Yuura** translates what a broken sump pump actually means on 3rd Street! Quiet hallway beat catches **Mina Cho** clutching an insurance co-pay slip beside the clinic counter.
- **Ease Out:** Evening wind at *Saltline Room* in Harborhead (**Yuusha**'s parents' venue) where off-duty Baseline ferry crews and **Yuusha** talk honestly about living beside extraordinary neighbors without feeling inferior — or invisible.
- **Character Progression:** **Yuuko** gets her first hard lesson that data ≠ empathy; **Yuuri** watches **Mina** sympathetically; **Dev** cements himself as a vital peer.
- **Worldbuilding Contribution:** Civic Parity debates, `AVB` premiums, South Dock community texture, Baseline dignity.
- **Clues / Reader Attention Details:** `CLU-004` (**Mina Cho**'s `AVB-5` pharmacy receipt & withdrawn KCA status glimpsed).
- **Relative Length & Connection:** Full social/character chapter (~3,600 w · ~14–18 min). Builds deep attachment to South Dock before Arc IV–V threat hits it.

#### Chapter 10: A Different Kind of Strength
- **Date / Day / Time / Location(s):** Mon, Nov 19, PT 94 · `13:00–21:00` · KCA Workshop Bay, Acoustic Lab, Dorm Balcony.
- **Characters Involved:** **Yuuna**, **Yuuko**, **Yuuri**, **Yuusha**, **Yuume**, **Yuuki**, **Yuunagi**, **Yuumi** (rotating warm low-stakes trios).
- **Narrative Purpose:** Give the ensemble breathing room for discovery, creative power synergies, and quiet personal bonding without manufactured battle.
- **Ease In:** Rainy afternoon workshop bay where **Yuuna** wrestles with a rusted hydraulic latch while **Yuume** refuses to let anyone inspect her blown-out boot soles.
- **Develop:** Three organic discovery threads: (1) **Yuuna** accidentally discovers pairing *Seamline* touch reads with **Yuuko**'s *Cross-Section* diagrams cuts blind breach guesswork dramatically; (2) **Yuuri** tests new dual-stage notch earplugs with **Yuusha** inside the acoustic lab — **Yuusha** blows her voice out pushing volume too hard and decides to start practicing with pocket steel tuning strips instead; (3) **Yuuki** lazily chills an overheating battery bench for **Yuunagi**'s plant-transport lamp, while **Yuuna** discovers a discreet uncredited hardware patch **Yuume** slipped under her bench.
- **Ease Out:** Quiet rainy balcony overlooking Korshaven harbor lights; faint genuine laughter replaces stiff September awkwardness — without claiming everyone is suddenly inseparable best friends. *(Off-page note: Yuuki turns 19 on Nov 30.)*
- **Character Progression:** Tangible capability upgrades rooted in **technique, gear, and restraint**, never magic power spikes.
- **Worldbuilding Contribution:** Workshop culture, specialized acoustic/dampener gear crafting, everyday dorm warmth.
- **Clues / Reader Attention Details:** `CLU-010` (secondary casual study-desk line) & `CLU-012` (**Yuume**'s anonymous repair gesture noticed by **Yuuna**).
- **Relative Length & Connection:** Standard breathing-room chapter (~3,500 w · ~14–18 min). Closes **Arc II** on earned growth before entering the real city.

---

### Arc III — OUTSIDE THE CLASSROOM (`Ch. 11–15` · ~19,500 w · ~21.3% of Season)

#### Chapter 11: The Professional World
- **Date / Day / Time / Location(s):** Mon, Dec 10, PT 94 · `08:30–18:30` · Midtown **Aethelgard Tower** & Harborhead **Portline Civic Cooperative Pier**.
- **Characters Involved:** Split shadow groups — Aethelgard: **Yuumi**, **Yuume**, **Eri**, **Yuurei**, **Yuusei** with **Jonas Lind** & **Mei-Ling Zhou ("Breakwater")**; Portline: **Yuuka**, **Yuuna**, **Yuura**, **Yuunagi**, **Yuuri** with **Capt. Mireya Santos**; journalist **Tessa Byrne** crossing paths at harbor briefing.
- **Narrative Purpose:** Contrast glossy corporate agency operations with lean worker-owned civic rescue — showing contracts, PR, sponsorships, and real legal pressure.
- **Ease In:** Glass elevators climbing **Aethelgard Tower** beside salt-crusted steel gantries down at **Portline Pier** — parallel `Ease In` contrast!
- **Develop:** At Aethelgard, **Jonas Lind** runs an immaculate pitch briefing — casually explaining indemnification tiers, media clearance holdbacks, and why "high-risk low-yield districts" require supplemental waivers before agency trucks roll; **Breakwater** delivers crisp professional advice off-camera, visibly tired under sponsorship gloss. At Portline, **Capt. Santos** runs maintenance drills with patched boats, frank union budgets, and genuine community affection. At dusk, **Tessa Byrne** confronts **Lind** briefly outside the press lobby while noticing **Yuurei** watching carefully.
- **Ease Out:** Pre-winter break train rides (`Fall Term` closes Dec 14); students realize "licensed hero" encompasses two radically different moral economies.
- **Character Progression:** **Yuumi** starts questioning the glittering career path her parents idolized; **Yuume** weighs rent money vs. autonomy; **Yuurei** files a mental memo on `PT 90`.
- **Worldbuilding Contribution:** Agency business models, sponsorship caps, liability waivers, maritime cooperative rescue.
- **Clues / Reader Attention Details:** `CLU-005` (**Tessa Byrne**'s red-inked `PT 90` Harbor Collapse clipping) & `CLU-003` echoed by Lind's "waiver-priority queue" phrasing.
- **Relative Length & Connection:** Full parallel-thread chapter (~3,800 w · ~15–19 min). Sets institutional players live on the board.

#### Chapter 12: The City Has Other Problems
- **Date / Day / Time / Location(s):** Mon, Jan 14, PT 95 · `07:30–21:00` · Foundry Flats alley, Civic General / Harbor Rehab Annex, **KEMFA** Flood Office.
- **Characters Involved:** **Yuuna**, **Yuuka**, **Yuuki**, **Yuusei**, **Yuusha** (switching cleanly to wrist tuning strips), **Det. Danika Novak**, **Dr. Samuel Okafor**, **Hector Alvarez**; brief out-of-costume glimpse of **Breakwater**.
- **Narrative Purpose:** Show ordinary urban superpower problems unrelated to grand villains — disability, insurance fraud, aging infrastructure, policing friction.
- **Ease In:** First cold sleety day of Spring Term after winter break; municipal radio chatter hums across transit platforms.
- **Develop:** Civic-service rotation splits students across city partners: (1) **Yuuna & Yuuki** shadow **Det. Novak** interviewing a desperate small-time contractor caught fencing stripped wiring + cheap dampener parts (pure poverty/profit, *not* Threshold!); (2) **Yuuka & Yuusei** visit **Harbor Rehab Annex**, where **Dr. Okafor** introduces real chronic overuse injuries in retired pros — and **Yuuka** glimpses **Breakwater** quietly visiting a former teammate out of costume; (3) **Yuusha** accompanies a `KEMFA` crew checking Storm Gate valves with veteran Baseline engineer **Hector Alvarez**, who wryly shows a thick binder of deferred repair memos stamped back to PT 89.
- **Ease Out:** Cold harbor sunset over Foundry Flats smokestacks; **Det. Novak** quietly logs a matching copper-ring weld mark from the seized dampener against an open smuggling file (**Brassline**). *(Note: Yuuko turns 19 on Jan 20.)*
- **Character Progression:** Sober grounding for **Yuusei** (sees future burnout faces in Rehab Annex!) and **Yuuka** (re-evaluates celebrity **Breakwater**).
- **Worldbuilding Contribution:** Police-hero jurisdiction, overuse disability crisis, municipal repair backlogs.
- **Clues / Reader Attention Details:** `CLU-001` (Alvarez's PT 89 deferral memos), `CLU-002` (Novak logs Brassline weld mark), `CLU-009` (Breakwater at Rehab Annex).
- **Relative Length & Connection:** Standard grounded chapter (~3,700 w · ~15–19 min). Prevents "everything is one evil plot" tunnel vision.

#### Chapter 13: Field Assessment
- **Date / Day / Time / Location(s):** Mon, Jan 28, PT 95 · `08:00–17:30` · Decommissioned North Basin Rail Yard (freezing sleet/wind).
- **Characters Involved:** **All 12 protagonists** split across **two mixed cross-track squads** (+ **Dev Patel**, **Eri Fujii**), supervised by **Okada**, **Nair**, **Delgado**, and **`L.A.N.G.L.E.Y.`** observing telemetry live.
- **Narrative Purpose:** Major controlled operational centerpiece testing teamwork, judgment, communication, and ability ceilings under ugly weather.
- **Ease In:** Freezing dawn drizzle across rusted boxcars, mock hazmat smoke canisters, icy rails, and strict radio-silence rules; **Shared Readability Rule** anchors every track and exit clearly.
- **Develop:** Multi-objective urban derailment drill: evacuate pinned "passengers," prevent mock chemical venting, preserve fragile rail spur. **Yuuko** maps internal car framing *too* intensely and suffers sudden **"chalk blindness"** (gray-out nausea), forcing her to describe layouts simply to **Yuuna** — yielding their **breakthrough structural breach**! **Yuuki** chills leaking battery housings cleanly but over-vents into shivering hypothermia on icy ballast; **Yuume** ruins yet another cheap boot sole pinning a rolling steel door; **Yuunagi** battles cold dormant moss canisters (dizziness spike) to pad a simulated tank fall; **Yuumi** deals with fog-ruined panes and adapts by bouncing flares instead of crisp mirrors; **Eri** chases a solo point bonus and gets penalized by **Okada** for risking collateral sparks.
- **Ease Out:** Steaming blankets and dry soup inside yard trailers; **`L.A.N.G.L.E.Y.`** delivers a dry stinging telemetry review exposing how Squad B beat Squad A strictly through comms pacing — zero flashy knockouts.
- **Character Progression:** **Yuuna + Yuuko** lock into genuine working synergy; **Yuumi** accepts imperfect utility; **Yuuki** steps out of detachment briefly to back teammates.
- **Worldbuilding Contribution:** Winter operational gear limits, `fablefold-diagram` candidate rail-yard map in Pass 2!
- **Clues / Reader Attention Details:** Brief telemetry packet glitch caught by **`L.A.N.G.L.E.Y.`** when external relay drops (foreshadows municipal network flaws in Ch. 21).
- **Relative Length & Connection:** Extended action centerpiece (~4,300 w · ~17–22 min). Proves the ensemble *can* function — right before real stakes shatter clean training rules.

#### Chapter 14: Public Expectations
- **Date / Day / Time / Location(s):** Mon, Feb 11, PT 95 · `10:00–22:00` · KCA Media Room, Sakurai Condo (Northgate), online social feeds, Foundry Flats diner.
- **Characters Involved:** **Yuumi**, **Yuume**, **Eri Fujii**, **Yuurei**, **Yuuri**, **Tessa Byrne**, **Principal Solis**, **Sakurai parents**.
- **Narrative Purpose:** Explore viral clips, celebrity pressure, half-truth public framing, and the human toll of being judged by 15-second edits.
- **Ease In:** **Yuumi** wakes up to trending clips cut selectively from **Ch. 13** / a minor Harborhead rail assist — mocking her shattered pane as "glass-doll vanity" while splicing **Yuume**'s cracked-tile bill as "reckless property damage."
- **Develop:** KCA PR advisers urge stiff apology statements; **Sakurai parents** treat the clip like a brand emergency, infuriating **Yuumi** quietly into snapping back for the first time. **Tessa Byrne** presses **Solis** honestly on why unedited telemetry stays behind board waivers. Meanwhile, **Yuume** hides her embarrassment behind aggressive bravado until **Yuumi** tracks her down calmly in a Foundry Flats diner — unexpected raw honesty sparks real truce between perfectionist and pragmatist. **Yuuri** watches feed vitriol and shuts her phone off with shaking hands. Late night, **Yuumi** spots **Eri Fujii** slipping into a side corridor meeting a man in an **Aethelgard** fleece (`CLU-007`!).
- **Ease Out:** Quiet reflection on **Yuurei**'s laptop: public narrative moves ten times faster than court facts.
- **Character Progression:** **Yuumi** cracks her curated mask; **Yuumi <-> Yuume** turn rivalry toward tentative mutual respect.
- **Worldbuilding Contribution:** Social-media outrage economy, hero PR coaching, clipped-video literacy.
- **Clues / Reader Attention Details:** `CLU-007` (**Eri**'s misleading Aethelgard corridor meeting — clean red herring!).
- **Relative Length & Connection:** Compact-standard media/drama chapter (~3,400 w · ~14–17 min). Sharp contrast right before Ch. 15's real trauma.

#### Chapter 15: The Cost of Intervention
- **Date / Day / Time / Location(s):** Mon, Feb 25, PT 95 · `16:00–23:30` · **South Dock Overpass & Community Clinic Annex**.
- **Characters Involved:** **Yuuka**, **Yuusei**, **Yuura**, **Yuuri**, **Yuunagi**, **Hector Alvarez**, **Dr. Okafor**, **Capt. Santos** (arriving late across jammed bridges), **Caleb Osei** (brief masked/distant figure glimpsed fleeing periphery), **Mina Cho** (shaken peripheral witness).
- **Narrative Purpose:** First genuine real-world emergency — exposing delayed official response, Good Samaritan legal danger, and real physical cost when students bridge a gap professionals arrive late to fill.
- **Ease In:** Wet dusk commute south (`Yuura` dropping off soup at her mom's shop near **South Dock Clinic Annex**, joined briefly by **Yuuka**, **Yuuri**, **Yuusei**, **Yuunagi** on a neighborhood survey errand).
- **Develop:** A rigged industrial transformer arcs beneath the **South Dock Overpass**, dropping construction scaffolding onto clinic entrance & gas line. **Aethelgard**'s automated queue holds dispatch behind a **municipal indemnity flag**, leaving **Portline** 14 minutes out across jammed traffic! Under `Tier 1` Good Samaritan necessity, the five students hold the line beside **Hector Alvarez**: **Yuuri** forces her voice loud through siren panic to catch a secondary gas-pipe hiss *and* notices a wrong **14 Hz sub-audible hum** behind Substation 9 (`CLU-006`); **Yuuka** hits her dynamic force ceiling bracing a bent girder (**nosebleed + bruised shoulders**); **Yuusei** stacks **four consecutive *Tempo Splice* bursts** coordinating triage routes and **collapses with acute tachycardia/tremors** as **Santos**'s crew finally pulls through! Across the smoke, a scarred man in rain gear (**Osei**) slips away deliberately leaving a painted chalk line across the substation wall.
- **Ease Out:** Cold ER corridor at Civic General — **Yuusei** strapped to cardiac monitors, furiously whispering about her scholarship grades while **Yuuka** gently forces her phone closed; **Solis** stands grimly outside fielding an angry call from **Vance** asking *why* freshmen acted without clearance. *(Off-page note: Yuume celebrates her leap-year 19th birthday Feb 28!)*
- **Character Progression:** **Yuusei** confronts physical limit & medical restriction (`max 2 bursts/hr`); **Yuuri** proves calm speech saves lives; **Yuura** sees her home ward genuinely bleeding.
- **Worldbuilding Contribution:** Real dispatch-delay fallout, ER sensory bays, Good Samaritan legal scrutiny.
- **Clues / Reader Attention Details:** `CLU-006` (14 Hz hum), `CLU-001` (neglected substation wiring), `CLU-003` (dispatch delay live in action!), `CLU-004` (**Mina** seen shaken near back fence).
- **Relative Length & Connection:** Extended pivotal turning-point chapter (~4,300 w · ~17–22 min). Closes **Arc III** cleanly and flips Season 1 into political escalation.

---

### Arc IV — PRESSURE AND CONSEQUENCES (`Ch. 16–20` · ~19,600 w · ~21.4% of Season)

#### Chapter 16: Questions of Authority
- **Date / Day / Time / Location(s):** Mon, Mar 18, PT 95 · `09:30–19:00` · Municipal Council Hearing Hall & IOD Transit Annex.
- **Characters Involved:** **Yuuka**, **Yuurei**, **Yuuki**, **Dev Patel**, **Principal Solis**, **Deputy Commissioner Vance**, **Councilwoman Takahashi**, **Sora Watanabe**, **Dr. Maren Halvorsen**, **Jonas Lind**, **`L.A.N.G.L.E.Y.`**, **Tessa Byrne** (press gallery). *(Note: Yuuna turned 20 Mar 12; Yuusei turns 20 Mar 21.)*
- **Narrative Purpose:** Bring political and institutional tensions into full view — showing **every major stakeholder carrying a coherent, defensible argument alongside real blind spots**.
- **Ease In:** Formal chamber acoustics, brass seals, **Vance** calmly presenting aggregate citywide response stats that look spotless until **Takahashi** points to South Dock's missing baseline.
- **Develop:** Heated yet disciplined council hearing over **Ch. 15**'s delay. **Lind** cites contractual liability limits (`Aethelgard` is answerable to shareholders and insurers, not blank checks!); **Vance** warns that pulling private contracts triggers coverage gaps and panic; **Sora** demands Baseline representation on FAGSA safety boards; **Dr. Halvorsen** testifies on **`L.A.N.G.L.E.Y.`**'s statutory pilot limits while **Vance** subtly pushes to **defund/suspend `AC-04`'s read access** as "non-human interference"! **Yuurei** watches **Tessa**'s `PT 90` reference click silently into focus. Post-hearing corridor exchange: **Yuumi** briefs **Yuurei** nervously on **Eri**'s corridor meeting (`CLU-007`).
- **Ease Out:** Quiet Annex evening — **`L.A.N.G.L.E.Y.`**'s access is *temporarily frozen* to read-only public summaries pending review, leaving her genuinely stung beneath dry sarcasm as **Yuuki** lingers beside her charging dock with unexpected solidarity.
- **Character Progression:** **Yuuka** stops assuming official calm equals honesty; **`L.A.N.G.L.E.Y.`**'s precarious legal status becomes deeply personal.
- **Worldbuilding Contribution:** Civic hearings, corporate-liability politics, AI oversight jurisprudence.
- **Clues / Reader Attention Details:** `CLU-003`, `CLU-005` (`PT 90` dock collapse linked to Vance's appointment), `CLU-007` partially probed.
- **Relative Length & Connection:** Full political-drama chapter (~3,700 w · ~15–19 min). Raises institutional stakes sharply.

#### Chapter 17: The Unlicensed
- **Date / Day / Time / Location(s):** Mon, Apr 1, PT 95 · `17:30–23:00` · South Dock Reclaim backstreets, ferry underpass, shadowed dockyard.
- **Characters Involved:** **Yuura**, **Yuuna**, **Yuuri**, **Rui "Turnstile" Calder**, **Det. Novak** (arriving end-beat), low-level **Brassline** couriers.
- **Narrative Purpose:** Confront the reality of unlicensed vigilantism without romanticizing *or* demonizing it.
- **Ease In:** Dusk errand as **Yuura** checks on her mom's storm-shutters with **Yuuna** and **Yuuri** tagging along to inspect the weird substation hum (**Ch. 15**).
- **Develop:** Inside the dim ferry underpass, they stumble directly onto **Turnstile** (`Half-Pivot`) quietly jamming a **Brassline** crate drop with hinged steel grates — disarming two armed smugglers effortlessly without flashy violence, yet breaking half a dozen statutes doing it. Sharp ideological standoff: **Yuuna** fumes about unvetted rogues endangering bystanders; **Turnstile** points at dead municipal streetlights and asks where **Aethelgard** was in February — *and* warns them bluntly to stay clear of **Osei**'s preaching circle, calling **Threshold** "worse poison than the suits." **Yuuri** picks up a fresh **14 Hz hum** drifting toward **Storm Gate Four** right as **Det. Novak**'s unmarked sirens sweep close and **Turnstile** vanishes cleanly across pivoted service doors.
- **Ease Out:** Quiet bus ride back; **Yuuna** pockets a snapped crate-seal carrying the identical sloppy copper weld from **Ch. 2** (`CLU-002`).
- **Character Progression:** **Yuuna** experiences genuine moral ambiguity (rules failed, yet vigilantism can't be unchecked); **Yuuri** confirms the hidden relay pattern (`CLU-006`).
- **Worldbuilding Contribution:** Street-level vigilante ethics, **Brassline** profit-crime distinction vs. **Threshold**.
- **Clues / Reader Attention Details:** `CLU-002` (confirmed weld match), `CLU-006` (hum triangulated toward Storm Gate Four).
- **Relative Length & Connection:** Full street-thriller chapter (~3,600 w · ~14–18 min). Builds direct physical path into Ch. 18.

#### Chapter 18: Fault Lines
- **Date / Day / Time / Location(s):** Mon, Apr 15, PT 95 · `14:00–22:30` · Substation 9 perimeter, SRD Evidence Bay, *Ledger Breaker* safehouse (intercut POV).
- **Characters Involved:** **Yuurei**, **Yuuko**, **Yuuna**, **Det. Novak**, **Hector Alvarez**; antagonist thread: **Caleb Osei**, **Tomasz Kowal**, **Mina Cho**, distant encrypted audio of **Nadia Kestrel**.
- **Narrative Purpose:** Escalate Season 1's antagonist threat into unmistakable ideological/operational focus — while keeping protagonists working from **incomplete information**.
- **Ease In:** Midday municipal inspection callout after a brief **18-minute South Dock blackout stunt** painted with **Threshold**'s clean slogan demanding *"self-rule for the altered."*
- **Develop:** Dual-thread weave: (a) On-site with **Novak** & **Alvarez**, **Yuuko** maps tampered bypass loops while **Yuurei** uses bare-finger *Afterimage Index* on the locked Substation 9 hatch hinge — catching **two separate sets of hands** (`CLU-008`, suffering a faint **echo-bleed nosebleed**!) before rain wipes the outer casing; (b) Intercut cleanly inside a quiet Foundry Flats loft: **Caleb Osei** debates **Tomasz Kowal** (*Soot Lung* — bitter over lost livelihood, uncomfortable hurting neighbors), pressures **Mina Cho** gently-yet-ruthlessly with her brother's renewal vial invoice, and receives one icy remote relay line from **Nadia Kestrel** (`CLU-011`) advising him to let city agencies expose themselves on live television during **Harbor Resilience Week**.
- **Ease Out:** Separate boards across town: **Osei** locks down his timetable (*non-lethal humiliation spectacle* — unaware his **Brassline** relay hardware is faulty!); **Novak** still lacks names for the second hatch imprint.
- **Character Progression:** **Yuurei** hits trace ambiguity & physical echo-bleed; antagonists feel tragic, intelligent, and dangerously human rather than cartoon villains.
- **Worldbuilding Contribution:** Ideological fracturing inside **Threshold**, medical debt coercion mechanics, evidentiary limits of *Afterimage Index*.
- **Clues / Reader Attention Details:** `CLU-008` (incomplete two-person imprint), `CLU-011` (**Kestrel** encrypted phrasing), `CLU-004` (Mina coerced).
- **Relative Length & Connection:** Extended escalation chapter (~4,000 w · ~16–20 min). Launches final pre-climax countdown.

#### Chapter 19: What We Believe
- **Date / Day / Time / Location(s):** Mon, Apr 29, PT 95 · `15:00–23:30` · KCA Commons, *Saltline Room*, Cedar Terrace trail.
- **Characters Involved:** All 12 protagonists rotating organically in overlapping debates (**not** a single courtroom speech circle!) + **Eri Fujii** brief honest reveal + **Dev Patel**.
- **Narrative Purpose:** Give the ensemble emotional and ideological room to **disagree sharply** — exposing how upbringing, class, and fear yield irreconcilable instincts before Crisis forces action.
- **Ease In:** Tension thick across campus after **Ch. 18**'s blackout video trends; **Yuunagi** (turned 19 Apr 22) notices everyone snapping at trivial chores.
- **Develop:** Real fractures break open: **Yuumi** confronts **Eri** privately and learns **CLU-007**'s mundane truth — Eri wasn't a saboteur, just a ruthless ambitious kid signing an early **Aethelgard** endorsement! That sparks sharper ensemble argument over *leak vs. law*: **Yuurei** & **Yuuki** weigh quietly passing audit inconsistencies to **Tessa Byrne**; **Yuuka** & **Yuusei** warn unauthorized leaks could ruin **Solis**, KCA's Baseline Track funding, and their own licenses; **Yuuna** & **Yuura** clash over whether waiting for clean tribunals sacrifices South Dock families; **Yuusha** snaps defensively at **Yuura**'s recklessness before both go quiet recognizing fear underneath. **Yuuko** tries solving it with risk-probability trees and hits silence — finally realizing people aren't equations. **Yuunagi** steps quietly between the shouting at *Saltline Room* with one cold low warning that cools the room into raw honesty.
- **Ease Out:** Split departure — no tidy group hug, yet deeper mutual respect earned because everyone knows *exactly* what each teammate refuses to compromise.
- **Character Progression:** Resolves `CLU-007` red herring cleanly; deepens **Yuuko**, **Yuunagi**, **Yuura/Yuusha**, **Yuumi/Eri** arcs.
- **Worldbuilding Contribution:** Generational/class divide inside hero culture; ethical journalism dilemma.
- **Clues / Reader Attention Details:** `CLU-007` **RESOLVED** cleanly (mundane corporate sponsorship). **Yuurei** quietly decides she *will* verify records legally with **`L.A.N.G.L.E.Y.`** instead of reckless rumor-dumping.
- **Relative Length & Connection:** Extended character/thematic centerpiece (~4,000 w · ~16–20 min). Emotional bedrock beneath Arc V!

#### Chapter 20: Consequences
- **Date / Day / Time / Location(s):** Fri, May 17, PT 95 · `13:00–22:00` · KCA Ops Room, South Dock Reclaim / **Storm Gate Four**, IOD Annex.
- **Characters Involved:** All 12 protagonists (assigned legitimate supervised **Harbor Resilience Weekend** civic-support posts across evacuation/comms/logistics — **realistic student deployment!**), **Solis**, **Okada**, **Nair**, **Alvarez**, **Capt. Santos**, **Dev**, **Sora**, **`L.A.N.G.L.E.Y.`**, **Breakwater**, **Jonas Lind**, **Osei**, **Mina**, **Kowal**.
- **Narrative Purpose:** Converge storm surge, institutional rigidity, **Brassline** hardware fault, and **Osei**'s sabotage into immediate physical and public-safety stakes.
- **Ease In:** Heavy king-tide gale warnings (`force-7` rising!), ferries shutting down, Harbor Resilience press stands dismantling hurriedly in driving rain while **South Dock** families fill evacuation buses.
- **Develop:** Multi-location setup (`fablefold-scene` + weather map pacing): **Yuusei** & **Dev** anchor KCA-to-KEMFA dispatch support (strictly honoring her medical cap!); **Yuuki** discreetly waterproofs **`L.A.N.G.L.E.Y.`**'s wet-seal gaskets before the droid rolls south to log live resilience-drill packets; **Yuume** grudgingly accepts team-pooled reinforced work boots (`CLU-012` emotional beat!); **Yuuna, Yuuko, Yuura, Yuuri, Yuuka, Yuunagi, Yuusha, Yuumi, Yuurei** hold authorized peripheral shelter/staging posts. Deep inside **Substation 9**, **Osei** activates his rigged jammer (*intending* a non-lethal gate-lock stunt to humiliate Aethelgard live on camera!) — unaware the **Brassline** thermal-bypass pylon (`CLU-002`/`006`) is drawing wet-ground backfeed across corroded PT 89 relays (`CLU-001`)! **Tomasz Kowal** spots sparks and freezes; **Mina** realizes people inside the low walk-ups will drown!
- **Ease Out:** `21:58` — **Substation 9** blows with a wet metallic roar, knocking out South Dock emergency lighting and freezing **Storm Gate Four** half-open against a rising 2.8-meter tide surge!
- **Character Progression:** **Mina**'s breaking point; **Kowal** begins doubting Osei; **Yuume** lets teammates help her without armor.
- **Worldbuilding Contribution:** Emergency storm staging, authentic transit lockouts, multi-agency radio handoffs.
- **Clues / Reader Attention Details:** `CLU-001`, `CLU-002`, `CLU-006`, `CLU-008` all lock cleanly together for the reader!
- **Relative Length & Connection:** Extended mobilization chapter (~4,300 w · ~17–22 min). Seamless handoff into continuous overnight crisis (**Ch. 21–22**).

---

### Arc V — FIRST RESPONSIBILITY (`Ch. 21–24` · ~16,300 w · ~17.8% of Season)

#### Chapter 21: The Line We Cross
- **Date / Day / Time / Location(s):** Sat, May 18, PT 95 · `19:00–23:55` *(see `R-11` for recommended seamless handoff shifting Ch. 20 to Sat May 18 `10:00–21:58` and Ch. 21 to Sat May 18 `21:58–23:55`)* · Storm Gate Four, Substation 9, South Dock Walk-Ups, Aethelgard Ops Desk.
- **Characters Involved:** **All 12 protagonists** across 3 clear spatial zones (Zero crowded cluster!), **Capt. Santos**, **Alvarez**, **Breakwater**, **Jonas Lind**, **Vance**, **Turnstile**, **Osei**, **Mina**, **Kowal**, **Det. Novak**, **`L.A.N.G.L.E.Y.`**.
- **Narrative Purpose:** Force protagonists, pros, vigilantes, and compromised leaders across **real moral lines** under believable physical limits — trained adults remain essential!
- **Ease In:** Immediate wet dark emergency geography mapped cleanly (`Shared Readability Rule` — flooding alley elevation, stalled gate gears, shelter bus choke-point, **Substation 9** arcing roof).
- **Develop:** Three tightly braided zones:
  - *Corporate Ops:* **Jonas Lind** orders **Breakwater** held back pending written indemnification from City Hall; **`L.A.N.G.L.E.Y.`** broadcasts live timestamp proof of the holdback on statutory emergency priority (`IOD` wire!). **Breakwater** removes her sponsorship collar camera and **flies into the storm anyway**!
  - *Walk-Up Evacuation Zone:* Rising icy water traps elderly Baseline residents (`Mrs. Oshiro` & neighbors). **Yuuri** cuts past thunder roar with notch filters to locate tapping behind a flooded basement hatch; **Yuura** chains precise wet-compensated rebounds to drop ropes without launching recklessly; **Yuumi** sacrifices her obsession with beauty, throwing scarred rain-fogged *Refractive Planes* to bounce rescue-lamp beams through squall spray; **Turnstile** arrives swinging grates to divert rushing debris, working grudgingly beside **Yuuka** & **Yuume**.
  - *Substation / Gate Zone:* **Osei** tries shutting down his overheating **Brassline** relay and realizes the thermal-bypass unit has welded hot! **Mina** flees to **Alvarez** & **Novak** carrying the bypass keycode rather than watching neighbors drown. **Okada**, **Santos**, and **Yuuna/Yuuko/Yuuki** push inside only to lock off secondary feeders — **never solo-beating Osei**, keeping him pinned by collapsing catwalk hazards and **Kowal** hesitating!
- **Ease Out:** `23:55` — **Breakwater** drops in to shore up the cracked concrete wall, buying 15 frantic minutes while **Storm Gate Four** tilts closer to catastrophic failure.
- **Character Progression:** **Breakwater** redeems her agency promise; **Mina** chooses truth over coercion; **Yuuri**, **Yuumi**, **Yuura**, and **`L.A.N.G.L.E.Y.`** all cross decisive lines intentionally.
- **Worldbuilding Contribution:** Emergency jurisdiction clash, corporate waiver holdbacks in real time, live audit telemetry.
- **Clues / Reader Attention Details:** `CLU-002` (thermal-bypass weld confirmed live), `CLU-009` (**Breakwater**'s payoff!), `CLU-004` (**Mina** hands over access).
- **Relative Length & Connection:** Extended crisis action centerpiece (~4,400 w · ~18–22 min). Zero unearned power-ups; every student operates within established ceilings!

#### Chapter 22: No Perfect Victory
- **Date / Day / Time / Location(s):** Sun, May 19, PT 95 · `00:00–08:30` · Storm Gate Four Basin, Flooded Alleyways, Ferry Evacuation Pier.
- **Characters Involved:** **All 12 protagonists**, **Capt. Santos**, **Breakwater**, **Okada**, **Alvarez**, **Det. Novak**, **Turnstile**, **Osei**, **Kowal**, **Mina**, **Dev**, **`L.A.N.G.L.E.Y.`**.
- **Narrative Purpose:** Resolve the climax through **earned coordination, sacrifice of gear/comfort, trained pro support, and real collateral cost** — zero clean miracle erase!
- **Ease In:** Midnight peak tide surge hammering the cracked pier wall; **Breakwater** straining visibly, rain flooding **Yuurei**'s hands (rendering *Afterimage Index* totally useless — she must relay plain human reports!).
- **Develop:** Grounded sequential containment: (1) **Yuuko** (fighting creeping chalk blindness) feeds clean two-sentence structural load calls to **Yuuna**, who hits the jammed manual drop-pin via *Seamline* **with bruised, taped wrists** while **Yuuki** chills the welded **Brassline** pylon just below runaway arc (`hyperthermic wobble`); (2) **Yuume** (`knee strain`!) & **Yuuka** (`forearm brace`!) anchor the manual chain-crank winches with Baseline crewmen until **Alvarez** seats the mechanical deadbolt; (3) **Yuunagi** expends her prized live wetland-seed canisters (inducing potassium dizziness) to lock a crumbling mud levee beside the clinic long enough for **Yuusha**'s calibrated wrist tuning strips to clear smoke fumes from an enclosed pump shelter without shattering overhead skylights; (4) **Yuusei** coordinates final ambulance routing via disciplined delegation (**strictly respecting her 2-burst cap!**) with **Dev**'s drone relay. Meanwhile, **SRD (`Det. Novak`)** & **Capt. Santos** corner and **arrest Caleb Osei alive** as **Kowal** stands down, handing over himself rather than letting South Dock drown.
- **Ease Out:** Cold pale Sunday dawn over **real flooded basements, ruined shops, cracked concrete, ambulances rolling, and soaked silent responders**. Zero cheering crowd confetti — only exhausted relief, wet blankets, and the heavy fact that **lives were saved, not undamaged**.
- **Character Progression:** Every protagonist applies her Season 1 lesson inside the storm; **zero sudden power evolutions**.
- **Worldbuilding Contribution:** Joint Baseline + Vectored + Pro + Synthetic civic response at full fidelity.
- **Clues / Reader Attention Details:** **Osei** refuses to name **Kestrel** under arrest (`CLU-011` left intentionally open while Osei's cell itself is **100% resolved**!).
- **Relative Length & Connection:** Extended climax chapter (~4,700 w · ~19–24 min). Highest physical and emotional peak of Season 1.

#### Chapter 23: After the Incident
- **Date / Day / Time / Location(s):** Mon, May 27, PT 95 · `09:00–20:00` · FAGSA Tribunal Room, Harbor Rehab Annex, South Dock cleanup zone, *The Harbor Ledger* newsroom.
- **Characters Involved:** **Yuuka**, **Yuurei**, **Yuuna**, **Yuunagi**, **Yuumi**, **Yuume**, **`L.A.N.G.L.E.Y.`**, **Vance**, **Jonas Lind**, **Breakwater**, **Solis**, **Takahashi**, **Sora**, **Tessa Byrne**, **Turnstile**, **Mina**, **Osei** (custody reference), **Dr. Okafor**, **Alvarez**.
- **Narrative Purpose:** Show the real world reacting — accountability, messy public debate, mixed consequences, and honest emotional aftermath.
- **Ease In:** One week post-storm; South Dock mud-stripping crews alongside *Harbor Ledger* front-page headline carrying **unredacted IOD timestamps** (`L.A.N.G.L.E.Y.`'s preserved packet).
- **Develop:** Multi-angle fallout: (a) **FAGSA Tribunal & Parliament** open a full statutory inquiry — **Harland Vance** is placed on administrative leave; **Aethelgard**'s Korshaven harbor contract is suspended pending litigation; **Breakwater** faces contract penalties yet publicly testifies honestly; (b) **Rui "Turnstile" Calder** is lawfully detained and charged proportionally (lenient community-service debate continues — no blanket superhero pardon!); (c) **Mina Cho** enters cooperation/rehab review with Baseline legal aid exploring her brother's `AVB-5` coverage reform; (d) **The students face real consequences too!** Several receive formal conduct probation notes for crossing `Tier 1` lines alongside civic commendations from **Solis** & **Takahashi**; (e) **Yuunagi** visits the ruined stripped marsh bank quietly grieving killed plants; **`L.A.N.G.L.E.Y.`**'s observer status is unexpectedly extended by judicial emergency stay pending full charter debate.
- **Ease Out:** Quiet dusk talk between **Yuurei** and **`L.A.N.G.L.E.Y.`** acknowledging that one victory fixed *a* gate and *a* cover-up, not human nature — as SRD flags one untraceable outbound phrase matching `CLU-011` (`"The census keeps the leash polite"`).
- **Character Progression:** **Yuurei** stakes her name openly on public testimony; **Yuuna** accepts probation without screaming at the wall; **Yuunagi** integrates loss into resolve.
- **Worldbuilding Contribution:** Realistic legal/political aftermath — institutions adapt slowly, imperfectly, through friction.
- **Clues / Reader Attention Details:** `CLU-001`–`CLU-009` all **RESOLVED**! `CLU-011` logged cleanly as `intentionally-open` wider-world signal.
- **Relative Length & Connection:** Extended aftermath chapter (~4,000 w · ~16–20 min). Refuses cheap curtain-drop ending!

#### Chapter 24: The First Year
- **Date / Day / Time / Location(s):** Mon, Jun 17, PT 95 · `10:00–21:30` · KCA Main Courtyard, *Saltline Room*, Spine Harbor Overlook.
- **Characters Involved:** **All 12 protagonists**, **`L.A.N.G.L.E.Y.`**, **Solis**, **Okada**, **Nair**, **Delgado**, **Dev Patel**, **Eri Fujii**, **Capt. Santos**, brief family appearances (`Daichi`, `Mrs. Oshiro`, `Sugimotos`, `Takedas`).
- **Narrative Purpose:** Complete Season 1's emotional closure cleanly — contrasting September strangers with June peers who earned trust through friction — while leaving the wider world naturally ready for Year 2 without a forced cliffhanger.
- **Ease In:** Bright early-summer closing convocation beneath the same courtyard banners seen in Ch. 3, **minus** Aethelgard's glossy gold emblem (temporarily blank stone!).
- **Develop:** Grounded small milestone moments: **Yuume** turns down a slick watered-down **Aethelgard** PR salvage offer and accepts **Portline Civic Cooperative**'s honest summer maintenance apprenticeship; **Yuumi** wears practical glare frames without apology while laughing beside **Yuume**; **Yuuri** holds a comfortable conversation across a noisy cafe terrace without panicking; **Yuusei** packs an actual vacation bag (enforced by **Yuuka** & **Okada**!); **Yuuko** hands **Dev** his overdue apology sketch; **Yuuna** pockets her dad's patched wrench; **Eri** gives one stiff nod signaling healthy rivalry isn't dead; **`L.A.N.G.L.E.Y.`** complains dryly about summer humidity ruining her ear-sensor calibration while quietly accepting a tiny painted *Portline* sticker near her dock tail.
- **Ease Out:** Evening gathering overlooking the repaired harbor horizon from *Saltline Room*'s roof / Spine overlook — separate summer trains awaiting Monday morning, ordinary city humming steadily below, and one calm shared question about what Year 2 will ask of them next.
- **Character Progression:** Full 12+1 seasonal arcs visibly transformed — zero reset, zero cheesy total-harmony flattening.
- **Worldbuilding Contribution:** Civic renewal without utopia; Year 2 doorway opens naturally.
- **Clues / Reader Attention Details:** `CLU-012` closes warmly (team boots & pocket ledger turned toward future stability). Zero cliffhanger!
- **Relative Length & Connection:** Grounded closing chapter (~3,200 w · ~13–16 min). Satisfying standalone finish!

---

## 8. Chapter-Specific Production Notes (Pass 2 Execution Guidance)

- **Scene Rhythm (`Ease In -> Develop -> Ease Out`):** Repeat stages cleanly inside multi-scene chapters (`Ch. 2`, `Ch. 3`, `Ch. 11`, `Ch. 12`, `Ch. 18`, `Ch. 21`, `Ch. 23`). Use explicit `### HH:MM — Location` headings and `---` breaks when jumping wards or hours so readers never hunt for chronology.
- **Timeline Transition Polish (`Ch. 20–21`):** Notice in `§7` above that **Ch. 20** currently lists `Fri, May 17` while **Ch. 21** opens `Sat, May 18 19:00`! Lock exact seamless handoff in Pass 2 (`Ch. 20` **Sat, May 18 `10:00–21:58`**, `Ch. 21` **Sat `21:58` -> `23:55`**, `Ch. 22` **Sun, May 19 `00:00–08:30`**, with Friday storm buildup mentioned in Ch. 20's morning `Ease In`). Logged explicitly as Risk `R-11` below so we never miss it!
- **Ensemble Voice Discipline:** Never rotate all 12 dialogue speakers inside one room just to prove everyone is present. Keep scenes to **2–5 speaking characters** whenever possible; let absent characters register naturally via brief mentions or separate scenes.
- **Action Choreography (`Ch. 13`, `Ch. 15`, `Ch. 17`, `Ch. 21`, `Ch. 22`):** Insert concise spatial orientation before velocity rises. Track injuries (`wrist wraps`, `ankle sprain`, `optic scotoma`, `chalk blindness`, `tachycardia cap`, `knee strain`, `forearm brace`, `potassium dizziness`, `echo bleed`) **persistently** across subsequent chapters!
- **Dialogue & Parser Safety:** Strictly period-free speaker tags (`**LANGLEY:**`, `**Capt Santos:**`, `**Det Novak:**`, `**Dr Okafor:**`, `**Prof Al-Mansoor:**`, `**Instructor Okada:**`). Zero raw HTML; zero em/en dashes in prose or directive JSON.
- **Immersive Directives & Companion Unlock Plan (Pass 2 Optional):**
  - `fablefold-scene`: Subtle atmospheric shifts (`rain`, `thunderstorm`, `fog`, `overcast`, `vignette`, `sunlight`) matching harbor weather and clinic/hearing moods.
  - `fablefold-document`: In-world KCA metric printout (`Ch. 8`), *Harbor Ledger* headline clipping (`Ch. 14` / `Ch. 23`), FAGSA tribunal dispatch (`Ch. 16`), *Storm Gate Four* PT 89 deferral memo (`Ch. 20`).
  - `fablefold-diagram`: Tactical layout of **North Basin Rail Yard** (`Ch. 13`) and **Storm Gate Four / Substation 9** (`Ch. 21–22`), plus simple `flow` diagram of the 7 Licensing Tiers (`Ch. 5`).
  - `COMPANION_DATA.json`: Strictly chapter-gated (`unlockChapter` matches first public reveal ONLY; zero entries copied from `CLUE_LEDGER.md` or `FUTURE_EXPANSION_REGISTER.md`; verify `filterCompanionForChapter(data, N)` for every `N = 1..24`).
- **Chapter Summaries (`CHAPTER_SUMMARIES.json`):** Neutral 3–5 bullet recap per chapter covering **only** that chapter's actual events, zero future spoilers.

---

## 9. Important Clues & Continuity Details (Summary)

Full private tracking table (`CLU-001` through `CLU-012`) lives in **`CLUE_LEDGER.md`**:
- **Genuine Core Mystery/Audit Arc:** `CLU-001` (PT 89 maintenance seal), `CLU-002` (Brassline weld defect), `CLU-003` (3.4 s dispatch gap), `CLU-004` (Mina Cho medical debt), `CLU-005` (PT 90 dock collapse clipping), `CLU-006` (14 Hz substation hum), `CLU-008` (dual hatch imprints), `CLU-009` (Breakwater at Rehab Annex).
- **Red Herring (Must Resolve Fairly):** `CLU-007` (**Eri Fujii** corridor meeting — mundane sponsorship deal, resolved Ch. 19).
- **Character Motif:** `CLU-012` (**Yuume**'s repair ledger & team boot payoff).
- **Strictly Seed-Only / Intentionally Open:** `CLU-010` (PT 0 ice-core isotopic footnote), `CLU-011` (**Nadia Kestrel** encrypted voice phrasing — proves wider movement persists *without* undermining Osei's defeat).

---

## 10. Narrative, Scope & Technical Risks (Open Flags for Creative Director)

| Risk ID | Severity | Area | Description & Recommended Mitigation |
| :---: | :---: | :--- | :--- |
| **`R-01`** | **Medium** | Ensemble Opening Compression (`Ch. 2–3`) | Introducing 12 distinct backgrounds inside Ch. 2 alone risks rushed vignettes or a roll call. **Mitigation applied:** Stagger 8 focal vignettes across Ch. 2 and spotlight the remaining 4 (`Yuuki`, `Yuuko`, `Yuusha`, `Yuurei`) arriving at Ch. 3's exams. **Confirm approval.** |
| **`R-02`** | **Low-Med** | `L.A.N.G.L.E.Y.` Surname Isolation | Prompt forbids Sacred Timeline surnames. `Verica` was **excluded** (using registry `AC-04` + acronym `Logic Analysis & Neural Guidance Link for Experimental Yields`). **Confirm:** no surname vs. retain `Verica` vs. new AU surname. |
| **`R-03`** | **Medium** | Student Entry Age & Birthdays | KCA modeled as a **4-year collegiate academy** (`18–19` entering; Yuuna/Yuusei `19->20` after 1-year work gaps), keeping day/month birthdays (incl. Yuume Feb 29) shifted to `PT 75–76`. Dramatically improves legal/political realism vs. age 15–16 high school. **Confirm approval.** |
| **`R-04`** | **Low** | Calendar & Cosmopolitan Setting | `PT 94–95` (`2114–2115` Gregorian weekday parity) in fictional coastal **Commonwealth of Aldera / Korshaven** avoids Fukuoka/real-world nation baggage while naturally supporting cosmopolitan + Japanese names. **Confirm approval.** |
| **`R-05`** | **Low** | Missing Political Fiction Layer 2 Module | No `POLITICAL_FICTION.md` exists yet in `story-workspace/production-guidelines/genres/`. Treated cleanly as a Layer 3 pillar backed by `MYSTERY_THRILLER.md` + `ROMANCE_DRAMA.md` + `SCIFI_CYBERPUNK.md`. Do **not** alter guidelines during Pass 1. |
| **`R-06`** | **Low** | Speaker-Label Parser Constraint | `src/lib/reader/blocks.ts` rejects periods inside speaker labels (`/[.?!\n]/`). Pass 2 prose **must** write `**LANGLEY:**`, `**Capt Santos:**`, `**Det Novak:**`, `**Dr Okafor:**`, `**Prof Al-Mansoor:**` (never dotted abbreviations!). Verified against live parser code. |
| **`R-07`** | **Medium** | Crisis Power-Scaling (`Ch. 21–22`) | Risk of first-year cadets unrealistically defeating hardened villains. **Mitigation applied:** Crisis is an *evacuation/containment emergency* driven by Brassline hardware failure + trained pros (`Santos`, `Breakwater`, `Okada`, `Novak`, `Alvarez`), keeping cadet contributions strictly inside established physical ceilings. |
| **`R-08`** | **Low** | Companion Map Strategy (Pass 2) | `IMMERSIVE_COMPONENTS.md` supports `map.mode: "world" | "sea" | "floorplan" | "location"` with optional multi-level tabs. Recommend `mode: "location"` with two `levels` (**Korshaven 6-Ward Metro** + **KCA Campus**), custom `codexCategories` (`ability`, `institution`, `science`, `law`, `record`). Zero clue leaks. |
| **`R-09`** | **Low** | Franchise Folder Strategy (Post-S1) | Season 1 lives at `story-workspace/universes/all-heroes-the-first-class/` matching the working slug. Before Season 2 starts, decide whether to keep sibling season folders sharing `series_or_universe_id: "all-heroes"` + a parent `UNIVERSE_CONTINUITY.md` or nest seasons under `universes/all-heroes/`. |
| **`R-10`** | **Low** | Romance Pacing Preference | Currently set to **zero forced romance** in Season 1 (platonic-or-open chemistry only). Flagged if CD desires specific slow-burn romantic seeds. |
| **`R-11`** | **Low-Med** | `Ch. 20 -> Ch. 21` Night-Time Handoff | Prompted table draft put Ch. 20 on `Fri, May 17` and Ch. 21 on `Sat, May 18 19:00`, leaving an awkward ~21-hr pause after the explosion cliff! **Fix ready:** Anchor **Ch. 20** on **`Sat, May 18 (10:00–21:58)`** (referencing Friday storm warnings in `Ease In`), **Ch. 21** on **`Sat, May 18 (21:58–23:55)`**, **Ch. 22** on **`Sun, May 19 (00:00–08:30)`**. Apply cleanly during Pass 2 ratification. |
| **`R-12`** | **Low** | Jargon Density in Sci-Fi/Law Chapters | Risk of stacking `ORM`/`RCC`/`SRF`/`GROTO`/`FAGSA`/`SRD`/`IOD`/`KEMFA`/`AVB`/`KCA`/`KIRB` in one paragraph (`Ch. 1, 3, 5, 16`). **Mitigation:** Introduce **max 1–2 unfamiliar terms/acronyms per scene**, always anchored immediately to physical meaning; prefer plain English ("the oversight desk", "the flood authority") once introduced. |

---

## 11. Suggested Improvements (Optional — CD Retains Authority)

1. **Ratify `R-11` Seamless Crisis Clock:** Shift `Ch. 20` primary action from Fri May 17 to **Sat May 18 (`10:00–21:58`)** so the explosion at `21:58` launches **Ch. 21 (`21:58–23:55`)** and **Ch. 22 (`00:00–08:30`)** with zero dead gap.
2. **Give **Dev Patel** One Focused Field Beat in `Ch. 21–22`:** Already planned on KCA/KEMFA drone relay with **Yuusei** — one concrete visual beat showing a Baseline pilot locating a flooded attic door unreachable by sensors elevates the `Ch. 9` thematic payoff effortlessly.
3. **Add `Ch. 14` Mirror Moment Between **Yuuna** & **Yuusei**:** Brief 2-line background check-in showing **Yuusei** wearing her medical burst-cap sticker right *before* Ch. 15 pushes her past it — makes Ch. 15's collapse hurt twice as much.
4. **Ensure **KCA** Shows At Least 2 Unrelated Upperclassmen:** Dropping two fleeting Year 3/4 TA faces inside `Ch. 6` and `Ch. 13` effortlessly makes the 560-student academy feel real rather than populated solely by Year 1 protagonists!
5. **Confirm `Ch. 23` Pacing Cushion:** Arc V currently allocates ~16,300 w (~17.8%). If tribunal testimonies + Rehab Annex + South Dock cleanup feel tight at ~4,000 w in Pass 2 drafting, allow **Ch. 23** to expand naturally toward ~4,500–5,000 w (well inside the 80,000–100,000 w band!).

---

## 12. Agreed Manuscript Scope, Reading-Experience Plan & Production Sequence

### 12.1 Scope Summary (Planning References Only — Never Hard Caps)
- **Narrative Scale:** Multi-season ensemble narrative (Season 1 = full novel-length standalone-satisfying installment).
- **Target Word Count Band:** **80,000–100,000 words** (planned midpoint: **~91,500 words**).
- **Estimated Total Reading Time (200–250 wpm):**
  - Low end (`80,000 w`): `~5.3–6.7 hours`
  - Midpoint (`91,500 w`): `~6.1–7.6 hours`
  - High end (`100,000 w`): `~6.7–8.3 hours` *(matches Creative Director brief's `5.3–8.3 hours` verbatim!)*
- **Chapter Count & Variation:** **24 chapters across 5 arcs** (`3,100–4,700 w` planned range; avg `~3,813 w/ch`; no uniform quota!).

### 12.2 Arc & Chapter-Length Distribution Table

| Arc | Chapters | Planned Words | Share of Season | Approx Reading Time (200–250 wpm) | Pacing Feel |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **Arc I — Arrival** | `Ch. 1–5` (5 ch) | `17,900` | `19.6%` | `~1.2–1.5 hr` | Grounded atmospheric ramp (`3.4k / 4.1k / 4.0k / 3.3k / 3.1k`) |
| **Arc II — Learning the System** | `Ch. 6–10` (5 ch) | `18,200` | `19.9%` | `~1.2–1.5 hr` | Practical rhythm & character depth (`3.6k / 3.7k / 3.8k / 3.6k / 3.5k`) |
| **Arc III — Outside the Classroom** | `Ch. 11–15` (5 ch) | `19,500` | `21.3%` | `~1.3–1.6 hr` | Expanding city + first spike (`3.8k / 3.7k / 4.3k / 3.4k / 4.3k`) |
| **Arc IV — Pressure and Consequences** | `Ch. 16–20` (5 ch) | `19,600` | `21.4%` | `~1.3–1.6 hr` | Political tightening & fracture (`3.7k / 3.6k / 4.0k / 4.0k / 4.3k`) |
| **Arc V — First Responsibility** | `Ch. 21–24` (4 ch) | `16,300` | `17.8%` | `~1.1–1.4 hr` | Continuous climax & earned closure (`4.4k / 4.7k / 4.0k / 3.2k`) |
| **TOTAL (Season 1)** | **24 chapters** | **`91,500`** | **`100.0%`** | **`~6.1–7.6 hr`** | **Comfortably centered inside `80,000–100,000 w` band!** |

### 12.3 Scope-vs-Outline Alignment Verdict
**VERDICT: `ALIGNED — READY FOR PASS 2 REVIEW` (with minor `R-01` / `R-11` notes).**
- **World introduction:** Adequate (`Ch. 1` city + `Ch. 5` institution + `Ch. 11–12` pro/municipal layers).
- **Character distribution:** Balanced without forced cameos; all 12 protagonists + `L.A.N.G.L.E.Y.` receive explicit arcs, vulnerabilities, and climax roles.
- **Academy breathing room:** Strong (`Ch. 4, 6, 7, 8, 10, 19` prevent non-stop battle fatigue).
- **Institutional complexity & political fiction:** Credible across 4 governance layers + 7 licensing tiers + 3 private/civic models.
- **Antagonist escalation & action readability:** Coherent progression (`Ch. 12 -> 15 -> 17 -> 18 -> 20 -> 21–22`) honoring first-year capability limits.
- **Redundant or underdeveloped chapters:** Zero redundant chapters; only watch `Ch. 2` density (`R-01`, mitigated) and `Ch. 23` fallout space (cushion noted in §11 #5).
- **Seasonal closure:** Complete and satisfying without cliffhanger dependence.

### 12.4 Recommended Production Sequence (Upon Pass 2 Authorization ONLY)
1. Apply any Creative Director Pass 2 notes (including `R-01`–`R-11` decisions) to the planning records.
2. Create `STORY_OUTLINE.md`, `PRODUCTION_LOG.md`, and `chapters/` directory.
3. Draft sequentially in **5 arc batches** (`Ch. 1–5`, `Ch. 6–10`, `Ch. 11–15`, `Ch. 16–20`, `Ch. 21–24`), updating `TIMELINE_LEDGER.md`, `CHARACTER_CONTINUITY.md` (injuries/knowledge), and `CLUE_LEDGER.md` after every batch.
4. Generate spoiler-free `CHAPTER_SUMMARIES.json` and strictly chapter-gated `COMPANION_DATA.json` (plus optional unit test checking parser safety and zero leaks for chapters `1..24`).
5. Run **Dual QA**: Continuity QA + Literary/Scope/Technical QA (checking `parseChapterMarkdown`, period-free speaker labels, zero raw HTML, zero em/en dashes, `filterCompanionForChapter` leak check, reading-time alignment).
6. Run `npm run typecheck`, `npm run lint`, `npm test`, `npm run build`.
7. Commit cleanly; publish reader-facing fields ONLY to Supabase (`PUBLISHING_GUIDELINES.md`) if authorized, and return spoiler-free report.

---

## 13. Long-Term Continuity & Franchise Plan (Summary)

Complete separation of **`CONFIRMED CANON`**, **`PLANNED DEVELOPMENT`**, and **`SPECULATIVE OPPORTUNITY`** plus the provisional 10-row Franchise Roadmap lives in **`FUTURE_EXPANSION_REGISTER.md`**.
- **Standalone Closure Confirmed:** Yes — **Osei**'s cell stopped, **Vance** & **Aethelgard** held accountable, South Dock saved with honest cost, all 12+1 seasonal arcs resolved cleanly, zero cliffhanger dependency.
- **Confirmed Continuation Plans:** Multi-season direction (`Beyond the Classroom`, `The Weight of a Name`, `Licensed to Protect`, `Fault Lines`) — *zero* authorization to draft beyond Season 1.
- **Speculative Opportunities (Optional, Non-Binding):** Historical/institutional prequels (`Before the Heroes`, `The First Accord`), late conflict/aftermath directions (`The Breaking Point`, `All Heroes`, `A World Rewritten`), PT 0 isotopic mystery (`CLU-010`), *Turnstile* / *IOD Desk* / `GROTO` spin-offs.

---

## Pass 1 Final Validation Checklist & Absolute Stop Condition

- [x] Classified as **New Independent AU** (`all-heroes-the-first-class`, `shared_continuity_with: []`).
- [x] Zero Sacred Timeline family relationships, surnames, Fukuoka childhood, Mizuno ties, or mansion history leaked (verified zero-collision).
- [x] Zero Edgi Axel / Axel Zeed / self-insert / older-brother stand-in anywhere.
- [x] All 12 protagonists have independent identities, families, socioeconomic tiers, wards, and original balanced powers (`she/her`).
- [x] `L.A.N.G.L.E.Y.` (`AC-04`) remains an independent synthetic droid (`she/her`, non-biological, not a school assistant; speaker tag period-free rule documented).
- [x] Power system (`ORM`/`RCC`, conservation laws, 10 domains + Unclassified, 12 rules, dampener limits) is internally coherent and non-magical.
- [x] Institutional structures (4 governance layers, 7 licensing tiers, `KCA`, agencies, diverse criminal/vigilante ecosystem) are credible.
- [x] Season 1 has a complete 5-arc, 24-chapter narrative arc with standalone closure.
- [x] Future continuation plans strictly separated from speculative opportunities (`FUTURE_EXPANSION_REGISTER.md`).
- [x] Scope (`80,000–100,000 w`, `~5.3–8.3 hrs`) aligns cleanly with 24-chapter plan (`91,500 w` midpoint).
- [x] All production-only secrets remain strictly separated from reader-facing `STORY_METADATA.md` synopsis.
- [x] **ABSOLUTE STOP HONOURED:** Zero manuscript chapters, zero prologues, zero opening scenes, zero scripted manuscript dialogue, zero publishing, zero Pass 2 execution.

**STOP — AWAITING CREATIVE DIRECTOR (CHATGPT) REVIEW AND PASS 2 AUTHORIZATION.**


---

<a id="doc-02"></a>

## [DOCUMENT 02 / 09] `STORY_METADATA.md`

**Source path:** `story-workspace/universes/all-heroes-the-first-class/STORY_METADATA.md`

---

---
title: "All Heroes: The First Class"
slug: "all-heroes-the-first-class"
publication_status: "draft"
completion_status: "ongoing"
canon_packs:
  - "yuu-household"
original_cast: true
cast_mode: "hybrid"
genres:
  - "Science Fiction"
  - "Action"
  - "Drama"
  - "Mystery"
primary_genre: "Science Fiction"
secondary_genres:
  - "Action"
  - "Drama"
  - "Mystery"
slice_of_life_mode: "n/a"
tags:
  - "superpowers"
  - "hero-academy"
  - "ensemble"
  - "political-fiction"
  - "institutional-drama"
  - "independent-au"
cover_url: null
pov_and_tense: "Third-person limited, past tense (rotating ensemble POVs across chapters and scenes)"
dialogue_style: "speaker-labeled"
planned_chapters: 24
narrative_scale: "multi-season"
estimated_word_count: "80000-100000"
estimated_reading_time: "~5.3-8.3 hours"
continuity_category: "AU"
continuity_track: "standalone-au"
continuation_intent: "new-au"
story_expansion_plan: "multi-season-campaign"
series_or_universe_id: "all-heroes"
langley_form: "droid"
timeline_placement: "PT 94-09-02 to PT 95-06-17 (Gregorian weekday parity: 2114-2115)"
shared_continuity_with: []
---

## Reader Synopsis

In a coastal metropolis nearly a century after an extraterrestrial particle drift permanently altered human biology, superpowers are no longer miracles. They are regulated careers, insured risks, headline brands, and sources of quiet social fracture. Twelve unrelated first-year entrants arrive at Korshaven Civic Academy from wildly different neighborhoods and income brackets, chasing licenses in rescue, field response, and civic policy. Over one academic year alongside an independently chartered auditing droid, they discover that passing exams is only half the problem when public trust, corporate hero contracts, and unpowered citizens' safety collide.

## Production Notes (Never Publish)

- **Franchise / Season:** All Heroes: The Superpowered Society, Season 1 (The First Class).
- **Stage:** Pass 1 Production Planning Only. Zero manuscript chapters drafted.
- **Continuity Classification:** New Independent AU (`shared_continuity_with: []`). Strictly isolated from Fablefold `SACRED-TIMELINE`, Fukuoka, Mizuno family tree, Sacred Timeline surnames, and *Yuu-kai*.
- **Cast Configuration:** `hybrid` (`canon_packs: ["yuu-household"]` used solely as read-only behavioral baseline for the 12 women + `L.A.N.G.L.E.Y.`, all `she/her`; zero biological kinship among the 12; zero `Verica` surname imported pending CD confirmation; 23+ original supporting characters added).
- **Self-Insert Exclusion:** Edgi Axel / Axel Zeed permanently excluded.
- **Political Fiction Pillar:** Treated as a Layer 3 dramatic pillar (no dedicated Layer 2 political module currently exists in `story-workspace/production-guidelines/genres/`).
- **Punctuation & Parser Rules:** Speaker labels strictly period-free (`**LANGLEY:**` or `**Langley:**`, never `**L.A.N.G.L.E.Y.:**`). Prefer periods, commas, and colons over em/en dashes inside prose and `fablefold-*` directive JSON.
- **Planning File Mapping (Pass 1 -> Pass 2):** See `STORY-PRODUCTION-PLAN.md` §1 for mapping between the Pass 1 requested record names (`WORLD_BIBLE.md`, `CHARACTER_CONTINUITY.md`, `TIMELINE_LEDGER.md`, `INSTITUTION_REGISTER.md`, `ABILITY_REGISTER.md`, `CLUE_LEDGER.md`, `FUTURE_EXPANSION_REGISTER.md`) and standard Pass 2 filenames.


---

<a id="doc-03"></a>

## [DOCUMENT 03 / 09] `WORLD_BIBLE.md`

**Source path:** `story-workspace/universes/all-heroes-the-first-class/WORLD_BIBLE.md`

---

# ALL HEROES: THE SUPERPOWERED SOCIETY — World Bible

> [!CAUTION]
> **STRICTLY PRIVATE PRODUCTION DOCUMENTATION — NEVER PUBLISH.**
> Authoritative Pass 1 setting bible for the independent AU **All Heroes: The Superpowered Society** (`series_or_universe_id: "all-heroes"`), Season 1: *The First Class* (`all-heroes-the-first-class`).

---

## 1. Setting Classification & Divergence

- **Continuity:** New Independent AU Earth. Completely unrelated to Fablefold's `SACRED-TIMELINE` and all other Fablefold universes.
- **Divergence Point:** **14 October, PT 0 (Post-Transit Year 0)**, when Earth's orbital path intersected the outer debris ribbon of an anomalous interstellar filament cataloged as **1I-C/Ophir**.
- **Era of Season 1:** **PT 94–PT 95** (roughly four generations after the phenomenon; superpowers are fully normalized, regulated, commercialized, litigated, and woven into everyday civic life).
- **Calendar Convention:** Twelve-month calendar with **Gregorian weekday and leap-year parity anchored to `2114–2115`** (`PT 76 = leap year 2096` parity; `PT 94 = 2114` parity; `PT 95 = 2115` parity). All dates and weekdays in `TIMELINE_LEDGER.md` are verified against that parity.

---

## 2. The Extraterrestrial Phenomenon (Scientific Foundation)

### 2.1 Origin Event: The Pellucid Transit
For eleven days beginning **14 October, PT 0**, upper-atmosphere observatories recorded silver-green noctilucent bands from pole to pole, initially mistaken for geomagnetic auroral fallout from a rogue cometary tail. Spectral return signatures later identified **1I-C/Ophir**, an interstellar filament moving outside the ecliptic plane. Within six months, trace particulate fallout settled into global precipitation, soil, aquifers, and marine plankton. Within three years, emergency pediatric and neurology journals began documenting anomalous biological traits that defied classical genetics.

No spacecraft landed. No alien signal was received. Earth simply drifted through an unrecognized interstellar medium and kept breathing it in.

### 2.2 Mechanism (Internally Consistent, Non-Magical)
- **Particle Complex:** **Ophir-class Resonant Micronuclei (ORMs)**, a stable-isotope exotic baryon-bound particulate complex chemically inert in dead inorganic matter and non-mammalian flora/fauna (though trace catalytic absorption in certain fungi and deep-ocean archaea remains an open research subfield).
- **Biological Binding:** Inside human bodies, trace ORMs circulate harmlessly unless captured inside rare divalent-iron protein-folding pockets along **neural-crest tissue, mitochondrial membranes, and vestibular/sensory ganglia** during periods of oxidative stress, fever, or adolescent developmental remodeling.
- **Functional Structure:** Once locked in place, the bound ORM and surrounding protein lattice form a **Resonant Cellular Complex (RCC)**. An RCC behaves as a micro-scale biological **energy transducer**: it converts existing metabolic ATP, thermal differentials, ambient bioelectric pulses, local kinetic vibration, or environmental electromagnetic gradients into localized physical output.
- **Strict Conservation Rule:** RCCs **never create energy or mass from nothing**. Every ability pulls a measurable metabolic, thermal, acoustic, elastic, or structural price. Extreme overexertion strips ATP reserves, causes micro-hemorrhage, tears connective tissue, burns glycogen, or induces neural burnout.
- **Why Abilities Are Individual:** Expression depends on three interacting factors:
  1. **Tissue Localization** (where stable RCCs anchor during developmental capture: dermis, muscle fascia, optic cortex, inner ear, marrow, peripheral nerve sheaths).
  2. **Phase-Chirality Folding** (stochastic geometry when an ORM stabilizes inside a protein pocket, explaining why close relatives share broad tendencies yet rarely replicate exact functions).
  3. **Neurological Tolerance & Conditioning** (whether the brain can safely interpret and modulate the transducer without seizure, vertigo, or dissociation).

### 2.3 Population Distribution (Global Average, PT 94)
| Legal / Biological Category | Global Share | Local Korshaven Share | Description |
| :--- | :---: | :---: | :--- |
| **Vectored (Expressed)** | ~38% | ~41% | Active, clinically measurable RCC expression with an expressed ability (ranging from minor everyday quirks to industrial/civic-tier outputs). |
| **Latent (Dormant SRF)** | ~14% | ~13% | Detectable Somatic Resonance Factor markers without expressed ability; may undergo late manifestation under acute stress, illness, or trauma. |
| **Baseline (Unvectored)** | ~48% | ~46% | No detectable bound RCC complex. Includes roughly half of humanity, dominating many essential civic, medical, legal, engineering, and leadership roles. |

*Design safeguard:* Keeping Vectored citizens at ~38–41% makes them transformative and impossible to ignore while ensuring **Baseline citizens remain roughly half of civilization** and never become narratively irrelevant.

### 2.4 Terminology Layers
| Layer | Term | Meaning |
| :--- | :--- | :--- |
| **Scientific** | `1I-C/Ophir` / `ORM` / `RCC` / `SRF` | Interstellar filament; Ophir-class Resonant Micronucleus; Resonant Cellular Complex; Somatic Resonance Factor. |
| **Historical** | *The Pellucid Transit*, *Silver Fall*, *First Incidence*, *Decade of Static* | PT 0 sky event; colloquial era memory; medical term for first-wave cases; PT 1–12 era of panic and ad-hoc laws. |
| **Legal / Regulatory** | *Vectored*, *Baseline*, *Latent*, *Registered Output Class* | Neutral statutory language used on IDs, insurance disclosures, and licensing forms. |
| **Public / Vernacular** | *Spark*, *Charge*, *Drift-kid*, *Clean-line* | Everyday slang for abilities, manifested people, or Baseline citizens. |
| **Derogatory / Polarizing** | *Flatline* (anti-Baseline), *Hotwire* / *Bleed* (anti-Vectored), *Dead-cell* (anti-Latent) | Street slurs reflecting real socioeconomic resentment rather than comic-book rhetoric. |

### 2.5 Competing Scientific Hypotheses (Fact vs. Theory vs. Unresolved)
- **Established Scientific Fact:** Global dispersion via `1I-C/Ophir`; RCCs obey metabolic and ambient energy conservation; suppression compounds temporarily dampen RCC oscillation with measurable cardiac/neurological side effects; abilities cease permanently upon brain death.
- **Working Hypothesis A (Mainstream Biophysics — "Passive Equilibrium"):** Residual atmospheric ORMs reached ecological steady state by PT 35; ongoing manifestation reflects normal genetic-environmental capture probabilities.
- **Working Hypothesis B (Neuro-developmental School — "Pruning Trigger"):** Cerebral synaptic pruning and stress hormones drive expression far more than ambient particle dosage; late manifestations are misdiagnosed childhood captures awakening after trauma.
- **Fringe / Unresolved Question C (Deep-Core Anomaly — strictly unresolved in S1):** A small cluster of planetary geologists documented faintly non-random isotopic banding inside PT 0 Antarctic ice cores, leading fringe theorists to question whether `1I-C/Ophir` was purely natural or disturbed in interstellar transit. *Zero alien civilizations, signals, or arrivals appear in Season 1.*

---

## 3. Historical Eras (PT 0 to PT 94)

| Era | Period | Key Developments |
| :--- | :--- | :--- |
| **The Pellucid Transit** | PT 0–2 | Interstellar filament encounter; global particulate fallout; initial atmospheric awe followed by unexplained pediatric anomalies. |
| **The Decade of Static** | PT 3–14 | First widespread adolescent manifestations; panic, black-market testing, unregulated vigilantes, militarized containment abuses, and fractured municipal responses. |
| **The First Accord Era** | PT 15–31 | Drafting of the **International Resonance Standards Accord (PT 19)** establishing **GROTO**; early national licensing acts; first public-charter hero academies separating rescue/law standards from vigilante militias. |
| **The Infrastructure Boom** | PT 32–62 | Building codes redesigned for load-bearing stress, acoustic dampening, and emergency access; rise of private **Hero Agencies** and corporate sponsorships; actuarial insurers build Vector risk tiers. |
| **The Audit Decade** | PT 63–84 | High-profile liability scandals spark demands for independent oversight, open-data dispatch logs, and Baseline anti-discrimination laws (**Civic Parity Act, PT 71**). Automation of incident telemetry begins. |
| **The Regulated Present** | PT 85–94 | Mature superpowered civilization: global treaties under political strain, celebrity hero fatigue, rising insurance inequality in flood-prone Baseline districts, autonomous observer AI pilot (`AC-04`), and underground **Threshold** radicalization. |

---

## 4. Geography & Urban Environment

### 4.1 Nation: Commonwealth of Aldera
A democratic maritime federation situated in a temperate coastal basin with four distinct seasons, robust constitutional courts, coalition parliamentary politics, and a mixed economy balancing maritime trade, civic engineering, green tech, and regulated hero-agency services. Its cities are culturally cosmopolitan, shaped by centuries of Pacific and global migration.

### 4.2 Primary Setting: Korshaven Metropolitan Region (Pop. ~4.8M)
A dense harbor city connected by elevated light rail (*The Spine*), commuter ferries, coastal flood barriers, and ring expressways. Season 1 focuses on six distinct wards:

| Ward | Character & Socioeconomics | Infrastructure & Story Role |
| :--- | :--- | :--- |
| **Northgate Heights** | Upper-middle to affluent civic & university ridge; clean air, green plazas, high transit priority. | Home to **Korshaven Civic Academy (KCA)**, university biophysics labs, Sakurai media enclave, and municipal park margins. |
| **Midtown Civic Quarter** | Dense administrative, legal, corporate, and transit core. | **FAGSA Regional Office**, **Aethelgard Tower**, Municipal Council Hall, Independent Oversight Desk transit office, **Kishimoto** law estate, courts, and **Civic General Hospital**. |
| **Harborhead** | Mixed working/middle-class commercial waterfront; vibrant indie nightlife and older apartment blocks. | Ferry terminals, rescue docks, maritime union halls, **Takeda** family's live-music venue (*Saltline Room*), agency staging piers, **Nishimura** residence. |
| **Foundry Flats** | Working-class industrial & rail-yard belt; loud, humid, pragmatic, underfunded transit upkeep. | Heavy fabrication yards, vehicle garages (**Nakahara Garage**), small family hardware shops (**Sugimoto Hardware**), **Arakawa** residence, black-market **Brassline** back alleys. |
| **Cedar Terrace** | Quiet residential greenbelt & watershed foothills along the northern edge. | Public gardens, municipal reservoir trails, **Kitamura** and **Matsuda** family homes, quiet commuter lines. |
| **South Dock Reclaim** | Low-lying post-industrial reclaimed peninsula; predominantly **Baseline** and low-income **Vectored** families; high flood-insurance premiums. | Aging **Storm Gate Four** & **Substation 9** flood infrastructure, cramped walk-ups (**Oshiro** family), community clinics, site of **Ch. 15** warning lapse, **Turnstile** vigilante patrol zone, and **Ch. 20–22** climax. |

### 4.3 Everyday Infrastructure Adaptations
- **Reinforced Transit & Crosswalks:** Rail cars carry dual-rated stanchions and acoustic suppression mats; stations display **Clear-Load Placards** indicating floor shear ratings and medical call buttons tuned for sensory overload.
- **Public Alert Bands:** Weather apps display standard rain/wind plus **Drift-Advisory / Static-Level** alerts (high-pressure atmospheric shifts or active agency lockouts blocking street corridors).
- **Medical Triage Colors:** Civic ambulances stock basic RCC stabilizer auto-injectors alongside standard trauma gear, plus **quiet-bay ear dampening** rooms in ERs for sensory-type citizens.
- **Zoning & Permits:** Hardware stores lock certain industrial solvents and high-output resonators behind Vector-use verification; ordinary shops sell "dampened glassware" and shock-mounted appliance handles for jittery manifestations.

---

## 5. Social, Economic & Cultural Consequences

- **Employment & Labor Markets:** Unions negotiate *Hazard-Output Differentials*. Construction, disaster salvage, and telecom diagnostics recruit Vectored specialists aggressively, while corporate firms increasingly penalize "uninsured high-risk" traits through medical pre-screening loopholes.
- **Discrimination Against Baselines:** Subtle exclusion from high-margin municipal contracts, security-clearance tiers, and celebrity civic narratives; **Baseline Advocacy Coalition** presses for mandatory seat parity in agency leadership and emergency boards.
- **Discrimination Against "Undesirable" Vectors:** Citizens with volatile, unsightly, toxic, or purely low-visibility abilities face higher mortgage/insurance surcharges, workplace isolation, and police profiling — creating fertile recruiting ground for bitter movements like **Threshold**.
- **Insurance & Liability:** Private insurers price premiums using **Actuarial Vector Bands (AVB-1 through AVB-5)** despite partial legislative caps. Families with volatile or unstable adolescent Vectors often sink into uninsurable medical debt (**Mina Cho**'s arc).
- **Celebrity Culture & Sponsorships:** Licensed heroes monetize image rights, beverage endorsements, livestreamed patrols, and agency merchandise under FAGSA broadcast caps. High-visibility "spectacle" powers out-earn quiet rescue specialists by 4:1, skewing academy recruitment and student rankings.
- **Rehabilitation & Reintegration:** Overuse injuries (chronic tremor, optic scotoma, auditory tinnitus, metabolic burnout) create a quiet retired-hero disability crisis. **Harbor Rehabilitation Annex** treats both injured pros and civilians harmed during response operations.
- **Central Role of Ordinary People:** Baseline engineers operate the flood gates; Baseline dispatchers route triage under pressure; Baseline journalists expose sealed audits; Baseline lawyers write oversight injunctions; Baseline neighbors haul elders out of rising water when hero agencies stall on liability signatures.

---

## 6. Central Narrative Question & Thematic Balance

> *When extraordinary abilities become part of ordinary civilization, who has the authority to decide how those abilities should be used?*

Supporting thematic tensions woven across Season 1 without simplistic villains:
- **Public safety vs. individual freedom:** Mandatory registration, curfew overrides, and suppression devices protect crowds — yet enable selective overreach against disfavored wards.
- **Institutional order vs. human conscience:** Licensed protocol stops reckless vigilantes — yet bureaucratic liability delays cost lives when politics overrides rescue.
- **Quantifiable spectacle vs. quiet competence:** Standardized rankings reward flashy output — yet city survival rests on structural listening, load-sharing, dispatch clarity, and soil stabilization.
- **Grievance vs. method:** Both Baseline critics and disillusioned Vectored workers hold genuine, verifiable grievances against negligent corporations and officials; Season 1 insists that righteous anger never justifies endangering uninvolved civilians.


---

<a id="doc-04"></a>

## [DOCUMENT 04 / 09] `ABILITY_REGISTER.md`

**Source path:** `story-workspace/universes/all-heroes-the-first-class/ABILITY_REGISTER.md`

---

# ALL HEROES: THE SUPERPOWERED SOCIETY — Ability Register

> [!CAUTION]
> **STRICTLY PRIVATE PRODUCTION DOCUMENTATION — NEVER PUBLISH.**
> Scientific taxonomy, operational rules, suppression physics, and individualized ability designs for Season 1 (`all-heroes-the-first-class`).

---

## 1. Flexible Descriptive Taxonomy (10 Domains + Unclassified)

Categories are **descriptive functional tags**, not rigid power tiers. A single ability frequently carries 2–3 overlapping tags. *(Deliberately uses 10 primary domains plus Compound/Unclassified to avoid any forced 12/13 symbolism.)*

| Tag ID | Domain | Functional Scope |
| :--- | :--- | :--- |
| `PHYS` | **Physical Augmentation** | Force transfer, muscular/tendon efficiency, kinetic redirection, impact tolerance. |
| `BIO` | **Biological Alteration & Transformation** | Cellular remodeling, localized tissue/botanical acceleration, morphological shift. |
| `ENGY` | **Energy Generation & Manipulation** | Thermal transfer, electrostatic biasing, acoustic harmonics, light refraction. |
| `ENV` | **Environmental Modulation** | Micro-climate, soil/plant matrix, atmospheric particulate settling, moisture coupling. |
| `SPAT` | **Spatial Manipulation** | Geometric anchoring, vector planes, directional displacement, localized framing. |
| `SENS` | **Sensory Enhancement** | Acoustic/vibration sensing, optical spectra, thermal/pressure mapping. |
| `COG` | **Cognitive & Informational** | Temporal-rate perception, tomographic pattern synthesis, trace reconstruction. |
| `MAT` | **Material Interaction** | Seam resonance, density/inertial anchoring, crystalline tension, fracture reading. |
| `DEF` | **Defensive & Barrier** | Load redistribution, planar deflection shields, shock absorption. |
| `ADPT` | **Adaptive & Reactive** | Dynamic environmental adjustment or stress-triggered equilibrium shifts. |
| `UNCL` | **Compound / Unclassified** | Rare, multi-system, or poorly understood RCC phenotypes that resist standard rubric sorting. |

---

## 2. Twelve Universal Operational Rules

1. **Manifestation Window:** Most active Vectors manifest between ages **4 and 17**; peaks occur during late childhood and puberty, coinciding with rapid neural pruning and metabolic spikes.
2. **Late Manifestation:** Roughly **14%** of humans carry dormant `SRF` markers. Acute trauma, severe fever, or prolonged physiological stress can trigger manifestation in their 20s–50s (legally termed **Late-Bound**).
3. **Probabilistic Inheritance:** Children of two Vectored parents share ~58% likelihood of manifesting *some* ability (often sharing broad tissue domain, rarely identical output). Children of two Baselines still manifest ~12–16% of the time through ambient exposure and folding chance.
4. **Physical & Metabolic Limits:** Output strictly draws from ATP, glycogen, oxygen, ambient thermal gradients, or structural mass. Sustained overuse induces acute crash symptoms matching the organ system hosting the RCC.
5. **Psychological Consequences:** Chronic sensory overload induces social withdrawal or hyper-vigilance; force-sharing powers foster compulsive responsibility; optical perfectionism triggers anxiety under visual failure; trace-reading causes boundary fatigue.
6. **Resource / Medium Requirements:** Many abilities fail cleanly without their required medium (e.g., living plants + soil moisture, solid contact, clean non-porous surfaces, calm acoustic floor, line-of-sight geometry).
7. **Training & Improvement:** Training **rarely multiplies raw ceiling drastically**; it improves **precision, energy efficiency, recovery time, selective filtering, safe load ceilings, and cross-ability coordination**.
8. **Ability Interactions:** Combining powers produces realistic physics (e.g., acoustic resonance + seam sensing exposes hidden stress fractures; thermal cooling + water film drops floor friction; load redistribution + ballast anchoring prevents anchor-point collapse).
9. **Medical Complications:** Misaligned RCC capture causes *Drift Syndrome* (chronic arrhythmia, erratic involuntary pulses, neuropathy) requiring expensive monthly stabilization drugs.
10. **Ability-Related Injuries:** Distinct from ordinary trauma — e.g., optic scotoma, wrist micro-fracture resonance bleed, vocal-cord hemorrhage, hypothermic shakes, "chalk blindness," echo-bleed nausea.
11. **Suppression & Containment (Scientifically Grounded):** **RCC Dampeners** use tuned low-frequency pulsed electromagnetic/pharmaceutical harmonics (**Phase-Lock Cuffs**, **Sub-Hertz Field Pylons**, or **B-Series injectable dampeners**). *Crucial limitation:* Broad-spectrum suppression is **medically dangerous** (inducing arrhythmia, nausea, and seizure risk past ~20–40 minutes) and interacts unpredictably with non-standard/Compound Vectors! **Black-market Brassline dampeners** omit thermal feedback safeties, directly fueling the **Ch. 21** escalation.
12. **Rare / Unclassified Phenomena:** A tiny fraction (<0.5% of Vectored population) expresses non-linear RCC coupling that defies standard metering — treated legally under **Special Review Protocols** and frequently exploited or feared by both regulators and recruiters.

---

## 3. Season 1 Protagonist Ability Profiles (All 12 Original & Balanced)

### 01. Yuuna Arakawa — *Seamline* (`MAT`, `PHYS`)
- **Operational Principle:** Skin/tool contact reads micro-vibration echo signatures inside rigid solids, locating **stress seams, fatigue cracks, bolt threads, weld voids, and mortar faults**; delivers a short directional kinetic shear pulse along that fault line.
- **Practical Applications:** Rapid engine disassembly, popping jammed fire doors, cutting concrete slab seams for trapped victims, re-seating sheared pins and mechanical couplings.
- **Meaningful Limitations:** Direct contact or conductive metal hand-tool only; ~0.5 s structural read required. Nearly useless against ductile rubber, water, thick monolithic homogeneous armor, or soft moving targets. Wrist micro-fractures and tendon bruising build sharply after ~8–10 heavy pulses in one hour.
- **Training Potential:** Shortening read latency to ~0.2 s, stacking dual-hand micro-pulses to *re-lock* sheared housings instead of only breaking them.
- **Tactical Implications:** Devastating against aging infrastructure, vehicle locks, and barricades — terrible in open-ground pursuit.
- **Everyday Consequences:** Accidentally pops oven-door latches, drawer tracks, and ceramic mug glazes when slamming them in irritation.
- **Potential Misuse:** Sabotaging load-bearing bridges, vault hinges, or flood-gate bolts cleanly with minimal visual blast residue.
- **Learning Curve:** Learns restraint (just because you *can* pop a seam doesn't mean the ceiling above won't drop) and cooperating with Yuuko's internal layout mapping.

### 02. Yuuri Kitamura — *Whisperglass* (`SENS`)
- **Operational Principle:** Inner-ear and cranial fascia RCC converts ultra-low-amplitude solid-borne and pressure-boundary micro-vibrations (~0.5 Hz to ~40 Hz sub-audible floor) into spatial directional cues inside **18–25 m** radius (early training).
- **Practical Applications:** Detecting trapped survivors' breathing or tapping behind rubble, hearing hairline gas leaks or stressing cables seconds before snap, tracking footsteps behind walls and quiet valves inside dark corridors.
- **Meaningful Limitations:** Loud crowds, sirens, club bass, or rainstorms trigger brutal **sensory whiteout** (migraine, vertigo, nausea). Detects raw *vibration geometry* only — never reads thoughts, identity, or spoken words through thick walls.
- **Training Potential:** Selective notch-filtering (isolating one frequency band amidst noise), extending calm-ground range toward ~40 m.
- **Tactical Implications:** Premier early-warning scout and collapse-triage specialist; crippled without acoustic dampener earplugs in urban storms.
- **Everyday Consequences:** Cannot tolerate subway rush hour without heavy molded filters; notices every nervous heartbeat or creaking floorboard in a silent dorm room.
- **Potential Misuse:** Passive eavesdropping on sensitive structural operations or lock-mechanism timings.
- **Learning Curve:** Overcoming hesitation to speak up immediately when she detects danger before everyone else hears it.

### 03. Yuuka Nishimura — *Equilibrium Ledger* (`DEF`, `SPAT`)
- **Operational Principle:** Projects a short-range **6 m tethered force-distribution field** linking up to 4 anchor points (physical contact, conductive tether cables, or willing teammates within range), splitting sudden kinetic impulse proportionally across linked anchors.
- **Practical Applications:** Sharing the drop-load of collapsing framing, dampening blast shock on injured civilians, bracing fragile extraction litters against swaying cranes, absorbing teammate launch recoil.
- **Meaningful Limitations:** **Force is never erased** — only divided. If anchors slip or break, overflow rebounds straight into Yuuka's skeletal frame. Dynamic equivalent ceiling begins at **~450 kg** (training pushes toward ~600 kg); exceeding it triggers nosebleeds, muscle tearing, and temporary syncope.
- **Training Potential:** Dynamic real-time ratio shifting (e.g., routing 60% into a reinforced column instead of 25% per person).
- **Tactical Implications:** Unmatched team stabilizer; vulnerable to isolated surprise strikes when un-tethered.
- **Everyday Consequences:** Reflexively catches slipping grocery bags and unbalanced elderly commuters; habitually wakes up with bruised shoulders when anxious.
- **Potential Misuse:** Routing violent compressive shock *deliberately* into a restrained hostage or fragile foundation structure.
- **Learning Curve:** Letting teammates carry part of the weight instead of quietly redirecting 70% of it into herself.

### 04. Yuuki Hoshino — *Thermal Drift* (`ENGY`)
- **Operational Principle:** Draws localized kinetic/thermal energy (~3 m effective reach, line-of-sight or conductive contact) into her peripheral dermal storage lattice, cooling small surfaces or components steadily while dumping stored heat slowly as faint infrared shimmer or metabolic warmth.
- **Practical Applications:** Quenching electrical fires, seizing battery packs/drone motors, chilling thin wet film into low-friction ice patches, cooling overheated rescue motors, dampening thermal-vision trails.
- **Meaningful Limitations:** Slow continuous drain (no instant ice-wall conjuring). Over-storing induces hyperthermia, foggy judgment, and slurred speech; venting too dry causes shivering hypothermia and clumsy fingers.
- **Training Potential:** Simultaneous directed transfer (cooling a stuck valve while warming a jammed frozen latch on her opposite palm).
- **Tactical Implications:** Subtle battlefield control and quiet disabling of electronics/machinery without property destruction.
- **Everyday Consequences:** Constantly steals ambient coffee warmth unintentionally; sleeps buried under three blankets when running thermally depleted.
- **Potential Misuse:** Inducing rapid metal embrittlement on moving rail hardware or silent hypothermia exposure.
- **Learning Curve:** Discovering that efficiency-focused restraint beats raw output, and choosing to engage before crises hit her own doorstep.

### 05. Yuura Oshiro — *Ricochet Step* (`PHYS`, `SPAT`)
- **Operational Principle:** Deposits up to **3 temporary elastic impulse-marks** on rigid surfaces struck by hands or feet (lasting ~8 seconds). Returning contact to a mark redirects her existing momentum along a chosen rebound angle at **~1.4x elastic return** with zero surface friction loss.
- **Practical Applications:** Rapid multi-level rescue traversal inside flooded stairwells, dodging debris cascades, crossing broken walkways, high-angle courier recovery, rapid perimeter scouting.
- **Meaningful Limitations:** Moves **only herself plus ~15 kg gear**. Consumes glycogen rapidly; bad angle geometry amplifies ankle/knee torque. Crumbling concrete, wet mud, or oil slicks break the anchor instantly. Max 3 active marks; placing a 4th cancels the oldest mid-run.
- **Training Potential:** Mid-air angle anticipation, wet-surface patch reads, using elastic return solely to *cancel* falling velocity instead of launching faster.
- **Tactical Implications:** High vertical mobility with severe mistake cost — one misread wall sends her flying into concrete.
- **Everyday Consequences:** Habitually kicks hallway baseboards leaving faint chalky scuff-arcs; banned from bouncing inside narrow dorm stairwells.
- **Potential Misuse:** Hit-and-run urban evasion, unauthorized rooftop trespassing, kinetic body-checking.
- **Learning Curve:** Slowing her tempo enough to plan *exits* and teammate sightlines instead of improvising solely in mid-air.

### 06. Yuumi Sakurai — *Refractive Plane* (`ENGY`, `DEF`)
- **Operational Principle:** Manifests up to **3 rigid hexagonal planar light-bending films** (max ~1.2 m² each within ~10 m), altering refractive index sharply to act as mirrors, glare cones, periscopes, optical misdirection panes, or thin deflection plates.
- **Practical Applications:** Looking safely around blind hazard corners, blinding hostile floodlights or drone optics with bounced beams, deflecting glass shards/sparks/smoke plumes, signaling rescue crews visually across foggy harbor water.
- **Meaningful Limitations:** Extremely brittle against heavy blunt shear — shattering causes sharp **optic-nerve stab headaches** and 2–5 second scotoma flashes. Dust, heavy rain films, and sea spray scatter light and ruin clarity; imperfect geometry blurs refraction noticeably.
- **Training Potential:** Rapid angled multi-pane daisy-chaining (double-mirror sightlines), reducing shatter disorientation.
- **Tactical Implications:** Surgical reconnaissance and line-of-sight control; easily shattered by indiscriminate heavy force.
- **Everyday Consequences:** Unconsciously checks reflections and posture in shop windows; develops dry-eye fatigue after hours of precise optics work.
- **Potential Misuse:** Blinding transit operators/pilots or creating illusory blindspots during covert theft.
- **Learning Curve:** Accepting imperfect, rain-smeared, utilitarian panes in real mud and darkness instead of chasing flawless textbook symmetry.

### 07. Yuusei Morimoto — *Tempo Splice* (`COG`, `PHYS`)
- **Operational Principle:** Fires short **3-to-8 second bursts** accelerating neuromuscular sampling and fine-motor loop speed (subjective time feels **~2.5x–3x slower**).
- **Practical Applications:** Threading medical triage splints cleanly inside swaying ambulances, coordinating complex multi-team radio boards, intercepting small falling debris, timing precise tool throws or switch throws under alarm stress.
- **Meaningful Limitations:** Does **not** break physics or human muscular peak velocity — she cannot outrun vehicles or dodge close gunfire across open spaces. Brutal **metabolic debt**: rapid hypoglycemia, hand tremors, tachycardia made worse by heavy caffeine intake, and rebound exhaustion headaches after 3+ stacked bursts.
- **Training Potential:** Triggering shorter 1.5 s "micro-splices" to ration glycogen and stop over-firing on non-urgent tasks.
- **Tactical Implications:** Extraordinary emergency coordinator and clutch fine-motor operator; crashes hard if pacing isn't enforced by teammates.
- **Everyday Consequences:** Drinks too much bitter coffee trying to mask post-splice crashes; annotates planners at blistering speed until her fingers shake.
- **Potential Misuse:** Cheating reaction-tested regulatory exams, precision tampering inside fast industrial controls.
- **Learning Curve:** Learning that stopping to delegate and sleep isn't laziness — pushing one more burst in a crisis nearly costs her the call.

### 08. Yuuko Hasegawa — *Cross-Section* (`COG`, `SPAT`)
- **Operational Principle:** Viewing two faces or touching a corner/junction of a structure, conduit, or sealed casing within **~15 m depth** lets her visual cortex synthesize a live layered **internal geometric wireframe** showing wall thickness, pipes, steel rebar, hollow cavities, and mechanical linkages.
- **Practical Applications:** Locating hidden flood-gate wiring faults, mapping safe breach corridors without hitting live gas mains, spotting smuggled compartments, verifying structural rebar integrity in cracked docks.
- **Meaningful Limitations:** **Strictly geometric/density contrast** — cannot read paper text, computer code, chemical identities, or human intent. Dense lead/high-density alloy blocks signal; complex fast-moving crowds/machines cause rendering lag and **"chalk blindness"** (temporary loss of color vision + nausea).
- **Training Potential:** Layer-toggling (muting electrical runs to inspect water load-lines only) and faster hand-sketching translation for teammates.
- **Tactical Implications:** Force multiplier for engineers, rescue leads, and Yuuna's *Seamline*; useless without translating geometry into plain spoken directions quickly.
- **Everyday Consequences:** Gets distracted staring at building ductwork during conversations; carries tinted lenses to rest her visual cortex between lectures.
- **Potential Misuse:** Bypassing bank/security architecture, mapping private residential safe structures.
- **Learning Curve:** Realizing complete structural knowledge cannot solve human distrust, grief, or political deadlock.

### 09. Yuume Sugimoto — *Ballast Grip* (`MAT`, `PHYS`)
- **Operational Principle:** Multiplies the **effective inertial resistance and static grip coefficient** (up to **~6x–8x**, short duration locks) of **one object she physically grips or wears** (boots, crowbar, harness cable, folding shield, door brace).
- **Practical Applications:** Pinning storm-whipped shutters, anchoring rescue lifelines without mechanical winches, deadbolting breached gates with a single steel bar, resisting crowd surge or blast wind while pulling injured citizens free.
- **Meaningful Limitations:** Releases instantly upon broken skin/conductive-glove contact. Structural integrity of the object is **not** reinforced — weak hollow piping snaps or bends under leverage. Heavy anchoring forces transfer crushing compressive strain straight down her ankles and knees, **ruining footwear and cracking tile** (constant expense!).
- **Training Potential:** Pulsing lock-and-release rhythm to move briskly while stopping heavy momentum spikes cleanly.
- **Tactical Implications:** Reliable immovable anchor for rescue extractions and chokepoints; vulnerable if attacked from outside her grip arc or pushed off footing.
- **Everyday Consequences:** Obsessed with replacing scuffed boot soles cheaply; keeps a mental ledger of cracked stair edges she accidentally owed campus maintenance for.
- **Potential Misuse:** Pinning a fleeing target's vehicle axle irresponsibly, ripping structural floor bolts from public buildings.
- **Learning Curve:** Letting teammates buy or lend reinforced gear and accepting help without treating every dollar or bruise like a personal debt.

### 10. Yuusha Takeda — *Sympathetic Chord* (`ENGY`, `MAT`)
- **Operational Principle:** Generates narrow-band **harmonic resonance pulses** by tapping, plucking, humming, or sounding calibrated steel tuning bars/strings against air, metal, water, or stone. Matching an object's natural harmonic lets her gently loosen stuck debris, trigger metallic chimes across noisy zones, settle fine suspended smoke/mist inside small ducts, or disorient close-range attackers with brief low-frequency chest thumps.
- **Practical Applications:** Signaling trapped survivors when radios drop dead, unjamming corroded hatch latches without smashing them, acoustic clearing of confined smoke corridors, crowd de-escalation pulses.
- **Meaningful Limitations:** Needs **2–4 seconds of pitch-matching**; erratic city noise ruins tuning. High amplitude risks shattering *every* glass pane sharing that pitch (including overhead skylights), rupturing eardrums without gear, or tearing her own vocal cords (laryngitis/hemorrhage).
- **Training Potential:** Switching cleanly from vocal humming to compact wrist-mounted carbon-fiber tuning strips to spare her voice.
- **Tactical Implications:** Unconventional utility and crowd/rubble specialist; catastrophic if fired recklessly near brittle glass or injured civilians.
- **Everyday Consequences:** Accidentally rattles café glasses during bass soundchecks; keeps spare guitar/bass picks and cork earplugs scattered in every jacket pocket.
- **Potential Misuse:** Shattering building facades for panic, silent sabotage of sensitive hospital instrumentation.
- **Learning Curve:** Listening to what a space needs before cutting loose with volume — maturity in timing over charisma.

### 11. Yuurei Kishimoto — *Afterimage Index* (`COG`, `SENS`)
- **Operational Principle:** Bare-finger contact with an undisturbed, non-porous surface (stone, painted steel, brass, glass, sealed paper) pulls a brief **3–6 second monochrome residual kinetic impression** left within the last **~24 hours** — posture silhouette, hand contact order, rough movement vector, weight shift.
- **Practical Applications:** Verifying who touched an unlocked control panel first, reconstructing accident sequences after collapse, tracing how a sabotage device was seated before anyone panicked.
- **Meaningful Limitations:** High-traffic zones turn imprints into unreadable static noise; bleach, rain, fire, or solvents erase traces instantly. Provides **no faces, no audio speech, no DNA, and no motive**. Deep reads cause **"echo bleed"** (phantom muscle tension, metallic taste, mild nosebleeds).
- **Training Potential:** Filtering out older baseline contact pressure to isolate only sharp force spikes from the preceding hour.
- **Tactical Implications:** Quiet forensic edge paired with municipal investigations — worthless during open chaos or active wet flooding!
- **Everyday Consequences:** Wears thin cotton/silk gloves in public transit and crowded libraries to avoid unintentional faint "echo hums."
- **Potential Misuse:** Invasive snooping into private offices or political records without warrant (creating major evidentiary-law questions!).
- **Learning Curve:** Facing situations with *zero* historical imprint to read — wet chaos, live human lies, and institutional failures without precedent.

### 12. Yuunagi Matsuda — *Canopy Pulse* (`BIO`, `ENV`)
- **Operational Principle:** Accelerates cellular division, root-binding tension, and photosynthetic exchange inside **already-living plant matter** within **~12 m** (requiring real roots/seeds, light or starch reserves, and water).
- **Practical Applications:** Thickening moss cushions beneath falling debris, weaving emergency vine-slings across eroded coastal embankments, rapid green-wall particulate filtering of mild chemical smoke in sealed spaces, binding silt runoff during storm breach.
- **Meaningful Limitations:** **Cannot conjure plants from sterile concrete.** Forced rapid growth exhausts soil nutrients and kills the plant tissue afterward (causing Yuunagi genuine distress). Urban dry/paved winter wards limit her strictly to small carried seed/moss gel canisters yielding modest biomass. Overuse induces sharp dehydration and potassium-drop dizziness.
- **Training Potential:** Lower-burn "sustained weave" techniques that stabilize erosion using less lethal nutrient draw.
- **Tactical Implications:** Exceptional environmental stabilization, containment, and rescue cushioning; nearly neutralized in fire-gutted or chemically poisoned concrete bunkers.
- **Everyday Consequences:** Tends dorm balcony herbs relentlessly; visibly tense when people crush landscaping or dump oily runoff into storm drains.
- **Potential Misuse:** Rapid root-jacking of underground municipal water pipes or concrete foundations.
- **Learning Curve:** Reconciling peaceful stewardship with decisive forceful restraint when destructive negligence leaves no gentle alternative.

---

## 4. Key Supporting Characters' Ability Summary (Non-Protagonist Cast)

| Character | Category | Ability / Status | Operational Summary & Limit |
| :--- | :--- | :--- | :--- |
| **L.A.N.G.L.E.Y. (`AC-04`)** | Synthetic AI | **No ORM / Non-Biological** | Autonomous auditing droid; multi-spectrum telemetry, legal cross-indexing, encrypted audit logs; vulnerable to water ingress, EMP surges, battery ceiling (~14 hr), and statutory court limits. |
| **Caleb Osei** | `ENGY`, `MAT` | *Arc Weld* (former rescue hero) | Short-range high-amperage capacitor pulse (fuses/severs structural steel up to ~1 m). Burns skin/nerves if ungrounded; scarred forearms. |
| **Capt. Mireya Santos** | `PHYS`, `DEF` | *Tide Wall* (Harbor Rescue pro) | Generates brief pneumatic pressure curtains in humid air (~15 m span) to shove debris/surge waves; drains lung capacity sharply. |
| **Mei-Ling Zhou ("Breakwater")** | `MAT`, `DEF` | *Sintered Bastion* (Aethelgard star) | Hardens loose stone/concrete within ~8 m temporarily into rigid shock-absorbing slabs; flashy, sponsor-friendly, leaves permanent micro-cracks requiring costly municipal repair afterward! |
| **Rui "Turnstile" Calder** | `SPAT` | *Half-Pivot* (unlicensed vigilante) | Temporarily rotates the friction axis of small hinged objects/doors/railings within ~4 m — jamming getaway routes effortlessly; short range, zero heavy strike power. |
| **Instructor Kenji Okada** | `PHYS` | *Deadweight Step* (retired rescue lead) | Micro-damps kinetic recoil through grounded joints; calm veteran mentor teaching limits, *not* flashy combos. |
| **Instructor Priya Nair** | `COG`, `SENS` | *Pulse Read* (triage & ethics lead) | Detects acute cardiovascular/RCC stress spikes in patients within ~4 m by visual/thermal pulse cues; teaches safe emergency ceilings. |
| **Eri Fujii** | `ENGY`, `PHYS` | *Flash Arc* (top-ranked classmate rival) | Crisp blinding arc-bursts & short kinetic propulsion hops; dominates flashy combat rankings, struggles with civilian-safety restraint & wet-weather grounding. |
| **Tomasz Kowal** | `BIO`, `ENV` | *Soot Lung* (radicalized worker) | Exudes dense carbonaceous particulate mist around his body (formerly helped welding/masking); chronically uninsurable due to respiratory health risks. |
| **Dev Patel** | Baseline | **Unvectored** | Classmate in *Policy, Forensics & Technical Support* track; sharp structural CAD/drone operator proving Baselines anchor field operations. |
| **Sora Watanabe** | Baseline | **Unvectored** | Councilwoman's policy aide & peaceful civic organizer; deep command of statutory law and municipal budgets. |
| **Hector Alvarez** | Baseline | **Unvectored** | Veteran South Dock municipal flood-gate engineer; knows every pipe valve and deferred repair order since PT 81. |


---

<a id="doc-05"></a>

## [DOCUMENT 05 / 09] `INSTITUTION_REGISTER.md`

**Source path:** `story-workspace/universes/all-heroes-the-first-class/INSTITUTION_REGISTER.md`

---

# ALL HEROES: THE SUPERPOWERED SOCIETY — Institution & Ecosystem Register

> [!CAUTION]
> **STRICTLY PRIVATE PRODUCTION DOCUMENTATION — NEVER PUBLISH.**
> Regulatory framework, hero academy governance, licensing tiers, corporate agencies, oversight bodies, and the decentralized criminal/ideological ecosystem for Season 1 (`all-heroes-the-first-class`).

---

## 1. Multi-Layer Governance Architecture

### 1.1 International Level
- **Global Resonance Oversight Treaty Organization (`GROTO`)**
  - **Founded:** PT 19 under the *First Accord*.
  - **Mandate:** Cross-border incident coordination, shared ORM/RCC safety research, uniform medical dampener prohibitions, transnational refugee/Vectored-asylum guidelines, and international licensing reciprocity standards.
  - **Political Limits:** No sovereign policing power inside member states; funded by unequal assessments from wealthy coastal federations; paralyzed frequently by disputes between nations favoring open scientific registries vs. those militarizing high-output Vectors. *(Appears mainly as background treaty constraints and policy debates in Season 1 — not an instant global cavalry!)*

### 1.2 National Level (Commonwealth of Aldera)
- **Federal Ability Governance & Safety Authority (`FAGSA`)**
  - **Mandate:** Issues and audits professional hero licenses, maintains the national Incident Telemetry Archive, runs emergency response mutual-aid protocols, drafts ability-use liability statutes, operates regional Disciplinary Tribunals, and certifies academies like KCA.
  - **Korshaven Regional Office:** Led by **Deputy Commissioner Harland Vance** — administratively competent, acutely sensitive to agency tax revenue, parliamentary funding optics, and public confidence metrics. Not a cartoon villain: sincerely believes sudden institutional scandals cause more public harm than managed quiet reforms.
- **National Civic Law Enforcement — Specialized Response Division (`SRD`)**
  - Police units trained to handle Vectored criminal incidents *without* relying exclusively on private hero agencies; legally empowered to arrest *both* criminals and negligent licensed heroes. Often strained by jurisdictional friction with corporate contractors.
- **Independent Oversight Desk (`IOD` — Municipal / Statutory Pilot)**
  - Small understaffed auditing body created after PT 84 liability hearings. Holds court-affirmed statutory read access to dispatch timestamps, use-of-force reports, and academy practical-exam incident logs. Houses **L.A.N.G.L.E.Y. (`AC-04`)** under her **Provisional Civic Observer Status**.

### 1.3 Municipal Level (Korshaven City)
- **Korshaven Municipal Council:** Elected council representing all six wards (including **Councilwoman Ruth Takahashi**, representing Harborhead / South Dock border interests).
- **Korshaven Emergency Management & Flood Authority (`KEMFA`):** Baseline-heavy civil engineering directorate operating **Storm Gate Four** and **Substation 9**; chronically out-lobbied for maintenance budgets by higher-visibility Midtown transit upgrades.
- **Civic General Hospital & Harbor Rehabilitation Annex:** Trauma care, RCC stabilization pharmaceuticals, sensory quiet bays, and long-term overuse-injury physical therapy.
- **Korshaven Press Corps:** Independent local journalism (notably **Tessa Byrne** at *The Harbor Ledger*), acting as an essential civic check — and occasionally an amplifier of sensationalist social-media framing.

---

## 2. Educational Level: Korshaven Civic Academy (`KCA`)

- **Type:** Prestigious public-charter **4-year collegiate specialized academy** (ages 18–22 typical; Year 1 entrants primarily 18–19). Publicly subsidized, **supplemented by corporate research grants, alumni agency pipelines, and municipal service contracts**. Not secret, not a fortress, not exclusively a combat school.
- **Total Enrollment:** **~560 students** across Years 1–4; entering Year 1 cohort: **138 students** divided across **6 homerooms (Sections 1-A through 1-F, ~23 students each)** and **3 curricular tracks**:
  1. **Field Response Track** *(Sections 1-A, 1-B)* — stabilization, tactical movement, hazard entry, licensed-use boundaries, non-lethal restraint.
  2. **Rescue & Civil Operations Track** *(Sections 1-C, 1-D)* — structural triage, flood/collapse engineering, emergency medicine, acoustic/sensory search, public infrastructure coordination.
  3. **Policy, Forensics & Technical Support Track** *(Sections 1-E, 1-F)* — open to **both Vectored and Baseline students**! Covers regulatory law, dispatch logistics, forensic reconstruction, equipment diagnostics, and agency auditing.
- **Faculty & Leadership:**
  - **Principal Renata Solis** — reform-minded former municipal emergency director trying to preserve KCA's civic-first mission while corporate sponsors threaten grant withdrawals.
  - **Instructor Kenji Okada** — Field Response fundamentals & safe physical restraint.
  - **Instructor Priya Nair** — Rescue triage, physiology, ethics, and medical ceilings.
  - **Coach Mateo Delgado** — Mobility, conditioning, and coordinated field exercises.
  - **Prof. Nadia Al-Mansoor** *(minor recurring)* — Constitutional Ability Law & Liability.
- **Institutional Tension:** Publicly proclaims *"Service Before Spectacle,"* yet **published ranking metrics** (speed, output score, televised mock-drill rating) heavily dictate scholarship renewals, agency summer fellowships, and board fundraising — creating friction inside KCA between educators and sponsors.
- **Protagonist Distribution Across Tracks (Zero "Chosen Squad of 12"!):**
  - *1-A (Field Response):* **Yuume Sugimoto**, **Yuumi Sakurai** *(plus rival **Eri Fujii**)*
  - *1-B (Field Response):* **Yuuna Arakawa**, **Yuura Oshiro**
  - *1-C (Rescue & Civil Ops):* **Yuuka Nishimura**, **Yuuri Kitamura**
  - *1-D (Rescue & Civil Ops):* **Yuunagi Matsuda**, **Yuusha Takeda**
  - *1-E (Policy, Forensics & Tech):* **Yuusei Morimoto**, **Yuuko Hasegawa** *(plus Baseline peer **Dev Patel**)*
  - *1-F (Policy, Forensics & Tech):* **Yuuki Hoshino**, **Yuurei Kishimoto**
  *(Cross-track shared core labs, ethics seminars, and practical assessments naturally pull overlapping pairs together without artificially forcing all twelve into one homeroom!)*

---

## 3. Professional Hero Agencies & Private Sector

| Organization | Profile | Role in Season 1 |
| :--- | :--- | :--- |
| **Aethelgard Security & Heroics** | Large publicly traded multi-city hero agency & municipal security contractor; flashy Midtown tower, strict sponsorship contracts, top-tier PR team (**Jonas Lind**), marquee hero **Mei-Ling Zhou ("Breakwater")**. | Primary institutional friction partner: legally cut South Dock auxiliary response guarantees to protect Q2 risk margins; delays dispatch during **Ch. 21** awaiting municipal liability indemnification; *not* a secret evil cabal. |
| **Portline Civic Cooperative** | Mid-sized worker-owned rescue agency serving Harborhead and industrial piers; lower pay, zero flashy merchandise, high community trust (**Capt. Mireya Santos**). | Counter-model showing ethical licensed professionalism exists inside imperfect markets; mentors Rescue-track interns. |
| **Meridian Actuarial Group** | Major insurer pricing `AVB-1..5` Vector health, property, and municipal catastrophe policies. | Economic lever behind medical debt, **Mina Cho**'s coercion, and South Dock infrastructure neglect. |
| **Aldera Civic Robotics Consortium** | Public-private research body that funded `AC-04` (`L.A.N.G.L.E.Y.`) under Dr. Maren Halvorsen's arbitration grant (`PT 88–92`). | Dormant background creator; still litigates intellectual-property questions around autonomous observer models. |

---

## 4. Seven-Tier Hero Licensing Framework

| Tier | Title | Lawful Ability Scope | Accountability & Oversight |
| :---: | :--- | :--- | :--- |
| **1** | **Academy Student** | Supervised campus facilities & sanctioned drills only. Off-campus emergency use restricted to **Good Samaritan imminent-life-threat** clause with mandatory 24-hour filing. | KCA Dean of Conduct + FAGSA Student Registry. |
| **2** | **Provisional Trainee** | Externships / shadow patrols directly under a licensed mentor; zero independent arrest or heavy-force authority. | Sponsoring mentor + FAGSA Regional Desk. |
| **3** | **Licensed Professional Hero** | Authorized public-safety deployment within contract & output class; arrest-assist under SRD coordination. **Never holds unlimited authority.** | Continuous telemetry logging + IOD audit + FAGSA Tribunal suspension/revocation. |
| **4** | **Specialized Response Personnel** | Municipal/agency narrow-scope certs (flood salvage, hazmat neutralization, ER acoustic support, transit rescue) — often non-combat! | KEMFA / Hospital / SRD joint oversight. |
| **5** | **Independent Contractor** | Solo licensed specialists hired per incident or inspection cycle; carry steep personal liability insurance. | Mandatory FAGSA bond + quarterly audit. |
| **6** | **Government-Affiliated Operator** | Direct national/SRD-employed Vectored officers with sworn police warrant authority and strict judicial review. | Civil Service + Internal Affairs + Courts. |
| **7** | **Unlicensed Vigilante** | **Illegal under Aldera Civic Statute §41.** Cannot claim sovereign indemnity, carry RCC dampeners, or detain citizens lawfully. Prosecuted proportionally to harm caused. | SRD enforcement; public opinion deeply polarized (**Rui "Turnstile" Calder**). |

**Accountability Mechanism:** Every licensed deployment generates an **Incident Output Packet** (timestamp, dispatch delay, estimated collateral class, force-use justification). Suppression or redaction of packets is a felony under the **Civic Parity & Open Dispatch Act (PT 71/84)** — the exact statutory hook that drives Season 1's climax!

---

## 5. Diverse Criminal, Vigilante & Ideological Ecosystem

*(No single mega-organization explains every crime in Korshaven!)*

| Group / Actor | Type | Motivation | Relationship to Season 1 |
| :--- | :--- | :--- | :--- |
| **Vanguard of Threshold** *(wider movement)* | Extremist ideological network | **Evolutionary Parity doctrine:** claims Baseline politics stifles Vectored evolution and uses licensing as a leash. Deeply fragmented between peaceful theorists and militant cells. | Background franchise threat; regional figurehead **Nadia Kestrel** monitors Korshaven quietly late in S1. **Does not collapse into cartoon world conquest.** |
| **The Ledger Breaker Circle** *(Caleb Osei's cell)* | Radicalized Threshold splinter | Bitter anti-institutional revenge + public humiliation of corporate/FAGSA oversight. Believes staging visible agency failure forces citizens to abandon Baseline-run licensing. | **Primary Season 1 operational antagonist.** Small, agile, under-resourced (~8–11 core operatives + sympathizers), using leaked maintenance plans & smuggled hardware. |
| **Brassline Syndicate** | Organized crime / smuggling ring | Pure **financial gain** — steals/resells stripped industrial dampeners, expired stabilizers, and fake AVB paperwork across Foundry Flats. | **Independent third party!** Unknowingly sells defective **thermal-bypass dampeners** to Osei's cell — causing the accidental escalation in **Ch. 21**. |
| **Mina Cho** *(coerced insider)* | Vulnerable manipulator-victim | Family medical survival — expelled KCA transfer paying uninsurable stabilization debt for her younger brother. | Leaked partial campus/drainage routing data under extortion; faces real moral reckoning, not instant forgiveness. |
| **Rui "Turnstile" Calder** | Unlicensed vigilante | Neighborhood distrust & practical protection — protects South Dock residents ignored by Aethelgard patrols, hates Threshold just as fiercely as Vance's office. | Gray-area ally/foil in **Ch. 17 & 21**; faces lawful detention/hearing in **Ch. 23** rather than blanket exoneration. |
| **Street Opportunists / Small Operators** | Low-level crime | Desperation, insurance fraud, grudge vandalism (shown in **Ch. 12**). | Demonstrates everyday policing reality independent of Threshold or Brassline. |

---

## 6. Research & Rehabilitation Facilities
- **Korshaven Institute for Resonance Biophysics (`KIRB`):** Affiliated with Northgate University; researches RCC metabolic ceilings and late manifestation triggers (strictly grounded science).
- **Harbor Rehabilitation Annex:** Civic facility treating hero overuse injuries, sensory trauma, and civilian collateral recovery — grounding the real human cost of "licensed heroism."


---

<a id="doc-06"></a>

## [DOCUMENT 06 / 09] `CHARACTER_CONTINUITY.md`

**Source path:** `story-workspace/universes/all-heroes-the-first-class/CHARACTER_CONTINUITY.md`

---

# ALL HEROES: THE SUPERPOWERED SOCIETY — Character Continuity Register

> [!CAUTION]
> **STRICTLY PRIVATE PRODUCTION DOCUMENTATION — NEVER PUBLISH.**
> Complete AU-independent cast profiles, Retained/Modified/Discarded audit, pre-admission & evolving relationships, supporting cast roster, and physical/psychological continuity tracker for Season 1 (`all-heroes-the-first-class`).

---

## 1. Strict Continuity & Identity Rules

- **Zero Sacred Timeline Kinship:** The twelve women are **completely unrelated individuals** with zero biological, adoptive, cousin, or step-sibling ties. They have zero Mizuno ancestry, zero Fukuoka childhood history, zero shared mansion, and **zero Sacred Timeline surnames** (`Kanzaki`, `Fujimoto`, `Minase`, `Tachibana`, `Kurose`, `Shiraishi`, `Mizuno`, `Verica` are **all discarded/excluded**).
- **Mandatory Pronouns:** All twelve protagonists AND **L.A.N.G.L.E.Y.** (strictly including **Yuusei Morimoto** and **L.A.N.G.L.E.Y.**) use **`she/her`** pronouns.
- **No Self-Insert:** Edgi Axel, Axel Zeed, older-brother figures, creator stand-ins, and disguised user avatars are **permanently excluded**.
- **Parser Speaker-Label Rule:** In Pass 2 manuscript prose, **never** place periods inside bold speaker labels (`**LANGLEY:**` or `**Langley:**`, never `**L.A.N.G.L.E.Y.:**`).

---

## 2. Retained / Modified / Discarded Matrix (vs. Read-Only `yuu-household` Pack)

| Element | Status | Season 1 AU Implementation |
| :--- | :--- | :--- |
| **Given Names (12 women)** | **Retained** | Yuuna, Yuuri, Yuuka, Yuuki, Yuura, Yuumi, Yuusei, Yuuko, Yuume, Yuusha, Yuurei, Yuunagi. |
| **Core Personalities & Temperaments** | **Retained** | Recognizable behavioral foundations (blunt mechanic, shy observer, calm caretaker, lazy genius, energetic spark, poised perfectionist, frantic workaholic, analytical talker, defensive budget-hawk, carefree musician, polite strategist, warm peacekeeper, cynical droid). |
| **Pronouns (`she/her` for all 13)** | **Retained** | Strictly preserved for all 12 women and L.A.N.G.L.E.Y. |
| **Day/Month Birthdays (12 women)** | **Modified** | Preserved day/month (incl. Yuume's Feb 29 leap day!), shifted to **PT 75–PT 76** (`2095–2096` Gregorian parity) so entrants are **18–19** collegiate first-years (Yuuna & Yuusei took 1-year work gaps -> enter 19, turn 20). Flagged **R-03** for CD confirmation. |
| **Surnames (12 women)** | **Discarded & Replaced** | All Sacred Timeline surnames discarded. Replaced with 12 unrelated AU surnames verified zero-collision against the canon pack. |
| **Family Trees / Parents / Household / Fukuoka** | **Discarded** | Twelve completely distinct families, socioeconomic tiers, and Korshaven wards. |
| **L.A.N.G.L.E.Y. Designation & Form** | **Modified** | `langley_form: "droid"` retained (floating cat-droid aesthetic cues updated for civic-audit era); acronym `L.A.N.G.L.E.Y.` retained (*Logic Analysis & Neural Guidance Link for Experimental Yields*); **`Verica` surname discarded** (registry **`AC-04`**, flagged **R-02** for CD confirmation). Independent Municipal Auditor Fellowship — *not* a school assistant or household pet. |
| **Visual Hair/Eye Details** | **New AU Baseline** | Cleanly defined locally inside this AU (distinct silhouettes for easy scene tracking) without overwriting Sacred Timeline `UNRESOLVED` fields. |
| **Original Supporting Cast** | **Added** | **23 original characters** (faculty, classmates, Baseline peers, pro heroes, officials, journalists, family, vigilante, antagonists) so the world does not revolve around 12–13 people. |

---

## 3. Main Ensemble Profiles (12 Unrelated Women + L.A.N.G.L.E.Y.)

*Ages verified at **PT 94-09-02** (Start) -> **PT 95-06-17** (End) against `2114–2115` Gregorian parity.*

### 01. Yuuna Arakawa (`she/her`)
- **Age / DOB:** 19 -> 20 (`PT 75-03-12`) | **Height:** 175 cm | **Track / Section:** Field Response, **1-B**
- **Ward & Background:** **Foundry Flats.** Raised by single father **Daichi Arakawa** (retired Baseline shipyard welder) and worked a **1-year gap** repairing marine motors under mentor **Kaito Nakahara**. Partial financial-aid grant; hates owing tuition favors.
- **Appearance:** Tall, grease-smudged knuckles, short-tied dark hair, steel-toed work boots, rolled sleeves.
- **Ability:** *Seamline* (`MAT`, `PHYS`). *(See `ABILITY_REGISTER.md`.)*
- **Personality & Voice:** Loud, blunt, aggressive when frustrated, mechanically sharp, deeply loyal, zero tolerance for bureaucratic bluffing or incompetence. Speaks in clipped, practical bursts; cuts through flowery talk fast.
- **Motivation / Core Tension:** Wants a licensed industrial-response ticket to keep Foundry Flats workers from getting crushed by deferred maintenance. Struggles to respect authority that values PR over boots-on-ground safety.
- **Season 1 Arc:** Shifts from swinging hard at every institutional obstacle alone to reading structural consequences *and* trusting teammates like Yuuko and Yuuka before acting.
- **Physical/Psych Continuity:** Wrist micro-bruising from **Ch. 6** onward; carries compression wraps in **Ch. 21–22**.

### 02. Yuuri Kitamura (`she/her`)
- **Age / DOB:** 18 -> 19 (`PT 76-05-08`) | **Height:** 162 cm | **Track / Section:** Rescue & Civil Ops, **1-C**
- **Ward & Background:** **Cedar Terrace.** Raised by her Baseline maternal aunt **Fumiko Kitamura** (quiet elementary-school librarian) after parents relocated inland for maritime medicine work; modest middle-class stability.
- **Appearance:** Soft-spoken posture, oversized knit cuffs, custom molded charcoal acoustic earplugs worn around her neck.
- **Ability:** *Whisperglass* (`SENS`).
- **Personality & Voice:** Quiet, shy, sensitive, empathetic, overthinks mistakes, avoids confrontation — *yet fiercely observant and stubborn when someone else is hurt*. Soft sentences that trail slightly when nervous, turning remarkably clear when stating a physical observation.
- **Motivation / Core Tension:** Entered KCA after a small building-collapse drill in high school proved her hearing saved a cat and alerted neighbors first; fears freezing up in a loud real crisis.
- **Season 1 Arc:** Moves from hiding observations to avoid causing friction -> **Ch. 15 & 21**, learns that staying silent to keep the peace can get people killed, and steps into calm vocal leadership inside a flooded stair core.
- **Physical/Psych Continuity:** Severe auditory migraine in **Ch. 6 / Ch. 14**; upgrades to dual-stage notch filters in **Ch. 10**.

### 03. Yuuka Nishimura (`she/her`)
- **Age / DOB:** 18 -> 19 (`PT 75-10-24`) | **Height:** 168 cm | **Track / Section:** Rescue & Civil Ops, **1-C**
- **Ward & Background:** **Harborhead.** Eldest of three children; father is a municipal records clerk (Baseline), mother manages clinic billing (minor low-grade Vector). Grew up balancing younger siblings' schedules and household budgets.
- **Appearance:** Neat mid-length hair, practical belted satchel with spare bandages and transit cards, composed posture.
- **Ability:** *Equilibrium Ledger* (`DEF`, `SPAT`).
- **Personality & Voice:** Calm, mature, diplomatic, financially and administratively organized, protective almost to a fault. Warm, measured phrasing; automatically mediates arguments before they boil over.
- **Motivation / Core Tension:** Believes dependable institutions prevent chaos — shaken when institutional inertia hurts real neighborhoods. Secretly terrified of dropping a ball and letting someone suffer for her miscalculation.
- **Season 1 Arc:** Learns the difference between **responsible leadership** and **absorbing every burden silently into herself**, and learns when diplomatic patience must give way to firm public challenge.
- **Physical/Psych Continuity:** Shoulder strain/nosebleed ceiling warning in **Ch. 15**; braced left forearm after **Ch. 22**.

### 04. Yuuki Hoshino (`she/her`)
- **Age / DOB:** 18 -> 19 (`PT 75-11-30`) | **Height:** 158 cm | **Track / Section:** Policy, Forensics & Tech, **1-F**
- **Ward & Background:** **Midtown (inner edge).** Two tired night-shift systems-engineer parents (one Baseline, one mild static-sense Vector). Grew up teaching herself diagnostic scripting and sleeping on odd schedules; enrolled at KCA mainly because the tuition stipend for Tech Support beats commercial college debt.
- **Appearance:** Slouching hoodie over uniform shirt, tired sharp eyes, wool fingerless gloves (because *Thermal Drift* leaves her hands chilly), thermos always at hand.
- **Ability:** *Thermal Drift* (`ENGY`).
- **Personality & Voice:** Lazy, deadpan, dry dark humor, ruthlessly efficiency-oriented, intensely observant. Minimal wasted words; drops devastatingly accurate one-liners mid-panic.
- **Motivation / Core Tension:** Avoids drama and hero worship, yet quietly despises rigged systems that force extra work on ordinary crews.
- **Season 1 Arc:** Shifts from viewing the South Dock audit as "not my problem" to actively stepping onto the line with **L.A.N.G.L.E.Y.** and **Yuuna** when systemic negligence hits people she actually respects.
- **Physical/Psych Continuity:** Mild hypothermic shakes after over-venting in **Ch. 13**; thermal jacket upgrade from Yuume's budget-sourcing tip.

### 05. Yuura Oshiro (`she/her`)
- **Age / DOB:** 18 -> 19 (`PT 76-06-01`) | **Height:** 155 cm | **Track / Section:** Field Response, **1-B**
- **Ward & Background:** **South Dock Reclaim.** Grew up in a tight-knit, loud courier/delivery household; mother (Baseline) runs corner parcels, brother works ferry docks. **Has personal, lived emotional stakes in South Dock's flood walls and neglected clinics!**
- **Appearance:** Compact athletic frame, bright trainers marked with elastic scuff-tape, windswept hair, grin that arrives half a second before trouble.
- **Ability:** *Ricochet Step* (`PHYS`, `SPAT`).
- **Personality & Voice:** Hyperactive, curious, social, playful, impulsive, surprisingly perceptive about street geography and neighbor morale. Fast bouncy cadence — turns dead quiet when her home ward is actually threatened.
- **Motivation / Core Tension:** Wants South Dock kids to see a licensed hero who actually knows their stairwell names rather than corporate posters on Midtown towers.
- **Season 1 Arc:** Moves from treating hero school like an obstacle course game to owning real fear and exit discipline during **Ch. 15 & Ch. 21–22**, turning boundless energy into life-saving coordination for her neighbors.
- **Physical/Psych Continuity:** Sprained ankle in **Ch. 6** (missed 3 days field lab); bruised ribs in **Ch. 22**.

### 06. Yuumi Sakurai (`she/her`)
- **Age / DOB:** 18 -> 19 (`PT 75-09-23`) | **Height:** 170 cm | **Track / Section:** Field Response, **1-A**
- **Ward & Background:** **Northgate Heights.** Affluent media-PR & broadcast family; parents treat her admission as a brand milestone and already discuss agency sponsorship packages before Year 1 finals.
- **Appearance:** Impeccably pressed blazer, poised posture, crisp geometric pins, tinted blue-light frames off-duty.
- **Ability:** *Refractive Plane* (`ENGY`, `DEF`).
- **Personality & Voice:** Elegant, perfectionist, articulate, sharply observant, unsparingly critical (especially of herself). Measured, exact diction; masks deep insecurity about being valued only for "camera-ready aesthetics" with cool poise.
- **Motivation / Core Tension:** Wants to prove she deserves her seat through genuine merit, not family PR contacts — yet initially fears ugly, muddy rescue work will ruin her standing.
- **Season 1 Arc:** Stops equating flawless presentation with competence; in **Ch. 21–22**, knowingly throws rain-scarred, ugly refractive panes straight into storm spray to guide rescue ferries — shedding her obsession with agency image.
- **Physical/Psych Continuity:** Optic scotoma flash injury in **Ch. 8** ranking trial; accepts imperfect emergency glare glasses in **Ch. 22**.

### 07. Yuusei Morimoto (`she/her`)
- **Age / DOB:** 19 -> 20 (`PT 75-03-21`) | **Height:** 160 cm | **Track / Section:** Policy, Forensics & Tech, **1-E**
- **Ward & Background:** **Midtown-East.** Worked a **1-year gap** as junior municipal EMS dispatch assistant alongside her Baseline paramedic father; entered KCA on a competitive civic-service scholarship that hinges on maintaining top-decile grades.
- **Appearance:** Hair pinned back hastily, ink smudges on left cuff, twin battered insulated coffee mugs, dark circles worn like badges.
- **Ability:** *Tempo Splice* (`COG`, `PHYS`).
- **Personality & Voice:** Workaholic, coffee-dependent, frantic when timelines slip, hyper-reliable, logistically brilliant. Rapid-fire structured sentences when stressed; fiercely proud of never dropping a task.
- **Motivation / Core Tension:** Believes outworking every limit buys safety and keeps her scholarship intact — risking burnout and losing sight of teammates' human pacing.
- **Season 1 Arc:** Hits a real physical collapse warning in **Ch. 15** after stacking too many bursts, forcing her to confront her scholarship anxiety and delegate dispatch routing cleanly in **Ch. 21–22**.
- **Physical/Psych Continuity:** Acute tachycardia/tremor episode in **Ch. 15**; medical restriction to max 2 consecutive bursts per hour in **Ch. 16–24**!

### 08. Yuuko Hasegawa (`she/her`)
- **Age / DOB:** 18 -> 19 (`PT 76-01-20`) | **Height:** 165 cm | **Track / Section:** Policy, Forensics & Tech, **1-E**
- **Ward & Background:** **Northgate University enclave.** Parents are biophysics researchers at `KIRB` (both Vectored academic minds); grew up around lab whiteboards, data journals, and peer-review debates.
- **Appearance:** Neat collar, folded architectural notebook stuffed with wireframe sketches, resting tinted lenses on her brow.
- **Ability:** *Cross-Section* (`COG`, `SPAT`).
- **Personality & Voice:** Brilliant, analytical, talkative, data-driven, prone to over-explaining mechanisms when nervous or excited, blunt without intending cruelty. Fast layered explanations full of precise geometric comparisons.
- **Motivation / Core Tension:** Believes any crisis yields to complete data — blind initially to why people make "irrational" choices driven by pride, fear, debt, or distrust of statistics.
- **Season 1 Arc:** Learns through **Ch. 9 (Unpowered)** and **Ch. 19 (What We Believe)** that knowing *where every pipe sits* doesn't explain why South Dock doesn't trust the city — shifting from lecturing teammates to listening and sketching simple actionable cues.
- **Physical/Psych Continuity:** "Chalk blindness" color-gray episode in **Ch. 13** field assessment; paces scan intervals afterward.

### 09. Yuume Sugimoto (`she/her`)
- **Age / DOB:** 18 -> 19 (`PT 76-02-29`, leap-year birth! Celebrates Feb 28 / Mar 1 in PT 95) | **Height:** 160 cm | **Track / Section:** Field Response, **1-A**
- **Ward & Background:** **Foundry Flats border.** Parents run **Sugimoto Hardware**, a cramped corner shop hit hard by rising `AVB` insurance premiums and big-box agency supply contracts. Counts every transit credit and boot-sole millimeter.
- **Appearance:** Practical secondhand reinforced boots, scuffed canvas jacket, sharp defensive chin tilt, small receipt notebook tucked inside her pocket.
- **Ability:** *Ballast Grip* (`MAT`, `PHYS`).
- **Personality & Voice:** Tsundere, tough exterior, defensive when offered charity or praise, fiercely competitive, razor-practical about money. Snappish retorts masking quiet generosity (e.g., repairing someone's gear anonymously).
- **Motivation / Core Tension:** Needs paid agency placement quickly to keep her parents' shop afloat — making KCA's ranking pressure painfully real for her, not abstract vanity.
- **Season 1 Arc:** Learns accepting team backing and letting go of hyper-defensive pride doesn't make her weak — and turns down a slick exploitative Aethelgard junior-merch offer in **Ch. 24** in favor of honest Portline cooperative mentorship.
- **Physical/Psych Continuity:** Repeated boot-sole blowouts (running detail across Ch. 6/8/13); knee strain brace in **Ch. 22–23**.

### 10. Yuusha Takeda (`she/her`)
- **Age / DOB:** 18 -> 18 (`PT 76-07-23`; turns 19 one month after Season 1 closes) | **Height:** 174 cm | **Track / Section:** Rescue & Civil Ops, **1-D**
- **Ward & Background:** **Harborhead.** Parents manage *Saltline Room*, a modest waterfront live-music hall frequented by ferry crews and off-duty responders. Grew up hauling amps, playing bass guitar, and reading messy Friday-night crowds.
- **Appearance:** Loose layered jacket, frayed bass-strap bag alongside academy pack, cork earplugs tucked everywhere, relaxed slouch and warm wide grin.
- **Ability:** *Sympathetic Chord* (`ENGY`, `MAT`).
- **Personality & Voice:** Carefree, musical, messy, sociable, adventurous, unexpectedly insightful when everyone else gets tunnel vision. Easy melodic slang, zero stiffness — *(strictly NOT depicted as constantly intoxicated; sharp sober instincts!)*.
- **Motivation / Core Tension:** Initially applied to KCA half on a dare / half because her parents wanted a stable civic credential beside music; surprises herself by loving rescue comms and crowd safety.
- **Season 1 Arc:** Shifts from treating rules as stuffy tempo killers to mastering disciplined silence, wrist tuning strips, and timing — saving trapped workers in **Ch. 22** via harmonic smoke clearing without shattering overhead skylights.
- **Physical/Psych Continuity:** Mild hoarseness/vocal strain in **Ch. 10**; switches to wrist tuning strips in **Ch. 12+**.

### 11. Yuurei Kishimoto (`she/her`)
- **Age / DOB:** 18 -> 19 (`PT 75-09-09`) | **Height:** 167 cm | **Track / Section:** Policy, Forensics & Tech, **1-F**
- **Ward & Background:** **Old Midtown Quarter.** Distinguished civic-law & archive family (retired municipal judge grandmother, estate attorney father). Grew up surrounded by precedent books, careful dinner diplomacy, and unspoken expectations.
- **Appearance:** Impeccable vintage-inspired charcoal coat, thin white cotton gloves in public transit, unhurried gaze, pocket ledger (*not* a magical prophecy book — disciplined notes on public records & dates!).
- **Ability:** *Afterimage Index* (`COG`, `SENS`).
- **Personality & Voice:** Refined, polite, strategic, subtly manipulative when nudging outcomes, obsessed with long-term institutional consequences and public memory. Smooth courteous sentences with surgical historical precision.
- **Motivation / Core Tension:** Entered Policy/Forensics aiming for future FAGSA oversight reform rather than street heroics; fascinated by who writes the official version of an incident.
- **Season 1 Arc:** Runs into a crisis where *no* neat historical pattern or clean fingertip imprint exists (**Ch. 21** wet flooded chaos) — forcing her to trust imperfect human allies and take an open, unhedged public stance in **Ch. 23**.
- **Physical/Psych Continuity:** Mild "echo bleed" nosebleed in **Ch. 18** reading tampered substation locks.

### 12. Yuunagi Matsuda (`she/her`)
- **Age / DOB:** 18 -> 19 (`PT 76-04-22`) | **Height:** 164 cm | **Track / Section:** Rescue & Civil Ops, **1-D**
- **Ward & Background:** **Cedar Terrace (watershed edge).** Parents are a Baseline municipal park ranger and a coastal wetlands botanist. Grew up restoring storm-eroded dunes and distrusting careless industrial expansion.
- **Appearance:** Warm easy smile, braided strap holding compact moss/seed canisters, dirt faintly under fingernails despite spotless tunic.
- **Ability:** *Canopy Pulse* (`BIO`, `ENV`).
- **Personality & Voice:** Calm, warm, nature-loving, patient, grounded, deeply hospitable — with a terrifyingly flat, dead-quiet **"no further"** register when reckless bullies or negligence endanger defenseless life.
- **Motivation / Core Tension:** Wants emergency engineering and urban planning to coexist with coastal ecology instead of fighting it with concrete and runoff; deeply bothered that forcing plants to surge kills them afterward.
- **Season 1 Arc:** Discovers peaceful stewardship requires fierce boundaries — stops **Eri Fujii**'s reckless mock-drill shortcut cold in **Ch. 8** with quiet steel, and accepts spending her prized living reserve canisters to arrest mud-slide collapse inside South Dock in **Ch. 22**.
- **Physical/Psych Continuity:** Potassium-drop dizziness in **Ch. 13 & Ch. 22**; emotionally grieves depleted wetland patch in **Ch. 23**.

### 13. L.A.N.G.L.E.Y. (`she/her`) — Registry `AC-04`
- **AU Designation:** *Logic Analysis & Neural Guidance Link for Experimental Yields* (no surname in Pass 1; flagged **R-02**). **Speaker Label:** `**LANGLEY:**` (period-free!).
- **Activation / Apparent Age:** Activated **PT 88** (6 years active prior to PT 94; sharp veteran civic observer temperament).
- **Physical Form (`langley_form: "droid"`):** Compact articulated **floating cat-droid** (~38 cm hull height), matte graphite/titanium triangular chassis, dual directional optical/RF ear-sensors, expressive monochrome-teal OLED eye matrix (no mouth), retractable armored data-umbilical tail, quiet ducted-ion hover array. Recharges on a dock inside the **Independent Oversight Desk** transit annex (~14 hr battery).
- **Origin & Legal Status:** Built by **Dr. Maren Halvorsen** (`Aldera Civic Robotics Consortium`) to test neutral non-human arbitration of hero use-of-force telemetry. After funding backlash in PT 92, court ruling *Re: Unit AC-04 (PT 93)* granted **Provisional Civic Observer Status** — neither property of KCA nor a human citizen. Cannot vote, carry force modules, or enter private homes without warrant; legally allowed to inspect municipal dispatch packets and campus safety audits.
- **Personality & Voice:** Cynical, brutally analytical, sarcastic, thin-skinned about her hardware (hates being called a "appliance," "drone," or "smart speaker"), allergic to melodrama — *yet quietly, stubbornly invested in honest civic justice and the handful of humans who treat her like a person*. Clipped metrics-flavored sarcasm punctuated by OLED eye-rolls.
- **Role in Season 1:** **Independent observer, NOT a school assistant.** First appears observing **Ch. 3** admission metrics, clashes with **Yuuki** and **Yuurei** over telemetry integrity, forms a prickly maintenance/audit truce with **Yuuna**, and becomes the pivotal legal witness whose encrypted unredacted telemetry dump prevents **Vance** and **Aethelgard** from rewriting **Ch. 21–22**!

---

## 4. Original Supporting Cast (23 Characters)

| # | Name | Pronouns | Status / Ability | Affiliation & Role | First Appr. |
| :---: | :--- | :---: | :--- | :--- | :---: |
| 1 | **Principal Renata Solis** | `she/her` | Baseline | Reform-minded KCA Principal balancing mission vs. corporate grants. | Ch. 1 / 3 |
| 2 | **Instructor Kenji Okada** | `male (he/him)` | Vectored (*Deadweight Step*) | Field Response veteran mentor; teaches restraint and physical ceilings. | Ch. 3 |
| 3 | **Instructor Priya Nair** | `she/her` | Vectored (*Pulse Read*) | Rescue/triage & ethics lead; enforces medical shutdowns. | Ch. 5 |
| 4 | **Coach Mateo Delgado** | `he/him` | Baseline | Conditioning & field exercise coordinator; practical skeptic of showboating. | Ch. 4 |
| 5 | **Prof. Nadia Al-Mansoor** | `she/her` | Baseline | Constitutional Ability Law & Liability lecturer. | Ch. 5 |
| 6 | **Dev Patel** | `he/him` | Baseline | Section 1-E classmate; brilliant CAD/drone operator proving Baselines matter. | Ch. 3 |
| 7 | **Eri Fujii** | `she/her` | Vectored (*Flash Arc*) | Section 1-A top-ranked rival; talented, sponsor-courted, dangerously competitive. | Ch. 3 |
| 8 | **Mina Cho** | `she/her` | Vectored (minor pressure-sense) | Expelled KCA transfer coerced by brother's uninsurable medical debt into leaking routing files. | Ch. 9 / 12 |
| 9 | **Deputy Commissioner Harland Vance** | `he/him` | Baseline | FAGSA Korshaven Regional Director; status-protective institutionalist who suppresses audits. | Ch. 5 / 11 |
| 10 | **Councilwoman Ruth Takahashi** | `she/her` | Baseline | Elected municipal rep for Harborhead / South Dock border; presses for flood funding. | Ch. 9 |
| 11 | **Sora Watanabe** | `she/her` | Baseline | Takahashi's policy aide & peaceful Baseline-rights organizer; skeptical of Threshold *and* Aethelgard. | Ch. 9 |
| 12 | **Tessa Byrne** | `she/her` | Baseline | Investigative reporter, *The Harbor Ledger*; sharp, impatient, fair-minded. | Ch. 11 / 14 |
| 13 | **Capt. Mireya Santos** | `she/her` | Vectored (*Tide Wall*) | Portline Civic Cooperative leader; grounded ethical licensed pro hero. | Ch. 11 |
| 14 | **Mei-Ling Zhou ("Breakwater")** | `she/her` | Vectored (*Sintered Bastion*) | Aethelgard marquee celebrity hero; torn between corporate optics and genuine conscience (breaks late in S1!). | Ch. 1 / 11 |
| 15 | **Jonas Lind** | `he/him` | Baseline | Aethelgard VP of Media & Risk Containment; cool contract lawyer, zero cape, huge leverage. | Ch. 11 |
| 16 | **Officer Danika Novak** | `she/her` | Vectored (minor glare-damp) | SRD detective investigating smuggled Brassline dampeners & Osei's cell. | Ch. 12 |
| 17 | **Hector Alvarez** | `he/him` | Baseline | Veteran KEMFA flood-gate engineer at Storm Gate Four; keeps deferred repair logs since PT 81. | Ch. 12 / 15 |
| 18 | **Dr. Maren Halvorsen** | `she/her` | Baseline | Roboticist who built `AC-04` (`L.A.N.G.L.E.Y.`); appears in Ch. 16 oversight testimony. | Ch. 16 |
| 19 | **Dr. Samuel Okafor** | `he/him` | Baseline | Harbor Rehabilitation Annex physician; voices overuse/disability costs of licensed culture. | Ch. 12 / 15 |
| 20 | **Rui "Turnstile" Calder** | `he/him` | Vectored (*Half-Pivot*) | Unlicensed South Dock vigilante; sharp cynical foil, protects neighbors, opposes Threshold. | Ch. 17 |
| 21 | **Caleb Osei** | `he/him` | Vectored (*Arc Weld*) | **Primary S1 antagonist.** Disgraced former rescue hero leading *Ledger Breaker Circle*; bitter, articulate, accountable. | Ch. 15 / 18 |
| 22 | **Tomasz Kowal** | `he/him` | Vectored (*Soot Lung*) | Radicalized dockworker with hazardous uninsurable ability; torn between anger and hurting neighbors. | Ch. 18 |
| 23 | **Nadia Kestrel** | `she/her` | `UNRESOLVED` in S1 | Remote *Threshold* ideological recruiter/strategist; brief ominous presence in Ch. 18 / Ch. 23 epilogue trace only. | Ch. 18 |

*(Minor family touchstones appearing briefly: **Daichi Arakawa**, **Kaito Nakahara** [garage mentor], **Fumiko Kitamura**, **Mrs. Oshiro** [South Dock parcel shop], **Mr. & Mrs. Sugimoto** [hardware shop], **Takeda parents** at *Saltline Room*.)*

---

## 5. Relationship Configuration (Pre-Admission -> Season 1 Trajectory)

**Pre-Admission Connections (Deliberately Sparse — NOT a Pre-Formed Friend Group!):**
- **Yuuna <-> Yuura:** Loose neighborhood familiarity (Foundry Flats / South Dock commuter line; Yuuna patched Yuura's bike/courier scooter once, found her loud).
- **Yuumi <-> Yuurei:** Brief polite social acquaintance through affluent Northgate / Midtown gala circuits; respectful, guarded, zero real closeness.
- **Yuuki <-> Yuusei:** Zero prior friendship — heard of each other only through municipal tech/EMS circles via Yuusei's dispatch shifts.
- **All other pairs:** **Complete strangers** meeting at Admissions (`Ch. 3`) or shared labs (`Ch. 4–10`).

**Key Evolving Season 1 Dynamics (Organic, With Real Friction):**
- **Yuuna <-> Yuuko:** Mechanical instinct vs. data perfectionism — clash sharply in **Ch. 4 & 6**, build devastatingly effective structural-breach trust by **Ch. 13 & 21**.
- **Yuuka <-> Yuusei:** Over-responsibility vs. workaholic burnout — mutual respect strained in **Ch. 15** when Yuuka forces Yuusei onto an EMS gurney over her protests.
- **Yuumi <-> Yuume:** Affluent polish vs. budget-scraped grit — prickly ranking rivalry (**Ch. 4, 8**) maturing into fierce quiet mutual respect after **Ch. 14 & 22**.
- **Yuuri <-> Yuunagi:** Quiet warmth anchor; Yuuri finally tells *someone* about her noise migraines, while Yuunagi models calm boundaries.
- **Yuura <-> Yuusha:** Chaotic social chemistry; organize spontaneous music/transit check-ins, clash briefly in **Ch. 19** over risk tolerance when South Dock is targeted.
- **Yuurei <-> L.A.N.G.L.E.Y.:** Duels of dry precision & statutory precedent; mutually wary in **Ch. 5**, reluctant whistleblowing allies in **Ch. 16–23**.
- **Yuuki <-> L.A.N.G.L.E.Y.:** Deadpan wavelengths align fast; Yuuki checks `AC-04`'s wet-seal gaskets during **Ch. 20** without making a speech about it.
- **Eri Fujii <-> Yuumi / Yuume:** Drives healthy *and* toxic ranking friction without turning Eri into a one-note bully.
- **Romance Policy:** **Zero forced romance** in Season 1. Subtle unhurried warmth remains strictly platonic-or-open unless Creative Director specifies otherwise (**R-10**).


---

<a id="doc-07"></a>

## [DOCUMENT 07 / 09] `TIMELINE_LEDGER.md`

**Source path:** `story-workspace/universes/all-heroes-the-first-class/TIMELINE_LEDGER.md`

---

# ALL HEROES: THE SUPERPOWERED SOCIETY — Timeline Ledger

> [!CAUTION]
> **STRICTLY PRIVATE PRODUCTION DOCUMENTATION — NEVER PUBLISH.**
> Exact chronological baseline, academic calendar, travel logistics, age calculations, and 24-chapter scheduling ledger for Season 1 (`all-heroes-the-first-class`).

---

## 1. Calendar System & Verification Anchor

- **In-World Epoch:** **Post-Transit (`PT`)** — Year `PT 0` begins **14 October, PT 0** (arrival of the `1I-C/Ophir` interstellar debris ribbon).
- **Gregorian Weekday & Leap-Year Parity:** Standard 12-month calendar anchored **1:1 to Gregorian `2114–2115`** (`PT 76` = leap year `2096` parity; `PT 94` = `2114` parity; `PT 95` = `2115` parity). Every weekday below was verified programmatically via Python `datetime.date`.
- **Academic Calendar:** **Korshaven Civic Academy (KCA)** operates a **September–June** academic year (matching cosmopolitan Aldera collegiate norms rather than Japan's April–March cycle):
  - *Fall Term:* **Monday, Sep 10, PT 94** – **Friday, Dec 14, PT 94** (14 instructional weeks)
  - *Winter Recess & Intern Shadowing Window:* **Dec 15, PT 94** – **Jan 12, PT 95**
  - *Spring Term:* **Monday, Jan 14, PT 95** – **Friday, Jun 14, PT 95** (with Harbor Resilience Week **May 13–19, PT 95**)
  - *Year 1 Closing Convocation:* **Monday, Jun 17, PT 95**
- **Season & Daylight (Korshaven, Temperate Maritime ~38°N parity):**
  - *Sep:* Warm coastal air, ~06:30–19:10 daylight
  - *Nov–Dec:* Brisk overcast rains, ~07:10–16:50 daylight
  - *Jan–Feb:* Cold harbor wind, wet sleet/fog, ~07:15–17:30 daylight
  - *Apr–May:* Spring squalls, king tides peaking mid-May (**Ch. 20–22** storm surge!), ~05:50–20:05 daylight
  - *Jun:* Mild coastal summer clear-up, ~05:35–20:25 daylight

---

## 2. Pre-Season Historical Anchors (`PT 0 – PT 94`)

| Year | Event | Relevance to Season 1 |
| :---: | :--- | :--- |
| **PT 0** | *The Pellucid Transit* (Oct 14–25) | Global noctilucent sky event; `ORM` deposition. |
| **PT 19** | *First Accord* & creation of **GROTO** | Foundation of international Vector regulations. |
| **PT 31** | Founding of **Korshaven Civic Academy (KCA)** | First Alderan public-charter hero & civic-ops academy. |
| **PT 71** | *Civic Parity Act* | Baseline anti-discrimination law & statutory Vector classes. |
| **PT 84** | *Open Dispatch Amendment* | Mandatory unredacted Incident Output Packets; creation of **IOD**. |
| **PT 88** | Activation of **Unit `AC-04` (`L.A.N.G.L.E.Y.`)** | Built under Dr. Maren Halvorsen's civic-arbitration pilot grant. |
| **PT 90** | **Harbor Gate 4 Dock Collapse** *(4 yrs pre-S1)* | **Caleb Osei** scapegoated by Aethelgard / Vance review; sparks Osei's radicalization. |
| **PT 93** | *Re: Unit AC-04* court ruling | Grants `L.A.N.G.L.E.Y.` Provisional Civic Observer Status (independent of KCA). |
| **PT 94 (Spring)** | South Dock maintenance deferral approved | Vance & Aethelgard approve Midtown shift while **Storm Gate Four** repair slips to FY 96. |

---

## 3. Season 1 Master Chapter Chronology (Verified `PT 94–95` = `2114–2115` Parity)

| Ch | Working Title | Primary Date & Weekday | Time Window | Primary Location(s) | Key Availability / Simultaneous Notes |
| :---: | :--- | :--- | :--- | :--- | :--- |
| **1** | An Ordinary Extraordinary World | **Sun, Sep 2, PT 94** *(2114-09-02)* | `07:15–19:30` | Spine Rail, Harborhead, Midtown Plaza, Foundry Flats | World POV opener; brief glimpsed background of city, *Breakwater* ad, Baseline commuters, KCA admissions banners. |
| **2** | Different Starting Lines | **Mon, Sep 3, PT 94** *(2114-09-03)* | `06:00–22:00` | Foundry Flats, South Dock, Cedar Terrace, Harborhead, Northgate, Old Midtown | Multi-thread parallel day introducing backgrounds & stakes of protagonists across distinct wards (**no roll call**). |
| **3** | Admission | **Wed, Sep 5, PT 94** *(2114-09-05)* | `07:45–17:30` | KCA Campus (Main Courtyard, Hazard Halls, Policy Annex) | All 138 entrants arrive; remaining protagonists spotlighted; `L.A.N.G.L.E.Y.` first observed logging audit baselines; **Dev** & **Eri** introduced. |
| **4** | First Impressions | **Mon, Sep 10, PT 94** *(2114-09-10)* | `08:30–19:00` | KCA Homerooms 1-A..1-F, Commons, Transit Cafe | First day of Fall Term; acceptance results already settled Sep 7; frictions & initial pairings emerge naturally. |
| **5** | The Institution | **Wed, Sep 12, PT 94** *(2114-09-12)* | `09:00–18:00` | KCA Assembly Hall, Law Lecture Room, IOD Annex | Faculty/charter unveiled; **Vance** keynote; `L.A.N.G.L.E.Y.` clarifies she does *not* work for KCA. |
| **6** | What an Ability Cannot Do | **Mon, Sep 24, PT 94** *(2114-09-24)* | `09:00–16:30` | KCA Practical Stress Yards & Triage Clinic | Controlled limit drills: Yuuna bruises wrists, Yuura sprains ankle (3-day light duty), Yuuri whiteout spike. |
| **7** | Beyond Combat | **Mon, Oct 8, PT 94** *(2114-10-08)* | `08:30–17:00` | KCA Rescue Trench, Trauma Sim Lab, Ethics Room | Cross-track rescue & legal-boundary lab; first non-combat synergy (Yuuka + Yuunagi + Yuuri + Yuusei). |
| **8** | The Ranking Problem | **Mon, Oct 22, PT 94** *(2114-10-22)* | `10:00–20:00` | KCA Broadcast Arena & Dining Hall | First televised Fall Metric Assessment; **Eri** tops flashy board; **Yuumi** optic scotoma flash; **Yuume** cracks tile (repair bill stress); **Yuunagi** shuts down reckless hazard. *(Note: Yuuka turns 19 Oct 24 off-page/transition.)* |
| **9** | Unpowered | **Mon, Nov 5, PT 94** *(2114-11-05)* | `09:30–20:30` | KCA Policy Room, South Dock Community Hall, *Saltline Room* | **Dev** leads drone exercise; **Councilwoman Takahashi** & **Sora Watanabe** town hall; **Mina Cho** spotted quietly at harbor clinic desk. *(Yuuki turns 19 Nov 30.)* |
| **10** | A Different Kind of Strength | **Mon, Nov 19, PT 94** *(2114-11-19)* | `13:00–21:00` | KCA Workshop Bay, Acoustic Lab, Dorm Balcony | Low-key synthesis chapter: unexpected ability pairings, Yuuri's notch filters, Yuusha shifts toward wrist tuning strips after vocal strain. |
| **11** | The Professional World | **Mon, Dec 10, PT 94** *(2114-12-10)* | `08:30–18:30` | Midtown **Aethelgard Tower** & Harborhead **Portline Pier** | Pre-break externship orientation (dual-group shadow); **Capt. Santos**, **Breakwater**, **Jonas Lind**, **Tessa Byrne** introduced. *(Fall Term ends Dec 14.)* |
| **12** | The City Has Other Problems | **Mon, Jan 14, PT 95** *(2115-01-14)* | `07:30–21:00` | Foundry Flats Alley, Civic General, KEMFA Office | Spring Term opens (1 month post-Ch. 11; Yuuki/Yuuka already 19). Everyday unrelated Vector disputes, **Det. Novak**, **Dr. Okafor**, **Hector Alvarez** repair-log hint. *(Yuuko turns 19 Jan 20.)* |
| **13** | Field Assessment | **Mon, Jan 28, PT 95** *(2115-01-28)* | `08:00–17:30` | Decommissioned North Basin Rail Yard | Major supervised 1-day multi-track rescue/containment exam (sleeting cold!); Yuuko suffers chalk blindness; Yuuki mild hypothermia; Yuuna+Yuuko breakthrough. |
| **14** | Public Expectations | **Mon, Feb 11, PT 95** *(2115-02-11)* | `10:00–22:00` | KCA Media Brief Room, Sakurai Condo, Online Feeds | Clipped video from **Ch. 13** / Harborhead incident sparks social-media backlash vs. Yuumi & Yuume; **Tessa Byrne** presses KCA PR spin. |
| **15** | The Cost of Intervention | **Mon, Feb 25, PT 95** *(2115-02-25)* | `16:00–23:30` | **South Dock Overpass & Clinic Annex** | Real-world crane/substation fire-surge during agency dispatch delay; students act under Good Samaritan clause; **Yuusei** crashes (tachycardia); **Yuuka** hits force-share ceiling; first oblique glimpse of **Osei**'s marker & **Mina**'s pressure. *(Yuume celebrates 19th leap-year Feb 28!)* |
| **16** | Questions of Authority | **Mon, Mar 18, PT 95** *(2115-03-18)* | `09:30–19:00` | Municipal Council Hearing Hall & IOD Office | **Yuuna (20 on Mar 12)** & **Yuusei (20 on Mar 21 imminent)**; formal oversight panel: **Vance**, **Takahashi**, **Sora**, **Dr. Halvorsen**, **`L.A.N.G.L.E.Y.`** clash over sealed dispatch logs & AI observer authority. |
| **17** | The Unlicensed | **Mon, Apr 1, PT 95** *(2115-04-01)* | `17:30–23:00` | South Dock Reclaim backstreets & ferry underpass | **Rui "Turnstile" Calder** intercepts a Brassline drop; **Yuura**, **Yuuna**, and **Yuuri** witness gray-area vigilante reality firsthand; **Yuuri** notices hum anomaly matching Ch. 15. |
| **18** | Fault Lines | **Mon, Apr 15, PT 95** *(2115-04-15)* | `14:00–22:30` | Substation 9 Perimeter, SRD Evidence Bay, *Ledger Breaker* safehouse | **Osei**'s ideology & **Tomasz Kowal** surface via coordinated warning sabotage (non-lethal blackout stunt); **Yuurei** pulls trace imprint (`echo bleed` nosebleed); **Nadia Kestrel** distant encrypted voice trace. |
| **19** | What We Believe | **Mon, Apr 29, PT 95** *(2115-04-29)* | `15:00–23:30` | KCA Commons, *Saltline Room*, Cedar Terrace trail | Quiet/heated ensemble ideological fracture; **Yuunagi (turned 19 Apr 22)** grounds argument; students divide sharply over licensing, **Turnstile**, **Mina**, and whether to leak records to **Tessa Byrne**. |
| **20** | Consequences | **Fri, May 17, PT 95** *(2115-05-17)* — *note `R-11`: recommend shifting to **Sat, May 18 `10:00–21:58`** in Pass 2* | `13:00–22:00` | South Dock Reclaim / **Storm Gate Four** / KCA Ops Room | Harbor Resilience Weekend king-tide squall begins; `R-11` in `STORY-PRODUCTION-PLAN.md` flags removing the ~21 hr gap before Ch. 21's peak blackout. |
| **21** | The Line We Cross | **Sat, May 18, PT 95** *(2115-05-18)* | `19:00–23:55` | Storm Gate Four, Substation 9, South Dock Walk-Ups | Osei's staged sabotage triggers malfunctioning **Brassline** dampener; Aethelgard delays deployment over liability waiver; **Breakwater** bucks corporate hold; students trapped in response zone act alongside **Santos**, **Turnstile**, **Alvarez**, & **`L.A.N.G.L.E.Y.`**. |
| **22** | No Perfect Victory | **Sun, May 19, PT 95** *(2115-05-19)* | `00:00–08:30` | Storm Gate Four Basin, Flooded Alleyways, Ferry Evacuation Pier | Direct continuous overnight climax -> dawn aftermath; flood damage is real, **Osei arrested alive by SRD**, **Mina** surrenders ledger keys, **Breakwater** & **Yuuna/Yuuko/Yuuka/Yuunagi/Yuusha/Yuumi** contain breach without heroic miracle power-ups. |
| **23** | After the Incident | **Mon, May 27, PT 95** *(2115-05-27)* | `09:00–20:00` | FAGSA Tribunal, Harbor Rehab Annex, South Dock, *The Harbor Ledger* | One week post-storm; **`L.A.N.G.L.E.Y.`**'s unredacted packet triggers inquiry; **Vance** placed on leave; **Aethelgard** loses harbor contract; **Turnstile** arrested/charged proportionally; students face real conduct sanctions/probation alongside commendation. |
| **24** | The First Year | **Mon, Jun 17, PT 95** *(2115-06-17)* | `10:00–21:30` | KCA Courtyard, *Saltline Room*, Spine Overlook | Closing convocation & summer scatter; quiet earned transformation across ensemble; **Yuume** declines Aethelgard merch deal; **Yuuri** speaks comfortably in crowd; **Yuuna** returns home briefly with toolbelt. Natural transition toward Year 2 (**no forced cliffhanger**). |

*(All `2114–2115` weekdays verified programmatically, including `Fri 2115-05-17`, `Sat 2115-05-18`, and `Sun 2115-05-19`.)*

---

## 4. Transit & Travel Time Baseline (Korshaven Metro)
- *The Spine* (elevated rail): Northgate Heights -> Midtown = **18 min**; Midtown -> Harborhead = **14 min**; Midtown -> Foundry Flats = **22 min**; Harborhead -> South Dock Reclaim (surface bus/tram spur) = **26 min** (flood/squall detours push to **45–55 min**!).
- Commuter Ferry (Harborhead <-> South Dock Pier): **16 min** calm water; suspended during force-7+ gale warnings (**Ch. 21** forces auxiliary rescue craft only!).
- Cross-city travel **must** obey these intervals during Pass 2 drafting so no character teleports across wards instantaneously.


---

<a id="doc-08"></a>

## [DOCUMENT 08 / 09] `CLUE_LEDGER.md`

**Source path:** `story-workspace/universes/all-heroes-the-first-class/CLUE_LEDGER.md`

---

# ALL HEROES: THE SUPERPOWERED SOCIETY — Private Clue & Reader Attention Ledger

> [!CAUTION]
> **STRICTLY PRIVATE PRODUCTION DOCUMENTATION — NEVER PUBLISH.**
> Never copy hidden truths, red herrings, payoff chapters, or future seeds into Supabase, `CHAPTER_SUMMARIES.json`, `COMPANION_DATA.json`, or spoiler-blind user reports. Follows `CLUE_AND_CONTINUITY_LEDGER_TEMPLATE.md`.

---

## 1. Story Identification
- **Title / Slug:** *All Heroes: The First Class* / `all-heroes-the-first-class`
- **Genres:** Science Fiction (Primary), Action / Drama / Mystery (Secondary)
- **Continuity Classification:** `new-au` (`AU`, `standalone-au`)
- **Story Expansion Plan:** Level 6 — `multi-season-campaign` (`series_or_universe_id: "all-heroes"`)
- **Last Updated:** Pass 1 Planning Baseline (Pre-Drafting)

---

## 2. Clue & Reader Attention Details Matrix

| ID | Detail / Clue / Object / Remark | Category | First Appearance | Reader-Facing Emphasis | Reader Knows at Intro | Character Knowledge Asymmetry | Actual Truth / Significance (SPOILER) | Status Type | Payoff Ch. | Resolution |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :---: | :---: |
| `CLU-001` | **Storm Gate Four maintenance sticker painted over with old PT 89 inspection seal** | `evidence` | `Ch. 1` (commuter glimpse) / `Ch. 12` | Concrete visual beat beside ordinary harbor traffic | Looks like aging city upkeep | **Yuura** ignores it; **Hector Alvarez** knows it's overdue; **Vance** & **Aethelgard** buried the deferral memo | Proves municipal/corporate neglect preceded **Osei**'s sabotage by years; establishes institutional complicity | `genuine` | `Ch. 15, 16, 23` | `open` |
| `CLU-002` | **Unmarked copper-ring dampener casing found in Foundry Flats scrap bin** | `evidence` | `Ch. 2` (Nakahara Garage periphery) | Yuuna notes sloppy weld & missing safety thermal vent | Shady street tech | **Yuuna** assumes cheap knockoff; **Det. Novak** connects it later to **Brassline** | Smuggled **Brassline** thermal-bypass suppressor lacks overload cut-off — causes the **Ch. 21** sabotage escalation to go violently lethal! | `genuine` | `Ch. 12, 17, 21, 22` | `open` |
| `CLU-003` | **`L.A.N.G.L.E.Y.`'s unrequested baseline-ping log showing 3.4-second dispatch gap** | `evidence` | `Ch. 5` (IOD brief) | Dry throwaway metric remark | Sounds like minor bureaucracy | **Yuurei** notices the timestamp discrepancy; **Principal Solis** doesn't realize it's systemic | Early indicator of **Aethelgard** routing high-PR Midtown calls ahead of South Dock waivers via contract-filter flags | `genuine` | `Ch. 11, 15, 16, 23` | `open` |
| `CLU-004` | **Mina Cho's pharmacy receipt / AVB-5 co-pay slip seen briefly at Harbor Clinic** | `character` | `Ch. 9` (clinic hall) | Quiet contrast beside town-hall debate | Sympathetic struggling family | **Yuuri** notes stressed posture; **Yuusei** recalls seeing Mina's old KCA ID flagged withdrawn | **Mina** isn't an ideological fanatic — she's coerced by **Osei** paying her younger brother's uninsurable stabilization debt | `genuine` | `Ch. 15, 18, 22, 23` | `open` |
| `CLU-005` | **Harbor Collapse PT 90 newspaper clipping with red-inked contractor name inside *The Harbor Ledger* archive** | `foreshadowing` | `Ch. 11` (Tessa Byrne desk) | Deliberate half-beat before conversation moves on | Old tragic dock collapse | **Tessa** never got past sealed liability order; **Yuurei** memorizes the date (`PT 90`) | Connects **Caleb Osei**'s scapegoating directly to **Harland Vance**'s regional appointment & **Aethelgard**'s indemnity clause | `genuine` | `Ch. 16, 18, 23` | `open` |
| `CLU-006` | **Sub-audible 14 Hz hum behind South Dock substation wall** | `anomaly` | `Ch. 15` (clinic annex surge) | Yuuri winces & mentions "wrong pitch" amid sirens | Easy to dismiss as failing transformer | Only **Yuuri** hears it cleanly; **Yuusha** later recognizes matching casing harmonic | Pre-staged unauthorized **Brassline** relay pylon already buried near Storm Gate Four weeks before Resilience Week! | `genuine` | `Ch. 17, 20, 21` | `open` |
| `CLU-007` | **Eri Fujii's late-night message meeting with a man in an Aethelgard fleece** | `red-herring` | `Ch. 14` (media corridor) | Suspicious angle seen by **Yuumi** | Looks like Eri leaking ranking exams or working with antagonists | **Yuumi** briefly suspects Eri is feeding insider info to sabotagers | Completely mundane (and morally gray, NOT criminal): Eri was signing an aggressive **early sponsorship letter of intent** with Jonas Lind! | `misleading` | `Ch. 16, 19` | `open` |
| `CLU-008` | **Faint clean rectangular scrape & oil smear on locked Substation 9 hatch hinge** | `evidence` | `Ch. 18` (perimeter) | **Yuurei** pulls partial *Afterimage Index* trace | Shows two separate sets of hands accessed hatch | **Yuurei** assumes Osei alone; *misreads* second pair initially as municipal worker | Proves **insider access** (**Mina**) unlocked the inspection panel ahead of **Osei**'s cell | `incomplete` | `Ch. 20, 22` | `open` |
| `CLU-009` | **Mei-Ling Zhou ("Breakwater") quietly visiting Harbor Rehab Annex out of costume** | `character` | `Ch. 12` (hallway glimpse) | Stark contrast to her glossy billboard smile | Celebrity hero seems unexpectedly tired/humble | Only **Yuuka** & **Dr. Okafor** glimpse her | Seeds her real conscience — making her **Ch. 21** defiance of Jonas Lind's delay order earned, never sudden | `genuine` | `Ch. 21, 23` | `open` |
| `CLU-010` | **PT 0 Antarctic ice-core isotopic-anomaly footnote in Yuuko's `KIRB` textbook** | `continuity-seed` | `Ch. 6` / `Ch. 10` (brief dorm study line) | One curious passing scientific caveat | World has unresolved scientific mysteries | **Yuuko** notes "0.02% non-random variance" casually | **Strictly speculative future-franchise seed** (NOT resolved, NOT central in S1, zero alien twist!) | `atmospheric` | `Speculative (later era)` | `seed-only` |
| `CLU-011` | **Encrypted relay voice phrasing ("The census keeps the leash polite")** | `foreshadowing` | `Ch. 18` (Osei comm drop) | Unsettling calm female tone distinct from Osei's anger | Osei answers to someone cooler & bigger | **SRD** logs unknown voice; **Osei** refuses to name her under arrest in Ch. 22 | Belongs to **Nadia Kestrel** (*Threshold* regional recruiter) — alive outside Korshaven; keeps franchise world open naturally without undermining S1's defeat of Osei's cell! | `incomplete` | `Ch. 23 (trace only)` | `intentionally-open` |
| `CLU-012` | **Yuume's pocket ledger showing unpaid cracked-tile campus repair notes + quiet receipt slipped under Yuuna's workbench** | `object` | `Ch. 8` -> `Ch. 10` | Small concrete character habit | Shows Yuume's stubborn pride | **Yuuna** catches the gesture late; builds unspoken trust | Emotional payoff without sappy speech when **Yuume** accepts reinforced anchor boots from team pooling in **Ch. 20** | `atmospheric` | `Ch. 10, 20, 24` | `open` |

---

## 3. Fair-Play & Knowledge Asymmetry Audit Rules (Pass 2)
1. **Reader vs. Characters:** Never reveal `CLU-001`–`CLU-009` hidden significance inside `COMPANION_DATA.json` or chapter summaries ahead of `Payoff Ch.`.
2. **Red Herring Discipline:** `CLU-007` (**Eri Fujii**) must be cleanly explained and resolved by **Ch. 19**, never left hanging or magically blamed on Threshold.
3. **Seed-Only Restraint:** `CLU-010` and `CLU-011` remain **strictly secondary background texture** so Season 1 resolves its own central conflict (`Osei` arrested, `Vance` suspended, `Aethelgard` contract revoked, flood survivors rescued, first-year arcs closed) cleanly.
4. **No Omniscient `Yuurei` / `Yuuko` / `L.A.N.G.L.E.Y.` Cheat:** Ensure `CLU-006` requires *hearing* (`Yuuri`), `CLU-003` requires *telemetry* (`L.A.N.G.L.E.Y.`), `CLU-008` requires *contact trace* (`Yuurei`), and `CLU-001`/`005` require *Baseline civic archives* (`Hector`, `Tessa`, `Sora`) — proving no single power solves the puzzle alone!


---

<a id="doc-09"></a>

## [DOCUMENT 09 / 09] `FUTURE_EXPANSION_REGISTER.md`

**Source path:** `story-workspace/universes/all-heroes-the-first-class/FUTURE_EXPANSION_REGISTER.md`

---

# ALL HEROES: THE SUPERPOWERED SOCIETY — Future Expansion Register

> [!CAUTION]
> **STRICTLY PRIVATE PRODUCTION DOCUMENTATION — NEVER PUBLISH.**
> Strictly separates **Confirmed Canon**, **Confirmed Continuation Plans**, and **Speculative Opportunities** per Fablefold `CONTINUITY_RULES.md` §6. Potential future ideas never automatically become canon commitments!

---

## 1. Story Expansion Classification
- **Expansion Level:** **Level 6 — Multi-season narrative within an independently established fictional universe (`multi-season-campaign`)**.
- **Series / Shared Universe ID:** `all-heroes`
- **Current Production Commitment:** **Season 1 (*The First Class*) ONLY.** No future season, prequel, or spin-off is currently authorized for drafting.

---

## 2. Three-Tier Status Separation

### A. Confirmed Canon (`CONFIRMED CANON` — Active Upon Season 1 Completion & Approval)
*Note: Zero manuscript chapters exist yet in Pass 1. Upon Pass 2 approval and completion of Season 1, the following pillars become binding canon facts future installments must preserve:*
- Divergence point (`1I-C/Ophir`, `14 October PT 0`), `ORM`/`RCC` conservation physics, and global ~38% Vectored / ~14% Latent / ~48% Baseline distribution.
- Commonwealth of Aldera, Korshaven Metropolitan Region (6 wards), `GROTO`, `FAGSA`, `SRD`, `IOD`, `KEMFA`, **Korshaven Civic Academy** (`KCA`, 3 curricular tracks, 4-year collegiate program).
- Independent non-kinship identities, AU surnames, DObs (`PT 75–76`), `she/her` pronouns, and baseline abilities of all 12 protagonists + droid **`L.A.N.G.L.E.Y.` (`AC-04`)** (`Provisional Civic Observer Status`).
- Season 1 outcomes: PT 95 South Dock flood/substation emergency; arrest of **Caleb Osei**; `Vance` placed on leave; **Aethelgard** harbor contract suspended; **Rui "Turnstile" Calder** charged proportionally; **Mina Cho** enters cooperation/rehab hearing.

### B. Confirmed Continuation Plans (`PLANNED DEVELOPMENT` — Authorized Direction, Not Yet Commissioned)
*Direction established in Creative Director brief; **zero** production authorization yet:*

| Plan ID | Era | Working Title | Status | Dependencies on Season 1 |
| :--- | :--- | :--- | :--- | :--- |
| `PLAN-S2` | Academy (Year 2) | **Beyond the Classroom** | `planned-direction` (not yet commissioned) | Requires S1 academic standing, probation outcomes, **Aethelgard** litigation fallout, Year 2 internship placements. |
| `PLAN-S3` | Academy (Years 3–4) | **The Weight of a Name** | `planned-direction` (not yet commissioned) | Depends on S2 international/national licensing exam arc and rising **Threshold** political faction. |
| `PLAN-S4` | Professional | **Licensed to Protect** | `planned-direction` (not yet commissioned) | Depends on S3 graduations, independent agency choices, and **L.A.N.G.L.E.Y.**'s evolving legal personhood case. |
| `PLAN-S5` | Professional | **Fault Lines** | `planned-direction` (not yet commissioned) | Depends on S4 fractures across licensed agencies, `GROTO` treaties, and Baseline/Vectored polarization. |

### C. Speculative Future Opportunities (`SPECULATIVE OPPORTUNITY` — Optional, Non-Binding)
*Creative possibilities that remain completely optional and **never** force cliffhangers inside Season 1:*

| Opp ID | Era / Category | Working Concept | Seed Link in S1 | Status |
| :--- | :--- | :--- | :--- | :--- |
| `OPP-001` | Historical Prequel | **Before the Heroes** | `PT 0–14` Pellucid Transit & Decade of Static references | `speculative-optional` |
| `OPP-002` | Institutional Prequel | **The First Accord** | `PT 15–31` `GROTO` treaty & first academies | `speculative-optional` |
| `OPP-003` | Late Conflict Era | **The Breaking Point** | Wider **Threshold** network / `Nadia Kestrel` (`CLU-011`) | `speculative-optional` |
| `OPP-004` | Late Conflict Era | **All Heroes** | Global treaty crisis & multi-nation coalition | `speculative-optional` |
| `OPP-005` | Aftermath Era | **A World Rewritten** | Post-conflict civil society reconstruction | `speculative-optional` |
| `OPP-006` | Scientific Expansion | **Ophir Origin Investigation** | PT 0 Antarctic ice-core isotopic anomaly (`CLU-010`) | `speculative-optional` |
| `OPP-007` | Character Spin-Off | *Turnstile / South Dock* (vigilante/EMS street drama) | **Rui Calder**, **Capt. Santos**, **Hector Alvarez** | `speculative-optional` |
| `OPP-008` | Character Spin-Off | *The Unredacted Desk* (journalism/AI legal thriller) | **Tessa Byrne**, **L.A.N.G.L.E.Y.**, **Dr. Halvorsen** | `speculative-optional` |
| `OPP-009` | International Story | *GROTO Geneva/Port Tribunal* (treaty & refugee arc) | **GROTO** diplomatic constraints | `speculative-optional` |

---

## 3. Franchise Roadmap Table (Provisional Working Titles)

| Era | Working Title | Status |
| :--- | :--- | :--- |
| Historical | *Before the Heroes* | Speculative prequel |
| Institutional | *The First Accord* | Speculative prequel |
| Academy | *The First Class* | **Current production (Pass 1 — Planning Only)** |
| Academy | *Beyond the Classroom* | Planned direction *(not yet commissioned)* |
| Academy | *The Weight of a Name* | Planned direction *(not yet commissioned)* |
| Professional | *Licensed to Protect* | Planned direction *(not yet commissioned)* |
| Professional | *Fault Lines* | Planned direction *(not yet commissioned)* |
| Conflict | *The Breaking Point* | Speculative future direction |
| Conflict | *All Heroes* | Speculative future direction |
| Aftermath | *A World Rewritten* | Speculative future direction |

---

## 4. Standalone Closure Guarantee
Season 1 (*The First Class*) **must** remain completely satisfying as a standalone novel even if zero sequels or prequels are ever written:
- Primary crisis (South Dock sabotage & neglect) **resolves** inside Ch. 21–23.
- Primary operational antagonist (**Caleb Osei**) is **stopped and held accountable** inside Ch. 22–23.
- Institutional cover-up (**Vance** / **Aethelgard** harbor contract) faces **concrete legal consequence** inside Ch. 23.
- Every one of the 12 protagonists + `L.A.N.G.L.E.Y.` completes a tangible first-year emotional/capability shift by Ch. 24.
- Zero "cut-to-black cliffhanger" ending.
