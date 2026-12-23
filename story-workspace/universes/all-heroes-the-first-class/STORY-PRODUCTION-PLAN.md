# ALL HEROES: THE FIRST CLASS — Pass 1 Story Production Plan

> [!CAUTION]
> **STRICTLY PRIVATE PRODUCTION DOCUMENTATION — NEVER PUBLISH.**
> **WORKFLOW GATE: PASS 2 AUTHORIZED (APPROVED WITH NOTES) — REFINEMENTS R-01 THROUGH R-12 APPLIED.**
> Season 1 manuscript execution authorized (`all-heroes-the-first-class`). Publication, Supabase insertion, and Git commits are NOT authorized.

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
- **Publication / Completion Status:** `draft` / `ongoing` (Pass 2 Manuscript Execution — local only)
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
- **Ease Out:** Cold ER corridor at Civic General — **Yuusei** strapped to cardiac monitors, furiously whispering about her scholarship grades while **Yuuka** gently forces her phone closed; **Solis** stands grimly outside fielding an angry call from **Vance** asking *why* freshmen acted without clearance. *(Off-page note: Yuume's 19th birthday observance falls Feb 28 in non-leap year PT 95.)*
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
- **Date / Day / Time / Location(s):** **Sat, May 18, PT 95 · `10:00–21:58`** *(R-11 applied; Friday May 17 storm buildup serves as preceding context)* · KCA Ops Room, South Dock Reclaim / **Storm Gate Four**, IOD Annex.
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
- **Date / Day / Time / Location(s):** **Sat, May 18, PT 95 · `21:58–23:55`** *(R-11 applied: continuous handoff from Ch. 20 Substation 9 surge at `21:58`)* · Storm Gate Four, Substation 9, South Dock Walk-Ups, Aethelgard Ops Desk.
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
- **Timeline Transition Applied (`R-11`):** `Ch. 20` is anchored on **Sat, May 18, PT 95 (`10:00–21:58`)** (retaining Friday May 17 storm buildup as preceding context), handing off continuously to `Ch. 21` (**Sat, May 18 `21:58–23:55`**) and `Ch. 22` (**Sun, May 19 `00:00–08:30`**).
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
| **`R-01`** | **Resolved (Pass 2)** | Ensemble Opening (`Ch. 2–3`) | Confirmed staggered intro across Ch. 2–3; zero roll calls. |
| **`R-02`** | **Resolved (Pass 2)** | `L.A.N.G.L.E.Y.` Identity | Confirmed: **no surname in this AU**, civic registry ID **`AC-04`**, zero `Verica` imported, speaker tag `**LANGLEY:**`. |
| **`R-03`** | **Resolved (Pass 2)** | Entry Ages & Birthdays | Confirmed: 4-year collegiate academy, entry ages 18–19 (Yuuna/Yuusei 1-year vocational gaps), preserved day/month birthdays; Yuume DOB Feb 29 PT 76, **Feb 28 observance in non-leap year PT 95**. |
| **`R-04`** | **Resolved (Pass 2)** | Setting & Calendar | Confirmed: Commonwealth of Aldera, Korshaven (6 wards), `PT 94–95` (`2114–2115` weekday parity). |
| **`R-05`** | **Resolved (Pass 2)** | Political Fiction | Treated as a central Layer 3 dramatic pillar (institutional authority, accountability, incentives, inequality, competing interests). |
| **`R-06`** | **Resolved (Pass 2)** | Parser Compatibility | Strictly period-free speaker labels, zero raw HTML, clean punctuation (no em/en dashes or `--` in prose/JSON), validated with `parseChapterMarkdown`. |
| **`R-07`** | **Resolved (Pass 2)** | Power Scaling | `ABILITY_REGISTER.md` ceilings strictly enforced; pros, EMS, government, and Baselines retain decisive roles. |
| **`R-08`** | **Resolved (Pass 2)** | Companion Data | Location-based map (`Korshaven Metro` + `Korshaven Civic Academy` layers), codex categories (`ability`, `institution`, `science`, `law`, `record`), strictly chapter-gated. |
| **`R-09`** | **Resolved (Pass 2)** | Directory Structure | Existing `story-workspace/universes/all-heroes-the-first-class/` preserved without migration. |
| **`R-10`** | **Resolved (Pass 2)** | Romance Policy | Optional and organic only; zero forced pairings. |
| **`R-11`** | **Resolved (Pass 2)** | `Ch. 20–22` Crisis Clock | Applied: Ch. 20 `Sat May 18 10:00–21:58`, Ch. 21 `Sat May 18 21:58–23:55`, Ch. 22 `Sun May 19 00:00–08:30` (Friday buildup as preceding context). |
| **`R-12`** | **Resolved (Pass 2)** | Terminology Pacing | Target max 1–2 unfamiliar terms per scene, immediately anchored to physical/practical meaning; plain language thereafter. |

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

**PASS 2 AUTHORIZED (APPROVED WITH NOTES) — EXECUTING BATCHES 1–5. NO PUBLICATION OR SUPABASE INSERTION.**
