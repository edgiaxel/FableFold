# FABLEFOLD: PASS 1 PRODUCTION PLAN
## ONE WARFARE: MODERN MILITARY OPERATIONS

> [!CAUTION]
> **STRICTLY PRIVATE PRODUCTION DOCUMENT — NEVER PUBLISH.**
> This file is the Pass 1 planning and repository-audit record produced by Greg for the Creative Director.
> It contains full plot architecture, antagonist motivations, hidden intelligence trails, casualty planning, and ending direction.
> **NEVER** copy, expose, or summarize spoilers from this document into reader-facing files (`CHAPTER_SUMMARIES.json`, `COMPANION_DATA.json`, `STORY_METADATA.md` reader synopsis) or reader-facing chat messages.
> **Execution Status:** PASS 1 COMPLETE. **HOLD DRAFTING.** Zero manuscript prose, chapters, or sample dialogue have been created.

---

## Traceability Matrix (Template 13 Sections + Prompt §16 20 Items)

| Section | Title | Prompt §16 Coverage |
|---|---|---|
| **§1** | Story Metadata & Layer Selection | Item 1 (identity & metadata) |
| **§2** | Applicable Genre Standards & Repository Audit | Item 2 (genre alignment) + §15 repo inspection |
| **§3** | Canon & Continuity Classification | Item 2 (continuity classification), Item 10 isolation checks |
| **§4** | Setting, Geography & Timeline Foundation | Item 3 (worldbuilding), Item 10 (dates/locations), Item 14 (Timeline Ledger) |
| **§5** | Geopolitical Actors & Faction Profiles | Item 4 (geopolitical situation & faction profiles) |
| **§6** | Military Organization, Command Structures & Equipment | Item 5 (military org & command) + SOF + equipment baseline |
| **§7** | Character & Relationship Configuration | Item 6 (protagonist profiles), Item 7 (supporting cast), Item 12 (arcs) |
| **§8** | Narrative Architecture & Worldbuilding Rules | Item 3 (worldbuilding rules), Item 8 (narrative architecture) |
| **§9** | Detailed Chapter-by-Chapter Production Outline (Ch 01–18) | Item 9 (detailed outline), Item 10 (dates/locations/cast), Item 11 (objectives/consequences) |
| **§10** | Chapter-Specific Production & Immersive Component Notes | Execution rhythm, `fablefold-*` & `COMPANION_DATA.json` gating plan |
| **§11** | Private Clue, Intelligence & Knowledge-Asymmetry Ledger | Item 13 (private intel planning), Item 15 (Clue Ledger requirements) |
| **§12** | Casualty, Equipment-Loss & Consequence Tracking | Item 16 (casualty & consequence tracking) |
| **§13** | Narrative, Technical & Continuity Risks | Item 18 (technical & continuity risks) + §15 discrepancies |
| **§14** | Suggested Improvements (Non-Destructive) | Targeted optional refinements preserving CD blueprint |
| **§15** | Research References & Unresolved Factual Questions | Item 17 (research & unresolved questions) |
| **§16** | Estimated Manuscript Scope | Pacing & relative length guidance (no hard caps) |
| **§17** | Optional Future Expansion Notes | Item 19 (optional expansion seeds, standalone closure verified) |
| **§18** | Final Production-Readiness Assessment | Item 20 (readiness gate & open decisions for Pass 2) |

---

## 1. Story Metadata & Layer Selection

- **Working Title:** `ONE WARFARE: MODERN MILITARY OPERATIONS`
- **Recommended Slug:** `one-warfare` *(lowercase kebab-case matching `story-workspace/universes/one-warfare/` and Supabase `stories.slug`; note: an earlier unrelated draft using this slug was deleted from local, remote Git, and Supabase prior to Pass 1. Alternative full slug if preferred by Creative Director: `one-warfare-modern-military-operations`.)*
- **Publication Status (at Pass 1):** `draft` *(planning only; no files in `chapters/`, nothing published to Supabase)*
- **Completion Status (at Pass 1):** `ongoing` *(planned standalone campaign; flips to `completed` only after full QA and final chapter approval)*
- **Primary Genre:** `Military / War`
- **Secondary Genres:** `Geopolitical Thriller`, `Political Drama`, `Action / Adventure`
- **Slice of Life Mode:** `n/a`
- **Continuity Category:** `AU`
- **Continuity Track:** `standalone-au`
- **Continuation Intent:** `new-au` *(self-contained standalone closure mandatory; future expansion notes remain strictly optional)*
- **Shared Continuity With:** `[]`
- **Canon Pack(s):** `["yuu-household"]` *(read-only personality/identity baseline only; zero Sacred Timeline lore imported)*
- **Original Cast:** `true` *(substantial original military, civilian, diplomatic, humanitarian, media, SOF, and opposing-force supporting cast)*
- **Cast Mode:** `hybrid`
- **Langley Verica Form (`langley_form`):** `human-au` *(human woman; no droid, no floating cat-droid, no AI consciousness, no sci-fi augmentation)*
- **POV & Tense:** Third-person limited (rotating cleanly across the 13 protagonists and selective supporting POVs when justified), past tense
- **Dialogue Style:** `speaker-labeled` *(strictly parser-safe per `src/lib/reader/blocks.ts`: period-free, rank-free labels such as `**Yuuka:**`, `**Yuume:**`, `**Langley:**`, never `**L.A.N.G.L.E.Y.:**` or `**Capt. Yuuka:**`)*
- **Prose Style & Tone:** Accessible Cinematic Novel Style (Layer 1 baseline), tuned for serious, grounded, tense, restrained, politically complex modern military fiction with occasional dry gallows humor where character-appropriate. Zero em dashes or en dashes in manuscript prose and `fablefold-*` JSON directives; clean periods, commas, and colons for mobile readability.
- **Ch 01:** Mon `2029-10-08` `06:30 NST` (`07:30 AST`) -> Tue `2029-10-09` `18:40 NST` (`19:40 AST`) — pre-attack coastal telemetry dropouts & harbor radar flicker register in Aldermark.
- **Ch 02:** Tue `2029-10-09` `19:42 AST` (`18:42 NST`, **strictly 2 min after Ch 01 ends**) -> Wed `2029-10-10` `04:30 AST` (`03:30 NST`). Coordinated Pier 3 detonations hit at `19:55 AST` (`18:55 NST`).

*Note on Pass 2 Outcome B Refinements Applied (`2026-12-22`):*
- **Chronology:** Strict monotonic Ch 01 -> Ch 02 handoff (`19:40 AST` -> `19:42 AST`), plus distinction between **69-day overall campaign period** (`Oct 8–Dec 15, 2029`), **59 calendar days of active conflict** (`Oct 9–Dec 6, 2029`, ~57.7 elapsed days), **9-day immediate aftermath** (`Dec 7–15, 2029`), and **+40-day epilogue** (`Jan 24–26, 2030`).
- **Unique AU Surnames:** All 13 protagonists carry unique surnames (`Halberg`, `Castell`, `Lindqvist`, `Sorensen`, `Bennett`, `Moreau`, `Dalgaard`, `Nystrom`, `Ferreira`, `Aldridge`, `Brandt`, `Savic`, `Verica`); zero repeated canonical pairs. Supporting collisions resolved (`Elena Kostova`, `President Tomasz Koral`, `Sgt. Leo Duarte`, `Capt. Sofia Ekman`).
- **Personnel Clarifications:** `Yuuki Sorensen` (civilian Defense Intelligence Analyst Grade III; inactive reserve record only, no operational command rank), `Yuurei Brandt` (Principal Strategic Intelligence Liaison, Senior Civil Service; former reserve discharged 2024, no command authority), `Yuunagi Savic` (Ardessan Armed Forces Capt. CIMIC; national chain of command under Lt. Gen. Dvorak, lateral CMISF liaison), `Yuuri Castell` (Cpl. combat medic attached to Bravo Co. 2nd Squad; formal 48-hr Brigade Surgeon temporary detachment to Halley Camp in Ch 07).
- **Publication Scope:** Local-only draft (`publication_status: "draft"`) during Pass 2; no Supabase upload executed.
- **Mortality Policy:** Grounded consequences without plot armor or shock deaths; approved execution proceeds without extra mortality-approval round.
- **Immersive Components / Story Guide:** Enabled (`COMPANION_DATA.json` in `world` theater-map mode with strict chapter gating + restrained `fablefold-scene`, `fablefold-document`, and `fablefold-diagram` directives).
- **Spoiler-Blind Reader:** `YES` (Axel must never see plot architecture, hidden antagonist motives, intelligence reveals, casualty plans, or ending).
- **Alternative Working Titles (Private Options):**
  - *One Warfare: The Halcyon Campaign* (sharper geographic anchor, less subtitle weight)
  - *Lines of Fire: One Warfare* (emphasizes political/legal/combat tension)
  - *Recommended:* Keep **`One Warfare: Modern Military Operations`** as titled, or shorten display title to **`One Warfare`** with subtitle in synopsis.

---

## 2. Applicable Genre Standards & Repository Audit

### 2.1 Layer 1 & Layer 2 Modules Loaded

| Layer | Document Path | Application Notes |
|---|---|---|
| **Layer 1** | `story-workspace/production-guidelines/UNIVERSAL_STORYTELLING_STANDARDS.md` | Narrative direction, cause-and-effect, `Ease In -> Develop -> Ease Out`, chronology/5W1H, zero hard word-count caps |
| **Layer 1** | `story-workspace/production-guidelines/WRITING_STANDARDS.md` | Accessible Cinematic Novel Style, mobile-first paragraphs, contextual vocabulary, Reader Attention Details, Markdown parser rules, mandatory neutral chapter summaries |
| **Layer 1** | `story-workspace/production-guidelines/CHARACTER_DESIGN_GUIDELINES.md` | Configurable AU relationships, retained/modified/discarded declaration, `she/her` baseline, zero Axel self-insert, anti-catchphrase flattening |
| **Layer 1** | `story-workspace/production-guidelines/CONTINUITY_RULES.md` | `AU` isolation, read-only canon packs, mandatory pre-generation declaration, private production records |
| **Layer 1 / Ops** | `story-workspace/production-guidelines/CLUE_AND_CONTINUITY_LEDGER_TEMPLATE.md` | Private Clue Ledger, Timeline Ledger, Future Expansion Notes |
| **Layer 1 / Ops** | `story-workspace/production-guidelines/IMMERSIVE_COMPONENTS.md` | `COMPANION_DATA.json` chapter-gating & `fablefold-*` directive schemas |
| **Layer 1 / Ops** | `story-workspace/production-guidelines/PUBLISHING_GUIDELINES.md` | Reader-facing boundary, validation gate, Supabase lifecycle |
| **Layer 2 (Primary)** | `story-workspace/production-guidelines/genres/MILITARY_WAR.md` | Command hierarchy, logistics, fog of war, terrain/weather, human weight, anti-jargon-dump rule |
| **Layer 2 (Secondary)** | `story-workspace/production-guidelines/genres/MYSTERY_THRILLER.md` | Maps to **Geopolitical Thriller**: intelligence clues, knowledge asymmetry, fair-play misdirection, ticking clocks |
| **Layer 2 (Secondary)** | `story-workspace/production-guidelines/genres/ACTION_ADVENTURE.md` | Maps to **Action / Adventure**: spatial choreography, win/lose conditions, fatigue/injury persistence |
| **Layer 2 (Partial)** | `story-workspace/production-guidelines/genres/ROMANCE_DRAMA.md` | **Gap Note:** No dedicated `POLITICAL_DRAMA.md` module exists yet (listed as a candidate in `genres/README.md` §5). Apply only the interpersonal/institutional drama elements of `ROMANCE_DRAMA.md` (zero mandatory romance subplots). |

### 2.2 Mandatory Shared Readability Rule (`genres/README.md` §3)

Every combat, reconnaissance, armored, extraction, cyber/EW, logistics, and crisis-coordination scene must make six anchors immediately clear on first read:
1. **Where** characters are (compass directions, landmarks, road/river/building lines).
2. **What** they are trying to accomplish right now.
3. **What** is happening around them (opposition, civilians, weather, comms state).
4. **What** resources and limits apply (fuel, ammo, medical beds, authority, battery, line-of-sight).
5. **What** blocks success (friction, terrain, ROE, jammed net, incomplete intel).
6. **What** changes as a consequence.

**Anti-Jargon-Dump Rule:** Never introduce multiple new ranks, vehicle designations, unit codes, acronyms, and weapon systems in a single paragraph. Introduce terms one beat at a time through action.

### 2.3 Repository Inspection Checklist (§15 Complete)

- [x] Root directory inspected (`AGENTS.md`, `package.json`, `docs/`, `src/`, `story-workspace/`, `supabase/`, `tests/`).
- [x] `story-workspace/production-guidelines/STORY_PRODUCTION_PROMPT_TEMPLATE.md` read in full.
- [x] Universal standards read (`README.md`, `UNIVERSAL_STORYTELLING_STANDARDS.md`, `WRITING_STANDARDS.md`, `CHARACTER_DESIGN_GUIDELINES.md`, `CONTINUITY_RULES.md`).
- [x] Applicable genre modules read (`genres/README.md`, `MILITARY_WAR.md`, `MYSTERY_THRILLER.md`, `ACTION_ADVENTURE.md`).
- [x] Operational specs read (`CLUE_AND_CONTINUITY_LEDGER_TEMPLATE.md`, `IMMERSIVE_COMPONENTS.md`, `PUBLISHING_GUIDELINES.md`, `story-workspace/universes/README.md`).
- [x] Canon pack inspected read-only (`CANON_OVERVIEW.md`, `CHARACTER_ROSTER.md`, and all 13 `characters/*.md` profiles).
- [x] Technical reader parsers inspected (`src/lib/reader/blocks.ts`, `src/lib/reader/companion.ts`, `src/lib/reader/immersive.ts`).
- [x] Destination confirmed: `story-workspace/universes/one-warfare/` (clean directory; prior unrelated story deleted locally, remotely, and from Supabase).
- [x] Zero Sacred Timeline documents, canon packs, or existing universes modified.

### 2.4 Prompt-vs-Repository Discrepancies Flagged

