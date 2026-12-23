# CHATGPT PASS 1 REVIEW & HANDOFF PACKET — THE WEIGHT OF THE DEEP

> [!CAUTION]
> **STRICTLY PRIVATE PRODUCTION BUNDLE — NEVER PUBLISH TO SUPABASE OR SHOW TO A SPOILER-BLIND READER.**
> This single Markdown file bundles **all 9 Pass 1 production documents** for **THE WEIGHT OF THE DEEP** (`weight-of-the-deep`) verbatim from disk, plus Fablefold's repository constraints and verbatim Pass 2 authorization templates, so **ChatGPT (Creative Director)** can complete **Stage 4 / Pass 2 Review** from a single attachment without requiring repository access.
>
> **Source-of-truth note:** Individual modular files live under `story-workspace/universes/weight-of-the-deep/`. During Pass 2, Greg edits those source files directly rather than treating this snapshot bundle as a separate canon source.
>
> **Spoiler Protection Rule:** When replying to the user after reviewing this packet, return only a **neutral, spoiler-free review status** plus the copy-paste **Pass 2 Greg Prompt**. Do **not** disclose chapter events, clue payoffs, hidden scientific findings, character fates, climax details, ending details, or speculative future opportunities to a spoiler-blind reader.

---

## 0. Packet Index & Pass 1 Status

- **Project:** `THE WEIGHT OF THE DEEP` (`weight-of-the-deep`)
- **Stage:** **Pass 1 Complete (Stage 3: Production Planning) — HARD STOP. ZERO manuscript chapters drafted.**
- **Story Classification:** New Independent AU (`AU`, `standalone-au`, `standalone-with-potential` Level 2)
- **Workspace Path:** `story-workspace/universes/weight-of-the-deep/`
- **Bundled Files (verbatim byte-exact from disk):**
  1. [`STORY_METADATA.md`](#doc-01) (3,491 bytes) — Draft YAML frontmatter, scope metadata, and spoiler-free reader synopsis
  2. [`STORY-PRODUCTION-PLAN.md`](#doc-02) (108,622 bytes) — Complete 13-section Pass 1 production plan, 36-chapter 14-field outline, scope audit & risk register
  3. [`STORY_BIBLE.md`](#doc-03) (10,631 bytes) — Authoritative Layer 3 premise, themes, style rules, 2013 mecha rules & standalone closure mandate
  4. [`CHARACTERS.md`](#doc-04) (31,653 bytes) — 13 reinterpreted Yuu Household AU principals (human), 6 original pilots & supporting cast
  5. [`WORLDBUILDING.md`](#doc-05) (17,841 bytes) — Kuroshima Bay geography, 2029-2045 history, PMDD/conventional forces, Jaeger engineering, Kaiju biology & salvage economy
  6. [`TIMELINE.md`](#doc-06) (13,807 bytes) — Verified Gregorian 2029-2045 historical & 36-chapter timeline ledger plus repair/injury continuity
  7. [`CONTINUITY.md`](#doc-07) (7,263 bytes) — AU isolation audit, equipment/character state trackers & knowledge boundaries
  8. [`STORY_OUTLINE.md`](#doc-08) (6,354 bytes) — Executive 4-act / 2-batch matrix & verified POV tally across 13 principals + 6 pilots
  9. [`CLUE_LEDGER.md`](#doc-09) (13,653 bytes) — Private 20-entry Clue & Reader Attention Details Ledger + §4 Long-Term Continuity & Expansion Record
  10. [`Appendix A — Fablefold Repository & Guideline Audit Snapshot`](#appendix-a) — Parser, companion gating, prose, continuity & Supabase publishing rules
  11. [`Appendix B — Pass 2 Review Checklist & Authorization Templates`](#appendix-b) — Decision items + verbatim Outcome A / B / C templates

### Open Items Requiring Creative Director Confirmation in Pass 2
1. **Word-Count Band Calibration (`STORY-PRODUCTION-PLAN.md` §10 `R-01`, §11 #1, §12):** Raw prompt §7.2 label midpoints (`19` Substantial, `7` Std-to-Sub, `6` Standard, `4` Major, `0` Compact) sum to **85,350–110,800 w (midpoint 98,075 w)** — slightly above the 95,000 upper target. Confirm **Option A (Recommended):** calibrated center **`89,850 w`** (`81,800–97,900 w`, zero chapters cut) **vs. Option B:** keep strict §7.2 midpoints and raise ceiling to ~95k–105k.
2. **Independent AU Surnames & Adult Ages (`CHARACTERS.md` §1, `STORY-PRODUCTION-PLAN.md` §11 #2):** Confirm 13 distinct non-Sacred-Timeline surnames (`Morita`, `Hayashi`, `Asano`, `Hasegawa`, `Nishimura`, `Kojima`, `Ohno`, `Matsuda`, `Tanabe`, `Ueda`, `Sakamoto`, `Watanabe`, `Verica`) and October 2044 ages `28–39` (including leap-year `2012-02-29` for Yuume, age 32).
3. **Dialogue Formatting Mode (`STORY_METADATA.md`, §11 #3):** Confirm **`speaker-labeled`** (period-free bold tags, Fablefold ensemble mobile default) **vs. `literary-prose`**.
4. **Act IV Peak Combat Window Tightening (`TIMELINE.md`, §11 #4):** Confirm tightening Act IV's combat window from ~14 hrs (`15:30–05:45`) to **`17:15–23:55` (~6.5 hrs peak combat Drift)** to respect the 4-hour safe redline while keeping extreme peril credible.
5. **Publication Mode After Pass 2 Execution (§11 #5):** Confirm whether Pass 2 stays **local-only `draft`** or proceeds to Supabase publication after Dual QA.
6. **POV Balance Adjustments (§11 #6):** Confirm calibrated **Yuume** (`8` ch., added threads in Ch. 14 & 19) and **Yuurei** (`5` ch., added handover close in Ch. 35) — total `96` non-pilot POV (`~83%`) vs. `20` pilot POV (`~17%`).
7. **Breach Closure Direction (§11 #7):** Confirm scientifically seeded **cyclic hydrothermal low-flux quiescence** (`CLU-017`) rather than inventing an unforeshadowed portal-destroying weapon.

---

<a id="doc-01"></a>

## [DOCUMENT 01 / 09] `STORY_METADATA.md`

> **Source path:** `story-workspace/universes/weight-of-the-deep/STORY_METADATA.md`
> **Purpose:** Draft YAML frontmatter, scope metadata, and spoiler-free reader synopsis

````markdown
---
title: "THE WEIGHT OF THE DEEP"
slug: "weight-of-the-deep"
publication_status: "draft"
completion_status: "ongoing"
canon_packs:
  - "yuu-household"
original_cast: true
cast_mode: "hybrid"
genres:
  - "Science Fiction"
  - "Military Science Fiction"
  - "Mecha"
  - "Disaster Fiction"
  - "Action"
  - "Political Drama"
  - "Social Drama"
  - "Survival"
primary_genre: "Science Fiction"
secondary_genres:
  - "Military / War"
  - "Action / Adventure"
  - "Romance / Drama"
  - "Mystery / Thriller"
slice_of_life_mode: "n/a"
tags:
  - "near-future"
  - "coastal-japan"
  - "ensemble"
  - "mecha-warfare"
  - "disaster-response"
  - "standalone"
cover_url: null
pov_and_tense: "Third-person limited (rotating viewpoints), past tense"
dialogue_style: "speaker-labeled"
planned_chapters: 36
narrative_scale: "standard-novel"
estimated_word_count: "81800-97900"
estimated_reading_time: "~6.0-7.5 hours"
continuity_category: "AU"
continuity_track: "standalone-au"
continuation_intent: "new-au"
story_expansion_plan: "standalone-with-potential"
series_or_universe_id: null
langley_form: "human-au"
timeline_placement: "Mid-2040s (2044-10-12 to 2045-04-12; historical baseline 2029-2042)"
shared_continuity_with: []
---

## Reader Synopsis

Fifteen years after enormous organisms began emerging from a rupture beneath the Pacific floor, coastal civilization has learned to live behind concrete seawalls, warning sirens, and heavy mechanized combat platforms called Jaegers. Around Kuroshima Bay, an ensemble of dockworkers, medics, salvagers, journalists, diplomats, engineers, researchers, communications technicians, and ordinary shopkeepers navigate a war that shapes every bill, paycheck, and evacuation route. When shifting patterns beneath the waterline strain the bay's aging defenses and fragile international agreements, keeping the coast standing requires far more than machines in the harbor.

## Production Notes (Never Publish)

- **Workflow Gate:** Pass 1 Complete (Stage 3 Production Planning) — **HARD STOP before manuscript drafting.**
- **Tone & Thematic Focus:** Grounded military-disaster ensemble novel prioritizing human society, industrial weight, institutional friction, and civilian survival around giant mechanized warfare.
- **Canon Pack Integration / AU Notes:** Reinterprets all thirteen members of `yuu-household` as independent adult human women (`she/her`) in an isolated mid-2040s AU. Zero Sacred Timeline family ties, childhood histories, Fukuoka residence, surnames, or droid identity imported. **Langley Verica** is explicitly **human** (`langley_form: "human-au"`). **Axel** is permanently excluded.
- **Pilot Ensemble:** Original recurring supporting cast (three dual-pilot teams across three Kuroshima-based Jaegers). None of the thirteen principal characters are Jaeger pilots.
- **Core Setting Summary:** Fictional Japanese Pacific coastal region centered on **Kuroshima Bay**, mid-2040s, connected to an offshore deep-trench Breach (~420 km SE) and supported by a realistic conventional military and civilian-industrial ecosystem.
- **Scope Reference Note:** Raw prompt §7.2 label midpoints sum to ~98,075 words (slightly above 95,000). Calibrated planning center is **~89,850 words** (81,800–97,900 range) inside the agreed **75,000–95,000-word** target. See `STORY-PRODUCTION-PLAN.md` §10 & §12.
- **Publication Eligibility:** Strictly `draft` — local workspace only. Do not publish to Supabase until Pass 2 execution and Dual QA complete.
````

---

<a id="doc-02"></a>

## [DOCUMENT 02 / 09] `STORY-PRODUCTION-PLAN.md`

> **Source path:** `story-workspace/universes/weight-of-the-deep/STORY-PRODUCTION-PLAN.md`
> **Purpose:** Complete 13-section Pass 1 production plan, 36-chapter 14-field outline, scope audit & risk register

````markdown
# STORY-PRODUCTION-PLAN.md — THE WEIGHT OF THE DEEP

> [!CAUTION]
> **STRICTLY PRIVATE PRODUCTION DOCUMENTATION — NEVER PUBLISH.**
> **Workflow Gate:** **PASS 1 COMPLETE (Stage 3: Production Planning) — HARD STOP BEFORE DRAFTING.**
> Zero manuscript chapters, prologues, opening scenes, scripted dialogue, `CHAPTER_SUMMARIES.json`, `COMPANION_DATA.json`, or Supabase records have been created.

---

## 1. Story Metadata

- **Working Title:** `THE WEIGHT OF THE DEEP`
- **Target Slug:** `weight-of-the-deep`
- **Publication Status:** `draft` (local workspace only)
- **Completion Status:** `ongoing` (pre-drafting Pass 1)
- **Format:** Grounded military science-fiction ensemble novel (standalone, one continuous narrative)
- **POV & Tense:** Third-person limited, past tense, rotating cleanly per `###` scene header (`2–4` viewpoints per standard chapter; `5` strictly in Ch. 34 climax and Ch. 35 multi-thread aftermath where distinct timestamped cuts preserve readability)
- **Dialogue Style:** `speaker-labeled` (recommended default for multi-POV mobile readability; period-free bold labels matching `src/lib/reader/blocks.ts`, e.g., `**Yuuka:** "..."`, `**Langley:** "..."`, `**Kenji:** "..."`; alternate `literary-prose` available if CD requests in Pass 2)
- **Writing Style & Tone:** **Accessible Cinematic Novel Style** (`WRITING_STANDARDS.md`) — natural, clear, atmospheric modern English; mobile-first paragraph lengths; distinct voices; grounded weight and consequence; contextual technical vocabulary; periods/commas/colons preferred over em/en dashes in prose.
- **Immersive Components Plan (Pass 2 Optional):** Compatible with `fablefold-scene`, `fablefold-document`, `fablefold-diagram`, and strictly chapter-gated `COMPANION_DATA.json` (`map.mode: "sea"` for Kuroshima Bay + optional `"floorplan"` for PMDD Complex). Zero `CLUE_LEDGER.md` data may enter `COMPANION_DATA.json`.
- **Spoiler-Blind Reader:** **YES** — all user-facing status reports, commit messages, and summaries must remain strictly spoiler-free.

---

## 2. Applicable Genre Standards

### Declared Layer 2 Modules Loaded
- **Primary Genre:** Science Fiction (`story-workspace/production-guidelines/genres/SCIFI_CYBERPUNK.md`) — grounded near-future systems integrated into everyday civil/economic/military life; practical meaning over spec dumps.
- **Secondary Genres:**
  - Military Science Fiction / War (`story-workspace/production-guidelines/genres/MILITARY_WAR.md`) — command chain, combined arms, logistics, attrition, fog of war, human weight.
  - Action / Adventure / Disaster / Survival (`story-workspace/production-guidelines/genres/ACTION_ADVENTURE.md`) — spatial geography, momentum, inertia, anticipation-action-aftermath rhythm, tracked injuries and gear loss.
  - Political / Social Drama (`story-workspace/production-guidelines/genres/ROMANCE_DRAMA.md`) — earned friction, subtext, institutional/civic dilemmas, cumulative emotional carryover (zero forced romance subplot).
  - Investigative Thread (`story-workspace/production-guidelines/genres/MYSTERY_THRILLER.md`, light application to Ch. 07, 09, 15, 22, 24) — fair-play clue tracking, fact vs. hypothesis discipline, private Clue Ledger isolation.
- **Slice of Life Mode:** `n/a` *(grounded everyday textures woven into Ch. 05, 08, 23 under `SCIFI_CYBERPUNK.md` and `UNIVERSAL_STORYTELLING_STANDARDS.md`).*
- **Mecha / Kaiju Creative Standard (Layer 3):** Strict **2013 *Pacific Rim* physical philosophy** (mass, inertia, hydraulic stress, coolant ceilings, barges/crawlers, drydock maintenance). **Zero *Pacific Rim: Uprising* influence.**

### Mandatory Shared Readability Rule (Every Complex Scene)
Every action, emergency, salvage, briefing, and disaster scene must make six things clear on the first read:
1. **Where** the action occurs (landmarks, compass direction, elevation, depth).
2. **What** the characters/units are trying to accomplish.
3. **Which** forces, equipment, and civilians are present.
4. **What** physical/resource/time limits apply.
5. **What** obstacles interfere with the plan.
6. **What** changes as a consequence.

---

## 3. Canon, Continuity & Story Expansion Classification

| Field | Value | Audit Result |
|---|---|---|
| `continuity_category` | `AU` | Isolated from `SACRED-TIMELINE` |
| `continuity_track` | `standalone-au` | Fresh independent setting |
| `continuation_intent` | `new-au` | No shared continuity with existing AUs |
| `story_expansion_plan` | **`standalone-with-potential` (Level 2)** | One complete novel; zero authorized continuations |
| `series_or_universe_id` | `null` | Not part of any series |
| `shared_continuity_with` | `[]` | Standalone |
| `canon_packs` | `["yuu-household"]` | Read-only; zero canon-pack edits |
| `cast_mode` / `original_cast` | `hybrid` / `true` | 13 reinterpreted principals + 6 original pilots + original supporting cast |
| `langley_form` | **`human-au`** | **Explicitly human** (`she/her`). Zero droid, AI, cat-ear, or system-message traits |
| Pronouns (`she/her` for all 13, incl. `Yuusei` & `Langley`) | **Verified** | Enforced across every file |
| **Axel / Edgi Axel / Axel Zeed** | **Excluded** | Zero appearance, stand-in, or reader avatar |
| Sacred Timeline Leakage | **None** | Zero Mizuno tree, Fukuoka mansion, 2026 ages, or sibling pairs |
| Forced `12`/`13` Plot Mechanics | **None** | 3 local Jaegers (+1 allied ref), 5 evac routes, 8 PMDD blocs, 4 shelters, 16 offshore buoys |

---

## 4. Setting & Timeline

- **Primary Theater:** **Kuroshima Bay** (fictional Japanese Pacific coastal region): horseshoe deepwater bay opening SE to the Pacific; **7.4 km mouth ("Kuroshima Gate")** over a **38 m rocky basalt sill**; **Kuroshio Fracture (Breach)** ~420 km SE at **~6,800 m depth**. Thirteen coherent geographic zones mapped in `WORLDBUILDING.md` §2 (City + 18 m seawall, Commercial Harbor/Mooring 4, Matsunami District, Shin-Hamada Industrial, PMDD Complex on Cape Kuroshima, KMRI "Tidehouse", Oki-Hama Salvage Flats, 5 Evac Routes + Shelters S-1–S-4, Relay Nine on Takadake Hill, Red Wharf 2036 Exclusion Zone, Buoy Net Alpha, Maritime Channels, Secondary Settlements Otsu/Nagasato/Kamo Flats).
- **Historical Chronology (`2029–2042`):** Matches Prompt §5.2 exactly (2029 First Emergence at fictional Port Arisawa; 2030 Conventional War & single failed Ogasawara-East nuclear strike → Non-Nuclear Pacific Protocol; 2031–2033 PMDD Treaty & Mark-I development; 2034–2038 Jaeger Era incl. 2036 Cape Takanami Battle; 2039–2042 Seawall, Shelters, Salvage Act & black markets).
- **Main Story Chronology:** **`2044-10-12` (Wed) through `2045-04-12` (Wed)** — exact 6-month span from autumn squall opening to spring epilogue. All weekdays verified programmatically in `TIMELINE.md`.
- **Peak Action Timeline Discipline:** Act IV main operation (`Ch. 28–34`) runs across **one winter operational day (`2045-01-10`, Tue, `04:30–23:55`)**; peak combat Drift lasts **`~6.5 hours`** (`17:15–23:55`), intentionally pushing past the established **4-hour safe ceiling** to create earned nosebleeds, lag, and permanent pilot grounding without violating internal physiology!
- **Draft Timeline Ledger:** Complete scene-dated table in [`TIMELINE.md`](./TIMELINE.md).

---

## 5. Character & Relationship Configuration

Full dossiers in [`CHARACTERS.md`](./CHARACTERS.md).

### 5.1 Retained / Modified / Discarded (`yuu-household` → AU)
- **Retained:** 13 given names, recognizable core personalities/temperaments, `she/her` pronoun baseline for all 13 (incl. **Yuusei** & **Langley Verica**).
- **Modified:** Aged up from 2026 (`18–21`) to **28–39** in October 2044 to credibly support senior careers, naval service, tug captaincy, business ownership, and diplomatic postings.
- **Discarded:** All Sacred Timeline legal surnames (`Kanzaki`, `Fujimoto`, `Minase`, `Tachibana`, `Kurose`, `Shiraishi`) replaced with **13 distinct independent AU surnames** (no implied sibling pairs); zero Mizuno family tree; zero Fukuoka mansion; zero shared living; zero *Yuu-kai* identity; **Langley Verica's droid/AI/cat-ear design completely discarded (`human-au`)**; Axel permanently excluded.

### 5.2 Thirteen Principal Characters (Summary)
| # | AU Full Name | Age | Role | POV Tier (Ch. Count) |
|---|---|---:|---|---|
| 01 | **Morita Yuuna** | 34 | Senior heavy recovery contractor (*Morita Heavy Rigging*) | Primary (`9`) |
| 02 | **Hayashi Yuuri** | 29 | Emergency medical triage lead (*Shelter S-2* / Disaster Medical Network) | Primary (`8`) |
| 03 | **Asano Yuuka** | 39 | Senior Regional Defense Administrator (Prefecture) | Primary (`11`) |
| 04 | **Hasegawa Yuuki** | 28 | Corner shop owner (*Hasegawa Parcel & Print*, Matsunami) | Secondary (`6`) |
| 05 | **Nishimura Yuura** | 30 | Independent journalist (*Bayline Dispatch*) | Secondary (`6`) |
| 06 | **Kojima Yuumi** | 33 | Senior Technical Procurement & QA Officer (PMDD) | Secondary (`5`) |
| 07 | **Ohno Yuusei** | 31 | Regional Logistics Coordinator (PMDD Complex) | Secondary (`7`) |
| 08 | **Matsuda Yuuko** | 35 | Senior Kaiju Intelligence Analyst (PMDD Threat Cell) | Primary (`10`) |
| 09 | **Tanabe Yuume** | 32 | Owner, *Tanabe Coastal Recovery* (bio-salvage + gray-market tie) | Primary (`8`) |
| 10 | **Ueda Yuusha** | 32 | Commercial harbor tugboat captain (*M/V Kuro-Maru*) | Secondary (`5`) |
| 11 | **Sakamoto Yuurei** | 38 | Senior Diplomatic Liaison (PMDD East Asia Secretariat) | Secondary (`5`) |
| 12 | **Watanabe Yuunagi** | 33 | Senior Marine Biologist (KMRI "Tidehouse") | Secondary (`7`) |
| 13 | **Langley Verica** *(Human)* | 34 | Lead Regional Emergency Comms (*Relay Nine*, ex-JMSDF signals PO) | Primary (`9`) |

### 5.3 Original Jaeger Pilot Ensemble (Independent Supporting Protagonists)
- **Pair A (`KB-02 Iron Breakwater`):** **Kenji Takahashi** (M, 36, JPN, ex-sub ballast eng; `5` POV) & **Elena Navarro** (F, 31, PHL/ESP, ex-salvage diver; `4` POV).
- **Pair B (`KB-04 Pelagic Lance`):** **Soraia Mendes** (F, 27, BRA, ex-aviation test pilot; `4` POV) & **David Okafor** (M, 29, GBR/NGA, ex-Royal Navy sonar; `2` POV).
- **Pair C (`KB-05 Gray Cormorant`):** **Hana Park** (F, 26, KOR, ex-ROK artillery FDC; `3` POV) & **Tomás Reyes** (M, 33, MEX/USA, veteran rig tester; `2` POV).
- **POV Share Audit:** `96` principal/civilian/institutional POV segments (`~83%`) vs. `20` pilot POV segments (`~17%`).

---

## 6. Worldbuilding Requirements

Detailed in [`WORLDBUILDING.md`](./WORLDBUILDING.md):
- **PMDD & Conventional Forces:** 8 signatory blocs with sovereign vetoes; destroyers, submarines, Coast Guard, patrol aircraft, fighters, coastal artillery, engineers, medevac, and signal corps remain essential across all 4 acts.
- **Jaeger Fleet & 2013 Physical Philosophy:** 3 Kuroshima-based hulls (`KB-02` Mark-III 74 m / ~7,900 t; `KB-04` Mark-IV 78 m / ~6,800 t; `KB-05` Mark-IV non-nuclear diesel-hybrid 71 m / ~8,400 t) + 1 allied remote ref (`KS-01 Kure Vigil`). Barge/crawler-gantry deployment, hybrid hydraulic-electromechanical inertia, coolant steam, recoil bracing, NDT refits lasting weeks.
- **Real-World vs. Fictional Separation:** Explicitly marks cellular titanium-ceramic composite mass (~6,800–8,400 t vs. 30,000–50,000+ t solid steel), dual-pilot neural Drift mechanics, and the extradimensional Kuroshio Fracture as **fictional near-future concepts**, never presenting them as real-world engineering facts.
- **Drift Operational Limits:** 9–14 mo pairing training; 4-hour combat redline; mandatory 36-hour recovery; involuntary sensory bleed only (no magical mind-reading).
- **Kaiju Extradimensional Biology:** Pressure/thermal gradient emergence valve; copper-iron pigment & caustic ammonia-buffered ichor; silica-keratin dorsal plates; **dual-stage pressure-compensation ballast sac** (core Act III–IV discovery); **vestibular mineral nodules**; finite cyclic hydrothermal pulse enabling honest post-Jan 2045 low-flux dormancy (zero nuke magic).
- **Salvage Economy (6 Tiers):** PMDD authorized recovery, licensed commercial salvage, independent scavenging, illegal trafficking, scientific procurement, black-market distribution — directly tied to the intact K09 organ specimen needed to calibrate the Act IV countermeasure.
- **Civilian Adaptation:** Permanent 3-tier sirens, 5 evac corridors, capped catastrophe insurance pool, reconstruction contracting, prefab housing, disaster tourism, normalized routines, and community refusal to abandon homes.
- **`UNRESOLVED` Sacred Timeline Respect:** Zero canon-pack files altered; zero unresolved Sacred Timeline fields touched.

---

## 7. Supplied Chapter-by-Chapter Outline (Expanded Executable Production Entries)

*Preserves every chapter title, act placement, progression, and intended outcome from Prompt §8. Each entry provides all 14 mandatory fields.*

---

### ACT I — THE WORLD THAT LEARNED TO LIVE WITH MONSTERS
*(Batch One · Ch. 01–09 · Calibrated Center: ~20,775 words)*

#### Chapter 01 — The Weight of Giants
- **Date / Time:** `2044-10-12` (Wed), `19:40–23:15`
- **Location:** Takadake Hill (*Relay Nine*), Kuroshima Gate outer channel, `KB-02` cockpit, Matsunami District
- **Principal Cast:** Langley Verica, Kenji Takahashi, Elena Navarro (non-POV), Hasegawa Yuuki, Capt. Daisuke Mori, Adm. Fujikawa (radio)
- **Viewpoint(s):** Langley → Kenji Takahashi → Yuuki *(3 POV)*
- **Narrative Purpose:** Open mid-emergency with an active Grade II Kaiju incident (`2044-K09`, *SHIO-GAKE*). Establish physical scale, complex combined-arms deployment, and civilian adaptation without frontloading 15 years of history.
- **Ease In:** Autumn squall rattling Relay Nine's shutters as Buoy Net Alpha flags an anomalous thermal/acoustic ping already past the outer warning buoy; Langley triggers Crimson Landfall sirens while logging a frustrating battery-voltage dip.
- **Develop:** (1) Parallel harbor picket destroyers firing star-shells & depth sweeps while Coast Guard clears shipping lanes; (2) `KB-02 Iron Breakwater` hauled out by crawler barge, heavy wading into the Gate (immense wake, hydraulic groan, steam venting), clashing with `SHIO-GAKE` — slow turns, missed shove shearing breakwater lip, captive-bolt rams killing it near Cape Kuroshima shoal; (3) Yuuki watching distant strobe lightning and water vibration rattle copy-machine glass while guiding an elderly neighbor down to the Matsunami muster lane with dry calm.
- **Character Development:** Introduces Langley's cynical professionalism & human hearing fatigue, Kenji's scarred cautious brawling, and Yuuki's deadpan composure inside normalized danger.
- **Worldbuilding:** 3-tier sirens, barge-to-wade deployment, combined naval/Coast Guard screening, 18 m seawall, normalized civilian go-bag routine.
- **Reader Attention Details:** `CLU-001` (`K09` arrives 18 hrs off expected thermal pulse & skirts Buoy #7); `CLU-015` (depth sounder remark on the 38 m basalt sill).
- **Ease Out:** Sirens shift down to Amber hold; `KB-02` kneels steaming in shallow black surf while tugs converge and Matsunami streets echo with wet umbrella traffic. Implications linger: K09 shouldn't have drifted past Buoy #7 silent.
- **Relative Length:** Substantial (`2,600–3,100 w`, mid `2,850 w`, ~11–15 min).
- **Contribution:** Hooks reader immediately with visceral 2013-scale weight, grounds civilian + comms + cockpit triangle, and plants Act I's opening anomaly.

#### Chapter 02 — After the Sirens
- **Date / Time:** `2044-10-13` (Thu), `06:15–15:30`
- **Location:** Shelter S-2, East Quay / damaged breakwater shoulder, Shin-Hamada staging yard
- **Principal Cast:** Hayashi Yuuri, Morita Yuuna, Dr. Makoto Shimada, Kayo Sugimoto, harbor civil inspectors
- **Viewpoint(s):** Yuuri → Yuuna *(2 POV)*
- **Narrative Purpose:** Show the unglamorous human and industrial aftermath; prove survival does not snap the city back to normal.
- **Ease In:** Dawn at Shelter S-2 smelling of wet vinyl mats, damp wool, and cold miso packets as Yuuri quietly counts asthma inhalers and checks an anxious child's bruising from the stair crush.
- **Develop:** (1) Yuuri runs triage for secondary injuries (sprained hips, panic tachycardia, missed dialysis), silently absorbing tension when a city clerk downplays shelter crowding as "minor disruption"; (2) Cut to East Quay: Yuuna's *Morita Heavy Rigging* crew uses crawler cranes and acetylene torches to pry crumpled breakwater railings off a crushed workboat, cutting access routes so tugs can tow K09's carcass off the shipping channel; friction with an officious PMDD damage appraiser calling the buckled wharf "negligible loss."
- **Character Development:** Establishes Yuuri's quiet, sharp-eyed compassion beneath stammering nervousness, and Yuuna's loud protective loyalty to her crew and blunt contempt for sanitized reports.
- **Worldbuilding:** Shelter logistics, secondary evacuation injury costs, industrial recovery contracts, gap between official press briefings and wet-concrete reality.
- **Reader Attention Details:** `CLU-002` (dense glittering mineral nodules lodged inside K09's damaged gill cavity glimpsed during rigging strap-up).
- **Ease Out:** Afternoon drizzle; Yuuna notices Yuuri's shivering hands waiting at the quay bus stop, brusquely tosses her a spare thermos and heat pack, and drives back toward the yard.
- **Relative Length:** Standard to substantial (`2,000–2,450 w`, mid `2,225 w`, ~9–12 min).
- **Contribution:** Locks in the human/industrial fallout rhythm and pairs Yuuri and Yuuna organically without forced friendship.

#### Chapter 03 — The Machine That Cannot Walk Alone
- **Date / Time:** `2044-10-14` (Fri), `07:00–18:00`
- **Location:** PMDD Kuroshima Operations Complex (Bays 1–3, Railhead, Sync Deck)
- **Principal Cast:** Ohno Yuusei, Kojima Yuumi, Hana Park, Tomás Reyes (non-POV), Chief Mechanic Rina Endo, Kenji (brief)
- **Viewpoint(s):** Yuusei → Yuumi → Hana Park *(3 POV)*
- **Narrative Purpose:** Reveal the immense logistical, QA, and engineering ecosystem behind every hour of Jaeger combat; introduce `KB-05` & Pair C.
- **Ease In:** 07:00 railhead whistle; Yuusei drinking her third cold black coffee while juggling flatcar crane arrivals, coolant tanker deficits, and Bay 2's 14-day `KB-02` NDT weld schedule.
- **Develop:** (1) Yuusei tours Bay 2's scaffolding showing cracked armor plates, scorched hydraulic lines, and exhausted riggers swapping bolts; (2) Yuumi inspects incoming actuator valves in Bay 3 (`KB-05 Gray Cormorant`, diesel-turbine non-nuclear hull) with calibrated calipers, rejecting a sloppy shipping seal and spotting subtle paperwork discrepancy; (3) Hana and Tomás run dry-load silt-pad recoil checks — Hana desperately wants `KB-05` certified so detractors stop calling it a political white elephant, Tomás quietly backs Yuumi's caution.
- **Character Development:** Establishes Yuusei's relentless workaholic output (and fatigue blind spot), Yuumi's exacting integrity behind icy poise, and Hana's hungry precision balanced by Tomás's veteran skepticism.
- **Worldbuilding:** Non-nuclear political compromise (`KB-05` fuel-hose limits), drydock turnaround realism, railhead logistics, NDT testing.
- **Reader Attention Details:** `CLU-003` (`Batch V-4` actuator valve burr & stamp mismatch on *Shinko Heavy Alloys* sheet); `CLU-011` (chalk mark flagging hairline hip/knee mounting-pin fatigue on `KB-02`).
- **Ease Out:** Evening lamps flicker over three immobile giants in Bays 1–3; Yuusei schedules a midnight tanker unload; Yuumi locks the disputed valve manifest into her red folder.
- **Relative Length:** Substantial (`2,300–2,750 w`, mid `2,525 w`, ~10–13 min).
- **Contribution:** Cements 2013-era mechanical credibility and seeds both `KB-05` and `KB-02` technical vulnerabilities for Acts II–IV.

#### Chapter 04 — What the Dead Are Worth
- **Date / Time:** `2044-10-15` (Sat), `05:30–14:20`
- **Location:** Oki-Hama Salvage Flats (licensed negative-pressure shed & PMDD Quarantine Pad)
- **Principal Cast:** Tanabe Yuume, Morita Yuuna, Tetsuo Nomura, Ryoji Kida (brief wharf visit)
- **Viewpoint(s):** Yuume → Yuuna *(2 POV)*
- **Narrative Purpose:** Build the legal & illegal Kaiju salvage economy and show real biological hazard handling.
- **Ease In:** Pre-dawn ammonia-scrubber hum at *Tanabe Coastal Recovery*; Yuume tallying razor-thin margins after crane rental, decontamination fees, and overdue boat-note interest.
- **Develop:** (1) Yuuna's crew helps hoist graded carapace slabs onto acid-neutralization trays; workers suit up in rubberized respiratory gear, showing caustic vapor burns on old canvas tarps (not scrap metal!); (2) Broker Ryoji Kida casually stops by the fence hinting at cash payouts for "unclassified inner glands"; Yuume snaps defensively to keep him off-lot yet quietly hides a crew medical invoice she cannot pay cleanly; (3) Off-shift friction between Yuume's penny-pinching bluster and Yuuna's refusal to cut harness safety corners.
- **Character Development:** Reveals Yuume's tough tsundere armor protecting genuine care for broke ex-fishermen like Tetsuo Nomura; deepens Yuuna's practical code.
- **Worldbuilding:** `Kaiju Tissue Recovery Act (2040)`, 6 salvage channels, respiratory/acid hazards of ammonia-buffered ichor, economic squeeze driving gray markets.
- **Reader Attention Details:** `CLU-002` (mineral nodules logged casually as "Grade-B ballast rock"); `CLU-004` (`Drum #14` off-balance weight sheet & late-night handoff logged as "ruptured/lost at sea").
- **Ease Out:** Gate locks shut; Yuume watches a dark refrigerated van pull onto the outer road past Customs Bay B without flagging an inspection, then stares hard at her cashbook.
- **Relative Length:** Standard (`1,800–2,150 w`, mid `1,975 w`, ~8–10 min).
- **Contribution:** Grounds the war's economic bloodstream and sets up Act II's contamination crisis and Act III's strategic salvage discovery.

#### Chapter 05 — A City Under Warning
- **Date / Time:** `2044-10-16` (Sun), `09:00–20:30`
- **Location:** Matsunami District (*Hasegawa Parcel & Print*), lower shopping arcade (*Bayline Dispatch* office)
- **Principal Cast:** Hasegawa Yuuki, Nishimura Yuura, Kayo Sugimoto, neighborhood regulars
- **Viewpoint(s):** Yuuki → Yuura *(2 POV)*
- **Narrative Purpose:** Anchor ordinary coastal civilian life — humor, inertia, insurance headaches, media survival, and contrasting relationships with danger.
- **Ease In:** Yuuki sliding her shop shutter halfway up at 09:00, drinking room-temp water beside a humming copy machine and a simple alert script on her battered PC screen displaying tide + siren status.
- **Develop:** (1) Normal Sunday parade: high-schoolers trading Kaiju-decal umbrellas, Kayo Sugimoto arguing with a Mutual Catastrophe Pool adjuster over cracked plaster classified as "pre-existing subsidence," out-of-town disaster tourists asking where to photograph `KB-02`'s wake; (2) Yuura bursts in hunting quotes for a piece on seawall reconstruction contractors and peppering deadpan Yuuki with rapid questions; (3) Yuura interviews shopkeepers & dock commuters, contrasting hardened locals who barely flinch at Amber tests with a terrified relocated mother counting ferry times inland.
- **Character Development:** Establishes Yuuki's dry observant warmth under lazy minimalism and Yuura's kinetic curiosity paired with newsroom financial stress.
- **Worldbuilding:** Capped insurance claims, school alert drills, disaster tourism, normalized urban economy alongside fear, independent local journalism struggling to survive.
- **Reader Attention Details:** `CLU-018` (Yuuki's salvaged desktop UPS battery + laminated paper Matsunami locker/route map built because she hates dead phones).
- **Ease Out:** Dusk neon flickers along the arcade; Yuura sends her clean Sunday column to print while Yuuki pulls down the shutter, pauses to re-tape a peeling evacuation arrow on her glass door, and locks up.
- **Relative Length:** Standard (`1,800–2,150 w`, mid `1,975 w`, ~8–10 min).
- **Contribution:** Guarantees civilian life feels genuinely worth defending rather than abstract population counts on a tactical screen.

#### Chapter 06 — The People Behind the Map
- **Date / Time:** `2044-10-17` (Mon), `08:30–19:00`
- **Location:** Kuroshima City Hall Annex, PMDD Joint Conference Room, *Relay Nine* bunker
- **Principal Cast:** Asano Yuuka, Sakamoto Yuurei, Langley Verica, Rear Adm. Fujikawa, Henrik Lindholm (video)
- **Viewpoint(s):** Yuuka → Yuurei → Langley *(3 POV)*
- **Narrative Purpose:** Establish regional administration, 8-bloc international friction, institutional limits, and civil-military communications infrastructure.
- **Ease In:** Crisp Monday morning briefing room: Yuuka smoothing over friction between prefecture bus directors and PMDD admirals over Thursday's harbor lane closure before Yuurei arrives quietly with a vintage lacquered folio.
- **Develop:** (1) Budget & basing standoff: European/contributor rep Lindholm presses for faster `KB-05` certification and trimming coastal standby subsidies; Yuurei navigates deftly using exact dates from 2039 treaty addendums to buy Kuroshima one more quarter without promising anything she cannot deliver; (2) Yuuka drives up Takadake Hill afterward for an unvarnished check-in with Langley, who refuses sugarcoating and shows corroded battery cells plus the single-path fiber trunk running down the west ravine.
- **Character Development:** Reveals Yuuka's exhausting burden of composure, Yuurei's surgical polite leverage, and Langley's protective skepticism behind crisp sarcasm.
- **Worldbuilding:** 8-bloc PMDD governance, sovereign vetoes, contributor fatigue, real vulnerabilities in municipal warning infrastructure.
- **Reader Attention Details:** `CLU-005` (corroded *Relay Nine* battery bank + unfunded redundancy memo rejected by Tokyo finance).
- **Ease Out:** Night lights spread across Kuroshima Bay beneath Takadake ridge; Yuuka authorizes emergency stopgap diesel fuel reserves out of her discretionary budget — knowing it buys weeks, not safety.
- **Relative Length:** Substantial (`2,300–2,750 w`, mid `2,525 w`, ~10–13 min).
- **Contribution:** Sets the political/institutional ceiling that constrains every operational choice in Acts II–IV.

#### Chapter 07 — Beneath the Waterline
- **Date / Time:** `2044-10-18` (Tue), `06:45–17:30`
- **Location:** KMRI "Tidehouse" cliffside labs, offshore buoy-tender pier, wet-sample bay
- **Principal Cast:** Watanabe Yuunagi, Matsuda Yuuko, Ueda Yuusha (brief tender offload)
- **Viewpoint(s):** Yuunagi → Yuuko *(2 POV)*
- **Narrative Purpose:** Introduce the scientific & environmental backbone: marine ecology, Breach context, Kaiju classification, and early abnormal readings.
- **Ease In:** Crisp salt wind off the eastern headland; Yuunagi hauling chilled water-column cores off a sampling boat while checking dead benthic crabs lined in stainless trays — fish kill dated *days before* K09 crossed the shelf.
- **Develop:** (1) Yuuko visits with thick tablet printouts and pushes up imaginary glasses while dissecting K09's stomach gravel & mineral nodule fragments (excited over-explanation checked gently by Yuunagi's warm patience); (2) Establish coherent speculative biology (copper-iron blood pigment, ammonia-buffered ichor, silica-keratin laminations, hydrothermal Breach gradients) in crisp contextual beats without lecture walls; (3) Both compare dissolved sulfide spike charts against the 2036 and 2040 logs — something in the deep current moved *ahead* of K09.
- **Character Development:** Establishes Yuunagi's quiet warmth + deep ecological ethics and Yuuko's infectious intellectual pride (plus subtle vulnerability when data stays messy).
- **Worldbuilding:** Extradimensional Breach physics/biology, Grade I–V taxonomy, long-term environmental contamination tracking, KMRI's underfunded collaboration with PMDD.
- **Reader Attention Details:** `CLU-002` (mineral nodule acoustic test hint); `CLU-006` (reversed timeline of benthic fish kill); `CLU-017` (asymmetric thermal-pressure curve in deep historical logs).
- **Ease Out:** Evening tide darkening below the cliff window; Yuuko volunteers to run a full weekend cross-correlation across Buoy Net Alpha archives instead of logging the anomalies as seasonal drift.
- **Relative Length:** Standard to substantial (`2,000–2,400 w`, mid `2,200 w`, ~9–11 min).
- **Contribution:** Seeds the biological rules and deep-trench evidence that govern Act III's discovery and Act IV's honest closure.

#### Chapter 08 — The People Who Go Back
- **Date / Time:** `2044-10-20` (Thu), `08:00–18:45`
- **Location:** Nagasato Fishing Village (11 km SW), Commercial Harbor Mooring 4, Kamo Prefab Flats
- **Principal Cast:** Ueda Yuusha, Hayashi Yuuri, Asano Yuuka, Elder Shuzo Hara
- **Viewpoint(s):** Yuusha → Yuuri → Yuuka *(3 POV)*
- **Narrative Purpose:** Show why coastal residents refuse to abandon threatened districts and weave maritime working life directly into the story.
- **Ease In:** Morning diesel smoke and gull cries at Mooring 4; Yuusha checking deck tow-lines while trading half-joking banter over a battered acoustic depth sounder and stashing her bass guitar case inside the wheelhouse locker.
- **Develop:** (1) Yuusha runs supplies south to Nagasato Cove inside the advisory fringe — sees nets drying, patched roofs, Shuzo Hara repairing a timber skiff; (2) Yuuri arrives with mobile blood-pressure clinic at the village hall alongside Yuuka assessing relocation incentives; tension over why elderly fishers reject cramped inland prefab units (`Kamo Flats`) where rent eats savings and the sea disappears; (3) Yuusha shows quiet perception beneath carefree swagger, naming what officials skip — leaving the cove means losing livelihood and identity, not just square meters.
- **Character Development:** Grounds Yuusha's harbor roots & lingering 2036 drink-to-forget shadow, tests Yuuri's empathy beyond anxious nodding, and forces Yuuka to see real faces behind evacuation compliance charts.
- **Worldbuilding:** Secondary settlements, fishing/shipping economics, prefab housing inequality, prolonged-disaster adaptation psychology.
- **Reader Attention Details:** `CLU-016` (Yuusha's patched brass connector, heavy tow winch specs, and bay depth-sounder logbook).
- **Ease Out:** Dusk harbor bells; Yuusha cracks a cheap can after mooring while Yuuka drives back past empty seaside storefronts feeling the true cost of every red-line map.
- **Relative Length:** Standard (`1,800–2,150 w`, mid `1,975 w`, ~8–10 min).
- **Contribution:** Broadens geographic texture beyond the base and sets up Act III's "The Ones Who Stay" emotional payoff.

#### Chapter 09 — An Uneasy Pattern
- **Date / Time:** `2044-10-22` (Sat), `13:00–22:00`
- **Location:** PMDD Threat Assessment Cell, City Hall briefing room
- **Principal Cast:** Matsuda Yuuko, Watanabe Yuunagi, Asano Yuuka, Rear Adm. Fujikawa, Ohno Yuusei (brief)
- **Viewpoint(s):** Yuuko → Yuunagi → Yuuka *(3 POV)*
- **Narrative Purpose:** Close Act I with mounting unease, ambiguous evidence, legitimate analytical disagreement, and a consequential posture decision.
- **Ease In:** Dim Saturday hydrophone bay at PMDD Threat Cell; Yuuko replaying faint sub-acoustic rhythmic pulses stripped from Buoy Net Alpha noise floor between August and October.
- **Develop:** (1) Yuuko presents both anomalies (echo-beats + K09 offset) AND her prized **2041 *Poisson* interval model**, which calculates the next emergence window around **`Dec 26`** (~75 days post-K09) — openly reassuring Fujikawa that probability says Kuroshima still has ~9 weeks; (2) Yuunagi pushes back politely but sharply: living sulfide spikes and reversed fish kills do not obey smooth averages; (3) Yuuka weighs funding political backlash against premature alert fatigue, opting for *quiet* heightened telemetry rather than citywide lockdown.
- **Character Development:** Highlights Yuuko's intellectual pride blind spot (trusting neat curves over ecological noise), Yuunagi's calm spine, and Yuuka's pragmatic caution under uncertainty.
- **Worldbuilding:** Operational threat assessment under incomplete data, alert-fatigue governance risk.
- **Reader Attention Details:** `CLU-007` (Yuuko's `Dec 26` *Poisson* confidence band — fatal miscalculation!); `CLU-008` (sub-acoustic echo-beats between emergences).
- **Ease Out:** Rain tapping dark briefing glass; night watchman logs Buoy #11 momentarily dropping thermal clarity before resuming. End of Act I — quiet dread replaces routine calm.
- **Relative Length:** Substantial (`2,300–2,750 w`, mid `2,525 w`, ~10–13 min).
- **Contribution:** Bridges seamlessly into Act II with zero forced cliffhanger while arming `CLU-007` for Ch. 13's shock.

---

### ACT II — THE COST OF DEFENSE
*(Batch One · Ch. 10–18 · Calibrated Center: ~22,275 words)*

#### Chapter 10 — Readiness
- **Date / Time:** `2044-10-28` (Fri), `06:00–19:30`
- **Location:** PMDD Complex (Drydock Bays 1–2, Sync Deck, Pilot Medical Annex)
- **Principal Cast:** Ohno Yuusei, Kojima Yuumi, Elena Navarro, Kenji Takahashi, Soraia Mendes, David Okafor
- **Viewpoint(s):** Yuusei → Yuumi → Elena Navarro *(3 POV)*
- **Narrative Purpose:** Bring `KB-02` out of 14-day repair and `KB-04` back from overhaul; establish Drift physiology, psychological strain, and rising pilot rivalry.
- **Ease In:** Wet morning gantry pull as `KB-04 Pelagic Lance` rolls into Bay 1 beside freshly patched `KB-02`, Yuusei running on 2 hours sleep clearing tanker schedules with crisp efficiency.
- **Develop:** (1) Readiness inspections: Yuumi flags marginal corrosion gaskets on `KB-04` while approving conditional harbor-trial status; (2) Sync Deck test drop — Soraia's textbook aggression clashes with Kenji's rough brawling feedback during debrief, establishing their rivalry without cartoon hostility; (3) Elena experiences brief phantom nausea/headache after sync unplug, hides migraine blister pack inside her locker before the flight nurse arrives.
- **Character Development:** Humanizes the pilots beyond cockpits; shows Elena's fierce silent protectiveness over Kenji and Yuusei's growing exhaustion.
- **Worldbuilding:** Drift 4-hour redline, 36-hour recovery mandate, 9–14 mo pairing rule, maintenance-to-combat hour ratio.
- **Reader Attention Details:** `CLU-009` (Elena's hidden migraine blister); `CLU-011` (`KB-02` hip/knee chalk note carried over without full replacement).
- **Ease Out:** Quiet barracks hallway; Yuusei drops a bad dad joke to tired riggers before answering a late dispatch alert about `KB-05` valve paperwork.
- **Relative Length:** Standard (`1,850–2,200 w`, mid `2,025 w`, ~8–10 min).
- **Contribution:** Establishes baseline readiness & human fragility right before Act II's escalations strike.

#### Chapter 11 — The Price of Safety
- **Date / Time:** `2044-11-02` (Wed), `09:30–20:00`
- **Location:** Prefecture Conference Annex, Tokyo secure video link, Oki-Hama licensing office
- **Principal Cast:** Asano Yuuka, Sakamoto Yuurei, Tanabe Yuume, Wataru Aoki (*Shinko Heavy Alloys*), Henrik Lindholm
- **Viewpoint(s):** Yuuka → Yuurei → Yuume *(3 POV)*
- **Narrative Purpose:** Dramatize the political economy of prolonged war — contractors, budget politics, salvage permits, and real trade-offs (no cartoon villains).
- **Ease In:** Yuuka balancing seawall contractor bids against shelter heating shortfalls while *Shinko Heavy Alloys* rep Wataru Aoki argues an expedited waiver on `Batch V-4` saves 8 weeks of downtime and millions in penalties.
- **Develop:** (1) Yuurei frames the treaty optics calmly — stalling `KB-05` risks contributor bloc withdrawal; inside her folio she quietly notes an unmarked ministry fallback memo; (2) Oki-Hama hearing: Yuume fights a sharp compliance surcharge increase that threatens to bankrupt *Tanabe Coastal Recovery*, trading blunt words with regulators while secretly terrified her divers will starve or turn reckless; (3) Nuanced motives throughout — Aoki fears factory layoffs, Lindholm fears taxpayer revolts, Yuuka fears winter shelter blackouts.
- **Character Development:** Exposes Yuurei's controlled access to darker state contingencies, tests Yuuka's refusal to sign blindly, and traps Yuume tighter between debt and law.
- **Worldbuilding:** Reconstruction procurement, salvage royalty structure, contributor-nation cost politics.
- **Reader Attention Details:** `CLU-003` (`Batch V-4` waiver pushed hard); `CLU-012` (pale blue tab marking ministry "Bay-Retreat Contingency" memo in Yuurei's folio).
- **Ease Out:** Evening streetlamps glowing in drizzle; Yuume refuses a drink invitation, pockets her overdue bank notice, and returns Ryoji Kida's missed call.
- **Relative Length:** Substantial (`2,250–2,700 w`, mid `2,475 w`, ~10–12 min).
- **Contribution:** Locks in the moral/financial pressures driving both `Ch. 12` smuggling and `Ch. 17` hardware failure.

#### Chapter 12 — Black Water
- **Date / Time:** `2044-11-06` (Sun night) → `2044-11-07` (Mon `03:30`)
- **Location:** Red Wharf (2036 Cape Takanami Exclusion Zone), Oki-Hama cold-storage back shed
- **Principal Cast:** Tanabe Yuume, Morita Yuuna, Nishimura Yuura, Ryoji Kida, Tetsuo Nomura
- **Viewpoint(s):** Yuume → Yuuna → Yuura *(3 POV)*
- **Narrative Purpose:** Confront the illegal, lethal edge of Kaiju salvage — biological hazards and gray-market entanglement made visceral.
- **Ease In:** Midnight ebb tide under fog at Red Wharf; Yuume's rusted work skiff gliding past peeling hazard placards to retrieve storm-washed carcass fragments before black-market opportunists strip them blind.
- **Develop:** (1) Kida's independent runners breach containment first, hacking open an unsealed refrigerated drum holding an **intact amber-veined K09 tissue box** — valve ruptures, spraying acidic ammonia-buffered vapor across concrete; **Tetsuo Nomura** dives back to pull a panicked kid clear and catches severe splash/fume exposure; (2) Yuuna arrives late with recovery winches after an anonymous site ping, pulling Nomura out onto wet gravel and tearing fiercely into Yuume over letting Kida touch her docks; (3) Yuura watches from a seawall ridge telephoto perch, catching plates/smoke but missing the intact organ identity — realizes this story is bigger than petty scrap theft.
- **Character Development:** Shatters Yuume's defensive rationalization ("we just move scraps to pay rent"); exposes fierce protective streaks in both Yuuna and Yuume; sets Yuura tracking manifests carefully.
- **Worldbuilding:** Red Wharf danger, caustic ammonia-buffered ichor toxicology, black-market cold-chain smuggling.
- **Reader Attention Details:** `CLU-004` / `CLU-010` (Kida moves **intact K09 organ box** away inside mislabeled container van; Nomura exposure establishes human stakes).
- **Ease Out:** 03:30 emergency rinse station behind Oki-Hama; Yuume hides trembling hands inside her vest while waiting for an ambulance she dreads explaining to Customs.
- **Relative Length:** Standard to substantial (`2,050–2,500 w`, mid `2,275 w`, ~9–11 min).
- **Contribution:** Directly triggers Yuume's conscience arc and threads the intact specimen toward Ch. 24.

#### Chapter 13 — Contact
- **Date / Time:** `2044-11-11` (Fri), `16:20–21:40`
- **Location:** Buoy Net Alpha telemetry room, Relay Nine, `KB-04` & `KB-02` cockpits, Kuroshima Gate
- **Principal Cast:** Matsuda Yuuko, Langley Verica, Soraia Mendes, David Okafor, Kenji Takahashi, Elena Navarro, Adm. Fujikawa
- **Viewpoint(s):** Yuuko → Langley → Soraia Mendes → Kenji Takahashi *(4 POV)*
- **Narrative Purpose:** Escalate with a **Grade III Kaiju (`2044-K10`, *KAZE-NE*)** arriving **30 days after K09 (45 days early!)**, shattering Yuuko's *Poisson* forecast and exposing existing doctrine limits.
- **Ease In:** Late Friday stormfront; Yuuko's alarm chimes on a dark-water acoustic signature *already inside* Buoy Net Alpha's active ring — bypassing active sonar sweeps by hugging seabed thermal shadow!
- **Develop:** (1) Relay Nine scrambles sirens & rail-halt orders while Langley wrestles jammed digital cell handoffs; (2) Dual deployment: `KB-04` intercepts first using textbook flank speed/harpoon anchor — `K10` violently rips the cable loose, smashing `KB-04` against outer breakwater pilings (**leg actuator crack**, brief **Drift fracture** shaking Soraia & David); (3) `KB-02` wades in late to drag `K10` away from Shin-Hamada fuel tanks, taking heavy armor battering alongside frantic naval destroyer shellfire/torpedo curtains until `K10` breaks down injured off the western reef.
- **Character Development:** Humiliates Yuuko's analytical certainty in real time; punctures Soraia's textbook arrogance; forces Kenji to absorb brutal physical impact buying time.
- **Worldbuilding:** Grade III durability/mass, sonar-shadow approach, real limits of harpoons & conventional destroyers near populated harbor walls, tactical Drift fracture.
- **Reader Attention Details:** `CLU-007` (**shattered — 45 days early!**); `CLU-008` (echo-beat spike immediately preceding contact).
- **Ease Out:** Smoke, ruptured oil slicks, and flaring searchlights across the shattered western wharf; Fujikawa orders quiet fleet alert while Yuuko stares silently at her dead graph on the screen.
- **Relative Length:** Substantial (`2,650–3,150 w`, mid `2,900 w`, ~11–14 min).
- **Contribution:** Turns Act II's pressure dial from institutional friction into active survival crisis.

#### Chapter 14 — The Cost of Impact
- **Date / Time:** `2044-11-12` (Sat), `04:00–17:00`
- **Location:** Kuroshima General Emergency Annex, Shelter S-2, East Quay, Oki-Hama sealed shed
- **Principal Cast:** Hayashi Yuuri, Morita Yuuna, David Okafor, Tanabe Yuume, Dr. Shimada
- **Viewpoint(s):** Yuuri → Yuuna → David Okafor → Yuume *(4 POV)*
- **Narrative Purpose:** Show that even a tactical victory ("monster killed") inflicts a devastating civilian, physical, and psychological disaster.
- **Ease In:** 04:00 harsh fluorescent triage corridors; Dr. Shimada stuck across the buckled East Bridge leaving Yuuri running intake on shock injuries, shattered glass lacerations, and **Tetsuo Nomura** wheeled in with worsening caustic ichor lung burns.
- **Develop:** (1) Yuuri makes her first hard solo triage calls — prioritizing oxygen allocation honestly without apologizing once; (2) Yuuna inspects `KB-04`'s cracked leg frame alongside buckled container cranes & flooded apartment basements (oil/ichor slick foaming against residential steps); (3) David Okafor sits shaking off-shift beside the dark harbor slip, fighting silent black-water dread from his 2041 capsize while Soraia stays awkwardly stiff two benches away; (4) Yuume faces customs investigators sealing her shed post-incident while quietly slipping her own savings card to Nomura's wife at the ward door.
- **Character Development:** Major step up for Yuuri; exposes David's core phobia; deepens Yuume's guilt into imminent turning point; underscores Yuuna's grim physical reality check.
- **Worldbuilding:** Toxic runoff into coastal storm drains, hospital bridge vulnerability, realistic Drift-trauma aftermath, cumulative infrastructure fatigue.
- **Reader Attention Details:** `CLU-013` (David's micro-hesitation staring down deep black slip water); `CLU-010` (Nomura's lung-burn pattern alarms doctors beyond normal industrial fumes).
- **Ease Out:** Grey harbor dusk; ash and sea-foam coating East Quay sandbags while Yuuri washes blood from her sleeves and refuses to leave the floor early.
- **Relative Length:** Substantial (`2,350–2,800 w`, mid `2,575 w`, ~10–13 min).
- **Contribution:** Delivers emotional weight of Ch. 13 and connects salvage contamination cleanly into medical reality.

#### Chapter 15 — Evidence
- **Date / Time:** `2044-11-16` (Wed), `08:00–18:30`
- **Location:** KMRI "Tidehouse" bio-containment lab, PMDD Threat Cell
- **Principal Cast:** Matsuda Yuuko, Watanabe Yuunagi, Adm. Fujikawa (closing call)
- **Viewpoint(s):** Yuuko → Yuunagi *(2 POV)*
- **Narrative Purpose:** Separate proven facts from hypotheses in disciplined scientific investigation; reveal why the missing K09 organ suddenly matters desperately.
- **Ease In:** Sterile positive-pressure hood at KMRI; Yuunagi dissecting ruined thermal-damaged gill lining from `K10` while Yuuko quietly sits beside dead charts without her usual rapid-fire boastfulness.
- **Develop:** (1) Side-by-side comparison proves **K10's mineral vestibular nodules resonate at the exact sub-acoustic harmonic signature** logged between K09 and Buoy Net Alpha — **paired-clutch / coordinated ecological migration** moves from rumor to credible hypothesis (**explicitly labeled unproven**!); (2) Formalized tissue decay means K10's ruptured ballast sac cannot be pressure-calibrated — they need an **intact unruptured K09 vestibular/ballast organ** (`Drum #14`, logged "lost at sea"); (3) Yuuko openly admits her *Poisson* error in her written report instead of burying it, earning quiet fierce respect from Yuunagi.
- **Character Development:** Major humility pivot for Yuuko; shifts Yuunagi toward assertive operational advocacy.
- **Worldbuilding:** Fact-vs-hypothesis scientific discipline, tissue preservation decay limits, dual-stage ballast anatomy setup.
- **Reader Attention Details:** `CLU-001`, `CLU-002`, `CLU-004`, `CLU-008` converge cleanly — highlighting the missing `Drum #14` without naming Kida yet.
- **Ease Out:** Cold rain over the sea cliff; Yuuko asks Yuuka/security to pull every October salvage dock log, knowing the clock is moving faster than committees.
- **Relative Length:** Standard to substantial (`2,050–2,450 w`, mid `2,250 w`, ~9–11 min).
- **Contribution:** Turns Act I anomalies into an actionable scientific question that only Ch. 22 & Ch. 24 can complete.

#### Chapter 16 — The Evacuation Line
- **Date / Time:** `2044-11-20` (Sun), `05:30–21:00`
- **Location:** Route 2 viaduct, Shelter S-2, Matsunami District, *Relay Nine*
- **Principal Cast:** Langley Verica, Hayashi Yuuri, Hasegawa Yuuki, Nishimura Yuura, Mika Horiuchi, Kayo Sugimoto
- **Viewpoint(s):** Langley → Yuuri → Yuuki → Yuura *(4 POV)*
- **Narrative Purpose:** Put civilian evacuation ergonomics, comms fragility, and media responsibility under crushing real-world stress during a **false-positive surge alert**.
- **Ease In:** 05:30 automated buoy glitch triggers Amber-to-Crimson escalation before Langley can verify manual acoustic lines; cellular networks jam instantaneously across all 5 coastal corridors.
- **Develop:** (1) Yuura receives a hurried text claiming "Shelter S-2 overflow gate locking early" and pushes a flash update **without second-source verification**, sparking a dangerous vehicle bottleneck on Route 2; (2) Yuuki calmly stays with mobility-limited Kayo Sugimoto using her shop's backup battery lantern & laminated route map to guide confused neighbors along secondary pedestrian stairs; (3) Yuuri holds back a crowd crush outside S-2's lower doors while Langley reroutes municipal PA warnings via analog VHF from Takadake Hill and coldly corrects Yuura on live air.
- **Character Development:** Humbling turning point for Yuura (real people pay for reckless scoops!); proves Yuuki's quiet neighborhood courage and Yuuri's steady spine under panic; cements Langley's indispensable analog discipline.
- **Worldbuilding:** Evac throughput bottlenecks, cell-tower saturation in disasters, false-alarm fatigue, media rumor amplification.
- **Reader Attention Details:** `CLU-005` (cell/fiber overload proves need for microwave redundancy); `CLU-018` (Yuuki's paper map + UPS battery save her block); `CLU-019` (Yuura's misstep resolved honestly with public retraction).
- **Ease Out:** Exhausted stand-down at dusk; Yuura sits numb on S-2's curb deleting her draft victory notes while Langley hands her a lukewarm can of tea and says plain truth: `"Next time, check twice before you yell fire."`
- **Relative Length:** Substantial (`2,350–2,800 w`, mid `2,575 w`, ~10–13 min).
- **Contribution:** Stress-tests the exact civilian systems that will save thousands in Ch. 32.

#### Chapter 17 — Broken Readiness
- **Date / Time:** `2044-11-24` (Thu), `07:30–18:00`
- **Location:** PMDD Complex Bay 3 (`KB-05`), Dispatch Office, Chief Engineer's bay
- **Principal Cast:** Kojima Yuumi, Ohno Yuusei, Tomás Reyes, Hana Park, Henrik Lindholm (call), Chief Endo
- **Viewpoint(s):** Yuumi → Yuusei → Tomás Reyes *(3 POV)*
- **Narrative Purpose:** Deliver a major operational setback — `KB-05`'s rushed actuator valve cracks during live load testing, exposing both supplier shortcuts and Yuusei's burnout.
- **Ease In:** Crisp Thursday cold; political deadline pushing `KB-05` onto live hydraulic bench load before holiday shipping freeze, Yuusei running on her fourth consecutive 18-hour shift.
- **Develop:** (1) High-pressure test ramps up — **a `Batch V-4` actuator valve cracks**, blowing high-temp glycol mist across the rigging deck and narrowly missing Hana & deckhands; Tomás hits manual emergency dump, wrecking the test sleeve and grounding `KB-05`; (2) Investigation reveals both *Shinko*'s substandard alloy stamp AND a secondary hose-routing mismatch **Yuusei mis-logged two nights earlier** from sheer sleep deprivation; (3) Lindholm demands provisional clearance to "save face with Tokyo"; **Yuumi signs a formal career-risking QA Hold Order**, shutting Bay 3 down cold.
- **Character Development:** Peak moral courage for Yuumi; brutal ego/guilt reckoning for Yuusei (forced finally off-clock to sleep!); reinforces Tomás's protective veteran steadiness.
- **Worldbuilding:** Hydraulic failure realism, procurement fraud/shortcut ripples, fatigue as an operational killer.
- **Reader Attention Details:** `CLU-003` pays off mid-book and chains directly into Ch. 21/27/31! `CLU-011` compounds bay backlog.
- **Ease Out:** Quiet Bay 3 slick with glycol foam; Yuumi hands her hold notice straight to Fujikawa knowing her promotion is dead; Yuusei sits unmoving on a dispatch crate realizing she cannot carry this base solo.
- **Relative Length:** Substantial (`2,300–2,750 w`, mid `2,525 w`, ~10–12 min).
- **Contribution:** Strips Kuroshima down to zero comfortable backup right as Act II crashes into its final escalation.

#### Chapter 18 — No Safe Coast
- **Date / Time:** `2044-11-28` (Mon), `14:00–23:30`
- **Location:** City Hall Situation Room, PMDD Threat Cell, Takadake Hill (*Relay Nine*)
- **Principal Cast:** Asano Yuuka, Matsuda Yuuko, Langley Verica, Watanabe Yuunagi (link), Adm. Fujikawa
- **Viewpoint(s):** Yuuka → Yuuko → Langley *(3 POV)*
- **Narrative Purpose:** Close Act II cleanly with undeniable escalation into an existential regional crisis — **zero artificial cliffhanger, zero mini-ending**.
- **Ease In:** Late-November wind hammering City Hall glass; **`2044-K10B`** — a smaller Grade II scout-probe — surges up the outer shelf just **17 days** after `K10`, retreating back toward the deep before destroyers can box it in.
- **Develop:** (1) Offshore hydrothermal buoys hit record pressure spike across a **14 km thermal front** — deep sonar resolves **something far larger (Grade IV class profile)** cruising along the Kuroshio shelf edge, using scout echo-beats to test Kuroshima's shallow cold basin; (2) Timeline recap hits everyone at once: `~110d → ~75d → 30d → 17d`; (3) Fujikawa orders permanent standby; `KB-02` fatigued, `KB-04` actuator cracked, `KB-05` grounded on QA hold — no margin left.
- **Character Development:** Solidifies Yuuka's iron resolve, strips away remaining denial in Yuuko, and draws Langley reluctantly off the cynical sidelines toward full civic commitment.
- **Worldbuilding:** Escalating threat geometry, existential bay-wide danger (anoxic sulfide toxicity + physical seawall destruction).
- **Reader Attention Details:** `CLU-014` begins (after Nov 28, strange quiet thermal-buildup lull begins, tempting politicians to underestimate it!).
- **Ease Out:** Midnight bay black below Takadake Hill; Langley clicks the winter backup heater on and prints paper frequency cards for all four shelters. *(Batch One completes seamlessly — direct narrative bridge into Act III.)*
- **Relative Length:** Substantial (`2,450–2,900 w`, mid `2,675 w`, ~11–13 min).
- **Contribution:** Locks the central novel stakes firmly on Kuroshima Bay heading into Act III's strategic reckoning.

---

### ACT III — THE FAILURE OF THE OLD PLAN
*(Batch Two · Ch. 19–27 · Calibrated Center: ~20,900 words)*

#### Chapter 19 — The Damage Report
- **Date / Time:** `2044-12-01` (Thu), `08:00–17:30`
- **Location:** Prefecture Emergency Desk, *Bayline* newsroom, PMDD Dispatch, Oki-Hama Flats
- **Principal Cast:** Asano Yuuka, Nishimura Yuura, Ohno Yuusei, Tanabe Yuume
- **Viewpoint(s):** Yuuka → Yuura → Yuusei → Yuume *(4 POV)*
- **Narrative Purpose:** Take blunt inventory of institutional, financial, physical, and personal exhaustion as winter begins — with conflicting narratives and incomplete data.
- **Ease In:** First December frost across Kuroshima streets; Yuuka sorting three contradictory damage totals (PMDD minimal, city works astronomical, insurance pool frozen).
- **Develop:** (1) Yuura publishes a sober, verified correction to her Ch. 16 misstep and digs into *Shinko* subcontract audits while accepting dwindling ad clicks; (2) Yuusei (forced onto 10-hour shifts with a deputy!) maps dwindling reactor coolant/spare stocks across all 3 bays; (3) Yuume visits Nomura's hospital ward & learns her frozen yard lease may auction off by mid-January, pushing her closer to naming Kida.
- **Character Development:** Shows consequences sticking — nobody magically rebounds from Act II mistakes.
- **Worldbuilding:** Emergency fiscal compression, winter disaster logistics, honest local journalism recovery.
- **Reader Attention Details:** `CLU-019` editorial turn solidified; `CLU-010` intensifies pressure on Yuume.
- **Ease Out:** Yuuka reads a terse summons to Monday's closed-door PMDD Secretariat strategic session — sensing Tokyo is weighing unthinkable options.
- **Relative Length:** Standard (`1,800–2,150 w`, mid `1,975 w`, ~8–10 min).
- **Contribution:** Re-grounds Batch Two smoothly after Act II's storm without resetting tension.

#### Chapter 20 — An Unacceptable Probability
- **Date / Time:** `2044-12-05` (Mon), `10:00–20:00`
- **Location:** PMDD Strategic Briefing Room, secure diplomatic link (Tokyo / Osaka / Geneva)
- **Principal Cast:** Matsuda Yuuko, Sakamoto Yuurei, Asano Yuuka, Cmdr. Mei-Ling Zhou (video), Henrik Lindholm
- **Viewpoint(s):** Yuuko → Yuurei → Yuuka *(3 POV)*
- **Narrative Purpose:** Confront the strategic trap openly — political retreat vs. regional sacrifice — without turning debate into dry exposition.
- **Ease In:** Long polished table under white winter light; Yuuko lays out sobering confidence intervals for a Grade IV arrival (*no reassuring false precision this time*).
- **Develop:** (1) Remote liaison Cmdr. Mei-Ling Zhou confirms `KS-01 Kure Vigil` took severe shoulder damage protecting Shikoku corridor and **cannot** reinforce Kuroshima; (2) Tokyo & contributor reps float the **"Bay-Retreat Contingency"** (indefinite evacuation, stripping PMDD assets inland to defend Tokyo/Osaka, writing off Kuroshima's port); (3) **Yuurei** subtly checks the room using exact 2030/2039 treaty wording — internally rattled because *precedent no longer guarantees any nation will stay*.
- **Character Development:** Tests Yuurei's controlled diplomatic worldview when history runs out; pushes Yuuka toward quiet rebellion against her own ministry.
- **Worldbuilding:** Continent-wide military stretch, harsh strategic triage, political cost of international solidarity.
- **Reader Attention Details:** `CLU-012` exposed openly in session; `CLU-014` exploited by delegates arguing the quiet post-Nov-28 week means threat subsided!
- **Ease Out:** Empty stairwell after video links die; Yuuka quietly asks Yuurei for three extra weeks before the abandonment decree reaches ink.
- **Relative Length:** Substantial (`2,200–2,650 w`, mid `2,425 w`, ~10–12 min).
- **Contribution:** Raises geopolitical stakes alongside physical stakes — the city must win *both* in the bay and at the treaty table.

#### Chapter 21 — The Machine in Pieces
- **Date / Time:** `2044-12-10` (Sat), `06:30–19:00`
- **Location:** PMDD Hangar Bays 1–3, *Morita Heavy Rigging* fabrication yard
- **Principal Cast:** Morita Yuuna, Kojima Yuumi, Elena Navarro, Chief Endo
- **Viewpoint(s):** Yuuna → Yuumi → Elena Navarro *(3 POV)*
- **Narrative Purpose:** Confront brutal engineering reality — restoring three crippled machines takes steel, cranes, time, and human bone, not movie montages.
- **Ease In:** Welding arcs cutting blue glare through freezing Bay 2 condensation; Yuuna measuring `KB-02`'s stripped hip-pin socket with calipers beside Yuumi's pristine clipboard.
- **Develop:** (1) Hard audit: `KB-02` hip/knee fatigue is borderline unrecoverable without full shipyard teardown (45+ days); `KB-04` needs 3 more weeks for corroded actuator sleeves; `KB-05` custom machined valves require 4 more weeks — **leaving zero flawless hulls by early January**; (2) Unexpected professional truce: Yuumi drops icy posturing and collaborates honestly with Yuuna on safe *temporary* field-grade gusset welds vs. lethal shortcuts; (3) Elena watches the bare skeleton of `KB-02` knowing her own migraines are closing in, refusing to let Kenji hear her doctor's draft warning.
- **Character Development:** Earned mutual respect between Yuuna and Yuumi; deepens Elena's tragic stubborn devotion.
- **Worldbuilding:** Heavy NDT metallurgy, weld fatigue, supply-chain lead times (custom forging cannot magically teleport overnight).
- **Reader Attention Details:** `CLU-011` (`KB-02` patched only for one last high-risk window); `CLU-009` (Elena hides doctor's notice); `CLU-003` transitions to custom machined fix.
- **Ease Out:** Cold coffee on steel oil drums; Yuuna and Yuumi sign a rare joint engineering memo listing exact honest failure thresholds.
- **Relative Length:** Substantial (`2,250–2,700 w`, mid `2,475 w`, ~10–12 min).
- **Contribution:** Establishes hard mechanical constraints that make Act IV's setbacks believable and earned.

#### Chapter 22 — What the Ocean Remembers
- **Date / Time:** `2044-12-15` (Thu), `07:00–21:30`
- **Location:** KMRI wet lab & Buoy Net Alpha telemetry loft
- **Principal Cast:** Watanabe Yuunagi, Matsuda Yuuko
- **Viewpoint(s):** Yuunagi → Yuuko *(2 POV)*
- **Narrative Purpose:** Deliver the core scientific breakthrough — *partially*, with honest uncertainty and a missing physical piece.
- **Ease In:** Winter squall booming on sea cliffs; Yuunagi cross-referencing 15 years of deep-cable bathymetry against mid-December buoy pressure readings.
- **Develop:** (1) Two intertwined discoveries: **(a)** the Fracture's current hydrothermal surge follows an **asymmetric cyclic pulse** that peaks **mid-January** before dropping sharply into multi-year low-flux quiescence (`explaining the 43-day lull!` — the Grade IV is equilibrating buoyancy right outside the trench wall); **(b)** Kaiju **dual-stage pressure-compensation ballast sacs** may over-pressurize and force thermal venting at the ventral seam if cycled rapidly between deep cold cavitation bursts and shallow sill ascent; (2) **Crucial limit:** Without live **intact vestibular/ballast tissue** (destroyed in K10, missing from K09 `Drum #14`), they **cannot calculate the exact cavitation frequency or confirm toxicity limits**.
- **Character Development:** Peak collaborative trust between Yuunagi (ecological synthesis) and Yuuko (rigorous systems skepticism — challenging her own excitement!).
- **Worldbuilding:** Non-magical speculative biology, realistic oceanographic telemetry, finite geological pressure cycle grounding standalone closure.
- **Reader Attention Details:** `CLU-014` explained scientifically; `CLU-015` (ballast + 38 m sill); `CLU-017` (cyclic dormancy basis); `CLU-004` elevated to mission-critical urgency!
- **Ease Out:** Warm mug of chamomile beside cold blue graphs; Yuuko stares at the gap where `Drum #14` should sit and says quietly: `"Then we find out who stole it."`
- **Relative Length:** Substantial (`2,250–2,700 w`, mid `2,475 w`, ~10–12 min).
- **Contribution:** Bridges science straight into the salvage thread (`Ch. 24`) and final tactical plan (`Ch. 25`).

#### Chapter 23 — The Ones Who Stay
- **Date / Time:** `2044-12-20` (Tue), `08:30–22:00`
- **Location:** Matsunami District, Shelter S-2, Nagasato Cove, Mooring 4 (*Saltline* dock bar)
- **Principal Cast:** Hasegawa Yuuki, Hayashi Yuuri, Ueda Yuusha, Kayo Sugimoto, Elder Shuzo Hara
- **Viewpoint(s):** Yuuki → Yuuri → Yuusha *(3 POV)*
- **Narrative Purpose:** Anchor the human heart of the novel before the storm — debts, memories, roots, and sober resolve among ordinary people.
- **Ease In:** Breath fogging in crisp December sun; Yuuki bundling extra batteries, ramen cases, and dry socks into her shop backroom while Kayo stubbornly refuses her daughter's call to move inland.
- **Develop:** (1) Yuuri makes winter medical rounds checking elderly shut-ins and Nagasato holdouts, noticing how repeated false alerts frayed people's trust more than fear ever did; (2) Evening at half-empty *Saltline* bar: Yuusha finishes one quiet bass riff, stares at an unopened bottle, sets it untouched on the counter — opens up briefly to Yuuki & Yuuri about losing her deckhand in 2036 and why leaving Kuroshima feels like abandoning the boat twice; (3) Yuusha confirms her tug *Kuro-Maru* will hold Mooring 4 sober through winter watch.
- **Character Development:** Emotional quiet peak for **Yuuki** (quiet community loyalty), **Yuuri** (steady warmth), and **Yuusha** (chooses sobriety before the fight, not magically mid-explosion).
- **Worldbuilding:** Psychological exhaustion of multi-year war, winter coastal living, dignity of working communities.
- **Reader Attention Details:** `CLU-016` (Yuusha checks winch/tow-cable certification notes soberly).
- **Ease Out:** Quiet harbor water gleaming beneath cold stars; lights burning behind Yuuki's taped corner-shop glass while gulls settle onto empty cranes.
- **Relative Length:** Standard to substantial (`2,000–2,400 w`, mid `2,200 w`, ~9–11 min).
- **Contribution:** Raises emotional stakes exponentially before Act IV puts every neighborhood under blackout.

#### Chapter 24 — The Salvage Question
- **Date / Time:** `2044-12-26` (Mon), `13:00–22:30`
- **Location:** Oki-Hama Flats, abandoned rail-siding cold storage, Shin-Hamada Yard
- **Principal Cast:** Tanabe Yuume, Morita Yuuna, Ryoji Kida, Watanabe Yuunagi (late handover)
- **Viewpoint(s):** Yuume → Yuuna *(2 POV)*
- **Narrative Purpose:** Connect the gray-market salvage underworld directly to Kuroshima's survival — earned choice with real legal cost.
- **Ease In:** Pale year-end afternoon (the exact date Yuuko's failed *Poisson* model once predicted!); Yuume finds Kida's unmanifested reefer truck staging out of an abandoned canning siding before the holiday port freeze.
- **Develop:** (1) Yuume calls **Yuuna** — not police she fears will bury the sample inside evidence lockers, and not Kida's buyer — using *Morita Heavy Rigging*'s forklift to block the siding gate; tense, grounded confrontation (zero gun-fu superheroics: bluff, steel pipe, frozen asphalt, ledger threat, dock camera witness!); (2) Yuume recovers **intact K09 vestibular/ballast organ (`Drum #14`)** + Kida's smuggling manifest; (3) Yuume hands both directly to **Yuunagi**, knowingly confessing her own gray-market diversion to face prosecution/probation afterward.
- **Character Development:** Peak redemptive courage for **Yuume** (pays real price, zero magical get-out-of-jail card!); deepens fierce loyalty with Yuuna.
- **Worldbuilding:** Economic networks becoming strategic assets, legal accountability inside institutional emergency.
- **Reader Attention Details:** `CLU-004` & `CLU-010` **paid off!** Unruptured specimen delivered intact to KMRI just in time.
- **Ease Out:** Blue-white cold-storage vapor trailing behind KMRI's armored van; Yuume sits on her yard curb letting out one shaky, relieved breath beside Yuuna's thermos.
- **Relative Length:** Standard (`1,850–2,200 w`, mid `2,025 w`, ~8–10 min).
- **Contribution:** Supplies the exact scientific missing link needed to build Act III's credible alternative strategy.

#### Chapter 25 — A Different Approach
- **Date / Time:** `2045-01-02` (Mon), `09:00–19:00`
- **Location:** PMDD Joint Planning Hall (New Year's emergency lock-in)
- **Principal Cast:** Matsuda Yuuko, Watanabe Yuunagi, Kenji Takahashi, Ohno Yuusei, Adm. Fujikawa, Soraia, Hana, Tomás, Yuusha (consult)
- **Viewpoint(s):** Yuuko → Yuunagi → Kenji Takahashi → Yuusei *(4 POV)*
- **Narrative Purpose:** Assemble **Operation Cold Floor** — a grounded, risky, combined-arms strategy built strictly from established evidence and existing tools.
- **Ease In:** Empty New Year's streets shuttered outside while coffee-stained charts cover every table inside the planning hall; fresh tissue bioassay results just arrived from KMRI.
- **Develop:** (1) Yuunagi & Yuuko prove cavitation-pressure cycling across the **38 m Kuroshima Gate sill** forces thermal runaway along the ventral seam — **no magic bomb, no new weapon**; (2) Plan layers cleanly: harbor thermal shutoff + **Yuusha**'s tug-rigged low-frequency acoustic lure (`CLU-016`); offshore destroyers/subs executing timed **depth-charge cycling**; **`KB-05 Gray Cormorant`** braced on the shallow basalt reef firing **180 mm flat-arc sabot shells** into the exposed seam; **`KB-02` & `KB-04`** physically pinning/rotating the apex beast seaward of the inner seawall; (3) Yuusei brutally trims wishful deployment fantasies down to real barge times, fuel-hose lengths, surge coolant trucks, and **delegated shift rosters**.
- **Character Development:** Brings Kenji's rough brawling & Soraia's precision onto one table; proves scientists, civilians, logistics, and pilots must trust each other equally.
- **Worldbuilding:** Explicit **Shared Readability** battle plan established cleanly *before* Act IV starts so the reader tracks every position effortlessly!
- **Reader Attention Details:** `CLU-002`, `CLU-004`, `CLU-015`, `CLU-016` lock together into one executable blueprint.
- **Ease Out:** Quiet consensus without cheering — everyone signs realistic risk assumptions, knowing there is no second chance if the reef brace fails.
- **Relative Length:** Substantial (`2,300–2,750 w`, mid `2,525 w`, ~10–12 min).
- **Contribution:** Guarantees Act IV's climax reads with crystal-clear spatial & tactical anticipation.

#### Chapter 26 — Authorization
- **Date / Time:** `2045-01-05` (Thu), `10:00–21:00`
- **Location:** Tokyo Ministerial Annex link & Kuroshima Prefecture office
- **Principal Cast:** Asano Yuuka, Sakamoto Yuurei, Henrik Lindholm, Adm. Fujikawa, Cmdr. Mei-Ling Zhou (voice)
- **Viewpoint(s):** Yuuka → Yuurei *(2 POV)*
- **Narrative Purpose:** Earn political & international commitment to hold Kuroshima Bay — paying real institutional cost.
- **Ease In:** Frigid January rain; draft Bay-Retreat order sits unsigned on Tokyo's desk awaiting evening PMDD ratification.
- **Develop:** (1) Yuurei plays her sharpest diplomatic hand — **releasing her meticulously archived record** of 2030/2039 treaty commitments & internal ministry hedging memos to key contributor delegations, threatening catastrophic loss of coalition credibility if Tokyo sacrifices a loyal port city without testing *Cold Floor*; (2) Yuuka absorbs political exposure personally — signing public evacuation authority, releasing industrial thermal shutoff orders over furious factory lobbyists, and insisting honest **Shelter S-1–S-4** thresholds go straight on public airwaves via **Langley** & *Bayline*.
- **Character Development:** Peak transformation for **Yuurei** (spends hoarded power to save real people instead of maintaining leverage) and **Yuuka** (chooses transparent duty over career protection).
- **Worldbuilding:** International coalition bargaining, domestic energy-grid trade-offs, civil oversight over military ops.
- **Reader Attention Details:** `CLU-012` **paid off!** Bay-Retreat order formally suspended pending *Cold Floor*.
- **Ease Out:** Evening approval fax scrolls out slowly; Yuurei closes her empty archive folio knowing she may never hold this seat again — and for once looks strangely calm.
- **Relative Length:** Standard to substantial (`2,000–2,450 w`, mid `2,225 w`, ~9–11 min).
- **Contribution:** Removes artificial "rogue heroes fighting without permission" cliché — earned institutional backing makes the scale feel monumental.

#### Chapter 27 — The Last Preparation
- **Date / Time:** `2045-01-08` (Sun), `05:00–22:30`
- **Location:** PMDD Complex Bays 1–3, Mooring 4, *Relay Nine* ridge
- **Principal Cast:** Ohno Yuusei, Kojima Yuumi, Langley Verica, Soraia Mendes, David Okafor, Kenji, Elena, Hana, Tomás, Mika
- **Viewpoint(s):** Yuusei → Yuumi → Langley → Soraia Mendes *(4 POV)*
- **Narrative Purpose:** Close Act III with grounded readiness, honest acceptance of residual defects, quiet human tenderness, and coiled tension.
- **Ease In:** Sharp winter frost coating drydock rail tracks; `KB-05`'s **machined replacement valves** pass green pressure seal (`45 days` post-Ch. 17!), though Yuumi quietly marks **one amber provisional weld on the secondary recoil brace** — zero foundry time left to re-cast it.
- **Develop:** (1) Yuusei runs delegated shift handovers smoothly and sits down for **one real 4-hour sleep cycle** while deputies load surge coolant tankers; (2) Langley & Mika lash storm guy-wires on Relay Nine's analog microwave dish and distribute laminated VHF cards to harbor & shelter teams; (3) Soraia apologizes tersely to David/Kenji for Ch. 13 impatience; David faces dark harbor water calmly without looking away; Elena silently seals her flight bag while Kenji glances at her steady-forced hands.
- **Character Development:** Completes preparatory growth across ops/QA/comms/pilots before the storm hits.
- **Worldbuilding:** Concrete realistic pre-op checklists, documented amber risk limits, analog fallback discipline.
- **Reader Attention Details:** `CLU-020` (**amber provisional brace weld on `KB-05`** explicitly flagged & signed!); `CLU-005` analog prep; `CLU-013` David facing deep water.
- **Ease Out:** Midnight quiet settles over three fueled hulls towering behind frost-crusted blast doors. End of Act III — every piece is in place.
- **Relative Length:** Substantial (`2,350–2,800 w`, mid `2,575 w`, ~10–13 min).
- **Contribution:** Turns directly into Ch. 28's dawn siren with zero downtime gap.

---

### ACT IV — THE WEIGHT OF THE DEEP
*(Batch Two · Ch. 28–36 · Calibrated Center: ~25,900 words)*

#### Chapter 28 — The Warning
- **Date / Time:** `2045-01-10` (Tue), `04:30–11:00`
- **Location:** *Relay Nine*, City Hall Annex, Shelters S-1–S-4, Matsunami & Nagasato corridors
- **Principal Cast:** Langley Verica, Asano Yuuka, Hayashi Yuuri, Mika, Dr. Shimada
- **Viewpoint(s):** Langley → Yuuka → Yuuri *(3 POV)*
- **Narrative Purpose:** Launch the final operational day cleanly; show staged evacuation and citywide warning discipline operating under extreme cold and wind.
- **Ease In:** 04:30 pre-dawn hydrophone spikes ripple across Buoy Net Alpha **160 km SE** — unmistakable deep-mass signature climbing straight up the trench wall beside a smaller flanking echo (`paired clutch`).
- **Develop:** (1) Langley cross-checks manual acoustic buoys *before* tripping Crimson Landfall — zero false positive this time; (2) Yuuka executes **industrial thermal shutoff** across Shin-Hamada power stacks to erase competing coastal heat lures and opens Routes 1–5 with priority bus lanes; (3) Yuuri organizes Shelter S-2 intake smoothly with backup generators, extra inhalers, and clear paper triage tags (lessons from Ch. 14 & 16 visibly applied!).
- **Character Development:** Shows cumulative competence forged through Act II failures — calm execution under genuine dread.
- **Worldbuilding:** Full regional geography locked in reader's head; clear visual map of where every force & civilian stream moves.
- **Reader Attention Details:** Deep surge matches Ch. 22 peak inversion prediction; `KB-02`, `KB-04`, `KB-05` rollout clock begins.
- **Ease Out:** 11:00 slate-grey sea swelling white past Cape Kuroshima; sirens echo down clear inland lanes as harbor tug horns sound ready.
- **Relative Length:** Substantial (`2,350–2,800 w`, mid `2,575 w`, ~10–13 min).
- **Contribution:** Sets unmistakable geographic clarity before heavy hardware enters the water.

#### Chapter 29 — All Stations
- **Date / Time:** `2045-01-10` (Tue), `11:00–17:15`
- **Location:** Mooring 4 (*Kuro-Maru*), Complex Ramp & Dispatch, Threat Cell, Basalt Reef (`KB-05`)
- **Principal Cast:** Ohno Yuusei, Ueda Yuusha, Matsuda Yuuko, Hana Park, Tomás Reyes, Capt. Mori, Adm. Fujikawa
- **Viewpoint(s):** Yuusei → Yuusha → Yuuko → Hana Park *(4 POV)*
- **Narrative Purpose:** Assemble the full combined-arms tapestry in motion — showing dozens of interdependent organizations staging cleanly.
- **Ease In:** 11:00 heavy rail crawler chains groaning as `KB-02` & `KB-04` roll onto twin-hull barges while `KB-05`'s silt pads crush gravel creeping toward the shallow Cape Takanami basalt shelf (*zero rapid sprints!*).
- **Develop:** (1) Yuusei dispatches surge coolant trucks & spare tow-rig flatbeds along fortified causeways; (2) **Yuusha** (stone sober, cap pulled tight against stinging salt spray) leads *Kuro-Maru* + two sister tugs towing the bulky low-frequency acoustic lure barge toward the Gate edge, flanked by Coast Guard *Satsuki*; (3) Yuuko coordinates offshore picket destroyers & silent diesel subs queuing depth-charge cycling grids; (4) Hana braces `KB-05`'s heel spades onto basalt rock, calibrating 180 mm flat-arc elevation tables as dusk clouds roll in.
- **Character Development:** Celebrates working competence — Yuusha's hushed sober command, Hana's poised calm, Yuusei trusting deputies over frantic micromanagement.
- **Worldbuilding:** Full combined-arms choreography (naval, air, subs, tugs, rail logistics, comms, artillery rig, brawlers) rendered crystal-clear via compass landmarks.
- **Reader Attention Details:** Low-power transit Drift active (*no high-load clock spent yet!*); `KB-05`'s amber brace weld noted cold in dusk light.
- **Ease Out:** 17:15 twilight flares burst high over the outer sea — first thermal ridge breaks surface 4 km outside Kuroshima Gate.
- **Relative Length:** Substantial (`2,400–2,850 w`, mid `2,625 w`, ~10–13 min).
- **Contribution:** Gives readers total mental mastery of the battlefield before combat erupts.

#### Chapter 30 — The First Blow
- **Date / Time:** `2045-01-10` (Tue), `17:15–18:50` *(Action I · Peak Drift `0.0 → 1.6 hrs`)*
- **Location:** Kuroshima Gate (38 m basalt sill), *Kuro-Maru* outer arc, Matsunami ridge vantage
- **Principal Cast:** Kenji Takahashi, Elena Navarro, Soraia Mendes, David Okafor, Yuusha, Nishimura Yuura
- **Viewpoint(s):** Kenji Takahashi → Soraia Mendes → Yuusha → Yuura *(4 POV)*
- **Narrative Purpose:** Launch the centerpiece Kaiju engagement — visceral mass, inertia, heavy environmental reaction, and civilian/maritime perception.
- **Ease In:** Dusk flares dying red across 4 m winter swell; the **Grade III/II flanking outrider** breaches ahead of **`2045-K11` (*FUKA-MI*, Grade IV — massive hunched basalt-ridged mass displacing black surf)**.
- **Develop:** (1) Offshore destroyers screen with harassing gunnery & flares (deflected off silica-keratin shell, steering flanking angle); (2) `KB-04` intercepts the smaller outrider with braced harpoon tether & hydraulic stake, while `KB-02` absorbs `FUKA-MI`'s staggering tidal shoulder-ram — every punch requires full hip pivot, water booms out sideways, missed swing shears reef crest; (3) Yuusha fights brutal stern chop keeping towed acoustic barge steady inside turning waves; (4) **Yuura** watches from elevated Matsunami civil bunker/broadcast mast, narrating clear verified harbor updates instead of sensational hype as glass booms miles inland.
- **Character Development:** Kenji & Soraia synchronize **together** rather than competing; Yuusha proves razor-sharp under fire.
- **Worldbuilding:** 2013-era physical combat weight; combined naval/aerial lighting; battle perceived from sea, cockpit, and town simultaneously.
- **Reader Attention Details:** Flanking outrider neutralized (~18:30), clearing focus on `FUKA-MI`; `FUKA-MI` shrugs off deck shells exactly as predicted — **only the sill cavitation plan can crack it!**
- **Ease Out:** `KB-02` shoves `FUKA-MI` toward the shallow sill channel as `KB-05` loads first concussive volley — ground humming beneath salt spray.
- **Relative Length:** Major action (`3,000–3,600 w`, mid `3,300 w`, ~13–17 min).
- **Contribution:** Delivers awe-inspiring, grounded spectacle while strictly obeying Shared Readability.

#### Chapter 31 — Structural Failure
- **Date / Time:** `2045-01-10` (Tue), `18:50–19:55` *(Action II · Peak Drift `1.6 → 2.7 hrs`)*
- **Location:** Basalt Reef (`KB-05`), Gate West Flank (`KB-02`), *Relay Nine* ridge
- **Principal Cast:** Tomás Reyes, Hana Park, Morita Yuuna, Langley Verica, Elena Navarro, Kenji, Mika
- **Viewpoint(s):** Tomás Reyes → Yuuna → Langley → Elena Navarro *(4 POV)*
- **Narrative Purpose:** Deliver the crisis's darkest operational setback — **strictly caused by pre-established failures, recoverable only through pre-established tools**.
- **Ease In:** `KB-05` fires twin 180 mm salvos forcing `FUKA-MI` back against the sill; recoil shock hammers basalt rock beneath the wide footpads.
- **Develop:** (1) On double-salvo follow-up, **`KB-05`'s amber provisional secondary recoil brace (`CLU-020`) shears**, twisting the left shoulder mount offline and locking gun depression high; (2) Simultaneously `FUKA-MI` slams laterally into **`KB-02`**, snapping the **fatigued right hip/knee pin (`CLU-011`)** — `KB-02` crashes sideways into the shallow west breakwater, ripping concrete pilings and hurling shock vibration across the bay while Elena bites back blinding **Drift-bleed migraine (`CLU-009`)**; (3) Pressure wave + storm landslip **severs *Relay Nine*'s single-path primary fiber trunk (`CLU-005`)**, plunging civil alerts and tactical data feeds into static!
- **Character Development:** Tomás refuses panic while Hana vents jammed breech safely; Elena forces honesty mid-crisis (`"My left field is blurring, Kenji — switch primary torque to right!"`); Langley grabs physical analog tools without flinching; Yuuna immediately launches her pre-staged *Morita* crawler barge toward the buckled reef rock!
- **Worldbuilding:** Consequences of procurement shortcuts, deferred fatigue repairs, and underfunded municipal backup trunks colliding honestly!
- **Reader Attention Details:** `CLU-003/020`, `CLU-011`, `CLU-009`, `CLU-005` ALL pay off causally — **zero coincidence!**
- **Ease Out:** Dark silhouettes flickering only by naval flare and searchlight; radio hiss; Yuuna's crane barge fighting swell toward `KB-05`'s crippled heel while Langley climbs into freezing gale toward the ridge microwave horn.
- **Relative Length:** Major action (`3,000–3,550 w`, mid `3,275 w`, ~13–17 min).
- **Contribution:** Classic earned midpoint-of-climax reversal that turns victory into a desperate collective human effort.

#### Chapter 32 — The Human Perimeter
- **Date / Time:** `2045-01-10` (Tue), `19:55–21:05` *(Parallel Blackout Crunch)*
- **Location:** Shelter S-2, Matsunami District, Route 2 lower feeder, outer breakwater staging
- **Principal Cast:** Hayashi Yuuri, Hasegawa Yuuki, Nishimura Yuura, Tanabe Yuume, Kayo Sugimoto, *Morita*/*Tanabe* crews
- **Viewpoint(s):** Yuuri → Yuuki → Yuura → Yuume *(4 POV)*
- **Narrative Purpose:** Shift deliberately off the cockpits to show what is actually being defended — **civilians holding the perimeter under blackout**.
- **Ease In:** Shelter S-2 lights flicker dead to red emergency strip lighting as primary fiber dies; anxious murmur swells inside 3,000 packed residents.
- **Develop:** (1) Yuuri coordinates calm triage rotation across dark hallways using paper tags & mechanical BP cuffs while managing an asthma crisis without panicking the room; (2) **Yuuki** keeps Matsunami's corner stragglers (delayed commuters, elderly holdouts) warm with her **UPS battery lamps, boiled ramen water, and laminated paper map (`CLU-018`)** until Route 2 escort buses clear rockslide debris; (3) **Yuura** switches to battery-powered analog FM relay repeating *only* Langley's verified radio checkpoints — actively debunking a rumor that the seawall broke; (4) **Yuume** brings her salvaged steel cable slings, floodlights, and remaining healthy crew straight to the breakwater staging pad to load **Yuuna**'s emergency hydraulic brace kit onto the launch barge!
- **Character Development:** Celebrates ordinary resilience — every earlier mundane detail (`battery`, `laminated map`, `verified bulletin`, `slings`) becomes lifesaving!
- **Worldbuilding:** Non-combat survival logistics, social trust during information blackouts, salvage crews contributing legitimate labor beside city teams.
- **Reader Attention Details:** `CLU-018` & `CLU-019` fully rewarded!
- **Ease Out:** Analog radio clicks faintly back to life with **Langley's dry voice** confirming microwave handoff — cheer dies quiet and fierce as everyone returns to work.
- **Relative Length:** Substantial (`2,300–2,750 w`, mid `2,525 w`, ~10–13 min).
- **Contribution:** Preserves the novel's soul right inside Act IV's hurricane!

#### Chapter 33 — The Deepest Point
- **Date / Time:** `2045-01-10` (Tue), `21:05–22:25` *(Action III · Peak Drift `4.0 → 5.3 hrs`)*
- **Location:** Kuroshima Gate sill, `KB-04` cockpit, *Kuro-Maru*, KMRI thermal feed / naval tactical desk
- **Principal Cast:** David Okafor, Soraia Mendes, Watanabe Yuunagi, Matsuda Yuuko, Ueda Yuusha, Capt. Mori
- **Viewpoint(s):** David Okafor → Yuunagi → Yuuko → Yuusha *(4 POV)*
- **Narrative Purpose:** Bring the scientific discovery and maritime/naval operation together — pushing past the 4-hour Drift redline to trigger the physiological vulnerability!
- **Ease In:** Black water boiling at high tide over the 38 m sill; `KB-04` standing chest-deep alone holding `FUKA-MI` seaward while **Drift core heat crosses 4.0 hours** (nosebleeds, millisecond stutter).
- **Develop:** (1) Yuuko calls exact destroyer & submarine **depth-charge cycling** beats from acoustic array returns; (2) **Yuunagi** adjusts cadence live when thermal readouts show `FUKA-MI` adapting mid-cycle — forcing **Yuusha**'s *Kuro-Maru* to tow the buzzing acoustic array **dangerously close** across the outer eddy, holding course dead-calm into blind dark chop so the beast stays pinned in shallow cold turbulence; (3) **`KB-04` takes the brunt underwater**: **David Okafor** stares straight into pitch-black harbor surf (`CLU-013`), mastering his 2041 capsize dread to hold manual ballast anchor locks while Soraia braces shoulder shields against crushing claw force; (4) `FUKA-MI`'s **ventral chest seam swells glowing steam-hot** as its dual-stage ballast sac hits thermal runaway!
- **Character Development:** Peak courage arcs for **David**, **Soraia**, **Yuusha**, and **Yuunagi** (direct live operational voice!).
- **Worldbuilding:** Deep-water cavitation physics, Drift redline physiology, fragile human endurance behind steel arms.
- **Reader Attention Details:** `CLU-013` & `CLU-015` **paid off**; **`FUKA-MI`'s ventral seam opens clearly** for `KB-05`'s final strike — *wait*: `KB-05` still needs its brace locked!
- **Ease Out:** `KB-04`'s left arm actuator locks smoking; `FUKA-MI` lunges toward the inner bay mouth while Yuunagi shouts over cracking static: `"Two minutes before the seam closes!"`
- **Relative Length:** Major action (`3,000–3,600 w`, mid `3,300 w`, ~13–17 min).
- **Contribution:** Earns the final shot physically, scientifically, and emotionally — zero unearned shortcut.

#### Chapter 34 — The Weight of the Deep
- **Date / Time:** `2045-01-10` (Tue), `22:25–23:55` *(Climax · Peak Drift `5.3 → ~6.5 hrs`)*
- **Location:** Gate Sill, Basalt Reef (`KB-05`), `KB-02` wreck edge, Takadake Ridge (*Relay Nine*)
- **Principal Cast:** Kenji Takahashi, Elena Navarro, Soraia Mendes, David Okafor, Hana Park, Tomás Reyes, Morita Yuuna, Langley Verica
- **Viewpoint(s):** Kenji Takahashi → Soraia Mendes → Hana Park → Yuuna → Langley *(5 POV — strict timestamped cuts)*
- **Narrative Purpose:** Deliver the decisive, costly climax resolving `FUKA-MI` through every established capability working in concert.
- **Ease In:** `22:25` — rain freezing into sleet on Takadake ridge as Langley manually wrenches the bent microwave dish two degrees east with bruised hands and roaring left-ear ringing to lock firing telemetry between KMRI and `KB-05`!
- **Develop:** (1) On the basalt reef battered by waist-high spray, **Yuuna**'s crew slams a heavy **salvage gusset pin & tension chains** into `KB-05`'s sheared secondary brace (*not pretty, not permanent — good for exactly **one** braced double-salvo!*); (2) In `KB-02` crippled half-submerged along the west breakwater, **Kenji & Elena** bypass red-flagged thermal safeties to fire the **dorsal mooring winch & remaining right captive-bolt ram**, hauling `FUKA-MI` backward half a length to keep its swollen ventral seam turned dead toward the reef while `KB-04` locks the upper jaw flank (total combat Drift pushing `~6.5 hrs`, Elena near blackout, cockpit glass spider-webbed); (3) **Langley's microwave lock lights green**; **Hana & Tomás** brace `KB-05` squarely down onto silt spades and fire twin **180 mm flat-arc sabot shells** straight into the glowing thermal seam! (4) Catastrophic recoil shears the temporary chains clean off — `FUKA-MI` convulses, vents massive boiling caustic steam seaward across the outer reef, and **collapses dead outside the inner seawall** as `KB-02` goes completely dark.
- **Character Development:** Peak collective culmination — **zero solo hero**, every craft (rigging, comms, salvage chains, science, brawling, artillery, maritime tow) bears literal weight!
- **Worldbuilding:** Visceral physical finality — scorched breakwater, steam columns, dead reactor safeties, shattered concrete.
- **Reader Attention Details:** Every major seed (`CLU-003/020`, `CLU-005`, `CLU-009`, `CLU-011`, `CLU-015`, `CLU-016`) closes decisively inside cause-and-effect!
- **Ease Out:** `23:55` — silence returns heavier than gunfire, broken only by sloshing black tide and rescue-cutter whistles converging around `KB-02`'s dark chest hatch.
- **Relative Length:** Major action (`3,200–3,800 w`, mid `3,500 w`, ~14–18 min).
- **Contribution:** Complete, earned climax honoring every single principle of the novel.

#### Chapter 35 — After the Battle
- **Date / Time:** `2045-01-13` (Fri), `07:00–20:00` *(3 days post-battle)*
- **Location:** Shelters / Kuroshima General, Gate salvage cordon, PMDD Complex, Prefecture Annex
- **Principal Cast:** Asano Yuuka, Hayashi Yuuri, Tanabe Yuume, Elena Navarro, Sakamoto Yuurei (plus Kenji, Yuusei, Yuumi, Yuunagi, Fujikawa briefly)
- **Viewpoint(s):** Yuuka → Yuuri → Yuume → Elena Navarro → Yuurei *(5 POV — clean multi-thread closure)*
- **Narrative Purpose:** Show the grueling, quiet recovery work required after victory — never jump immediately to sunshine.
- **Ease In:** Grey winter daylight 72 hours post-battle; west outer breakwater broken into jagged concrete slabs, heavy haze hanging off quarantine booms encircling `FUKA-MI`'s anchored remains offshore.
- **Develop:** (1) **Yuuka** reads honest casualty/displacement tallies — heavy losses in harbor warehouses and dock crews, far fewer civilians dead than feared, years of repair ahead; rejects whitewashed victory press copy; (2) **Yuuri** manages post-storm respiratory/exhaustion wards & checks in calmly on recovering **Tetsuo Nomura**; (3) **Yuume** walks calmly into PMDD/Maritime Customs audit room with her solicitor — accepts formal fine, probation, and supervised co-op restructuring (zero fairy-tale pardon, yet her honest crew keeps work!); (4) **Elena** receives permanent **Drift medical grounding** quietly beside Kenji — accepts it honestly instead of hiding pain, as `KB-02` is formally declared unrecoverable hull; (5) **Yuurei** hands formal post-op treaty documentation to Tokyo, confirming Kuroshima's basing & redundancy budget is permanently locked.
- **Character Development:** Resolves the deepest personal costs and moral compromises across both principals and pilots.
- **Worldbuilding:** Reconstruction bureaucracy, salvage containment at Gate scale, veteran pilot medical retirement realism.
- **Reader Attention Details:** Early confirmation from Buoy Net Alpha that **thermal flux at Kuroshio Fracture has dropped sharply post-Jan 10** (`CLU-017`).
- **Ease Out:** Quiet dusk over cold coffee cups at the Complex ramp; recovery cranes work under floodlights against the broken west wall.
- **Relative Length:** Substantial (`2,300–2,750 w`, mid `2,525 w`, ~10–13 min).
- **Contribution:** Gives grief, exhaustion, justice, and relief full human breathing room before the epilogue.

#### Chapter 36 — A Coast Again
- **Date / Time:** `2045-04-12` (Wed), `08:00–19:30` *(Epilogue · Exact 6 months post-Ch. 01)*
- **Location:** Matsunami District, rebuilt seawall walkway, KMRI "Tidehouse", Shin-Hamada / Harbor
- **Principal Cast:** Hasegawa Yuuki, Asano Yuuka, Watanabe Yuunagi, Morita Yuuna (woven warm glimpses of Langley, Yuuri, Yuura, Yuumi, Yuusei, Yuume, Yuusha, Yuurei, Kenji/Elena, Soraia/David, Hana/Tomás)
- **Viewpoint(s):** Yuuki → Yuuka → Yuunagi → Yuuna *(4 POV)*
- **Narrative Purpose:** Deliver complete, grounded, emotionally resonant closure — a coast still scarred, permanently changed, and genuinely alive again.
- **Ease In:** Mild spring light (exact 6 months to the Wednesday after `2044-10-12`); Yuuki rolls up the shutter of *Hasegawa Parcel & Print* with newly replaced front glass and a potted herb cutting on the counter.
- **Develop:** (1) Morning street texture: **Yuura** biking past with a crisp printed *Bayline* anniversary-free civic issue; **Yuuri** stopping briefly for tea off a normal clinic shift; **Yuusei** actually wearing sunglasses off-clock heading home to sleep a real full night; (2) **Yuuka** meets **Yuurei** briefly along the seawall caisson worksite — west breakwater rebuild cranes active, **Langley** testing the newly funded dual-redundant microwave mast with proper ear protection on; (3) **Yuunagi** & **Yuuko** review quarterly deep-trench bathymetry confirming the **Kuroshio Fracture has settled into a stable, multi-year low-flux quiescence** (`monitoring continues permanently via Buoy Net Alpha, zero imminent threat!`); (4) **Yuuna** & **Yuumi** inspect freshly poured concrete ramp pilings beside *Mooring 4* (`KB-05` stationed calmly in bay, `KB-04` returning from overhaul, **Yuusha** casting off *Kuro-Maru* clean with her bass case safely stowed, **Yuume** running a clean compliant barge run, **Kenji & Elena** training rookies onshore, **Soraia & David** running calm patrol drills with **Hana & Tomás**).
- **Character Development:** Every one of the **13 principals** and **6 pilots** lands on a quiet, earned, honest closing note — transformed without losing who they are.
- **Worldbuilding:** Final status of the central threat clearly established (**monitored quiescence**, not magically forgotten, not an ominous sequel hook!).
- **Reader Attention Details:** Mirrors Ch. 01's seawall/shop/radio motifs gently in reverse — from crimson sirens to spring morning ferries.
- **Ease Out:** Quiet harbor ferry horn echoing across open sunlit Kuroshima Bay as gulls circle newly poured seawall blocks. Complete closure. **Zero new antagonist. Zero cliffhanger. Zero sequel tease.**
- **Relative Length:** Standard to substantial (`2,050–2,500 w`, mid `2,275 w`, ~9–12 min).
- **Contribution:** Answers the novel's central thematic question conclusively — *civilization survives not through invincible weapons, but through ordinary people keeping the wall standing together*.

---

## 8. Chapter-Specific Production Notes

- **Three-Stage Scene Flow:** Every chapter opens with clear 5W1H (`Ease In`), lets dialogue/conflict/physical action breathe (`Develop`), and lands consequences & emotional carryover (`Ease Out`). Timestamped `###` headers (`### 17:15 — Kuroshima Gate Sill`) mark every POV/location shift cleanly.
- **Combat Chapters (`Ch. 01, 13, 30, 31, 33, 34`):** Vary tactical objectives so **zero two battles repeat**:
  - `Ch. 01`: Storm-squall containment & heavy mass introduction (`KB-02` vs. Grade II).
  - `Ch. 13`: Broken-forecast interception & harbor-tank protection (`KB-04` + `KB-02` vs. Grade III sonar-shadow).
  - `Ch. 30`: Dusk Gate chokepoint screening & outrider removal (`KB-02` + `KB-04` + destroyers + tug).
  - `Ch. 31`: Mechanical failure survival under recoil/impact/blackout (`KB-05` brace + `KB-02` knee + *Relay Nine* fiber).
  - `Ch. 33`: Submerged cavitation pressure-cycling & deep-water fear confrontation (`KB-04` + destroyers/subs + tug + science desk).
  - `Ch. 34`: Field-rigged brace recovery & synchronized kill shot (`KB-05` + `KB-02` wreck winch + `KB-04` pin + *Relay Nine* dish + *Morita* chains).
- **Dialogue Craft:** Keep **Langley** strictly human — zero robotic tags, zero brackets, zero UI alerts. Keep **Yuuko**'s explanations lively and brief-in-context (break across dialogue beats, never 400-word monologue blocks!). Avoid spammy caps/punctuation for **Yuura**; show speed via sentence rhythm and physical motion.
- **Immersive Components Plan (Optional Pass 2):** Use `fablefold-document` selectively for crisp in-world artifacts (`PMDD Threat Bulletin`, `QA Hold Notice`, `Bayline Correction`, `Operation Cold Floor Brief`) and `fablefold-diagram` for `Kuroshima Bay` & `Kuroshima Gate 38 m Sill` (`Ch. 01, 25, 29, 34`). Build chapter-gated `COMPANION_DATA.json` strictly from reader-known facts (`unlockChapter` tested via `filterCompanionForChapter`).

---

## 9. Important Clues & Continuity Details

Full 20-entry table (`CLU-001` through `CLU-020`), knowledge asymmetry tracking rules, and long-term continuity record live in [`CLUE_LEDGER.md`](./CLUE_LEDGER.md). Key chains audited:
1. **Scientific Discovery Chain:** `CLU-001` (Ch. 1) → `CLU-002` (Ch. 2/4) → `CLU-006` (Ch. 7) → `CLU-007` (failed forecast Ch. 9/13) → `CLU-008` (Ch. 9/15) → `CLU-014` (43d lull Ch. 18–20) → `CLU-017` (cyclic pulse Ch. 22/36).
2. **Salvage-to-Strategy Chain:** `CLU-004` (Drum #14 Ch. 4) → `CLU-010` (Red Wharf exposure Ch. 12/14) → Missing tissue urgency (Ch. 15/22) → Handover (`Ch. 24`) → Cavitation assay (`Ch. 25`).
3. **Engineering Defect Chain:** `CLU-003` (`Batch V-4` Ch. 3/11) → Live crack (`Ch. 17`) → Machined fix w/ amber weld (`CLU-020`, Ch. 27) → Ch. 31 shear → Ch. 34 chain-gusset recovery.
4. **Fatigue & Human Cost Chains:** `CLU-011` (`KB-02` pin), `CLU-009` (Elena's migraines), `CLU-013` (David's black-water dread), `CLU-005` (*Relay Nine* fiber/batteries), `CLU-018` (Yuuki's UPS & paper map), `CLU-019` (Yuura's verification lesson), `CLU-012` (Bay-Retreat memo).

---

## 10. Narrative, Scope & Technical Risks

| # | Risk | Severity | Concrete Mitigation |
|---|---|---|---|
| **R-01** | **Raw §7.2 word-band midpoint vs. 85k–95k target (`Scope Audit`)** | **Medium (Flagged)** | Raw prompt label counts (`19` Substantial, `7` Std-to-Sub, `6` Standard, `4` Major, `0` Compact) yield **85,350–110,800 w** (midpoint **98,075 w**, ~3k over 95k!). **Calibrated Pass 1 estimates** place center at **`89,850 w`** (`81,800–97,900 w`) with zero cut chapters or compressed beats. CD confirms Option A (calibrated ~89.9k) or Option B (raise ceiling to 100–105k). |
| **R-02** | 13-principal ensemble feels overcrowded | High | Rotating `2–4` POV cap (`5` only Ch. 34/35); distinct silhouettes, jobs, homes, and speech rhythms; zero forced full-cast room scenes. |
| **R-03** | Story drifts into pilot-centered mecha soap | High | Enforced **~83% non-pilot / ~17% pilot** POV ratio (`96` vs. `20` segments); civilian viewpoints present in every act incl. Ch. 30, 32, 34, 36. |
| **R-04** | Technical / naval / bio-jargon dumps | High | Shared Readability Rule; one concept introduced per action beat via practical cost/failure; `fablefold-diagram` offloads spatial reference cleanly. |
| **R-05** | Jaegers drift into weightless *Uprising* agility | High | Strict physical checklist per combat beat (hip pivot delay, water wake, ground sink, steam vents, winch loads, coolant ceilings, 4-hr Drift cap). |
| **R-06** | Conventional military becomes decorative backdrop | Medium | Destroyers, subs, Coast Guard, patrol planes, and signal corps perform indispensable tracking, screening, flares, and cavitation cycling across Ch. 01, 13, 29–34. |
| **R-07** | Kaiju battles feel repetitive | Medium | Six engagements carry six distinct tactical goals, terrain, weather, setbacks, and aftermath formats (see §8). |
| **R-08** | Black market feels tacked on or cartoonish | Medium | 6-tier market structure, ammonia-ichor toxicology, debt motives, Tetsuo Nomura's lasting lung burn, and mission-critical `Drum #14` assay tie salvage directly into Acts I–IV. |
| **R-09** | Civilian storylines vanish in Act IV | High | Dedicated civilian Ch. 32 (`The Human Perimeter`) + Yuura vantage in Ch. 30 + Yuuna/Langley on the physical perimeter in Ch. 31/34 + Ch. 36 epilogue. |
| **R-10** | Unresolved scientific realism (Jaeger solid-steel mass vs. 2013 mass) | Low | Explicitly framed in `WORLDBUILDING.md` §4 as *fictional cellular titanium-ceramic composite* (~6,800–8,400 t), never claimed as real-world steel engineering. |
| **R-11** | Climax feels disconnected or rushed | Medium | `Operation Cold Floor` built step-by-step across Ch. 22, 24, 25, 26, 27 before executing in Ch. 28–34. Total peak Drift bounded at `~6.5 hrs` (not 14+!). |
| **R-12** | Ending feels like a sequel pitch | Low | Breach enters scientifically seeded cyclic dormancy (`CLU-017`); zero new antagonist, zero cliffhanger, zero continuation ad. |
| **R-13** | Accidental Sacred Timeline / droid-Langley bleed | High | Distinct AU surnames (flagged for CD confirmation), ages 28–39, zero Mizuno/Fukuoka/mansion references, explicit `human-au` checks in Dual QA. |
| **R-14** | Repository Markdown parser / companion leaks | Low | Enforce period-free speaker labels (`**Langley:**`), zero raw HTML, zero em/en dashes, automated `parseChapterMarkdown` + `filterCompanionForChapter` verification in Pass 2. |

---

## 11. Suggested Improvements & Open Creative Director Review Items

*(All core creative decisions preserved intact. The items below are transparent engineering refinements for CD confirmation in Pass 2.)*

1. **Decision Item 1 — Word-Count Band Calibration (`R-01`):** Confirm **Option A (Recommended):** target **`~89,850` calibrated center** (`81,800–97,900` range, keeping every single chapter inside the prompt's 75k–95k window by toning non-combat "Substantial" chapters to ~2,200–2,575 w) **vs. Option B:** keep strict §7.2 midpoints (`~98,075 w`) and raise the novel ceiling to ~95k–105k.
2. **Decision Item 2 — Independent AU Surnames & Adult Ages (`CHARACTERS.md` §1):** Confirm adoption of **13 distinct non-Sacred-Timeline surnames** (`Morita`, `Hayashi`, `Asano`, `Hasegawa`, `Nishimura`, `Kojima`, `Ohno`, `Matsuda`, `Tanabe`, `Ueda`, `Sakamoto`, `Watanabe`, `Verica`) and adult **2044 ages `28–39`** (including leap-year `2012-02-29` for Yuume, age 32).
3. **Decision Item 3 — Dialogue Formatting Mode:** Confirm **`speaker-labeled`** (`**Yuuka:** "..."`, Fablefold ensemble default for mobile readability) **vs. `literary-prose`** (traditional quotation-integrated narration).
4. **Decision Item 4 — Act IV Peak Combat Window Tightening:** Original draft schedule ran ~14 hrs (`15:30–05:45`); tightened in `TIMELINE.md` to **`17:15–23:55` (~6.5 hrs peak combat Drift)** so pushing past the 4-hr redline feels lethal yet physiologically honest. Confirm approval.
5. **Decision Item 5 — Local-Only Draft vs. Supabase Publishing in Pass 2:** Confirm whether Pass 2 execution should remain **local-only `draft`** (`story-workspace/universes/weight-of-the-deep/`) or proceed to Supabase publishing after Dual QA.
6. **Optional Minor Polish:** Consider slightly elevating **Yuume**'s POV share (already calibrated from `6 → 8` chapters by adding her thread to Ch. 14 & Ch. 19!) and giving **Yuurei** her Ch. 35 political handover close (`4 → 5` chapters). Already implemented in `STORY_OUTLINE.md`.
7. **Breach Resolution Refinement:** Instead of inventing an unforeshadowed portal-closing bomb, the novel resolves the existential Kuroshima siege via **seeded cyclic hydrothermal quiescence** (`CLU-017`) plus decisive neutralization of `FUKA-MI`. Confirm CD satisfaction with this grounded scientific closure.

---

## 12. Agreed Manuscript Scope & Reading Experience Plan

### 12.1 Summary Metrics *(Planning References Only — Never Hard Caps)*
- **Narrative Scale:** `standard-novel` (upper range, expansive ensemble canvas)
- **Prompt Target Range:** `75,000–95,000` words (center `~85,000 w`)
- **Raw Prompt §7.2 Band Sum (Audit Finding):** `85,350–110,800` words (midpoint **`98,075 w`** — `~3,075 w` above upper target!)
- **Calibrated Pass 1 Plan:** **`81,800–97,900` words** (planning center **`89,850` words**)
- **Estimated Reading Time (`200–250 wpm` at `89,850 w`):** **`~6.0–7.5 hours`** (`~6.81 hours` at Fablefold's `220 wpm` baseline in `src/lib/reader/blocks.ts`)
- **Batch Split (Production Management Only — One Continuous Novel):**
  - **Batch One (Ch. 01–18, Acts I & II):** `~43,050 w` (`47.9%`) — zero ending at Ch. 18.
  - **Batch Two (Ch. 19–36, Acts III & IV):** `~46,800 w` (`52.1%`).

### 12.2 Act-by-Act Word & Reading-Time Distribution
| Act | Chapters | Calibrated Range | Calibrated Center | Share | Est. Reading Time (`200–250 wpm`) |
|---| :---: | ---: | ---: | ---: | ---: |
| **Act I** — *The World That Learned to Live with Monsters* | Ch. 01–09 | `18,900–22,650 w` | `20,775 w` | `23.1%` | `~83–104 min` |
| **Act II** — *The Cost of Defense* | Ch. 10–18 | `20,300–24,250 w` | `22,275 w` | `24.8%` | `~89–111 min` |
| **Act III** — *The Failure of the Old Plan* | Ch. 19–27 | `19,000–22,800 w` | `20,900 w` | `23.3%` | `~84–105 min` |
| **Act IV** — *The Weight of the Deep* | Ch. 28–36 | `23,600–28,200 w` | `25,900 w` | `28.8%` | `~104–130 min` |
| **TOTAL** | **36 Chapters** | **`81,800–97,900 w`** | **`89,850 w`** | **`100%`** | **`~6.0–7.5 hrs`** |

### 12.3 Chapter-Length Variation Table (Calibrated)
| Planning Tier | Chapter Count | Range per Chapter | Chapters |
|---| :---: | ---: | :--- |
| Standard | `6` | `1,800–2,200 w` | `Ch. 04, 05, 08, 10, 19, 24` |
| Standard to substantial | `7` | `2,000–2,500 w` | `Ch. 02, 07, 12, 15, 23, 26, 36` |
| Substantial | `19` | `2,200–3,150 w` | `Ch. 01, 03, 06, 09, 11, 13, 14, 16, 17, 18, 20, 21, 22, 25, 27, 28, 29, 32, 35` |
| Major action | `4` | `3,000–3,800 w` | `Ch. 30, 31, 33, 34` |
| *Compact transition (available in Pass 2 if pacing benefits)* | `0` | *`1,200–1,700 w`* | *None prescribed; Ch. 04/05/08/19/24 may flex leaner if tight.* |

### 12.4 Explicit Scope-vs-Outline Alignment Verdict
**CONDITIONALLY ALIGNED (Minor Calibration Flagged — No Structural Compression Needed).**
The 36-chapter, 4-act architecture cleanly supports a **75,000–95,000-word** ensemble novel **without dropping chapters or compressing scenes**. Because the prompt assigned zero "Compact transition" chapters and nineteen "Substantial" chapters, strictly targeting §7.2 midpoints drifts to **`~98,075` words**. Adopting the calibrated Pass 1 per-chapter bands above places the novel comfortably at **`~89,850` words** (`+4,850 w` over the 85k center, `-5,150 w` below the 95k ceiling), preserving generous breathing room for character reactions, civilian life, salvage realism, and multi-angle combat.

---

## 13. Long-Term Continuity & Franchise Plan

- **Standalone Closure Confirmation:** **YES.** All primary threats (`FUKA-MI`, clutch, thermal surge), technical arcs (`KB-02`, `KB-05`, *Relay Nine*), salvage arcs (`Drum #14`, Yuume's accountability), diplomatic stakes (bay-retreat order), and all 19 principal/pilot arcs resolve cleanly inside Ch. 34–36.
- **Confirmed Continuation Plans (`PLANNED DEVELOPMENT`):** **`None — standalone story.`** Zero sequel, prequel, trilogy, spin-off, or shared-universe installment is authorized or planned.
- **Potential Future Opportunities (`SPECULATIVE OPPORTUNITY` — Private Only, Not Canon Commitments):** Logged strictly in [`CLUE_LEDGER.md`](./CLUE_LEDGER.md) §4C (`OPP-001`–`OPP-004`: Shikoku/Kure coastal sector, 2031–2033 Mark-I era, wider Pacific bio-salvage regulation, post-2045 decommissioning life). Zero narrative hooks planted inside the manuscript.
- **Continuity Records Maintained:** Modular workspace files in `story-workspace/universes/weight-of-the-deep/` (`STORY_METADATA.md`, `STORY-PRODUCTION-PLAN.md`, `STORY_BIBLE.md`, `CHARACTERS.md`, `WORLDBUILDING.md`, `TIMELINE.md`, `CONTINUITY.md`, `STORY_OUTLINE.md`, `CLUE_LEDGER.md`). No `UNIVERSE_CONTINUITY.md` required.

---

## 14. Pass 1 Verification Audit (Prompt §16 Checklist)

| Audit Check | Result | Evidence |
|---|---|---|
| All 36 chapters present with 14 required fields each | **PASS** | §7 covers Ch. 01–36 verbatim |
| All 4 acts (9 chapters each) represented | **PASS** | Acts I–IV balanced (9/9/9/9) |
| Both production batches scoped properly (`1–18`, `19–36`) | **PASS** | `~43,050 w` / `~46,800 w`; zero split ending |
| One continuous standalone novel | **PASS** | Confirmed across `STORY_BIBLE.md` & `STORY_OUTLINE.md` |
| Manuscript scale audited against outline | **PASS (Flagged)** | Raw `98,075 w` flagged vs. calibrated `89,850 w` (§10, §12) |
| Character distribution balanced (primary > secondary) | **PASS** | Primary 6: `8–11` ch. each; Secondary 7: `5–7` ch. each |
| Pilots remain independent original cast | **PASS** | 6 original pilots (`~17%` POV); 0 of 13 principals pilot Jaegers |
| 2013 *Pacific Rim* mechanical philosophy; zero *Uprising* | **PASS** | Enforced in `WORLDBUILDING.md` §4 & `STORY_BIBLE.md` §5 |
| Conventional military forces remain relevant | **PASS** | Destroyers, subs, Coast Guard, patrol/flares, artillery, signals |
| Civilian life sustained across all 4 acts | **PASS** | Ch. 01, 02, 05, 08, 14, 16, 23, 28, 30, 32, 35, 36 |
| Kaiju salvage has coherent economic & regulatory structure | **PASS** | 6-tier structure, hazards, `Drum #14` causal link |
| Scientific rules internally consistent | **PASS** | Speculative biology, wrong-forecast humility, cyclic dormancy |
| Central threat fully resolved | **PASS** | Ch. 34 kill + Ch. 35–36 dormancy confirmation |
| Epilogue delivers meaningful closure (zero sequel ad) | **PASS** | Ch. 36 (`2045-04-12`, 6 mo mark) |
| Zero Sacred Timeline continuity imported | **PASS** | Independent surnames, ages, Kuroshima Bay, no Mizuno/Fukuoka |
| **Langley Verica explicitly human** | **PASS** | `langley_form: "human-au"`, ex-JMSDF signals PO, zero droid traits |
| **Axel does not appear** | **PASS** | Permanently excluded |
| Zero unauthorized continuation introduced | **PASS** | `PLANNED DEVELOPMENT: None` |
| **HARD STOP honored (zero manuscript prose)** | **PASS** | Zero `chapters/` directory or chapter prose created |

---

**STOP — AWAITING CREATIVE DIRECTOR REVIEW AND PASS 2 AUTHORIZATION.**
````

---

<a id="doc-03"></a>

## [DOCUMENT 03 / 09] `STORY_BIBLE.md`

> **Source path:** `story-workspace/universes/weight-of-the-deep/STORY_BIBLE.md`
> **Purpose:** Authoritative Layer 3 premise, themes, style rules, 2013 mecha rules & standalone closure mandate

````markdown
# STORY_BIBLE.md — THE WEIGHT OF THE DEEP

> [!CAUTION]
> **STRICTLY PRIVATE PRODUCTION DOCUMENTATION — NEVER PUBLISH.**
> Authoritative Layer 3 creative bible for `weight-of-the-deep`. Governs tone, themes, continuity isolation, prose craft, technical guardrails, and standalone closure.

---

## 1. Project Identity & Story Promise

- **Title:** *THE WEIGHT OF THE DEEP*
- **Slug:** `weight-of-the-deep`
- **Format:** Military science-fiction ensemble novel (standalone, one continuous narrative)
- **Setting:** Fictional Japanese Pacific coastal region centered on **Kuroshima Bay**, mid-2040s (`2044-10-12` to `2045-04-12`, historical era `2029–2042`)
- **Structure:** 36 chapters across 4 acts (9 chapters per act), managed in 2 production batches (Batch One: Ch. 01–18; Batch Two: Ch. 19–36) without splitting the story into two books or two endings.
- **Agreed Manuscript Scale:** `75,000–95,000` words (prompt planning center `~85,000`; calibrated Pass 1 chapter center `~89,850` words; `~6.0–7.5 hours` at `200–250 wpm`, `~6.8 hours` at Fablefold's `220 wpm` estimator). Estimates are planning references, never hard caps.

### Core Premise
Humanity is locked in a prolonged war against enormous extradimensional organisms (**Kaiju**) emerging from a physical rift beneath the Pacific floor (**Kuroshio Fracture**). Conventional armed forces proved insufficient alone, driving international coalitions to build massive mechanized platforms (**Jaegers**). Yet Jaegers do not solve civilization's crisis: they are brutally expensive, heavy, slow to deploy, maintenance-hungry, and dependent on vast networks of engineers, logistics planners, analysts, doctors, diplomats, maritime crews, salvage contractors, and ordinary civilians trying to keep living behind concrete seawalls.

### Central Thematic Question
*What happens to civilization when humanity must permanently reorganize itself around the existence of something that can destroy an entire city?*

### Secondary Themes
1. The cost of survival (financial, physical, psychological, environmental).
2. International cooperation versus national self-interest.
3. Military necessity versus civilian welfare.
4. The commercialization of catastrophe (legal salvage vs. black-market exploitation).
5. Technology versus human and physical limitations.
6. The psychological burden of prolonged, normalized disaster.
7. The difference between winning battles and protecting civilization.
8. The value of ordinary people during extraordinary circumstances.

### Narrative Identity
This novel is **not** a superhero story, **not** a chosen-one tale, and **not** a story about the thirteen principal characters piloting a giant robot. The **Jaeger pilots** are an independent recurring ensemble of original characters. The novel consistently distinguishes between the people who pilot Jaegers, command forces, engineer/maintain hardware, study Kaiju, coordinate civilian survival, trade in Kaiju remains, and simply try to keep ordinary lives running.

*Jaegers and Kaiju provide the spectacle. The human society surrounding them provides the story.*

---

## 2. Continuity Declaration & Hard Guardrails

- **Continuity Category:** `AU` (`continuity_track: "standalone-au"`, `continuation_intent: "new-au"`)
- **Story Expansion Plan:** Level 2 — **`standalone-with-potential`** (one complete story, definitive resolution, zero authorized sequel/prequel/trilogy/spin-off)
- **Canon Pack Referenced:** `yuu-household` (personality templates, core names, `she/her` pronoun baseline ONLY — read-only canon pack, never edited)
- **AU Isolation Rules:**
  - Zero Sacred Timeline family ties, Mizuno grandparents, six maternal branches, Fukuoka Nishi Ward mansion, childhood biographies, legal surnames, or 2026 university/career histories imported.
  - All thirteen principals are **independent human adults** in their late twenties to late thirties (`28–39` in October 2044) with distinct AU surnames, jobs, homes, and histories.
  - **Langley Verica** (`langley_form: "human-au"`) is **explicitly human**. Zero droid body, robotic chassis, AI identity, mechanical cat ears, screen eyes, hover gear, or system-message dialogue formatting.
  - **Edgi Axel / Axel Zeed** and any Axel stand-in or reader-avatar persona are **permanently excluded**.
  - **Pronoun baseline:** All thirteen principals (explicitly including **Yuusei** and **Langley Verica**) use `she/her`.
  - **Zero forced 12/13 plot mechanics:** Never tie Jaeger unit counts (`3` local + `1` allied reserve), evacuation routes (`5`), international council seats (`8`), buoy arrays (`16`), or geographic divisions to the number 12 or 13.

---

## 3. Layer 1 & Layer 2 Standards Binding This Story

### Layer 1 (Universal)
- `UNIVERSAL_STORYTELLING_STANDARDS.md`: `Ease In -> Develop -> Ease Out` scene rhythm, explicit 5W1H/chronology anchors, cause-and-effect, natural emotional aftermath, zero arbitrary length caps.
- `WRITING_STANDARDS.md`: **Accessible Cinematic Novel Style**, mobile-first paragraph comfort, contextual vocabulary, natural Reader Attention Details, pure Fablefold Markdown (`parseChapterMarkdown` safe, zero raw HTML, period-free speaker labels `**Langley:**` / `**Yuuka:**` or `**LANGLEY:**`, spoiler-free chapter summaries).
- `CHARACTER_DESIGN_GUIDELINES.md`: Independent agency, distinct voices, no catchphrase flattening, morally varied decisions.
- `CONTINUITY_RULES.md`: Strict AU isolation, private Clue Ledger separation, confirmed-vs-speculative separation.

### Layer 2 (Genre Modules Loaded)
- **Primary:** `genres/SCIFI_CYBERPUNK.md` (coherent near-future systems integrated into everyday economics, work, and survival; practical meaning over spec dumps).
- **Secondary:**
  - `genres/MILITARY_WAR.md` (chain of command, conventional combined arms, logistics, friction, fog of war, human cost).
  - `genres/ACTION_ADVENTURE.md` (spatial clarity, momentum, inertia, anticipation-action-aftermath rhythm, tracked injuries and damage).
  - `genres/ROMANCE_DRAMA.md` (earned interpersonal friction, subtext, vulnerability, emotional carryover across chapters — focused on institutional/platonic/familial-adjacent human drama; no forced romance subplot).
  - `genres/MYSTERY_THRILLER.md` (applied lightly to Ch. 07, 09, 15, 22 evidence-gathering and wrong-hypothesis discipline; fair-play separation of fact vs. theory).

---

## 4. Style, Voice & Reader Formatting Rules

- **POV & Tense:** Third-person limited, past tense, rotating cleanly per `###` scene heading (preferring **2–4 viewpoints per chapter**, up to **5** strictly in Ch. 34 climax and Ch. 35 multi-thread aftermath where distinct timestamped cuts keep spatial geography unmistakable).
- **Dialogue Style:** `speaker-labeled` (clean bold labels with **zero periods**, 1–5 words, max 48 characters, e.g., `**Yuuka:** "..."`, `**Langley:** "..."`, `**Kenji:** "..."`) matching `src/lib/reader/blocks.ts`. Wait: confirm during Pass 2 if CD prefers `speaker-labeled` (default Fablefold ensemble readability) vs. `literary-prose`. Recommended default: `speaker-labeled` for crisp multi-POV readability on mobile.
- **Punctuation Preference:** Favor periods, commas, colons, and clean sentence breaks over em dashes or en dashes in manuscript prose (`WRITING_STANDARDS.md` §1).
- **Shared Readability Rule (Mandatory in Every Action & Technical Scene):** Readers must always know:
  1. **Where** the scene sits geographically (landmark/compass/elevation/water depth).
  2. **What** characters/units are trying to achieve.
  3. **Which** forces, equipment, and civilians are present.
  4. **What** limits apply (mass, power, coolant, Drift load, weather, range, evac speed).
  5. **What** obstacles break the plan.
  6. **What** concretely changes when the scene ends.
- **Prohibited Prose Patterns:** Screenplay script directions, dialogue-only chapters, raw HTML, robotic/AI UI logs for Langley, "As you know" briefings, catchphrase loops, action-movie invincibility, effortless superhero mecha choreography, arbitrary shock deaths, or meta teaser lines.
- **Immersive Components Plan (Optional Pass 2 Execution):** Supports `fablefold-scene` mood/atmosphere cues, `fablefold-document` cards (PMDD threat bulletins, salvage manifests, evacuation advisories), `fablefold-diagram` tactical layouts (Kuroshima Gate chokepoint, Buoy Net Alpha acoustic shift), and strictly chapter-gated `COMPANION_DATA.json` (zero `CLUE_LEDGER.md` leakage).

---

## 5. Grounded Mecha & Kaiju Creative Rules

- **Strict 2013 *Pacific Rim* Physical Philosophy (Zero *Uprising*):**
  - Jaegers are towering, industrial, articulated machines of immense mass, hydraulic/electromechanical inertia, steam exhaust, thermal ceilings, structural stress, rail-crawler gantries, semi-submersible carrier barges, and grueling drydock turnaround.
  - **Prohibited *Uprising* concepts:** Agile parkour/flips, lightweight anime proportions, solo teen pilots, mini-Jaegers, drone-Jaeger swarms, airborne orbital drops, Kaiju-brain hybrid remote hijackers, or effortless energy blades.
- **Combined-Arms Reality:** Naval pickets, maritime patrol aircraft, sonar arrays, artillery batteries, missile screens, engineering/bomb-disposal units, coast guard, harbor tugs, and civil emergency communications remain indispensable throughout all four acts.
- **Civilian Presence Across All Four Acts:** Never let cockpits erase the coast. Every major battle includes vantage points from harbors, streets, shelters, clinics, control bunkers, shops, or recovery yards.
- **Scientific Discipline:** Kaiju are non-magical, extradimensional biological organisms constrained by pressure, thermal balance, acoustics, and Earth-environment toxicity. Analysts (including Yuuko) reason strictly from evidence and **make real, consequential mistakes** when data is incomplete.

---

## 6. Standalone Closure Mandate

- All core threads resolve cleanly by Chapter 36:
  - Immediate regional crisis (the Grade IV apex organism and paired clutch) is decisively stopped through previously established rules, tactics, and salvage/biological evidence.
  - The Kuroshio Fracture enters a confirmed multi-year low-flux quiescence based on bathymetry and hydrothermal telemetry seeded earlier (Chapters 7, 15, 22) — **without** magically nuking an extradimensional portal or pretending humanity solved every abyssal unknown forever.
  - All thirteen principals and all six primary Jaeger pilots receive earned, proportionate conclusions.
  - Zero new primary antagonist introduced in Chapter 35 or 36.
  - Zero cliffhanger. Zero sequel pitch or advertisement.
````

---

<a id="doc-04"></a>

## [DOCUMENT 04 / 09] `CHARACTERS.md`

> **Source path:** `story-workspace/universes/weight-of-the-deep/CHARACTERS.md`
> **Purpose:** 13 reinterpreted Yuu Household AU principals (human), 6 original pilots & supporting cast

````markdown
# CHARACTERS.md — THE WEIGHT OF THE DEEP

> [!CAUTION]
> **STRICTLY PRIVATE PRODUCTION DOCUMENTATION — NEVER PUBLISH.**
> Complete cast configuration covering the **13 reinterpreted `yuu-household` principals** (independent adult human women, `she/her`), the **6 original Jaeger pilots** (Pairs A–C), and **recurring original supporting characters**.

---

## 1. Mandatory `yuu-household` AU Adaptation Declaration

| Element | Status | Rule Applied in *THE WEIGHT OF THE DEEP* |
|---|---|---|
| Core given names (`Yuuna`..`Yuunagi`, `Langley Verica`) | **Retained** | All thirteen recognizable given names retained verbatim. |
| Core personality temperaments, stress habits & speaking cadences | **Retained / Grounded** | Adapted to mature working adults in high-stress disaster professions; no comic-strip caricatures. |
| Pronoun baseline (`she/her` for all 13, incl. `Yuusei` & `Langley`) | **Retained** | Strictly mandatory across all chapters and companion entries. |
| Sacred Timeline legal surnames (`Kanzaki`, `Fujimoto`, `Minase`, `Tachibana`, `Kurose`, `Shiraishi`) | **Discarded** | Replaced with **13 distinct independent AU surnames** so zero biological sibling pairs are implied. *(Flagged in `STORY-PRODUCTION-PLAN.md` §11 for CD confirmation in Pass 2.)* |
| Sacred Timeline family tree (Mizuno grandparents, 6 maternal branches, first-cousin sisterhood) | **Discarded** | Zero shared childhood, zero blood relations, zero collective *Yuu-kai* identity. |
| Sacred Timeline Fukuoka Nishi Ward mansion & shared living | **Discarded** | Characters live separately across Kuroshima City, Matsunami, Oki-Hama, Nagasato, and Complex quarters; paths intersect through work and crisis. |
| Sacred Timeline 2026 ages (`18–21`) & school life | **Modified** | Aged up to **28–39** (as of October 2044) to match senior military, diplomatic, medical, marine, maritime, and business careers. |
| **Langley Verica's droid form** (cat ears, floating triangle body, hover propulsion, USB tail, AI status, system-log voice) | **Discarded** | **`langley_form: "human-au"`** — ordinary human former naval communications specialist. Zero cybernetics, zero robotic speech, zero bracketed UI logs. |
| **Edgi Axel / Axel Zeed** (or any stand-in) | **Omitted / Banned** | Permanently excluded from Fablefold fiction. |
| Household mentors & debts (`50,000 JPY`, *Onikoro* mansion studio) | **Modified / Discarded** | Zero Sacred Timeline mentor trees or Mansion chores; only grounded AU echoes (e.g., Yuusha plays bass guitar off-shift at a dock bar; Yuume runs a tight salvage ledger). |

**Forced Count Check:** Thirteen principals is a casting choice only. Zero organizations, Jaeger counts, evacuation zones, breach metrics, or plot codes use `12` or `13`.

---

## 2. The Thirteen Principal Characters (Non-Pilot Ensemble)

### 01. Morita Yuuna (`Yuuna`) — Heavy Recovery & Mechanical Operations
- **Pronouns / Age (Oct 2044):** `she/her` | **34** (b. `2010-03-12`) | **Height / Build:** 175 cm, broad-shouldered, oil-stained work jacket, scar across left forearm from a 2039 snapped winch chain.
- **Occupation:** Senior mechanical recovery specialist & lead foreman, **Morita Heavy Rigging** (private industrial contractor retained alongside PMDD for crash clearance, structural cutting, and crane/crawler recovery).
- **Residence:** Modest upstairs flat above her Shin-Hamada equipment yard.
- **Personality & Voice:** Aggressive, loud, brutally honest, dryly sarcastic, fiercely loyal to her crew. Speaks clipped, blunt, impatient sentences (`"Tch."`, `"Move before I move you."`); softens only in practical acts (bringing spare gloves, staying behind to check a weld). Under real fear, goes eerily efficient instead of yelling.
- **Internal Conflict & Motivation:** Pride in honest steel work versus bitterness over cleaning up messes made by distant commanders who never see cracked pilings. Needs the PMDD contracts to keep fourteen riggers employed, yet hates signing rushed clearance waivers.
- **Key Relationships:** Friction with **Yuumi** (field welding vs. spec sheets); impatient respect for **Yuusei** (both live on caffeine and impossible deadlines); contracts occasionally with **Yuume** (disapproves of gray-market shortcuts, refuses to let scavengers get crushed); protective gruff ally to **Yuuri** on disaster sites.
- **Character Arc:** Moves from cynical contractor (`"I rig it, I bill it, I go home"`) to voluntarily committing her private crawler barge and crew directly onto an exposed breakwater in Act IV to save the bay's defense line.
- **POV Tier:** **Primary** (`9` chapters).

### 02. Hayashi Yuuri (`Yuuri`) — Emergency Medical Services
- **Pronouns / Age (Oct 2044):** `she/her` | **29** (b. `2015-05-08`) | **Height / Build:** 162 cm, slight frame, neat tied hair, habit of pulling lab-coat or windbreaker cuffs over her wrists when exhausted.
- **Occupation:** Emergency medical nurse-practitioner and Shelter S-2 triage lead, **Kuroshima Disaster Medical Network** (rotates between Kuroshima General's Emergency Annex and elevated highland shelters).
- **Residence:** Small quiet apartment near Route 2 on the lower Matsunami slope.
- **Personality & Voice:** Shy, soft-spoken, gentle, anxious, conflict-avoidant, acutely observant. Apologizes reflexively when startled, whispers dosage checks under her breath, notices micro-shifts in breathing, dehydration, and panic before monitors alert.
- **Internal Conflict & Motivation:** Terrified of making the wrong triage call when resources run out; haunted by a 2041 shelter power-loss death she could not prevent. Wants to stay useful without breaking down.
- **Key Relationships:** Grounded by **Yuunagi**'s quiet calm during post-incident exhaustion; relies on **Langley**'s honest comms updates during shelter blackouts; quietly comforted by **Yuuna**'s fierce boundary-setting around medical tents; treats **Yuuki**'s skeptical neighbors and **Yuume**'s contaminated diver.
- **Character Arc:** Steps past conflict avoidance and reflexive apology when senior physicians are cut off in Act II/IV, executing hard triage, quarantine, and shelter-transfer calls under fire.
- **POV Tier:** **Primary** (`8` chapters).

### 03. Asano Yuuka (`Yuuka`) — Regional Defense Administration
- **Pronouns / Age (Oct 2044):** `she/her` | **39** (b. `2005-10-24`) | **Height / Build:** 168 cm, crisp tailored charcoal coats, restrained poise, faint dark circles hidden under calm focus.
- **Occupation:** Senior Regional Defense Administrator, **Kuroshima Coastal Prefecture** (civil-military liaison desk overseeing regional evacuation policy, resource allocation, emergency budgets, and PMDD host-region agreements).
- **Residence:** High-rise apartment near City Hall overlooking the seawall (sleeps in her office during alert spikes).
- **Personality & Voice:** Calm, mature, diplomatic, fiercely protective of civilians, decisively firm. Speaks measured, polished prose without raising her voice; carries quiet exhaustion and a private longing not to always be the one deciding who waits for buses.
- **Internal Conflict & Motivation:** Trapped between national ministries wanting uninterrupted port shipping, PMDD brass protecting military assets, contractors lobbying for seawall money, and 410,000 residents tired of living out of go-bags.
- **Key Relationships:** Candid sounding board with **Langley** (values Langley's refusal to flatter); strategic friction with **Yuurei** (treaty preservation vs. local lives); manages accountability fallout from **Yuura**'s reporting; coordinates marine alerts with **Yuuko** and **Yuunagi**.
- **Character Arc:** Stops trying to keep every institutional partner satisfied; absorbs political damage by backing the unorthodox Act III plan and insisting on honest public evacuation thresholds instead of reassuring half-truths.
- **POV Tier:** **Primary** (`11` chapters).

### 04. Hasegawa Yuuki (`Yuuki`) — Civilian Resident & Small Business Owner
- **Pronouns / Age (Oct 2044):** `she/her` | **28** (b. `2016-11-30`) | **Height / Build:** 158 cm, messy bob, perpetual cardigan/blanket-scarf vibe, half-lidded dry stare.
- **Occupation:** Sole owner of **Hasegawa Parcel & Print**, a modest Matsunami District corner shop offering copy/print machines, parcel pickup lockers, dry-clean drop-off, instant noodles, batteries, and local bulletin boards.
- **Residence:** Cramped tatami room behind/above the shop.
- **Personality & Voice:** Lazy, deadpan, dry humor, fiercely independent, acutely observant of neighborhood rhythms. Speaks sparingly with sharp comic understatement; quietly built simple automated alert/inventory scripts on a salvaged desktop PC just to avoid standing up unnecessarily.
- **Internal Conflict & Motivation:** Refuses to abandon her parents' paid-off corner property or relocate to cramped inland prefab flats (`Kamo Flats`) just because insurance companies declared Matsunami "Category C exposure." Pretends inertia is indifference when really it is stubborn attachment to normal life.
- **Key Relationships:** Shares effortless cynical banter with **Langley** (old radio-relay customer / friend); avoids **Yuura**'s relentless questioning (yet ends up tipping her off to neighborhood patterns); drinks cheap beer occasionally at **Yuusha**'s harbor haunt; neighborly unspoken alliance with **Yuuri**.
- **Character Arc:** Transitions from detached observer rationing her energy to turning her quiet corner shop into a trusted Matsunami battery/water/paper-map beacon during communications blackouts, choosing staying together over staying comfortable.
- **POV Tier:** **Secondary** (`6` chapters).

### 05. Nishimura Yuura (`Yuura`) — Independent Journalist
- **Pronouns / Age (Oct 2044):** `she/her` | **30** (b. `2014-06-01`) | **Height / Build:** 155 cm, kinetic posture, waterproof shoulder bag crammed with recorders, yellow windbreaker/lanyard.
- **Occupation:** Lead field reporter & co-founder of **Bayline Dispatch**, a small independent regional online/print newsroom covering Kuroshima's coastal life, PMDD procurement, and evacuation failures.
- **Residence:** Shared studio-office near the lower shopping arcade.
- **Personality & Voice:** Energetic, curious, playful, relentless questioner, socially confident. Speaks fast, rhythmic, inquisitive bursts (without cartoonish all-caps spam). Keeps tension alive in crowded briefings and catches casual slips from weary officials.
- **Internal Conflict & Motivation:** Wants public transparency and newsroom survival — small independent journalism nearly went under after advertisers fled the coast. Tempted by flashy scoops that risk fueling civilian panic or exposing unverified leaks.
- **Key Relationships:** Constantly chases **Yuuka**, **Yuume**'s shipping manifests, **Yuuna**'s crew chatter, and **Yuusha**'s harbor gossip; learns restraint from **Langley** and **Yuuri** after an early story causes localized panic at a shelter checkpoint.
- **Character Arc:** Matures from scoop-hungry regional reporter into a disciplined, public-interest journalist whose verified radio/print bulletin guides thousands safely when digital rumors nearly stall Act IV evacuation.
- **POV Tier:** **Secondary** (`6` chapters).

### 06. Kojima Yuumi (`Yuumi`) — Military Procurement & Quality Assurance
- **Pronouns / Age (Oct 2044):** `she/her` | **33** (b. `2011-09-23`) | **Height / Build:** 170 cm, immaculate tailored slate uniform blazer, hair pinned flawlessly, always carries a calibrated caliper case and tablet.
- **Occupation:** Senior Technical Procurement & Quality-Assurance Officer, **PMDD Kuroshima Operations Complex** (contractor audits, bolt/actuator metallurgy certification, hydraulic tolerances, budget compliance).
- **Residence:** Clean minimalist officer apartment overlooking the Complex railhead.
- **Personality & Voice:** Elegant, perfectionist, elitist edge, impeccably polite while delivering icy rebukes. Hates greasy shortcuts, forged stamps, and sloppy paperwork; values craft and standards deeply beneath the hauteur.
- **Internal Conflict & Motivation:** Believes standards are literally what keep pilots from dying in steel coffins. Pressured by superiors and supplier lobbyists to sign provisional waivers on a rushed actuator-valve batch (`Batch V-4`) to keep **KB-05 Gray Cormorant** on schedule.
- **Key Relationships:** Persistent clash with **Yuuna** (spec sheet vs. field weld); audits **Yuume**'s disposal manifests sharply; respects **Yuusei**'s ferocious output while despairing at her desk clutter; pressured politely by **Yuurei** to smooth diplomatic supplier timelines.
- **Character Arc:** Moves from rigid procedural perfectionism to moral courage — issuing a career-risking hold order when defects surface, then learning to authorize calculated, honest field-expedient fixes in Act IV when lives outrank spotless binders.
- **POV Tier:** **Secondary** (`5` chapters).

### 07. Ohno Yuusei (`Yuusei`) — Military Logistics
- **Pronouns / Age (Oct 2044):** `she/her` | **31** (b. `2013-03-21`) | **Height / Build:** 160 cm, wiry, perpetually shadowed eyes, half-drunk canned black coffee always within reach, grease-marked clipboards.
- **Occupation:** Regional Logistics Coordinator, **PMDD Kuroshima Operations Complex** (heavy rail freight, reactor coolant, fuel-reserve allocation for diesel-hybrid `KB-05`, spare-part tracking, crew rotation, crawler-barge scheduling).
- **Residence:** Barely used berth apartment inside the Complex perimeter (regularly sleeps 3 hours on a dispatch-room cot).
- **Personality & Voice:** Workaholic, sleep-deprived, coffee-dependent, rapid multitasker, surprisingly warm and easygoing off-clock with dry unfunny dad jokes. Cuts off rambling briefings (`"Bottom line first. I have two flatbed barges waiting."`).
- **Internal Conflict & Motivation:** Treats every delay as a personal moral failure because she saw a stalled gantry cost a team precious minutes in 2039. Drives herself and her shift supervisors past safe fatigue limits.
- **Key Relationships:** Constantly trims **Yuuko**'s dense presentations; bargains fiercely with **Yuumi** over quarantined spares; contracts **Yuusha**'s tug fleet for wet-cargo moves; works directly alongside **Tomás** and **Hana** on `KB-05` turnaround.
- **Character Arc:** Confronts burnout when fatigue triggers a costly staging mistake in Act II (`Ch. 17`), learning to delegate real authority and design sustainable surge logistics that actually survive Act IV's fourteen-hour operational day.
- **POV Tier:** **Secondary** (`7` chapters).

### 08. Matsuda Yuuko (`Yuuko`) — Intelligence & Strategic Analysis
- **Pronouns / Age (Oct 2044):** `she/her` | **35** (b. `2009-01-20`) | **Height / Build:** 165 cm, crisp shirt sleeves rolled unevenly, signature habit of pushing up **imaginary glasses** (or actual thin-rimmed spare glasses left tucked in a collar) when correcting a flawed statistic.
- **Occupation:** Senior Kaiju Intelligence Analyst, **PMDD Pacific Threat Assessment Cell (Kuroshima Desk)** (behavior modeling, historical emergence comparisons, Buoy Net Alpha acoustic synthesis, threat briefs).
- **Residence:** Book-stacked studio near the Complex transit stop.
- **Personality & Voice:** Highly intelligent, talkative, precise, prone to excited over-explanation and forgetting to eat. Socially adaptable when comfortable, accidentally blunt when correcting sloppy reasoning; quietly crushed when proven wrong.
- **Internal Conflict & Motivation:** Built her reputation on the 2041 *Poisson Interval Emergence Model* used across three Pacific sectors. Clinging to its comfort makes her slow to declare an emergency when anomalies begin in Act I.
- **Key Relationships:** Closest intellectual bond and sparring match with **Yuunagi** (statistical curves vs. living marine ecology); exasperates **Yuusei** and **Langley** with caveats; must translate uncertainty cleanly for **Yuuka** and **Yuurei**; humbled by physical tissue evidence routed through **Yuume**.
- **Character Arc:** Suffers a public analytical failure in Ch. 13 (`K10` arrives 45 days ahead of her curve), discards ego-driven certainty, and builds the humble, cross-disciplinary predictive picture that saves Kuroshima Bay in Act III–IV.
- **POV Tier:** **Primary** (`10` chapters).

### 09. Tanabe Yuume (`Yuume`) — Salvage Industry
- **Pronouns / Age (Oct 2044):** `she/her` | **32** (b. `2012-02-29`, leap year) | **Height / Build:** 160 cm, heavy steel-toe boots (deliberately worn for stature), waterproof utility vest, ledger notebook stained with salt and grease.
- **Occupation:** Owner/operator of **Tanabe Coastal Recovery** (licensed Category-2 Kaiju biological salvage firm at Oki-Hama Flats, squeezed by insurance premiums, strict decontamination fees, and gray-market buyers chasing intact organ glands).
- **Residence:** Modest dock-edge flat overlooking her cold-storage shed.
- **Personality & Voice:** Tough, defensive, tsundere, loudly practical, obsessed with unit prices and fuel burn — secretly tender-hearted and fiercely protective of the displaced fishing-family divers she employs. Stutters or snaps deflectively when caught doing something generous or scared.
- **Internal Conflict & Motivation:** Deeply indebted after a 2042 permit delay wiped her cash reserves; lets a shady broker (`Ryoji Kida`) quietly skim "unclassified trimmings" to pay her crew's medical bills and boat mortgages. Rationalizes risk until biological contamination injures her own diver.
- **Key Relationships:** Frequently subcontracts heavy crane work from **Yuuna** (rough mentorship energy); dreads **Yuumi**'s surprise compliance audits; haggles over wharf access with **Yuusha**; cornered repeatedly by **Yuura**'s manifest requests; turns crucial unlogged tissue over to **Yuunagi** & **Yuuko**.
- **Character Arc:** Breaks free from self-justifying gray-market compromise after a toxic leak hits close to home, turning in critical stolen biological material and broker records in Act III — risking her own company's license and arrest to give the defense team the missing physiological key.
- **POV Tier:** **Primary** (`8` chapters).

### 10. Ueda Yuusha (`Yuusha`) — Maritime Civilian Operations
- **Pronouns / Age (Oct 2044):** `she/her` | **32** (b. `2012-07-23`) | **Height / Build:** 174 cm, windburned, rolled sleeves, scruffy high ponytail, keeps a battered four-string bass guitar strapped inside the wheelhouse locker.
- **Occupation:** Master/Captain of the commercial harbor tug **M/V Kuro-Maru** (vessel escort, disabled-ship towing, buoy maintenance support, emergency wet recovery). Plays bass weekends at *Saltline*, a half-shuttered dock bar.
- **Residence:** Sleeps half the week aboard *Kuro-Maru*'s cramped bunkhouse berth at Mooring 4, other nights in a cluttered harbor walk-up.
- **Personality & Voice:** Carefree, adventurous, messy, magnetic, sociable, dryly perceptive. Drinks heavily off-shift (keeping a quiet lid on guilt over a deckhand lost in the 2036 harbor surge). When a real emergency hits and she locks in **sober**, her voice drops quiet, crisp, and commanding.
- **Internal Conflict & Motivation:** Tells herself she just loves the sea and hates land bureaucracy, keeping one foot offshore so nothing can trap her again. Struggles with whether a harbor tug can make any difference against towering monsters.
- **Key Relationships:** Knows every skipper and smuggler tide in the bay (gives **Yuume** early warnings on risky weather, occasionally gossips with **Yuura**); ferries **Yuunagi**'s offshore sample rigs; drags **Yuuki** out of her shop for ramen; respects **Yuusei**'s grit and secretly slides her real food instead of energy shots.
- **Character Arc:** Puts the bottle away during the rising winter threat, taking sober tactical command of the civilian tug-and-barge acoustic lure & wet-recovery flotilla in Act IV — proving maritime working crews are backbone, not collateral.
- **POV Tier:** **Secondary** (`5` chapters).

### 11. Sakamoto Yuurei (`Yuurei`) — International Relations & Strategic Liaison
- **Pronouns / Age (Oct 2044):** `she/her` | **38** (b. `2006-09-09`) | **Height / Build:** 167 cm, understated vintage wool tailoring, dark lacquered folio case, spotless posture.
- **Occupation:** Senior Diplomatic Liaison, **PMDD East Asia Secretariat** (shuttles between Tokyo, regional treaty conferences, and Kuroshima Base negotiating funding shares, host-nation jurisdiction, Jaeger reassignment requests, and international press framing).
- **Residence:** Quiet serviced apartment near the Otsu high-speed rail hub.
- **Personality & Voice:** Elegant, impeccably polite, refined, strategic, subtly manipulative through institutional precedent and exact recall of dates, memos, and broken clauses. Never raises her voice; treats geopolitics as patient long-form correspondence.
- **Internal Conflict & Motivation:** Believes global cooperation only survives through carefully managed compromises, even when a local city absorbs ugly political costs. Secretly fears that unprecedented Kaiju escalation will fracture the eight-bloc treaty — leaving Kuroshima sacrificed to protect Tokyo and Osaka corridors.
- **Key Relationships:** Courteous ideological sparring partner with **Yuuka** (international treaty stability vs. regional survival); leans gently on **Yuumi**'s schedule waivers; keeps **Yuura** at arm's length with carefully framed briefings; quietly unsettled by **Yuunagi**'s plain-spoken moral clarity (immune to diplomatic flattery).
- **Character Arc:** When precedent fails in Act III, **Yuurei** burns years of carefully hoarded diplomatic capital and exposes a quiet ministry hedging memo to hold allied naval support inside Kuroshima Bay rather than letting the city be written off.
- **POV Tier:** **Secondary** (`5` chapters).

### 12. Watanabe Yuunagi (`Yuunagi`) — Marine Biology & Environmental Research
- **Pronouns / Age (Oct 2044):** `she/her` | **33** (b. `2011-04-22`) | **Height / Build:** 164 cm, sun-softened hands, olive field parka over knit sweaters, carries waterproof sample vials and cedar-scented hand salve.
- **Occupation:** Senior Marine Biologist, **Kuroshima Marine Research Institute (KMRI — "Tidehouse")** (benthic/pelagic ecology, Kaiju tissue bioassay, marine contamination audits, cooperative science liaison to PMDD).
- **Residence:** Small timber-frame coastal cottage with a potted herb porch tucked behind the KMRI ridge.
- **Personality & Voice:** Warm, patient, deeply grounded, empathetic listener — contrasted with a rare, chilling quiet authority ("dead-calm whisper, unblinking eye contact") when people dump toxic ichor, ignore dying marine ecosystems, or falsify safety tests.
- **Internal Conflict & Motivation:** Loves the coastal ocean as a living system, not merely a battlefield backdrop. Watches military leaders and salvage profiteers treat Kuroshima Bay as disposable water while struggling to turn academic caution into urgent operational warnings.
- **Key Relationships:** Primary scientific partner to **Yuuko** (living biology checks raw statistics); rides **Yuusha**'s boat for deep-water casts; quiet emotional refuge for **Yuuri**; stern moral foil to **Yuume**'s salvage shortcuts and **Yuurei**'s sanitized environmental footnotes.
- **Character Arc:** Moves from cautious institute adviser to commanding scientific lead inside the Act III–IV operations room — ensuring the final countermeasure exploits genuine Kaiju physiology without poisoning Kuroshima Bay for a generation.
- **POV Tier:** **Secondary** (`7` chapters).

### 13. Langley Verica (`Langley`) — Civilian Emergency Communications *(EXPLICITLY HUMAN)*
- **Pronouns / Age (Oct 2044):** `she/her` | **34** (b. `2010-11-04`) | **Height / Build:** 166 cm, shoulder-length dark charcoal hair tucked behind one ear, blue-grey eyes, practical dark weatherproof shell jacket, worn canvas belt pouch holding RF multimeter and spare patch leads. **Zero cat ears, zero robotic features, zero droid traits, zero AI behavior.**
- **Occupation:** Lead Coordinator, **Kuroshima Regional Emergency Communications Hub ("Relay Nine" — Takadake Hill)**. Former JMSDF naval radio/signals petty officer (`2028–2036`, left service after the 2036 Cape Takanami engagement damaged her hearing slightly in her left ear — faint tinnitus in quiet rooms). Manages municipal warning sirens, broadcast towers, hardened fiber/microwave relays, and civil-military data bridges.
- **Residence:** Modest concrete-block house halfway up Takadake Hill, ten minutes from the relay bunker.
- **Personality & Voice:** Independent, cynical, bitingly sarcastic, technically unflappable, observant of human evasions. Speaks in crisp, plain, dry human English — **never** robotic cadence, **never** bracketed system alerts, **never** emotionless AI phrasing. Dislikes corporate buzzwords, fragile single-point-of-failure apps, and bureaucrats who cut backup-generator budgets.
- **Internal Conflict & Motivation:** Left the navy convinced institutions treat communications crews as expendable switches until silence hits. Keeps analog VHF, paper frequency cards, and diesel backup running out of stubborn professional distrust — yet resists risking her heart on a city she assumes is slowly being abandoned.
- **Key Relationships:** Brutally honest daily channel to **Yuuka** (the one person who tells the Administrator when a siren battery is dead); shares effortless dry banter with **Yuuki** (regular drop-off at Matsunami shop); coordinates shelter radio checks with **Yuuri** and naval frequency windows with **Yuusei** & **Yuuko**.
- **Character Arc:** Stops standing apart behind cynical detachment — personally staying on the exposed Takadake ridge under storm surge and severed trunks in Act IV to hand-rig microwave/analog relays so both Jaegers and evacuating families stay connected.
- **POV Tier:** **Primary** (`9` chapters).

---

## 3. Original Jaeger Pilot Ensemble (Supporting Protagonists — Pairs A–C)

*Strictly independent from the thirteen principals. Diverse genders, nationalities, service histories, rivalries, and Drift limits.*

| Pair / Jaeger | Name | Gender / Age / Origin | Prior Background | Temperament, Rivalry & Drift Risk | Arc Summary |
|---|---|---|---|---|---|
| **Pair A** (`KB-02 Iron Breakwater`) | **Kenji Takahashi** | Male, `36`, Japanese (Yokosuka) | Ex-JMSDF submarine ballast engineer; survivor of 2038 cockpit loss | Stoic, heavily cautious, distrusts flashy intercept doctrines; clashes with **Soraia**; subtle hand tremor masked by grip wraps | Moves from stubbornly carrying the old bay alone to mentoring younger pilots and sacrificing his aging rig cleanly in Act IV |
| **Pair A** (`KB-02 Iron Breakwater`) | **Elena Navarro** | Female, `31`, Filipino-Spanish (Subic/Manila) | Former commercial salvage-crane diver & Saturation bell tech | Blunt, warm-hearted, fiercely loyal to Kenji; hides worsening bilateral **Drift-bleed migraines** from Yuumi's medical audit | Learns loyalty is not concealing failure — forces honest medical grounding after Ch. 31/35 instead of burning out silently |
| **Pair B** (`KB-04 Pelagic Lance`) | **Soraia Mendes** | Female, `27`, Brazilian (São Paulo) | Former civil-aviation test pilot & coastal rescue instructor | Razor-sharp, competitive, textbook-disciplined, secretly defensive about never having held a solo city defense; clashes hard with **Kenji** | Learns doctrine fails against biological chaos; trusts civilian sonar/salvage data and Kenji's rough brawling judgment by Act IV |
| **Pair B** (`KB-04 Pelagic Lance`) | **David Okafor** | Male, `29`, British-Nigerian (Portsmouth) | Former Royal Navy sonar/hydrography specialist | Calm, dryly humorous, empathetic listener; conceals residual phobia of blind black water after 2041 launch capsize | Faces deep-water darkness directly during Act IV's night chokepoint holding operation |
| **Pair C** (`KB-05 Gray Cormorant`) | **Hana Park** | Female, `26`, South Korean (Busan) | Former ROK Army self-propelled artillery fire-direction officer | Crisp, diligent, anxious to prove `KB-05` isn't a wasteful political compromise; flags early valve-pressure variance to **Yuumi** | Grows from defensive junior gunner into calm fire-control anchor under brutal recoil failures |
| **Pair C** (`KB-05 Gray Cormorant`) | **Tomás Reyes** | Male, `33`, Mexican-American (San Diego) | Veteran Mark-II mechanical tester; knee brace from 2039 harness snap | Grounded, dry, skeptical of PR tours and rushed politician inspections; steady big-brother voice to Hana | Anchors `KB-05`'s improvised brace recovery during Ch. 31's structural failure, earning permanent retirement respect |

---

## 4. Key Original Supporting Cast (Non-Exhaustive — Lived-In World)

| Name | Role & Affiliation | Story Function |
|---|---|---|
| **Rear Admiral Haruo Fujikawa** | PMDD Kuroshima Sector Commander (male, `54`, ex-JMSDF destroyer captain) | Pragmatic military commander balancing national directives, scarce Jaegers, and Yuuka's civilian deadlines; **not** a cartoon villain — makes understandable hard mistakes. |
| **Dr. Makoto Shimada** | Chief Emergency Physician, Kuroshima General (male, `47`) | Mentors Yuuri; cut off on the east bridge during Act II/IV surges, leaving Yuuri holding triage authority. |
| **Ryoji Kida** | Gray-market salvage broker / freight consolidator (male, `44`) | Smooth, pragmatic middleman exploiting permit bottlenecks and desperate divers; pressures **Yuume** and moves intact biological tissue outside PMDD vaults. |
| **Tetsuo Nomura** | Veteran salvage diver, *Tanabe Coastal Recovery* (male, `49`) | Former tuna fisherman pushed into hazardous bio-recovery; suffers Ch. 12/14 toxic ichor exposure that shatters Yuume's rationalization. |
| **Kayo Sugimoto** | Elderly Matsunami laundromat neighbor (female, `68`) | Represents residents who refuse to abandon paid-off homes after three prior evacuations; anchors Yuuki's & Yuuri's civilian stakes. |
| **Chief Mechanic Rina Endo** | Senior bay mechanic, `KB-02` Hangar Bay 2 (female, `37`) | Works directly under Yuusei & Yuumi; gives the maintenance crews distinct faces beyond the named principals. |
| **Sub-Director Henrik Lindholm** | PMDD Procurement Oversight, European Bloc rep (male, `51`) | Diplomatic/budget counterweight to **Yuurei** and **Yuumi**, pushing accelerated `KB-05` certification to appease contributor capitals. |
| **Captain Daisuke Mori** | Harbor Patrol / Coast Guard Cutter *Satsuki* (male, `41`) | Conventional maritime counterpart to **Yuusha**'s tug; enforces exclusion lines and coordinates picket depth-charge safety arcs. |
| **Mika Horiuchi** | Junior broadcast technician, *Relay Nine* (female, `25`) | Works under **Langley**; reinforces that emergency comms is a team shift, not a solo genius desk. |
| **Wataru Aoki** | Contractor rep, *Shinko Heavy Alloys* (male, `46`) | Polite corporate face of the defective `Batch V-4` actuator-valve substitution controversy (`Ch. 11`, `17`, `21`). |
| **Nagasato Elder Shuzo Hara** | Retired coastal boatbuilder, Nagasato Village (male, `73`) | Voices why outer-cove residents keep returning inside red lines (`Ch. 8`, `23`). |
| **Commander Mei-Ling Zhou** | Remote allied liaison, `KS-01 Kure Vigil` (female, `39`) | Brief radio/briefing contact confirming Shikoku/Osaka sector is pinned by secondary threats (`Ch. 20`, `26`, `29`). |

*(Note: Verified zero name overlaps with `yuu-household` Sacred Timeline legal surnames, zero duplicate first names, zero Axel stand-in.)*
````

---

<a id="doc-05"></a>

## [DOCUMENT 05 / 09] `WORLDBUILDING.md`

> **Source path:** `story-workspace/universes/weight-of-the-deep/WORLDBUILDING.md`
> **Purpose:** Kuroshima Bay geography, 2029-2045 history, PMDD/conventional forces, Jaeger engineering, Kaiju biology & salvage economy

````markdown
# WORLDBUILDING.md — THE WEIGHT OF THE DEEP

> [!CAUTION]
> **STRICTLY PRIVATE PRODUCTION DOCUMENTATION — NEVER PUBLISH.**
> Complete geographic, historical, institutional, economic, mechanical, and biological specification for the `weight-of-the-deep` AU.
> Clearly separates **real-world engineering/scientific foundations** from **fictional near-future systems**.

---

## 1. Historical Baseline (2029–2045)

| Year / Date | Event | World Consequences |
|---|---|---|
| **2029-08-14** | **First Emergence** (*Port Arisawa Incident*, fictional Pacific industrial bay) | Initially misclassified as tsunami/industrial vessel collision; devastated outer port before naval gunfire finally drove off / sank a Grade I/II pioneer organism. Revealed existence of the deep-ocean rupture (**Kuroshio Fracture**, ~420 km SE of Kuroshima Bay, ~6,800 m depth). |
| **2030** | **Conventional Warfare Phase** | Destroyers, submarines, fighter squadrons, and coastal artillery prove inadequate against mineralized carapace and regenerative tissue density at acceptable civilian proximity. |
| **2030-03-21** | **Ogasawara-East Nuclear Strike** *(Single attempt)* | Offshore pelagic nuclear detonation targets a second Grade II/III emergence. **Fails** to eliminate the threat cleanly; leaves a persistent irradiated fisheries exclusion zone and heavy international diplomatic rupture. Triggers the binding **Non-Nuclear Pacific Protocol** (2030). *(Zero real-world WMD instructions depicted.)* |
| **2031–2033** | **Jaeger Development & PMDD Founding** | **Treaty of Manila-Yokohama (2031)** establishes the **Pacific Maritime Defense Directorate (PMDD)** among **8 Pacific Rim & Maritime Partner Blocs**. Mark-I prototypes suffer catastrophic hydraulic, knee-joint shear, and thermal failures. First operational Mark-I enters service **2033-05-10**. |
| **2034–2038** | **The Jaeger Era** | Construction of regional Operations Complexes (including **Kuroshima Coastal Operations Complex**, completed 2035), formal **Grade I–V Kaiju taxonomy**, dual-pilot **Drift** certification academies, and **2036 Cape Takanami Battle** (leaves Red Wharf vitrified/restricted; costs Langley her naval hearing margin and Yuusha a deckhand). |
| **2039–2042** | **Social Adaptation** | Permanent 18 m stepped concrete seawalls, **5 evacuation corridors**, **PMDD Mutual Catastrophe Insurance Pool**, **Kaiju Tissue Recovery Act (2040)** legalizing licensed bio-salvage, thriving black market, abandoned outer coves, and permanent inland prefab settlements (`Kamo Flats`). |
| **2043–Sep 2044** | **Escalation Preamble** | Global emergence intervals gradually tighten (~110 days in 2040 → ~75 days in 2043 → ~48 days in summer 2044). Budget fatigue hits contributor capitals; procurement shortcuts accelerate. |
| **Oct 2044 – Apr 2045** | **Main Story Window** | `2044-K09` (Oct 12), `2044-K10` (Nov 11, 30 days later), `2044-K10B` acoustic/scout breach spike (Nov 28, 17 days later), `2045-K11` paired apex operation (`Jan 10, 2045`), Epilogue (`Apr 12, 2045`). |

---

## 2. Geography of Kuroshima Bay (Fictional Japanese Pacific Region)

Horseshoe-shaped deepwater bay opening **southeast** toward the open Pacific. Outer headlands (**Cape Kuroshima** SW, **Cape Takanami** NE) narrow the entrance to a **7.4 km mouth ("Kuroshima Gate")** over a **38 m rocky basalt sill** (crucial tactical feature in Act IV). Deep trench Breach sits **~420 km SE** at **~6,800 m** abyssal depth.

```text
                      [Otsu Inland Town & Rail Hub]
                     /   Route 1-2   \   Route 3-4    \ Route 5
      [Shelters S-1, S-2]    [Kamo Prefab Flats]    [Oki-Hama Flats]
                  \          /        |             (Salvage Yards &
        [Kuroshima City / Old Town]   |              Quarantine Pads)
        (18m Concrete Seawall Arc)    |                      |
             /              \    [Matsunami Dist.]      [Red Wharf /
   [Commercial Harbor]       \   (Yuuki's Shop)          Cape Takanami]
    (Mooring 4: Yuusha)       \                          (2036 Excl. Zone)
            |             [Shin-Hamada Industrial]           |
   [PMDD Operations Complex]   (Yuuna's Yard)            [KMRI "Tidehouse"]
   (3 Drydock Bays, Rail Ramp)                           (Yuunagi's Labs)
            \                                                /
      === Cape Kuroshima ===  [Kuroshima Gate]  === Takanami Rocks ===
                              (7.4 km / 38m sill)
                    [Nagasato Cove - 11 km SW]
                                  |
                     [Buoy Net Alpha: 40-180 km]
                                  |
                   [Kuroshio Fracture / Breach: 420 km SE]
```

*Auxiliary Landmark:* **Takadake Hill ("Relay Nine" — 310 m elevation, NW ridge behind City & Matsunami)** — clear line-of-sight microwave/VHF coverage across the whole bay and outer Gate.

### Travel & Scale Benchmarks (Maintain Strictly in Prose & Timeline)
- **Shin-Hamada Industrial → Harbor Mooring 4:** 15–20 min truck (35+ min during alert jams).
- **City Hall → PMDD Complex Gate:** 25 min staff car / 18 min dedicated service rail.
- **Matsunami District → Shelter S-2 (Route 2):** 25–35 min on foot uphill; 8–12 min bus (clear) or 90+ min (surge gridlock).
- **Harbor Mooring 4 → Kuroshima Gate (38 m sill):** ~45 min tugboat cruise at 10–12 knots; **~25 min** fast Coast Guard cutter.
- **Relay Nine → Shelter S-2:** 14 min switchback road (vulnerable to storm landslips).
- **Jaeger Complex Ramp → Gate Edge:** **~55–70 min** submerged barge tow / coastal wading crawl (massive wake & ballast checks). *No instant teleports.*

---

## 3. International Defense Structure & Conventional Armed Forces

### Pacific Maritime Defense Directorate (PMDD)
- **Governance:** **8 Pacific Rim & Maritime Partner Blocs** (including Japan, South Korea, Philippines/ASEAN maritime group, North American Pacific states, Australia/NZ, South American Pacific bloc, European Maritime Contributor desk, Indian Ocean observer-funder).
- **Political Reality:** Contributor nations retain sovereign vetoes over **nuclear protocols**, **national waters**, and **their funded Jaegers' basing rights**. A PMDD regional commander **cannot** unilaterally commandeer Japanese municipal utilities, force civilian businesses open, or strip another nation's Jaeger without diplomatic sign-off (`Yuuka` + `Yuurei`'s domain).
- **Funding & Oversight:** Joint annual defense levy + host-nation infrastructure matching + licensed salvage royalties. Parliamentary inquiries and cost-overrun audits routinely push procurement toward premature certification (`Batch V-4` actuator valves!).

### Active Conventional Military Forces (Indispensable Throughout Novel)
- **Maritime:** AEGIS-class picket destroyers (escort, sonar tracking, anti-surface stand-off fire), diesel-electric quiet-patrol submarines (deep acoustic tracking), Coast Guard cutters (*Satsuki* et al., exclusion enforcement & SAR).
- **Aviation:** Maritime patrol aircraft (sonobuoy drops, radar, thermal sweeps), heavy strike fighters (standoff bunker/decoy munitions, chaff/flare illumination), SAR/medevac helicopters.
- **Land / Support:** Coastal mobile artillery batteries (harassing/marking flares, secondary armor fire), combat engineer bridging/demolition units, military police perimeter checkpoints, automated/rail heavy logistics, disaster signal corps.
- **Why Conventional Forces Alone Fail:** Sustained kinetic/missile strikes can *wound, steer, blind, or bleed* a Grade I–III creature over hours, but fail to crack silica-keratin dorsal plates rapidly inside civilian standoff ranges — and heavy deep-sea concussive barrages near urban bays shatter seawalls, windows, and hospitals via shock propagation. **Combined arms** (conventional tracking, herding, pressure-cycling + Jaeger physical pinning/close-range force + civil comms/evac) is essential.

---

## 4. Jaeger Engineering Philosophy (2013 *Pacific Rim* — ZERO *Uprising*)

> **Real-World vs. Fictional Engineering Disclaimer:** In strict real-world physics, a 75 m solid steel humanoid would exceed 30,000–50,000 metric tons and collapse ordinary soils, while bipedal joints face extreme torque limits. For *THE WEIGHT OF THE DEEP*, Jaegers use **explicitly fictional near-future cellular titanium-ceramic composite framing and hollow ballast/coolant chambers** to achieve operational masses of **~6,800–8,400 metric tons** (heavier and more grounded than cinema publicity figures while keeping bays, barges, and asphalt reactions viscerally believable). **Never pretend fictional alloy specs or Drift bridges are real-world engineering facts.**

### Core Physical Design Constraints
- **Inertia & Momentum:** Full-body pivot takes several seconds; a forearm strike requires torso torque, braced feet, and mechanical follow-through. A missed punch carries momentum off-balance.
- **Actuation:** Hybrid hydraulic-electromechanical muscle bundles fed by high-pressure seawater/glycol cooling loops. Venting steam blinds nearby decks and burns unprotected metal.
- **Power & Heat:** Compact shielded thermal-fission cores (`KB-02`, `KB-04` turbine-capacitor assist) or diesel-turbine hybrid (`KB-05` — chosen due to local anti-nuclear politics). Combat heat spikes force **mandatory cooldown vents**; over-pushing risks seal blowouts or core scram.
- **Ground Pressure & Falls:** Walking on harbor silt sinks footplates half a meter; a hard knock-down shatters quay pilings, ruptures fuel mains, and throws secondary debris blocks across streets.
- **Deployment & Logistics:** Rail crawler gantries lower hulls onto twin-hull semi-submersible carrier barges (or heavy shallow-water wading ramps). **No effortless helicopter storm air-drops.** A 60-minute combat clash demands **4–14+ days of drydock inspection, weld NDT checks, and seal swaps** (`KB-02` suffers cracked hip/knee mounts requiring weeks in Act III).

### Active Fleet Roster (Small, Memorable — Zero Dozens-of-Mechs Bloat)

| Unit | Class / Year | Height / Mass | Drive / Weapons | Pilots | Status at Ch. 01 |
|---|---|---|---|---|---|
| **`IRON BREAKWATER` (`KB-02`)** | Mark-III Heavy Brawler (`2036`) | `74 m` / `~7,900 t` | Shielded thermal core; twin pneumatic captive-bolt impact rams; heavy dorsal tow winch/cable | **Kenji Takahashi** & **Elena Navarro** | Active, high-mileage fatigue, aging hip/knee pins |
| **`PELAGIC LANCE` (`KB-04`)** | Mark-IV Maritime Interceptor (`2040`) | `78 m` / `~6,800 t` | Dual capacitor banks + compact thermal turbine; gas-driven harpoon-anchor tether; hydraulic armor-piercing stake & forearm parry shields | **Soraia Mendes** & **David Okafor** | Active (in coastal overhaul until late Oct / ready Ch. 10 & 13) |
| **`GRAY CORMORANT` (`KB-05`)** | Mark-IV Heavy Support / Artillery (`2042`) | `71 m` / `~8,400 t` | Diesel-turbine hybrid + surge battery (no nuclear core; wide silt footpads; massive fuel-hose dependency); twin 180 mm smoothbore sabot/concussive depth mortars; grapple shears | **Hana Park** & **Tomás Reyes** | **In drydock refit / QA hold** (disputed `Batch V-4` actuator valve!) |
| **`KURE VIGIL` (`KS-01`)** *(Allied Ref Only)* | Mark-III Regional Unit (`2037`) | `73 m` / `~7,600 t` | Stationed in Osaka/Shikoku Sector; cited/radio-linked to show PMDD continent-wide stretch | Commander Mei-Ling Zhou (liaison) | Damaged/pinned on secondary coast during Act II–III |

### The Drift (Grounded Operational Rules)
- Splits immense bilateral sensorimotor load between two synchronized human minds (`left/right hemispheric relays`).
- **Training Requirement:** `9–14 months` to certify a stable pair. Strangers cannot jump into a cockpit and fight effectively.
- **Load Ceiling:** Above heavy-combat draw, **4 hours** is the safe operational redline before core neural heat triggers nausea, tremors, nosebleeds, and delayed millisecond response.
- **Mandatory Recovery:** `36 hours` medical stand-down after combat-grade Drift drops. Violating recovery degrades sync stability (`Ch. 17`, `Ch. 31`).
- **Memory Bleed:** Strictly involuntary sensory/emotional flashes under trauma or calibration fault — **never** convenient mind-reading exposition.

---

## 5. Kaiju Extradimensional Biology & Taxonomy

### Origin & Breach Mechanism (`Kuroshio Fracture`)
- **Physical Phenomenon:** A stable ~1.2 km **spatial-metric rupture** on the abyssal floor (`6,800 m`, 420 km SE) bridging Earth's Pacific to a hyper-dense, sulfur-rich, high-pressure **extradimensional marine ecosystem** (speculative fiction, non-magical).
- **Why They Reach the Surface & Why They Are Aggressive:** Driven through as a one-way pressure/thermal gradient valve during **tectonic/thermal pulsing** on the far side. Earth's warm, low-pressure, oxygen-rich surface waters are **biologically hostile** to them (decompression stress, oxidative heat runaway), making emerged organisms disoriented, hyper-aggressive, and magnetically drawn toward **strong coastal heat/acoustic signatures** (power stations, industrial plants, port radar/sonar, lingering 2030 radiothermal scar).
- **Key Anatomy (Consistent Fictional Biochemistry):**
  - **Copper-iron hybrid respiratory pigments** + **ammonia-buffered acidic ichor** (caustic to standard steel/skin; volatile vapors cause respiratory burns and eye injury).
  - **Silica-keratin laminated dorsal carapace** (deflects ordinary shell fragments, spreads blunt shock).
  - **Dual-stage pressure-compensation ballast sac** *(central scientific discovery across Ch. 7, 15, 22, 24)* — allows trench-to-surface migration, **but creates a fatal thermal-cavitation vulnerability** when rapidly cycled between cold deep-water pressure bursts and surface ascent, causing internal heat runaway and venting along the **ventral chest seam**.
  - **Low-frequency vestibular/mineral nodules** (found in K09, linked to abyssal harmonic resonance and paired-clutch acoustic signaling).
- **Environmental Impact:** Shed ichor and dead tissue trigger localized **hypoxia, algal collapse, sulfide blooms, benthic fish kills, and toxic runoff** into coastal water intakes.

### Grade I – Grade V Classification

| Grade | Typical Mass / Profile | Ecological Role / Behavior | Known Story Instances |
|---|---|---|---|
| **Grade I** | `<2,000 t` | Juvenile / stray benthic forager | Historical early-2030s encounters |
| **Grade II** | `2,000–4,500 t` | Scout / coastal scavenger (`Forager`) | **`2044-K09` (*SHIO-GAKE*, "Tide-Scraper")** — Ch. 01; late-Nov breach probe (`K10B` acoustic scout) |
| **Grade III** | `4,500–8,000 t` | Heavy pelagic predator / brawler (`Crusher`) | **`2044-K10` (*KAZE-NE*, "Brim-Back")** — Ch. 13 |
| **Grade IV** | `8,000–14,000 t` | Deep-water dominant / brood-anchor (`Siege`) | **`2045-K11` (*FUKA-MI*, "Deep-Anchor")** — Ch. 28–34 |
| **Grade V** | `>14,000 t` | Theoretical worst-case class (unconfirmed in story; never used as cheap power-creep finale) | Historical projection models only |

*(Note: Why the Breach quiets at the end of the novel: Deep bathymetry & hydrothermal telemetry seeded in Ch. 7, 15, 22 establish that the 2043–2045 surge matches a **finite cyclic thermal-pressure pulse** along the Fracture's far wall — peaking with the paired clutch and then **subsiding into confirmed low-flux dormancy** post-Jan 2045. Zero magic portal-closing bomb.)*

---

## 6. Civilian Society & Disaster Economy

- **Permanent Warning System:** Three-tier sirens (`Amber Advisory`, `Crimson Landfall`, `Black Shelter-In-Place`) broadcast via **Relay Nine** + cell-tower push + analog VHF backup + harbor foghorn chains.
- **Evacuation & Inequality:** Wealthier inland commuters own reinforced cars & secondary apartments in Otsu; dockworkers, fishers, and elderly shopkeepers rely on buses, concrete shelters (`S-1`–`S-4`), and cheap prefab housing (`Kamo Flats`). Many refuse to abandon paid-off homes after multiple false alarms.
- **Insurance & Reconstruction:** Standard insurers exclude Kaiju damage; the **PMDD Mutual Catastrophe Pool** pays partial capped reimbursements only after months of structural audit — sparking fierce reconstruction-contract bidding and community cynicism.
- **Culture & Adaptation:** Schools run monthly harbor-drill races; street-corner parcel shops sell crank radios next to instant ramen; offshore "wall-watcher" disaster tourists irritate local skippers; Kaiju silhouette decals show up on cheap umbrellas and dock-bar coasters.

### Kaiju Salvage Economy (6 Legal/Illegal Channels & Hazards)

| Tier | Channel | Regulation & Real-World Stakes |
|---|---|---|
| 1 | **Government-Authorized Recovery** | PMDD quarantine teams claim primary organs/black-box tissue immediately post-kill. |
| 2 | **Licensed Commercial Salvage** | Registered firms (e.g., *Tanabe Coastal Recovery*) cut, neutralize, weigh, and haul authorized **carapace plate, structural bone, mineralized tendon** under strict permits & negative-pressure sheds. |
| 3 | **Independent Scavenging** | Desperate coastal boats darting inside exclusion tapes (Red Wharf) after storms to scrape loose shards or leaked lipids. High fatality/burn risk. |
| 4 | **Illegal Biological Trafficking** | Brokers (`Ryoji Kida`) buying **intact catalyst/vestibular glands, unrefined blood-derived coagulants, unlogged amber-lipid sacs** for underground biotech, high-end industrial polymers, and illegal collector labs. |
| 5 | **Scientific Procurement** | KMRI / universities competing against slow PMDD red tape for fresh non-formalin-wrecked tissue. |
| 6 | **Black-Market Distribution** | Container-port mislabeled refrigeration drums routed outside customs — risks **acute ammonia/sulfide burn exposure, contamination of fish docks, and toxic drainage into coastal intakes**. |
````

---

<a id="doc-06"></a>

## [DOCUMENT 06 / 09] `TIMELINE.md`

> **Source path:** `story-workspace/universes/weight-of-the-deep/TIMELINE.md`
> **Purpose:** Verified Gregorian 2029-2045 historical & 36-chapter timeline ledger plus repair/injury continuity

````markdown
# TIMELINE.md — THE WEIGHT OF THE DEEP

> [!CAUTION]
> **STRICTLY PRIVATE PRODUCTION DOCUMENTATION — NEVER PUBLISH.**
> Authoritative verified Gregorian chronology (`2029–2045`) and **36-chapter Production Timeline Ledger**.
> All weekdays verified programmatically against the proleptic Gregorian calendar.

---

## 1. Historical Pre-Story Ledger (`2029–2044`)

| Date | Day | Event | Anchor / Downstream Impact |
|---|---|---|---|
| `2029-08-14` | Tue | First Emergence (*Port Arisawa Incident*) | Reveals deep-ocean Breach (**Kuroshio Fracture**, ~420 km SE of Kuroshima Bay). |
| `2030-03-21` | Thu | Ogasawara-East Nuclear Strike | Single failed nuclear response; irradiated exclusion corridor; **Non-Nuclear Pacific Protocol** signed late 2030. |
| `2031-06-18` | Wed | Treaty of Manila-Yokohama | Establishes **PMDD** (8 Pacific Rim & Maritime Partner Blocs); funds Mark-I prototypes. |
| `2033-05-10` | Tue | First Operational Jaeger Deployment | Marks start of the Jaeger Era after catastrophic Mark-I test failures. |
| `2035-09-04` | Tue | Kuroshima Coastal Operations Complex opens | Three drydock bays + rail ramp + reactor-coolant ponds come online on Cape Kuroshima. |
| `2036-10-08` | Wed | Cape Takanami Battle (Red Wharf) | Leaves Red Wharf restricted; **Langley** suffers mild left-ear loss & exits JMSDF; **Yuusha** loses a deckhand in harbor surge. |
| `2038-04-17` | Sat | **Kenji Takahashi** loses first co-pilot | Causes enduring cockpit caution and hand-tremor history. |
| `2039–2042` | — | Seawall, Shelters & Salvage Act | 18 m seawall, 5 evac corridors, `Kaiju Tissue Recovery Act (2040)`, `Kamo Prefab Flats` open. |
| `2040-11-12` | Mon | **KB-04 Pelagic Lance** commissioned | Mark-IV coastal interceptor enters Kuroshima Bay fleet. |
| `2041-07-09` | Tue | Shelter power-loss death (**Yuuri**); **David** launch capsize | Shapes both characters' Act II/IV crisis decisions. |
| `2042-08-22` | Fri | **KB-05 Gray Cormorant** commissioned | Non-nuclear diesel-turbine hybrid; enters delayed supplier trials with `Batch V-4` valve controversy. |
| `2042–2044` | — | Emergence intervals shorten | `~110d (2040)` → `~75d (2043)` → `~48d (summer 2044)`. **Yuuko**'s *Poisson* baseline still forecasts `~75d` spacing. |

---

## 2. Main Story Timeline Ledger (`2044-10-12` to `2045-04-12`)

| Ch. | Working Title | Date | Day | Time Window | Primary Location(s) | Elapsed Since Prev. | Key Operational / Recovery Notes |
| :---: | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **01** | The Weight of Giants | `2044-10-12` | Wed | `19:40–23:15` | Relay Nine, Kuroshima Gate, Matsunami | — | **`2044-K09` (*SHIO-GAKE*, Grade II)** intercepted & felled; autumn squall; `KB-02` deployed, `KB-04` in overhaul. |
| **02** | After the Sirens | `2044-10-13` | Thu | `06:15–15:30` | Shelter S-2, East Quay, Shin-Hamada | `+7h` | First light damage triage, displaced residents, K09 tow-in clearance begins. |
| **03** | The Machine That Cannot Walk Alone | `2044-10-14` | Fri | `07:00–18:00` | PMDD Complex (Bays 1–3, Railhead) | `+1d` | `KB-02` post-fight NDT inspection (~12-day repair window starts); `KB-05` valve audit tension introduced. |
| **04** | What the Dead Are Worth | `2044-10-15` | Sat | `05:30–14:20` | Oki-Hama Salvage Flats, Quarantine Pad | `+1d` | Authorized K09 carcass breakdown; **missing intact vestibular organ** occurs overnight before inventory seal. |
| **05** | A City Under Warning | `2044-10-16` | Sun | `09:00–20:30` | Matsunami District, Bayline Newsroom | `+1d` | Ordinary weekend recovery routine, insurance friction, shop life, local media coverage. |
| **06** | The People Behind the Map | `2044-10-17` | Mon | `08:30–19:00` | City Hall Annex, Relay Nine, PMDD Conf. | `+1d` | Regional defense meeting; 8-bloc cost friction; siren backup battery shortfall flagged. |
| **07** | Beneath the Waterline | `2044-10-18` | Tue | `06:45–17:30` | KMRI "Tidehouse", Buoy Net Alpha pier | `+1d` | Hydrothermal sulfide spike + pre-emergence benthic fish deaths logged. |
| **08** | The People Who Go Back | `2044-10-20` | Thu | `08:00–18:45` | Nagasato Cove, Mooring 4, Kamo Flats | `+2d` | Returning residents defy outer-cove advisories; harbor tow economics & community ties. |
| **09** | An Uneasy Pattern | `2044-10-22` | Sat | `13:00–22:00` | PMDD Threat Cell, City Hall | `+2d` | **End Act I.** Acoustic echo-beats noticed; Yuuko's *Poisson* model projects next emergence `~Dec 26` (~75d); command splits on alert posture. |
| **10** | Readiness | `2044-10-28` | Fri | `06:00–19:30` | PMDD Complex, Sync Deck, Drydock | `+6d` | `KB-02` exits 14-day fatigue repair window; `KB-04` returns from coastal overhaul; Elena masks mild Drift migraine. |
| **11** | The Price of Safety | `2044-11-02` | Wed | `09:30–20:00` | Tokyo-link Conf., Prefecture, Oki-Hama | `+5d` | Reconstruction bidding + *Shinko Heavy Alloys* `Batch V-4` expedited waiver dispute; permit squeeze on Yuume. |
| **12** | Black Water | `2044-11-06` | Sun→Mon | `21:00–03:30` | Red Wharf (Excl. Zone), Oki-Hama Shed | `+4d` | Unauthorized salvage extraction; **Tetsuo Nomura** suffers caustic ichor splash & vapor exposure; intact K09 organ glimpsed in cold box. |
| **13** | Contact | `2044-11-11` | Fri | `16:20–21:40` | Buoy Net Alpha, Kuroshima Gate, Seawall | `+5d` | **`2044-K10` (*KAZE-NE*, Grade III)** arrives **30 days after K09 (45 days early!)**; bypasses active sonar; `KB-04` + `KB-02` repel it with severe collateral damage. |
| **14** | The Cost of Impact | `2044-11-12` | Sat | `04:00–17:00` | Kuroshima General, S-2, East Quay, Shed | `+6h` | Mass civilian displacement; `KB-04` leg actuator cracked; Nomura hospitalized with ichor burns; Soraia/David shaken by Drift fracture. |
| **15** | Evidence | `2044-11-16` | Wed | `08:00–18:30` | KMRI Labs, PMDD Threat Cell | `+4d` | K10 tissue matches K09 mineral harmonic signature (paired-clutch hypothesis formed, **not yet proven**); fresh intact organ still missing from PMDD vault. |
| **16** | The Evacuation Line | `2044-11-20` | Sun | `05:30–21:00` | Route 2, Shelter S-2, Matsunami, Relay Nine | `+4d` | False-positive surge alert tests evac bottlenecks; cell-tower overload exposes Relay Nine microwave gap; Yuura's hurried bulletin causes brief choke-point panic. |
| **17** | Broken Readiness | `2044-11-24` | Thu | `07:30–18:00` | PMDD Complex Bay 3 (`KB-05`), Dispatch | `+4d` | **`Batch V-4` actuator valve cracks during live load test**; exhausted **Yuusei** misses secondary part mismatch; **Yuumi** issues career-risking QA hold order sidelining `KB-05`. |
| **18** | No Safe Coast | `2044-11-28` | Mon | `14:00–23:30` | City Hall, Threat Cell, Relay Nine | `+4d` | **End Act II.** **`2044-K10B`** (17 days post-K10!) scout-pulse probe triggers offshore abyssal anomaly; multi-organism thermal inversion approaching bay confirmed. |
| **19** | The Damage Report | `2044-12-01` | Thu | `08:00–17:30` | Prefecture, Bayline, Complex, Oki-Hama | `+3d` | Regional emergency posture; incomplete casualty/repair counts; competing institutional narratives; `KB-02` & `KB-04` both degraded. |
| **20** | An Unacceptable Probability | `2044-12-05` | Mon | `10:00–20:00` | PMDD Strategic Room, Diplomatic Link | `+4d` | Secret 8-bloc debate: evacuate Kuroshima indefinitely & cede outer bay vs. hold; `KS-01 Kure Vigil` confirmed pinned in Shikoku sector. |
| **21** | The Machine in Pieces | `2044-12-10` | Sat | `06:30–19:00` | Hangar Bays 1–3, Morita Rigging Yard | `+5d` | Full engineering audit: `KB-02` hip-pin fatigue, `KB-04` corrosion, `KB-05` valve replacement backlog (30+ day repair truth; zero overnight magic fix). |
| **22** | What the Ocean Remembers | `2044-12-15` | Thu | `07:00–21:30` | KMRI Wet Lab, Buoy Telemetry Room | `+5d` | **Core biological discovery (partial):** deep bathymetry reveals finite thermal-pressure inversion peaking mid-January; dual-stage ballast sac theory **requires intact organ tissue** to calibrate frequency. |
| **23** | The Ones Who Stay | `2044-12-20` | Tue | `08:30–22:00` | Matsunami, Shelter S-2, Nagasato, Mooring 4 | `+5d` | Winter cold snap; residents weigh evacuation fatigue against debt & roots; **Yuusha** commits to staying sober for winter watch. |
| **24** | The Salvage Question | `2044-12-26` | Mon | `13:00–22:30` | Oki-Hama Flats, Abandoned Cold Storage | `+6d` | **Yuume** intercepts Ryoji Kida's shipment & turns over **intact K09 vestibular/ballast organ** + manifest ledger via **Yuuna** to KMRI, accepting legal liability. |
| **25** | A Different Approach | `2045-01-02` | Mon | `09:00–19:00` | PMDD Joint Planning Hall (New Year's lock-in) | `+7d` | Organ assay confirms cavitation-pressure weakness (`Operation Cold Floor`): tug acoustic lure + naval depth-charge cycling + Gate chokepoint + braced `KB-05` mortar line + `KB-02`/`KB-04` physical pin. |
| **26** | Authorization | `2045-01-05` | Thu | `10:00–21:00` | Tokyo Ministerial Link, Prefecture | `+3d` | **Yuurei** expends diplomatic archive leverage to secure naval escort & halt bay-abandonment order; **Yuuka** locks public evac rules. |
| **27** | The Last Preparation | `2045-01-08` | Sun | `05:00–22:30` | Complex Bays, Mooring 4, Relay Nine | `+3d` | **End Act III.** `KB-05` cleared with machined replacement valves (`1` residual brace weld noted as risk); paced surge shifts replace burnout; pilot sync briefings; analog radio backups loaded. |
| **28** | The Warning | `2045-01-10` | Tue | `04:30–11:00` | Relay Nine, City Hall, Shelters S-1–S-4 | `+2d` | Acoustic spike hits Buoy Net Alpha 160 km out; Crimson Landfall alert; staged evacuation across Routes 1–5 begins cleanly. |
| **29** | All Stations | `2045-01-10` | Tue | `11:00–17:15` | Mooring 4, Complex Ramp, Threat Cell, `KB-05` | `cont.` | Full combined-arms deployment: destroyers/subs take outer arc; `KB-02`/`KB-04` barge-out to Gate; `KB-05` braces on basalt reef; **Yuusha**'s tug rigs towed acoustic array. |
| **30** | The First Blow | `2045-01-10` | Tue | `17:15–18:50` | Kuroshima Gate (38 m sill), Harbor Arc | `cont.` | **Action I.** **`2045-K11` (*FUKA-MI*, Grade IV)** + escort enter Gate at dusk; winter chop; heavy inertial contact, naval flare/screening fire; civilian radio watch. |
| **31** | Structural Failure | `2045-01-10` | Tue | `18:50–19:55` | Basalt Reef, Gate West Flank, Relay Nine | `cont.` | **Action II.** `KB-05` recoil brace snaps (echoing Act II/III defect); `KB-02` suffers catastrophic knee shear; blast pressure severs Relay Nine primary fiber trunk. |
| **32** | The Human Perimeter | `2045-01-10` | Tue | `19:55–21:05` | Shelter S-2, Matsunami, Route 2, Breakwater | `cont.` | Parallel blackout surge: **Yuuri** holds triage in dark; **Yuuki** opens neighborhood lantern/battery station; **Yuura** broadcasts verified route bulletin; **Yuume**'s salvage crew + **Yuuna** launch manual cable/rig support barge. |
| **33** | The Deepest Point | `2045-01-10` | Tue | `21:05–22:25` | Gate Sill, KMRI Link, `KB-04`, *Kuro-Maru* | `cont.` | **Action III.** Timed depth-charge cavitation + towed lure force `FUKA-MI` thermal ascent; **Drift temp climbs past 4-hr ceiling** (nosebleeds, lag); **Yuunagi** adjusts burst cadence live from thermal readings. |
| **34** | The Weight of the Deep | `2045-01-10` | Tue | `22:25–23:55` | Gate Sill, Basalt Reef, Takadake Ridge | `cont.` | **Climax.** **Yuuna** anchors field-brace splice; **Langley** holds analog microwave bridge on exposed ridge; `KB-04` pins flank + `KB-02` uses final torque to hold jaw/chest open; `KB-05` fires braced ventral sabot volley; **`FUKA-MI` felled seaward of inner seawall** (`KB-02` crippled/immobile, total peak combat Drift `~6.5 hrs`). |
| **35** | After the Battle | `2045-01-13` | Fri | `07:00–20:00` | Shelters, Hospital, Gate Salvage, Complex | `+3d` | Immediate heavy aftermath: shattered outer breakwater, pilot medical grounding (`Elena`), `KB-02` declared unrecoverable hull, **Yuume** cooperates with inquiry, **Yuurei** hands over treaty audit. |
| **36** | A Coast Again | `2045-04-12` | Wed | `08:00–19:30` | Matsunami, Seawall, KMRI, Shin-Hamada | `+3 mo` | **Epilogue** (exact 6-month mark from Ch. 01 Wed `2044-10-12`). Bathymetry confirms Breach low-flux dormancy; rebuilt seawall crane traffic; grounded closure across all 13 principals & 6 pilots. Zero cliffhanger. |

---

## 3. Injury, Repair & Evacuation Continuity Check
- **`KB-02` Fatigue/Repair:** Oct 12 battle → 14-day NDT repair (exits Oct 28, Ch. 10) → Nov 11 battle (`K10`) minor stress → Dec 10 audit flags hip-pin fatigue → Jan 10 battle (`K11`) fatal knee shear → Jan 13 hull decommissioned.
- **`KB-04` Overhaul/Repair:** In coastal overhaul Oct 12 → exits Oct 28 (Ch. 10) → Nov 11 leg actuator crack → 4-week refit (ready Dec 28 / Jan 8, Ch. 27) → survives Jan 10 with heavy armor/salt damage.
- **`KB-05` Valve Hold:** `Batch V-4` flagged Ch. 03/11 → live crack Ch. 17 (`Nov 24`) → QA hold → emergency machined batch installed by `Jan 8` (`45 days` elapsed, realistic!) with 1 documented secondary brace weld limit that triggers Ch. 31 failure.
- **Tetsuo Nomura:** Exposed `Nov 6–7` (Ch. 12) → hospitalized `Nov 12` (Ch. 14) → still in respiratory rehab in Ch. 24/35 (never magically fine next chapter!).
- **Elena Navarro:** Subtle migraines Ch. 10 → worsens under Dec overload → post-Ch. 34 Drift spike grounds her permanently in Ch. 35.
- **Langley Verica:** Left-ear tinnitus since 2036; worsened temporarily by Ch. 34 ridge blast shock; wears ear protection properly in Ch. 36.
- **Evacuation Periods:** Ch. 01–02 (`~18 hrs`), Ch. 13–14 (`~36 hrs`), Ch. 16 false alarm (`~12 hrs`), Ch. 28–35 (`~72 hrs` peak emergency + phased return by Ward through late January).
````

---

<a id="doc-07"></a>

## [DOCUMENT 07 / 09] `CONTINUITY.md`

> **Source path:** `story-workspace/universes/weight-of-the-deep/CONTINUITY.md`
> **Purpose:** AU isolation audit, equipment/character state trackers & knowledge boundaries

````markdown
# CONTINUITY.md — THE WEIGHT OF THE DEEP

> [!CAUTION]
> **STRICTLY PRIVATE PRODUCTION DOCUMENTATION — NEVER PUBLISH.**
> Strict boundary register separating AU baseline, historical background, planned main-story events, character knowledge, Sacred Timeline isolation, and optional speculative future opportunities.

---

## 1. Canon Isolation Verification

| Check | Status | Notes |
|---|---|---|
| `continuity_category` | `AU` | Strictly isolated from `SACRED-TIMELINE`. |
| `story_expansion_plan` | `standalone-with-potential` (Level 2) | One standalone novel; zero confirmed sequel/prequel/trilogy/spin-off. |
| Sacred Timeline family tree / Mizuno grandparents / Fukuoka | **Zero Import** | Completely independent Japanese region (**Kuroshima Bay**), independent surnames, independent biographies. |
| Household living arrangement (*Yuu-kai* mansion) | **Zero Import** | All 13 principals reside separately and hold independent jobs. |
| **Langley Verica** form | **`human-au`** | Ordinary human ex-naval signals petty officer (`she/her`). Zero droid, AI, cat-ear, or robotic-speech traits. |
| Pronouns (`she/her` for all 13 incl. `Yuusei` & `Langley`) | **Verified** | Enforced across every document and chapter plan. |
| **Axel / Edgi Axel / Axel Zeed** exclusion | **Verified** | Zero appearance, alias, surrogate, or reader avatar. |
| Forced `12` / `13` plot mechanics | **Verified Zero** | `3` local Jaegers + `1` allied ref; `5` evac routes; `8` PMDD blocs; `16` buoys in Net Alpha; `4` shelters. |
| *Pacific Rim* 2013 vs. *Uprising* | **Verified** | 2013 industrial mass/inertia only. Zero *Uprising* drone swarms, teen pilots, agile parkour, or Mount Fuji plot. |
| Canon pack integrity (`story-workspace/canon-packs/yuu-household/`) | **Untouched (Read-Only)** | Zero edits made to canon pack files. |

---

## 2. Established AU Facts (`CONFIRMED AU BASELINE` — Pre-Chapter 01)

- World year starts October 2044 (15 years post-2029 First Emergence).
- **Kuroshio Fracture** sits ~420 km SE of Kuroshima Bay at ~6,800 m depth; single failed nuclear attempt (`2030-03-21`) produced the **Non-Nuclear Pacific Protocol** and an irradiated offshore fishing exclusion corridor.
- **PMDD** coordinates 8 Pacific Rim & Maritime Partner Blocs; contributor states retain national sovereignty vetoes over waters, basing, and nuclear bans.
- **Kuroshima Bay** population dropped from ~640,000 (pre-2029) to ~410,000 (2044). Permanent 18 m concrete seawall, 4 elevated shelters (`S-1`–`S-4`), 5 evacuation corridors, Red Wharf 2036 exclusion zone.
- All 3 local Jaegers are operationally constrained: `KB-02` aged/fatigued, `KB-04` completing coastal overhaul, `KB-05` held up by `Batch V-4` actuator valve dispute.
- **Kaiju Tissue Recovery Act (2040)** licenses commercial carapace/bone recovery while intact internal organs remain PMDD restricted property — creating an active black market routed via container-port brokers (`Ryoji Kida`).

---

## 3. Historical Background vs. Main-Story Events (Planned)

- **Historical (`2029–2042`):** Fixed in `TIMELINE.md` §1 and `WORLDBUILDING.md` §1. Characters may remember these events differently (e.g., **Yuusha**'s guilt over 2036 differs from PMDD's triumphant press summary of Cape Takanami!).
- **Main-Story Planned (`2044-10-12` to `2045-04-12`):** Executed strictly across 36 chapters (`Batch One`: Ch. 01–18; `Batch Two`: Ch. 19–36). Nothing here updates `SACRED-TIMELINE` or any other AU.

---

## 4. Key State Continuity Trackers (Update After Every Batch in Pass 2)

### Equipment / Asset State
| Asset | Ch. 01 | Mid-Act II (Ch. 14–18) | Start Act IV (Ch. 28) | End State (Ch. 36) |
|---|---|---|---|---|
| `KB-02 Iron Breakwater` | Operational (high-mileage) | Active post-14d repair; fatigue rising | Operational (patched hip pin) | **Decommissioned** (knee shear Ch. 31/34; hull awaiting salvage/memorial dismantling) |
| `KB-04 Pelagic Lance` | Coastal overhaul | Damaged leg actuator (Ch. 13/14) | Operational (refit complete) | Damaged/repairable; undergoing standard 2045 overhaul |
| `KB-05 Gray Cormorant` | Drydock QA hold (`Batch V-4`) | Live valve crack (Ch. 17) | Operational (machined valves; 1 brace weld limit) | Operational after recoil-brace rebuild; active bay anchor |
| `Relay Nine` (Takadake Hill) | Online (aging diesel backups) | Cell overload exposed (Ch. 16) | Hardened + analog VHF staged | Fiber trunk rebuilt; dual-redundant microwave permanently funded |
| `M/V Kuro-Maru` (Yuusha) | Active harbor tug | Active (minor dock ding) | Rigged with towed acoustic lure | Returned to harbor escort; hull dented/repaired |
| *Morita Heavy Rigging* crawler barge | Active crane barge | Active post-K10 clearance | Pre-staged at breakwater | Severely strained winch; repaired via full-rate municipal contract |
| *Tanabe Coastal Recovery* shed | Active, debt-squeezed | Sealed for bio-leak (Ch. 14–19) | Frozen assets / pending audit | Restructured under strict co-op license post-testimony |
| `Kuroshima Gate` Outer Breakwater | Intact (2039 spec) | Scarred (Ch. 13) | Intact minus storm surge | **Breached west section** under active 2045 concrete caisson rebuild |

### Key Character Status Continuity (Zero Reset Between Scenes)
- **Tetsuo Nomura:** Exposed to caustic ichor in Ch. 12 → hospitalized Ch. 14 → chronic lung scarring & rehab through Ch. 35/36.
- **Elena Navarro:** Hides migraines Ch. 10 → worsens Ch. 21 → grounded permanently post-Ch. 34 Drift spike (Ch. 35).
- **Yuusei:** Chronic sleep deprivation Ch. 03/10 → costly staging miss Ch. 17 → forced shift delegation Ch. 27 → finishes Ch. 36 sleeping a full night for once.
- **Yuume:** Gray-market debt Ch. 04/11/12 → whistleblower handover Ch. 24 → formal regulatory probation/fine (NOT miraculous pardon!) in Ch. 35–36.
- **Yuura:** Early over-eager bulletin misstep Ch. 16 → corrected editorial verification protocol Ch. 28/32 → wins public trust without glorifying crisis.

---

## 5. Character Knowledge Boundaries (Snapshot — Detail in `CLUE_LEDGER.md`)

- **Nobody** starts Ch. 01 knowing the emergence interval is collapsing into a paired-clutch thermal inversion.
- **Yuuko** genuinely believes her *Poisson* interval model (`~75d`) is sound through Ch. 09 and into Ch. 13's alert!
- **Yuume** does not understand the *scientific* importance of the intact K09 organ until Ch. 15/24 — to her, it is first a high-value liability kept off the books.
- **PMDD Command (Fujikawa)** does not know about `Ryoji Kida`'s stolen K09 specimen until Ch. 24, nor about the full `Batch V-4` vendor substitution paper trail until Ch. 17/21.
- **Civilians (Yuuki, neighborhood)** rely purely on Relay Nine alerts, *Bayline Dispatch*, and visible harbor motion — never psychic briefings on tactical HQ secrets.

---

## 6. Speculative Future Opportunities (Not Canon Commitments — Zero Story Impact)

See `CLUE_LEDGER.md` §4C for full separation. Summary:
- **Authorized continuations:** `NONE`.
- **Optional independent setting ideas (private only):** Other PMDD coastal sectors (`KS-01 Kure Vigil` / Shikoku coast), historical 2029–2033 Mark-I era, international treaty desk politics, or independent deep-ocean research — **zero hooks planted at Ch. 36**.
````

---

<a id="doc-08"></a>

## [DOCUMENT 08 / 09] `STORY_OUTLINE.md`

> **Source path:** `story-workspace/universes/weight-of-the-deep/STORY_OUTLINE.md`
> **Purpose:** Executive 4-act / 2-batch matrix & verified POV tally across 13 principals + 6 pilots

````markdown
# STORY_OUTLINE.md — THE WEIGHT OF THE DEEP

> [!CAUTION]
> **STRICTLY PRIVATE PRODUCTION DOCUMENTATION — NEVER PUBLISH.**
> Executive structural overview for all **36 chapters** across **4 acts** and **2 production batches**.
> Full 14-field chapter-by-chapter production entries live in [`STORY-PRODUCTION-PLAN.md`](./STORY-PRODUCTION-PLAN.md) §7.

---

## 1. Structural Architecture

- **One Continuous Standalone Novel:** **36 chapters** (~`89,850` calibrated center words; range `81,800–97,900`; `~6.0–7.5 hrs` at `200–250 wpm`).
- **Four Acts (9 chapters each):**
  - **Act I (Ch. 01–09) — *The World That Learned to Live with Monsters*** (`~20,775 w` center): Establish lived-in Kaiju society, all 13 principals, pilot fleet, salvage market, science baseline, and first uneasy data anomalies.
  - **Act II (Ch. 10–18) — *The Cost of Defense*** (`~22,275 w` center): Escalate through political economy, illegal salvage hazards, a premature Grade III strike shattering analytical assumptions, evacuation strain, a major QA/readiness failure, and a regional existential warning.
  - **Act III (Ch. 19–27) — *The Failure of the Old Plan*** (`~20,900 w` center): Reckon with attrition and political retreat proposals, verify engineering limits, uncover partial biological truth + turn over stolen intact tissue, forge **Operation Cold Floor**, secure diplomatic authorization, and stage final readiness.
  - **Act IV (Ch. 28–36) — *The Weight of the Deep*** (`~25,900 w` center): Execute one continuous 24-hour winter storm defense (`Ch. 28–34`, ~`6.5 hrs` peak combat Drift), absorb structural failure and civilian perimeter pressure, deliver earned combined-arms climax, show heavy 3-day aftermath (`Ch. 35`), and close cleanly 6 months post-Ch. 01 (`Ch. 36`).
- **Production Batches (Management Only — Zero Narrative Split):**
  - **Batch One:** Chapters **01–18** (`~43,050 w` center) — **NO ending at Chapter 18.**
  - **Batch Two:** Chapters **19–36** (`~46,800 w` center).

---

## 2. Quick Chapter & POV Matrix

| Ch. | Title | Act | Batch | Date (Day) | Calibrated Mid (w) | POV Characters |
| :---: | :--- | :---: | :---: | :--- | ---: | :--- |
| 01 | The Weight of Giants | I | 1 | `2044-10-12` (Wed) | 2,850 | Langley, Kenji, Yuuki |
| 02 | After the Sirens | I | 1 | `2044-10-13` (Thu) | 2,225 | Yuuri, Yuuna |
| 03 | The Machine That Cannot Walk Alone | I | 1 | `2044-10-14` (Fri) | 2,525 | Yuusei, Yuumi, Hana |
| 04 | What the Dead Are Worth | I | 1 | `2044-10-15` (Sat) | 1,975 | Yuume, Yuuna |
| 05 | A City Under Warning | I | 1 | `2044-10-16` (Sun) | 1,975 | Yuuki, Yuura |
| 06 | The People Behind the Map | I | 1 | `2044-10-17` (Mon) | 2,525 | Yuuka, Yuurei, Langley |
| 07 | Beneath the Waterline | I | 1 | `2044-10-18` (Tue) | 2,200 | Yuunagi, Yuuko |
| 08 | The People Who Go Back | I | 1 | `2044-10-20` (Thu) | 1,975 | Yuusha, Yuuri, Yuuka |
| 09 | An Uneasy Pattern | I | 1 | `2044-10-22` (Sat) | 2,525 | Yuuko, Yuunagi, Yuuka |
| 10 | Readiness | II | 1 | `2044-10-28` (Fri) | 2,025 | Yuusei, Yuumi, Elena |
| 11 | The Price of Safety | II | 1 | `2044-11-02` (Wed) | 2,475 | Yuuka, Yuurei, Yuume |
| 12 | Black Water | II | 1 | `2044-11-06` (Sun→Mon) | 2,275 | Yuume, Yuuna, Yuura |
| 13 | Contact | II | 1 | `2044-11-11` (Fri) | 2,900 | Yuuko, Langley, Soraia, Kenji |
| 14 | The Cost of Impact | II | 1 | `2044-11-12` (Sat) | 2,575 | Yuuri, Yuuna, David, Yuume |
| 15 | Evidence | II | 1 | `2044-11-16` (Wed) | 2,250 | Yuuko, Yuunagi |
| 16 | The Evacuation Line | II | 1 | `2044-11-20` (Sun) | 2,575 | Langley, Yuuri, Yuuki, Yuura |
| 17 | Broken Readiness | II | 1 | `2044-11-24` (Thu) | 2,525 | Yuumi, Yuusei, Tomás |
| 18 | No Safe Coast | II | 1 | `2044-11-28` (Mon) | 2,675 | Yuuka, Yuuko, Langley |
| 19 | The Damage Report | III | 2 | `2044-12-01` (Thu) | 1,975 | Yuuka, Yuura, Yuusei, Yuume |
| 20 | An Unacceptable Probability | III | 2 | `2044-12-05` (Mon) | 2,425 | Yuuko, Yuurei, Yuuka |
| 21 | The Machine in Pieces | III | 2 | `2044-12-10` (Sat) | 2,475 | Yuuna, Yuumi, Elena |
| 22 | What the Ocean Remembers | III | 2 | `2044-12-15` (Thu) | 2,475 | Yuunagi, Yuuko |
| 23 | The Ones Who Stay | III | 2 | `2044-12-20` (Tue) | 2,200 | Yuuki, Yuuri, Yuusha |
| 24 | The Salvage Question | III | 2 | `2044-12-26` (Mon) | 2,025 | Yuume, Yuuna |
| 25 | A Different Approach | III | 2 | `2045-01-02` (Mon) | 2,525 | Yuuko, Yuunagi, Kenji, Yuusei |
| 26 | Authorization | III | 2 | `2045-01-05` (Thu) | 2,225 | Yuuka, Yuurei |
| 27 | The Last Preparation | III | 2 | `2045-01-08` (Sun) | 2,575 | Yuusei, Yuumi, Langley, Soraia |
| 28 | The Warning | IV | 2 | `2045-01-10` (Tue) | 2,575 | Langley, Yuuka, Yuuri |
| 29 | All Stations | IV | 2 | `2045-01-10` (Tue) | 2,625 | Yuusei, Yuusha, Yuuko, Hana |
| 30 | The First Blow | IV | 2 | `2045-01-10` (Tue) | 3,300 | Kenji, Soraia, Yuusha, Yuura |
| 31 | Structural Failure | IV | 2 | `2045-01-10` (Tue) | 3,275 | Tomás, Yuuna, Langley, Elena |
| 32 | The Human Perimeter | IV | 2 | `2045-01-10` (Tue) | 2,525 | Yuuri, Yuuki, Yuura, Yuume |
| 33 | The Deepest Point | IV | 2 | `2045-01-10` (Tue) | 3,300 | David, Yuunagi, Yuuko, Yuusha |
| 34 | The Weight of the Deep | IV | 2 | `2045-01-10` (Tue) | 3,500 | Kenji, Soraia, Hana, Yuuna, Langley |
| 35 | After the Battle | IV | 2 | `2045-01-13` (Fri) | 2,525 | Yuuka, Yuuri, Yuume, Elena, Yuurei |
| 36 | A Coast Again | IV | 2 | `2045-04-12` (Wed) | 2,275 | Yuuki, Yuuka, Yuunagi, Yuuna |

---

## 3. POV Balance Tally (13 Principals + 6 Original Pilots)

- **Primary Principals (Target High Weight):**
  - `Yuuka`: **11** | `Yuuko`: **10** | `Langley`: **9** | `Yuuna`: **9** | `Yuuri`: **8** | `Yuume`: **8** *(Total: 55 segments)*
- **Secondary Principals (Meaningful Arcs, No Cameo Starvation):**
  - `Yuunagi`: **7** | `Yuusei`: **7** | `Yuuki`: **6** | `Yuura`: **6** | `Yuumi`: **5** | `Yuusha`: **5** | `Yuurei`: **5** *(Total: 41 segments)*
- **Original Jaeger Pilots (Recurring Supporting Protagonists — Zero Hijack):**
  - `Kenji Takahashi`: **5** | `Elena Navarro`: **4** | `Soraia Mendes`: **4** | `Hana Park`: **3** | `David Okafor`: **2** | `Tomás Reyes`: **2** *(Total: 20 segments)*
- **Ratio Check:** **96** civilian/institutional/industrial/science POV segments (~83%) vs. **20** cockpit/pilot POV segments (~17%). Honors Prompt §3.3 & §15 completely!
````

---

<a id="doc-09"></a>

## [DOCUMENT 09 / 09] `CLUE_LEDGER.md`

> **Source path:** `story-workspace/universes/weight-of-the-deep/CLUE_LEDGER.md`
> **Purpose:** Private 20-entry Clue & Reader Attention Details Ledger + §4 Long-Term Continuity & Expansion Record

````markdown
# CLUE_LEDGER.md — THE WEIGHT OF THE DEEP

> [!CAUTION]
> **STRICTLY PRIVATE PRODUCTION DOCUMENTATION — NEVER PUBLISH.**
> Follows `CLUE_AND_CONTINUITY_LEDGER_TEMPLATE.md`.
> Never copy hidden truth, payoffs, red-herring flags, or §4 speculative opportunities into Supabase, `CHAPTER_SUMMARIES.json`, `COMPANION_DATA.json`, or spoiler-blind chat replies.

---

## 1. Story Identification

- **Story Title / Slug:** `THE WEIGHT OF THE DEEP` / `weight-of-the-deep`
- **Primary Genre / Secondary Genres:** Science Fiction / Military Science Fiction, Mecha, Disaster Fiction, Action, Political Drama, Social Drama, Survival
- **Continuity Classification:** `new-au` (`AU`, `standalone-au`, isolated from `SACRED-TIMELINE`)
- **Story Expansion Plan (1–6):** `standalone-with-potential` (Level 2)
- **Series / Shared Universe ID:** `null`
- **Last Updated:** Pass 1 Planning Baseline (Zero chapters drafted)

---

## 2. Reader-Facing Details vs. Production-Only Clue Ledger

| ID | Detail / Clue / Object / Anomaly | Category | First Appearance | Reader-Facing Emphasis | What Reader Knows at Intro | Key Character Knowledge | Hidden Truth / Actual Significance (SPOILER) | Status Type | Payoff Ch.(s) | Resolution Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `CLU-001` | `2044-K09` arrives **18 hrs off** predicted thermal pulse & veers around **Buoy #7** | `anomaly` | `Ch. 01` | Tactical remark + paused reaction from Langley/radar | Odd approach angle; shrugged off as rough weather | Langley notices; PMDD logs as "storm scatter" | Early evidence of non-random vestibular/acoustic orientation tied to paired-clutch migration | `genuine` | `Ch. 07, 09, 15` | `open` |
| `CLU-002` | Hard mineral **vestibular nodules** found in K09's gill/throat cavity during tow-in | `evidence` | `Ch. 02 / Ch. 04` | Concrete description beside ordinary salvage mud | Unusual glittering dense stone lumps in damaged jaw | Yuuna sees slag-like hardness; Yuume tags as "Grade-B mineral" | Biological harmonic resonator matching sub-acoustic echo-beats at the Breach | `genuine` | `Ch. 07, 22, 24, 25` | `open` |
| `CLU-003` | **`Batch V-4` actuator valve substitution** (*Shinko Heavy Alloys* paper stamp mismatch) | `evidence` | `Ch. 03` | Yuumi pauses over faint burr + ink difference on checklist | Bureaucratic friction slowing `KB-05` certification | Yuumi & Hana flag; Henrik pushes waiver anyway | Defective sub-alloy causes live test crack (Ch. 17) and forces secondary brace weld limit that snaps in Ch. 31 | `genuine` | `Ch. 11, 17, 21, 31` | `open` |
| `CLU-004` | **Missing intact K09 organ container** (`Drum #14`, logged "ruptured/lost at sea") | `object` | `Ch. 04` | Off-balance manifest weight & quiet dock hand-off | Looks like routine sloppy salvage paperwork | Yuume knows diver kept a sealed freezer box; PMDD assumes ruptured | Stolen intact **dual-stage pressure-ballast & vestibular organ** sold to Ryoji Kida; needed later to unlock the Grade IV cavitation weakness | `genuine` | `Ch. 12, 15, 24, 25` | `open` |
| `CLU-005` | **Aging battery banks & single-path fiber trunk** at **Relay Nine** | `location` | `Ch. 06` | Langley taps corroded terminal & cites unfunded budget memo | Normal underfunded municipal infrastructure | Langley & Yuuka know; Tokyo cuts request anyway | Cell overload fails in Ch. 16; fiber trunk snaps from Gate blast shock in Ch. 31, forcing Langley's manual analog microwave bridge | `genuine` | `Ch. 16, 27, 31, 34` | `open` |
| `CLU-006` | **Pre-emergence benthic fish die-offs & rising sulfide** *before* K09 arrived | `anomaly` | `Ch. 07` | Contrasted against routine quarterly ocean charts | Strange early ecological shift | Yuunagi alarmed; brass sees "seasonal current" | Early proof that the Fracture's hydrothermal inversion is driving organisms outward in advance of surface arrivals | `genuine` | `Ch. 15, 22, 36` | `open` |
| `CLU-007` | **Yuuko's 2041 *Poisson* Interval Forecast** (`~75 days` → predicts next arrival ~Dec 26) | `evidence` | `Ch. 09` | Highlighted confidence band on briefing wall | Sounds mathematically rigorous and reassuring | Yuuko trusts it; Yuunagi warns biology ignores smooth averages | **Wrong model / institutional blind spot.** Fails catastrophically when `K10` strikes Nov 11 (45 days early!) — forces Yuuko's humility arc | `misleading` | `Ch. 13, 15, 20` | `open` |
| `CLU-008` | **Sub-acoustic "echo-beats"** between emergence windows | `anomaly` | `Ch. 09` | Quiet hydrophone playback in darkened room | Unexplained metallic/biological thrum | Yuuko suspects buoy resonance artifact at first | Paired-clutch signaling between scout (`K10`), probe (`K10B`), and dominant Grade IV (`K11`) synchronizing shelf approach | `genuine` | `Ch. 15, 18, 22, 25` | `open` |
| `CLU-009` | **Elena Navarro's masked tremor / pill blister** tucked inside flight locker | `character` | `Ch. 10` | Quiet pause before helmet seal | Shows veteran pilot fatigue | Elena knows; Kenji half-suspects; Yuumi blind to it | Worsening bilateral Drift-bleed migraines; pushes past redline in Ch. 31/33, forcing permanent medical grounding in Ch. 35 | `genuine` | `Ch. 21, 31, 34, 35` | `open` |
| `CLU-010` | **Red Wharf smuggling channel & unlabeled cold-storage drums** | `object` | `Ch. 12` | Caustic vapor frosting concrete seam | Hazardous illegal salvage business | Yuume & Kida know; Yuura gets partial blurry lead | Exposes Tetsuo Nomura (chronic lung burn) and provides the physical trail allowing Yuume to intercept the intact K09 organ in Ch. 24 | `genuine` | `Ch. 14, 19, 24` | `open` |
| `CLU-011` | **`KB-02` hairline hip/knee mounting pin stress** flagged in maintenance log | `object` | `Ch. 03 / Ch. 10` | Grease-pencil chalk mark left on bay floor sheet | Routine aging wear on an 8-year-old hull | Chief Endo & Yuusei track; pushed back for deployment | Combines with Ch. 13 load spike and Ch. 31 brutal lateral tackle to cause catastrophic knee shear & hull decommissioning | `genuine` | `Ch. 21, 31, 34, 35` | `open` |
| `CLU-012` | **Unmarked "Bay-Retreat Contingency" annex memo** inside Tokyo treaty binder | `promise` | `Ch. 11 / Ch. 20` | Yuurei taps a pale blue tab quietly before closing folio | Hints at standard disaster planning | Yuurei knows exact date & author; Yuuka suspects | Draft ministry directive ready to abandon Kuroshima Bay to protect Tokyo/Osaka corridors — Yuurei burns diplomatic capital in Ch. 26 to block it | `genuine` | `Ch. 20, 26, 35` | `open` |
| `CLU-013` | **David Okafor's micro-hesitation staring down deep dark harbor slip** | `character` | `Ch. 14` | One tactile breath holding railing after `K10` battle | Lingering shock after cockpit loss | Soraia notices & misreads briefly as hesitation | Residual fear of black water from 2041 capsize; paid off in Ch. 33's submerged Gate pressure-hold sequence | `genuine` | `Ch. 27, 33` | `open` |
| `CLU-014` | **43-day quiet gap between Nov 28 (`K10B`) and Jan 10 (`K11`)** | `red-herring` | `Ch. 18–20` | Politicians claim threat subsided & cut overtime | Reader may momentarily wonder if crisis peaked early | Some Tokyo delegates argue stand-down; Yuunagi & Yuuko see rising deep pressure | Not de-escalation — `FUKA-MI` stabilizing buoyancy/thermal load for the trench inversion spike! | `misleading` | `Ch. 22, 28` | `open` |
| `CLU-015` | **Kuroshima Gate 38 m basalt sill & dual-stage ballast pressure-cycling** | `foreshadowing` | `Ch. 01 / Ch. 22 / Ch. 25` | Tide chart note + tug depth sounder remark | Ordinary port navigation hazard | Yuusha knows every shelf rock; Yuunagi discovers valve physics via K09 organ | Exact terrain & biological lever that lets conventional depth charges + `KB-02`/`04` + `KB-05` defeat `FUKA-MI` without inventing magic weapons | `genuine` | `Ch. 29, 30, 33, 34` | `open` |
| `CLU-016` | **Yuusha's wheelhouse acoustic depth sounder & heavy tow cable rig** | `object` | `Ch. 08 / Ch. 23` | Patched brass connector + battered logbook beside bass case | Working harbor-tug gear | Yuusha & Coast Guard know tug bollard pull limits | Becomes the civilian towed low-frequency acoustic lure rig keeping `FUKA-MI` aligned at Kuroshima Gate | `genuine` | `Ch. 25, 29, 33` | `open` |
| `CLU-017` | **Finite cyclic hydrothermal pulse signature at Kuroshio Fracture wall** | `evidence` | `Ch. 07 / Ch. 22` | Bathymetry plot shows sharp asymmetric rise-and-drop curve | Just scary rising pressure line | Yuunagi tracks thermal ceiling vs. historical 2030/2036 logs | Scientifically grounds why the Breach enters **confirmed multi-year low-flux quiescence** post-Jan 2045 without a magic nuke portal-close! | `genuine` | `Ch. 22, 36` | `open` |
| `CLU-018` | **Yuuki's salvaged desktop UPS battery & paper-printed Matsunami locker map** | `object` | `Ch. 05 / Ch. 16` | Dry throwaway bit about hating dead phones | Quirky lazy-shopkeeper convenience | Yuuki & Langley joke about it | Keeps neighborhood check-in, water/battery rationing, and paper route boards alive during Act IV blackout (`Ch. 32`) | `genuine` | `Ch. 32, 36` | `open` |
| `CLU-019` | **Secondary rumor source feeding *Bayline Dispatch*** ("shelter closure leak") | `misleading` | `Ch. 16` | Excited text thread interrupting briefing | Looks like scoop on cover-up | Yuura rushes publish without 2nd verification | Misconstrued draft rotation sheet causes panic jam at Route 2 — transforms Yuura into disciplined crisis broadcaster by Ch. 32 | `misleading` | `Ch. 16, 19, 32` | `open` |
| `CLU-020` | **`KB-05` machined valve replacement + single temporary secondary recoil brace weld** | `object` | `Ch. 27` | Yuumi notes amber provisional stamp beside green primary clearance | Minor documented risk accepted under clock pressure | Yuumi, Yuuna, Tomás, Hana all sign off knowingly | Fails under peak double-salvo recoil in Ch. 31, forcing Yuuna's field-rigged brace repair so the final Ch. 34 shot can fire | `genuine` | `Ch. 31, 34` | `open` |

---

## 3. Knowledge Asymmetry Audit Rules (Pass 2 Maintenance)

- Maintain a running per-batch snapshot tracking `Who Knows What` after Ch. 09, Ch. 18, Ch. 27, and Ch. 36.
- Critical asymmetry check: **Never** let a cockpit pilot cite Yuunagi's unreleased lab data before Ch. 25, never let Tokyo delegates know about the intact K09 organ before Ch. 24, and never let Yuuka pretend certainty over `CLU-007` when Act I ends.

---

## 4. Long-Term Continuity & Story Expansion Record (Strictly Private)

### A. Established Continuity Snapshot (Planned End of Story)
- **Story Title & Classification:** `THE WEIGHT OF THE DEEP` · `AU` (`standalone-au`) · Level 2 **`standalone-with-potential`**
- **Chronology:** `2044-10-12` to `2045-04-12` (historical baseline `2029–2042`)
- **Central Threat Status at Close:** `2045-K11` (*FUKA-MI*) & clutch decisively neutralized seaward of Kuroshima inner seawall; Kuroshio Fracture confirmed in cyclic multi-year low-flux quiescence (monitoring continues via Buoy Net Alpha; permanent coastwide vigilance normalized).
- **Major Institutional/Asset Shifts:** `KB-02 Iron Breakwater` decommissioned; `KB-05 Gray Cormorant` validated as bay anchor; Kuroshima west breakwater entering multi-year caisson rebuild; *Relay Nine* upgraded with permanent dual-redundant analog/microwave funding; *Tanabe Coastal Recovery* restructured under strict probation; Tokyo bay-abandonment precedent formally buried by public record.
- **Details Any Future Independent AU Story Would Preserve:** 2029–2045 timeline, Non-Nuclear Pacific Protocol (2030), 8-bloc PMDD charter, 2013-inspired composite Jaeger engineering & Drift rules, Kuroshima Bay geography, post-Jan-2045 Breach quiescence phase, human `Langley Verica`, zero Axel.

### B. Confirmed Continuation Plans (`PLANNED DEVELOPMENT`)
**None — standalone novel.** No sequel, prequel, trilogy, spin-off, or shared-universe expansion is authorized or planned.

### C. Potential Future Opportunities (`SPECULATIVE OPPORTUNITY` — Not Canon Commitments)
*(Private brainstorming only; zero hooks planted inside Ch. 35–36.)*

| Seed / Opp ID | Category | Description | Reference | Relevance | Potential Future Direction | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `OPP-001` | `organization` | Other PMDD regional sectors (`KS-01 Kure Vigil` / Shikoku coast) | `Ch. 20, 26` | Shows global scale of Kaiju defense | Independent story set in another coastal bay under different local conditions | `speculative-optional` |
| `OPP-002` | `historical-event` | Early Mark-I prototype crisis era (`2031–2033`) | `WORLDBUILDING.md` §1 | Gives veteran institutions weight | Standalone prequel novel exploring first failed machines & 2030 nuclear backlash | `speculative-optional` |
| `OPP-003` | `worldbuilding-expansion` | Global bio-salvage compliance & maritime trafficking across ASEAN/Pacific ports | `Ch. 04, 11, 24` | Grounded economic texture | Independent investigative/maritime drama outside Kuroshima | `speculative-optional` |
| `OPP-004` | `character-continuation` | Non-military reconstruction era (`2046+`) in post-quiescence Kuroshima | `Ch. 36` | Natural living world | Quiet civic/social drama on decommissioning war infrastructure | `speculative-optional` |

### D. Natural Closure & Franchise Check
- **Does the central conflict resolve cleanly on its own?** **Yes.** Both the immediate apex biological threat and the regional existential siege resolve conclusively in Ch. 34–36 via earned discoveries, tactics, and human sacrifice — zero cliffhanger, zero new antagonist, zero sequel pitch.
- **Connected `UNIVERSE_CONTINUITY.md` needed?** **N/A — standalone novel.**
````

---

<a id="appendix-a"></a>

## APPENDIX A — Fablefold Repository & Guideline Audit Snapshot

*Concise factual snapshot of the actual Fablefold repository inspected during Pass 1 (`src/lib/reader/`, `supabase/migrations/`, `story-workspace/production-guidelines/`).*

### 1. Chapter Markdown Parser (`src/lib/reader/blocks.ts`)
- **Parser:** `unified` + `remark-parse` + `remark-gfm`. Raw HTML nodes (block and inline) are **silently stripped**. Only `https:`/`http:` (and safe root-relative `/`) links are preserved; images allow `https:` only.
- **Speaker-labeled dialogue rules:**
  - Accepts `**Speaker:** "Line..."` or `**Speaker**: "Line..."`.
  - Speaker name validation (`isPlausibleSpeakerName`): **1–48 chars, 1–5 words, NO `.`, `?`, `!`, or `\n`**! (Example: use `**Langley:**` or `**LANGLEY:**`, never `**L.A.N.G.L.E.Y.:**`.)
- **Action beats:** Single-paragraph italicized text (`*She closed the hatch.*`).
- **Scene headings:** Level-3 headings (`### 17:15 — Kuroshima Gate Sill`) set `isSceneHeading: true`.
- **Scene breaks:** Standard Markdown `---`.
- **Reading-time estimator:** `estimateReadingMinutes(wordCount)` uses **`220 wpm`** (`Math.max(1, Math.round(wordCount / 220))`). Standard Fablefold planning table also quotes `200–250 wpm`.
- **House punctuation preference (`WRITING_STANDARDS.md` §1):** Favor periods, commas, colons, or clean sentence breaks over em dashes / en dashes for mobile comfort.

### 2. Immersive Directives (`src/lib/reader/blocks.ts` & `src/lib/reader/immersive.ts`)
- **`fablefold-scene`** (JSON fenced block):
  - `mood`: `"default"`, `"dawn"`, `"day"`, `"sunset"`, `"night"`, `"storm"`, `"rain"`, `"interior"`, `"tension"`, `"sad"`, `"melancholy"`, `"fun"`, `"joyful"`, `"cozy"`, `"eerie"`, `"dread"`, `"mystery"`, `"triumph"`.
  - `atmosphere`: `"none"`, `"rain"`, `"thunderstorm"`, `"sunlight"`, `"fog"`, `"waterline"`, `"flicker"`, `"snow"`, `"vignette"`, `"petals"`, `"sparkles"`, `"overcast"`, `"embers"`, `"confetti"`.
  - `tension`: `0..3` or `"low" | "medium" | "moderate" | "high" | "critical"`.
  - `effect`: `"none"`, `"rumble"`, `"flash"`, `"glow"`, `"flicker"`, `"thunder"`, `"shiver"`, `"bloom"`.
  - Optional live map sync: `locationId`, `floorId`, `activeCharacters`, `characterPositions`.
- **`fablefold-document`** (JSON fenced block): requires `title` + non-empty `lines[]`; optional `subtitle`, `seal`, `date`.
- **`fablefold-diagram`** (JSON fenced block): requires `title` + non-empty `nodes[]` (`id`, `label`, `x`, `y`, optional `kind`, `detail`); `kind`: `"tactical" | "timeline" | "flow"`; optional `caption`, `links[]` (`from`, `to`, `label`, `dashed`).

### 3. Spoiler-Gated Companion Guide (`src/lib/reader/companion.ts`)
- `filterCompanionForChapter(raw, currentChapter)` filters `map.levels`, `map.rooms`, `map.locations`, `map.routes`, `characters`, `relationships`, `codex`, and `timeline` strictly by `unlockChapter <= currentChapter` (plus progressive `updates` arrays).
- Locked locations/rooms strip all story/name/faction fields to anonymous bounds + `lockedLabel` (or omit rooms when `hiddenUntilUnlock: true`).
- `map.mode`: `"world" | "sea" | "floorplan" | "location"` — *THE WEIGHT OF THE DEEP* maps cleanly onto `"sea"` (Kuroshima Bay + Gate + Buoy Net Alpha) and optional `"floorplan"` (PMDD Complex).
- **Mandatory privacy boundary:** Zero `CLUE_LEDGER.md` hidden truths, red-herring flags, or §4 speculative opportunities may ever enter `COMPANION_DATA.json`.

### 4. Supabase Database & Publishing Gate (`supabase/migrations/`, `PUBLISHING_GUIDELINES.md`)
- Tables: `public.stories`, `public.chapters` (incl. `summary` column with `char_length <= 4000` check), `public.story_companions`, `public.reading_progress`, `public.bookmarks`, `public.reader_preferences`, `public.reading_activity_daily`, `public.chapter_reads`.
- **RLS:** Authenticated readers can SELECT `stories` where `publication_status = 'published'` and `chapters` where `published_at is not null` belonging to published stories. Drafts remain invisible.
- **Reader-facing boundary:** Only `stories` metadata, finished `chapters` (`content_markdown`, neutral spoiler-free `summary`, `word_count` excluding `fablefold-*` blocks), and chapter-gated `story_companions` may enter Supabase. All production docs (`STORY-PRODUCTION-PLAN.md`, `CLUE_LEDGER.md`, `STORY_BIBLE.md`, etc.) stay strictly offline.
- **Existing working-tree note:** Unrelated pre-existing local modifications exist in `CHANGELOG.md` and `story-workspace/production-guidelines/*`, plus untracked sibling folders (`all-heroes-the-first-class/`, `one-warfare/`, `the-hollow-below/`, `the-zeryuz-kingdom-book-one/`). None were touched during Pass 1.

### 5. Authoritative Core Rules Verified
- `story-workspace/production-guidelines/README.md`, `STORY_CREATION_WORKFLOW.md`, `STORY_PRODUCTION_PROMPT_TEMPLATE.md`
- `UNIVERSAL_STORYTELLING_STANDARDS.md`, `WRITING_STANDARDS.md`, `CHARACTER_DESIGN_GUIDELINES.md`, `CONTINUITY_RULES.md`, `CLUE_AND_CONTINUITY_LEDGER_TEMPLATE.md`, `IMMERSIVE_COMPONENTS.md`, `PUBLISHING_GUIDELINES.md`
- Layer 2 modules: `genres/README.md`, `SCIFI_CYBERPUNK.md`, `MILITARY_WAR.md`, `ACTION_ADVENTURE.md`, `ROMANCE_DRAMA.md`, `MYSTERY_THRILLER.md`
- Canon pack (read-only): `story-workspace/canon-packs/yuu-household/CANON_OVERVIEW.md`, `CHARACTER_ROSTER.md`, and all 13 individual character files (`01-yuuna.md` through `13-langley.md`).

---

<a id="appendix-b"></a>

## APPENDIX B — Pass 2 Review Checklist & Verbatim Authorization Templates

### Pass 2 Review Checklist (Quick Reference for ChatGPT)
- Verify all 13 sections of `STORY-PRODUCTION-PLAN.md` and all 36 chapter entries (14 fields each).
- Rule on the **7 Open Items** listed in §0 (especially Word-Count Band Calibration Option A vs. B, independent AU surnames & adult ages `28–39`, `speaker-labeled` vs. `literary-prose`, Act IV `~6.5 hr` Drift window, local-only vs. Supabase publishing, and breach dormancy closure).
- Confirm **Langley Verica** is strictly human (`human-au`), all 13 principals use `she/her`, **Axel** is absent, zero Sacred Timeline imports exist, zero *Uprising* concepts exist, and pilots remain an independent ensemble.
- Confirm **Standalone Closure** (`PLANNED DEVELOPMENT: None`; `OPP-001`–`OPP-004` strictly optional/private).
- Select **one** outcome below and return a **strictly spoiler-free** review note + copy-paste Pass 2 Greg prompt.

---

## 3. PASS 2 — Creative Director Review & Authorization Templates

*ChatGPT selects **one** outcome after reviewing `STORY-PRODUCTION-PLAN.md` and pastes only the matching prompt.*

### Outcome A — APPROVED (Authorize Execution Immediately)

```markdown
# FABLEFOLD — PASS 2 AUTHORIZATION: APPROVED

- **Production Plan Reviewed:** `story-workspace/universes/<story-slug>/STORY-PRODUCTION-PLAN.md`
- **Decision:** **APPROVED** — Execute the approved plan and produce the complete manuscript.

## INSTRUCTIONS FOR GREG
1. Build the story workspace files under `story-workspace/universes/<story-slug>/` (`STORY_METADATA.md` including scope/expansion fields, `STORY_BIBLE.md`, `CHARACTERS.md`, `WORLD_BUILDING.md`, `TIMELINE.md`, `STORY_OUTLINE.md`, `CONTINUITY.md`, private `CLUE_LEDGER.md`, `PRODUCTION_LOG.md`).
2. Draft every planned chapter sequentially in `chapters/`, applying:
   - Layer 1: `UNIVERSAL_STORYTELLING_STANDARDS.md`, `WRITING_STANDARDS.md`, `CHARACTER_DESIGN_GUIDELINES.md`, `CONTINUITY_RULES.md`
   - Layer 2: Only the declared genre modules in `story-workspace/production-guidelines/genres/`
   - Layer 3: The approved `STORY-PRODUCTION-PLAN.md` (refine prose and execution freely; **never silently alter** the premise, plot direction, intended revelations, character arcs, or ending).
   - **Scope consistency (no silent compression, no hard caps):** Use the agreed scope, reading-time plan, and chapter-length distribution as production references. Do **not** silently reduce the intended scope or compress chapters for convenience. If practical, repository, or narrative limits require a significant scope change, document the issue and recommend a solution.
3. Update `TIMELINE.md`, `CONTINUITY.md`, and private `CLUE_LEDGER.md` after every batch. At completion, ensure long-term continuity records strictly separate confirmed canon, confirmed continuation plans, and speculative future opportunities (updating any shared `UNIVERSE_CONTINUITY.md` if applicable).
4. Generate spoiler-free `CHAPTER_SUMMARIES.json` and (if enabled) strictly chapter-gated `COMPANION_DATA.json` per `IMMERSIVE_COMPONENTS.md` (zero leaks from `CLUE_LEDGER.md` or future-story plans).
5. Run **both** Continuity QA and Literary/Scope/Technical QA (parser safety, zero raw HTML, period-free speaker labels, `filterCompanionForChapter` leak audit, and **check finished manuscript against the agreed reading experience**).
6. Run `npm run typecheck`, `npm run lint`, `npm test`, and `npm run build`.
7. Commit cleanly (no unrelated edits) and follow `PUBLISHING_GUIDELINES.md` for Supabase publication & readback verification (unless local-only draft is requested: <yes/no>).
8. Do **NOT** update `SACRED-TIMELINE` canon files until after the user approves the finished manuscript (`CANON_TIMELINE_UPDATE_PROTOCOL.md`).
9. Return a **spoiler-free completion report** only (title, slug, status, chapter count, total word count, approximate reading time, scope alignment, QA/test/build/Git/Supabase status, any blockers).
```

### Outcome B — APPROVED WITH NOTES (Refine Plan, Then Execute)

```markdown
# FABLEFOLD — PASS 2 AUTHORIZATION: APPROVED WITH NOTES

- **Production Plan Reviewed:** `story-workspace/universes/<story-slug>/STORY-PRODUCTION-PLAN.md`
- **Decision:** **APPROVED WITH NOTES** — Apply the targeted refinements below to `STORY-PRODUCTION-PLAN.md`, then execute manuscript production immediately.

## REQUIRED REFINEMENTS (Apply First)
1. <Specific refinement #1 — exact chapter/section + action>
2. <Specific refinement #2 — exact chapter/section + action>

## EXECUTION INSTRUCTIONS
After updating `STORY-PRODUCTION-PLAN.md` with every note above (and re-checking internal consistency and scope alignment), proceed immediately through all execution, continuity-record maintenance, Dual QA (including reading-experience check), build/test, Git, Supabase publishing, canon-update deferral, and spoiler-free reporting steps listed under **Outcome A** in `STORY_PRODUCTION_PROMPT_TEMPLATE.md`.
```

### Outcome C — REVISION REQUIRED (Do Not Draft Yet)

```markdown
# FABLEFOLD — PASS 2 REVIEW: REVISION REQUIRED (HOLD DRAFTING)

- **Production Plan Reviewed:** `story-workspace/universes/<story-slug>/STORY-PRODUCTION-PLAN.md`
- **Decision:** **REVISION REQUIRED** — Do **NOT** begin drafting manuscript chapters yet.

## ISSUES TO RESOLVE IN `STORY-PRODUCTION-PLAN.md`
1. <Issue #1 — location, problem, required fix>
2. <Issue #2 — location, problem, required fix>

## INSTRUCTIONS FOR GREG
1. Update `STORY-PRODUCTION-PLAN.md` to resolve every issue above while preserving the Stage 2 Creative Director Blueprint (and agreed Stage 1 scope).
2. Re-validate chronology, scope-vs-outline alignment, continuity, Story Expansion Plan, cast config, clue logic, and technical readiness.
3. **STOP** before drafting chapters and return a brief spoiler-free confirmation that the revised plan is ready for re-review.
```