| # | Discrepancy | Resolution Proposed for Pass 2 |
|---|---|---|
| **D-1** | Prompt uses `WORLD_BUILDING` concept while `universes/README.md` standardizes `WORLDBUILDING.md`. Existing universes mix both names (`WORLD_BUILDING.md` vs `WORLDBUILDING.md`). | Standardize on **`WORLDBUILDING.md`** per `universes/README.md`. |
| **D-2** | Prompt specifies **`L.A.N.G.L.E.Y. Verica`**, but `src/lib/reader/blocks.ts` (`isPlausibleSpeakerName`) **rejects any period `.`** in speaker labels. | Prose/metadata may mention `Langley Verica` (and optionally note her old unit nickname if desired); **all dialogue labels MUST be `**Langley:**`** (zero periods). All military speaker labels must omit ranks with periods (use `**Yuuka:**`, never `**Maj. Yuuka:**`). |
| **D-3** | Prompt lists **Political Drama** as a secondary genre, but `story-workspace/production-guidelines/genres/` contains no dedicated `POLITICAL_DRAMA.md` (only noted as a candidate future module in `genres/README.md` §5). | Use `MILITARY_WAR.md` + `MYSTERY_THRILLER.md` + `ACTION_ADVENTURE.md` + local Layer 3 political-drama rules documented in §8 of this plan. |
| **D-4** | Prompt omits an explicit lowercase kebab-case slug and exact calendar year. | Propose slug **`one-warfare`** and near-contemporary fictionalized campaign calendar **Oct–Dec 2029** (+ Jan 2030 epilogue), keeping clean distance from 2026 real-world events and the Sacred Timeline baseline. |
| **D-5** | Sacred Timeline ages (`18–21` in late 2026) are unrealistically young for a Major, JAG Captain, Logistics Captain, Strategic Intelligence Liaison, and SFC armored/engineer leads. | Explicitly **age up** all 13 protagonists to **25–32** in 2029 (detailed in §7.1). Flagged for CD approval. |
| **D-6** | Prompt asks for **5+ extra ledger types** (Timeline, Clue, Character/Unit, Equipment/Org, Casualty/Consequence). | Pass 2 workspace should include standard files (`STORY_METADATA.md`, `STORY_BIBLE.md`, `CHARACTERS.md`, `WORLDBUILDING.md`, `TIMELINE.md`, `STORY_OUTLINE.md`, `CONTINUITY.md`, `CLUE_LEDGER.md`, `PRODUCTION_LOG.md`) **plus** `MILITARY_ORBAT_AND_EQUIPMENT.md` and `CASUALTY_AND_CONSEQUENCE_LEDGER.md`. |
| **D-7** | Prompt's §16 requests 20 items while `STORY_PRODUCTION_PROMPT_TEMPLATE.md` requires 13 sections. | Both schemas are satisfied via the Traceability Matrix at the top of this plan. |
| **D-8** | Prompt requires `Veyran Security Directorate` to operate *inside* the `Republic of Ardessa`. Without geographic explanation, "Veyran" risks sounding like a foreign country name or a typo. | Establish **Veyran Province** (Ardessa's northwestern coastal-industrial garrison region and historic naval district) as the origin of the Directorate. |
| **D-9** | Prior canon-pack note on **Yuusei** (`2005`) and **Yuusha** (`almost never fully sober`) conflicts with grounded military realism if carried over literally. | Keep Yuusei's sleep-deprived workaholic precision (`she/her`). Adapt Yuusha to **strictly sober on duty/in turret**, using off-duty restlessness, dark humor, and loud bravado to mask combat anxiety rather than drunk tank-commanding. |

---

## 3. Canon & Continuity Classification

- **Category:** `AU` (New Independent Alternate Universe)
- **Sacred Timeline Connection:** **NONE.** Zero references to Fukuoka, Nishi Ward, Imajuku/Itoshima, Mizuno Shigeru/Fumiko, Mizuno Development & Engineering, the six Mizuno maternal branches, *Yuu-kai*, shared household mansion, BMW M3 Touring / Innova Zenix / Ford Raptor, German Shepherd Yve, or `Onikoro` household lore.
- **Self-Insert Exclusion Verification:** **CONFIRMED.** Neither Edgi Axel, Axel Zeed, nor any renamed surrogate/avatar/command-observer character appears anywhere in this story.
- **Anti-12/13 Plot Mechanics Verification:** **CONFIRMED.** No unit counts, coalition seat counts, task force numbers, operation names, dock numbers, radio channels, bunker designations, conspiracy symbols, or dates use "12" or "13" as thematic or plot mechanics. (The 13 protagonists are simply 13 personnel working in a much larger multinational force numbering tens of thousands.)
- **Independent Threat Principle Verification:** **CONFIRMED.** The geopolitical crisis, port concessions, domestic political breakdown in Ardessa, internal VSD schism, and Crown Meridian Group's commercial opportunism all predate and exist independently of the 13 protagonists.
- **Canon Pack Integrity:** `story-workspace/canon-packs/yuu-household/` remains strictly read-only.
- **Strict Isolation From Deleted Draft:** Zero terminology, geography, factions, or plot elements are carried over from the previously deleted `one-warfare` draft. All names match the new Creative Director blueprint (`Ardessa`, `Norvale`, `Estara`, `Veyran Security Directorate`, `Crown Meridian Group`).

---

## 4. Setting, Geography & Timeline Foundation

### 4.1 Geographic Architecture: The Halcyon Narrows Theater

**Fictional Sea Corridor:** The **Halcyon Narrows** — a 42 km-wide maritime chokepoint linking the **Outer Marinen Basin** (west) to the **Inner Caldora Sea** (east). Roughly 18% of regional container traffic, two subsea LNG pipelines, and one primary commercial fiber-optic trunkline pass through the strait.

**Time Zones (Critical for Cross-Capital Chronology):**
- **Ardessa & Estara:** **AST (UTC+3)**
- **Norvale:** **NST (UTC+2)** *(1 hour behind Ardessa/Estara; e.g., `06:00 AST` in Port Halcyon = `05:00 NST` in Aldermark. Every cross-theater scene in `TIMELINE.md` and `fablefold-document` headers must state `AST` or `NST` explicitly!)*

**Climate & Daylight (Oct–Dec 2029, Temperate Northern-Hemisphere Coastal Autumn/Early Winter):**
- **October:** Cool, damp maritime fog, overcast mornings, daylight roughly `06:45–17:50 AST`, rain fronts rolling off the Marinen Basin.
- **November:** Heavy autumn squalls, wind-driven sleet in Sallow Pass, muddy unpaved roads impeding wheeled logistics and recovery rigs, daylight shrinking to `07:20–16:40 AST`.
- **December:** Freezing ridge nights (`-3°C` to `2°C` at elevation), coastal rain/freezing drizzle, fog-bank visibility windows disrupting rotary-wing medevac and optical drones, daylight `07:45–16:15 AST`.

#### Key Locations Directory

| ID | Location | Actor / Control (Start) | Coordinates / Distance Reference | Strategic & Narrative Role |
|---|---|---|---|---|
| `loc-aldermark` | **Aldermark / Fort Aldermark** | Federation of Norvale | ~240 km NW across the Narrows (sea transit ~8–10 hrs fast transport; air ~45 min) | Norvale capital; **JOC-N** (Joint Operations Command North) & **NCIC** (Signals/All-Source Intel Center). Ch 01, 04, 06, 10, 11, 14, 17, 18. |
| `loc-verena` | **Verena** | Commonwealth of Estara | ~190 km south of Ardessa border | Estaran capital & parliamentary defense oversight seat (diplomatic/legal backdrop). |
| `loc-port-halcyon` | **Port Halcyon** | Republic of Ardessa | West-central coast on the Halcyon Narrows | Commercial hub (pop. ~1.1M). Pier 3 (municipal fuel/cargo) vs. **Pier 4** (automated LNG & container berth, 40% CMG-leased). Ch 02, 17. |
| `loc-caelum` | **Caelum City** | Republic of Ardessa | 75 km NE of Port Halcyon via Highway M-1 | Ardessan national capital, coalition parliament, Ministry of Interior & Defense. |
| `loc-veyran` | **Veyran Province / Veyran Rail Yard** | Ardessan (VSD stronghold) | 90 km N of Port Halcyon along coastal rail | Historic coastal-industrial garrison region; birthplace of the **Veyran Security Directorate**; staging & covert transshipment point. Ch 03 (distant obs), 15. |
| `loc-kestler` | **Kestler Industrial District** | Contested (E edge of Port Halcyon) | 8 km E of Port Halcyon docks | Steelworks, refinery tank farms, drydocks, freight marshaling yards. Dense urban/industrial cover. Ch 08, 12, 15. |
| `loc-sallow-pass` | **Bracken Ridge & Sallow Pass** | Ardessan -> Contested | 58 km E of Port Halcyon along Highway R-7 | Mountain choke separating coastal plain from inland valleys. Reconnaissance terrain & defensive bottleneck. Ch 03, 05, 09, 16. |
| `loc-barrow` | **Barrow Crossroads** | Ardessan -> Contested | 14 km W of Sallow Pass | Key highway/rail junction linking Port Halcyon, Redbank Depot, and inland pass routes. Ch 05, 09. |
| `loc-redbank` | **Redbank Depot & Dalen Airfield** | Ardessan / CMISF | 38 km S of Port Halcyon on Highway M-4 | Forward logistics hub, fuel bladder farm, heavy vehicle maintenance park, Role 2+ field hospital, 2,400 m coalition tactical airstrip. Ch 05, 13, 15, 17. |
| `loc-tamarind` | **Tamarind Valley & Halley Camp** | Ardessan / RCI / CIMIC | 30 km SE of Sallow Pass (inland valley) | Agricultural towns receiving displaced families from Port Halcyon & Kestler; Halley Camp humanitarian hub. Ch 07, 17. |
| `loc-marlow` | **Marlow Point & Kestrel-2 Shelf** | Ardessan / CMG Lease | Coastal landing station 18 km W of Port Halcyon; gas platforms 26 km offshore | Subsea LNG pipeline & fiber-optic trunkline landing point. Maritime patrol & EW interference axis. Ch 06, 11, 15. |
| `loc-maren-dam` | **Maren Dam & Grid Intertie (400 kV)** | VSD-seized (Ch 10–15) -> Contested | 46 km NE of Sallow Pass (upper valley) | Controls hydroelectric output and regional high-voltage switching serving Port Halcyon, Caelum City, and Veyran Province. Ch 15, 16. |
| `loc-gate-m4` | **Border Crossing M-4 (Estara-Ardessa)** | Estara / Ardessa | 115 km S of Port Halcyon | Main ground line of communication (GLOC) for Estaran stabilization armor, logistics convoys, and refugee outflow. Ch 05, 13. |
| `loc-corvalis` | **Corvalis** *(off-map neutral port state)* | Neutral | ~600 km W across Outer Marinen Basin | Corporate HQ of **Crown Meridian Group**, commercial satellite uplink provider, neutral banking/arbitration venue. Referenced in intel/legal threads. |

### 4.2 Realistic Movement & Transit Matrix (Reference Checks)

| Route | Mode | Approximate Distance | Realistic Time (Peacetime / Wartime) |
|---|---|---|---|
| Gate M-4 -> Redbank Depot | Heavy flatbed / supply convoy | 77 km | 1.5 hrs / 3–5 hrs (checkpoints, fog, mud) |
| Redbank Depot -> Port Halcyon | Highway M-4 | 38 km | 45 min / 1.5–3 hrs (damaged bridges, traffic) |
| Port Halcyon -> Barrow Crossroads -> Sallow Pass | Highway R-7 | 58 km | 1.2 hrs / 3–6 hrs (debris, craters, mine clearance) |
| Sallow Pass -> Maren Dam | Mountain secondary road R-19 | 46 km | 1.5 hrs / 4–8 hrs (narrow hairpin bridges, armored weight limits) |
| Aldermark -> Port Halcyon (sea) | Roll-on/Roll-off (RoRo) / frigate | ~240 km (~130 nm) | 8–10 hrs RoRo; 5–6 hrs frigate (weather permitting) |
| Aldermark -> Dalen Airfield (air) | Tactical airlift (C-130 class) | ~240 km | ~45–55 min flight + 2–3 hrs turnaround |
| Kestler District -> Redbank Role 2 Hospital | Medevac rotary / armored ambulance | ~42 km | ~15 min air (if air defenses clear) / 55–80 min ground |

### 4.3 Chronology Anchor & Verified 2029–2030 Campaign Calendar

*(Every day-of-week verified mathematically against the 2029/2030 Gregorian calendar.)*

| Chapter | Working Title | Date Range (Verified Days) | Active Day Count | Theater Time Zone | Primary Location(s) |
|---|---|---|---|---|---|
| **Ch 01** | The Quiet Before Deployment | Mon `2029-10-08` `06:30 NST` to Tue `2029-10-09` `18:40 NST` (`19:40 AST`) | Days 1–2 | NST (UTC+2) / AST note | Fort Aldermark, NCIC (Norvale) |
| **Ch 02** | Blackwater | Tue `2029-10-09` `19:42 AST` (`18:42 NST`) to Wed `2029-10-10` `04:30 AST` | Days 2–3 (Active Day 1) | AST (UTC+3) | Port Halcyon (Pier 3, Customs Plaza, Rail Spur) |
| **Ch 03** | Eyes Forward | Thu `2029-10-11` to Sat `2029-10-13` | Days 4–6 | AST (UTC+3) | Bracken Ridge / Sallow Pass & outer Veyran ridge |
| **Ch 04** | Lines of Authority | Sun `2029-10-14` to Mon `2029-10-15` | Days 7–8 | NST (UTC+2) | Fort Aldermark, JOC-N & Diplomatic Wing |
| **Ch 05** | Heavy Metal | Thu `2029-10-18` to Sat `2029-10-20` | Days 11–13 | AST (UTC+3) | Gate M-4 -> Redbank Depot -> Barrow approach |
| **Ch 06** | Dead Air | Sun `2029-10-21` to Tue `2029-10-23` | Days 14–16 | NST / AST | NCIC (Aldermark) & Marlow Point Forward EW Van |
| **Ch 07** | The People Left Behind | Wed `2029-10-24` to Fri `2029-10-26` | Days 17–19 | AST (UTC+3) | Corridor R-11 -> Tamarind Valley & Halley Camp |
| **Ch 08** | Contact | Mon `2029-10-29` to Tue `2029-10-30` | Days 22–23 | AST (UTC+3) | Kestler Industrial District (East Port Halcyon) |
| **Ch 09** | The Cost of Holding Ground | Thu `2029-11-01` to Sat `2029-11-03` | Days 25–27 | AST (UTC+3) | Barrow Crossroads & Western Sallow Pass Sector |
| **Ch 10** | Fault Lines | Mon `2029-11-05` to Wed `2029-11-07` | Days 29–31 | NST (UTC+2) | Aldermark Diplomatic Annex & JOC-N |
| **Ch 11** | The Invisible Front | Fri `2029-11-09` to Sun `2029-11-11` | Days 33–35 | NST / AST | Marlow Point EW Post & NCIC Fusion Floor |
| **Ch 12** | No Easy Extraction | Wed `2029-11-14` to Thu `2029-11-15` | Days 38–39 | AST (UTC+3) | Kestler North Yards & Rail Depot Pocket |
| **Ch 13** | The Price of Logistics | Mon `2029-11-19` to Wed `2029-11-21` | Days 43–45 | AST (UTC+3) | Redbank Depot, Dalen Airfield, Bridge Crossing K-7 |
| **Ch 14** | The Broken Alliance | Sat `2029-11-24` to Mon `2029-11-26` | Days 48–50 | NST / AST | Aldermark Coalition Council & Dalen Forward HQ |
| **Ch 15** | The Longest Night | Fri `2029-11-30` to Sat `2029-12-01` | Days 54–55 | AST / NST | Multi-front: Marlow, Kestler, Redbank, Sallow, JOC-N |
| **Ch 16** | The Last Offensive | Wed `2029-12-05` to Thu `2029-12-06` | Days 59–60 | AST (UTC+3) | Sallow Pass -> Maren Dam & Grid Intertie |
| **Ch 17** | After the Fire | Sun `2029-12-09` to Sat `2029-12-15` | Days 63–69 | AST / NST | Port Halcyon, Halley Camp, Role 2 Hosp., Aldermark |
| **Ch 18** | One Warfare | Thu `2030-01-24` to Sat `2030-01-26` | Post+40 days | AST / NST | Caelum City, Aldermark, Verena, Port Halcyon |

*Timeline Ledger Requirement for Pass 2:* `TIMELINE.md` must break every chapter down to scene-level rows (`Ch | Sc | Weekday, YYYY-MM-DD | HH:MM TZ | Location | Present | Event | Elapsed | Weather/World Note`), verifying injury recovery windows, vehicle repair cycles, and daylight alignment.

---

## 5. Geopolitical Actors & Faction Profiles

*No actor is uniformly noble or uniformly evil. Every organization acts from recognizable political, institutional, security, or economic pressures.*

### 5.1 Republic of Ardessa (Host State in Crisis)
- **Population / Profile:** ~14.2M. Export-oriented coastal republic heavily leveraged by post-2024 port and LNG modernization debt.
- **Key Leadership:** President **Tomasz Koral** (centrist coalition survivor), Minister of Interior **Mirela Osto** (compromised pragmatic hawk), Chief of General Staff **Lt. Gen. Henrik Dvorak** (institutional loyalist stretched across divided brigades), Port Halcyon Mayor **Nadia Solis** (municipal crisis anchor).
- **Strategic Objective:** Survive as a constitutional state, regain sovereign control of Port Halcyon & Maren Dam, keep foreign troops from turning Ardessa into a permanent protectorate.
- **Internal Factions:** Constitutional loyalists vs. austerity-weary provincial officials vs. compromised procurement bureaucrats who signed unfavorable debt clauses with foreign infrastructure lenders.
- **Resources & Limits:** Competent but underfunded army (older wheeled IFVs, limited night-vision parity, weak air-defense coverage); fractured police/gendarmerie loyalties in Veyran Province.
- **Public Justification:** Defending constitutional order and requesting *limited, time-bound* stabilization support from Estara and Norvale.
- **Private Institutional Incentives:** Cabinet factions desperately want foreign security guarantees *without* letting international auditors examine Ardessa's 2025–2028 port-concession contracts.

### 5.2 Federation of Norvale (Regional Maritime Power)
- **Population / Profile:** ~68M. Industrial naval power across the Halcyon Narrows; major consumer of LNG transiting the strait. General elections loom in **May 2030**.
- **Key Leadership:** Chancellor **Helga Lindholm**, Defense Minister **Martin Bergstrom** (hawk leaning toward decisive intervention), **Maj. Gen. Viktor Halvorsen** (Commander, Joint Operations Command North / CMISF Deputy).
- **Strategic Objective:** Keep the Halcyon Narrows open, deter third-party opportunism, prevent protracted ground quagmire before May 2030 elections.
- **Internal Factions:** Security hawks (pushing expanded air/armor mandates) vs. diplomatic realists (fearing escalation with distant powers and coalition collapse) vs. energy-lobby influencers seeking rapid berth reopening.
- **Resources & Limits:** Modern C4ISR, SIGINT/EW detachments, combat engineers, naval frigates, logistics fleet — *but* strict cabinet troop ceilings, fuel reserves, and domestic political intolerance for casualties.
- **Public Justification:** Collective maritime security and humanitarian stabilization under the regional Maritime Corridor Accord.
- **Private Institutional Incentives:** Intelligence agencies face intense pressure not to repeat a 2026 maritime forecasting failure, pushing analysts toward premature threat attribution.

### 5.3 Commonwealth of Estara (Neighboring Democratic Stabilization Partner)
- **Population / Profile:** ~22M. Prosperous border democracy immediately south of Ardessa; direct recipient of refugee flow and border trade shocks.
- **Key Leadership:** Prime Minister **Claire Delacroix**, Foreign Minister **Nadia/Noa?** -> **Foreign Minister Owen Callahan**, **Brig. Gen. Samuel Okafor** (Commander, 1st Estaran Stabilization Brigade).
- **Strategic Objective:** Contain conflict south of the inland ridge, protect civilians, preserve strict international-law legitimacy so parliament renews deployment authority.
- **Internal Factions:** Parliamentary legalists (insisting on tight ROE and public war-powers oversight) vs. border-security conservatives demanding firmer buffer control.
- **Resources & Limits:** Strong conventional mechanized infantry, armored regiment, recon battalion, combat medical corps — *but* limited strategic airlift and acute sensitivity to civilian casualties/unlawful orders.
- **Public Justification:** Regional stability, humanitarian corridor protection, and treaty solidarity.
- **Private Institutional Incentives:** Will pull ground forces out if credible evidence shows the mission is drifting into regime-change war or serving private corporate leases.

### 5.4 Veyran Security Directorate — VSD (Primary Opposing Force)
- **Origin:** Splintered coalition of Ardessa's former **Veyran Coastal Security Command** (dissolved in an unpopular 2027 defense audit), interior gendarmerie officers, unpaid customs militia, and regional industrial security guards.
- **Public Justification:** Claiming the Caelum cabinet mortgaged Ardessa's ports and national sovereignty to foreign creditors and needs a "National Emergency Directorate" to halt collapse.
- **Internal Factions (Crucial — NOT Unified!):**
  1. **Sovereigntists** (*Col. Marek Kovac*, former coastal garrison commander): Genuine nationalists who believe Ardessa's civilian government is rotting. Want tactical leverage to force a new national unity pact and cancel foreign port debt. **Refuse mass-casualty attacks on civilians and unaware of CMG's covert money until late Act III.**
  2. **Hardliners / Emergency Power-Brokers** (*Gen. Antonin Brzek*, dismissed Deputy Chief of Internal Security): Ruthless opportunists seeking permanent martial law, purge of constitutional rivals, and total control of Port Halcyon/Maren Dam. Knowingly accept untraceable outside equipment.
  3. **Financial Facilitators** (*Radek Malen*, former Deputy Director of Port Customs & Licensing): Brokers diverted fuel, commercial encrypted gear, and falsified cargo manifests between Brzek's cells and Crown Meridian intermediaries.
- **Resources & Limits:** ~4,200–5,500 organized fighters (mixed ex-regulars + territorial militia); legacy armored APCs, mortars, ATGMs, MANPADS, commercial recon drones; strong local terrain knowledge and interior-line rail access — *but* weak heavy-armor parity, shallow medical capacity, uneven discipline, and widening internal mistrust.
- **Private Institutional Incentives:** Hardliners profit from chaos; Sovereigntists fear treason charges if they lay down arms without negotiated guarantees.

### 5.5 Crown Meridian Group — CMG (Corporate Opportunist / Covert Enabler)
- **Profile:** Multinational port-automation, LNG-terminal, subsea fiber, and maritime risk conglomerate headquartered in neutral **Corvalis**. Owns a **40% concession stake in Port Halcyon Pier 4** and licenses **MeridianLink** commercial satellite terminals plus **Meridian Maritime Risk Services (MMRS)** (escort/salvage subsidiary).
- **Key Leadership:** Regional VP **Evelyn Thorne** (polished legal/boardroom strategist, zero cartoonish villainy), Maritime Operations Director **Julian Mercer** (former naval officer managing "gray-zone" logistics and plausible deniability).
- **Public Justification:** Neutral commercial infrastructure operator, port insurer, and emergency reconstruction partner keeping energy flowing.
- **Covert Objective & Method (SPOILER):** Not trying to conquer Ardessa or start World War III. Uses targeted sabotage of rival municipal berths (sparing Pier 4), leased commercial satellite telemetry, dual-use RF-jamming kits, and spoofed AIS signatures routed through Malen/Brzek to create a controlled crisis. Aim: force Ardessa's broke cabinet into signing a **30-year exclusive corridor concession** (bypassing parliamentary audit) while letting Norvale and Estara shoulder the cost of crushing the rebellion once leverage is secured.
- **Limits:** Cannot field conventional battalions; relies entirely on legal insulation, plausible deniability, subcontractors, and political access. If technical attribution and financial trails reach parliamentary daylight, shareholders, insurers, and Corvalis banking regulators freeze CMG assets instantly.

### 5.6 Independent & Separate Supporting Organizations
- **Task Group Sable (Separate SOF Organization):** *Joint Estara-Norvale Special Reconnaissance & Direct Action Detachment (Squadron 4)*. ~38 operators + dedicated rotary-wing flight element. Commanded by **Lt. Col. Jonas Richter** (Estara) with Senior NCO **MSgt. Claire Haddad** (Norvale). **Zero protagonists belong to Task Group Sable.** Used strictly when missions genuinely require small-footprint special recon, high-value breach/extraction, or sensor placement behind contested lines. Dependent on conventional forces for extraction, intelligence fusion, and fires.
- **Relief Corridor International (RCI):** Neutral humanitarian NGO operating Halley Camp and medical clinics (`Dr. Hannah Benali`). Fiercely guards neutrality; refuses military embedding inside clinics.
- **Independent Press Corps:** Accredited conflict correspondents (**David Osei**, broadcast/frontline; **Elena Kostova**, shipping & corporate finance investigator).

---

## 6. Military Organization, Command Structures & Equipment

### 6.1 Coalition Command Architecture (`CMISF`)

```text
Coalition Political Steering Council (Aldermark / Verena / Caelum)
   └── Combined Maritime & Infrastructure Stabilization Force (CMISF)
         ├── Cmdr: Brig. Gen. Samuel Okafor (Estara, Forward Land Component)
         ├── Dep. Cmdr / JOC-N: Maj. Gen. Viktor Halvorsen (Norvale, Aldermark)
         │     ├── J3 Current Operations ── Maj. Yuuka Lindqvist (Norvale)
         │     ├── J4 Joint Logistics ───── Capt. Yuusei Dalgaard (Norvale)
         │     ├── Legal Advisory (JAG) ─── Capt. Yuumi Moreau (Estara)
         │     └── J2 Strategic Liaison ─── Yuurei Brandt (Norvale, Sr. Civil Service)
         ├── Norvale Combined Intelligence Center (NCIC, Aldermark)
         │     ├── All-Source Fusion Cell ─ Capt. Yuuko Nystrom (Norvale)
         │     └── SIGINT Detachment 3 ──── Yuuki Sorensen (Civilian Grade III, Norvale)
         ├── Norvale EW & Cyber Group (Forward Van + Rear Floor)
         │     └── EW/Cyber Detachment ──── WO1 Langley Verica (Norvale)
         ├── 1st Estaran Stabilization Brigade (Ground Maneuver, Ardessa)
         │     ├── 1st Mech. Infantry Bn., Bravo Co., 2nd Squad ── SSgt. Yuume Ferreira
         │     │     └── Attached Field Med. Platoon ───────────── Cpl. Yuuri Castell
         │     ├── 3rd Armored Regiment ("Anvil-2") ────────────── SFC Yuusha Aldridge
         │     └── 4th Reconnaissance Battalion, 2nd Plt. ──────── Cpl. Yuura Bennett
         ├── Attached Support Units
         │     ├── Norvale 2nd Combat Engineer Co. (Recovery) ──── SFC Yuuna Halberg
         │     ├── Role 2+ Field Hospital (Dalen Airfield)
         │     └── Task Group Sable (SOF Sqdn. 4 — Independent) ── Lt. Col. Jonas Richter
         └── Ardessan Loyal Forces & Civil Coordination
               ├── 2nd Coastal Brigade / Garrison remnants (Lt. Gen. Henrik Dvorak)
               └── Ardessan CIMIC Directorate ──────────────────── Capt. Yuunagi Savic
```

### 6.2 Rank Realism & Authority Check
- **NO protagonist holds general/flag rank or commands an entire army.**
- Highest-positioned command staffer is **Major Yuuka Lindqvist** (J3 Deputy, executes Halvorsen/Okafor intent, cannot unilaterally commit brigades or ignore legal/political caveats).
- Legal, logistics, intelligence, and EW leads advise, coordinate, flag, and route — they **must persuade** skeptical colonels, generals, and diplomats.
- Field leads (**Yuume**: 8-soldier infantry squad; **Yuusha**: 4-crew tank; **Yuuna**: 6-person recovery section; **Yuura**: 4-person recon team; **Yuuri**: platoon medic) operate realistically within NCO/junior-enlisted chains.

### 6.3 Equipment & System Baseline (Fictionalized Contemporary Standards)

*(Use authentic class capabilities; describe naturally in action rather than as spec-sheet dumps.)*

| Domain | Coalition (Norvale / Estara / CMISF) | Ardessan Loyalists | VSD / Covert CMG-Enabled Gear |
|---|---|---|---|
| **Infantry Small Arms** | 5.56mm modular service rifles, 7.62mm GPMGs, DMRs, 40mm under-barrel launchers, AT-4 class disposable anti-armor | Older 5.56/7.62mm rifles, mixed optics, limited thermal sights | Ex-garrison 5.45/5.56mm rifles, tripod HMGs, shoulder-fired ATGMs (wire/IR guided), legacy MANPADS |
| **Armor / IFVs** | Modern composite **MBTs** (120mm, 4-person crew, e.g., *Lancer-4*), tracked **IFVs** (30mm autocannon + troop bay, *Kestrel-IV* — rename to **`Badger-8`** to avoid colliding with offshore platform `Kestrel-2`!) | Wheeled 8x8 APCs (12.7mm / 25mm) | Captured BTR/wheeled APCs, up-armored utility pickups, towed 120mm/82mm mortars |
| **Engineering / Recovery** | Heavy armored recovery vehicle (**ARV** w/ crane & winch), armored bulldozer/mine plow, mobile assault bridge (**AVLB**), portable steel panel bridging | Light flatbed cranes & civil earthmovers | Commercial excavators, improvised concrete barriers, culvert charges, demolition mines |
| **Air / Aviation** | Utility helos (*Hawk-M* class), dedicated medevac helos, tactical transport (*Atlas* C-130 class), fixed-wing ISR & limited fast-air CAS on high-value authorization | Aging utility helos (limited night flight) | Small commercial quadcopters, modified fixed-wing loitering munitions (commercial optics) |
| **Naval / Maritime** | 2 Norvale frigates (*NVS Bergen*, *NVS Solvik*), coastal patrol craft, RoRo cargo sealift vessels | 2 coastal cutters (partly sabotaged) | MMRS-flagged "salvage/escort" workboats, commercial tug relays, spoofed AIS transponders |
| **Comms / EW / Cyber** | Encrypted tactical VHF/UHF (SINCGARS-class), satcom uplinks, mobile DF/spectrum-monitoring vans, counter-UAS RF detectors | Partially unencrypted civilian/legacy VHF | Commercial encrypted **Ku-band satcom (`MeridianLink`)**, directional GPS/GNSS spoofing kits, broadband VHF/UHF jammers |
| **Medical & Logistics** | Role 1 Battalion Aid Station -> Role 2+ Field Hospital (Dalen Airfield, surgical bay, blood bank) -> Air evap to Norvale Role 3; palletized fuel bladders, HEMTT-class heavy trucks, tank transporters | Overwhelmed Port Halcyon civilian hospital & Red Crescent-style clinics | Minimal field trauma capability; relies on seized civilian clinics in Veyran Province |

---

## 7. Character & Relationship Configuration

### 7.1 Mandatory Retained / Modified / Discarded Declaration (`yuu-household` -> `ONE WARFARE` AU)

**Global Rule Applied to All 13:**
- **Retained:** Given names, `she/her` pronouns (strictly including **Yuusei** and **Langley Verica**), core recognizable personality foundations, emotional contrasts, strengths, blind spots, and speaking-style DNA.
- **Modified:** Aged up to **25–32** (2029 campaign) for credible military ranks; assigned distinct multinational citizenships (**Norvale**, **Estara**, **Ardessa**); assigned realistic military branches, deployment histories, and professional relationships forged through service.
- **Discarded:** All Sacred Timeline relationships (NOT cousins/sisters, zero Mizuno family tree, zero Fukuoka origins, zero household mansion), all supernatural/droid mechanics (`langley_form: "human-au"`), `L.A.N.G.L.E.Y.` robotic backronym (retained optionally only as an old unit callsign gag? **Recommendation:** keep strictly human legal name **Langley Verica**, discard acronym completely so grounded realism stays pristine).
- **Surname Policy (PASS 2 RESOLVED):** All 13 protagonists carry unique AU surnames (`Halberg`, `Castell`, `Lindqvist`, `Sorensen`, `Bennett`, `Moreau`, `Dalgaard`, `Nystrom`, `Ferreira`, `Aldridge`, `Brandt`, `Savic`, `Verica`); zero repeated canonical pairs remain.

### 7.2 Full 13 Protagonist Profiles (AU Baseline)

| # | Name / AU Age (Birth Yr) | Citizenship | Rank / Branch / Unit | Role & Key Traits Adapted | Core Tension / Arc | Speaker Label |
|---|---|---|---|---|---|---|
| **01** | **Yuuna Halberg** / 29 (2000) | Norvale | **SFC**, *2nd Combat Engineer Co. (Recovery Sec.), Norvale Army* | Aggressive, blunt, mechanically brilliant, fiercely loyal; handles damaged armor, mine lanes, bridging under fire. | Temper triggers friction with cautious officers; learns when brute-forcing a recovery risks the crew pulling her winch. | `**Yuuna:**` |
| **02** | **Yuuri Castell** / 25 (2004) | Estara | **Cpl. (Med)**, *Med. Plt., 1st Estaran Mech. Bn. (att. Bravo Co. 2nd Sq.)* | Quiet, gentle, terrified of artillery/conflict, acutely observant of subtle symptoms and panic. | Moves from trembling hesitation in Ch 02 to dependable triage clarity under fire, carrying the cost of every lost patient. | `**Yuuri:**` |
| **03** | **Yuuka Lindqvist** / 31 (1998) | Norvale | **Maj.**, *Deputy J3 Current Ops, JOC-N, Fort Aldermark* | Composed, executive, protective anchor; rarely yells, hides bone-deep exhaustion behind crisp calm. | Making life-or-death tasking calls with 60% intelligence confidence; accepts she cannot shield every subordinate from every bad order. | `**Yuuka:**` |
| **04** | **Yuuki Sorensen** / 26 (2003) | Norvale | **Defense Intel. Specialist, Grade III** *(civilian NCIC billet; inactive Res. Cpl.)*, *SIGINT Det. 3* | Deadpan, sleep-deprived, allergic to pointless meetings, razor-sharp pattern hunter writing clever filter scripts. | Apparent detachment shatters when routine intercepted chatter ties directly to friendly casualties; steps forward under pressure. | `**Yuuki:**` |
| **05** | **Yuura Bennett** / 26 (2003) | Estara | **Cpl.**, *2nd Plt., 4th Recon Bn., Estaran Army* | Energetic, inquisitive, naturally warm with villagers and forward spotters; excels at human observation. | Curiosity draws her too close to an active threat line; learns hard recon discipline after a costly extraction in Ch 12. | `**Yuura:**` |
| **06** | **Yuumi Moreau** / 30 (1999) | Estara | **Capt. (JAG)**, *CMISF Legal Advisory Cell* | Regal, perfectionist, immaculately uniform-pressed, icy polite takedowns of sloppy legal/ROE drafts. | Discovers lawful perfection cannot exist in fog-of-war urgency; fights to keep proportionality intact when commanders demand shortcuts. | `**Yuumi:**` |
| **07** | **Yuusei Dalgaard** / 29 (2000) | Norvale | **Capt.**, *Forward Movements & Supply Control (J4)* | Frantic caffeine-fueled workaholic, guilty if a manifest slips 10 minutes; dry deadpan jokes when exhausted. | Forced to make brutal rationing choices (fuel vs. ammo vs. medical generators) that directly dictate frontline survival. | `**Yuusei:**` |
| **08** | **Yuuko Nystrom** / 28 (2001) | Norvale | **Capt.**, *All-Source Fusion Cell, Norvale Mil. Intel.* | Talkative, encyclopedia-fast, data-obsessed, trusts structured probability models and source tiers. | Early overconfidence contributes to coalition misreading a red-herring threat; humbled into listening to messy human ground truth. | `**Yuuko:**` |
| **09** | **Yuume Ferreira** / 25 (2004) | Estara | **SSgt.**, *Squad Leader, 2nd Sq., Bravo Co., 1st Mech. Inf. Bn.* | Tough-talking, bossy exterior, fiercely thrifty with squad ammo/batteries/rations, secretly soft-hearted. | Impostor syndrome & crushing grief of sending 8 soldiers into Kestler; grows from defensive bravado to steady accountable leadership. | `**Yuume:**` |
| **10** | **Yuusha Aldridge** / 27 (2002) | Estara | **SFC**, *Tank Commander ("Anvil-2"), 3rd Armored Regt.* | Relaxed, bold, loud off-duty morale anchor (plays bass guitar off-duty; broke from bad bets). **Strictly sober on duty.** | Masks genuine anxiety over tight hatches and ATGMs with humor; locks into terrifying calm during armored setbacks. | `**Yuusha:**` |
| **11** | **Yuurei Brandt** / 32 (1997) | Norvale | **Principal Strategic Intel. Liaison** *(Sr. Civil Service; former res. officer discharged 2024)* | Elegant, courteous, socially fluent, keeps a dated private discrepancy ledger ("the notebook"). | Spots political manipulation early; navigates the razor edge between revealing truth to stop escalation and blowing coalition cohesion. | `**Yuurei:**` |
| **12** | **Yuunagi Savic** / 26 (2003) | **Ardessa** | **Capt. (CIMIC)**, *Ardessan Armed Forces (reports to Lt. Gen. Dvorak)* | Warm, empathetic, grounded caretaker of civilians and green spaces. Dead-eyed quiet authority when pushed past her limit. | Caught between desperate Ardessan civilians, distrustful NGOs, and foreign military priorities; refuses to let civilians become afterthoughts. | `**Yuunagi:**` |
| **13** | **Langley Verica** / 27 (2002) | Norvale | **WO1**, *EW & Defensive Cyber Det., Norvale EW Group* | Cynical, sarcastic, sharp, proud of clean RF/network craft; irritated by lazy officer tech assumptions. **100% human.** | Isolated specialist who treats everyone as inefficient; gradually trusts Yuuki & Yuuko enough to risk her career pushing back against politicized intel. | `**Langley:**` |

### 7.3 Key Inter-Character Relationships (Forged Through Service, Zero Family Ties)
- **Yuuka <-> Yuurei:** Professional peers since a 2026 border exercise; mutual respect spiked by tension when Yuurei withholds political sourcing that Yuuka needs to plan safely.
- **Yuuka <-> Yuumi:** Constant constructive friction — Yuuka wants an operational decision by 04:00; Yuumi refuses to sign an ambiguous ROE clause.
- **Yuuki <-> Langley:** Deadpan kindred spirits in cramped RF/SIGINT rooms; bond over awful instant coffee and allergic hatred of briefings.
- **Yuuko <-> Yuuki / Langley:** Clash between Yuuko's top-down data confidence and Yuuki/Langley's bottom-up raw-signal skepticism; becomes the story's core analytical breakthrough trio (Ch 11).
- **Yuume <-> Yuuri:** Squad leader who acts annoyed by Yuuri's hesitation vs. gentle medic who spots Yuume's shaking hands after firefights; deepens into fierce quiet trust across Ch 02, 08, 12.
- **Yuusha <-> Yuuna:** Armored tank commander and blunt recovery sergeant who insult each other's rigs nonstop while saving each other's crews under fire (Ch 05, 09, 16).
- **Yuusei <-> Yuuna:** Exhausted logistics officer rationing steel parts vs. furious engineer demanding intact winch cables *now*.
- **Yuunagi <-> Yuuri:** Shared compassion for civilian casualties & triage ethics during Halley Camp crisis (Ch 07, 17).
- **Yuura <-> Yuume / Yuuri:** Reckless-curious scout whose intel feeds Yuume's squad directly; Ch 12 forces accountability between them.

### 7.4 Substantial Supporting Cast (Named, Rounded, Persistent)

| Category | Name | Nationality / Role | Traits & Story Function |
|---|---|---|---|
| **Senior Command** | **Brig. Gen. Samuel Okafor** | Estara / Land Component Cmdr. (CMISF) | Measured, weary ex-peacekeeper; respects Yuumi's lawfulness, resists Norvale hawks. |
| **Senior Command** | **Maj. Gen. Viktor Halvorsen** | Norvale / JOC-N Cmdr. | Crisp realist under direct defense-ministry pressure; backs Yuuka when feasible, caves to politics in Ch 10. |
| **Infantry (Yuume's Sq.)** | **Cpl. Dana Kors** | Estara / Team Lead (Fire Team B) | Dry humor, veteran anchor; badly wounded Ch 12 (survives, medically evacuated). |
| **Infantry (Yuume's Sq.)** | **Pfc. Tomas Novak** | Estara / Rifleman & Grenadier | Young, eager, sends money home; **KIA Ch 08** (emotional weight, not disposable shock). |
| **Infantry (Yuume's Sq.)** | **Spc. Samira Patel** | Estara / Automatic Rifleman | Steady, stubborn, takes over fire team stability after Ch 12. |
| **Armored Crew (Anvil-2)** | **Cpl. Henrik Mikkels** | Estara / Driver | Reliable mechanic's son; wounded by shrapnel/spall in Ch 09 setback. |
| **Armored Crew (Anvil-2)** | **Sgt. Leo Duarte** | Estara / Gunner | Quiet, precise, clashes briefly with Yuusha's bravado before trusting her nerve. |
| **Recon Team (Yuura)** | **Sgt. Owen Halstead** | Estara / Recon Team Leader | Patient mentor; warns Yuura about curiosity discipline before Ch 12. |
| **Engineers (Yuuna)** | **Cpl. Piotr Kowal** | Norvale / ARV Winch Operator | Calm foil to Yuuna's temper; keeps her from lunging under mortar fire. |
| **Aviation / Medevac** | **Capt. Sofia Ekman** | Norvale / Medevac Helo Pilot | Pragmatic, refuses impossible fog landings; faces Ch 12/15 weather-risk calls. |
| **Naval** | **Cmdr. Erik Solberg** | Norvale / Frigate *NVS Bergen* | Tracks Halcyon Narrows shipping & AIS spoof anomaly (Ch 06, 11, 15). |
| **Military Police** | **WO2 Marcus Reid** | Estara / MP Escort & Detainee Control | Clashes over convoy priority & legal detainee handling (Ch 07, 13, 17). |
| **Field Hospital** | **Maj. Dr. Nadia Farah** | Estara / Trauma Surgeon, Role 2 Dalen | Exhausted, unsentimental compassion; anchors Yuuri's recovery arc. |
| **SOF (Task Group Sable)** | **Lt. Col. Jonas Richter** | Estara / SOF Sqdn. 4 Cmdr. | Competent, guarded, dislikes political micromanagement. |
| **SOF (Task Group Sable)** | **MSgt. Claire Haddad** | Norvale / Senior Team Operator | Practical liaison with Yuura/Yuume in Ch 12; zero Hollywood swagger. |
| **SOF (Task Group Sable)** | **Sgt. Marco Bellini** | Estara / Breacher/Comms | **KIA Ch 12** or **Ch 15** (cost of joint ops; keeps Sable mortal). |
| **Civilian / Host State** | **Mayor Nadia Solis** | Ardessa / Port Halcyon | Stubborn civic leader refusing to abandon dockworkers. |
| **Ardessan Military** | **Lt. Gen. Henrik Dvorak** | Ardessa / Chief of General Staff | Divided, exhausted loyalist trying to hold neutral brigades together. |
| **Humanitarian NGO** | **Dr. Hannah Benali** | RCI / Halley Camp Director | Tough advocate for neutrality; refuses armed soldiers inside clinics (Ch 07, 17). |
| **Local Civilians** | **Tarek & Mira Dema** | Ardessa / Dockworker foreman & teen daughter | Human lens in Port Halcyon & Halley Camp (Ch 02, 07, 17). |
| **Press** | **Elena Kostova** | Independent / Maritime Investigative Journalist | Dogged paper-trail reporter tracking Pier 4 insurance & Corvalis shells (Ch 10, 14, 17). |
| **Press** | **David Osei** | Broadcast / Embedded Correspondent | Covers civilian cost and coalition rift without caricature. |
| **Political Leadership** | **Defense Min. Martin Bergstrom** | Norvale / Hawk Cabinet Member | Wants decisive results pre-election; pushes flawed attribution in Ch 10. |
| **Political Leadership** | **President Tomasz Koral** | Ardessa / Host President | Trapped between sovereign pride, debt leverage, and cabinet leaks. |
| **VSD Faction** | **Col. Marek Kovac** | Ardessa / VSD Sovereigntist Lead | Disciplined nationalist, genuinely hates civilian harm; breaks with Brzek in Ch 16. |
| **VSD Faction** | **Gen. Antonin Brzek** | Ardessa / VSD Hardliner Lead | Ruthless emergency-rule opportunist driving Port Halcyon & Maren Dam crisis. |
| **VSD Faction** | **Radek Malen** | Ardessa / VSD Financial Broker | Former customs deputy funneling CMG dual-use hardware & forged manifests. |
| **Corporate (CMG)** | **Evelyn Thorne** | Corvalis / CMG Regional VP | Composed, legalistic corporate strategist exploiting emergency clause law. |
| **Corporate (CMG)** | **Julian Mercer** | Corvalis / MMRS Ops Director | Former naval officer managing gray-zone tug relays & satcom cutouts. |

---

## 8. Narrative Architecture & Worldbuilding Rules

### 8.1 Four-Act Campaign Structure

- **Act I — The Crisis (`Ch 01–04`, Days 1–8):** Establish Norvale/Estara/Ardessa institutions, trigger Port Halcyon attack (`Blackwater`), capture anomalous recon sightings, dramatize coalition authorization & legal friction.
- **Act II — The Campaign (`Ch 05–10`, Days 11–31):** Deploy heavy armor/engineers, expose EW/comms manipulation, ground civilian cost at Halley Camp, execute first major infantry battle (`Contact`), suffer operational setback (`Cost of Holding Ground`), rupture coalition trust (`Fault Lines`).
- **Act III — Escalation (`Ch 11–14`, Days 33–50):** Crack the intelligence attribution puzzle (`Invisible Front`), pay heavy human cost in urban extraction (`No Easy Extraction`), hit logistics breaking point (`Price of Logistics`), confront political alliance fracture (`Broken Alliance`).
- **Act IV — Resolution (`Ch 15–18`, Days 54–69 + Epilogue):** Execute synchronized multi-front turning point (`Longest Night`), decide Maren Dam conventional climax aided by VSD internal split (`Last Offensive`), reckon with casualties/investigations (`After the Fire`), close political & human arcs (`One Warfare`).

### 8.2 Story-Specific Rules (Political Drama & Military Realism Layer 3)
1. **Verified Fact vs. Assessment vs. Propaganda:** Dialogue and `fablefold-document` briefings must visibly distinguish raw observation (*"three white-tarped trucks entered at 02:14"*), analytical assessment (*"probable munitions"*), and political spin (*"foreign-backed insurgency confirmed"*).
2. **Every Tactical Win Generates a Strategic or Human Cost:** Holding a corridor drains fuel; forcing an early push inflates casualties; strict legal verification slows response windows; exposing corporate fraud fractures allied politics.
3. **Zero Omniscient Radios & Zero Hollywood Hacking:** Radios drop in urban steel and mountain ridges. EW teams measure noise floors, triangulate emitters, verify signatures, and spoof-check timestamps — they never type frantically to "take over enemy tanks."
4. **No Gratuitous Violence / No Invulnerable Heroes:** Civilian and military suffering is treated with sober restraint. Injuries linger across chapters with concrete functional limits (bandages, pain, limp, combat fatigue, reassigned roles).
5. **Quiet Scenes Are Mandatory Load-Bearing Structure:** Every major operation must be framed by briefings, maintenance, meals, medical dressing changes, equipment checks, off-duty silence, or institutional arguments.

---

## 9. Detailed Chapter-by-Chapter Production Outline (Ch 01–18)

*Complete planning blueprints preserving every Creative Director beat. Zero draft prose included.*

### Chapter 01 — The Quiet Before Deployment
- **Date / Window / TZ:** Mon `2029-10-08` `06:30 NST` through Tue `2029-10-09` `18:45 NST` (Days 1–2)
- **Location(s):** Fort Aldermark (JOC-N briefing wing, logistics motor pool, legal annex) & NCIC SIGINT floor (Norvale)
- **POV / Cast:** **Yuuka**, **Yuusei**, **Yuumi**, **Yuuki**; supporting: Maj. Gen. Halvorsen, junior analysts.
- **Purpose:** Immerse readers in ordinary peacetime-alert military routine and regional tension around Ardessa *before* the first attack hits.
- **Ease In:** Morning changeover at JOC-N: stale coffee, weather maps over the Halcyon Narrows, maritime insurance advisories rising after Ardessan dock strikes.
- **Develop:**
  - **Yuuka** runs a readiness scrub: two brigades on 48-hour notice, missing winterized fuel filters, cabinet refusing to declare formal alert.
  - **Yuusei** battles Halvorsen's office over rail-car scheduling vs. port berth maintenance (classic friction between staff optimism and freight reality); drops one dry exhausted joke when finally handing Yuuka the revised lift table.
  - **Yuumi** audits draft Memorandum of Understanding clauses for emergency port access, flagging ambiguous language around *private concession infrastructure* (`CLU-006` seed, quiet legal beat) and politely dismantling a colonel's sloppy phrasing.
  - **Yuuki** monitors baseline maritime VHF/coastal radar anomalies over the Narrows — catches a brief odd burst pattern over Marlow Point during routine cargo routing and flags it in a minor log (`CLU-004` seed).
- **Emotional Progression:** Professional tedium -> simmering institutional frustration -> crisp alert snap.
- **Clues / Reader Attention Details:** Pier 4 commercial clause in Yuumi's draft (`CLU-006`); brief encrypted Ku-band burst blip in Yuuki's log (`CLU-004`); Ardessan customs rumors over unpaid Veyran garrison wages (`CLU-007` background).
- **Ease Out:** `18:40 NST` (`19:40 AST`): Watch officer freezes mid-sentence as Port Halcyon's coastal power telemetry flickers and harbor radar drops into intermittent interference; an alert-check call goes out to Estaran port security just as backup lines stall.
- **Pacing / Length Guidance:** Full centerpiece opener (4 balanced scenes, unhurried world orientation).

### Chapter 02 — Blackwater
- **Date / Window / TZ:** Tue `2029-10-09` `19:42 AST` (`18:42 NST`) to Wed `2029-10-10` `04:30 AST` (Days 2–3; Active Conflict Day 1; **strictly 2 min after Ch 01 closes**)
- **Location(s):** Port Halcyon (Pier 3 fuel berth, Gate 9 rail spur, Customs Plaza, harbor triage shelter)
- **POV / Cast:** **Yuume**, **Yuuri**; supporting: Cpl. Kors, Pfc. Novak, Spc. Patel, Tarek & Mira Dema, Mayor Nadia Solis (brief radio/arrival).
- **Purpose:** Ground the crisis through boots-on-the-ground chaos, civilian peril, broken comms, and incomplete situational awareness.
- **Ease In:** An Estaran advance-security detachment (invited earlier for joint maritime port security drill) stands wet evening watch near Gate 9; **Yuume** gripes about soggy boot seams and ration battery burn; **Yuuri** checks trauma tape in a cold alcove near dockworkers like Tarek and his daughter Mira.
- **Develop:**
  - Coordinated detonations hit Pier 3's fuel manifolds, harbor radar mast, and municipal customs transformer — plunge port into diesel-smoke darkness (`blackwater` oil slick burning across the slip).
  - Small-arms ambush hits Ardessan port police and confuses friendly radio nets (Estaran/Ardessan frequencies fail to patch cleanly).
  - **Yuume** forces her startled 8-soldier squad off exposed asphalt behind shipping containers; screams orders to hold fire until positive ID while Novak panics briefly over shadows.
  - **Yuuri** freezes for two heartbeats when a screaming dockworker staggers out shrapnel-torn — then forces her trembling hands to apply a tourniquet properly while shielding Mira Dema from broken glass.
  - Reader Attention Beat: Amid burning Pier 3, Yuume briefly notices **Pier 4's automated cranes sit dark-lit behind an untouched security fence**, completely undamaged while municipal docks burn (`CLU-001`).
- **Emotional Progression:** Restless boredom -> visceral shock -> frantic triage & survival -> numb exhaustion in smoky dawn.
- **Consequence:** 14+ civilian/port-police casualties on Pier 3; harbor radar blinded; Estaran squad pinned briefly before withdrawing to Customs Plaza; cabinet blames "rogue Veyran fighters."
- **Ease Out:** At `04:15 AST`, radio clicks back with word from Brigade HQ: full stabilization task force mobilization is now under cabinet debate.
- **Pacing / Length Guidance:** Extended high-tension action-survival chapter with breathing beats before and after strike.

### Chapter 03 — Eyes Forward
- **Date / Window / TZ:** Thu `2029-10-11` `05:30 AST` to Sat `2029-10-13` `19:00 AST` (Days 4–6)
- **Location(s):** Bracken Ridge overlooking Sallow Pass & distant northern approach to Veyran Rail Yard
- **POV / Cast:** **Yuura**; supporting: Sgt. Owen Halstead + 2 recon troopers (Cpl. Jan, Spc. Keir).
- **Purpose:** Show patient, uncomfortable real-world reconnaissance — rain, cramped hide sites, batteries dying, uncertain silhouettes — contrasting initial public claims.
- **Ease In:** Wet predawn hike along rock scree to establish an observation post (OP) above Sallow Pass; **Yuura** chats softly about village bread scent below until Halstead taps her pack strap to remind her sound carries uphill.
- **Develop:**
  - Two-day endurance watch: fog rolls across valley floor, thermal batteries drain faster in damp chill, Yuura strikes up a brief hushed exchange with an older Ardessan shepherd passing below (gets useful warning about road checkpoints *while* Halstead sweats her breaking hide protocol).
  - Night `2029-10-12` `02:14 AST`: Through spotting scope, Yuura logs **three unmarked flatbed trucks under white commercial tarps** entering Veyran Rail Yard's siding — NOT standard army ammo pallets — escorted by VSD pickups showing **fresh gray primer painted over rectangular corporate door stencils** (`CLU-002`).
  - Also observes disciplined perimeter drill (staggered headlights, thermal-shielded staging) suggesting ex-regular leadership, NOT frantic rioters.
  - Yuura pushes 200 m lower than approved limit to read the rear trailer stencil — narrowly avoids an roving patrol headlight sweep.
- **Clues / Reader Attention Details:** Painted-over door stencils + white commercial telecom crates (`CLU-002`); license format ending `-CV` (Corvalis-registered freight leasing plate, logged raw without Yuura knowing its meaning).
- **Ease Out:** Encrypted burst report hits NCIC — where **Yuuko's** desk receives it alongside conflicting maritime radar hits from the northern sea, triggering two wildly divergent interpretations.
- **Pacing / Length Guidance:** Measured, atmospheric slow-burn recon chapter.

### Chapter 04 — Lines of Authority
- **Date / Window / TZ:** Sun `2029-10-14` `08:00 NST` to Mon `2029-10-15` `21:00 NST` (Days 7–8)
- **Location(s):** Fort Aldermark, JOC-N Operations Floor, Legal Annex & Diplomatic Liaison Room
- **POV / Cast:** **Yuuka**, **Yuumi**, **Yuurei**; supporting: Maj. Gen. Halvorsen, Min. Bergstrom, Estaran envoy / Brig. Gen. Okafor (video link), Ardessan liaison.
- **Purpose:** Political/legal pressure cooker; explain *why* modern democratic coalitions hesitate, argue, and issue imperfect provisional mandates.
- **Ease In:** Red-eyed **Yuuka** circulates conflicting 1-page briefs before an interagency council: Port Halcyon CCTV wiped, Yuura's raw photos blurry, Bergstrom demanding a fast armored push.
- **Develop:**
  - **Yuurei** arrives impeccably composed, opens her dated pocket notebook, and politely reminds Bergstrom's aide of a *2027* border report where rushed attribution proved false — instantly cooling the room without raising her voice. Introduces the **three-way intelligence split** (`CLU-005` seed: suspicious foreign transponder near the Narrows).
  - **Yuumi** blocks an authorization draft lacking civilian-protection rules for dual-use rail/power sites and explicitly flags *private-contract exemption language* slipped into Annex C (`CLU-006` echoes back).
  - **Yuuka** absorbs pressure from both capitals: Estara threatens to withhold 3rd Armored Regiment if ROE exceeds "infrastructure stabilization and self-defense."
  - **Key Tension:** Political leaders compromise on a **provisional mandate (CMISF)** — enough force to deploy, *not* enough authority to strike staging yards inside Veyran Province directly.
- **Ease Out:** Mon `2029-10-15` `20:50 NST`: Provisional deployment order signed; Redbank Depot designated forward hub; warning order flashes down to Estaran armor units.
- **Pacing / Length Guidance:** Crisp dialogue-driven political/staff centerpiece.

### Chapter 05 — Heavy Metal
- **Date / Window / TZ:** Thu `2029-10-18` `05:30 AST` to Sat `2029-10-20` `17:30 AST` (Days 11–13)
- **Location(s):** Estara-Ardessa Border Gate M-4 -> Redbank Depot -> Highway R-7 approach toward Barrow Crossroads
- **POV / Cast:** **Yuusha**, **Yuuna**; supporting: Cpl. Mikkels, Sgt. Vargas, Cpl. Kowal, brief supply manifest call from **Yuusei** (connecting her arc early!).
- **Purpose:** Ground heavy armor & combat engineering realities — mud, bridge weight limits, rail offloading, maintenance misery — plus first shock of enemy capability.
- **Ease In:** Wet staging yard near Gate M-4: **Yuusha** cracks jokes checking *Anvil-2*'s track tension while completely sober, humming a bass riff under her breath; **Yuuna** yells at a junior clerk who shipped wrong tow-shackle pins from **Yuusei's** rushed Redbank manifest.
- **Develop:**
  - Road march north turns ugly: cratered culvert along Highway R-7 forces **Yuuna's** engineering section to sling-plate a bypass under freezing rain while armored columns bunch up nervously.
  - Warm-rough rapport between Yuusha and Yuuna over thermos coffee during track-slip repair — establishing their contrasting rhythms (Yuusha's relaxed nerve vs. Yuuna's boiling impatience).
  - Near Barrow outskirts (`2029-10-20` dusk): recon screen halts when a **90-second GPS/GNSS drift** confuses lead route navigation and two **precision-guided loitering drones + pre-registered mortar rounds** strike a flanking wheeled APC (`CLU-003`).
  - *Anvil-2* survives near-miss; Yuuna's ARV drags the crippled APC clear under fading light while Yuusha locks her hatch, humor vanishing into razor-quiet target scanning.
- **Consequence:** 1 wheeled APC disabled, 3 wounded (evacuated to Redbank); realizes VSD is not carrying improvised street rifles alone.
- **Ease Out:** After-action inspection finds **commercial fiber/camera casing shards** inside the drone wreckage — stamped with neutral export batch numbers, NOT military serials.
- **Pacing / Length Guidance:** Extended armored-march + sudden ambush set-piece.

### Chapter 06 — Dead Air
- **Date / Window / TZ:** Sun `2029-10-21` `22:00 NST` to Tue `2029-10-23` `11:00 NST/AST` (Days 14–16)
- **Location(s):** NCIC SIGINT Floor (Aldermark) & Marlow Point Forward EW Van (Ardessa coast)
- **POV / Cast:** **Langley**, **Yuuki**, **Yuuko**; supporting: Cmdr. Erik Solberg (*NVS Bergen* radio check-in).
- **Purpose:** Dramatize modern EW, comms blackout confusion, and analytical bias — *equipment failure vs. deliberate interference*.
- **Ease In:** Claustrophobic EW van above wet Marlow cliffs; **Langley** taps spectrum analyzer displays in bad lighting, roasting a headquarters memo calling RF spoofing "cyber hackers." In Aldermark, **Yuuki** rubs swollen eyes wrapped in a drab field parka jacket, filtering noisy VHF logs via a clever automated script.
- **Develop:**
  - *NVS Bergen* reports radar clutter + a **suspicious foreign-flagged freighter/corvette AIS track** skirting Kestrel-2 shelf — **Yuuko** jumps enthusiastically onto the fusion link, citing a high-confidence match supporting state-sponsorship theory (`CLU-005` red herring hardening!).
  - **Langley** refuses to buy it: signal noise floor shows *stepped phase drift* typical of a **stationary coastal relay transmitter**, not a ship moving at 14 knots.
  - **Yuuki** corroborates from Port Halcyon night-of-attack archives: the same **encrypted Ku-band burst cadence** appeared over Pier 3 40 minutes before detonations (`CLU-004`).
  - Sharp three-way friction: Yuuko insists her probabilistic matrix outweighs "one noisy spectrum spike"; Langley offers biting precision; Yuuki deadpans that both reports can't be true unless someone is selling *commercial lies* inside a military war.
- **Ease Out:** **Yuuko** reluctantly enters a dissenting footnote — challenging the coalition's favored foreign-power intelligence assessment for the first time.
- **Pacing / Length Guidance:** Tight, electric analytical thriller chapter.

### Chapter 07 — The People Left Behind
- **Date / Window / TZ:** Wed `2029-10-24` `09:00 AST` to Fri `2029-10-26` `18:00 AST` (Days 17–19)
- **Location(s):** Evacuation Corridor R-11 -> Tamarind Valley & Halley Camp
- **POV / Cast:** **Yuunagi**, **Yuuri**; supporting: Dr. Hannah Benali (RCI), WO2 Marcus Reid (MP), Tarek & Mira Dema, local elders, Ardessan VSD checkpoint officer (non-hardliner under Kovac).
- **Purpose:** Anchor the moral and civilian heart of the war — displacement, medical scarcity, humanitarian neutrality, and nuanced opposing-faction encounters.
- **Ease In:** Muddy olive grove turned into Halley Camp; **Yuunagi** negotiates calmly with angry families and a stressed Dr. Benali over water-tank placement while checking wilted basil/herbs outside a community tent (brief humanizing warmth). **Yuuri** rotates off forward duty for 48 hrs to help stabilize dehydrated evacuees, running into Mira and injured Tarek Dema.
- **Develop:**
  - Contrasts armed groups' behavior: Estaran MP escort tries to set weapon-staging tents too close to the medical corridor — **Yuunagi's** smile vanishes, voice drops to an icy quiet whisper that instantly clears the perimeter.
  - Later, an escort truck carrying pediatric insulin and gauze hits a VSD roadblock run by a weary **Kovac-loyalist captain** who verifies manifests by hand and waves the *medical* truck through — while detaining dual-use satellite radios carried by a subcontractor (`CLU-008`: visual proof VSD isn't a monolith!).
  - **Incident:** Unmarked mortar rounds strike the *empty* junction 400 m west of Halley Camp during an exchange between a coalition patrol and hardline VSD spotters; panic surges through civilians, injuring two fleeing bystanders.
  - **Yuuri** spends six hours assisting Benali's clinic without breaking down — hands steady, grief postponed until she steps behind the supply tarp to shake.
- **Ease Out:** Halley Camp loses reliable electricity and water pump fuel; Dr. Benali accuses CMISF commanders of drawing fire toward civilian corridors, threatening to pull NGO accreditation.
- **Pacing / Length Guidance:** Deeply humane, emotionally grounded centerpiece.

### Chapter 08 — Contact
- **Date / Window / TZ:** Mon `2029-10-29` `05:00 AST` to Tue `2029-10-30` `02:00 AST` (Days 22–23)
- **Location(s):** Kestler Industrial District (East Port Halcyon: steel warehouse corridor, freight siding, drydock alley)
- **POV / Cast:** **Yuume**, **Yuuri**; supporting: Cpl. Kors, Pfc. Novak, Spc. Patel, adjacent Estaran rifle platoon.
- **Purpose:** First full-scale conventional urban engagement — fog of war, command confusion, leadership burden, and irreversible human loss.
- **Ease In:** Objective is clear and small: push east along Rail Line 3 to clear a VSD mortar-spotter warehouse threatening Port Halcyon supply convoys. **Yuume** checks everyone's spare mags and yells at Novak for wasting clean boot tape on a cracked grip.
- **Develop:**
  - Warehouse is **not** lightly held as intel promised — reinforced VSD team uses cross-alley HMGs, smoke, and overhead quadcopter spotting to pin the squad inside a cold sheet-metal depot.
  - Radio net jams partially; adjacent platoon fails to suppress across the rail cut. **Yuume** must decide: wait in a crumbling steel frame or sprint 35 m across exposed gravel to breach the side roll-up door.
  - She orders the flank bound. **Pfc. Tomas Novak** is struck crossing the siding gap; **Yuuri** drags herself forward through concrete dust under covering fire, fights blood and slipping gloves, loses Novak despite rapid tourniquet & chest seal.
  - Squad finally takes the warehouse attic — finds **no starving militia camp**, instead clean encrypted relay boxes wired to a rooftop antenna (`CLU-009`: battery packs matched to commercial industrial UPS units + clean schematic sheets).
- **Emotional Progression:** Brisk readiness -> terrifying disorientation -> frantic helplessness -> hollow quiet over a covered poncho in dawn drizzle.
- **Consequence:** **1 KIA (Pfc. Tomas Novak)**, 2 lightly wounded; objective secured, tactical credibility shaken; **Yuume** writes her first condolence letter draft in numb silence.
- **Ease Out:** Recovered encrypted relay box goes straight up to Aldermark; Yuume notes aloud to Kors that the enemy moved like they knew Bravo Company's staging time *before* dawn.
- **Pacing / Length Guidance:** Extended, visceral, spatially legible urban battle chapter (strict Shared Readability anchors throughout).

### Chapter 09 — The Cost of Holding Ground
- **Date / Window / TZ:** Thu `2029-11-01` `06:00 AST` to Sat `2029-11-03` `20:00 AST` (Days 25–27)
- **Location(s):** Barrow Crossroads & Western Ridge of Sallow Pass
- **POV / Cast:** **Yuusha**, **Yuuna**; supporting: Cpl. Mikkels, Sgt. Vargas, Cpl. Kowal, attached infantry screen, brief **Yuusei** radio cut-off (fuel diversion warning!).
- **Purpose:** Show operational setback, attrition, damaged gear, and supply starvation — modern tanks do NOT guarantee victory.
- **Ease In:** Exhausted crew inside *Anvil-2* on day 4 holding an exposed ridge west of Sallow Pass; rations cold, heater broken, **Yuusei** radios apologetically that a washed-out culvert delays Class III fuel 14 hours (`Yuusei` thread woven cleanly).
- **Develop:**
  - Brzek's hardline VSD detachment launches coordinated dawn probe: dense fog neutralizes thermal range advantage, ATGM teams fire from reverse-slope tree lines, mortar barrage craters the single exit switchback.
  - *Anvil-2* takes an ATGM hit to rear left track/running gear — mobility kill, engine smoking, spall injuries hit **Cpl. Henrik Mikkels** (driver).
  - **Yuusha** stays unnervingly calm inside smoke-choked turret, talks Vargas through blind suppressive rounds and evacuates Mikkels manually out the driver hatch.
  - **Yuuna** rushes her ARV forward up the slick switchback to recover *Anvil-2* — enemy counter-battery shelling nearly kills Kowal; cable snaps once; she makes the brutal decision to **tow the wounded crew first and destroy/abandon the immobilized ridge ammo cache & salvageable turret optics** before encirclement.
- **Consequence:** **Operational setback:** coalition yields Barrow Ridge forward line for 72+ hrs, loses 1 damaged MBT (abandoned/disabled after crew thermite strip), **Cpl. Mikkels** severely wounded & evacuated out of theater.
- **Ease Out:** Brigade HQ cancels the planned November pass offensive and orders full consolidation back to Redbank defensive perimeter.
- **Pacing / Length Guidance:** Extended grueling defensive attrition centerpiece.

### Chapter 10 — Fault Lines
- **Date / Window / TZ:** Mon `2029-11-05` `09:00 NST` to Wed `2029-11-07` `19:00 NST` (Days 29–31)
- **Location(s):** Aldermark Diplomatic Annex, JOC-N Conference Room, Press Corridor
- **POV / Cast:** **Yuurei**, **Yuuka**, **Yuumi**, **Yuuko**; supporting: Min. Bergstrom, Brig. Gen. Okafor, Elena Kostova (journalist hallway exchange), Ardessan cabinet envoy.
- **Purpose:** Reveal deep international fault lines — security hawks vs. legal constraints vs. quiet economic self-interest.
- **Ease In:** Tension hangs heavy after Barrow Ridge loss; leaked drone footage makes news in Norvale; **Bergstrom** demands offensive authorization into Veyran Province and Port Halcyon martial curfew.
- **Develop:**
  - **Yuuko** presents updated intelligence briefing: admits publicly to her earlier error margin — Ch 08 relay gear *doesn't* match Norvale's rumored foreign rival army; its commercial battery spec points westward. Bergstrom cuts her off coldly, favoring an older summary blaming external state backing.
  - **Yuumi** exposes a critical legal trap: expanding strikes onto dual-use rail yards and power interties (including Maren Dam, now freshly seized by VSD hardliners!) violates coalition parliamentary conditions without proven strict military necessity.
  - **Yuurei** steps quietly into the hallway with journalist **Elena Kostova** (strictly off-the-record procedural confirmation of an archived concession query — risky, calculated move!) and records in her notebook that Ardessan Minister Osto pushed hardest to *exempt Pier 4 from coalition inspection*. (`CLU-006` escalates.)
  - **Yuuka** fights to protect depleted brigades from an unresourced political timetable — loses the vote on pause, forced to plan an expanded sector perimeter with zero extra battalions.
- **Ease Out:** Wed `2029-11-07` `18:30 NST`: Norvale cabinet signs unilateral "corridor security expansion," **bypassing Estara's preferred civilian-review clause** — triggering emergency parliamentary recall in Verena.
- **Pacing / Length Guidance:** High-tension institutional thriller chapter.

### Chapter 11 — The Invisible Front
- **Date / Window / TZ:** Fri `2029-11-09` `13:00 NST/AST` to Sun `2029-11-11` `23:30 NST/AST` (Days 33–35)
- **Location(s):** Marlow Point EW Post & NCIC Fusion Floor (Aldermark)
- **POV / Cast:** **Langley**, **Yuuki**, **Yuuko**; supporting: Cmdr. Solberg (*NVS Bergen* data handoff), Task Group Sable cyber liaison (brief).
- **Purpose:** Technical/analytical climax of the intelligence thread — **major discovery changes understanding of the entire crisis** through credible, grounded forensics (zero magic hacking).
- **Ease In:** 72 hours of overlapping storm static, spoofed distress calls, and deliberate misinformation flooding coalition tactical channels — a convoy nearly turns into a friendly artillery sector because of a doctored VHF relay message.
- **Develop:**
  - Trio locks in together across linked terminals & printed spreadsheets (Yuuko's encyclopedic vendor knowledge + Yuuki's raw timing pattern correlation + Langley's RF phase/hardware fingerprinting).
  - **Step 1:** Cross-check **Ch 08 relay box** power serials & **Ch 03 truck plates (`-CV`)** against Corvalis maritime export registries.
  - **Step 2:** Align **Ch 06 AIS spoofing transmitter drift** with *MeridianLink* commercial satellite burst leases paid through a shell maritime logistics vendor tied directly to **Meridian Maritime Risk Services (MMRS)** — subsidiary of **Crown Meridian Group**! (`CLU-004`, `CLU-005`, `CLU-006`, `CLU-009` all click cleanly!)
  - **Step 3:** Confirm **hard distinction:** CMG did *not* fabricate Ardessa's domestic anger or Kovac's coup attempt — instead, CMG funded Malen & Brzek's hardest edge to ensure targeted chaos around Pier 3 and inland power lines while keeping Pier 4 intact as leverage for a 30-year exclusive corridor contract!
  - Real-world pushback: A senior NCIC deputy immediately warns Langley that accusing an allied-state insurer/contractor without corroborating physical paperwork will get them court-martialed or buried.
- **Ease Out:** `23:20 NST`: Discovery sealed into a **two-copy encrypted briefing packet** sent directly to **Yuurei** and **Yuumi** — while a Kestler wiretap warns **Brzek** has locked down a physical transit depot north of Kestler containing manifest originals.
- **Pacing / Length Guidance:** Sharp, satisfying fair-play revelation chapter.

### Chapter 12 — No Easy Extraction
- **Date / Window / TZ:** Wed `2029-11-14` `21:00 AST` to Thu `2029-11-15` `08:30 AST` (Days 38–39)
- **Location(s):** Kestler North Yards & Rail Depot Pocket (East Port Halcyon)
- **POV / Cast:** **Yuura**, **Yuume**, **Yuuri**; supporting: Sgt. Halstead, **Task Group Sable** (`MSgt. Claire Haddad`, `Sgt. Marco Bellini`), Cpl. Kors, Spc. Patel, **Capt. Sofia Ekman** (medevac pilot).
- **Purpose:** Joint recon/recovery mission combining high stakes, SOF realism (non-superhuman!), civilian entanglement, and costly extraction.
- **Ease In:** Objective: link Yuura's recon element and Task Group Sable to pull **corroborating physical customs manifests + seized comm drive** from an abandoned rail office (confirmed by **Malen's** courier chatter) — **Yuume's** squad provides outer cordon, **Yuuri** holds casualty collection point near an apartment block housing trapped families.
- **Develop:**
  - Sable executes clean silent entry, secures partial hard-copy manifests & encrypted server rack — **zero superhero ease**: a tripped alarm and civilian watchman stumble expose the north courtyard.
  - **Yuura** breaks lateral discipline slightly to pull a frightened elderly caretaker away from a shattering stairwell window — takes **ricochet/shrapnel wound to left shoulder & ribs**, dropping her radio pack.
  - Heavy VSD hardliner counter-push seals the east alley; **MSgt. Haddad** calls abort. **Sgt. Marco Bellini** (Sable breacher) is **KIA** covering the stairwell turn so **Cpl. Kors** can drag the drive case out — **Kors** takes serious leg wound.
  - Fog closes low: **Capt. Lind** warns she has *one* five-minute landing gap at the soccer pitch 400 m west; **Yuume** must choose between abandoning a civilian cellar group or risking her pinned squad covering the dash. She splits fire discipline sharply, **Yuuri** keeps Kors and Yuura alive with direct pressure and combat gauze under mortar thump until extract helo flares out into low overcast.
- **Consequence:** **KIA:** Sgt. Marco Bellini (Sable). **WIA / Medevac:** **Yuura** (shoulder/ribs, **out of frontline recon** for remaining campaign), **Cpl. Dana Kors** (leg fracture/shrapnel, out of combat). **Partial Gain:** Physical manifests & drive secured — *proving CMG/Malen transactions beyond analytical doubt*.
- **Ease Out:** At `08:15 AST`, bruised squad stares at bloody stretchers on Dalen apron; brigade HQ realizes the war has crossed from containment into reckoning.
- **Pacing / Length Guidance:** Extended, unforgettable high-stakes extraction centerpiece.

### Chapter 13 — The Price of Logistics
- **Date / Window / TZ:** Mon `2029-11-19` `03:30 AST` to Wed `2029-11-21` `22:00 AST` (Days 43–45)
- **Location(s):** Redbank Depot, Dalen Airfield, Damaged Bridge Crossing K-7
- **POV / Cast:** **Yuusei**, **Yuuna**; supporting: Cpl. Kowal, WO2 Reid (MP convoy escort), Role 2 Hospital rep (`Dr. Farah` call-in), weary truck drivers.
- **Purpose:** Put logistics center stage — exhausted human beings keeping fuel, steel, blood, and ammunition moving under weather, sabotage, and impossible demand.
- **Ease In:** `03:30 AST`: **Yuusei** asleep upright for 20 minutes over three fuel-allocation printouts before waking instantly on a phone buzz; rain lashes Dalen's mud aprons, **C-130 lift slots delayed by freezing fog**.
- **Develop:**
  - Bridge Crossing K-7 suffers structural hairline cracking after heavy crossings + suspected sapper tampering; **Yuuna's** engineers work 18 hours straight rigging heavy steel decking and rerouting bypass traffic.
  - Brutal human trade-off lands on **Yuusei's** desk: **only one heavy flatbed corridor fits tonight**. Option A: rush forward **reserve armor ammo + fuel bladders** needed to retake Sallow Pass. Option B: rush **diesel generator fuel + blood plasma** to Role 2 Field Hospital & Halley Camp water pumps (where Yuunagi warns children are running dry).
  - **Yuuna** screams at Yuusei over missing winch bearings and tired mechanics; Yuusei snaps back in a flat exhausted tremor that breaks Yuuna's anger cold — first quiet moment of real mutual respect between them.
  - **Choice & Strategic Consequence:** Yuusei splits capacity by stripping *coalition officer support trailers & spare non-essential vehicles* off the lift queue and taking personal command liability — delivering **minimal plasma/pump fuel + 65% of offensive armor fuel**, meaning the final Sallow/Maren offensive must execute inside a **razor-thin 36-hour fuel window** with zero margin for prolonged siege!
- **Ease Out:** Wed `2029-11-21` `21:45 AST`: First fuel convoy rolls over patched K-7 steel plates in sleet — headlights dimmed, everyone running on fumes.
- **Pacing / Length Guidance:** Gritty, deeply human industrial-warfare centerpiece.

### Chapter 14 — The Broken Alliance
- **Date / Window / TZ:** Sat `2029-11-24` `10:00 NST` to Mon `2029-11-26` `23:00 NST/AST` (Days 48–50)
- **Location(s):** Aldermark Coalition Council Room & Dalen Forward HQ
- **POV / Cast:** **Yuuka**, **Yuurei**, **Yuumi**; supporting: Min. Bergstrom, Brig. Gen. Okafor, Maj. Gen. Halvorsen, President Tomasz Koral (encrypted video), Elena Kostova (breaking story tick).
- **Purpose:** Political crisis hits climax before final military battle; coalition nearly fractures right as the decisive window opens.
- **Ease In:** Ch 12's recovered physical manifests sit sealed in **Yuumi's** briefcase; **Elena Kostova** publishes a preliminary shipping exposé connecting Pier 4 shell insurers to Corvalis — panic surges through Aldermark and Caelum City.
- **Develop:**
  - **Estara** threatens immediate withdrawal unless CMG-linked corridor exemptions are revoked and strict civilian-protection oversight is restored.
  - **Min. Bergstrom** tries to classify the Ch 12 manifest file under "active operational security" to prevent parliamentary blowback before May 2030 elections — **Yuurei** calmly reads out three verbatim dates from her ledger exposing Bergstrom's prior briefings, quietly shattering his deniability in front of Okafor and Halvorsen.
  - **Yuumi** delivers the legal hammer: CMISF **must** suspend any operation aiding private asset protection; **all** offensive targets must focus strictly on restoring public civilian grid & neutralizing armed threat at **Maren Dam** (where Brzek is threatening to cut Port Halcyon power and open spillway gates to flood low crossings!).
  - **Yuuka** handles the unbearable practical shock: coalition **does** hold together for **one final 72-hour authorized window** — after which Estara freezes offensive mandates permanently.
- **Ease Out:** Mon `2029-11-26` `22:45 AST`: Halvorsen and Okafor sign joint operational order **Clear Water** — synchronized multi-front push starting Fri night `2029-11-30`.
- **Pacing / Length Guidance:** Tight, razor-edged diplomatic/command climax.

### Chapter 15 — The Longest Night
- **Date / Window / TZ:** Fri `2029-11-30` `20:00 AST` to Sat `2029-12-01` `06:45 AST` (Days 54–55)
- **Location(s):** Distributed multi-front theater (**Marlow Point EW**, **NCIC**, **Redbank/K-7**, **Kestler outskirts**, **Sallow approach**, **JOC-N**)
- **POV / Cast:** Multi-perspective weaving (tight scene headers, **zero** magical teleportation!): **Yuuka**, **Langley**, **Yuuki**, **Yuusei**, **Yuunagi**, **Yuume**, **Yuusha**, **Yuuna**; supporting: **Task Group Sable** (`Richter`/`Haddad`), *NVS Bergen* (`Solberg`).
- **Purpose:** Full combined-arms complexity in motion — ground, armor, engineers, EW, maritime, logistics, SOF, CIMIC, and command operating *simultaneously across real distances*. **Some objectives succeed; others fail.**
- **Develop (Intercut Time-Stamped Beats):**
  - `20:30 AST` (Marlow / *NVS Bergen*): **Langley** + **Yuuki** + **Solberg** pinpoint and isolate CMG's offshore tug relay jamming corridor (*SUCCESS*: coalition VHF clears north of Port Halcyon; *COST*: EW van hit by near-miss drone debris, **Langley** lightly lacerated & forced onto backup power).
  - `22:15 AST` (Redbank / K-7): **Yuusei** manages rolling fuel shuttles while an improvised sabotage fire hits a spare parts bay (*PARTIAL*: offensive armor keeps fuel, **but** bridging backup spares lost).
  - `23:50 AST` (Tamarind / Halley detour): **Yuunagi** negotiates emergency passage around an unlit roadblock to pull 140 displaced residents out of a flood-risk valley sector below Maren Dam (*SUCCESS* with nail-biting tense quiet confrontation).
  - `01:40 AST` (Kestler North / Secondary Tie): **Yuume** executes diversionary pressure pin on Brzek's reserve trucks — **succeeds**, *but* loses one IFV to roadside charge (crew bruised, safe).
  - `03:15 AST` (Maren approach — Task Group Sable): **Lt. Col. Richter's** team inserts to disable remote spillway detonators — **partial failure**: captures western relay box, *fails* to reach eastern control room before Brzek detects breach and barricades inside turbine hall.
  - `05:00 AST` (JOC-N): **Yuuka** processes overlapping wins/failures and holds nerve against ordering premature air strike on dam superstructure (**Yuumi** backs her firmly on proportionality).
- **Ease Out:** Cold gray dawn `2029-12-01` `06:45 AST`: **Brzek** sits cornered above the Maren spillway; **Col. Kovac's** loyalist battalion holds the southern valley road *unengaged*, deciding whose side of Ardessa still exists.
- **Pacing / Length Guidance:** Extended signature campaign montage chapter (crisp `### HH:MM TZ — Location` headers).

### Chapter 16 — The Last Offensive
- **Date / Window / TZ:** Wed `2029-12-05` `05:30 AST` to Thu `2029-12-06` `14:00 AST` (Days 59–60)
- **Location(s):** Sallow Pass -> R-19 Mountain Road -> **Maren Dam & 400 kV Grid Intertie**
- **POV / Cast:** **Yuume**, **Yuusha**, **Yuuna**, **Yuuri** (plus brief **Yuura** listening/radio-desk assist from Role 2 recovery? *Option noted: keeps her active despite injury without violating realism!*, and brief **Col. Kovac** opposing-side POV/encounter).
- **Purpose:** Grounded conventional decisive confrontation — muddy mountain roads, scarce fuel, fierce resistance, earned human turning point (*zero* one-sided Hollywood blowout).
- **Ease In:** Freezing pre-dawn snow-sleet over Sallow Pass; fuel gauges hovering near **Yuusei's** calculated margin; **Yuume** checks Patel's new fire team; **Yuusha** briefs replacement driver (calm, sober, serious); **Yuuna** hauls bridge sections behind lead armor.
- **Develop:**
  - Coalition forces push through Sallow Pass and up narrow R-19 approach against entrenched Brzek hardliners (no easy flank in mountain walls).
  - Blown hairpin culvert blocks lead *Anvil-2*; **Yuuna's** engineers take mortar fire while dropping a short tactical steel span — Kowal injured lightly, Yuuna finishes pinning the latch with bleeding knuckles.
  - Switchyard firefight erupts outside the 400 kV grid hall: **Yuume's** squad flanks through turbine-yard drainage concrete, **Yuuri** establishes rapid shelter behind a transformer wall treating Ardessan AND Estaran wounded alike without hesitation.
  - **Turning Point (Earned from Ch 07, 11, 14):** **Col. Marek Kovac** receives authenticated transmission (routed via **Yuurei/Dvorak** + Ch 12 manifests) proving Brzek & Malen took **CMG money** that killed dockworkers in Port Halcyon. Refusing to blow a dam over his own country's civilians, **Kovac's** Sovereigntist battalion **opens the eastern valley road and intercepts Brzek's fleeing mortar column**, forcing Brzek's surrender inside the turbine control room before demolition charges trigger!
  - Hard, messy aftermath: substation transformers heavily scarred (power restoration takes weeks), multiple wounded coalition & Ardessan troops.
- **Ease Out:** Thu `2029-12-06` `13:30 AST`: Rain washes soot off the concrete crest of Maren Dam; Brzek sits flex-cuffed beside a stone rail; the gunfire finally stops — replaced by generators, ambulance sirens, and the exhausting question of *what peace actually looks like*.
- **Pacing / Length Guidance:** Extended climax centerpiece; high spatial clarity throughout.

### Chapter 17 — After the Fire
- **Date / Window / TZ:** Sun `2029-12-09` to Sat `2029-12-15` (Days 63–69)
- **Location(s):** Port Halcyon, Halley Camp, Dalen Role 2 Hospital, Fort Aldermark
- **POV / Cast:** Selective reunion/aftermath weave — **Yuuri**, **Yuunagi**, **Yuume**, **Yuura** (recovering), **Yuusei**, **Yuuna**, **Yuusha**, **Yuumi**, **Yuuka**, **Langley**, **Yuuki**, **Yuuko**, **Yuurei**.
- **Purpose:** Refuse instant curtain drop after climax; honor grief, physical recovery, institutional accountability, damaged cities, and displaced people.
- **Develop:**
  - **Port Halcyon / Halley Camp:** **Yuunagi** helps Tarek & Mira Dema pack toward repaired district housing — not jubilant celebration, just quiet weary rebuilding beside blackened Pier 3 pilings and halted Pier 4 cranes under multinational court freeze.
  - **Dalen Role 2 Hospital:** **Yuuri** visits **Cpl. Kors** (facing long rehab) and **Yuura** (arm in sling, humbled, quietly apologizing to **Yuume** for chasing too far in Ch 12; Yuume cuts her off softly — brings her ration crackers instead of a lecture).
  - **Empty Seat / Memorial:** Brief subdued unit roll-call honoring **Pfc. Tomas Novak** and **Sgt. Marco Bellini** (no bloated eulogy speech; simple boots, quiet names, genuine silence).
  - **Aldermark Inquiry Floor:** **Yuumi**, **Yuurei**, **Yuuko**, **Yuuki**, and **Langley** submit full verified attribution packets to the joint parliamentary-tribunal commission — acknowledging *honest* mistakes too (including early red-herring overconfidence and the political cover-up attempts).
  - **Yuusha & Yuuna:** Quiet moment beside scorched engineering truck — Yuusha jokes once without really laughing; Yuuna hands her a fresh grease rag and says nothing sentimental, just stays.
  - **Yuuka & Yuusei:** Running withdrawal load-out sheets together at 01:00 — exhausted, finally drinking *decaf* by accident and laughing weakly for the first time in two months.
- **Ease Out:** Sat `2029-12-15`: First container ship eases cautiously through the cleared Halcyon Narrows under Ardessan harbor tugs — **not** returning to normal, simply proving the sea stayed open.
- **Pacing / Length Guidance:** Spacious, reflective emotional aftermath chapter.

### Chapter 18 — One Warfare
- **Date / Window / TZ:** Thu `2030-01-24` to Sat `2030-01-26` (Post-Conflict +40 days)
- **Location(s):** Caelum City (Tribunal Hall), Aldermark, Verena, Port Halcyon
- **POV / Cast:** Rotating concise vignettes closing every major protagonist & faction thread.
- **Purpose:** Deliver complete political, institutional, and emotional closure; earn the title's thematic meaning (*one shared war fought across desks, wires, mud, clinics, courts, and kitchens — no single front, no pure hands*). **Zero forced sequel cliffhanger.**
- **Key Resolutions:**
  - **Political / Legal:** Ardessa's coalition government survives under a ratified **Transparency & Port Oversight Compact** — **CMG's Pier 4 concession is frozen pending multinational arbitration** (`Evelyn Thorne` temporarily insulated behind Corvalis corporate counsel — realistic, sober imperfection — while **Julian Mercer** and **Radek Malen** face active international warrants/extradition filings). **Gen. Brzek** awaits domestic treason/war-crimes trial. **Col. Kovac** accepts guilty plea on mutiny charges in exchange for testifying on corporate funding channels. Norvale Defense Min. **Bergstrom** resigns quietly ahead of the May 2030 election.
  - **Protagonist Futures (Grounded, Earned, Varied):**
    - **Yuume** accepts promotion delay/honest reflection; stays with Bravo Company, training a new rifleman properly.
    - **Yuuri** returns to Estaran reserve medical service / hospital trauma rotation, quiet hands forever changed, keeping a letter from Mira Dema.
    - **Yuura** finishes shoulder rehab, transitions temporarily to recon instruction — curious still, now measuring exits before stepping in.
    - **Yuusha** returns to 3rd Armored training cadre, stays grounded & sober, picks up an old practice bass in barracks quiet.
    - **Yuuna** accepts lead instructor billet in Norvale Combat Engineering recovery — complains loudly, fixes a busted generator anyway.
    - **Yuusei** finally takes **ten consecutive days of forced leave** ordered by Yuuka (falls asleep on a coastal ferry).
    - **Yuuka** remains at JOC-N, older in the eyes, refusing to sign vague assumptions anymore.
    - **Yuumi** joins the joint coalition LOAC lessons-learned panel updating emergency-concession legal protocols.
    - **Yuuko** publishes a stark internal post-mortem titled on analytical humility; shares coffee peacefully with **Yuuki** and **Langley**.
    - **Yuuki** keeps her quiet SIGINT desk, sleeps 7 full hours for the first time in months.
    - **Langley** accepts permanent senior EW advisory seat — still sarcastic, finally leaves her door unlocked when teammates knock.
    - **Yuurei** closes her 2029 leather notebook, stores it in the archive box, leaves one blank page forward without dread.
    - **Yuunagi** stands in Port Halcyon's restored community courtyard planting fresh saplings beside Mayor Solis and returning families — quiet, steady, unbroken.
- **Final Image (Ease Out):** A late-winter cargo ferry moves steadily past Pier 3's scarred concrete wall out into clear gray water of the Halcyon Narrows, tying together *soldiers, lawyers, analysts, medics, engineers, truck drivers, and civilians* under one horizon. **Complete closure. No sequel tease.**
- **Pacing / Length Guidance:** Measured, resonant closing chapter.

---

## 10. Chapter-Specific Production & Immersive Component Notes

### 10.1 Scene-Flow Rhythm & Directive Strategy (`IMMERSIVE_COMPONENTS.md`)

- Use `fablefold-scene` sparingly to shift atmosphere smoothly (rain, fog, dusk, interior command bunker, night, tension, overcast aftermath) — **never** spam effects every paragraph.
- Use `fablefold-document` strictly for high-value in-world artifacts (warning orders, sanitized intel summaries, redacted legal annexes, newspaper excerpt, cargo manifest table snippets — **never** raw HTML or em dashes!).
- Use `fablefold-diagram` selectively where spatial geometry genuinely aids the Shared Readability Rule:
  - Ch 02: *Pier 3 vs. Pier 4 Harbor Layout* (`kind: "tactical"`)
  - Ch 05 / Ch 09: *Barrow Crossroads & Sallow Pass Switchback* (`kind: "tactical"`)
  - Ch 08: *Kestler Rail Line 3 & Sheet-Metal Depot* (`kind: "tactical"`)
  - Ch 11: *Attribution Relay Path (Non-Technical Conceptual Flow)* (`kind: "flow"`)
  - Ch 15: *Multi-Front Synchronization Timeline (`20:00–06:45 AST`)* (`kind: "timeline"`)
  - Ch 16: *Maren Dam & 400 kV Switchyard Approach* (`kind: "tactical"`)

### 10.2 `COMPANION_DATA.json` Chapter-Gating Plan (ZERO LEAKS)

- **`map.mode`:** `"world"` (schematic stylized coastlines of Norvale, Halcyon Narrows, Ardessa, Estara).
- **`guideConfig.tabs`:** `map: "Theater Map"`, `characters: "Personnel"`, `codex: "Briefing & Intel"`, `timeline: "Campaign Log"`.
- **`guideConfig.codexCategories`:** `faction` (Actors & Units), `equipment` (Vehicles & Systems), `location` (Key Sites), `term` (Terms & Law), `record` (Public Records).
- **Strict Gating Rules:**
  - Locations unlock **only** in the chapter where readers first encounter them (`loc-maren-dam` stays locked until Ch 10 mention / Ch 15–16 action; `loc-corvalis` unlocks Ch 11).
  - **Crown Meridian Group's covert role** must **NOT** appear in its `codex` entry before Ch 11 (Chapters 1–10 describe CMG strictly as a neutral port/infrastructure operator as the reader sees it!).
  - **VSD internal faction split** updates progressively (Ch 02–06: "armed faction"; Ch 07: "uneven checkpoint discipline"; Ch 10/16: Kovac vs. Brzek split revealed).
  - **Zero** fields copied from private `CLUE_LEDGER.md` (`Actual Significance`, `Red Herring`, `Status Type`, or `Expansion Seeds`).
  - Pass 2 mandatory test: Vitest suite calling `filterCompanionForChapter(companionData, ch)` for `ch = 1..18` asserting zero future names/secrets leak!

---

## 11. Private Clue, Intelligence & Knowledge-Asymmetry Ledger (Seed Schema)

*Strictly production-only. Full expanded tracking lives in `CLUE_LEDGER.md` during Pass 2.*

| ID | Detail / Intel Item | First Seen | Reader Knows (Intro) | Character Asymmetry (Intro) | Actual Hidden Truth (SPOILER) | Type | Payoff Ch. |
|---|---|---|---|---|---|---|---|
| `CLU-001` | Pier 4 automated cranes spared beside burning Pier 3 | Ch 02 | Odd contrast amid smoke | Yuume dismisses as luck | CMG-linked saboteurs protected their own 40%-leased LNG/container asset | `genuine` | Ch 10, 11, 14 |
| `CLU-002` | White commercial tarps + freshly primed VSD door stencils + `-CV` plates | Ch 03 | Irregular convoy gear | Yuura guesses non-army supply | Dual-use telecom/EW crates shipped via Corvalis freight shells to Malen | `genuine` | Ch 11, 12 |
| `CLU-003` | Precision loitering optics + 90s GNSS drift before Barrow strike | Ch 05 | Surprisingly capable militia | Yuusha/command suspect foreign army | Commercially sourced kits + directed EW spoofing leased through MMRS | `genuine` | Ch 06, 11 |
| `CLU-004` | Encrypted Ku-band burst cadence over Marlow Point | Ch 01 / 06 | Minor telemetry blip | Yuuki logs; Langley flags phase drift | *MeridianLink* commercial satellite relay routing VSD/MMRS coordination | `genuine` | Ch 11, 15 |
| `CLU-005` | Suspicious foreign vessel AIS track near Kestrel-2 shelf | Ch 06 | Looks like foreign state ship | **Yuuko** & Bergstrom push state-actor theory | **Deliberate spoofed AIS broadcast** generated from fixed relay to deflect blame & trigger hawk escalation | `misleading` (red herring) | Ch 06 -> debunked Ch 11 |
| `CLU-006` | Annex C private-concession exemption wording in draft MOU | Ch 01 / 04 | Dry legal phrasing | **Yuumi** objects; Minister Osto insists | Legal groundwork to fast-track CMG 30-year exclusive corridor lease under "emergency" rules | `genuine` | Ch 10, 14, 18 |
| `CLU-007` | Rumors of dissolved 2027 Veyran garrison & unpaid wages | Ch 01 | Background unrest | Command views as uniform mutiny | Explains genuine domestic anger empowering **Kovac** (making VSD split credible!) | `genuine` | Ch 07, 16 |
| `CLU-008` | Kovac-loyalist checkpoint passes insulin truck while seizing sub-contractor radios | Ch 07 | Confusing restraint | **Yuunagi** notices sharp divide | Proves **Kovac's** faction refuses civilian harm & distrusts corporate contractors | `genuine` | Ch 16 |
| `CLU-009` | Clean commercial UPS-powered relay box in Kestler warehouse | Ch 08 | Suspiciously neat gear | Yuume flags to HQ | Physical hardware link matching Corvalis export batch numbers | `genuine` | Ch 11, 12 |
| `CLU-010` | Physical customs manifests & encrypted drive seized at North Yards | Ch 12 | Confirmed covert payment trail | Only Sable/Yuume/Yuumi/Yuurei see raw copy | Irrefutable proof linking Malen/Brzek to MMRS/CMG invoicing (flips Kovac & forces coalition reset) | `genuine` | Ch 14, 16, 18 |

---

## 12. Casualty, Equipment-Loss & Consequence Tracking (Planned Ledger)

*No injury silently disappears; no death reverses. Full chapter-by-chapter ledger maintained in `CASUALTY_AND_CONSEQUENCE_LEDGER.md` during Pass 2.*

| Event Ch. | Name / Asset | Category | Status / Outcome | Carry-Forward Constraint |
|---|---|---|---|---|
| **Ch 02** | Port Halcyon Pier 3 & civilians | Infrastructure / Civilian | 14+ civilian/police casualties; Pier 3 fuel berth & harbor radar destroyed | Maritime traffic choked; city power unstable through Ch 17 |
| **Ch 05** | Coalition wheeled APC (Barrow approach) | Equipment / Crew | Disabled; 3 soldiers wounded | Reinforces vulnerability of unarmored columns; ARV wear begins |
| **Ch 07** | Halley Camp perimeter bystanders | Civilian | 2 injured by stray mortar splinters | Strains RCI neutrality; fuels Benali's Ch 13/17 demands |
| **Ch 08** | **Pfc. Tomas Novak** (Yuume's squad) | Military KIA | **Killed in action** (Kestler depot gap) | Permanent loss; Yuume's grief & leadership shift across Ch 09–18 |
| **Ch 09** | **Cpl. Henrik Mikkels** (*Anvil-2* driver) | Military WIA | Severely wounded (spall); medevac'd out of theater | Replacement driver in Ch 16; Yuusha carries guilt |
| **Ch 09** | **MBT *Anvil-2*** | Equipment | Mobility-killed & thermite-stripped on Barrow Ridge | Armored regiment down one vehicle; tactical setback costs 72 hrs |
| **Ch 12** | **Sgt. Marco Bellini** (Task Group Sable) | SOF KIA | **Killed in action** (North Yards stairwell) | Proves SOF mortality; shapes Sable's guarded demeanor Ch 15 |
| **Ch 12** | **Cpl. Dana Kors** (Yuume's squad) | Military WIA | Severe leg fracture/shrapnel; invalided | Patel steps up in Ch 16; Kors in rehab Ch 17 |
| **Ch 12** | **Yuura Bennett** (Protagonist) | Protagonist WIA | Left shoulder & rib shrapnel; **out of frontline recon** | **Must NOT return to field patrol in Ch 15–16!** (Advisory/desk radio only in Ch 16, arm sling Ch 17) |
| **Ch 15** | Marlow EW van & *Bravo* IFV | Equipment / Light WIA | **Langley** light laceration; 1 IFV mobility-damaged | Operational friction during night peak |
| **Ch 16** | **Cpl. Piotr Kowal** (Yuuna's sec.) | Military WIA | Light shrapnel injury (Maren road culvert) | Bandaged in Ch 17 |
| **Ch 16** | Maren Dam 400 kV Switchyard | Infrastructure | Partially scarred (transformers offline) | Multi-week blackout recovery; prevents fairy-tale instant restoration |

> **Editorial Decision Requested on Protagonist Mortality:** Prompt §6 notes *"Characters may die. Survival is not guaranteed by protagonist status."* Current baseline keeps all 13 protagonists alive (with **Yuura** seriously wounded & removed from combat, plus named supporting KIAs **Novak** & **Bellini**). If the Creative Director wishes to authorize **one protagonist KIA** (most narratively organic options: **Yuura** in Ch 12 or **Yuume/Yuuna** in Ch 16), confirm explicitly during Pass 2 authorization. Greg will **not** kill a protagonist unilaterally.

---

## 13. Narrative, Technical & Continuity Risks

| Risk ID | Risk Description | Severity | Mitigation |
|---|---|---|---|
| **R-01** | **Jargon overload in military chapters** (ranks, calibers, vehicle names, EW terms) | High | Strict Shared Readability Rule; cap new technical terms per scene; pair key layouts with `fablefold-diagram`. |
| **R-02** | **13-protagonist dilution / imbalance** (**Yuusei** appears mainly Ch 01, 13; **Yuunagi** mainly Ch 07, 17) | Medium | Added brief early weaves: **Yuusei** manifest call in Ch 05 & fuel diversion call in Ch 09; **Yuunagi** Ch 15 dam-valley evacuation beat & Ch 17 rebuilding close. |
| **R-03** | **Time-zone slip (`NST` vs `AST`, 1-hour delta)** causing impossible event order | High | Every `TIMELINE.md` row & chapter header explicitly labels `AST` or `NST`. |
| **R-04** | **Speaker-label parser breakage (`L.A.N.G.L.E.Y.`, ranks with periods)** | High | Mandatory Vitest unit test passing every drafted chapter through `parseChapterMarkdown()` (`src/lib/reader/blocks.ts`), forbidding `.` inside `speaker`. |
| **R-05** | **Companion spoiler leak (`CMG`, `Kovac/Brzek split`, `AIS spoof`)** | High | Mandatory Vitest leak test calling `filterCompanionForChapter()` for Ch 1..18. Zero `CLUE_LEDGER.md` data copied. |
| **R-06** | **Hollywood hacking / magical EW tropes** breaking grounded tone | Medium | Limit **Langley** strictly to RF phase analysis, DF triangulation, packet/AIS header forensics, and link integrity checks. |
| **R-07** | **Cartoonish PMC villainy (Crown Meridian Group)** | Medium | Keep CMG's motives strictly legalistic/commercial (concession leverage, risk hedging, shareholder insulation) — **no** uniformed corporate stormtroopers. |
| **R-08** | **Action-soup flattening in Ch 08, 12, 16** | Medium | Anchor every beat to compass directions, cover, ammo/fuel counts, and clear micro-objectives before firing starts. |
| **R-09** | **Name collision (`Kestrel` used twice earlier in brainstorming)** | Low (Resolved) | Renamed IFV class to **`Badger-8`**; reserved **`Kestrel-2`** exclusively for offshore gas platform; removed "Kestrel" from President Varga's name. |
| **R-10** | **Actionable real-world combat/sabotage instructions** | High | Prompt §6 strictly forbids operationally replicable procedures. Depict command choices, human stress, and conceptual effects only — **never** bomb/wire/jamming schematics or tactical blueprints. |
| **R-11** | **Duplicate surname confusion in an unrelated AU cast** | Resolved (Pass 2) | All 13 protagonists assigned unique AU surnames; supporting collisions resolved (`Kostova`, `Koral`, `Duarte`, `Ekman`). |
| **R-12** | **Ch 15 multi-POV fragmentation** (8 characters across 6 locations in 10.75 hrs) | Medium | Keep 6 tight, clock-stamped vignettes (`### HH:MM AST — Location`) with 1 clear objective each; resist dropping every protagonist into a single hallway. |

---

## 14. Suggested Improvements (Non-Destructive, Optional for Pass 2)

*All suggestions preserve the Creative Director's exact premise, actors, 18-chapter blueprint, arcs, and ending:*

1. **Confirm `Yuusei` & `Yuunagi` cross-chapter threads** (already flagged lightly into Ch 05, 09, 15, 17 above) so Ch 07 and Ch 13 feel earned rather than isolated spotlights.
2. **Add brief opposing-side POV window (`Col. Marek Kovac`)** in Ch 07 (radio/checkpoint backdrop) and Ch 16 (decision moment at Maren Dam), giving VSD genuine tragic weight instead of off-screen surrender.
3. **Clarify `Veyran Province` on the theater map** so readers understand instantly why the domestic faction inside Ardessa is named the Veyran Security Directorate.
4. **Add one quiet early foreshadow beat for `Yuura`'s curiosity flaw** in Ch 03 (already integrated: dropping 200 m lower to read a stencil) so her Ch 12 injury lands as tragic consequence of an established trait, not random bad luck.
5. **Confirm whether `Langley` uses zero robotic backronym** (recommended: legal name **Langley Verica** only) and whether **canonical surnames** stay or get varied for multinational realism.
6. **Note on `Badger-8` / fictional hardware naming:** Keep equipment names simple and distinct (or use plain descriptive classes like *"tracked fighting vehicle"*, *"main battle tank"*, *"armored recovery rig"*) to minimize reader glossary fatigue.

---

## 15. Research References & Unresolved Factual Questions

### 15.1 Recommended Authoritative Public Reference Areas (Conceptual Grounding Only)
*(Pass 2 research strictly uses reputable public/academic/official doctrine sources; zero classified material, zero actionable tactics.)*
1. **Multinational Combined-Arms & Brigade Structures:** NATO *Allied Joint Doctrine (AJP-01 / AJP-3)* conceptual overview of J2/J3/J4/CIMIC/LEGAD staff functions.
2. **International Law of Armed Conflict (LOAC):** ICRC *Customary IHL Database* (principles of distinction, proportionality, precautions in attack, status of dual-use infrastructure, civilian protection, detainee safeguards).
3. **Military Medical Evacuation Chains:** Standard NATO Role 1 -> Role 2 -> Role 3 echelon concepts (tourniquets, golden-hour stabilization, blood supply cold-chain logistics — narrative overview only).
4. **Electronic Warfare & Maritime AIS Spoofing:** Public academic/maritime security papers on commercial GNSS interference and AIS transponder spoofing in congested straits.
5. **Private Maritime Security & Port Concessions:** Public UNCTAD/IMO frameworks on port leases, neutral-flag registries, and legal liability limits of private contractors.
6. **Civil-Military Cooperation (CIMIC):** UN OCHA *Oslo Guidelines* on humanitarian neutrality and separating armed staging areas from displaced-person camps.

### 15.2 Unresolved Factual / Worldbuilding Questions for Editorial Sign-Off
1. **Exact currency & GDP backdrop** for Ardessa/Norvale/Estara (recommended: refer plainly to *"sovereign debt," "port tariffs,"* and *"national treasury"* without inventing exchange rates).
2. **Specific legal mechanism** enabling CMG's Corvalis corporate shield vs. international warrants (recommended: keep legal procedure grounded conceptually in mutual legal assistance treaties & port-state asset freezes, avoiding overly baroque legalese).
3. **Naval engagement scope:** Keep *NVS Bergen*'s action strictly maritime patrol/interdiction/AIS-tracking (Ch 06, 11, 15) — confirm no full fleet battle is requested.
4. **Protagonist casualty policy:** Confirm whether **all 13 survive** (with Yuura permanently sidelined from frontline Ch 12–18 + Novak/Bellini KIA) OR whether one protagonist KIA is desired.
5. **Exact slug confirmation:** Confirm **`one-warfare`** vs. `one-warfare-modern-military-operations`.

---

## 16. Estimated Manuscript Scope (Planning Guidance Only — No Hard Caps)

*Per `UNIVERSAL_STORYTELLING_STANDARDS.md` §7, Fablefold enforces **zero universal chapter word-count caps or minimums**. Estimates below represent narrative-space planning guidance only.*

| Act | Chapters | Relative Sizing Notes |
|---|---|---|
| **Act I — The Crisis** | Ch 01–04 (4 ch.) | Balanced worldbuilding & mobilization pacing (`Ch 01, 02` full-length openers; `Ch 03, 04` compact-to-medium) |
| **Act II — The Campaign** | Ch 05–10 (6 ch.) | Varied rhythm alternating heavy field chapters (`Ch 05, 08, 09`) with crisp analytical/human/political anchors (`Ch 06, 07, 10`) |
| **Act III — Escalation** | Ch 11–14 (4 ch.) | High-density turning-point cluster (`Ch 12` extended action extraction; `Ch 11, 13, 14` rich intellectual/logistical/diplomatic pieces) |
| **Act IV — Resolution** | Ch 15–18 (4 ch.) | Expansive multi-front climax (`Ch 15, 16`) + earned breathing room for aftermath & closure (`Ch 17, 18`) |
| **Total Estimate** | **18 chapters** | Approx. novel-length standalone campaign (~55,000–75,000 words total planning range; flexible to grow/breathe naturally per scene need; ~4–6 hrs total reader time at 220 wpm) |

---

## 17. Optional Future Expansion Notes (Strictly Private — Non-Binding)

> **Standalone Closure Confirmation:** `ONE WARFARE` resolves its central military threat, the Maren Dam crisis, the CMG attribution exposure, the VSD fracture, and every protagonist's immediate war arc conclusively inside Chapters 01–18. **Zero cliffhangers.**

*(Recorded strictly for private Creative Director archive; zero obligation to pursue:)*
- **`SEED-001` (`prequel`):** 2027 dissolution of the Veyran Coastal Security Command and the original Port Halcyon Pier 4 debt concession signing.
- **`SEED-002` (`spin-off`):** Naval/maritime-focused campaign following *NVS Bergen* (`Cmdr. Erik Solberg`) across the Outer Marinen Basin.
- **`SEED-003` (`post-conflict political thriller`):** Multinational tribunal and Corvalis banking-arbitration pursuit of **Evelyn Thorne** & **Crown Meridian Group**'s surviving shell directors.
- **`SEED-004` (`secondary-character`):** Independent ground story following **Task Group Sable** (`Lt. Col. Jonas Richter` / `MSgt. Claire Haddad`) in an unrelated border-crisis theater.

---

## 18. Final Production-Readiness Assessment

### 18.1 Quality-Control Audit Summary
- [x] Geopolitical conflict believable, multi-layered, free of pure good-vs-evil caricature.
- [x] Antagonists (VSD internal 3-faction split + CMG commercial opportunism) have distinct, coherent motivations.
- [x] Military organizations have distinct identities, realistic chain of command, and credible ranks (zero protagonist generalissimo inflation).
- [x] Separate SOF organization (`Task Group Sable`) established cleanly outside the 13 protagonists.
- [x] All 13 protagonists hold distinct roles, personalities, blind spots, and arcs — zero `yuu-household` Sacred Timeline leakage, zero Axel self-insert, zero 12/13 plot mechanics.
- [x] Chronology mathematically verified (Oct–Dec 2029 + Jan 2030, exact days of week, explicit `AST`/`NST` delta).
- [x] Geography, distances, weather, daylight, and movement times internally coherent.
- [x] Intelligence clues, red herring, and physical attribution fair-play verified (`CLU-001`–`010`).
- [x] Technical parser safety (`src/lib/reader/blocks.ts`, period-free speaker labels, zero raw HTML, zero em/en dashes) and `COMPANION_DATA.json` spoiler-gating verified against repo code.
- [x] Standalone closure confirmed; zero manuscript prose written.

### 18.2 Readiness Verdict & Decisions Requested Before Pass 2

**Verdict:** **`READY FOR EDITORIAL REVIEW`** *(not yet authorized to draft — awaiting Pass 2 authorization Outcome A / B / C from Creative Director).*

**Open Editorial Confirmation Items (Summary):**
1. **Slug:** Confirm `one-warfare` (recommended) vs. `one-warfare-modern-military-operations`.
2. **Surnames:** Confirm retaining canonical surnames as *unrelated* heritage names vs. assigning fully varied surnames.
3. **AU Ages & `Yuusha` Adaptation:** Confirm aging protagonists to `25–32` (2029) and keeping `Yuusha` strictly sober on duty/in turret.
4. **Langley Naming:** Confirm discarding the robotic `L.A.N.G.L.E.Y.` backronym in prose (legal name `Langley Verica`, speaker label `**Langley:**`).
5. **Protagonist Casualty Policy:** Confirm baseline (all 13 survive; Yuura seriously wounded Ch 12 & sidelined; named supporting KIAs Novak & Bellini) OR authorize a specific protagonist KIA.
6. **Political Drama Layer 2 Gap:** Confirm proceeding with `MILITARY_WAR.md` + `MYSTERY_THRILLER.md` + `ACTION_ADVENTURE.md` + local Layer 3 political-drama rules (no new `POLITICAL_DRAMA.md` file created unasked).
7. **Supabase Publication Scope:** Confirm whether Pass 2 should publish incrementally/fully to Supabase (`vgsrlpbheqhlvblaclmh`) upon QA pass or stay local-only until approved.

---
*End of Pass 1 Production Plan. Execution halted prior to manuscript drafting.*
