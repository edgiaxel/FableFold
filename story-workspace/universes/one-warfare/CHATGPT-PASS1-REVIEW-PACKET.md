# ONE WARFARE: The Quiet Front — Consolidated Pass 1 Review Packet (For ChatGPT Creative Director)

> [!CAUTION]
> **STRICTLY PRIVATE PRODUCTION BUNDLE — NEVER PUBLISH TO SUPABASE OR SHOW TO A SPOILER-BLIND READER.**
> This single Markdown file bundles **all 12 Pass 1 production documents** for **ONE WARFARE** (`one-warfare`) and **Campaign I: *The Quiet Front*** (`one-warfare-the-quiet-front`) verbatim, so the entire Pass 1 package can be handed to ChatGPT in one attachment for Creative Director review and Pass 2 authorization.
>
> **Source-of-truth note:** Individual modular files live under `story-workspace/universes/one-warfare/`. Edit those source files directly during Pass 2 rather than treating this snapshot bundle as a separate canon source.
>
> **Workflow Gate:** **PASS 1 COMPLETE — STOP BEFORE DRAFTING.** Zero manuscript chapters exist inside `chapters/` (only `.gitkeep`).

## Packet Contents (Review Order)

1. [`STORY-PRODUCTION-PLAN.md`](#doc-01) (90,075 bytes)
2. [`STORY_METADATA.md`](#doc-02) (2,872 bytes)
3. [`FRANCHISE_BIBLE.md`](#doc-03) (19,498 bytes)
4. [`FRANCHISE_ROADMAP.md`](#doc-04) (17,364 bytes)
5. [`STORY_BIBLE.md`](#doc-05) (9,957 bytes)
6. [`CHARACTERS.md`](#doc-06) (32,699 bytes)
7. [`WORLDBUILDING.md`](#doc-07) (12,133 bytes)
8. [`GEOGRAPHY_AND_ORGS.md`](#doc-08) (18,436 bytes)
9. [`TIMELINE.md`](#doc-09) (17,134 bytes)
10. [`CONTINUITY.md`](#doc-10) (9,258 bytes)
11. [`CLUE_LEDGER.md`](#doc-11) (13,883 bytes)
12. [`MILITARY_REFERENCE.md`](#doc-12) (8,542 bytes)

---

## Pass 2 Creative Director Review Checklist (Quick Reference)
- Review `STORY-PRODUCTION-PLAN.md` (all 13 required Fablefold sections + complete 25-chapter outline).
- Confirm or adjust **R-01** (recommended Act V rebalance to ~19.5% at ~80,000-word midpoint, within 65,000–85,000 planning reference).
- Confirm **R-02** (directory/slug strategy: shared `one-warfare/` franchise hub vs. Campaign I slug `one-warfare-the-quiet-front`).
- Verify `CHARACTERS.md` (all 13 independent adult human women, `she/her`, Yuusei female, Langley strictly human, zero Sacred Timeline kinship, zero self-insert).
- Verify `FRANCHISE_BIBLE.md` / `FRANCHISE_ROADMAP.md` (Campaigns II & III distinct, prequels/spin-offs optional, confirmed vs. speculative separated).
- Verify `CLUE_LEDGER.md` & `TIMELINE.md` (dates/TZ/travel/casualties/fair-play payoffs).
- Return one spoiler-free Pass 2 authorization outcome (**Approved**, **Approved with Notes**, or **Revision Required**) without exposing plot details to the reader.


---

<a id="doc-01"></a>

## [DOCUMENT 01 / 12] `STORY-PRODUCTION-PLAN.md`

**Source path:** `story-workspace/universes/one-warfare/STORY-PRODUCTION-PLAN.md`

---

# ONE WARFARE: The Quiet Front — Pass 1 Production Plan

> [!CAUTION]
> **STRICTLY PRIVATE PRODUCTION DOCUMENTATION — NEVER PUBLISH.**
> **WORKFLOW GATE: PASS 1 COMPLETE — STOP BEFORE DRAFTING.**
> No manuscript chapters, opening scenes, or Supabase records have been created.

---

## 1. Story Metadata

- **Franchise:** ONE WARFARE — Modern Military Operations (`one-warfare`)
- **Campaign I Title:** *ONE WARFARE: The Quiet Front*
- **Campaign I Slug:** `one-warfare-the-quiet-front`
- **Publication / Completion Status:** `draft` / `ongoing` (Pass 1 planning only)
- **POV & Tense:** Third-person limited, past tense (deliberate rotating perspectives across chapters/scenes)
- **Dialogue Style:** `speaker-labeled` (strictly period-free speaker tags per `src/lib/reader/blocks.ts`, max 5 words / 48 chars, e.g., `**Yuuna:**`, `**Langley:**`, `**Capt Olin:**`, `**Dr Kest:**`)
- **Language:** English
- **Writing Style & Tone:** Accessible Cinematic Novel Style — serious, tense, grounded, mature, politically nuanced, emotionally believable, occasionally wry through character voice; clean punctuation preferring periods, commas, and colons over em/en dashes.
- **Immersive Components Plan:** Enabled in Pass 2 (`fablefold-scene`, `fablefold-document`, `fablefold-diagram`, and strictly chapter-gated `COMPANION_DATA.json` on `map.mode: "world"`).
- **Spoiler-Blind Reader:** **YES** — zero plot, twist, fate, clue, or chapter details exposed in user-facing reports.

---

## 2. Applicable Genre Standards

- **Primary Genre:** **Military / War** -> `story-workspace/production-guidelines/genres/MILITARY_WAR.md`
- **Secondary Genre(s):**
  - **Action / Adventure** -> `story-workspace/production-guidelines/genres/ACTION_ADVENTURE.md` (ground, engineering, rotary extraction, and maritime maneuvers)
  - **Mystery / Detective / Thriller** -> `story-workspace/production-guidelines/genres/MYSTERY_THRILLER.md` (geopolitical/intelligence investigation, `CLUE_LEDGER.md` separation, fair-play metadata/signal payoffs, ICD-203 uncertainty)
  - *Note:* Political Drama is woven as a Layer 3 dramatic pillar (no dedicated Layer 2 module exists yet; flagged in `genres/README.md` §5).
- **Slice of Life Mode:** `n/a` (quiet military/civilian scenes still receive breathing room per Layer 1 standards!)
- **Loaded Layer 1 Standards:** `UNIVERSAL_STORYTELLING_STANDARDS.md`, `WRITING_STANDARDS.md`, `CHARACTER_DESIGN_GUIDELINES.md`, `CONTINUITY_RULES.md`, `CLUE_AND_CONTINUITY_LEDGER_TEMPLATE.md`, `IMMERSIVE_COMPONENTS.md`, `PUBLISHING_GUIDELINES.md`.
- **Shared Readability Rule:** Every combat, air, naval, engineering, and comms scene satisfies all 6 points (where, objective, situation, capabilities/limits, obstacles, consequence) with anti-jargon contextual pacing (max 2 unfamiliar terms introduced per paragraph).

---

## 3. Canon, Continuity & Story Expansion Classification

- **Continuity Category:** `AU` (`standalone-au` / **New Independent Alternate Universe**)
- **Story Expansion Plan:** **Level 6 — `multi-season-campaign`** (Campaign I of three interconnected principal campaigns, supplemented by optional prequels & spin-offs)
- **Series / Shared Universe ID:** `one-warfare`
- **Canon Pack(s):** `["yuu-household"]` (read-only reference for established names, core behavioral baselines, and `she/her` pronouns; **zero** edits made to canon pack)
- **Cast Mode:** `hybrid` (`original_cast: true`: 13 adapted leads + 22 original recurring supporting characters)
- **Fresh-Start Audit:** **PASS** — zero prior `one-warfare` directories or drafts existed or were consulted.
- **Sacred Timeline Isolation:** **PASS** — zero Fukuoka, Mizuno family tree, *Yuu-kai*, Nishi Ward mansion, or `2005–2008` student-age leaks.
- **Self-Insert Exclusion Audit:** **PASS** — Edgi Axel / Axel Zeed permanently excluded.
- **Zero Forced 12/13 Mechanics:** **PASS** — no organizations, treaties, factions, or threats built around 12 or 13.
- **Existing Fablefold Universes Untouched:** **PASS** — zero modifications to unrelated stories, `src/`, or `supabase/`.

---

## 4. Setting & Timeline

- **Setting:** Continent of **Orthell**; primary theatre **Ravelin Basin** (linking **Dalen Industrial Belt** through **Naros Corridor** and **Ravelin River** to **Port Talis** on the **Gulf of Oris**, bordered by **Veycross Borderlands** and flanked by **Kestrel Highlands**). Full `0..100` map coordinates, distances, and jurisdictions in `GEOGRAPHY_AND_ORGS.md`.
- **Nations:** Republic of Selnor, Draeven Union, 6-member **Avenne Security Accord** (Avenne, Orrin, Brey, Calder, Toren, Nerris), neutral **Canton of Meren**.
- **Campaign I Calendar Anchor:** **Monday, `2027-10-04`** through **Sunday, `2027-12-12`** (69 days; Gregorian calendar verified programmatically in Pass 1).
- **Time Zones:** `OST` (UTC+2, Selnor/ASA/Meren baseline), `DST` (UTC+3, Draeven Western Command & Kaldor — **+1 hr ahead**), `NST` (UTC+1, Nerris — **−1 hr behind**).
- **Season & Daylight:** Autumn transitioning to early winter; coastal fronts, low highland cloud ceilings (180–400 m during storms), mud, swells (2–3.5 m); daylight shrinks from `~07:05–17:20 OST` (Oct 4) to `~07:55–16:35 OST` (Dec 12).
- **Master Chronology:** See `TIMELINE.md` for pre-Campaign history (`1992–2026`), every chapter's exact date/day/time/TZ/travel/casualty ledger, and `UNRESOLVED` boundaries for future installments.

---

## 5. Character & Relationship Configuration

### Retained / Modified / Discarded Summary (Full Bios in `CHARACTERS.md`)
- **Retained:** All 13 established names, legal surnames (no kinship implication!), core personality temperaments, speaking styles, strengths/flaws, and **`she/her` pronouns for ALL 13** (explicitly **Yuusei Kurose** = female, **Langley Verica** = female). Day/month birthdays retained for the 12 Yuu names.
- **Modified:** Birth years shifted to **`1988–1999`** (adult career ages **27–38** on `2027-10-04`, including leap-year **Yuume Minase** born `1996-02-29`, age 31; **Yuuka** turns 39 Oct 24; **Yuuki** turns 28 Nov 30); nationalities/professions distributed across Selnor, Draeven, 6 ASA states, and Meren; **`langley_form: "human-au"`** (strictly human telecom-forensics specialist, zero robotic body/sensors/supernatural powers; AU-only DOB `1997-04-14`, age 30).
- **Discarded:** All Sacred Timeline biological sibling/cousin ties, shared childhoods, household membership, Fukuoka residence, pet Yve, forced romance, and mandatory all-13 group scenes.
- **Supporting Cast:** **22 original recurring supporting characters** across government, defense command, infantry/engineers, medical, rotary aviation, logistics, ASA leadership, Draeven Navy/MFA/Security Council, journalism (*Free Corridor Dispatch*), humanitarian NGO (*IBR*), civilians (*Marta Lind*), militant splinter (*Iron Marker*), and PMC (*BRTS*). Full arcs and consequences logged in `CHARACTERS.md` §3.

---

## 6. Worldbuilding Requirements

- **Grounded Political-Economic Architecture:** `2014` Treaty of Bramwell (expires `2029`), `2019` Halveth Protocol (Associated Partner, *not* Article-4!), `1998` Orthell Maritime Charter (12/24/200 nm), `1996/2011` Orthell Humanitarian Conventions (OHC), `2027-11-19` Calder Interim Accord.
- **Three Non-Monolith Blocs:** Selnor parliamentary divide (coalition vs. hawks vs. press), Draeven three-way split (MFA Pragmatists vs. Institutional Western Fleet vs. Security Council Hardliners), and ASA six-member national caveats matrix.
- **Non-State Ecosystem:** Peaceful VAM vs. militant **Iron Marker** splinter; **BRTS** (for-profit contractor cutting corners & double-billing); **ROIC** (risk-averse operator concealing unpatched Node 4 relay); **IBR** (strict neutrality); **Oris Watch Logistics**; **Black Barge Network**; *Free Corridor Dispatch*.
- **Fact-vs-Fiction Separation & `UNRESOLVED` Boundaries:** Explicitly tracked in `MILITARY_REFERENCE.md` §1 and `WORLDBUILDING.md` §7. Pre-1992 continental wars, off-map Orthell states, and post-2027 Campaign II/III specifics remain `UNRESOLVED`.

---

## 7. Complete Campaign I Chapter-by-Chapter Outline (25 Chapters)

*(Authoritative Pass 1 Creative Blueprint — preserves all 25 chapter titles and five-act structure from the Creative Director Brief while supplying full Pass 1 chronological, POV, tactical/operational/strategic, clue, character, and pacing specifications.)*

### ACT I — THE QUIET FRONT (Ch. 01–04 · ~11,500 words · ~14.4%)

#### Chapter 01: A Quiet Border
- **Date / Day / Time / Location(s):** Mon, `2027-10-04`, `07:30–19:30 OST` (`08:30–20:30 DST`). **Redwater Rail Gate**, **Caelen Crossing**, **Camp Orla** edge, **Halveth** brief closing desk.
- **POV & Characters Involved:** Border customs shift (ground opener framing), **Yuuna Kanzaki** (routine bridge/vehicle inspection briefing at Camp Orla), **Yuuka Kanzaki** (late-day Cabinet notice at Halveth); background rail crew & Selnor border guards.
- **Chapter Purpose:** Establish ordinary life in the Ravelin Basin, introduce the strategic Naros Corridor, show Selnor–Draeven daily interdependence, and trigger the opening security incident with conflicting reports.
- **Opening Situation (`Ease In`):** Cold autumn drizzle over Caelen's freight truck queue and morning freight rolling south across Redwater Rail Gate; commuters, farm tractors, and treaty-stamped railcars framing a working border.
- **Important Scenes & Progression (`Develop`):** (1) Routine customs exchange & freight manifest inspection at Redwater. (2) Camp Orla motor pool — **Yuuna** chewing out sloppy load-securing paperwork while showing practical care for her sappers (**Moric**, **Brel**). (3) `14:12 OST`: south-bound turbine/medical freight train hits an abrupt **green-to-red aspect flip two seconds before** gunfire erupts from pine windbreak (`CLU-001`) -> derailment, 2 guards wounded, 1 Draeven freight inspector killed inside cab. (4) Afternoon chaos: competing eyewitness stories reach Halveth & Kaldor cable desks within 3 hours.
- **Key Character Interactions:** Yuuna–Moric (dry mechanic shorthand); Yuuka receiving incomplete flash memo from PM Halden's office.
- **Plot Developments:** Redwater Rail Gate shuts indefinitely; both nations' media blame each other before investigators arrive.
- **Exposition / Worldbuilding:** Naros Corridor cargo value, 2014 Bramwell Treaty joint inspections, autumn climate.
- **Emotional Progression & Reactions:** Ordinary morning monotony -> sudden jarring physical impact -> creeping institutional dread.
- **Clues / Reader Attention Details:** `CLU-001` (2-second signal-to-gunfire log timing; turbine + medical cargo).
- **Character Development:** Establishes Yuuna's blunt competence and Yuuka's disciplined stillness before crisis peaks.
- **Ending & Transition (`Ease Out`):** Halveth declares the incident a national-security matter; **Yuuka** opens an empty incident binder knowing morning briefings will already be polluted by cable rumors.
- **Contribution to Larger Story:** Launches the entire causal chain connecting tactical border confusion to strategic panic.
- **Relative Length / Reading-Time Guidance:** Medium to substantial (~2,900 words · ~12–15 min).

#### Chapter 02: Signals in the Noise
- **Date / Day / Time / Location(s):** Tue, `2027-10-05`, `06:00–22:00 OST`. **Calder Station** (ASA Fusion Center) & **Port Talis Cable Landing Station (CLS)**.
- **POV & Characters Involved:** **Yuuki Fujimoto**, **Yuuko Tachibana**, **Langley Verica** (human telecom auditor, arriving via morning ferry/flight from neutral Meren).
- **Chapter Purpose:** Establish intelligence uncertainty, separate raw facts from competing assumptions, and introduce independent civilian comms-forensics.
- **Opening Situation (`Ease In`):** Pre-dawn chill inside Calder Station's basement fusion bay; **Yuuki** wrapped in a charcoal fleece sipping cold water beside scrolling RF waterfalls while **Yuuko** lines up fresh printed rail charts.
- **Important Scenes & Progression (`Develop`):** (1) Yuuki catches messy encrypted **short-burst UHF traffic** (`CLU-003`) near the border — builds a quick Python parser rather than scrolling hex manually. (2) Yuuko walks through satellite railcar counts, leaning toward a neat Draeven readiness hypothesis (`CLU-010`). (3) Afternoon at **Talis CLS**: **Langley** arrives under signed insurer/transport-ministry audit letter, complaining dryly about damp coastal stairs before discovering a **3.4-second NTP clock skew and unauthorized loopback** inside a *commercial maintenance VLAN* (`CLU-002`). (4) Joint evening call: commanders push for a clean yes/no verdict; Yuuko and Yuuki push back on confidence limits.
- **Key Character Interactions:** Yuuki–Yuuko (sleepy minimalism vs. rapid structured explanation); Langley–ROIC site supervisor (wry skepticism vs. defensive corporate polish).
- **Plot Developments:** Competing agency memos diverge — military briefing favors "state readiness buildup," raw signals & fiber logs look weirdly amateur/commercial.
- **Exposition / Worldbuilding:** Calder Station role, Nerris offshore SIGINT feed, `OST`/`DST` time-zone stamp offset (seeded subtly!), subsea/trunk fiber routing, ICD-203 likelihood vs. confidence distinction.
- **Emotional Progression & Reactions:** Dry analytical curiosity -> mild exasperation at political impatience -> quiet unease over a gap nobody wants to admit.
- **Clues / Reader Attention Details:** `CLU-002` (3.4-s skew), `CLU-003` (burst drift), `CLU-010` (railcar red herring), subtle `OST`/`DST` header contrast.
- **Character Development:** Grounds Yuuki's sharp laziness, Yuuko's rigorous honesty-vs-tidiness flaw, and Langley's fiercely human neutrality.
- **Ending & Transition (`Ease Out`):** A core information gap remains wide open; Halveth's Cabinet convenes tomorrow on partial memos.
- **Contribution to Larger Story:** Plants the three analytical threads that converge in Ch. 20.
- **Relative Length / Reading-Time Guidance:** Medium (~2,500 words · ~10–13 min).

#### Chapter 03: The Cabinet Room
- **Date / Day / Time / Location(s):** Wed, `2027-10-06`, `08:30–23:00 OST`. **Halveth** (Prime Minister's Cabinet Office & encrypted video link).
- **POV & Characters Involved:** **Yuuka Kanzaki**, **PM Martin Halden**, **Minister Victor Sorel**, **Brig. Gen. Henrik Valen** (+ ASA secretariat representative on night video link).
- **Chapter Purpose:** Introduce Selnor's domestic political conflict, coalition fragility, the Avenne Security Accord, and the legal limits of the 2019 Halveth Protocol.
- **Opening Situation (`Ease In`):** Grey river rain against Halveth's tall stone ministry windows; **Yuuka** arranges folder tabs in order before ministers arrive already trading angry morning headlines.
- **Important Scenes & Progression (`Develop`):** (1) Cabinet clash: **Sorel** pushes immediate Stage-3 mobilization & harsh border lockouts; **PM Halden** counts fragile coalition votes; **Gen. Valen** warns bluntly that paper readiness masks maintenance gaps. (2) Domestic press pressure & angry business lobbies worried about Port Talis insurance rates. (3) Evening **Halveth Protocol** consultation call with ASA: **Avenne** & **Toren** politely remind Selnor there is **no** automatic mutual-defense article! (4) Quiet post-meeting corridor exchange: Yuuka notes Sorel quietly routing an administrative waiver folder past her desk — not yet flagged as illicit, just rushed.
- **Key Character Interactions:** Yuuka–Sorel (measured steel vs. urgent ambition); Yuuka–PM Halden (exhausted trust); Yuuka–Valen (shared realism).
- **Plot Developments:** Selnor elevates border readiness to **Stage 2 Alert** and formally requests emergency ASA consultations.
- **Exposition / Worldbuilding:** Parliamentary coalition math, Halveth Protocol limits, 6-member ASA caution vs. Orrin trade stake.
- **Emotional Progression & Reactions:** Poised deliberation -> rising political heat -> lonely weight of steering frightened leaders.
- **Clues / Reader Attention Details:** Brief visual note on Sorel's unsigned-by-Yuuka expedited contractor waiver folder (connects later to `CLU-004`/`CLU-018`).
- **Character Development:** Reveals Yuuka's strength as stabilizer and her subtle flaw of trying to absorb every crisis alone.
- **Ending & Transition (`Ease Out`):** Cabinet authorizes extraordinary preparatory security measures pending ASA response; Yuuka realizes the armed forces are about to be tested for real.
- **Contribution to Larger Story:** Anchors the strategic layer governing every operational ceiling through Ch. 21.
- **Relative Length / Reading-Time Guidance:** Substantial (~3,400 words · ~14–17 min).

#### Chapter 04: The Cost of Readiness
- **Date / Day / Time / Location(s):** Thu–Fri, `2027-10-07` to `2027-10-08`, `05:30–18:00 OST`. **Pellford FLH South** (Orrin) & **Selnor Ridge Radar Site 3**.
- **POV & Characters Involved:** **Yuume Minase**, **Dep. Dir. Goran Savic**, **Yuusei Kurose** (explicitly `she/her`!), warehouse techs & junior radar watchstanders.
- **Chapter Purpose:** Demonstrate that declared readiness is not operational capability; introduce logistics audits, contractor riders, air-defense tempo, and mountain radar blind spots.
- **Opening Situation (`Ease In`):** Cold fluorescent hum inside Pellford's customs rail shed at dawn; **Yuume** stomping across concrete in scuffed tall boots waving a red audit pen at missing pallet seals.
- **Important Scenes & Progression (`Develop`):** (1) **Yuume** discovers diesel inventories across Selnor's northern depots sit at **61% of paper strength** plus opaque **BRTS "stabilization rider"** billing lines (`CLU-004`); **Savic** waves her off politely ("Don't slow readiness over paperwork"). (2) Cut east-north to **Radar Site 3** on Friday morning: **Yuusei** finishing hour 18 of continuous watch on double espresso, diagnosing delayed SAM waveguide spares and tapping the **Sable Gap valley shadow** on the scope (`CLU-007`). (3) Brief unguarded coffee-break dad joke with a rattled junior tech showing Yuusei's human warmth underneath the caffeine blur.
- **Key Character Interactions:** Yuume–Savic (combative integrity vs. bureaucratic comfort); Yuusei–watchstander (frantic pace vs. protective grounding).
- **Plot Developments:** Pellford starts pre-positioning trucks despite missing customs waivers; Sector North flags unverified low-altitude track clutter over highlands.
- **Exposition / Worldbuilding:** Supply classes, cross-border Orrin-Selnor freight, radar terrain masking, national caveat limits on Toren consumables.
- **Emotional Progression & Reactions:** Dry bureaucratic irritation -> nagging dread that paper armies break the moment real trucks roll.
- **Clues / Reader Attention Details:** `CLU-004` (61% fuel + BRTS rider), `CLU-007` (highland blind spot).
- **Character Development:** Establishes Yuume's fiercely caring budget spine and Yuusei's dangerous refusal to hand off her console.
- **Ending & Transition (`Ease Out`):** Both women close the week knowing the system has far less margin than politicians believe — right as ground troops get deployment orders.
- **Contribution to Larger Story:** Seeds the exact logistical and air-defense constraints driving Ch. 10, 11, 18, 19, and 22.
- **Relative Length / Reading-Time Guidance:** Medium (~2,700 words · ~11–14 min).

---

### ACT II — THE FIRST RESPONSE (Ch. 05–09 · ~15,200 words · ~19.0%)

#### Chapter 05: First Response
- **Date / Day / Time / Location(s):** Sat, `2027-10-09`, `06:15–17:45 OST`. **Camp Orla** -> **Alderstone Viaduct** (northern Corridor).
- **POV & Characters Involved:** **Yuuna Kanzaki**, **Sgt. Dana Moric**, **Cpl. Lukas Brel**, **Lt. Owen Darek**, **Maj. Stefan Reik**.
- **Chapter Purpose:** Introduce frontline combat-engineering responsibility, unit camaraderie, civilian-infrastructure friction, and the first tangible sabotage discovery.
- **Opening Situation (`Ease In`):** Diesel fumes and wet gravel as 1st Engineer Company rolls `55 km` north along Highway N-1 past nervous farm trucks queuing out of Veycross.
- **Important Scenes & Progression (`Develop`):** (1) **Yuuna** inspects Alderstone's 380-m dual-track bridge span with **Moric**; coordinates uneasy perimeter with **Lt. Darek**'s infantry platoon and angry local grain haulers stopped at the checkpoint. (2) Under the damp southern drainage culvert, **Cpl. Brel** spots disturbed mud and rigged demolition wire — **commercial mining blasting caps**, NOT Draeven army issue (`CLU-005`)! (3) Careful make-safe clearance (narrative tension, zero bomb-making instructions!); one sapper suffers minor hand laceration. (4) Quiet dusk pause: Brel mentions his younger sister still lives in Dalen near the turbine plants (`CLU-012`).
- **Key Character Interactions:** Yuuna–Darek (mutual blunt respect); Yuuna–Moric–Brel (easy, grounded platoon trust); Maj. Reik pressing for faster clearance than safety allows.
- **Plot Developments:** Culvert secured; company orders expand abruptly from "24-hr inspection" to indefinite defensive guard of Alderstone.
- **Exposition / Worldbuilding:** Bridge load-bearing reality, dual-use rail/civilian road dependency, mechanized infantry + engineer pairing.
- **Emotional Progression & Reactions:** Impatient grit -> sharp pulse spike in the culvert -> sober silence looking north toward dark treelines.
- **Clues / Reader Attention Details:** `CLU-005` (commercial caps vs. military doctrine), `CLU-012` (Brel's sister in Dalen).
- **Character Development:** Anchors Yuuna's fierce attachment to her sappers — setting up Ch. 18's devastating emotional payoff.
- **Ending & Transition (`Ease Out`):** Sandbags stack beside civilian guardrail as dusk drops; this is no longer a short patrol.
- **Contribution to Larger Story:** Establishes the physical centerpiece of Campaign I (*Alderstone Viaduct*) and frontline stakes.
- **Relative Length / Reading-Time Guidance:** Substantial (~3,300 words · ~13–17 min).

#### Chapter 06: The Other Flag
- **Date / Day / Time / Location(s):** Mon, `2027-10-11`, `08:00–21:00 DST` (`07:00–20:00 OST`). **Port Varenka** -> Northern **Gulf of Oris** aboard frigate ***DVS Aldren***.
- **POV & Characters Involved:** **Yuusha Kurose**, **Capt. Marek Olin**, **Cmdr. Ilse Korr**, *Aldren* bridge/CIC crew.
- **Chapter Purpose:** Establish the opposing military perspective as ordinary, nuanced, disciplined professionals — never cartoonish villains.
- **Opening Situation (`Ease In`):** Salt spray, gulls, and hurried loading crates as *DVS Aldren* recalls sailors off weekend leave; **Yuusha** returns slightly bleary-eyed carrying a battered soft-case acoustic bass over her sea bag, grinning past **Cmdr. Korr**'s icy glare.
- **Important Scenes & Progression (`Develop`):** (1) Pre-sail wardroom briefing: **Capt. Olin** reads vague Fleet orders to "escort Draeven commercial freighters" — visibly annoyed that **zero border-incident intelligence annex** is attached (`CLU-006`). (2) Getting underway at `11:30 DST`, `14 kts` south into rising autumn swell. (3) Mess-deck/watchstanding texture: ordinary sailors complaining about cancelled shore leave, worrying about parents' heating bills; Yuusha snapping abruptly sharp and calm when checking radar clutter off the shelf. (4) Evening bridge conversation: Olin admits privately that politicians in Kaldor rarely read sea charts.
- **Key Character Interactions:** Yuusha–Korr (carefree warmth vs. rigid rules); Yuusha–Olin (wry mutual respect).
- **Plot Developments:** *DVS Aldren* enters outer Gulf patrol station overlooking the northern shipping lane to Port Talis.
- **Exposition / Worldbuilding:** Draeven naval culture, `DST` (+1 hr) clock anchor, Orthell Maritime Charter 12/24/200 nm lines.
- **Emotional Progression & Reactions:** Loose harbor banter -> rolling sea fatigue -> quiet realization they're sailing toward a crisis nobody explained cleanly.
- **Clues / Reader Attention Details:** `CLU-006` (missing intelligence annex in Fleet orders).
- **Character Development:** Reveals Yuusha's charming off-duty flaws paired with genuine command-level calm.
- **Ending & Transition (`Ease Out`):** Night deck watch looks south across dark water toward Selnor's horizon glow; orders tighten mid-transit.
- **Contribution to Larger Story:** Humanizes the opposing uniform and sets up Ch. 14, Ch. 18, and Ch. 22.
- **Relative Length / Reading-Time Guidance:** Medium (~2,600 words · ~10–13 min).

#### Chapter 07: The Human Cost
- **Date / Day / Time / Location(s):** Tue, `2027-10-12`, `07:00–22:30 OST`. **Harrowfield Role 2 "Mercy-North"** & **Oakhaven Reception Center**.
- **POV & Characters Involved:** **Yuuri Fujimoto**, **Maj. Dr. Nadia Kest**, **Yuunagi Shiraishi**, **Dr. Sabine Holt** (IBR).
- **Chapter Purpose:** Ground the campaign in medical capacity limits, civilian displacement, NGO neutrality principles, and the quiet human cost already underway.
- **Opening Situation (`Ease In`):** Bleach, cold concrete, and zip-tied blue privacy curtains inside a converted agricultural depot as **Yuuri** softly double-checks sterile tray counts, hiding cold fingers in her cuffs.
- **Important Scenes & Progression (`Develop`):** (1) **Dr. Kest** briefs realistic Role 2 capacity: **18 cots (surge 32), only 24 units O-negative**, fragile generator fuel; Yuuri treats one Oct 4 border guard's secondary infection + worried civilian derailment passengers. (2) Afternoon at **Oakhaven**: **Yuunagi** greets early Mirek/Caelen evacuees (~420 people) with calm warmth and hot tea, setting potted herbs by the intake desk. (3) Sharp ethical clash: **Dr. Sabine Holt (IBR)** refuses to share compound space with parked armored utility trucks — explaining neutrality keeps aid workers alive! (4) Night radio call warns Mercy-North to stay staffed for incoming convoy traffic.
- **Key Character Interactions:** Yuuri–Kest (gentle anxiety meeting veteran pragmatism); Yuunagi–Holt (respectful friction over military vs. humanitarian lines); brief warm call/handoff between Yuuri and Yuunagi.
- **Plot Developments:** Civilian outflow accelerates; blood/cold-chain shortages flagged before open fighting even peaks.
- **Exposition / Worldbuilding:** Role 1–4 medical chain, `10-1-2` timelines, UN-CMCoord-equivalent core principles.
- **Emotional Progression & Reactions:** Quiet nervous diligence -> swelling empathy -> heavy premonition watching empty extra cots unfold.
- **Clues / Reader Attention Details:** Low O-neg blood reserve & single backup generator note (pays off in Ch. 18 MASCAL).
- **Character Development:** Shows Yuuri's attentive bedside brilliance and Yuunagi's serene diplomacy.
- **Ending & Transition (`Ease Out`):** A dispatch flags fresh border skirmishes heading toward Harrowfield triage; lights stay on past midnight.
- **Contribution to Larger Story:** Gives the civilian & medical stakes visceral dignity before heavy combat begins.
- **Relative Length / Reading-Time Guidance:** Substantial (~3,100 words · ~12–16 min).

#### Chapter 08: Mandate
- **Date / Day / Time / Location(s):** Thu, `2027-10-14`, `09:00–23:45 OST`. **Calder Station** diplomatic conference room + live **Avenne City** council link.
- **POV & Characters Involved:** **Yuumi Tachibana**, **Yuuka Kanzaki**, **Gen. Claire Montal**, **Cmdr. Peter Harren** (+ 6-nation Accord reps on screen).
- **Chapter Purpose:** Establish multinational defense politics, legal precision under IHL/OHC, and national caveat friction producing a narrow, imperfect stabilization mandate.
- **Opening Situation (`Ease In`):** Pressed uniforms, translation headsets, and cold carafe water at Calder Station; **Yuumi** silently straightens misaligned briefing binders before six national flags flicker onto the glass wall.
- **Important Scenes & Progression (`Develop`):** (1) **Orrin** pushes aggressive transit reopening; **Toren** refuses any front-line personnel risk; **Brey** demands aircrew abort autonomy; **Nerris** limits participation to remote SIGINT; **Avenne** insists on strict defensive ROE. (2) **Yuuka** fights diplomatically for credible deterrence without losing Selnor sovereignty. (3) **Yuumi** slices through sloppy draft language ("stabilization by all necessary measures"), forcing clear legal guardrails barring cross-border offensive strikes and restricting contractor authority. (4) `22:40 OST`: unanimous razor-edge vote authorizes ***Operation Stillwater***.
- **Key Character Interactions:** Yuumi–Yuuka (immaculate formal respect between two disciplined women); Yuumi–Gen. Montal (legal clarity earning general's trust); Yuumi–Harren (maritime ROE precision).
- **Plot Developments:** *Operation Stillwater* legally begins — defensive stabilization, logistics corridor monitoring, MEDEVAC, SIGINT fusion.
- **Exposition / Worldbuilding:** ASA 6-nation caveat matrix, legal distinction between self-defense and offensive authorization.
- **Emotional Progression & Reactions:** Tense procedural frustration -> sharp verbal duels -> sober, fragile relief tempered by awareness of the mandate's holes.
- **Clues / Reader Attention Details:** Unresolved line on pre-existing **BRTS** bilateral Selnor contracts sitting *outside* ASA jurisdiction!
- **Character Development:** Anchors Yuumi's uncompromising legal spine and Yuuka's pragmatic diplomacy.
- **Ending & Transition (`Ease Out`):** Signatures dry on a deliberately narrow mandate just as the situation on the northern border breaks open.
- **Contribution to Larger Story:** Locks the exact political/legal rules governing Acts III–V.
- **Relative Length / Reading-Time Guidance:** Substantial (~3,100 words · ~12–16 min).

#### Chapter 09: The Line Moves
- **Date / Day / Time / Location(s):** Sat, `2027-10-16`, `05:45–19:30 OST`. **Alderstone / Highgate Pass turnoff** & **Mirek Village** perimeter.
- **POV & Characters Involved:** **Yuuna Kanzaki**, **Lt. Owen Darek**, **Sgt. Dana Moric**, **Maj. Stefan Reik** (brief wireless link to Halveth).
- **Chapter Purpose:** Transition decisively from policing crisis into sustained armed confrontation driven by incomplete intelligence.
- **Opening Situation (`Ease In`):** Wet pine mist curling off the Highgate turnoff; **Darek**'s wheeled infantry vehicles idling behind gravel berms while a **BRTS-escorted fuel convoy** rolls up late with mismatched markings.
- **Important Scenes & Progression (`Develop`):** (1) `09:10 OST`: **Iron Marker** fighters ambush the convoy in the narrow gorge bend (clear 6-point spatial choreography: culvert ditch, timber ridge, smoke, disabled lead tanker). (2) **Yuuna**'s sappers push forward with **Darek**'s platoon to extract wounded guards and clear burning drums blocking the pass; **incomplete intel** leaves them unaware of a second mortar/spotting team on the ridge! (3) **3 BRTS guards + 1 Selnor rifleman wounded**; **2 tankers burn**; captured radio fragment confirms militant **Iron Marker** insignia. (4) Dusk report: regular **Draeven 1st Recon Battalion** elements cross ~3 km past treaty stones near **Mirek Village** under "citizen security" pretext!
- **Key Character Interactions:** Yuuna–Darek under live small-arms fire (crisp, functional calls); Maj. Reik wrestling with outdated HQ maps.
- **Plot Developments:** Open armed confrontation begins; fuel losses tighten Selnor reserves; foreign troops now sit on Selnor soil near Mirek.
- **Exposition / Worldbuilding:** Fog-of-war comms lag, ambush chokepoint physics, limits of private convoy escorts under real fire.
- **Emotional Progression & Reactions:** Watchful restlessness -> violent adrenaline burst -> cold sober dread watching smoke drift south over farmland.
- **Clues / Reader Attention Details:** Militant ambushers carry mismatched surplus gear matching `CLU-005` — NOT regular Draeven infantry kits!
- **Character Development:** Forces Yuuna to reckon with how fast a "routine bridge guard" turns bloody.
- **Ending & Transition (`Ease Out`):** Nobody in Halveth can call this a border incident anymore; the line has moved.
- **Contribution to Larger Story:** Closes Act II cleanly and launches multi-domain Act III.
- **Relative Length / Reading-Time Guidance:** Substantial (~3,100 words · ~12–16 min).

---

### ACT III — THE LINE BREAKS (Ch. 10–15 · ~18,500 words · ~23.1%)

#### Chapter 10: Higher Ground
- **Date / Day / Time / Location(s):** Mon, `2027-10-18`, `13:00–21:30 OST`. **Bramwell Joint Airfield**, **Highgate/Sable flank**, **Radar Site 3**.
- **POV & Characters Involved:** **Yuura Minase** (*Kite-7*), **WO Benji Taro**, **Yuusei Kurose**.
- **Chapter Purpose:** Introduce rotary-wing aviation and air-defense coordination, executing a realistic fog-bound support sortie that exposes a systemic airspace blind spot.
- **Opening Situation (`Ease In`):** Rotor wash and wet tarmac at Bramwell; **Yuura** firing rapid questions at refueling techs while **WO Taro** calmly checks hoist cable tension and jokes about his daughter's math test.
- **Important Scenes & Progression (`Develop`):** (1) Tasking: recover two stranded signal-relay technicians pinned by fog & sporadic fire above Highgate flank. (2) **Yuusei** coordinates airspace corridor from Radar Site 3 on fading thermos coffee, battling highland ground clutter. (3) *Kite-7* punches beneath 400-m cloud ceiling — zero Hollywood barrel rolls, real torque/visibility stress, tense blind approach beside wet granite trees; **Taro** hoists both techs aboard cleanly. (4) Return leg: momentary **IFF transponder flicker** puts *Kite-7* inside a dark radar pocket (`CLU-007`) — triggering a terrifying 18-second lock alert from a nervous Selnor MANPADS picket before **Yuusei** barks the corridor hold!
- **Key Character Interactions:** Yuura–Taro (joyful chemistry turning silent-precise); Yuura–Yuusei (voice-only radio bond of mutual respect).
- **Plot Developments:** Rescue succeeds, but flags a dangerous friendly-fire vulnerability inside the Highlands valley shadow.
- **Exposition / Worldbuilding:** Twin-engine rotary weather minimums, IFF spoofing risk, flight-hour blade rationing.
- **Emotional Progression & Reactions:** Bubbly launch energy -> knife-edge cockpit silence -> shaken post-landing adrenaline laughter fading into fatigue.
- **Clues / Reader Attention Details:** `CLU-007` reinforced sharply (exact Sable Gap shadow + unflagged low drone blink).
- **Character Development:** Balances Yuura's bright curiosity with crisp airmanship; pushes Yuusei closer to burnout.
- **Ending & Transition (`Ease Out`):** Both women note the coordination gap in their logs — knowing next time the fog might hide worse than static.
- **Contribution to Larger Story:** Plants the exact airspace mechanic driving the Ch. 22 climax.
- **Relative Length / Reading-Time Guidance:** Medium to substantial (~3,000 words · ~12–15 min).

#### Chapter 11: Paper Armies
- **Date / Day / Time / Location(s):** Wed, `2027-10-20`, `08:00–17:30 OST`. **Pellford FLH South** (with brief **Bramwell** flightline fuel handoff).
- **POV & Characters Involved:** **Yuume Minase**, **Dep. Dir. Goran Savic**, **BRTS** contract rep, brief crisp clash with **Yuura Minase** (*different nationalities, zero kinship!*).
- **Chapter Purpose:** Confront the logistical spine of sustained operations — mud, border delays, spare parts, contractor billing fraud, and institutional pushback.
- **Opening Situation (`Ease In`):** Mud-caked axle yards at Pellford; `Verne -> Dalen` convoy sitting four hours behind customs hold while **Yuume** argues sharply over phone lines about frozen rotor spares.
- **Important Scenes & Progression (`Develop`):** (1) Brief Bramwell/dispatch overlap: **Yuura** pushes for priority aviation fuel & rotor seals; **Yuume** snaps defensively over Toren caveat paperwork before quietly sliding an authorized priority drum anyway. (2) Deep invoice audit across 22 manifests: **Yuume** catches **identical tank-car seal numbers billed twice under `BRTS-Sub4`** (`CLU-008`)! (3) **Savic** pulls her aside: threatens career friction if she broadcasts an audit scandal while Orrin's parliament debates *Stillwater* funding.
- **Key Character Interactions:** Yuume–Yuura (high-energy impatience vs. tsundere practicality); Yuume–Savic (moral spine vs. political cowardice).
- **Plot Developments:** North-bank fuel falls to **~5.5 days reserve**; HQ forced to cap armored patrol mileage.
- **Exposition / Worldbuilding:** POL supply attrition, Toren financing caveats, dual-layer contractor opacity.
- **Emotional Progression & Reactions:** Frantic irritation -> cold fury at theft during shortage -> lonely resolve after Savic closes the door.
- **Clues / Reader Attention Details:** `CLU-008` (`BRTS-Sub4` duplicate seal code — matches Node 4 later!).
- **Character Development:** Deepens Yuume past comic penny-pinching into serious institutional courage.
- **Ending & Transition (`Ease Out`):** Planners trim patrol schedules while Yuume copies the flagged manifests onto a personal sealed thumb-sheet rather than letting Savic bury them.
- **Contribution to Larger Story:** Connects corporate rot directly to battlefield fuel starvation in Ch. 18–22.
- **Relative Length / Reading-Time Guidance:** Medium (~2,550 words · ~10–13 min).

#### Chapter 12: Contact Report
- **Date / Day / Time / Location(s):** Thu, `2027-10-21`, `08:30–22:00 OST` / `09:30–23:00 DST`. **Calder Station**, **Port Talis** video link, **Kaldor Foreign Ministry**.
- **POV & Characters Involved:** **Yuuki Fujimoto**, **Yuuko Tachibana**, **Langley Verica**, **Yuurei Shiraishi** (plus **Dep. Min. Tomasz Krelin** & **Ivar Doren** at Kaldor).
- **Chapter Purpose:** Escalate intelligence tension across *both* sides of the border; show competing interpretations hardening right before political decisions.
- **Opening Situation (`Ease In`):** Sticky whiteboards and cold noodles inside Calder Station as fresh contact reports pile up faster than analysts can verify sources.
- **Important Scenes & Progression (`Develop`):** (1) **Yuuko** presents a 3rd-party HUMINT briefing claiming **full 4-brigade Draeven staging** (`CLU-010` red herring) — **Yuuki** lazily notes rail traffic volume doesn't match radio-net density! (2) **Langley** calls from Port Talis: **ROIC** corporate counsel just **stalled her physical audit ticket to Dalen Node 4** citing "safety lockouts" (`CLU-009`), so she books the 4-hr south-bank drive paperwork anyway. (3) Evening cut to **Kaldor (`DST` = +1 hr)**: **Yuurei** joins **Krelin** and **Doren** — noticing Doren quoting oddly worded border intercepts whose phrasing doesn't match standard MFA archive format.
- **Key Character Interactions:** Yuuki–Yuuko (skeptical friction sharpening analysis); Langley vs. ROIC lawyer (razor sarcasm); Yuurei–Doren (silk-gloved institutional tension).
- **Plot Developments:** Both capitals drift closer to worst-case assumptions; Langley prepares to go inland physically to force Node 4 access.
- **Exposition / Worldbuilding:** HUMINT vs. SIGINT vs. commercial telemetry; Draeven Kaldor ministry culture; `DST`/`OST` clock offset shown directly on document headers.
- **Emotional Progression & Reactions:** Analytical pride -> creeping frustration -> quiet chill in Kaldor's paneled corridor.
- **Clues / Reader Attention Details:** `CLU-009` (ROIC stall), `CLU-010` (invasion bluff), subtle `DST`/`OST` seed setting up Ch. 17.
- **Character Development:** Introduces **Yuurei**'s velvet authority and photographic institutional memory.
- **Ending & Transition (`Ease Out`):** Both Selnor and Draeven stand days away from irreversible operational choices.
- **Contribution to Larger Story:** Sets up Ch. 13 legal clash, Ch. 17 metadata catch, and Ch. 20 synthesis.
- **Relative Length / Reading-Time Guidance:** Substantial (~3,450 words · ~14–17 min).

#### Chapter 13: The Price of Orders
- **Date / Day / Time / Location(s):** Sat, `2027-10-23`, `09:00–21:00 OST`. **Calder Station** ops vault + encrypted **Halveth** command link.
- **POV & Characters Involved:** **Yuumi Tachibana**, **Gen. Claire Montal**, **Brig. Gen. Henrik Valen**, **Cmdr. Peter Harren**.
- **Chapter Purpose:** Test command responsibility and operational law under pressure: military necessity vs. civilian protection under OHC/AP I Art. 51 & 57.
- **Opening Situation (`Ease In`):** Silent glass table in Calder's ops room; drone still-image shows a timber barn near **Sable Gap** suspected of sheltering Iron Marker mortars — **180 m from occupied shepherd cottages**.
- **Important Scenes & Progression (`Develop`):** (1) Selnor hawks push urgent artillery authorization to save exposed patrols; **Gen. Valen** admits uncertainty on whether militants are still inside. (2) **Yuumi** conducts ruthless proportionality & precautions analysis (OHC Art. 52(3) presumption of civilian protection when doubtful; Art. 57 advance warning & alternative means!) — drawing cold anger over delaying fire support. (3) **Cmdr. Harren** weighs precedent for maritime engagements too. (4) Quiet private beat: Yuumi admits to **Montal** she *knows* her hesitation carries real risk to friendly riflemen if mortars fire first — and signs off anyway on a **revised encirclement/warning option**.
- **Key Character Interactions:** Yuumi–Valen (sharp ethical clash turning into grudging respect); Yuumi–Montal (weight of lawful command).
- **Plot Developments:** Blind strike denied; revised patrol order issued (no free-fire escalation!).
- **Exposition / Worldbuilding:** IHL/OHC practical battlefield reasoning rendered in crisp dialogue — zero textbook monotony.
- **Emotional Progression & Reactions:** Clipped tension -> cold moral friction -> quiet, heavy cost of holding standards under fear.
- **Clues / Reader Attention Details:** Confirms the barn later contained only abandoned crates — reinforcing **incomplete intelligence** risk without letting anyone feel smug.
- **Character Development:** Reveals Yuumi's humanity beneath her perfectionist armor.
- **Ending & Transition (`Ease Out`):** Leadership moves forward on a tighter leash — while out at sea, the same problem unfolds without lawyers on the bridge.
- **Contribution to Larger Story:** Anchors the legal ethic driving Ch. 21 & Ch. 23's tribunal docket.
- **Relative Length / Reading-Time Guidance:** Medium to substantial (~2,900 words · ~12–15 min).

#### Chapter 14: Dead Water
- **Date / Day / Time / Location(s):** Sun–Mon, `2027-10-24` to `2027-10-25`, `18:00–04:30 DST` (`17:00–03:30 OST`). **Gulf of Oris** (18–26 nm NW of Port Talis) + brief Halveth beat (Yuuka's 39th birthday card).
- **POV & Characters Involved:** **Yuusha Kurose**, **Capt. Marek Olin**, **Cmdr. Ilse Korr** (+ brief **Yuuka** anchor scene at dusk Oct 24).
- **Chapter Purpose:** Expand into the naval domain; demonstrate UNCLOS/Maritime Charter ambiguity, weak maritime intel, and human restraint stopping catastrophic misidentification.
- **Opening Situation (`Ease In`):** Rolling 3-m autumn chop, dim red CIC lighting aboard *DVS Aldren* — cutting briefly past an unopened birthday card sitting beside Yuuka's cooling tea in Halveth (`CLU-012`) before slamming into cold sea radar.
- **Important Scenes & Progression (`Develop`):** (1) `22:15 DST`: surface radar paints an **AIS-off dark vessel** loitering right along the **Talis subsea fiber corridor** (`CLU-011`). (2) Fleet HQ warns of possible hostile mine-layer; **Cmdr. Korr** advises closing fast at battle stations. (3) **Yuusha** locks in **dead-sober**: flags low acoustic RPM & cable-spool frame profile matching a commercial *survey tug*, NOT a combatant! (4) Tense close-quarters pass (<180 m) in black rain near a neutral container feeder & a **Brey** patrol cutter — warning shots flare, hard rudder bruise injures one rating; the dark tug dumps ballast and bolts north into overlapping fog.
- **Key Character Interactions:** Yuusha–Korr (friction cracking into sudden stunned respect for sober Yuusha!); Yuusha–Olin (decisive trust preventing accidental sink).
- **Plot Developments:** Catastrophe avoided, yet maritime standoff spikes shipping insurance rates again; tug escapes unidentified for now.
- **Exposition / Worldbuilding:** Overlapping EEZ vs. 12-nm territorial sea, AIS spoofing/dark running, acoustic & silhouette track ID.
- **Emotional Progression & Reactions:** Dull night-watch lethargy -> razor-sharp dread -> exhausted trembling hands pouring plain water post-standoff.
- **Clues / Reader Attention Details:** `CLU-011` (dark survey tug carrying commercial cable spool — BRTS cover-up!).
- **Character Development:** Peak showcase of Yuusha's quiet, terrifying sober competence.
- **Ending & Transition (`Ease Out`):** The Gulf is now one misread radar sweep away from shooting.
- **Contribution to Larger Story:** Sets up Ch. 18 tanker restraint and Ch. 22 blockade refusal.
- **Relative Length / Reading-Time Guidance:** Substantial (~3,700 words · ~15–19 min).

#### Chapter 15: No Easy Extraction
- **Date / Day / Time / Location(s):** Tue–Wed, `2027-10-26` to `2027-10-27`, `19:30–03:15 OST`. **Bramwell Field** -> **Sable Gap** -> **Role 2 "Mercy-North"**.
- **POV & Characters Involved:** **Yuura Minase**, **WO Benji Taro**, **Sgt. Maj. Kaleb Ryn** (Orrin liaison), **Yuuri Fujimoto**, **Dr. Nadia Kest**.
- **Chapter Purpose:** Deliver a gut-wrenching night rotary MEDEVAC + surgical loss showing real personnel safety limits and lasting human consequences.
- **Opening Situation (`Ease In`):** Sleet mixing into drizzle across Bramwell apron; *Kite-7* spools up with marginal ceiling forecasts to pull out an ambushed Orrin/Selnor patrol trapped above **Sable Gap**.
- **Important Scenes & Progression (`Develop`):** (1) Blind ridge transit under broken UHF comms; light **rotor-icing warning** amber blinks inside cockpit. (2) Hover extraction in mud clearing under intermittent gunfire: **2 wounded infantry + critically hit Sgt. Maj. Kaleb Ryn** hauled aboard; stray round punches airframe edge -> **WO Taro takes shrapnel in right forearm**. (3) **Brutal call:** Yuura leaves non-critical gear & **aborts a second hover** for abandoned packs — saving her whole crew from crash/fire! (4) Hand-off at **Mercy-North** (`00:25 OST`): **Yuuri** & **Dr. Kest** fight 2+ hours in trauma bay; at **`02:48 OST`**, **Ryn dies on the table** despite textbook surgery.
- **Key Character Interactions:** Yuura–Taro (frantic grit keeping bleeding chief calm); Yuura–Yuuri (quiet helpless grief on rain-slick helipad).
- **Plot Developments:** **Ryn KIA; Taro grounded; *Kite-7* pulled offline 48 hrs** for inspection. Air-abort protocols tightened.
- **Exposition / Worldbuilding:** Rotor icing, crew-weight trade-offs, Role 2 damage-control limits.
- **Emotional Progression & Reactions:** Focused urgency -> piercing shock -> hollow dawn exhaustion with zero easy heroism.
- **Clues / Reader Attention Details:** Concrete consequence of Ch. 10's thin spare-blade/weather margins.
- **Character Development:** Permanently humbles Yuura's restlessness; strengthens Yuuri's grit under irreversible loss.
- **Ending & Transition (`Ease Out`):** Yuura walks back to an empty locker rack carrying Taro's bloodstained glove — carrying weight that never fully lifts.
- **Contribution to Larger Story:** Anchors emotional cost ahead of *The Long Night*.
- **Relative Length / Reading-Time Guidance:** Medium (~2,900 words · ~12–15 min).

---

### ACT IV — THE COST OF WAR (Ch. 16–20 · ~19,200 words · ~24.0%)

#### Chapter 16: The Civilian Front
- **Date / Day / Time / Location(s):** Thu, `2027-10-28`, `07:30–19:00 OST`. **Oakhaven Reception Center** + nearby schoolhouse street.
- **POV & Characters Involved:** **Yuunagi Shiraishi**, **Dr. Sabine Holt** (IBR), **Marta Lind** (Mirek evacuee), **Lina Teren** (*Free Corridor Dispatch*).
- **Chapter Purpose:** Give civilian suffering full narrative dignity, portray NGO/aid-distribution conflict honestly, and plant a casual village witness observation that unlocks Ch. 20.
- **Opening Situation (`Ease In`):** Overcrowded fairground halls smelling of wet coats and boiled broth — camp population hits **~3,200 displaced civilians**; **Yuunagi** calmly separates wet wool stacks while listening to families' names.
- **Important Scenes & Progression (`Develop`):** (1) Distribution tension: rumor spreads military convoys hoard water-purification tablets; **14:20 OST scuffle/riot** spills 10% water stock and injures four people — **Yuunagi** drops into her chilling **"silent authority"** register, dead-calm voice instantly freezing an angry man raising a pipe! (2) Nearby edge: **Lina Teren** captures phone video of hurried Selnor troops **forcibly clearing a schoolhouse** being used as makeshift family shelter (`CLU-018`). (3) Quiet dusk tea: retired Mirek stationmaster **Marta Lind** casually remarks on **unlit flat-bottom barges sliding down Sallow Canal on Sunday nights** before Oct 4 (`CLU-013`).
- **Key Character Interactions:** Yuunagi–Holt (honest reckoning over aid vs. uniforms); Yuunagi–Marta (warm generational respect); Yuunagi–Lina (hard press questioning).
- **Plot Developments:** Lina leaves with explosive video + contractor rumors; Yuunagi logs Marta's river timing faithfully in her notebook.
- **Exposition / Worldbuilding:** Displaced-person camp friction, rumor speed, neutral aid protection rules.
- **Emotional Progression & Reactions:** Warm fatigue -> icy crisis stillness -> helpless shame watching uniforms mistreat frightened locals.
- **Clues / Reader Attention Details:** `CLU-013` (Marta's barge timings), `CLU-018` (schoolhouse video).
- **Character Development:** Delivers Yuunagi's earned "silent authority" moment cleanly without melodrama.
- **Ending & Transition (`Ease Out`):** A single recorded video clip escapes the valley toward Halveth — about to shatter domestic politics.
- **Contribution to Larger Story:** Links civilian experience directly to Ch. 17 political crisis and Ch. 20 intelligence breakthrough.
- **Relative Length / Reading-Time Guidance:** Substantial (~3,350 words · ~13–17 min).

#### Chapter 17: Fault Lines
- **Date / Day / Time / Location(s):** Sat, `2027-10-30`, `08:00–23:30 OST` (`09:00–00:30 DST`). **Halveth** (Cabinet Office / Parliament edge) & **Kaldor** (MFA archive room).
- **POV & Characters Involved:** **Yuuka Kanzaki**, **PM Martin Halden**, **Minister Victor Sorel**, **Lina Teren**, **Yuurei Shiraishi**.
- **Chapter Purpose:** Shatter public certainty on *both* sides — exposing Selnor's hidden BRTS waiver alongside Draeven hardliner metadata forgery.
- **Opening Situation (`Ease In`):** `09:00 OST`: *Free Corridor Dispatch* publishes **schoolhouse footage + leaked Sorel emergency BRTS waiver**; Halveth's Parliament Square fills with protesters within two hours.
- **Important Scenes & Progression (`Develop`):** (1) Heated Cabinet confrontation: **PM Halden** stares down two wavering coalition MPs threatening abstention; **Sorel** tries blaming "contractor fog," **Yuuka** realizes she let herself stay blind to Sorel's rushed folder back in Ch. 3! (2) Cut to **Kaldor (`21:00 DST`)**: **Yuurei** pulls a physical archival print of the supposed "Selnor pre-emptive attack order" Doren used to rally Security Council hawks — freezes when **her fingertip stops on timestamp `22:14`**, revealing **`OST` (UTC+2) formatting on an allegedly `DST` (UTC+3) Draeven intercept** (`CLU-014`)! (3) Cross-check with **Krelin** confirms fabrication risk — yet Doren already has field momentum in Lomsk!
- **Key Character Interactions:** Yuuka–Sorel (cold controlled rupture); Yuurei–Krelin (whispered institutional loyalty confronting coup-adjacent manipulation).
- **Plot Developments:** Selnor coalition teeters; Draeven MFA Pragmatists secretly split from Security Council hardliners.
- **Exposition / Worldbuilding:** Parliamentary confidence math, metadata authentication, time-zone offset tradecraft.
- **Emotional Progression & Reactions:** Political shock -> bitter self-reproach -> razor-quiet dread realizing hardliners may strike *before* truth surfaces.
- **Clues / Reader Attention Details:** `CLU-014` (`OST`/`DST` forgery payoff seeded from Ch. 2 & 12!); re-evaluates `CLU-010` invasion bluff.
- **Character Development:** Strips away Yuuka's illusion of total control; forces Yuurei off the safe archival fence.
- **Ending & Transition (`Ease Out`):** Both capitals see disaster racing diplomacy — and storm clouds roll east off the Gulf of Oris.
- **Contribution to Larger Story:** Triggers the urgent pre-ceasefire gamble leading directly into *The Long Night*.
- **Relative Length / Reading-Time Guidance:** Substantial (~3,450 words · ~14–17 min).

#### Chapter 18: The Long Night *(Campaign Centerpiece)*
- **Date / Day / Time / Location(s):** Mon–Tue, `2027-11-01` to `2027-11-02`, `20:00–06:30 OST` (`21:00–07:30 DST`). **Simultaneous multi-domain storm:** **Dalen Substation Alpha**, **Alderstone Viaduct**, **Radar Site 3**, **Highgate Pass**, **Mercy-North**, **Gulf of Oris**.
- **POV & Characters Involved:** **Yuuna** (**Moric**, **Brel**, **Darek**), **Yuusei**, **Yuura** (*flying alternate airframe Kite-4!*), **Yuuri** (**Dr. Kest**), **Yuusha** (**Olin**, **Korr**). *(Tightly labeled `### Time — Location` headers prevent spatial confusion!)*
- **Chapter Purpose:** Deliver Campaign I's major military escalation and real operational setback across ground, air, air-defense, medical, and naval domains simultaneously.
- **Opening Situation (`Ease In`):** Gale-force rain slamming `180-m` ceilings; **`22:08 OST`**, Iron Marker saboteurs hit a relay tower while a **BRTS-tethered Node 4 malware trip fires Substation Alpha's breaker** — plunging Dalen east valley into pitch black & jamming tactical datalinks!
- **Important Scenes & Progression (`Develop`):** (1) **Alderstone Viaduct:** Hardliner-backed Draeven vanguard + Iron Marker push under storm cover toward southern abutment. **Yuuna** & **Darek** hold mud craters under mortar fire; facing armored breakthrough, Yuuna executes **controlled partial demolition of southern rail-approach span** — saving Halveth, **trapping north-bank civilians**, pinning **Sgt. Dana Moric** under concrete debris (severe leg crush/shrapnel), and losing **Cpl. Lukas Brel (`01:14 OST`)** holding the firing box so the squad clears! (2) **Radar Site 3:** **Yuusei** runs on coughing backup generators, cutting through storm clutter & EW echoes to guide scarce CAP alerts and keep blind *Kite-4* safe on blood-pack runs. (3) **Highgate Pass:** Vanguard **seizes Highgate crest**, severing **Highway N-1**. (4) **Mercy-North:** Surge overwhelms beds — **Dr. Kest** authorizes **MASCAL T4 expectant triage**, forcing **Yuuri** to step away from a fatally injured officer to save a bleeding young driver! (5) **Gulf of Oris:** Flash order urges *DVS Aldren* to seal port approaches; **Yuusha** flags an ambiguous radar echo as a miscalibrated neutral oil tanker, backing **Olin** delaying weapon release — stopping maritime war expansion!
- **Key Character Interactions:** Yuuna–Brel/Moric (agonizing grit & loss); Yuuri–Kest (sharing moral weight of T4); Yuusha–Olin (calm iron discipline).
- **Plot Developments:** **Major setback:** Highgate Pass lost, Alderstone rail span broken, Dalen transformer #2 burns, **12 Selnor KIA / 31 WIA / 7 civilians KIA**, **Toren freezes contractor flights**, **Avenne demands immediate inquiry**.
- **Exposition / Worldbuilding:** Comms blackout discipline, T4 expectant threshold, controlled bridge demolition consequences, maritime false-target risk.
- **Emotional Progression & Reactions:** Electrifying storm dread -> brutal sensory overload -> stunned, hollowed silence under wet dawn ash.
- **Clues / Reader Attention Details:** Dalen breaker trip mirrors Ch. 2's Node 4 VLAN path (`CLU-002`); Brel's Dalen-sister beat pays off tragically (`CLU-012`).
- **Character Development:** Breaks Yuuna's bravado, tempers Yuuri's oath inside real triage tragedy, tests Yuusei's exhaustion limit.
- **Ending & Transition (`Ease Out`):** Dawn breaks over a severed highway, burning transformers, and stunned coalition partners.
- **Contribution to Larger Story:** Defines the campaign's darkest point and drives Act IV–V reassessment.
- **Relative Length / Reading-Time Guidance:** **Long centerpiece (~5,100 words · ~20–26 min).**

#### Chapter 19: Broken Formation
- **Date / Day / Time / Location(s):** Wed, `2027-11-03` *(+ Nov 4 note)*, `07:00–20:00 OST`. **Alderstone south bank**, **Mercy-North**, **Pellford FLH South**.
- **POV & Characters Involved:** **Yuuna Kanzaki**, **Lt. Owen Darek**, **Yuuri Fujimoto**, **Dr. Nadia Kest**, **Yuume Minase**, **Dep. Dir. Goran Savic**.
- **Chapter Purpose:** Honor psychological, physical, and logistical aftermath — zero combat reset!
- **Opening Situation (`Ease In`):** Cold grey mist drifting through Alderstone's shattered girder gap; **Yuuna** sits silently on an overturned ammo crate holding **Brel's stamped steel wrench tag** beside mud-soaked coffee she doesn't drink.
- **Important Scenes & Progression (`Develop`):** (1) Unit tally: 2nd Mech. down to **~58% combat effectiveness**; civilians visibly stranded across the broken gully; Darek quiet and raw over HQ's conflicting narratives. (2) **Mercy-North:** **Yuuri** scrubs drying blood from knuckles, drafting honest casualty notes for families instead of sanitized boilerplate; checks on **Moric** pre-evac to Halveth Role 3. (3) **Pellford:** North-bank diesel falls **under 3 days**; **Yuume** slams **duplicate winter-fuel carbon copies (`CLU-015`)** onto Savic's table — refusing silence any longer!
- **Key Character Interactions:** Yuuna–Darek (grief without speechifying); Yuuri–Kest (exhausted compassion); Yuume–Savic (unbreakable anger replacing bluster).
- **Plot Developments:** Coalition realization crystallizes: **brute escalation will break Selnor's grid, army, and Accord unity before retaking the crest by storm.**
- **Exposition / Worldbuilding:** Combat effectiveness attrition, hospital linen/supply depletion, contractor invoice forensics.
- **Emotional Progression & Reactions:** Numb shock -> sharp righteous anger -> sober clarity.
- **Clues / Reader Attention Details:** `CLU-015` (duplicate truck seal numbers matching Ch. 11's `BRTS-Sub4`).
- **Character Development:** Deepens quiet maturity across Yuuna, Yuuri, and Yuume.
- **Ending & Transition (`Ease Out`):** Leaders realize the current military path cannot yield a sustainable political outcome — just as hard forensic proof breaks loose.
- **Contribution to Larger Story:** Emotional hinge turning despair into disciplined problem-solving.
- **Relative Length / Reading-Time Guidance:** Substantial (~3,500 words · ~14–18 min).

#### Chapter 20: The Unfinished Picture
- **Date / Day / Time / Location(s):** Fri, `2027-11-05` *(+ Nov 6 note)*, `08:00–23:55 OST` (`21:00 DST` courier). **Dalen Node 4**, **Calder Station**, **Kaldor MFA**, **Halveth** secure call.
- **POV & Characters Involved:** **Langley Verica**, **Yuuki Fujimoto**, **Yuuko Tachibana**, **Yuumi Tachibana**, **Yuurei Shiraishi**, **Yuuka Kanzaki**.
- **Chapter Purpose:** Converge technical forensics, SIGINT, civilian memory, legal scrutiny, and diplomatic back-channels while **preserving genuine residual uncertainty**.
- **Opening Situation (`Ease In`):** Soot and wet fire-foam smell inside **Dalen Substation Alpha** (`4-hr` south-bank drive from Port Talis completed!); **Langley** crouches on an overturned crate with a flashlight photographing a dust-gray relay box.
- **Important Scenes & Progression (`Develop`):** (1) **Langley** pulls the physical relay serial (`BRTS-Sub4`!) matching **Yuume**'s Pellford voucher *and* **Oct 4's loopback MAC** (`CLU-016`). (2) **Yuuki** cross-correlates **Nerris RF burst drift (`CLU-003`)** with **Marta Lind's Sunday-night Sallow Canal barges (`CLU-013`)** from Yuunagi's notebook! (3) **Yuuko** humbles her early brigade model, issuing the **ICD-203-rated Joint Assessment**: *High confidence* Iron Marker + commercial-cutout triggered Oct 4; *Moderate confidence* Draeven MFA & Western Fleet were blind; *Low confidence / UNRESOLVED* on whether top ROIC executives knowingly approved the relay! (4) Night courier from **Yuurei / Krelin** confirms Pragmatists want a face-saving 48-hr withdrawal off-ramp.
- **Key Character Interactions:** Langley–Yuuki (bone-dry mutual respect, zero mush); Yuuko–Yuumi (crisp legal translation of confidence ratings); Yuuka absorbing uncomfortable truth cleanly.
- **Plot Developments:** First actionable diplomatic-operational synthesis emerges — preserving uncertainty honestly!
- **Exposition / Worldbuilding:** Physical-to-packet chain of custody, diplomatic courier routing, confidence-vs-likelihood grammar.
- **Emotional Progression & Reactions:** Grit -> quiet electric click of pieces aligning -> sober recognition that partial truth is *still* enough to stop a wider war.
- **Clues / Reader Attention Details:** Pays off `CLU-001`, `002`, `003`, `005`, `008`, `009`, `010`, `011`, `013`, `014`, `016` honestly — explicitly leaving ROIC exec intent `Low Confidence`!
- **Character Development:** Peak payoff for Langley's reluctant engagement, Yuuki's rigor, Yuuko's intellectual humility, and Yuurei's quiet courage.
- **Ending & Transition (`Ease Out`):** A credible off-ramp exists — if leaders have the nerve to take it before guns restart.
- **Contribution to Larger Story:** Fuels the decisive strategic turn in Act V.
- **Relative Length / Reading-Time Guidance:** Substantial (~3,800 words · ~15–19 min).

---

### ACT V — THE LAST ORDER (Ch. 21–25 · ~15,600 words · ~19.5%)

#### Chapter 21: The Decision
- **Date / Day / Time / Location(s):** Sun–Mon, `2027-11-07` to `2027-11-08`, `10:00–02:00 OST`. **Calder Station** summit + **Halveth** encrypted link.
- **POV & Characters Involved:** **Yuuka Kanzaki**, **Yuumi Tachibana**, **Gen. Claire Montal**, **Brig. Gen. Henrik Valen**, **Cmdr. Peter Harren**, **Min. Victor Sorel** (screen).
- **Chapter Purpose:** Resolve strategic deadlock across six Accord members and Selnor's Cabinet, authorizing the disciplined limited final operation (*Operation Quiet Anchor*).
- **Opening Situation (`Ease In`):** Sleepless Sunday table littered with marked maps, cold coffee, and **Toren's emergency flight-freeze memo**; **Sorel** demands a full counter-offensive north to the border line.
- **Important Scenes & Progression (`Develop`):** (1) Realistic multi-state disagreement: **Avenne** refuses cross-border strikes; **Orrin** begs for Dalen power restoration; **Brey** commits pontoon engineering module + limited rotary lift; **Valen** lays out cold artillery/fuel math against retaking Highgate by frontal assault. (2) **Yuumi** locks legal guardrails: advance civilian corridor warnings (OHC Art. 57), zero strikes on dual-use Substation Alpha transformers, emergency **requisition order** for idle ROIC tankers, and **immediate suspension of BRTS operating license**. (3) **Yuuka** overrides Sorel calmly — recommending **PM Halden** approve ***Operation Quiet Anchor***: throw a **tactical pontoon crossing over the Ravelin north of Bramwell** to bypass Alderstone, evacuate stranded civilians, isolate Iron Marker *inside Selnor borders*, and open a **48-hr bilateral withdrawal corridor** for Kaldor's Pragmatists!
- **Key Character Interactions:** Yuuka–Sorel (decisive break); Yuuka–Montal–Yuumi (crisp aligned execution).
- **Plot Developments:** *Operation Quiet Anchor* approved `01:45 OST` Mon Nov 8; Brey pontoon convoy rolls east from Pellford.
- **Exposition / Worldbuilding:** Legal requisition vs. theft, bilateral deconfliction windows, coalition compromise realism.
- **Emotional Progression & Reactions:** Exhausted tension -> fierce political clash -> grim calm commitment.
- **Clues / Reader Attention Details:** Pre-positions pontoon gear, fuel tankers, and withdrawal-channel signaling for Ch. 22 — zero magic reinforcements!
- **Character Development:** Defines Yuuka's hardest leadership choice: restraint over seductive revenge.
- **Ending & Transition (`Ease Out`):** Operational orders transmit to tired units across the Basin; the final phase begins.
- **Contribution to Larger Story:** Bridges Act IV discovery cleanly to Act V multi-domain climax.
- **Relative Length / Reading-Time Guidance:** Long (~3,500 words · ~14–18 min).

#### Chapter 22: The Last Operation *(Multi-Domain Climax)*
- **Date / Day / Time / Location(s):** Tue–Wed, `2027-11-09` to `2027-11-10`, `04:30–10:30 OST` (`05:30–11:30 DST`). **Ravelin River bend N of Bramwell**, **Sable Gap**, **Port Talis Approaches**, **Radar Site 3**, **Mercy-North**, **Oakhaven**, **Calder**.
- **POV & Characters Involved:** **Yuuna** (**Darek**), **Yuura** (*Kite-7 cleared, temp chief!*), **Yuusei**, **Yuusha** (**Olin**, **Korr**), **Yuume**, **Yuunagi** (**Holt**), **Yuuri**, **Yuuki**, **Yuuko**, **Langley**. *(Crisp `### Time — Location` blocks keep space effortless to picture!)*
- **Chapter Purpose:** Execute the cohesive multi-domain climax where every character's discipline, constraints, and hard-won lessons collide to end the shooting *without* widening the war.
- **Opening Situation (`Ease In`):** Pre-dawn fog rising off the cold Ravelin River; **Yuuna**'s depleted sappers muscle heavy Brey pontoon ramps into dark bank mud under smoke obscuration.
- **Important Scenes & Progression (`Develop`):** (1) **River/Ground:** Intermittent harassing mortar shells snap a guide-winch cable; **Yuuna** improvises timber cribwork with steady hands (echoing growth beyond reckless rage!), locking the crossing open (`~4.5 hrs`). (2) **Logistics & Civilians:** **Yuume** brings commandeered **ROIC fuel tankers** rolling past checkpoints under Yuumi's order; **Yuunagi** & **Dr. Holt** escort stranded civilian buses across the swaying pontoon decking! (3) **Air & Air-Defense:** Heavy **EW spoofing** hits **Sable Gap** during evacuation hoist runs; a panicked MANPADS picket locks *Kite-7* — **Yuusei** makes the icy vocal abort call saving **Yuura**'s airframe! One bus driver wounded by stray blast — **Yuuri** stabilizes him beside two hurt sappers (`3 minor/mod WIA`, **zero KIA**). (4) **Gendarmes:** **Piotr Maren** captured alive near Sable Gap (`06:15 OST`) as Iron Marker collapses. (5) **Sea:** A rogue Draeven patrol boat pushes toward Port Talis under a **static-heavy unrouted verbal call (`CLU-017`)**; **Yuusha**, **Olin**, and **Korr** hold *DVS Aldren* cleanly inside legal waters and broadcast open bridge-to-bridge confirmation of **Krelin's written stand-down**, forcing the patrol boat back (`08:40 DST`)! (6) **Intel Verification:** **Yuuki**, **Yuuko**, and **Langley** verify real-time withdrawal telemetry so neither capital panics over spoofing echoes!
- **Key Character Interactions:** Every domain interacts organically through radio/physical handoffs — zero forced single-room Avengers huddle!
- **Plot Developments:** Highgate Pass demilitarized; Iron Marker broken; Draeven vanguard pulls back north of treaty line (`09:20 OST`).
- **Exposition / Worldbuilding:** Pontoon construction limits, EW blue-on-blue discipline, bridge-to-bridge maritime protocol.
- **Emotional Progression & Reactions:** Breathless coordinated strain -> razor-sharp crises -> quiet disbelief when guns stop firing into fog.
- **Clues / Reader Attention Details:** `CLU-017` (rogue verbal call — subtle unresolved seed, NOT a cliffhanger!).
- **Character Development:** Peak operational payoff for every single principal arc earned across Ch. 01–21.
- **Ending & Transition (`Ease Out`):** Buses roll dry across cold steel decking, smoke thins, **but Alderstone still hangs broken** and political terms remain unwritten.
- **Contribution to Larger Story:** Delivers the tactical/operational climax cleanly without pretending political peace happens automatically.
- **Relative Length / Reading-Time Guidance:** **Long (~4,200 words · ~17–21 min).**

#### Chapter 23: After the Fire
- **Date / Day / Time / Location(s):** Thu, `2027-11-11` *(+ Nov 12–13 stabilization)*, `08:00–19:30 OST`. **Alderstone**, **Mercy-North**, **Calder Station**, **Pellford**.
- **POV & Characters Involved:** **Yuuna Kanzaki**, **Yuuri Fujimoto**, **Yuumi Tachibana**, **Yuume Minase**.
- **Chapter Purpose:** Shift from combat to recovery, public reaction, and even-handed accountability.
- **Opening Situation (`Ease In`):** Quiet engineers sweeping unexploded remnants along Highgate's muddy verge while ambulance crews wash salt and soot off fenders.
- **Important Scenes & Progression (`Develop`):** (1) Brief quiet memorial roll call for **Cpl. Lukas Brel**, **Sgt. Maj. Kaleb Ryn**, and fallen infantry/civilians — grounded, understated, zero Hollywood speeches. (2) **Yuuri** walks out past emptied cots toward clean daylight, checking recovering injured driver. (3) **Yuumi** & **Yuume** finalize the **preliminary accountability docket**: naming **BRTS (Julian Voss)** & flagging **ROIC negligence**, *and* refusing double standards by referring Selnor's own **Oct 28 schoolhouse breach (`CLU-018`)** to an independent military board!
- **Key Character Interactions:** Yuuna–Darek silent nod; Yuumi–Yuume crisp mutual admiration (Yuume blushing slightly past gruff bluster!).
- **Plot Developments:** Legal filings ready; angry public vigils press Halveth & Kaldor before talks open.
- **Exposition / Worldbuilding:** UXO clearance lag, dual-side legal accountability, grieving process.
- **Emotional Progression & Reactions:** Hollow quiet -> sharp ache -> steely insistence on honest reckoning.
- **Clues / Reader Attention Details:** Ties off `CLU-008`, `015`, `016`, `018`.
- **Character Development:** Grounds survival in accountability rather than victory laps.
- **Ending & Transition (`Ease Out`):** Now the uniforms yield the room to diplomats.
- **Contribution to Larger Story:** Prevents abrupt jump from battle to treaty ink.
- **Relative Length / Reading-Time Guidance:** Medium to substantial (~2,550 words · ~10–13 min).

#### Chapter 24: The Terms of Peace
- **Date / Day / Time / Location(s):** Tue–Fri, `2027-11-16` to `2027-11-19`, `09:00–18:30 OST`. **Calder Station Diplomatic Annex**.
- **POV & Characters Involved:** **Yuuka Kanzaki**, **Yuurei Shiraishi**, **Dep. Min. Tomasz Krelin**, **Yuumi Tachibana**, **Gen. Claire Montal**, **Meren** neutral observer (+ brief chilly corridor pass with **Yuunagi Shiraishi**).
- **Chapter Purpose:** Negotiate and sign the **imperfect Calder Interim Accord** — sovereignty, transit, buffer, face-saving politics, and accountability without utopian illusions.
- **Opening Situation (`Ease In`):** Long matte oak table inside Calder's annex; four days of bracketed text, tired translators, and lukewarm coffee.
- **Important Scenes & Progression (`Develop`):** (1) Hard bargaining: Draeven insists on continued commercial transit rights & zero public humiliation of its regular army; Selnor demands inviolable border monitoring & tribunal clauses. (2) **Brief corridor beat:** **Yuurei** and **Yuunagi** pass once carrying separate binders — courteous, distant, zero warmth, zero family link! (3) **Terms forged:** ceasefire, **4-km demilitarized Veycross strip** monitored by neutral Meren/Avenne observers, joint customs inspections at Redwater, contractor license ban. Behind closed doors, **Yuurei** confirms **Doren is quietly suspended/reassigned — NOT arrested** (realistic political compromise!). (4) **Fri `17:10 OST`**: signatures dry on the **Calder Interim Accord**. **Yuuka** & **Yuurei** share one razor-sharp quiet exchange across the table acknowledging they prevented disaster *this time*.
- **Key Character Interactions:** Yuuka–Yuurei (chess-grandmaster restraint without cheesy warmth); Yuuka–Yuumi (tired legal pride).
- **Plot Developments:** Immediate crisis resolved politically; **PM Halden** later survives a razor-thin no-confidence vote by pledging an early 2028 parliamentary commission.
- **Exposition / Worldbuilding:** Interim accords vs. permanent treaties (2014 Bramwell still expires 2029!).
- **Emotional Progression & Reactions:** Grinding diplomatic fatigue -> brittle relief -> honest clarity about fragile peace.
- **Clues / Reader Attention Details:** Unresolved Doren survival & 2029 treaty expiry remain natural geopolitical reality (never cheap hooks).
- **Character Development:** Completes Yuuka's and Yuurei's strategic arcs with mature restraint.
- **Ending & Transition (`Ease Out`):** Cameras flash briefly; outside, winter rain keeps falling across broken concrete and quiet villages.
- **Contribution to Larger Story:** Resolves Campaign I's political layer faithfully.
- **Relative Length / Reading-Time Guidance:** Substantial (~2,900 words · ~12–15 min).

#### Chapter 25: The Quiet Front
- **Date / Day / Time / Location(s):** Sun, `2027-12-12`, `07:45–16:30 OST`. **Multiple quiet vignettes** across Orthell: **Halveth**, **Alderstone**, **Mercy-North**, **Oakhaven**, **Radar Site 3**, **Bramwell**, **Pellford**, **Calder**, **Port Varenka**, **Kaldor**, **Port Talis Ferry**.
- **POV & Characters Involved:** **All 13 principals** in concise, grounded individual beats (plus **Moric**, **WO Taro**, **Marta Lind** returning home!). **ZERO forced group reunion!**
- **Chapter Purpose:** Deliver resonant emotional closure, record concrete post-campaign changes across the world, resolve every principal arc, and leave the wider universe naturally alive with **zero cliffhanger**.
- **Opening Situation (`Ease In`):** Cold pale winter sunlight breaking past clearing rain over the Ravelin Basin 69 days after Redwater.
- **Important Scenes & Progression (`Develop`):** Crisp, quiet montage vignettes woven smoothly by time of day: (1) **Yuuna** visiting **Moric** (cane/brace, dry grin) in Halveth Rehab, then watching temporary steel trusses rise beside Alderstone's scarred pier with **Brel's tag** tucked inside her pocket. (2) **Yuuri** stepping off quiet shift into clean morning air, hands steady. (3) **Yuunagi** tending winter seedlings outside Oakhaven's reopened clinic as **Marta** waves boarding a northbound bus home. (4) **Yuura** preflighting *Kite-7* beside recovering **Taro** (light deck duty, grip therapy). (5) **Yuusei** passing her headset to a rested relief officer and leaving the bunker to sleep. (6) **Yuume** catching a stray 400-credit discrepancy out of habit, faintly proud nobody froze. (7) **Yuumi** closing the clean Calder docket. (8) **Yuuki** & **Yuuko** archiving the final report (**Yuuki** rested after 14 hrs sleep following Nov 30 birthday; **Yuuko** leaving *one* line honestly marked `Low Confidence`). (9) **Yuuka** pouring hot tea and declining *one* non-urgent phone call before opening the 2028 commission binder. (10) **Yuusha** standing sober on *DVS Aldren*'s weather deck under Port Varenka lights, sealing an honest letter to a scared junior crewman's family. (11) **Yuurei** closing her leather archive in Kaldor, sliding `CLU-017`'s unverified caller-ID note into *pending review*. (12) **Langley** boarding the `15:40 OST` ferry west to **Meren**, sealed forensic drive in her canvas bag, tossing one dry line at a gull on the rail.
- **Key Character Interactions:** Brief intimate pairs only (Yuuna–Moric, Yuura–Taro, Yuuki–Yuuko, Yuunagi–Marta) — zero ensemble crowding!
- **Plot Developments:** Campaign I historical record locked; zero sudden explosion, zero "shadowy villain phone call," zero Campaign II teaser.
- **Exposition / Worldbuilding:** Subtle ordinary life resuming across Basin — freight moving slowly again across temporary lanes.
- **Emotional Progression & Reactions:** Earned stillness, quiet pride, lingering grief carried with grace, gentle humanity.
- **Clues / Reader Attention Details:** `CLU-017` & ROIC `Low Confidence` left naturally open as real institutional ambiguity.
- **Character Development:** Completes every arc organically without erasing scars.
- **Ending & Transition (`Ease Out`):** Ferry clears Port Talis breakwater into slate-blue winter water; the front is quiet. **END OF CAMPAIGN I.**
- **Contribution to Larger Story:** Satisfying complete closure while honoring the living world for potential future campaigns.
- **Relative Length / Reading-Time Guidance:** Medium to substantial (~2,450 words · ~10–12 min).

---

## 8. Chapter-Specific Production Notes (Pass 2 Execution Guidance)

- **`Ease In -> Develop -> Ease Out`:** Every chapter opens with concrete sensory/time/location grounding (e.g., `### 14:12 OST — Redwater Rail Gate`), lets dialogue & physical friction unfold without rush, and ends on a meaningful shift before jumping time/location.
- **Multi-Thread Chapters (Ch. 02, 04, 12, 18, 22, 25):** Use explicit `### HH:MM TZ — Location` headings and optional `---` breaks when jumping between echelons, keeping **one POV per scene**. In Ch. 18 (*The Long Night*) and Ch. 22 (*The Last Operation*), maintain strict spatial compass anchors (*south abutment*, *east valley*, *northwest of Port Talis*) so readers never lose orientation.
- **Parser Safety (`src/lib/reader/blocks.ts`):**
  - **Period-free speaker labels** (e.g., `**Capt Olin:**`, `**Dr Kest:**`, `**Lt Darek:**`, `**WO Taro:**`, `**Gen Montal:**`, `**Cmdr Korr:**`, `**PM Halden:**`, `**Dep Dir Savic:**`, `**Dep Min Krelin:**`, `**Min Sorel:**`, `**Cpl Brel:**`, `**Sgt Moric:**`, `**Sgt Maj Ryn:**`, `**Yuuna:**`, `**Langley:**`). **Never** `**Capt. Olin:**` or `**Dr. Kest:**` — periods break speaker-block detection!
  - Zero raw HTML, zero `javascript:`/`data:` URLs, zero em/en dashes inside prose or directive JSON.
  - Standalone italicized action beats (`*She folded the dispatch and set it beside the cooling cup.*`) used sparingly for physical rhythm.
- **Planned Immersive Directives (`fablefold-*`):**
  - `fablefold-scene`: Atmosphere cues (`overcast`, `rain`, `fog`, `thunderstorm`, `night`, `dawn`, `vignette`) synced to `0..100` `COMPANION_DATA.json` coordinates.
  - `fablefold-document`: Ch. 02 aspect-flip rail log snippet; Ch. 08 *Operation Stillwater* mandate summary card; Ch. 17 header comparison (`OST` vs `DST`); Ch. 24 *Calder Interim Accord* 5-article excerpt.
  - `fablefold-diagram`: Ch. 05 Alderstone/Veycross sketch; Ch. 14 Gulf of Oris EEZ/dark-tug geometry; Ch. 18 Highgate/Alderstone/Radar Site 3 pressure map; Ch. 22 Ravelin pontoon & Sable Gap extraction corridor.
- **`COMPANION_DATA.json` Leak Prevention:** Build strictly during Pass 2 from published chapter facts only; run `filterCompanionForChapter(data, N)` for `N = 1..25` in unit tests so *zero* locked names, future reveals, BRTS/Doren hidden links, or `CLUE_LEDGER.md` truths leak early!
- **Chapter Summaries:** Every chapter receives a neutral 3–5 bullet recap in `CHAPTER_SUMMARIES.json` referencing *that chapter alone*.

---

## 9. Important Clues & Continuity Details

Private ledger established in [`CLUE_LEDGER.md`](./CLUE_LEDGER.md) with **18 tracked entries (`CLU-001` through `CLU-018`)**:
- **Core Payoff Chains:** `CLU-001` + `002` + `003` + `005` + `008` + `009` + `013` + `014` + `015` + `016` converge honestly in Ch. 17–23.
- **Fair-Play Red Herrings & Incomplete Items:** `CLU-010` (apparent 4-brigade staging), `CLU-011` (dark vessel assumed minelayer), `CLU-009` (ROIC stall assumed cyber espionage) — every one is logically explained without cheating.
- **Deliberate Ambiguities (`intentionally-open` / `Low Confidence`):** ROIC executive foreknowledge (`CLU-016` partial) and the unrouted Ch. 22 verbal patrol-boat caller (`CLU-017`).
- **Epistemic Separation:** Reader knowledge vs. individual character knowledge vs. institutional knowledge vs. unestablished facts vs. speculative interpretations tracked separately inside `CLUE_LEDGER.md` §3.

---

## 10. Narrative, Scope & Technical Risks (Pass 1 Audit Findings)

| # | Category | Finding / Risk | Severity | Resolution / Recommendation |
|---|---|---|---|---|
| **R-01** | **Scope / Pacing Audit** | **Act V nominal share (15%):** At 75,000 words, 15% = ~11,250 w across Ch. 21–25 — which under-sizes two chapters marked **"Long"** (Ch. 21, 22) plus two "Medium to substantial" and one "Substantial" chapter. | Medium | **Resolved in plan:** Shift midpoint reference to **~80,000 words** (comfortably inside 65,000–85,000!) and rebalance acts gently to **14.4% / 19.0% / 23.1% / 24.0% / 19.5%** (Ch. 21 = 3,500 w, Ch. 22 = 4,200 w, Ch. 23–25 = 2,450–2,900 w). Creative Director may confirm in Pass 2. |
| **R-02** | **Repository / Path Convention** | Franchise directory requested is `story-workspace/universes/one-warfare/`, while Campaign I URL slug is `one-warfare-the-quiet-front` (Fablefold `universes/README.md` normally matches folder name = Supabase `stories.slug`). | Low (Technical) | Keep shared franchise files (`FRANCHISE_BIBLE.md`, `FRANCHISE_ROADMAP.md`) in `universes/one-warfare/`. During Pass 2 publishing, either: **(a)** map `universes/one-warfare/chapters/` to slug `one-warfare-the-quiet-front` in the publishing script, or **(b)** fork Campaign I chapters/metadata into `universes/one-warfare-the-quiet-front/` once Campaign II starts so multiple campaigns never collide inside one `chapters/` folder! *(Recommended before Campaign II!)* |
| **R-03** | **Parser Safety** | Military titles with periods (`**Capt. Olin:**`, `**Dr. Kest:**`, `**Maj. Reik:**`) **silently fail** `isPlausibleSpeakerName()` in `src/lib/reader/blocks.ts` because `/[.?!\n]/` rejects periods! | High (Technical) | Documented period-free tag convention (`**Capt Olin:**`, `**Dr Kest:**`, `**Sgt Moric:**`, etc.) in §8 and `STORY_BIBLE.md`. Must be enforced by automated unit test in Pass 2! |
| **R-04** | **Ensemble Overload** | 13 protagonists + 22 supporting characters risk name fatigue if introduced inside single crowded scenes. | Medium | Mitigated via strict scene-cast discipline (`Ch. 01`: 2 principals; `Ch. 02`: 3; `Ch. 03`: 1; `Ch. 04`: 2; `Ch. 05`: 1; `Ch. 06`: 1; `Ch. 07`: 2; `Ch. 08`: 2; max ~2–4 principals per scene even in Ch. 18 & 22!). |
| **R-05** | **Jargon Density** | Military, naval, legal, telecom, and SIGINT terminology can bog down non-specialist readers. | Medium | Mitigated by `MILITARY_REFERENCE.md` §2 anti-jargon rule (max 2 unfamiliar terms/paragraph, explained functionally in action). |
| **R-06** | **Time-Zone Continuity** | Mixing `OST` (UTC+2), `DST` (UTC+3), and `NST` (UTC+1) risks accidental 1-hour timestamp bugs. | Low-Med | Centralize every scene's local time + `OST` equivalent in `TIMELINE.md`; Ch. 17's `CLU-014` relies on exact arithmetic! |
| **R-07** | **Multi-Domain Climax Clarity** | Ch. 18 and Ch. 22 juggle 5–6 domains simultaneously; sloppy cuts can break geography. | Medium | Mandatory `### HH:MM TZ — Location` scene headings + paired `fablefold-diagram` tactical sketches! |
| **R-08** | **Character Differentiation / Shared Surnames** | Six paired surnames (`Kanzaki`, `Fujimoto`, `Minase`, `Tachibana`, `Kurose`, `Shiraishi`) could confuse readers into assuming siblings/cousins from other Fablefold stories. | Low-Med | Handle cleanly via distinct nationalities, jobs, zero kinship cues, and one brief natural context line where pairs overlap (*e.g.*, Yuumi & Yuuko at Calder noting common Avenne/Calder surname humorlessly once). |
| **R-09** | **No Actionable Real-World Harm Details** | Combat engineering (culvert/viaduct demo) and cyber-VLAN forensics must remain strictly fictional narrative descriptions. | High (Safety) | Explicit prohibition in `MILITARY_REFERENCE.md` §2: zero real demolition wiring recipes, explosive mixtures, or exploit code! |
| **R-10** | **Pre-existing Uncommitted Workspace Changes** | `git status` at start of Pass 1 showed 14 modified guideline/doc files (`CHANGELOG.md`, `story-workspace/production-guidelines/*`, etc.) unrelated to this task. | Info | Left strictly untouched — zero edits, reverts, or commits performed against them. |

---

## 11. Suggested Improvements (Non-Disruptive Pass 1 Refinements)

1. **Adopt the ~80,000-word Act V rebalance (R-01)** so Ch. 21 & Ch. 22 carry authentic "Long" operational weight and Ch. 23–25 aren't starved for breathing room.
2. **Add `one-warfare-the-quiet-front` folder split plan before Campaign II (R-02)** while keeping `FRANCHISE_BIBLE.md` & `FRANCHISE_ROADMAP.md` in `one-warfare/` as the permanent franchise hub.
3. **Include automated Pass 2 unit test** checking `parseChapterMarkdown` (zero raw HTML, zero rejected period-bearing speaker tags), `CHAPTER_SUMMARIES.json` completeness, and `filterCompanionForChapter` leak-freedom across `1..25`.
4. **Use one subtle human birth-date anchor** (Yuuka's unopened Oct 24 card in Ch. 14; Yuuki's Nov 30 muted ping referenced in Ch. 25) purely for grounded texture — zero party distraction!

---

## 12. Agreed Manuscript Scope & Reading Experience Plan

*(All figures below are **planning references only** — NEVER hard caps or floors!)*

- **Narrative Scale:** `multi-campaign` franchise opener (novel-length standalone campaign inside a three-campaign trilogy).
- **Estimated Total Word Count:** **65,000–85,000 words** (Pass 1 rebalanced midpoint: **~80,000 words**).
- **Estimated Total Reading Time:** **~4.3–7.1 hours** at 200–250 wpm (**~6.06 hours** at Fablefold's `220 wpm` estimator for 80,000 words; `5.33–6.67 hrs` across 200–250 wpm).
- **Chapter Count & Act Allocation:** **25 chapters across 5 acts.**

| Act | Chapters | Words (Midpoint Ref.) | % Share | Approx. Reading Time (`220 wpm`) | Per-Chapter Distribution |
|---|---|---:|---:|---:|---|
| **Act I — The Quiet Front** | Ch. 01–04 | `11,500` | `14.4%` | `~52 min` | Ch 01: 2,900 · Ch 02: 2,500 · Ch 03: 3,400 · Ch 04: 2,700 |
| **Act II — The First Response** | Ch. 05–09 | `15,200` | `19.0%` | `~69 min` | Ch 05: 3,300 · Ch 06: 2,600 · Ch 07: 3,100 · Ch 08: 3,100 · Ch 09: 3,100 |
| **Act III — The Line Breaks** | Ch. 10–15 | `18,500` | `23.1%` | `~84 min` | Ch 10: 3,000 · Ch 11: 2,550 · Ch 12: 3,450 · Ch 13: 2,900 · Ch 14: 3,700 · Ch 15: 2,900 |
| **Act IV — The Cost of War** | Ch. 16–20 | `19,200` | `24.0%` | `~87 min` | Ch 16: 3,350 · Ch 17: 3,450 · **Ch 18: 5,100** · Ch 19: 3,500 · Ch 20: 3,800 |
| **Act V — The Last Order** | Ch. 21–25 | `15,600` | `19.5%` | `~71 min` | **Ch 21: 3,500 · Ch 22: 4,200** · Ch 23: 2,550 · Ch 24: 2,900 · Ch 25: 2,450 |
| **TOTAL** | **25** | **`80,000`** | **`100.0%`** | **`~6.06 hrs`** | Range: `2,450–5,100` words (`~11–23 min`/chapter) |

- **Scope-vs-Outline Alignment Verdict:** **ALIGNED (after R-01 Act V pacing rebalance).** Scene counts, multi-thread chapters, tactical sequences, and quiet aftermath beats genuinely fill 65,000–85,000 words (~80,000 optimal midpoint) with zero artificial padding and zero mission-summary compression.

---

## 13. Long-Term Continuity & Franchise Plan

- **Campaign I Closure Confirmation:** **YES** — Highgate Pass is demilitarized, Iron Marker dismantled, ceasefire & 4-km monitoring strip signed, legal tribunal docket filed, and every principal character arc receives grounded emotional rest with **zero** forced cliffhanger.
- **Confirmed Continuation Plans (`PLANNED DEVELOPMENT` — Deferred, No Pass 1 Plans Authored):**
  - **Campaign II:** *ONE WARFARE: The Broken Shield* (coalition instability, new theatre, distinct conflict; preserves Campaign I end-state).
  - **Campaign III:** *ONE WARFARE: No Safe Horizon* (concluding trilogy campaign resolving accumulated consequences; **no fourth-campaign cliffhanger**).
  - **Prequels A–C (Optional):** *Before the Front*, *Shadow Protocol*, *First Deployment*.
  - **Spin-Offs A–E (Optional):** *Black Signal*, *Blue Watch*, *Dust and Iron*, *Lifeline*, *Broken Frequency*.
- **Speculative Future Opportunities (`SPECULATIVE OPPORTUNITY` — Not Canon Commitments):** Tracked strictly in `FRANCHISE_ROADMAP.md` §4 (`OPP-001`–`OPP-005`).
- **Universe-Level Continuity Records Maintained:**
  - `story-workspace/universes/one-warfare/FRANCHISE_BIBLE.md` (universe continuity index)
  - `story-workspace/universes/one-warfare/FRANCHISE_ROADMAP.md` (confirmed vs. speculative roadmap)
  - `STORY_METADATA.md`, `STORY_BIBLE.md`, `CHARACTERS.md`, `WORLDBUILDING.md`, `GEOGRAPHY_AND_ORGS.md`, `TIMELINE.md`, `CONTINUITY.md`, `CLUE_LEDGER.md`, `MILITARY_REFERENCE.md`, reserved `chapters/` directory.

---

## Final Pass 1 Internal Quality Audit Checklist

- **Narrative Audit:** Clear 5-act escalation & closure? **PASS** · Causal tactical/operational/strategic links? **PASS** · Non-monolith politics? **PASS** · All 13 principals meaningfully integrated without crowding? **PASS** · 22 supporting characters given distinct arcs & consequences? **PASS** · Civilian & domain diversity? **PASS**.
- **Scope Audit:** 25 distinct chapters realistically fill 65k–85k (~80k midpoint)? **PASS (with R-01 rebalance)**.
- **Franchise Audit:** Campaigns II & III distinct? **PASS** · Prequels/spin-offs optional? **PASS** · Confirmed vs. speculative strictly separated? **PASS** · Trilogy closure planned? **PASS**.
- **Technical & Canon Audit:** Repo-compliant filenames & reserved empty `chapters/`? **PASS** · Private docs separated from reader content? **PASS** · All 13 names & `she/her` verified (Yuusei female, Langley human)? **PASS** · Zero Sacred Timeline kinship leaks? **PASS** · Zero self-insert? **PASS** · Zero prior ONE WARFARE imports? **PASS** · Zero unrelated files touched? **PASS**.

**GATE STATUS: PASS 1 COMPLETE — AWAIT CREATIVE DIRECTOR REVIEW & PASS 2 AUTHORIZATION.**

---

<a id="doc-02"></a>

## [DOCUMENT 02 / 12] `STORY_METADATA.md`

**Source path:** `story-workspace/universes/one-warfare/STORY_METADATA.md`

---

---
title: "ONE WARFARE: The Quiet Front"
slug: "one-warfare-the-quiet-front"
publication_status: "draft"
completion_status: "ongoing"
canon_packs:
  - "yuu-household"
original_cast: true
cast_mode: "hybrid"
genres:
  - "Military Action"
  - "Geopolitical Thriller"
  - "Political Drama"
primary_genre: "Military / War"
secondary_genres:
  - "Action / Adventure"
  - "Mystery / Thriller"
slice_of_life_mode: "n/a"
tags:
  - "modern-military"
  - "geopolitical"
  - "multi-perspective"
  - "grounded-realism"
  - "intelligence"
  - "campaign-i"
cover_url: null
pov_and_tense: "Third-person limited, past tense (rotating perspectives)"
dialogue_style: "speaker-labeled"
planned_chapters: 25
narrative_scale: "multi-campaign"
estimated_word_count: "65000-85000"
estimated_reading_time: "~4.3-7.1 hours"
continuity_category: "AU"
continuity_track: "standalone-au"
continuation_intent: "new-au"
story_expansion_plan: "multi-season-campaign"
series_or_universe_id: "one-warfare"
langley_form: "human-au"
timeline_placement: "one-warfare-campaign-i-2027-oct-to-dec"
shared_continuity_with: []
---

## Reader Synopsis

Across the Ravelin Basin, a vital land-and-rail corridor links inland industry to the open waters of the Gulf of Oris. When a sudden security incident strains relations between the Republic of Selnor and the neighboring Draeven Union, competing assessments, domestic politics, and cautious international mandates pull a fragile region closer to open conflict. Told across rotating ground, air, maritime, medical, logistics, legal, diplomatic, and intelligence perspectives, *The Quiet Front* opens the *One Warfare* franchise with a grounded modern military campaign where every operational decision carries human and political consequences.

## Production Notes (Never Publish)

- **Workflow Stage:** Pass 1 — Production Planning Only (no manuscript chapters drafted, not published).
- **Franchise Directory vs. Story Slug:** Shared franchise assets live in `story-workspace/universes/one-warfare/`; Campaign I carries story slug `one-warfare-the-quiet-front` (see `STORY-PRODUCTION-PLAN.md` Section 10 for Pass 2 publishing path options).
- **Tone & Style:** Accessible Cinematic Novel Style; serious, grounded, tense, mature, politically nuanced, emotionally believable, occasionally wry through character voice.
- **Character Baseline:** All 13 established `yuu-household` names are adapted as independent adult human women (`she/her`), including **Yuusei Kurose** (explicitly female) and **Langley Verica** (`human-au`, no robotic/supernatural abilities). Zero inherited Sacred Timeline biological kinship, childhoods, or household ties; shared surnames do not indicate family. Zero self-insert characters.
- **Fresh-Start Confirmation:** Created entirely from scratch for this Pass 1 brief with zero references to prior ONE WARFARE drafts or artifacts.

---

<a id="doc-03"></a>

## [DOCUMENT 03 / 12] `FRANCHISE_BIBLE.md`

**Source path:** `story-workspace/universes/one-warfare/FRANCHISE_BIBLE.md`

---

# ONE WARFARE — Franchise Bible & Universe Continuity Index

> [!CAUTION]
> **STRICTLY PRIVATE PRODUCTION DOCUMENTATION — NEVER PUBLISH.**
> This document serves as the persistent universe-level continuity index (Fablefold `UNIVERSE_CONTINUITY.md` equivalent) for the **ONE WARFARE** franchise. Every future campaign, prequel, and spin-off MUST consult this file alongside completed campaign continuity records before drafting a Pass 1 production plan.

---

## 1. Franchise Identity

- **Franchise Title:** ONE WARFARE
- **Subtitle:** Modern Military Operations
- **Franchise Slug / Universe ID:** `one-warfare`
- **Continuity Classification:** `AU` — New Independent Alternate Universe (`standalone-au`)
- **Story Expansion Plan:** Level 6 — `multi-season-campaign` (three principal interconnected campaigns, supplemented by optional prequels and spin-offs)
- **Primary Genre:** Military Action / Military War (`genres/MILITARY_WAR.md`)
- **Secondary Genres:** Action / Adventure (`genres/ACTION_ADVENTURE.md`), Geopolitical / Intelligence Thriller (`genres/MYSTERY_THRILLER.md`), Political Drama
- **Narrative Format:** Multi-perspective modern military campaign (rotating third-person limited, past tense)
- **Technology Baseline:** Grounded near-contemporary military and civilian technology (2020s-equivalent)
- **Fresh-Start Status:** 100% original creative foundation established in Pass 1 (December 2026 production date). Zero imported concepts, plots, geographies, organizations, or timelines from prior drafts.
- **Sacred Timeline Isolation:** Zero overlap with Fukuoka / Yuu Household `SACRED-TIMELINE`. Canon pack `yuu-household` is used strictly read-only for character names, core behavioral baselines, and `she/her` pronouns.
- **Self-Insert Exclusion:** Edgi Axel, Axel Zeed, and any user-surrogate personas are permanently excluded.

### Core Franchise Principle
**The battlefield is larger than any individual protagonist.**

Military formations conduct operations off-page. Cabinets act on incomplete briefings. Intelligence services pursue institutional interests. Shipping insurers, port operators, NGOs, and ordinary families keep making decisions independent of the thirteen principal characters. None of the protagonists are the axis around which the world spins.

---

## 2. Fictional World Overview (Continent of Orthell)

**Orthell** is an original mid-latitude temperate continent bordered to the west and southwest by the **Gulf of Oris**. It is **not** a coded stand-in for any single real-world country or alliance; it blends realistic modern governance, international law, logistics, industrial supply chains, and maritime economics across original nations.

### Principal Time Zones
- **Orthell Standard Time (`OST`, UTC+2):** Republic of Selnor, Free Republic of Calder, Kingdom of Avenne, Maritime Commonwealth of Brey, Republic of Orrin, Federation of Toren, Canton of Meren (coastal/eastern Orthell baseline in autumn).
- **Republic of Nerris (`NST`, UTC+1):** Western island chain (one hour behind OST).
- **Draeven Western Time (`DST`, UTC+3):** Draeven Union Western Command, Port Varenka, Lomsk, and Ostrav (one hour ahead of OST). Federal capital Kaldor also runs on `DST` (UTC+3).

*Production Rule:* Every intelligence intercept, railway log, and diplomatic memo must track its explicit time-zone offset.

### Core Regional Theatre — The Ravelin Basin
A strategic trade corridor linking inland industrial valleys (Dalen Industrial Belt, eastern rail networks) along the **Ravelin River** and **Naros Corridor** to deepwater export berths on the **Gulf of Oris**, flanked to the north by the **Veycross Borderlands** and northeast by the rugged **Kestrel Highlands**. (Full coordinates, distances, and jurisdictions live in `GEOGRAPHY_AND_ORGS.md`.)

---

## 3. Principal Countries & Political Entities

| Entity | Type | Role in Franchise | Internal Complexity (No Monoliths) |
|---|---|---|---|
| **Republic of Selnor** | Parliamentary democratic republic (~9.4M pop.) | Central small state of Campaign I; guards the Naros Corridor & Port Talis. Associated Partner (not full member) of ASA under 2019 Halveth Protocol. | Coalition friction between cautious pragmatists, defense hawks, civil-liberty critics, and trade-dependent regions. |
| **Draeven Union** | Large regional federal power (~62M pop.) | Major northern industrial/military federation with historic transit treaty rights to Port Talis. | Three distinct internal blocs: Pragmatist Foreign Ministry, Institutional Western Command, and Nationalist/Industrial Security Council Hardliners. |
| **Kingdom of Avenne** | Constitutional monarchy (ASA member) | Diplomatic/legal anchor and seat of the Avenne Security Accord Secretariat. | Cautious parliamentary oversight; reluctant to approve offensive force beyond strict defensive mandates. |
| **Republic of Orrin** | Inland industrial republic (ASA member) | Key eastern logistics neighbor sharing Dalen rail & supply chains. | Strongly invested in keeping corridor trade flowing; sensitive to domestic procurement scandals. |
| **Maritime Commonwealth of Brey** | Coastal trading commonwealth (ASA member) | Contributes rotary-wing MEDEVAC/SAR aviation and littoral patrol vessels. | Focused on Gulf shipping insurance costs, fishing grounds, and aircrew safety. |
| **Free Republic of Calder** | Border republic south of Selnor (ASA member) | Hosts ASA Joint Intelligence Fusion Center (`Calder Station`); neutral-leaning summit venue. | Politically divided over displaced-person inflows and domestic fuel costs. |
| **Federation of Toren** | Wealthy southeastern federation (ASA member) | Supplies fuel credits, medical stock, and procurement funding. | Imposes strict national caveats prohibiting personnel/contractors in active front-line combat zones. |
| **Republic of Nerris** | Western island republic (ASA member) | Contributes SIGINT, EW monitoring, and maritime patrol specialists. | Prioritizes protecting offshore undersea cables; wary of ground entanglements. |
| **Canton of Meren** | Independent neutral confederation | Historically neutral state specializing in telecom arbitration, banking, and neutral treaty monitoring (home nationality of Langley Verica). | Refuses military alliance membership; preserves commercial and diplomatic neutrality. |

*(Additional non-member Orthell states exist beyond the Ravelin Basin—intentionally left `UNRESOLVED` for Campaign II/III geographic expansion.)*

---

## 4. Key International, Military & Non-State Organizations

- **Avenne Security Accord (ASA):** Six-member multinational defense pact (Avenne, Orrin, Brey, Calder, Toren, Nerris). Operates on unanimous mandate votes with nation-specific operational caveats.
- **Halveth Protocol (2019):** Grants Selnor Associated Security Partner status with ASA (consultations, intel sharing, crisis stabilization upon request) without Article-4 automatic mutual defense.
- **Treaty of Bramwell (2014):** Fifteen-year commercial transit treaty granting Draeven Union fixed-tariff rail and river access to Port Talis through 2029.
- **Ravelin–Oris Infrastructure Consortium (ROIC):** Multinational public-private infrastructure firm managing Naros Rail signaling, Dalen Substation Alpha fiber switching, and Talis Cable Landing Station.
- **Bastian Risk & Transit Services (BRTS):** Third-party private military/security contractor providing armed convoy escorts, cyber-maintenance relays, and logistics subcontracting.
- **Oris Watch Logistics:** Commercial maritime security and AIS/vessel monitoring firm protecting merchant shipping.
- **Veycross Autonomy Movement (VAM):** Regional borderland political group seeking trade autonomy and local representation; its small militant breakaway splinter is **Iron Marker**.
- **International Basin Relief (IBR):** Independent, strictly neutral humanitarian NGO operating under core humanitarian principles (humanity, neutrality, impartiality, independence).
- **Free Corridor Dispatch:** Independent investigative journalism outlet covering border communities, governance, and military accountability.
- **Black Barge Network:** Opportunistic, apolitical smuggling syndicate running untaxed cargo across the Sallow River marshes.

*(Full chains of command and unit orders of battle live in `GEOGRAPHY_AND_ORGS.md`.)*

---

## 5. Historical Chronology Summary (Pre-Campaign Anchor)

| Date / Period | Status | Event |
|---|---|---|
| `1992–1995` | `CONFIRMED CANON (AU Baseline)` | Post-realignment border treaties establish current Orthell borders and create the neutral Canton of Meren arbitration charter. (Exact war origins `UNRESOLVED` for potential Prequel A.) |
| `2001` | `CONFIRMED CANON (AU Baseline)` | Founding of the Avenne Security Accord (initially Avenne, Brey, Orrin, Toren; expanded with Calder in `2006` and Nerris in `2009`). |
| `2014-05-14` | `CONFIRMED CANON (AU Baseline)` | Signing of the **Treaty of Bramwell** (15-year Naros Corridor commercial transit agreement between Selnor and Draeven Union, expiring 2029). |
| `2019-09-18` | `CONFIRMED CANON (AU Baseline)` | Signing of the **Halveth Protocol** giving Selnor Associated Security Partner status with ASA. |
| `2023–2024` | `CONFIRMED CANON (AU Baseline)` | Draeven industrial slowdown strengthens nationalist bloc inside Kaldor's Security Council; early Veycross customs disputes emerge. (Specific incidents `UNRESOLVED` for Prequel A / Prequel B.) |
| `2025-11`–`2026-10` | `CONFIRMED CANON (AU Baseline)` | ROIC installs upgraded rail signaling and subsea telemetry across Dalen Substation Alpha, Redwater Rail Gate, and Talis Cable Landing Station using an unpatched legacy maintenance relay procured via a BRTS-linked subcontractor. |
| `2027-10-04`–`2027-12-12` | `PLANNED CAMPAIGN I` | **Campaign I — *ONE WARFARE: The Quiet Front*** (detailed ledger in `TIMELINE.md`; becomes `CONFIRMED CANON` only after Pass 2 manuscript completion & approval). |
| `2028+` | `UNRESOLVED` | Inter-campaign developments, Campaign II theatre & date, Campaign III theatre & date. |

---

## 6. Thirteen Principal Characters (Master AU Roster)

All thirteen are **independent adult human women (`she/her`)**. **Zero biological family ties, zero shared childhoods, zero household living arrangements, zero inherited Sacred Timeline relationships.** Shared surnames indicate common regional surnames only.

| # | Name | Age (`Oct 2027`) | Nationality | Organization / Branch | Role / Assignment | Primary Domain |
|---|---|---|---|---|---|---|
| 01 | **Yuuna Kanzaki** | 31 | Republic of Selnor | Selnor Army (2nd Mech. Brigade) | Captain, Combat Engineer Company CO | Frontline engineering |
| 02 | **Yuuri Fujimoto** | 30 | Republic of Selnor | Selnor Army Medical Corps | Captain (Dr.), Surgeon, Role 2 "Mercy-North" | Military medicine |
| 03 | **Yuuka Kanzaki** | 38 *(39 Oct 24)* | Republic of Selnor | National Security Secretariat | Senior National Security Adviser | Political / strategic |
| 04 | **Yuuki Fujimoto** | 27 *(28 Nov 30)* | Republic of Nerris (ASA) | Nerris SIGINT Directorate (det. Calder) | Senior Signals Intelligence Analyst | SIGINT / EW analysis |
| 05 | **Yuura Minase** | 28 | Commonwealth of Brey (ASA) | Brey Air Corps (No. 4 Joint Rotary Det.) | Flight Lieutenant, Helicopter Pilot (`Kite-7`) | Aviation / MEDEVAC |
| 06 | **Yuume Minase** | 31 | Republic of Orrin (ASA) | Orrin Logistics Directorate (det. Pellford) | Captain / Procurement & Logistics Officer | Logistics / contracting |
| 07 | **Yuumi Tachibana** | 33 | Kingdom of Avenne (ASA) | Avenne Judge Advocate Corps (det. ASA HQ) | Major, Military Legal Adviser (IHL / ROE) | Operational law |
| 08 | **Yuusei Kurose** | 30 | Republic of Selnor | Selnor Air-Defense Command | Captain, Sector North Air-Defense Ops Officer | Air defense / C2 |
| 09 | **Yuuko Tachibana** | 29 | Free Republic of Calder (ASA) | ASA Joint Intelligence Fusion Center | Senior Joint Intelligence Analyst | All-source fusion |
| 10 | **Yuusha Kurose** | 29 | Draeven Union | Draeven Union Navy (Western Fleet) | Lieutenant (Senior), Ops Officer, *DVS Aldren* | Surface naval ops |
| 11 | **Yuurei Shiraishi** | 37 | Draeven Union | Draeven Ministry of Foreign Affairs | Senior Diplomatic Intelligence Liaison | Diplomacy / intel |
| 12 | **Yuunagi Shiraishi** | 29 | Republic of Selnor | Selnor Army Civil-Affairs Directorate | Captain, Civil-Affairs & Humanitarian Liaison | Civilian protection |
| 13 | **Langley Verica** | 30 | Canton of Meren (neutral) | Teraline Forensics (accredited contractor) | Lead Communications-Forensics Specialist | Telecom forensics (human) |

*(Full biographies, personality adaptations, flaws, speaking styles, and recurring supporting cast live in `CHARACTERS.md`.)*

---

## 7. Technology Baseline & Realism Boundaries

- **Infantry & Armor:** Modern 5.56mm/7.62mm small arms, shoulder-fired anti-armor launchers, wheeled/tracked IFVs, main battle tanks with thermal optics, towed/SP 155mm artillery, smoke obscuration. No powered exoskeletons, railguns, or sci-fi shields.
- **Engineering:** Tactical armored bridge-layers, pontoon ferry sections, cratering/demolition charges, trenching dozers, field electrical generators, culvert inspection sensors.
- **Aviation:** Medium twin-engine utility/MEDEVAC helicopters (hoist, NVG, weather radar, limited anti-ice), tactical turboprop transports, multirole fighters flying air-policing CAPs, small commercial/military quadcopter and fixed-wing reconnaissance UAVs.
- **Air Defense:** Ground-based medium-range SAM batteries, mobile SHORAD, MANPADS, networked S-band/L-band surveillance radars vulnerable to highland terrain masking and clutter.
- **Naval:** Modern multi-mission frigates (~4,500 tons), littoral patrol corvettes, fast attack/patrol craft, fleet oilers, diesel-electric patrol submarines (background asset in Gulf of Oris—not superweapons), commercial AIS/radar transponders.
- **Intel / Cyber / Comms:** UHF/VHF tactical radios (line-of-sight issues in mountain gaps), satellite uplinks, commercial subsea/terrestrial fiber trunks, packet-level VLAN telemetry, industrial control breakers, commercial burst-radio transceivers, electronic jamming/spoofing of GPS and radar returns. Zero magic "enhance-and-hack-anything-in-five-seconds" tropes.

---

## 8. Military Terminology Baseline (Anti-Jargon Standard)

Manuscript prose introduces terms **one beat at a time in action**. Avoid acronym walls. Standard readable labels used across the franchise:
- `ASA` — Avenne Security Accord ("the Accord" in dialogue after first intro).
- `ROE` — Rules of engagement.
- `IHL` — International humanitarian law ("the laws of war").
- `MEDEVAC` — Medical evacuation.
- `Role 1 / Role 2 / Role 3` — Forward aid post / surgical field hospital / theatre hospital.
- `MASCAL` — Mass-casualty surge.
- `AIS` — Commercial ship-tracking transponder.
- `VLAN` — Isolated virtual lane inside a fiber-optic network.
- `SIGINT` — Signals intelligence (intercepted radios/data).
- `CMCoord` — Civil-military humanitarian coordination.
- `OST` / `DST` — Orthell Standard Time (UTC+2) / Draeven Western Time (UTC+3).

*(Detailed real-world reference vs. fictional adaptation notes live in `MILITARY_REFERENCE.md`.)*

---

## 9. Campaign & Expansion Overview (Internal)

### Campaign I — *ONE WARFARE: The Quiet Front* (`one-warfare-the-quiet-front`)
- **Status:** Pass 1 Production Plan complete; awaiting Creative Director review.
- **Internal Premise & Resolution Summary:** Grey-zone border pressure (*Operation Pale Gate*) initiated by Draeven hardliner Deputy Secretary Ivar Doren collides with a corner-cutting unpatched ROIC/BRTS maintenance relay, triggering the Oct 4, 2027 Redwater Rail Gate derailment. Misread intelligence, domestic political fear, and contractor negligence escalate the Ravelin Basin into limited multinational stabilization (*Operation Stillwater*) and severe Nov 1–2 highland/viaduct combat (*The Long Night*). Forensic telemetry, SIGINT drift correlation, and diplomatic back-channels converge to isolate the militant splinter without triggering full interstate war, culminating in *Operation Quiet Anchor* (Nov 9–10) and the imperfect **Calder Interim Accord** (Nov 16–19, 2027).

### Campaign II — *ONE WARFARE: The Broken Shield* *(Direction Established; Blueprint Deferred)*
- Post-Campaign I alliance strain shifts focus to a **distinct geographical theatre** outside the Ravelin Basin. Detailed plot, antagonists, and chapter outline intentionally deferred until Campaign I is completed and approved.

### Campaign III — *ONE WARFARE: No Safe Horizon* *(Direction Established; Blueprint Deferred)*
- Concluding campaign of the initial three-campaign arc confronting accumulated institutional, political, and military consequences where military superiority alone cannot force a political solution. Must deliver complete closure with **no mandatory fourth-campaign cliffhanger**.

### Prequel & Spin-Off Collection
- **Prequels (3 conceptual):** *Before the Front*, *Shadow Protocol*, *First Deployment*.
- **Spin-offs (5 conceptual):** *Black Signal* (Intel), *Blue Watch* (Naval), *Dust and Iron* (Ground), *Lifeline* (Medical/Humanitarian), *Broken Frequency* (EW/Comms).
- All prequels and spin-offs are **optional independent stories** with full internal resolution. (Structured entries live in `FRANCHISE_ROADMAP.md`.)

---

## 10. Confirmed vs. Speculative Continuity Rules

Every entry in ONE WARFARE production documentation MUST carry one of three tags:
1. **`CONFIRMED CANON`:** Facts established in approved/published stories or ratified franchise foundation rules (e.g., 13 character human-AU rules, Orthell geography, core entities, 2014 Bramwell Treaty, 2019 Halveth Protocol).
2. **`PLANNED DEVELOPMENT`:** Explicitly approved franchise direction (Campaign I Pass 1, Campaign II/III directional slots, Prequels A–C, Spin-offs A–E). Not yet canon plot events until scripted and approved.
3. **`SPECULATIVE OPPORTUNITY`:** Optional future ideas (other Orthell continents/nations, unvisited units, future spin-offs, independent character novels). **Never** binding canon, **never** forced sequel hooks.

---

## 11. Rules for Creating Future Installments

When commissioning Campaign II, Campaign III, any prequel, or any spin-off:
1. **Read First:** `FRANCHISE_BIBLE.md`, `FRANCHISE_ROADMAP.md`, `CONTINUITY.md`, `TIMELINE.md`, `CLUE_LEDGER.md`, and **all published preceding manuscripts**.
2. **Verify Canonical State:** Check surviving/injured/reassigned characters, damaged infrastructure (e.g., Alderstone Viaduct status), treaty statuses (e.g., Calder Interim Accord expiration/reviews), faction standings (e.g., Doren's reassignment vs. Pragmatists), and corporate/legal outcomes (ROIC, BRTS).
3. **Never Contradict Hard Continuity:** Preserve casualties, physical scars, dates, and political consequences. Do not resurrect killed characters or erase treaties off-screen.
4. **Separate Drafting Gates:** Always execute a fresh **Pass 1 Production Plan -> Creative Director Review -> Pass 2 Authorization** cycle before writing a single manuscript line.
5. **No Mandatory Ensemble Cram:** Only include the characters from the 13 who genuinely belong in that installment's theatre and story.
6. **Respect `UNRESOLVED` Flags:** Never invent permanent historical origins silently during unrelated installments; document unresolved questions explicitly.

---

<a id="doc-04"></a>

## [DOCUMENT 04 / 12] `FRANCHISE_ROADMAP.md`

**Source path:** `story-workspace/universes/one-warfare/FRANCHISE_ROADMAP.md`

---

# ONE WARFARE — Franchise Roadmap

> [!CAUTION]
> **PRIVATE PRODUCTION DOCUMENTATION — DO NOT DISCLOSE INTERNAL DEPENDENCIES OR FUTURE PLOT CONCEPTS BEYOND APPROVED HIGH-LEVEL TITLES TO A SPOILER-BLIND READER.**

This roadmap tracks **confirmed franchise direction** strictly separated from **speculative future opportunities**. Detailed blueprints and Pass 1 production plans are **NOT** authored for deferred projects here.

---

## 1. Confirmed Franchise Architecture — Principal Campaigns (`PLANNED DEVELOPMENT`)

### Campaign I — *ONE WARFARE: The Quiet Front*
- **Project Type:** Main Campaign (Trilogy / Three-Campaign Opener)
- **Working Slug:** `one-warfare-the-quiet-front`
- **Chronological Position:** `2027-10-04` to `2027-12-12` (Autumn 2027)
- **General Premise:** A regional geopolitical crisis develops around the Naros Corridor in the Ravelin Basin, escalating through security incidents, competing intelligence assessments, domestic politics, and limited multinational stabilization into sustained confrontation before reaching a grounded political settlement.
- **Intended Genre & Atmosphere:** Military Action / War (primary), Geopolitical Thriller, Political Drama, Intelligence Thriller. Tense, serious, mature, politically nuanced, grounded.
- **Narrative Identity:** Opening campaign introducing Orthell, the core institutions, the thirteen principal women, multi-domain warfare, and the principle that individual operations occur inside a far larger geopolitical world.
- **Potential Recurring Characters:** All 13 principal characters + Campaign I supporting cast.
- **Relevant Organizations:** Republic of Selnor, Draeven Union, Avenne Security Accord (6 members), Canton of Meren, ROIC, BRTS, VAM / Iron Marker, IBR, Black Barge Network, *Free Corridor Dispatch*.
- **Dependencies on Earlier Campaigns:** None (entry point of franchise).
- **What It Must Preserve:** All baseline character rules (human AU, `she/her`, independent people, Langley human, Yuusei female) and core Orthell world foundation.
- **What It Must Not Assume:** Any pre-existing prior ONE WARFARE drafts; Sacred Timeline kinship/household ties.
- **Current Production Status:** **Pass 1 Complete — Awaiting Creative Director Review** (`STORY-PRODUCTION-PLAN.md`).

### Campaign II — *ONE WARFARE: The Broken Shield*
- **Project Type:** Main Campaign (Second of Three)
- **Working Slug:** `one-warfare-the-broken-shield` *(provisional)*
- **Chronological Position:** `UNRESOLVED` (post-Campaign I; tentatively `2028–2030` window, pending Campaign II blueprint)
- **General Premise:** Post-Campaign I consequences reshape regional security arrangements. Alliance cohesion fractures under competing national commitments, political pressure, and new strategic vulnerabilities, triggering a distinct crisis in a different geographical theatre.
- **Intended Genre & Atmosphere:** Military Action / War, Coalition Political Drama, Maritime/Air-Heavy Geopolitical Thriller. Broader strategic friction, institutional strain, alliance mistrust.
- **Narrative Identity:** Must **not** replay Campaign I on a bigger map. Emphasizes coalition instability, air/naval power, political accountability, and divergent national interests rather than a borderland rail corridor.
- **Potential Recurring Characters:** Subset of returning Campaign I protagonists (some in elevated/advisory or supporting roles, some absent) **plus new national protagonists**. Exact roster `UNRESOLVED`.
- **Relevant Organizations:** Avenne Security Accord (strained), Draeven Union, additional non-Ravelin Orthell states (`UNRESOLVED`), maritime/air commands, new intelligence services.
- **Dependencies on Earlier Campaigns:** Campaign I end-state (`CONTINUITY.md` §5): Calder Interim Accord terms, Alderstone Viaduct reconstruction status, BRTS ban / ROIC receivership, Doren's political fate/reassignment, Selnor 2028 parliamentary commission, surviving vs. fallen/injured personnel.
- **What It Must Preserve:** Historical casualties, injuries, treaty outcomes, institutional credibility shifts, and character growth earned in Campaign I.
- **What It Must Not Assume:** That all 13 characters return in identical ranks/locations, that ASA remains unified, or that Campaign I settled Draeven's internal factional divide permanently.
- **Current Production Status:** **Deferred — Direction Established Only** (no blueprint, outline, or Pass 1 plan authorized).

### Campaign III — *ONE WARFARE: No Safe Horizon*
- **Project Type:** Main Campaign (Concluding Campaign of Initial Three-Campaign Arc)
- **Working Slug:** `one-warfare-no-safe-horizon` *(provisional)*
- **Chronological Position:** `UNRESOLVED` (post-Campaign II)
- **General Premise:** The accumulated geopolitical, institutional, and human consequences of Campaigns I and II produce an international security environment where military superiority alone cannot guarantee a favorable political outcome.
- **Intended Genre & Atmosphere:** Military Action / War, Strategic Political Drama, Intelligence Accountability Thriller. Sober, weighty, conclusive.
- **Narrative Identity:** Brings together established organizations, surviving returning figures, and new protagonists to resolve the three-campaign strategic storyline with meaningful closure. **No manufactured fourth-campaign cliffhanger.**
- **Potential Recurring Characters:** Selected surviving arcs from Campaigns I & II plus Campaign III new leads (`UNRESOLVED`).
- **Relevant Organizations:** Major Orthell alliances, governments, intelligence oversight bodies, international legal tribunals, humanitarian coalitions.
- **Dependencies on Earlier Campaigns:** Verified end-states of **both** Campaign I and Campaign II.
- **What It Must Preserve:** Every historical consequence, sacrifice, treaty shift, and institutional scar across Campaigns I–II.
- **What It Must Not Assume:** Clean moral binaries, bloodless technical fixes, or forced reunion of all original characters.
- **Current Production Status:** **Deferred — Direction Established Only**.

---

## 2. Prequel Collection (Optional Independent Stories — `PLANNED DEVELOPMENT`)

Prequels deepen the world without becoming mandatory reading before Campaign I.

### Prequel A — *ONE WARFARE: Before the Front*
- **Project Type:** Prequel
- **Working Slug:** `one-warfare-before-the-front` *(provisional)*
- **Chronological Position:** `UNRESOLVED` pre-2027 (likely spanning `2012–2024`, framing Bramwell Treaty / Halveth Protocol era)
- **General Premise:** Political and military history preceding Campaign I: earlier regional disputes, alliance formation, historical diplomatic agreements, military modernization, and early careers of senior leaders.
- **Intended Genre & Atmosphere:** Political / Diplomatic Drama with limited Military History realism.
- **Narrative Identity:** Historical foundation story showing how well-intentioned compromises harden into future flashpoints.
- **Potential Recurring Characters:** Younger Yuuka Kanzaki, Yuurei Shiraishi, PM Martin Halden, Rear Adm. Viktor Halen, Deputy Minister Tomasz Krelin, Ivar Doren (subset only; exact cast `UNRESOLVED`).
- **Relevant Organizations:** Selnor Foreign/Defense Ministries, Draeven Security Council & Foreign Ministry, early ASA Secretariat.
- **Dependencies on Earlier Campaigns:** Must align with Campaign I historical dates (`2014` Treaty of Bramwell, `2019` Halveth Protocol, `2001/2006/2009` ASA founding/expansion).
- **What It Must Preserve:** The established pre-2027 treaty timeline and character ages (`CHARACTERS.md`).
- **What It Must Not Assume:** That all 13 characters knew each other or existed in the same theatre before 2027.
- **Current Production Status:** **Conceptual Direction Approved — Deferred**.

### Prequel B — *ONE WARFARE: Shadow Protocol*
- **Project Type:** Prequel
- **Working Slug:** `one-warfare-shadow-protocol` *(provisional)*
- **Chronological Position:** `UNRESOLVED` pre-2027 (likely `2022–2026`)
- **General Premise:** Intelligence-agency rivalries, counterintelligence cases, institutional conflicts, historical espionage failures, and covert political maneuvering preceding the Ravelin crisis.
- **Intended Genre & Atmosphere:** Intelligence Thriller, Cold-Toned Espionage Drama.
- **Narrative Identity:** Quiet, cerebral, morally murky institutional story—distinct from battlefield action.
- **Potential Recurring Characters:** Yuurei Shiraishi, Yuuki Fujimoto, Yuuko Tachibana, or Langley Verica (selective subset only; new intelligence leads welcomed).
- **Relevant Organizations:** Nerris SIGINT Directorate, Calder Station fusion cell, Draeven intelligence desks, independent telecom auditors.
- **Dependencies on Earlier Campaigns:** Must not contradict what characters know (or *don't* know) on Oct 4, 2027 (`CLUE_LEDGER.md`!).
- **What It Must Preserve:** Campaign I intelligence blind spots (e.g., nobody knew Doren's exact Oct 4 channel beforehand).
- **What It Must Not Assume:** That Campaign I protagonists worked together closely before Oct 2027.
- **Current Production Status:** **Conceptual Direction Approved — Deferred**.

### Prequel C — *ONE WARFARE: First Deployment*
- **Project Type:** Prequel
- **Working Slug:** `one-warfare-first-deployment` *(provisional)*
- **Chronological Position:** `UNRESOLVED` pre-2027 (likely `2017–2023`, variable per selected lead)
- **General Premise:** Early military assignments, training culture, operational mistakes, and formative rivalries of selected characters before their Campaign I ranks.
- **Intended Genre & Atmosphere:** Coming-of-Age Military Drama / Small-Unit Realism.
- **Narrative Identity:** Intimate character-study prequel with standalone narrative resolution.
- **Potential Recurring Characters:** Selective subset (e.g., Yuuna Kanzaki's sapper platoon, Yuura Minase's rescue flight school, Yuusha Kurose's junior officer cruise, or Yuusei Kurose's first radar watch). Do **not** force all 13.
- **Relevant Organizations:** National academies, early unit assignments (`UNRESOLVED` until planned).
- **Dependencies on Earlier Campaigns:** Character birth dates, nationalities, and baseline career trajectories (`CHARACTERS.md`).
- **What It Must Preserve:** Established trauma/personality quirks as earned traits without turning every quirk into a tragic gimmick.
- **What It Must Not Assume:** Inherited Sacred Timeline childhoods or biological kinship.
- **Current Production Status:** **Conceptual Direction Approved — Deferred**.

---

## 3. Spin-Off Collection (Optional Independent Stories — `PLANNED DEVELOPMENT`)

### Spin-Off A — *ONE WARFARE: Black Signal*
- **Project Type:** Spin-Off | **Focus:** Intelligence & counterintelligence
- **Chronological Position:** `UNRESOLVED` (parallel to or post-Campaign I)
- **General Premise:** HUMINT networks, COMINT reliability, political investigations, counterintelligence operations, and the gap between raw intelligence and actionable truth.
- **Intended Genre & Atmosphere:** Espionage / Intelligence Thriller.
- **Narrative Identity:** Slow-burn analytical tension and institutional paranoia.
- **Potential Recurring Characters:** Yuuki Fujimoto, Yuuko Tachibana, Yuurei Shiraishi, or entirely new case officers.
- **Relevant Organizations:** Nerris SIGINT, ASA Fusion Center, Draeven diplomatic/intelligence desks, Meren arbitration contacts.
- **Dependencies:** Consistent with `TIMELINE.md` & `CLUE_LEDGER.md` knowledge states if set during 2027.
- **Must Preserve / Must Not Assume:** Keep ICD-203-style uncertainty realistic; no omniscient spy tech.
- **Current Production Status:** **Conceptual Direction Approved — Deferred**.

### Spin-Off B — *ONE WARFARE: Blue Watch*
- **Project Type:** Spin-Off | **Focus:** Naval & maritime military operations
- **Chronological Position:** `UNRESOLVED` (parallel to Campaign I, inter-campaign, or Campaign II era)
- **General Premise:** Surface fleet deployments, submarine crews, maritime law disputes, naval aviation, commercial shipping protection, and life at sea.
- **Intended Genre & Atmosphere:** Naval Thriller / Maritime Operational Drama.
- **Narrative Identity:** Claustrophobic watchstanding, radar ambiguity, sea-state tension, UNCLOS legal pressure.
- **Potential Recurring Characters:** Yuusha Kurose, Captain Marek Olin, Commander Ilse Korr, Commander Peter Harren, Oris Watch crews, or new naval leads.
- **Relevant Organizations:** Draeven Western Fleet, Brey Navy, Avenne Navy, Oris Watch Logistics.
- **Dependencies:** Consistent with *DVS Aldren* status and Gulf of Oris geography (`GEOGRAPHY_AND_ORGS.md`).
- **Must Preserve / Must Not Assume:** Keep opposing-side personnel human and believable; preserve legal zone distinctions.
- **Current Production Status:** **Conceptual Direction Approved — Deferred**.

### Spin-Off C — *ONE WARFARE: Dust and Iron*
- **Project Type:** Spin-Off | **Focus:** Conventional ground warfare
- **Chronological Position:** `UNRESOLVED`
- **General Premise:** Frontline infantry, mechanized/armored units, combat engineers, logistics convoys, mud, maintenance breakdowns, and soldier camaraderie.
- **Intended Genre & Atmosphere:** Gritty Ground-War Military Drama / Action.
- **Narrative Identity:** Boot-level immediacy—smaller strategic aperture than the main campaigns, deeper squad intimacy.
- **Potential Recurring Characters:** Yuuna Kanzaki, Lt. Owen Darek, Sgt. Dana Moric *(respecting Ch. 18 injury status if post-Campaign I!)*, or new formations.
- **Relevant Organizations:** Selnor 2nd Mechanized Brigade, Orrin mechanized reserves, combat engineer regiments.
- **Dependencies:** Must strictly respect Cpl. Lukas Brel's death and Sgt. Dana Moric's leg injury if set after Nov 1, 2027.
- **Must Preserve / Must Not Assume:** No invincible squads; attrition, fuel, and fatigue matter.
- **Current Production Status:** **Conceptual Direction Approved — Deferred**.

### Spin-Off D — *ONE WARFARE: Lifeline*
- **Project Type:** Spin-Off | **Focus:** Military medicine & humanitarian operations
- **Chronological Position:** `UNRESOLVED`
- **General Premise:** Military surgeons, combat medics, field hospitals, MEDEVAC aircrew, triage ethics, displaced-civilian medical emergencies, and NGO/military coordination.
- **Intended Genre & Atmosphere:** Medical / Humanitarian Drama under Conflict Pressure.
- **Narrative Identity:** Emotional gravity without combat fetishization; tension lives in minutes, blood supply, and neutrality lines.
- **Potential Recurring Characters:** Yuuri Fujimoto, Dr. Nadia Kest, Yuura Minase, WO Benji Taro *(respecting Ch. 15 forearm injury recovery!)*, Yuunagi Shiraishi, Dr. Sabine Holt.
- **Relevant Organizations:** Role 2 "Mercy-North", Brey No. 4 Joint Rotary Det., IBR, Selnor Civil-Affairs.
- **Dependencies:** Preserves Role 1–4 medical realism and Ch. 15/18 casualties (e.g., Sgt. Maj. Kaleb Ryn).
- **Must Preserve / Must Not Assume:** Avoid miracle cures or instant trauma recovery.
- **Current Production Status:** **Conceptual Direction Approved — Deferred**.

### Spin-Off E — *ONE WARFARE: Broken Frequency*
- **Project Type:** Spin-Off | **Focus:** Electronic warfare, communications & technical intelligence
- **Chronological Position:** `UNRESOLVED`
- **General Premise:** EW specialists, radio/radar spoofing, subsea cable security, industrial control disruption, and the entanglement of military ops with civilian infrastructure.
- **Intended Genre & Atmosphere:** Technical / Cyber-Infrastructure Thriller.
- **Narrative Identity:** Grounded signals & infrastructure realism—zero Hollywood glowing-matrix hacking.
- **Potential Recurring Characters:** Langley Verica, Yuuki Fujimoto, Yuusei Kurose, or new EW/telecom engineers.
- **Relevant Organizations:** Teraline Forensics (Meren), Nerris SIGINT, Selnor Air-Defense Command, ROIC / post-receivership telecom operators.
- **Dependencies:** Consistent with Langley's strictly human status and Campaign I telecom findings if set post-2027.
- **Must Preserve / Must Not Assume:** Langley remains human with zero sci-fi tools or espionage omnipotence.
- **Current Production Status:** **Conceptual Direction Approved — Deferred**.

---

## 4. Uncommitted Future Opportunities (`SPECULATIVE OPPORTUNITY` — Not Canon Commitments)

*(Recorded privately to preserve optional creative headroom; **none** of these are mandatory future stories.)*

- **`OPP-001` — Additional Campaigns Beyond III:** Post-trilogy eras on Orthell exploring unrelated regions or a new generation of personnel.
- **`OPP-002` — Country-Specific Standalone Novels:** Stories centered solely inside the Canton of Meren, Federation of Toren, Republic of Nerris, or Draeven Union's far eastern provinces.
- **`OPP-003` — Non-State / Investigative Novels:** A standalone *Free Corridor Dispatch* journalism drama following Lina Teren, or a maritime-insurance/private-security story around Oris Watch Logistics.
- **`OPP-004` — Character-Focused Novels:** Independent personal novellas for Yuumi Tachibana (international tribunal prosecution) or Yuume Minase (post-war procurement anti-corruption audit).
- **`OPP-005` — Unexplored Orthell Theatres:** Maritime straits, arid southern plateau states, or northern industrial archipelagos referenced only as off-map shipping destinations in Campaign I.

---

<a id="doc-05"></a>

## [DOCUMENT 05 / 12] `STORY_BIBLE.md`

**Source path:** `story-workspace/universes/one-warfare/STORY_BIBLE.md`

---

# ONE WARFARE: The Quiet Front — Story Bible (Campaign I)

> [!CAUTION]
> **STRICTLY PRIVATE PRODUCTION DOCUMENTATION — NEVER PUBLISH.**

---

## 1. Story Identification & Classification

- **Title:** ONE WARFARE: The Quiet Front
- **Campaign I Slug:** `one-warfare-the-quiet-front`
- **Franchise / Series ID:** `one-warfare`
- **Continuity Category:** `AU` (`standalone-au` / New Independent AU)
- **Story Expansion Plan:** Level 6 — `multi-season-campaign` (Campaign I of three interconnected principal campaigns, with complete campaign-level closure!)
- **Canon Pack:** `yuu-household` (read-only reference for names, core behavioral baselines, and `she/her` pronouns)
- **Cast Mode:** `hybrid` (13 adapted Yuu Household leads + 22 original recurring supporting characters)
- **Langley Form:** `human-au` (strictly human woman; zero android/cybernetic/supernatural traits)
- **Primary Genre:** Military / War (`genres/MILITARY_WAR.md`)
- **Secondary Genres:** Action / Adventure (`genres/ACTION_ADVENTURE.md`), Mystery / Thriller (`genres/MYSTERY_THRILLER.md`), plus Political Drama
- **POV & Tense:** Third-person limited, past tense (deliberate rotating perspectives across scenes/chapters)
- **Dialogue Style:** `speaker-labeled` (**Parser rule:** period-free speaker labels, max 5 words / 48 chars, e.g., `**Yuuna:**`, `**Langley:**`, `**Capt Olin:**`, `**Dr Kest:**` — zero periods!)
- **Timeline Window:** Monday, `2027-10-04` to Sunday, `2027-12-12` (69 calendar days; autumn into early winter)
- **Narrative Scope Reference:** 25 chapters, ~65,000–85,000 words (~80,000 midpoint after Pass 1 Act V pacing balance; ~4.3–7.1 hours reading time at 200–250 wpm; estimates only, **never** hard caps).

---

## 2. Premise, Theme & Narrative Intention

### Internal Premise
In October 2027, an automated rail-signal spoof and border-checkpoint ambush derail a freight train at **Redwater Rail Gate** along the **Naros Corridor** in the **Ravelin Basin**. Neither capital holds the full picture. What begins as a regional transit dispute rapidly spirals into competing intelligence claims, multinational stabilization politics (*Operation Stillwater*), private-contractor corner-cutting, border skirmishes, naval miscalculations, civilian displacement, and one brutal overnight escalation (*The Long Night*, Nov 1–2) before imperfect evidence and pragmatic diplomacy pull the region back to a flawed but real ceasefire (*Calder Interim Accord*, Nov 19).

### Core Themes
1. **The Fog of Institutions:** Wars rarely start from a single omniscient villain pressing a button; they start when deniable pressure, corporate corner-cutting, stove-piped intelligence, and fearful politicians collide.
2. **The Battlefield Exceeds the Protagonists:** Thirteen capable women can bend outcomes in their own lane—hold a bridge, steady a radar call, audit a fuel invoice, keep one ship from firing—yet none of them single-handedly wins or stops the system.
3. **Human & Political Cost Are Separate Ledgers:** A tactical save (dropping a viaduct apron to halt armor) inflicts real civilian and human cost (stranded villagers, a dead demolitions corporal). A military truce is not a perfect moral peace.
4. **Accountability Without Easy Absolutes:** Democracies, alliances, and opposing navies all contain people doing honest work beside leaders cutting corners.

---

## 3. Hidden Underlying Truth (Author Knowledge — Strictly Private)

- **Origin of Oct 4 Incident (*Operation Pale Gate*):** Draeven Security Council Deputy Secretary **Ivar Doren** (nationalist-industrial bloc) authorized deniable border-harassment funding routed through **Black Barge** smugglers to **Iron Marker** leader **Piotr Maren**, aiming to prove Selnor cannot police the Naros Corridor and force early renegotiation of the 2014 Treaty of Bramwell.
- **Why the Rail Signal Actually Flipped:** In `2025–2026`, **ROIC** left an unpatched legacy vendor maintenance VLAN relay active inside **Dalen Substation Alpha / Node 4** (supplied via a **BRTS**-linked cyber-logistics subcontractor) to dodge budget/schedule overruns. Doren's cutout technicians exploited that exact commercial shortcut—**NOT** an exotic state-grade cyberweapon!—to trigger the signal-aspect flip at Redwater (and later to trip Dalen's circuit breakers during *The Long Night*).
- **Internal Blindness:** Neither Draeven's **Foreign Ministry** (**Krelin**, **Yuurei**) nor its **Western Fleet** (**Adm. Halen**, **Capt. Olin**, **Yuusha**) was briefed on *Pale Gate* or Iron Marker! Both genuinely believed early reports that Selnor lost control of militants or provoked an ambush.
- **Selnor's Own Mess:** Defense Minister **Victor Sorel** signed an expedited emergency waiver letting **BRTS** operate armed convoy escorts without normal parliamentary oversight—and Selnor infantry briefly exceeded precautions clearing an empty schoolhouse (Oct 28), which **Yuumi** later refers to an accountability board.
- **Why BRTS Sent the *Dead Water* Tug (Ch. 14):** To pull a tampered diagnostic tap off the coastal fiber junction before **Teraline Forensics (Langley)** audited it—creating a dark vessel encounter that nearly triggered a Draeven–Brey naval clash!

---

## 4. Three Interconnected Narrative Layers

Every act links at least **two** of these layers by concrete cause-and-effect:
- **Tactical Layer:** Combat engineering (viaduct, pontoon bridge), mechanized infantry defense, rotary MEDEVAC/SAR in fog & EW, Role 2 trauma/MASCAL triage, surface fleet watchstanding & track ID, radar/air-defense intercept control, civilian shelter logistics.
- **Operational Layer:** Joint staff fusion (`Calder Station`), Pellford cross-border fuel/ammo sustainment, 6-nation caveat enforcement, air-ground-air-defense corridor deconfliction, contractor audit trails, medical evacuation bottlenecks.
- **Strategic Layer:** Halveth Cabinet coalition survival, Kaldor Pragmatist vs. Hardliner struggle, ASA unanimity mandate votes, *Free Corridor Dispatch* media accountability, IHL/tribunal exposure, Treaty of Bramwell renewal politics, Calder Interim Accord negotiations.

---

## 5. Five-Act Architecture & Pacing Balance

| Act | Chapters | Nominal Brief Share | Pass 1 Rebalanced Share (~80k Midpoint) | Core Function |
|---|---|---|---|---|
| **Act I — The Quiet Front** | Ch. 01–04 | ~15% | **~14.4%** (~11,500 w) | Ordinary Basin life, Oct 4 incident, intelligence gap, political cabinet friction, readiness limits. |
| **Act II — The First Response** | Ch. 05–09 | ~20% | **~19.0%** (~15,200 w) | Frontline engineer deployment, Draeven naval humanity, medical/NGO strain, ASA *Stillwater* mandate, shift to sustained confrontation. |
| **Act III — The Line Breaks** | Ch. 10–15 | ~25% | **~23.1%** (~18,500 w) | Aviation/air-defense tempo, logistics/contractor rot, diverging intel, legal ROE clash, *Dead Water* naval standoff, *No Easy Extraction* human loss. |
| **Act IV — The Cost of War** | Ch. 16–20 | ~25% | **~24.0%** (~19,200 w) | Civilian displacement riot, political/metadata fault lines, ***The Long Night* (Ch. 18 centerpiece)**, shattered aftermath, multi-domain evidence convergence. |
| **Act V — The Last Order** | Ch. 21–25 | ~15% | **~19.5%** (~15,600 w) | Decisive *Quiet Anchor* summit, multi-domain climax, casualties & accountability docket, imperfect *Calder Interim Accord*, grounded closure. |

*(See `STORY-PRODUCTION-PLAN.md` §10 & §12 for exact Pass 1 audit rationale behind recommending ~19.5% for Act V instead of compressing two "Long" climax chapters + three closure chapters into 15%.)*

---

## 6. Voice, Style & Anti-Pattern Guardrails

- **Style:** Accessible Cinematic Novel Style — crisp, grounded, sensory without purple flourishes; mobile-friendly paragraph breaks; clean periods/commas/colons over em dashes or en dashes (per Fablefold house preference).
- **Dialogue:** Natural spoken rhythm; soldiers do not bark nonstop tactical code; diplomats talk in subtext and leverage, never exposition lectures; dry dark humor appears organically inside stressful watches (especially Yuuki, Yuusha, Yuusei, Langley, WO Taro).
- **Quiet Chapters Matter:** Protect Ch. 06, Ch. 07, Ch. 16, Ch. 19, Ch. 23, and Ch. 25 from artificial gunfights. Waiting, fuel lines, muddy boots, cold tea, hospital silence, and treaty edits carry equal dramatic weight.
- **Strictly Prohibited:** Invincible protagonists, cartoon-evil nations, superweapons/railguns, glowing-matrix Hollywood hacking, instant recovery from wounds, catchphrase flattening, gratuitous gore, fourth-wall clue hints, forced romantic subplots, forced Campaign II cliffhangers, raw HTML, or periods inside `**Speaker:**` labels.

---

## 7. Immersive Component Plan (For Pass 2 Execution Only)

Fablefold supports three data-driven fenced directives + `COMPANION_DATA.json` (verified in `src/lib/reader/blocks.ts` & `src/lib/reader/companion.ts`):
- **`fablefold-scene`:** Mood/atmosphere cues (e.g., `overcast`, `rain`, `fog`, `night`, `thunderstorm`, `tension`, `melancholy`, `dawn`) + live map sync (`locationId`, `activeCharacters`) — strictly unlocked at/before chapter `N`.
- **`fablefold-document`:** Tactile excerpts for declassified-feeling railway aspect logs (Ch. 02), redacted memo headers (Ch. 12/17), medical triage board snapshots (Ch. 18), and **Calder Interim Accord** core article bullets (Ch. 24). Zero raw HTML, zero real-world em-dashes inside JSON.
- **`fablefold-diagram`:** Tactical sketches (`kind: "tactical"` or `"flow"`) for Alderstone Viaduct / Highgate approaches (Ch. 05/18), Gulf of Oris EEZ close-pass (Ch. 14), Sable Gap / Ravelin pontoon corridor (Ch. 22).
- **`COMPANION_DATA.json`:** `map.mode: "world"` using exact `0..100` coordinates from `GEOGRAPHY_AND_ORGS.md`, custom `guideConfig` (`Atlas`, `Personnel`, `Briefing Notes`, `Timeline`), strict per-chapter `unlockChapter` gating, and **zero** leakage from `CLUE_LEDGER.md`.

---

<a id="doc-06"></a>

## [DOCUMENT 06 / 12] `CHARACTERS.md`

**Source path:** `story-workspace/universes/one-warfare/CHARACTERS.md`

---

# ONE WARFARE — Character Roster & Biographies

> [!CAUTION]
> **PRIVATE PRODUCTION DOCUMENTATION — NEVER PUBLISH.**
> Contains Campaign I internal arcs, hidden flaws, and character fates. Zero plot details from this file may be copied into spoiler-blind user summaries or `COMPANION_DATA.json` beyond chapter-gated unlocks.

---

## 1. Mandatory Canon-Pack Adaptation & Isolation Declaration

- **Source Canon Pack (Read-Only):** `yuu-household` (`story-workspace/canon-packs/yuu-household/`).
- **Retained:** All 13 established names, legal surnames (excluding Sacred Timeline biological meaning), core personality temperaments, speaking rhythms, strengths/flaws, likes/dislikes as subtle human touches, and **`she/her` pronouns for ALL 13** (explicitly including **Yuusei Kurose** and **Langley Verica**). Original day/month birthdays are retained for the 12 Yuu characters (`Langley` uses an AU-only birth date since Sacred Timeline is `UNRESOLVED`).
- **Modified:**
  - **Adult Career Ages:** Birth years shifted from `2005–2008` (student ages 18–21) to **`1988–1999`** (adult professional ages **27–38** as of `2027-10-04`) to match military ranks, surgical licenses, legal qualifications, and senior advisory roles realistically.
  - **Nationalities & Organizations:** Distributed independently across Selnor, Draeven Union, all 6 ASA member states, and neutral Meren.
  - **Langley Verica (`langley_form: "human-au"`):** **Strictly human woman.** Zero robotic chassis, zero floating cat-droid body, zero artificial sensors, zero cybernetic enhancements, zero supernatural powers. Any "cat" or tech personality resonance is strictly dry humor/personal style (e.g., minimalist dark clothes, a tiny brushed-silver pin on her laptop bag, blunt "system incident" phrasing).
- **Discarded / Not Imported:**
  - **All Sacred Timeline biological kinship:** Zero sibling pairs, zero first-cousin ties, zero Mizuno family tree, zero grandparents/parents. **Shared surnames (`Kanzaki`, `Fujimoto`, `Minase`, `Tachibana`, `Kurose`, `Shiraishi`) do NOT imply biological relationship.**
  - Zero shared childhoods, *Yuu-kai* upbringing, Fukuoka Nishi Ward mansion, pet Yve, or household fleet.
  - Zero forced romantic relationships.
  - Zero requirement that all 13 know each other, work together, or meet in Campaign I.
  - Zero forced "12" or "13" plot mechanics, prophecies, or unit structures.
  - **Self-Insert Exclusion:** Edgi Axel / Axel Zeed do **not** exist in this universe.

---

## 2. Thirteen Principal Characters

### 01. Yuuna Kanzaki (`she/her`)
- **AU DOB / Age (Oct 4, 2027):** `1996-03-12` (Age **31**) | **Nationality:** Republic of Selnor | **Kinship to Yuuka Kanzaki:** **None**
- **Rank / Assignment:** Captain, Selnor Army — CO, 1st Combat Engineer Company, 2nd Mechanized Brigade (`Camp Orla` / `Alderstone Viaduct` / `Ravelin River`).
- **Core Personality & Adaptation:** Blunt, aggressive, impatient with red tape, mechanically gifted, fiercely protective of her sappers. Loud volume is armor over real responsibility and sleepless guilt whenever a job risks civilian ground or her platoon's lives. Drinks black coffee like rations; hates stalling and polished briefings disconnected from mud and steel.
- **Speaking Style:** Clipped, direct, wry sarcasm, pragmatic commands ("Show me the load rating, not the slide deck"). Calls bullshit cleanly without falling into repetitive catchphrases.
- **Professional History:** 10 years Army Corps of Engineers; bridged flash-flooded industrial culverts in 2022 before commanding 1st Company in 2025.
- **Strengths / Flaws:** Extraordinary field improvisation, load/truss intuition, calm hands under fire / Tunnel vision, snaps at senior staff, swallows grief instead of resting.
- **Internal Conflict:** Protecting her sappers and Halveth's defense vs. knowingly cutting civilian evacuation lines (*Alderstone Viaduct*).
- **Campaign I Arc & Endpoint:** Starts impatient with delays and politics (Ch. 5); loses **Cpl. Lukas Brel** and watches **Sgt. Dana Moric** maimed while executing the Ch. 18 partial demolition—shattering her illusion that brute effort saves everyone. In Ch. 22, builds the cold Ravelin pontoon crossing with disciplined restraint rather than reckless fury. By Ch. 25, visits Moric in Halveth Rehab and watches steel trusses rise again, quieter and steadier.

### 02. Yuuri Fujimoto (`she/her`)
- **AU DOB / Age:** `1997-05-08` (Age **30**) | **Nationality:** Republic of Selnor | **Kinship to Yuuki Fujimoto:** **None**
- **Rank / Assignment:** Captain (Dr.), Selnor Army Medical Corps — Trauma Surgeon, Role 2 "Mercy-North" (`Harrowfield`).
- **Core Personality & Adaptation:** Quiet, gentle, deeply observant, chronically anxious about falling short—yet possesses razor-sharp surgical hands and fierce hidden courage once a patient lies on her table. Hides cold hands inside her scrub cuffs when stressed; murmurs checklists softly under her breath.
- **Speaking Style:** Soft, careful, polite, apologizes out of habit in hallways yet turns crisp, decisive, and unwavering during hemorrhage control.
- **Professional History:** Civilian surgical residency in Halveth Central Hospital; commissioned 3 years ago via military trauma fellowship. Never operated under sustained MASCAL before Oct 2027.
- **Strengths / Flaws:** Extraordinary attention to subtle deterioration signs, deep empathy with scared civilians, steady suturing / Self-doubt, absorbs others' suffering quietly, forgets to eat or sleep.
- **Internal Conflict:** Her oath to save every human life vs. the brutal math of military T4 expectant triage.
- **Campaign I Arc & Endpoint:** Terrified of freezing when "Mercy-North" surges (Ch. 7); loses **Sgt. Maj. Kaleb Ryn** on the table (Ch. 15) and faces first MASCAL T4 triage threshold beside Dr. Nadia Kest (Ch. 18). Does **not** magically stop hurting by Ch. 25—instead earns quiet confidence that gentleness and resilience coexist.

### 03. Yuuka Kanzaki (`she/her`)
- **AU DOB / Age:** `1988-10-24` (Age **38**, turns **39** on Oct 24 during Ch. 14!) | **Nationality:** Republic of Selnor | **Kinship to Yuuna Kanzaki:** **None**
- **Role / Assignment:** Senior National Security Adviser, Office of the Prime Minister (`Halveth`).
- **Core Personality & Adaptation:** Mature, composed, strategically disciplined, warm without being soft, carrying enormous executive burden with polished grace. Masks crushing exhaustion behind measured tone and dark tea; secretly fears being forced to authorize an order that breaks the country she promised to shield.
- **Speaking Style:** Measured, articulate, diplomatic yet unmistakably firm—defuses shouting ministers without raising her voice.
- **Professional History:** Former diplomat and parliamentary defense committee director; appointed Senior NSA in 2023. Architect of Selnor's restrained border-crisis playbook.
- **Strengths / Flaws:** Crisis poise, long-horizon coalition balancing, reading institutional incentives / Over-controls information flow to "protect" stability, hides burnout, delays leaning on others.
- **Internal Conflict:** Preserving Selnor's sovereignty and coalition survival vs. acknowledging uncomfortable truths about Selnor's own contractor failures and confronting the cost of limited force.
- **Campaign I Arc & Endpoint:** Holds the Cabinet off premature war (Ch. 3, Ch. 8); shaken by Ch. 17 leaks exposing Sorel's waiver and her own blind spot on BRTS; makes the decisive Ch. 21 call to choose *Operation Quiet Anchor* over a destructive offensive; sits across from Yuurei at Calder (Ch. 24) without sentimentality. Ch. 25: finally leaves one non-urgent call unanswered to drink hot tea and face the 2028 commission honestly.

### 04. Yuuki Fujimoto (`she/her`)
- **AU DOB / Age:** `1999-11-30` (Age **27**, turns **28** on Nov 30!) | **Nationality:** Republic of Nerris (ASA) | **Kinship to Yuuri Fujimoto:** **None**
- **Role / Assignment:** Senior Signals Intelligence Analyst, Nerris SIGINT Directorate (detached to `Calder Station` Fusion Center).
- **Core Personality & Adaptation:** Low-energy, deadpan, perpetually sleepy, allergic to pointless meetings and manual spreadsheets—yet wickedly inventive when a signal anomaly catches her brain. Wraps herself in a worn charcoal fleece at her chilly night console; writes quick Python parsers purely so she doesn't have to scroll raw hex logs twice.
- **Speaking Style:** Short, flat, unhurried, dry dark humor, zero panic even when alarms chime ("Well. Either Draeven switched frequencies or someone plugged in a dying router from 2016.").
- **Professional History:** University RF-physics dropout recruited straight into Nerris coastal signals monitoring; seconded to ASA for rotating six-month stint.
- **Strengths / Flaws:** Pattern recognition inside messy noise, refuses hype or political spin, rapid automation / Procrastinates on admin forms, cynical detachment makes her slow to escalate hunches early, physically drained after back-to-back night watches.
- **Internal Conflict:** Staying comfortably detached behind raw waveforms vs. forcing senior leaders to act on incomplete warnings when lives depend on it.
- **Campaign I Arc & Endpoint:** Spots anomalous burst traffic early (Ch. 2) and hesitates to oversell certainty; connects Nerris drift signatures to Marta Lind's river timings in Ch. 20—proving her quiet rigor beats loud speculation. Ch. 25: leaves her automated filter running and finally takes fourteen hours of uninterrupted sleep.

### 05. Yuura Minase (`she/her`)
- **AU DOB / Age:** `1999-06-01` (Age **28**) | **Nationality:** Maritime Commonwealth of Brey (ASA) | **Kinship to Yuume Minase:** **None**
- **Rank / Assignment:** Flight Lieutenant, Brey Air Corps — Pilot-in-Command, *Kite-7*, No. 4 Joint Rotary Detachment (`Bramwell Joint Airfield`).
- **Core Personality & Adaptation:** Kinetic, curious, fast-talking, optimistic, genuinely loves flying fast through mountain air—yet deeply conscientious about her aircrew and passengers. Fills tense hangar waits with rapid questions and warm morale; goes dead-quiet and laser-focused the second rotor torque spikes in fog.
- **Speaking Style:** Quick, lively, inquisitive off-duty; crisp, disciplined brevity on intercom and air-traffic loops.
- **Professional History:** Former coastal search-and-rescue pilot pulling trawler crews off winter reefs in Brey before transferring to joint military MEDEVAC detachment.
- **Strengths / Flaws:** Instinctive stick-and-rudder finesse in bad weather, lifts exhausted crew spirits / Restless under forced ground holds, sometimes volunteers for marginal weather windows, hides fear behind chatter.
- **Internal Conflict:** Urge to save everyone on the ground vs. crew-safety discipline when weather and gunfire turn a rescue suicidal.
- **Campaign I Arc & Endpoint:** Flies confident first support sortie (Ch. 10); hits sobering crisis in Ch. 15 *No Easy Extraction* (aborts second pass after **WO Benji Taro** takes forearm shrapnel; carries heavy guilt when Sgt. Maj. Ryn dies at Role 2). In Ch. 22, executes razor-disciplined Sable Gap runs under EW spoofing by trusting Yuusei's airspace calls. Ch. 25: preflights beside a recovering Taro with matured calm.

### 06. Yuume Minase (`she/her`)
- **AU DOB / Age:** `1996-02-29` *(leap year)* (Age **31**) | **Nationality:** Republic of Orrin (ASA) | **Kinship to Yuura Minase:** **None**
- **Rank / Assignment:** Captain / Procurement & Logistics Officer, Orrin Logistics Directorate (`Pellford` Forward Logistics Hub South).
- **Core Personality & Adaptation:** Tough-talking, irritable over waste, fiercely budget-conscious, proud of getting fuel and bandages across borders for half what glossy contractors quote—yet quietly tender-hearted toward frontline soldiers running cold and short. Wears scuffed tall work boots; carries a red audit pen everywhere; gets flustered when praised directly ("Don't make it weird—I just hate paying double for watered-down diesel.").
- **Speaking Style:** Guarded, crisp, defensive bluster masking meticulous care; drops tough facade quietly when dealing with injured troops or exhausted drivers.
- **Professional History:** Six years managing industrial rail freight and municipal tender audits in Orrin before commissioning as a reserve logistics officer.
- **Strengths / Flaws:** Spots invoice fraud and phantom stock immediately, scrappy improvisation of truck routes / Picks fights with superiors instead of building allies, overreacts to perceived disrespect, struggles to delegate.
- **Internal Conflict:** Obeying Orrin boss **Goran Savic** to bury awkward **BRTS** contract discrepancies vs. exposing billing fraud that actively starves frontline units of fuel and cold-weather gear.
- **Campaign I Arc & Endpoint:** Uncovers Selnor/BRTS reserve gaps (Ch. 4, Ch. 11) and gets pressured to keep quiet; refuses to fold after *The Long Night* exposes empty reserves (Ch. 19). Requisitions idle ROIC tankers under Yuumi's legal order (Ch. 22), getting every drop to the river crossing. Ch. 25: still grumbling over a 400-credit discrepancy—silently proud nobody froze.

### 07. Yuumi Tachibana (`she/her`)
- **AU DOB / Age:** `1994-09-23` (Age **33**) | **Nationality:** Kingdom of Avenne (ASA) | **Kinship to Yuuko Tachibana:** **None**
- **Rank / Assignment:** Major, Avenne Judge Advocate Corps — Senior Legal Adviser (IHL & ROE), ASA *Operation Stillwater* (`Calder Station`).
- **Core Personality & Adaptation:** Regal, exacting, immaculate, allergic to sloppy phrasing, half-baked justifications, or shortcuts dressed up as "military necessity." Expresses anger through glacial politeness rather than shouting. Beneath her polished armor, she genuinely believes the law is the thin line stopping frightened democracies from becoming what they claim to oppose.
- **Speaking Style:** Formal, precise, structured, crisp diction; cuts rambling excuses in half with one raised eyebrow and a pointed question.
- **Professional History:** International humanitarian law scholar and military prosecutor in Avenne before advising multinational peace-monitoring missions.
- **Strengths / Flaws:** Unshakeable ethical spine, sharp legal drafting under ticking clocks, commands respect from generals / Rigid when grey-zone ambiguity outruns treaty text, slow to forgive human imperfection, lonely behind high standards.
- **Internal Conflict:** Demanding spotless legal compliance vs. accepting imperfect emergency choices where delay itself costs innocent lives.
- **Campaign I Arc & Endpoint:** Crafts the fragile *Stillwater* mandate (Ch. 8); forces painful revision of an overly broad strike order (Ch. 13); drafts the Ch. 21 requisition/precautions framework and Ch. 23 **accountability docket**—which hits *both* BRTS/ROIC executives *and* Selnor's own schoolhouse-clearing breach! Ch. 25: files the clean docket without pretending peace equals perfect justice.

### 08. Yuusei Kurose (`she/her` — EXPLICITLY FEMALE)
- **AU DOB / Age:** `1997-03-21` (Age **30**) | **Nationality:** Republic of Selnor | **Kinship to Yuusha Kurose:** **None**
- **Rank / Assignment:** Captain, Selnor Air-Defense Command — Operations Officer, Integrated Air-Defense Sector North (`Selnor Ridge Radar Site 3`).
- **Core Personality & Adaptation:** Relentlessly driven workaholic, chronically sleep-deprived, coffee-dependent, practical, multitasking at terrifying speed across radar tracks, weather charts, and maintenance tickets. When she finally catches five calm minutes off-console, she's disarmingly chill and drops terrible deadpan jokes.
- **Speaking Style:** Rapid, clipped, slightly ragged from exhaustion ("Skip the backstory—altitude, heading, transponder?").
- **Professional History:** Radar systems officer with 8 years watching Selnor's quiet northern airspace; promoted to Sector North ops lead four months before Oct 2027.
- **Strengths / Flaws:** Extraordinary situational synthesis, stays razor-accurate when generators stutter / Refuses to hand off console shifts, runs herself toward collapse, snaps at slow briefings.
- **Internal Conflict:** Feeling personally responsible for every square kilometer of blind mountain airspace vs. trusting exhausted junior watchstanders and maintaining discipline under spoofing.
- **Campaign I Arc & Endpoint:** Stretches herself thin during readiness (Ch. 4) and aviation coordination (Ch. 10); hits near-breaking exhaustion during Ch. 18 storm clutter; makes the defining split-second calm call in Ch. 22 keeping Selnor MANPADS off *Kite-7* during EW spoofing. Ch. 25: finally yields the headset to a rested relief officer and leaves the bunker to sleep.

### 09. Yuuko Tachibana (`she/her`)
- **AU DOB / Age:** `1998-01-20` (Age **29**) | **Nationality:** Free Republic of Calder (ASA) | **Kinship to Yuumi Tachibana:** **None**
- **Role / Assignment:** Senior Joint Intelligence Analyst (civilian defense staff), ASA Joint Intelligence Fusion Center (`Calder Station`).
- **Core Personality & Adaptation:** Enthusiastic, relentlessly logical, talkative, prone to over-explaining technical context, adjusts smoothly to senior generals yet occasionally puts her foot in her mouth with blunt precision. Subtle habit: taps the bridge of her nose as if adjusting glasses when concentrating on conflicting spreadsheets (*she wears light reading frames during night reports*).
- **Speaking Style:** Structured, energetic, rich with caveats ("Wait, let's separate the radar track from the inference—two different datasets!"), apologizes earnestly whenever she steamrolls someone.
- **Professional History:** Defense-economics and geospatial analyst for Calder's Ministry of Defense; assigned as lead all-source fusion integrator at Calder Station in 2025.
- **Strengths / Flaws:** Rigorous ICD-203 confidence discipline, synthesizes disparate domains (rail, radar, SIGINT, maritime) / Over-explains under time pressure, hates ambiguity, early tendency to over-weight clean conventional-force models before messy grey-zone evidence intrudes.
- **Internal Conflict:** Her instinct to prove *certainty* vs. intellectual honesty admitting key questions remain "Low Confidence."
- **Campaign I Arc & Endpoint:** Initially favors a neat Draeven brigade-readiness hypothesis (Ch. 2, Ch. 12); humbling reassessment when Langley & Yuuki crack her tidy model (Ch. 17, Ch. 20); delivers the disciplined, confidence-tagged Joint Assessment that unlocks diplomacy without fabricating omniscience. Ch. 25: leaves *one* line in the final archive explicitly marked *"Low Confidence — unresolved."*

### 10. Yuusha Kurose (`she/her`)
- **AU DOB / Age:** `1998-07-23` (Age **29**) | **Nationality:** Draeven Union | **Kinship to Yuusei Kurose:** **None**
- **Rank / Assignment:** Lieutenant (Senior), Draeven Union Navy — Operations Officer, frigate ***DVS Aldren*** (`Western Fleet`, Port Varenka).
- **Core Personality & Adaptation:** Carefree, social, informal off-duty, adventurous, occasionally reckless with shore leave, drinks a bit too cheaply at harbor bars before sailing—yet possesses **unsettling, razor-sharp sober clarity** when standing watch under live stakes. Enjoys acoustic bass/music in crew lounge (*grounded human nod, zero cartoon gimmick*); genuinely likes her sailors.
- **Speaking Style:** Loose, warm, wryly irreverent off-watch; abruptly quiet, exact, and commanding when combat systems go hot.
- **Professional History:** Entered Draeven Naval Academy seeking open water and travel away from a dull inland factory town; 7 years at sea, earned *Aldren* ops billet despite two reprimands for late shore returns.
- **Strengths / Flaws:** Instinctive surface-track intuition, unshakeable calm in close-quarters maritime standoffs, beloved by junior radar techs / Avoids confronting quiet dread about war via off-duty recklessness, clashes with rigid XO **Cmdr. Ilse Korr**.
- **Internal Conflict:** Duty to her uniform and shipmates vs. recognizing that blind obedience to vague politicized orders risks sinking innocent merchant sailors and igniting a war her country didn't choose.
- **Campaign I Arc & Endpoint:** Humanizes the opposing fleet (Ch. 6); prevents a catastrophic misidentification of a commercial feeder in Ch. 14 *Dead Water*; backs Capt. Olin halting premature weapons release on a miscalibrated oil tanker in Ch. 18; actively holds *DVS Aldren* inside legal waters to turn back a rogue patrol-boat blockade stunt in Ch. 22. Ch. 25: stands sober on the cold Port Varenka weather deck, writing an honest letter to a scared junior crewman's family.

### 11. Yuurei Shiraishi (`she/her`)
- **AU DOB / Age:** `1990-09-09` (Age **37**) | **Nationality:** Draeven Union | **Kinship to Yuunagi Shiraishi:** **None**
- **Role / Assignment:** Senior Diplomatic Intelligence Liaison, Draeven Ministry of Foreign Affairs (`Kaldor` & diplomatic courier missions).
- **Core Personality & Adaptation:** Refined, poised, politically perceptive, immaculately dressed in muted classic tailoring, keeps meticulous private date-indexed notebooks (*archive instinct!*). Rarely raises her voice; uses memory, precedent, and subtle questions to steer hard-headed men twice her rank. Weak spot: deeply rattled when truly chaotic, unscripted events blow past historical patterns.
- **Speaking Style:** Courteous, understated, razor-edged precision, cites exact dates and memos calmly ("That isn't what the October 14 annex says, Deputy Secretary.").
- **Professional History:** 14 years in Draeven treaty drafting & diplomatic-intel liaison work; helped administer technical annexes of the 2014 Bramwell Treaty. Loyalist to *Draeven's long-term stability*, NOT to Doren's faction.
- **Strengths / Flaws:** Flawless institutional memory, reads hidden faction motives effortlessly, cool composure / Reluctant to risk open institutional rupture, underestimates impulsive outsiders (like Iron Marker), keeps people at arm's length.
- **Internal Conflict:** Institutional loyalty and career survival inside Kaldor vs. exposing forged hardliner timestamps before her country blunders into a ruinous war.
- **Campaign I Arc & Endpoint:** Initially dismisses border chaos as Selnor incompetence (Ch. 12); catches the **`OST` vs. `DST` forged-metadata clue** in Kaldor's briefing packet (Ch. 17) and silently coordinates a Pragmatist back-channel with Krelin (Ch. 20); represents Draeven's quiet institutional spine at Calder talks (Ch. 24). Ch. 25: closes her leather archive in Kaldor, flagging *one* unverified item as pending.

### 12. Yuunagi Shiraishi (`she/her`)
- **AU DOB / Age:** `1998-04-22` (Age **29**) | **Nationality:** Republic of Selnor | **Kinship to Yuurei Shiraishi:** **None**
- **Rank / Assignment:** Captain, Selnor Army Civil-Affairs Directorate — Humanitarian & Displaced-Persons Coordinator (`Oakhaven Reception Center`).
- **Core Personality & Adaptation:** Warm, patient, deeply empathetic, loves quiet gardens and fresh air, tends potted herbs on her shelter desk window—**with one terrifying reserve gear:** when cruelty, panic, or armed bullying threaten unarmed civilians under her watch, her warmth vanishes into flat, low-voiced stillness that silences loud men on the spot.
- **Speaking Style:** Calm, grounded, reassuring with families and tired volunteers; drops to quiet, icy precision when enforcing boundaries.
- **Professional History:** Former rural disaster-relief coordinator commissioned into Army Civil-Affairs during 2021 flood-recovery reforms. Knows how small-town communities actually behave under fear.
- **Strengths / Flaws:** Wins trust from skeptical villagers & IBR staff, unshakeable emotional presence, sharp listener / Too slow to call for hard security backup early, deeply dislikes heavy-handed comms tech, carries silent rage over avoidable civilian suffering.
- **Internal Conflict:** Building humane trust with civilians and NGOs vs. operating under a military uniform whose own soldiers occasionally breach civilian protections.
- **Campaign I Arc & Endpoint:** Bridges medical/humanitarian gaps with Yuuri & Dr. Sabine Holt (Ch. 7); faces aid riot and schoolhouse-clearing fallout (Ch. 16) while listening patiently to **Marta Lind** (unlocking vital **Black Barge** timings!); leads civilian evacuation buses across Yuuna's cold Ravelin pontoon bridge (Ch. 22). Ch. 25: tends winter seedlings beside the reopened Oakhaven clinic.

### 13. Langley Verica (`she/her` — STRICTLY HUMAN WOMAN)
- **AU DOB / Age:** `1997-04-14` *(AU-only birth date; Sacred Timeline `UNRESOLVED`)* (Age **30**) | **Nationality:** Canton of Meren (independent neutral)
- **Role / Assignment:** Lead Communications-Forensics Specialist, **Teraline Forensics** (independent Meren consultancy holding signed regulatory/insurer audit access at **Talis CLS** and **Dalen Node 4**).
- **Core Personality & Adaptation:** Independent, cynical, sharp-tongued, sarcastic, emotionally guarded, allergic to flags, slogans, and people who say *"trust us, it's classified."* Wears practical dark wool coat, scuffed canvas satchel, silver lapel pin; drinks strong plain espresso. **100% human:** gets cold in unheated server rooms, catches sore backs from folding stools, misses ferries, relies on signed warrants and boring packet captures—no cybernetics, no superhero hacking!
- **Speaking Style:** Dry, clipped, quantified deadpan humor ("Your switch log lost three point four seconds. Either physics took a coffee break or somebody patched this with a blunt hammer."). Softens slightly—reluctantly—around honest competence (like Yuuki!).
- **Professional History:** Former Meren telecom arbitration engineer investigating banking-cable outages and maritime fiber cuts before leading Teraline's infrastructure forensics team.
- **Strengths / Flaws:** Unbribable objectivity, forensic patience with ugly legacy hardware, sees straight through corporate PR / Deep distrust keeps allies at a distance, assumes malice or incompetence first, resists emotional stake until civilians pay the price for bad engineering.
- **Internal Conflict:** Remaining strictly "just a neutral auditor filing a packet report" vs. stepping forward to ensure her findings actually stop real people from dying over a corner-cut relay.
- **Campaign I Arc & Endpoint:** Enters as a bored, annoyed insurer auditor spotting the 3.4-second skew at Talis CLS (Ch. 2); hits political stonewalling (Ch. 12); traces the physical serial & maintenance relay inside Dalen Node 4 despite storm disruption (Ch. 20); delivers live withdrawal-telemetry verification (Ch. 22). Ch. 25: boards the quiet morning ferry back to Meren—sealed forensic drive in her bag, dry remark tossed to a harbor gull.

---

## 3. Recurring Supporting Cast (22 Individual Characters — Zero Props)

| # | Name | Side / Org | Role | Motivation & Core Trait | Campaign I Arc & Consequences |
|---|---|---|---|---|---|
| 01 | **PM Martin Halden** (58) | Selnor Gov't | Prime Minister | Exhausted coalition balancer; wants sovereignty without bankrupting or burning Selnor. | Nearly loses confidence vote Ch. 17; survives razor-thin after signing Calder Accord & promising 2028 commission. |
| 02 | **Minister Victor Sorel** (54) | Selnor MoD | Defense Minister | Ambitious security hawk; signed emergency BRTS waiver to look decisive quickly. | Pressured in Ch. 17 leak; overruled by Yuuka & PM in Ch. 21; faces 2028 parliamentary scrutiny. |
| 03 | **Brig. Gen. Henrik Valen** (52) | Selnor Army | Joint Ops Commander | Grounded veteran realist tired of political theater; backs Yuuna & Yuusei honestly. | Bridges Sorel's noise and battlefield limits; oversees *Operation Quiet Anchor* execution. |
| 04 | **Maj. Stefan Reik** (41) | Selnor 2nd Mech. | Task Force North CO | Stubborn, protective of his men, slow to trust civilian intel agencies. | Orders Alderstone defense; forced to confront intel limits after Ch. 18 loss; humbled but steady. |
| 05 | **Cpl. Lukas Brel** (24) | Selnor 1st Eng. Co. | Demolitions NCO | Steady, quiet, worried about younger sister living in Dalen. | **KIA, Ch. 18 (Nov 1–2):** killed holding the Alderstone firing box so platoon clears safely. Lasting anchor for Yuuna. |
| 06 | **Sgt. Dana Moric** (27) | Selnor 1st Eng. Co. | Engineer Platoon Sgt (2IC) | Wry mechanic, Yuuna's counterweight on ground checks. | **Wounded, Ch. 18:** severe shrapnel/crush injury left leg; recovering in Halveth Rehab Ch. 25, non-deployable. |
| 07 | **Lt. Owen Darek** (30) | Selnor 2nd Mech. | Infantry Platoon Leader | Blunt protector of riflemen; resents artillery on mixed civilian roads. | Fights at Alderstone, Sable Gap & Ch. 22 pontoon perimeter; survives exhausted. |
| 08 | **Sgt. Maj. Kaleb Ryn** (44) | Orrin Reserve (ASA) | Senior Infantry Liaison | Calm mentor to young Orrin drivers; volunteered for Sable Gap convoy escort. | **Wounded Ch. 15; Dies on Role 2 table (Oct 26/27):** unforgettable consequence for Yuura & Yuuri. |
| 09 | **Maj. Dr. Nadia Kest** (43) | Selnor Medical | CMO, Role 2 "Mercy-North" | Veteran trauma doc; dry realism, shields younger surgeons from legal guilt. | Signs Ch. 18 T4 expectant triage authority so Yuuri doesn't break carrying it alone. |
| 10 | **WO Benji Taro** (34) | Brey Air Corps | Aircrew Chief (*Kite-7*) | Meticulous preflight checker, father of two, calm comic relief. | **Wounded Ch. 15:** shrapnel right forearm; grounded Ch. 16–22, returns light duty Ch. 25. |
| 11 | **Cmdr. Peter Harren** (45) | Avenne Navy (ASA) | Maritime Liaison, Calder | Careful legal-minded sea officer; prevents hotheads escalating Gulf. | Advises Yuumi & Gen. Montal during *Dead Water* & Ch. 22 maritime deconfliction. |
| 12 | **Gen. Claire Montal** (56) | Kingdom of Avenne | CO, *Operation Stillwater* | Diplomat-soldier managing six parliaments' caveats without losing nerve. | Balances Toren freezes & Orrin push; oversees *Quiet Anchor* cleanly. |
| 13 | **Deputy Dir. Goran Savic** (50) | Orrin Logistics | Yuume's Directorate Boss | Career bureaucrat eager to avoid procurement scandal in Orrin press. | Pressures Yuume to stall BRTS billing audit (Ch. 11/19); forced to yield once Yuumi files tribunal docket. |
| 14 | **Capt. Marek Olin** (46) | Draeven Navy | CO, *DVS Aldren* | Old-school professional mariner; loyal to ship, skeptical of Kaldor hawks. | Relies on Yuusha in Ch. 14/18/22; backs lawful deconfliction against rogue patrol boat. |
| 15 | **Cmdr. Ilse Korr** (38) | Draeven Navy | XO, *DVS Aldren* | Strict, by-the-book perfectionist; clashes with carefree Yuusha early. | Evolves into steadfast operational partner once both recognize forged/reckless verbal orders. |
| 16 | **Deputy Min. Tomasz Krelin** (55) | Draeven MFA | Pragmatist Foreign Leader | Worn-down strategist fighting to stop economic ruin & uncontrolled war. | Uses Yuurei's verified evidence to secure cabinet off-ramp & issue Ch. 22 stand-down order. |
| 17 | **Deputy Sec. Ivar Doren** (53) | Draeven Sec. Council | Hardliner Architect | Genuinely fears strategic encirclement; authorized *Operation Pale Gate*. | Loses control of Iron Marker & escalation; **quietly suspended/reassigned** Ch. 24 (NOT cartoonish arrest!). |
| 18 | **Lina Teren** (33) | *Free Corridor Dispatch* | Investigative Reporter | Relentless, fair-minded journalist loyal to civilian truth over either flag. | Breaks Ch. 17 leak exposing BRTS waiver & schoolhouse breach; continues scrutiny in 2028. |
| 19 | **Dr. Sabine Holt** (39) | IBR (NGO) | Field Relief Director | Uncompromising defender of humanitarian neutrality & emblem distinction. | Clashes hard with Yuunagi & commanders; co-signs Ch. 22 civilian-barge corridor protocol. |
| 20 | **Marta Lind** (61) | Mirek Village | Retired Stationmaster | Dignified displaced resident carrying decades of border rail memory. | Key human face of Ch. 16; casually provides **Black Barge** river-timing detail critical in Ch. 20! |
| 21 | **Piotr Maren** (38) | Iron Marker | Militant Splinter Leader | Embittered laid-off rail mechanic turned armed opportunist & cutout. | Loses grip on escalation; realizes Doren's network hung him out; captured by gendarmes Ch. 22. |
| 22 | **Julian Voss** (48) | BRTS | Regional Director | Smooth corporate fixer; prioritizes margin & audit evasion over safety. | Behind legacy relay shortcut, fuel double-billing & survey tug retrieval; faces Ch. 23–24 tribunal docket. |

*(Background minor roles—rail dispatchers, watchstanders, ambulance drivers, consular clerks, border customs inspectors, patrol-boat CO—may be named locally during Pass 2 drafting as long as they don't collide with existing names and stay logged in `CONTINUITY.md`.)*

---

<a id="doc-07"></a>

## [DOCUMENT 07 / 12] `WORLDBUILDING.md`

**Source path:** `story-workspace/universes/one-warfare/WORLDBUILDING.md`

---

# ONE WARFARE — Worldbuilding Guide (Continent of Orthell & The Ravelin Basin)

> [!CAUTION]
> **PRIVATE PRODUCTION DOCUMENTATION — NEVER PUBLISH.**

---

## 1. Atmosphere, Climate & Seasonal Texture (Autumn 2027)

- **Latitude & Weather:** Mid-latitude temperate-maritime belt. Between **October and December 2027**, coastal fronts roll eastward off the **Gulf of Oris**, bringing low overcast ceilings (often 300–600 m AGL over the **Kestrel Highlands**), cold drizzle, morning river mist along the **Ravelin River**, early frost in November at higher passes, and short daylight windows (~07:05 sunrise / ~17:20 sunset on Oct 4, tightening to ~07:55 / ~16:35 by Dec 12).
- **Physical Impact on Operations:**
  - River fog blanks laser rangefinders and narrows visual convoy speeds across **Bramwell** and **Alderstone**.
  - Cloud-bank inversions inside **Sable Gap** create serious rotor-icing and spatial-disorientation risks for **Brey** helicopters.
  - Persistent November rain turns **Sable Gap** forestry tracks and **Veycross** farm fields into axle-deep clay mud, slowing wheeled logistics trucks and restricting heavy armor to paved approaches.
  - Autumn swells (2–3.5 m seas) in the **Gulf of Oris** degrade surface radar clutter and exhaust destroyer/frigate crews standing overnight watches.
  - Heating oil and diesel demand spikes in November across both civilian apartment blocks and military field hospitals—amplifying the economic pain of **Dalen Substation Alpha** disruptions and **BRTS** fuel-billing irregularities.

---

## 2. Economies, Infrastructure & Everyday Civilian Life

- **Currencies (Grounded, Minimal Jargon):**
  - **Selnor Mark (`SM`)** — Republic of Selnor (traded broadly in border towns).
  - **Draeven Krone (`DK`)** — Draeven Union.
  - **Accord Credit / Trade Unit (`AT`)** — Clearing benchmark used in ASA logistics contracts and **ROIC** tariffs (keeps Yuume's budget audits intuitive in prose without forex math dumps!).
- **Why the Naros Corridor Matters to Ordinary People:**
  - Carries roughly **68% of Selnor's inland rail freight**, **41% of Draeven's southern-export industrial parts** (turbine assemblies, specialty steel, machine tools, medical packaging), and the primary **fiber-optic & regional power interconnect** linking the **Dalen Industrial Belt** to **Port Talis**.
  - Every hour **Redwater Rail Gate** stays shut stalls cold-storage food trucks, delays commuter trains into **Halveth**, spikes Port Talis container-demurrage fees, and raises marine-insurance premiums across the **Gulf of Oris**.
- **Civilian Telecom & Energy Architecture (Grounds Langley's Work):**
  - **Talis Cable Landing Station (CLS):** Coastal landing point for three subsea commercial fiber trunks running west across the Gulf of Oris toward **Nerris**, **Brey**, and neutral **Meren**.
  - **Dalen Substation Alpha:** High-voltage grid substation housing a leased commercial optical-routing annex (**ROIC Fiber Node 4**) carrying both **Naros Rail automated signaling** and municipal/hospital telecom trunks.
  - **The Fatal Corner-Cut (`2025–2026`):** Under budget overrun pressure, **ROIC** bypassed a delayed hardware refresh by leaving a **legacy vendor maintenance VLAN relay** active inside **Node 4**, serviced remotely by a subcontractor linked to **BRTS**. That bridge allowed unauthorized loopback diagnostics—and later became the exact path exploited to spoof signal aspects on Oct 4 and trip circuit breakers during *The Long Night* (Nov 1–2).

---

## 3. Diplomatic & Legal Treaties

| Treaty / Framework | Date | Parties | Practical Terms | Campaign I Tension |
|---|---|---|---|---|
| **Treaty of Bramwell** | `2014-05-14` | Republic of Selnor & Draeven Union | 15-year fixed-tariff commercial transit (rail + river barge) across Naros Corridor to Port Talis; strict ban on military transit; joint customs inspection at Redwater Rail Gate. Expires `2029`. | Draeven hardliners fear Selnor will refuse renewal or hike tariffs once aligned closer to ASA; Selnor refuses forced early renegotiation under armed pressure. |
| **Halveth Protocol** | `2019-09-18` | Republic of Selnor & ASA (6 members) | Associated Security Partner status: intelligence sharing, crisis consultations, observer exercises, **optional requested stabilization support**—**no** automatic mutual-defense article. | Selnor hawks demand Article-4-style intervention; Avenne & Toren insist Halveth Protocol authorizes only cautious, consensus-based stabilization. |
| **Orthell Maritime Charter** | `1998` | All Basin states + Meren | Codifies 12 nm territorial sea, 24 nm contiguous zone, 200 nm EEZ, commercial innocent passage, and subsea-cable protection zones. | Overlapping EEZ geometry off northern Port Talis creates ambiguity around Draeven escort patrols and survey-tug movements. |
| **Orthell Humanitarian Conventions (OHC)** | `1996` (rev. `2011`) | Universal ratification | Codifies distinction, proportionality, precautions in attack, protected medical/civilian status, and neutral humanitarian access. | Shapes Yuumi's operational red lines, Role 2 mixed triage, IBR escort refusals, and accountability tribunals. |
| **Calder Interim Accord** | `2027-11-19` *(Ch. 24)* | Selnor, Draeven Union, ASA observers, Meren guarantor | Ceasefire, 4-km demilitarized Veycross monitoring strip (neutral Meren/Avenne observers), renewed commercial transit under joint inspections, tribunal docket for private contractors. | Imperfect compromise—satisfies no hawk on either side, leaves structural mistrust intact for wider franchise history. |

---

## 4. Political Landscape & Internal Factions (No Monoliths)

### Republic of Selnor (Halveth)
- **Prime Minister Martin Halden's Coalition ("Center-Pragmatist"):** Narrow 6-seat parliamentary majority combining urban commercial liberals, coastal trade unions, and moderate rural conservatives. Desperately wants sovereignty preserved *without* economic collapse or dragging Selnor into an unwinnable war.
- **Defense Hawks (led inside Cabinet by Defense Minister Victor Sorel):** Believe hesitation invites Draeven annexation of Veycross; push full mobilization, rapid BRTS emergency repair waivers, and kinetic counter-strikes across the border.
- **Opposition & Civil Oversight:** Peace-first agrarian bloc + sharp investigative press (*Free Corridor Dispatch*) demanding disclosure of emergency defense spending, private-contractor authorizations, and civilian-evacuation failures.
- **Veycross Public Mood:** Mixed heritage border families feel abandoned by *both* Halveth bureaucrats and Kaldor politicians—want open crossing gates, stable farm freight, and soldiers off their fields.

### Draeven Union (Kaldor & Western Command)
- **Foreign Ministry Pragmatists (Deputy Minister Tomasz Krelin, Yuurei Shiraishi):** Career diplomats acutely aware that European/continental-equivalent trade sanctions and a stalled Gulf port would devastate Draeven's already fragile industrial budget. Favor treaty verification and face-saving diplomacy.
- **Institutional Military Professionals (Rear Adm. Viktor Halen, Capt. Marek Olin):** Value discipline, sea-safety, and clear written orders. Resent politicians inventing covert border provocations and expecting regular troops to clean up the mess.
- **Security Council Nationalist-Industrial Bloc (Deputy Secretary Ivar Doren, Korsa Energy & Freight Group):** Convinced ASA's slow expansion is encircling Draeven economically. Authorized *Operation Pale Gate* (deniable border pressure + militia cutout) assuming Selnor would fold and sign a 25-year corridor security pact within ten days. **Crucial nuance:** Doren miscalculates *not* out of mustache-twirling villainy, but out of hubris, siloed intelligence, and inability to control local militant and contractor greed.

### Avenne Security Accord (6-Member Tension)
- **Intervention-Cautious Bloc:** **Kingdom of Avenne** (parliamentary checks, legal precision) and **Federation of Toren** (wealthy financier enforcing zero front-line personnel risk).
- **Frontline-Exposed Bloc:** **Republic of Orrin** (rail/industrial artery directly hurt by Dalen shutdown—most willing to commit trucks, armor, and reserves).
- **Domain-Focused Bloc:** **Maritime Commonwealth of Brey** (maritime insurance & rotary SAR, deeply wary of aircrew attrition) and **Republic of Nerris** (offshore cables & SIGINT, allergic to land quagmires).
- **Swing Host:** **Free Republic of Calder** (wants stability on its northern border without absorbing tens of thousands of refugees or becoming Draeven's primary target).

---

## 5. Non-State & Independent Ecosystem

- **Veycross Autonomy Movement (VAM):** Peaceful regional advocacy union founded in 2016 over border customs fees, rail layoffs, and bilingual signage. Condemns violence—yet suffers political scapegoating once its radical breakaway splinter acts.
- **Iron Marker (Breakaway Splinter, ~45–55 fighters):** Led by former rail-union mechanic **Piotr Maren**. Composed of displaced locals, opportunistic smugglers, and veterans with black-market small arms and surplus demolition gear. Paid indirectly via **Black Barge** cutouts to create "corridor instability"—later realizes he's being burned as a disposable deniable asset.
- **Bastian Risk & Transit Services (BRTS):** Third-party corporate security & logistics contractor (headquartered offshore in a low-regulation freeport outside Orthell). Employs ex-military drivers, technicians, and cyber-maintenance subcontractors. Cuts corners on Node 4 firmware to preserve margins, double-bills emergency diesel during chaos, and sends an unmarked survey tug to bury tampered cable evidence!
- **Oris Watch Logistics:** Reputable commercial maritime escort & AIS/hydrographic monitoring firm protecting merchant bulk carriers and tankers in the Gulf of Oris (background presence reinforcing that maritime commerce keeps running independent of warships!).
- **International Basin Relief (IBR):** Non-governmental humanitarian coalition running mobile clinics, water-purification trucks, family-tracing desks, and shelter supplies. Refuses armed military convoys parked next to tents to preserve neutrality and local trust.
- **Free Corridor Dispatch:** Small, financially scrappy regional investigative newspaper (led by reporter **Lina Teren**) with deep sources in rail unions, customs sheds, and municipal hospitals.
- **Black Barge Network:** Loose syndicates running shallow-draft fiberglass skiffs and rusted coal barges through **Sallow Canal** reeds at night—smuggling diesel, untaxed electronics, cigarettes, and (for the right price) sealed crates with zero ideological loyalty.

---

## 6. Daily Military & Institutional Texture

- **Soldiers' Lives:** Cold instant tea in dented steel thermoses, damp socks drying over diesel heater exhaust, waiting 40 minutes on a frozen radio check, arguments over mislabeled ration crates, handwritten letters tucked in waterproof zip bags, watching civilian farmers harvest late beets right past a sandbag berm.
- **Press & Information Environment:** Grainy smartphone videos uploaded from border villages circulate on commercial social platforms faster than classified intelligence summaries reach the Cabinet Room—forcing **Yuuka** and **Yuurei** to respond to public perception *before* facts are verified.
- **Media Fact-vs-Rumor Friction:** Both Selnor and Draeven cable outlets run breathless pundit panels blaming the other side within three hours of the Oct 4 derailment. Nobody waits for a forensic report.

---

## 7. Fact-vs-Fiction Clarity
- **Inspired by Real-World Systems:** Parliamentary coalition math, UNCLOS zones, NATO-style Role 1–4 medicine & joint staff functions, IHL AP I precautions, ICD-203 confidence standards, UN-CMCoord neutrality, private-contractor accountability gaps, rail/subsea fiber dependencies.
- **100% Original Fictional Invention:** Orthell, Ravelin Basin, all nine named nations/states, all cities/ports/rivers/highlands, all treaties, all organizations, all military units, all characters, and every Campaign I incident.

---

<a id="doc-08"></a>

## [DOCUMENT 08 / 12] `GEOGRAPHY_AND_ORGS.md`

**Source path:** `story-workspace/universes/one-warfare/GEOGRAPHY_AND_ORGS.md`

---

# ONE WARFARE — Geography Gazetteer & Organizations Directory

> [!CAUTION]
> **PRIVATE PRODUCTION DOCUMENTATION — NEVER PUBLISH.**
> Coordinates use a normalized `0..100` map grid (`x`: West -> East, `y`: North -> South) ready for Pass 2 `COMPANION_DATA.json` / `fablefold-diagram` rendering. Approximate real-world scale: **1 grid unit ≈ 4.5 km** (~2.4 nm) horizontally and vertically across the core Ravelin Basin sheet (~450 km × 450 km).

---

## 1. Master Geographical Gazetteer (Ravelin Basin & Approaches)

### A. Named Core Geographic Regions (Mandated by Brief)
| Name | Grid Anchor (`x, y` / Span) | Jurisdiction | Terrain & Geographical Description | Strategic / Civilian Importance | Key Connections |
|---|---|---|---|---|---|
| **Gulf of Oris** | `x: 0–32, y: 20–92` | International / Overlapping EEZs (Selnor, Draeven, Brey, Nerris) | Deep coastal maritime basin with seasonal autumn swells (2–3.5 m), foggy shoals, and narrowing northeast funnel off Port Talis. | Primary ocean trade artery carrying Orthell exports, fuel tankers, container traffic, and 3 subsea fiber trunks. | Port Talis, Port Varenka, Brey coast, Nerris island chain, Talis CLS. |
| **Veycross Borderlands** | `x: 42–76, y: 24–34` | Divided: North = Draeven Union; South = Republic of Selnor | Rolling mixed farmland, pine windbreaks, shallow drainage ditches, treaty stones, and cross-border rail/road spurs. | Politically sensitive frontier zone with mixed-heritage villages, customs checkpoints, and historical grievances. | Redwater Rail Gate, Caelen Crossing, Mirek Village, Sallow Canal, Alderstone Viaduct. |
| **The Naros Corridor** | `x: 28–80, y: 31–54` | Republic of Selnor (with Draeven 2014 transit rights) | 210-km multimodal transport belt: dual-track **Naros Freight Rail Line** + **Highway N-1** tracing the north-bank terrace and river valley. | Spine of regional trade carrying ~68% of Selnor inland freight and ~41% of Draeven southern industrial exports. | Port Talis <-> Halveth <-> Bramwell <-> Dalen Industrial Belt (spur north to Redwater Rail Gate). |
| **The Ravelin River** | Flows `x: 92, y: 48` -> `x: 28, y: 54` | International basin (headwaters east in Orrin; core in Selnor; tributary **Sallow Canal** north into Draeven) | Wide slow-moving navigable river (110–260 m wide in mid-valley; 3.5–7 m channel depth), flanked by willow dikes, gravel bars, and mist banks. | Commercial barge freight, drinking-water intake, hydroelectric cooling, seasonal crossing barrier during storms. | Bramwell Span, Sallow Canal, Kestrel Gorge, Halveth quays, Port Talis estuary. |
| **The Kestrel Highlands** | `x: 62–82, y: 29–44` | Republic of Selnor (northern crest borders Veycross) | Granite ridges (900–1,850 m), steep switchbacks, pine scree slopes, forestry tracks, and chronic autumn low-cloud inversions. | Dominates eastern flank of the Corridor; terrain-masks radar; overlooks Dalen approaches; brutal weather for helicopters. | Highgate Pass, Sable Gap, Selnor Ridge Radar Site 3, Harrowfield depot. |
| **Dalen Industrial Belt** | `x: 74–94, y: 44–62` | Primarily Republic of Selnor (eastern apron connects into Orrin) | Dense urban-industrial corridor: steel foundries, turbine plants, chemical yards, freight marshaling yards, and power substations. | Economic engine for Selnor & Orrin supply chains; houses critical regional grid & fiber-switching hub. | Dalen, Verne, Substation Alpha, Highway N-1, rail line east to Pellford (Orrin). |

### B. Cities, Ports, Infrastructure, Bases & Tactical Sites
| Name | `(x, y)` | Jurisdiction | Description | Strategic / Civilian Importance | Travel Connections & Times |
|---|---|---|---|---|---|
| **Port Varenka** | `(18, 18)` | Draeven Union | Ice-free northern deepwater harbor, concrete piers, drydocks, fuel farms, Western Fleet HQ. | Home port of *DVS Aldren* (Capt. Olin / Lt. Yuusha Kurose) and Draeven maritime task group. | ~160 km sea transit S-SE to Port Talis Approaches (~6–8 hrs @ 12–15 kts). |
| **Ostrav** | `(52, 10)` | Draeven Union | Major inland rail freight yard and heavy depot city north of the border. | Draeven Western Command staging hub for rail logistics and mechanized units. | ~85 km north of Redwater Rail Gate (~1.5 hrs rail; ~2 hrs convoy). |
| **Lomsk** | `(68, 18)` | Draeven Union | Border-adjacent garrison town with fuel storage and forward military airstrip. | Launching point for Draeven border "readiness patrols" and vanguard recon battalion. | ~50 km NE of Mirek Village (~1.2 hrs paved road). |
| **Kaldor** | *Off-map NE* | Draeven Union | Federal capital (~780 km NE of border, `DST` UTC+3). Seat of Parliament, Security Council, Foreign Ministry. | Political heart of Draeven Union; Yuurei Shiraishi, Deputy Minister Krelin, Ivar Doren operate here. | ~1 hr 25 min flight to Lomsk; ~9 hrs express rail to Ostrav. |
| **Redwater Rail Gate** | `(58, 28)` | Borderline (Selnor/Draeven joint customs) | Dual-track freight inspection yard, gantry scanners, concrete guard booths, signal switching shed. | **Ch. 1 Oct 4 derailment & ambush site.** Vital customs chokepoint connecting Naros Rail north to Ostrav. | ~14 km N of Caelen Crossing (~20 min drive); ~32 km N of Alderstone Viaduct. |
| **Caelen Crossing** | `(52, 31)` | Republic of Selnor | Border market town (pop. ~11,000), highway customs gate, freight truck park, small clinic. | Civilian displacement source; northern road gate onto Highway N-1. | ~18 km NW of Alderstone Viaduct (~25 min); ~78 km N of Halveth (~1.5 hrs). |
| **Mirek Village** | `(63, 30)` | Republic of Selnor (borderline) | Quiet farming & rail-worker village (~1,800 residents) beside treaty stones and **Sallow Canal** reeds. | Home of Marta Lind; crossed by Draeven recon vanguard mid-campaign; civilian flashpoint. | ~15 km E of Caelen; ~22 km NW of Highgate Pass. |
| **Sallow Canal** | `(60, 24–38)` | Shared border waterway | Narrow marshy dredged tributary connecting northern Draeven lumber depots south to the Ravelin River. | Used by **Black Barge Network** smugglers moving cargo blind of road checkpoints. | Shallow-draft boat: ~3–4 hrs border-to-Ravelin under fog. |
| **Alderstone Viaduct** | `(55, 35)` | Republic of Selnor | 380-m steel-and-concrete dual-track rail + two-lane road viaduct spanning a deep rocky gully. | **Critical northern Corridor chokepoint.** Yuuna's engineers reinforce (Ch. 5) and partially demolish approach span (Ch. 18). | ~55 km N of Bramwell (~1 hr convoy); ~25 km W of Highgate Pass. |
| **Highgate Pass** | `(69, 36)` | Republic of Selnor (Highlands) | Elevated paved two-lane mountain pass (1,180 m elevation) linking Veycross valley east toward Dalen. | Fastest heavy-truck route bypassing Bramwell; seized during Ch. 18 *The Long Night*. | ~36 km NE of Bramwell; ~52 km NW of Dalen (~1.2–1.5 hrs mountain haul). |
| **Sable Gap** | `(74, 41)` | Republic of Selnor (Highlands) | Narrow unpaved logging & utility track (1,340 m elevation) overlooking Dalen rail junction. | Flanking extraction corridor; site of Ch. 15 MEDEVAC ambush & Ch. 22 aerial deconfliction. | ~18 km SE of Highgate Pass (~45–60 min 4×4 in mud; ~15 min flight from Bramwell Field). |
| **Selnor Ridge Radar Site 3** | `(64, 41)` | Republic of Selnor | Fortified crest bunker, rotating S-band air-search radar, mast antennas, mobile SAM battery revetments. | **Yuusei Kurose's** Sector North command post guarding northern airspace & Highlands gap. | ~38 km NE of Bramwell (~50 min paved ridge road); ~18 km S of Alderstone (line of sight!). |
| **Harrowfield / Role 2 "Mercy-North"** | `(61, 39)` | Republic of Selnor | Converted steel-framed agricultural warehouse adjacent to Harrowfield regional road; tented trauma bays, generator shed, helipad. | **Yuuri Fujimoto's** forward surgical hospital; treats military AND civilian MASCAL patients. | ~14 min flight from Sable Gap; ~30 min ambulance run from Bramwell; ~75 min drive to Halveth Role 3. |
| **Oakhaven Reception Center** | `(53, 44)` | Republic of Selnor | Fairground pavilions, school gym, water-tanker yard, fenced IBR neutral clinic apron. | **Yuunagi Shiraishi's** primary displaced-civilian center (~3,200 evacuees by Ch. 16). | ~18 km NW of Bramwell (~25 min); ~62 km E of Halveth. |
| **Camp Orla** | `(58, 44)` | Republic of Selnor | Peacetime barracks & vehicle motor pool of Selnor 2nd Mechanized Brigade. | Ground staging yard, maintenance bays, fuel tanks. | ~15 km NE of Bramwell (~20 min). |
| **Bramwell** | `(56, 47)` | Republic of Selnor | Regional transit city (pop. ~95,000); **Bramwell Span** concrete river bridge + **Bramwell Joint Airfield** (asphalt runway, rotary apron). | Mid-corridor nerve center; staging base for **Brey No. 4 Rotary Det. (`Kite-7`)**; Ch. 22 pontoon crossing just north of city bends. | ~72 km E of Halveth (~1.25 hrs rail / ~1.5 hrs highway); ~108 km W of Dalen. |
| **Halveth** | `(40, 50)` | Republic of Selnor | Parliamentary capital (pop. ~1.1M), riverside stone ministries, Cabinet Office, MoD, Central Military Hospital (Role 3). | **Yuuka Kanzaki's** seat; political/media/strategic headquarters. | ~54 km E of Port Talis (~50 min rail / ~1 hr highway). |
| **Port Talis & Talis CLS** | `(28, 54)` | Republic of Selnor | Deepwater container/fuel port, small Selnor naval patrol pier, fenced coastal **Cable Landing Station (CLS)**. | Selnor maritime lifeline; **Langley Verica's** initial forensic site; Ch. 22 offshore maritime deconfliction zone. | Open sea west into Gulf of Oris; rail terminus of Naros Corridor. |
| **Dalen & Substation Alpha** | `(80, 52)` | Republic of Selnor | Industrial city (pop. ~240,000); turbine/steel factories + high-voltage grid & **ROIC Fiber Node 4**. | Supplies national industry & rail power; partial transformer fire in Ch. 18 blacks out east valley. | ~36 km W of Verne (~40 min); ~108 km E of Bramwell. |
| **Verne** | `(88, 49)` | Borderline (Selnor/Orrin) | Quiet eastern rail-interchange town. | Key logistics rail throat connecting ASA supplies from **Orrin** into Selnor! | ~68 km NW of Pellford (~1.2 hrs convoy). |
| **Pellford (FLH South)** | `(92, 68)` | Republic of Orrin (ASA) | Sprawling rail depot, fuel-bladder farm, bonded warehouses, customs gate. | **Yuume Minase's** Forward Logistics Hub South supporting *Operation Stillwater*. | ~185 km SE of Bramwell (~4–5 hrs loaded truck convoy depending on pass closure). |
| **Calder Station** | `(48, 68)` | Free Republic of Calder (ASA) | Secure low-profile campus south of border hills: operations vaults, briefing rooms, neutral diplomatic annex. | **ASA Joint Intelligence Fusion Center** (**Yuuko**, **Yuuki**, **Yuumi**, Gen. Montal) & Ch. 24 **Calder Interim Accord** summit site! | ~85 km S of Halveth (~1.5 hrs highway / ~30 min helicopter). |
| **Avenne City** | `(62, 82)` | Kingdom of Avenne (ASA) | Historic coastal-bay capital, seat of **ASA Secretariat** and diplomatic council chambers. | Political headquarters of the six-member Accord (off-scene consultations + Ch. 8 video/live summit). | ~110 km SE of Calder Station. |
| **Brey Naval/Air Station** | `(32, 80)` | Commonwealth of Brey (ASA) | Southern Gulf port & aviation repair depot. | Home base of **No. 4 Joint Rotary Det.** (flight-hour depot maintenance & spare blades). | ~125 nm S of Port Talis Approaches (~1 hr 15 min ferry flight to Bramwell). |
| **Nerris Listening Station** | `(10, 66)` | Republic of Nerris (ASA) | Offshore rocky island chain housing long-range coastal/HF SIGINT antenna arrays. | Raw intercepts fed to **Yuuki Fujimoto** at Calder Station; submarine cable corridor runs west past island shelf. | Encrypted sat/fiber feed to Calder Station (negligible latency, bandwidth-capped). |
| **Toren Capital** | *Off-map SE* | Federation of Toren (ASA) | Wealthy financial/procurement hub (~420 km SE of Calder). | Issues fuel credits, medical stock, and strict no-combat national caveats. | Freight flights into Pellford. |
| **Meren Free City** | *Off-map WNW* | Canton of Meren (neutral) | Historic neutral maritime-alpine city-state across outer Gulf (~340 nm WNW of Port Talis). | Headquarters of **Teraline Forensics** (**Langley Verica**) & neutral treaty-monitoring observers. | Ferry/regional flight to Port Talis (~1.5 hrs flight / overnight commercial ferry). |

*Map Note:* **Travel-time sanity check:** Every character move across Chapters 01–25 obeys the exact distances/times above. Example: **Langley** cannot jump from Talis CLS to Dalen Substation Alpha instantaneously—that cross-country trip requires ~250 km (~4 hrs rail/car via Halveth & Bramwell, longer once Highgate closes!).

---

## 2. Military Orders of Battle & Institutional Hierarchy

### A. Republic of Selnor Armed Forces & Government
- **Civilian Executive:** Prime Minister **Martin Halden** -> Cabinet Security Committee (Defense Minister **Victor Sorel**, Foreign Minister, Interior Minister) <- Advised by **National Security Secretariat** (**Yuuka Kanzaki**, Senior National Security Adviser).
- **Joint Operations Command (Halveth):** Brig. Gen. **Henrik Valen**.
  - **2nd Mechanized Brigade** (Camp Orla / Bramwell): Task Force North (**Maj. Stefan Reik**).
    - **1st Combat Engineer Company** — **Capt. Yuuna Kanzaki** (`Sgt. Dana Moric` 2IC, `Cpl. Lukas Brel` demo NCO [KIA Ch. 18], ~105 sappers, bridging/dozers/demolition rigs).
    - **Mechanized Infantry Platoon "A-2"** — **Lt. Owen Darek** (wheeled IFVs, ~34 troops).
  - **Air-Defense Command — Sector North** (Radar Site 3): **Capt. Yuusei Kurose** (rotating search radar + 2 mobile medium-range SAM launchers + highland MANPADS teams).
  - **Army Medical Corps — Role 2 "Mercy-North"** (Harrowfield): **Maj. Dr. Nadia Kest** (CMO), **Capt. Dr. Yuuri Fujimoto** (trauma surgeon), ~42 medics/nurses/anesthetists, 18 holding beds (surge to 32 cots).
  - **Civil-Affairs Directorate (Oakhaven / Basin-wide):** **Capt. Yuunagi Shiraishi** (liaison to municipal authorities, IBR, and evacuation bus coordinators).
  - **Border Guard Service & Gendarmerie:** Under Interior Ministry (controls Redwater Rail Gate; executes lawful warrant arrests such as Piotr Maren in Ch. 22).
  - **Selnor Coast Guard / Patrol Squadron:** 4 small offshore patrol boats at Port Talis (not blue-water navy!).

### B. Draeven Union Armed Forces & Government
- **Federal Executive (Kaldor):** Federal President *(distant institutional figure, off-page)* -> **Security Council** (Deputy Secretary **Ivar Doren**, hardliner faction) vs. **Ministry of Foreign Affairs** (Deputy Minister **Tomasz Krelin** -> **Yuurei Shiraishi**, Senior Diplomatic Intelligence Liaison).
- **Western Fleet (Port Varenka):** Rear Adm. **Viktor Halen**.
  - **Frigate *DVS Aldren*** (~4,400 tons, multi-mission radar/SAM/ASW/deck gun): **Capt. Marek Olin** (CO), **Cmdr. Ilse Korr** (XO), **Lt. (Sr.) Yuusha Kurose** (Operations Officer — tactical picture, surface track ID, ROE verification, comms watch).
  - Supporting flotilla: *DVS Brem* (patrol corvette), *DVS Solvik* (fleet oiler), 2 coastal patrol boats (*one rogue CO attempts Ch. 22 blockade stunt under verbal Doren-network pressure!*).
- **Western Border Ground Group (Ostrav / Lomsk):** Mechanized brigades stationed north of Veycross; **1st Recon Battalion** briefly crosses ~3 km past Mirek Village mid-campaign; vanguard elements support Ch. 18 highland push before withdrawing under Krelin's stand-down order in Ch. 22.

### C. Avenne Security Accord — *Operation Stillwater* (Authorized Oct 14, Ch. 8)
- **Force Commander (Calder Station):** **Gen. Claire Montal** (Kingdom of Avenne) — answers to 6-nation Accord Council (unanimity + national caveat cards!).
- **ASA Maritime Liaison:** **Cmdr. Peter Harren** (Avenne Navy).
- **Office of Operational Law (J-LEG / Legal Adviser):** **Maj. Yuumi Tachibana** (Avenne Judge Advocate Corps).
- **Joint Intelligence Fusion Center (`Calder Station`):**
  - **All-Source Fusion Lead:** **Yuuko Tachibana** (Calder national, civilian defense analyst).
  - **SIGINT / EW Desk (detached from Nerris):** **Yuuki Fujimoto** (Nerris SIGINT Directorate).
- **Forward Logistics Hub South (`Pellford`, Orrin):** **Deputy Director Goran Savic** (Orrin) -> **Capt. Yuume Minase** (Procurement, fuel allocation, contractor billing audits).
- **No. 4 Joint Rotary Detachment (`Bramwell Joint Airfield`):** 4 medium twin-engine utility/MEDEVAC helicopters (`Kite` flight; **Flt. Lt. Yuura Minase** piloting *Kite-7*, **WO Benji Taro** aircrew chief/hoist operator).
- **Ground Reserve Contribution:** 1 Orrin mechanized infantry liaison company (**Sgt. Maj. Kaleb Ryn** attached forward in Ch. 15) + engineering pontoon module from Brey (delivered Ch. 21–22).
- **National Caveat Matrix (Enforced by Yuumi!):**
  - *Avenne:* Defensive stabilization only; zero cross-border strikes into Draeven territory.
  - *Toren:* Funding, medical stock, and fuel credits ONLY; zero Toren personnel/subcontractors north of Bramwell.
  - *Brey:* MEDEVAC/SAR and littoral patrol; rotary crews retain abort authority on severe weather/icing/unprotected ground fire.
  - *Nerris:* SIGINT/EW monitoring only; zero forward ground observers.
  - *Orrin:* Logistics + engineering + limited defensive convoy escort inside Selnor borders.
  - *Calder:* Hosts Fusion Center & neutral summit talks; restricts combat staging from Calder soil.

### D. Independent / Non-State Actors
- **Teraline Forensics (Meren):** Accredited commercial-regulatory telecom forensics firm; **Langley Verica** holds a signed bilateral audit letter from ROIC's insurer + Selnor's Ministry of Transport granting read-only diagnostic access to **Talis CLS** and **Dalen Node 4**.
- **ROIC:** Board answers to public-private shareholders across Selnor, Orrin, and international funds (execs off-page; compliance auditors in Halveth).
- **BRTS:** Regional Operations Director **Julian Voss** manages convoy escorts, fuel subcontracts, and Node 4 maintenance relay subcontractors.
- **IBR:** Field Director **Dr. Sabine Holt**, ~60 local/international medical, water, and tracing staff inside Selnor.
- **VAM / Iron Marker:** Civic spokespeople (Veycross) vs. **Piotr Maren**'s ~45–55 militant splinter cell (hiding in Kestrel Highlands timber camps).
- **Free Corridor Dispatch:** Reporter **Lina Teren** + small editorial desk in Halveth.
- **Black Barge Network:** Unaffiliated boatmen along Sallow Canal (zero unified commander).

---

<a id="doc-09"></a>

## [DOCUMENT 09 / 12] `TIMELINE.md`

**Source path:** `story-workspace/universes/one-warfare/TIMELINE.md`

---

# ONE WARFARE — Master Franchise & Campaign I Timeline Ledger

> [!CAUTION]
> **PRIVATE PRODUCTION DOCUMENTATION — NEVER PUBLISH.**
> Verified against the real 2027 Gregorian calendar (`2027-10-04` = Monday; `2027-11-01` = Monday; `2027-11-19` = Friday; `2027-12-12` = Sunday).
> Time zones: **`OST` = Orthell Standard Time (UTC+2)**; **`DST` = Draeven Western Time (UTC+3 = OST + 1 hr)**; **`NST` = Nerris Time (UTC+1 = OST − 1 hr)**.

---

## 1. Permanent Franchise Chronology (Multi-Era)

| Era / Period | Status | Events | Related Projects |
|---|---|---|---|
| `1992–1995` | `CONFIRMED CANON (AU Baseline)` | Post-realignment border treaties set Selnor/Draeven/ASA boundaries & Meren neutrality charter. (Pre-1992 history `UNRESOLVED`.) | Prequel A (optional framing) |
| `1996` (rev. `2011`) | `CONFIRMED CANON (AU Baseline)` | Universal ratification of **Orthell Humanitarian Conventions (OHC)**. | Franchise-wide |
| `1998` | `CONFIRMED CANON (AU Baseline)` | Adoption of **Orthell Maritime Charter** (12/24/200 nm zones). | Franchise-wide / Spin-Off B |
| `2001` / `2006` / `2009` | `CONFIRMED CANON (AU Baseline)` | Founding of **Avenne Security Accord (ASA)** (`2001`: Avenne, Brey, Orrin, Toren); **Calder** joins (`2006`); **Nerris** joins (`2009`). | Prequel A |
| `2014-05-14` | `CONFIRMED CANON (AU Baseline)` | **Treaty of Bramwell** signed (15-year commercial corridor transit to 2029). | Prequel A |
| `2016` | `CONFIRMED CANON (AU Baseline)` | **Veycross Autonomy Movement (VAM)** founded as civic trade-advocacy union. | Prequel A |
| `2019-09-18` | `CONFIRMED CANON (AU Baseline)` | **Halveth Protocol** grants Selnor ASA Associated Partner status. | Prequel A |
| `2022–2026` | `UNRESOLVED` *(except ROIC relay below)* | Specific intelligence rivalries, early officer deployments, Draeven factional shifts. | Prequel B, Prequel C |
| `2025-11`–`2026-10` | `CONFIRMED CANON (AU Baseline)` | **ROIC** installs upgraded rail signaling & optical telemetry at Dalen Node 4 / Talis CLS, leaving an unpatched legacy **BRTS**-linked vendor VLAN relay active. | Campaign I cause |
| **`2027-10-04`–`2027-12-12`** | **`PLANNED DEVELOPMENT` (Campaign I)** | ***ONE WARFARE: The Quiet Front*** (see §2 below). | **Campaign I** |
| `2028-Q1`–`Q2` | `SPECULATIVE / DEFERRED` | Selnor 2028 parliamentary commission; Alderstone Viaduct reconstruction begins; BRTS/ROIC tribunal filings. | Inter-campaign background |
| `2028+` (`UNRESOLVED`) | `PLANNED DEVELOPMENT (Deferred)` | ***ONE WARFARE: The Broken Shield*** — exact start year, theatre & cast `UNRESOLVED`. | **Campaign II** |
| `UNRESOLVED` | `PLANNED DEVELOPMENT (Deferred)` | ***ONE WARFARE: No Safe Horizon*** — exact era & cast `UNRESOLVED`. | **Campaign III** |
| `UNRESOLVED` | `PLANNED DEVELOPMENT (Deferred)` | Spin-Offs A–E (*Black Signal*, *Blue Watch*, *Dust and Iron*, *Lifeline*, *Broken Frequency*) — exact chronological anchors decided at Pass 1 of each spin-off. | Spin-Offs A–E |

---

## 2. Campaign I Detailed Master Timeline Ledger (`2027-10-04` to `2027-12-12`)

| Ch | Date & Day (2027) | Local Time / TZ | Location(s) | Key Characters Present | Assignment / Travel & Operational Duration | Injuries / Recovery / Personnel / Equipment / Logistics State | Political / Strategic Shift |
| :---: | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **01** | Mon, Oct 4 | `07:30–19:30 OST` | Caelen Crossing, Redwater Rail Gate, Halveth edge | Yuuna (Camp Orla briefing tag), Yuuka (Halveth notice), Border Guards, rail crew | Freight derailment & gunfire at `14:12 OST` (`15:12 DST`). 20-min response from Caelen. | **2 Selnor border guards wounded; 1 Draeven freight inspector KIA.** Rail track blocked both ways; freight backlog starts. | Rumors ignite in Halveth & Kaldor cables within 3 hrs; Redwater closes indefinitely. |
| **02** | Tue, Oct 5 | `06:00–22:00 OST` | Calder Station, Talis CLS | Yuuki, Yuuko, Langley | SIGINT burst capture (~14 hrs post-incident); Langley arrives Port Talis by morning ferry from Meren (`~10:30 OST` after overnight sail / early flight `1.5 hrs`). | Zero combat casualties. Langley logs **3.4-sec NTP skew + loopback** on commercial VLAN (`CLU-002`). | Conflicting agency memos reach Halveth & ASA; core information gap unresolved. |
| **03** | Wed, Oct 6 | `08:30–23:00 OST` | Halveth (Cabinet Office) | Yuuka, PM Halden, Min. Sorel, Gen. Valen | Emergency Cabinet session (~4 hrs) + ASA video consult (`19:00 OST`). | Zero combat. Selnor border readiness shifted to **Stage 2 Alert**. | Hawks demand mobilization; Halveth invokes **Halveth Protocol** consultations (no Article-4 guarantee!). |
| **04** | Thu–Fri, Oct 7–8 | `05:30–18:00 OST` | Pellford (Orrin), Radar Site 3 | Yuume, Dep. Dir. Savic, Yuusei | Night-shift rail inventory check + Fri radar watch rotation (18 hrs continuous for Yuusei!). | Fuel reserves audited at **61% paper strength**; spare SAM waveguide modules delayed; BRTS riders spotted (`CLU-004`). | Readiness ≠ capability; Pellford begins staging trucks pending ASA vote. |
| **05** | Sat, Oct 9 | `06:15–17:45 OST` | Camp Orla -> Alderstone Viaduct | Yuuna, Sgt. Moric, Cpl. Brel, Lt. Darek, Maj. Reik | 1st Eng. Co. convoy `55 km` (~1.2 hrs) north to inspect & reinforce Alderstone abutment. | Culvert tampering discovered (`CLU-005`) — **1 sapper minor hand laceration** clearing debris; UXO/rigged wire secured without blast. | First military-civilian friction at border roadblock; task expands to permanent abutment guard. |
| **06** | Mon, Oct 11 | `08:00–21:00 DST` (`07:00–20:00 OST`) | Port Varenka -> Northern Gulf | Yuusha, Capt. Olin, Cmdr. Korr | *DVS Aldren* leaves pier (`11:30 DST`), sails S-SE at `14 kts` (~6.5 hrs to outer station). | Ship at **100% fuel/stores**, crew fatigued slightly from recalled weekend leave. | Draeven Western Fleet ordered to "commercial corridor escort posture." |
| **07** | Tue, Oct 12 | `07:00–22:30 OST` | Harrowfield (Mercy-North), Oakhaven | Yuuri, Dr. Kest, Yuunagi, Dr. Sabine Holt | Role 2 conversion & depot setup (~10 hrs); Oakhaven opens first 2 fairground halls (`~420 early evacuees`). | Mercy-North: **18 cots online (surge 32)**, cold-chain blood **low (24 units O-neg)**. Treats 2 Oct 4 guards + 6 injured derailment civilians. | Civilian displacement begins straining regional ambulances; IBR insists on zero armed parking at Oakhaven. |
| **08** | Thu, Oct 14 | `09:00–23:45 OST` | Calder Station + Avenne link | Yuumi, Yuuka, Gen. Montal, Cmdr. Harren | Full-day 6-nation accord summit (Yuuka drives `85 km` S, `1.5 hrs`); night vote `22:40 OST`. | Zero combat. 6 national caveat cards ratified into ROE sheet. | ***Operation Stillwater* authorized** (defensive stabilization only; zero cross-border strikes!). |
| **09** | Sat, Oct 16 | `05:45–19:30 OST` | Alderstone / Highgate approach, Mirek edge | Yuuna, Lt. Darek, Maj. Reik, Sgt. Moric | BRTS fuel convoy ambushed near Highgate turnoff (`09:10 OST`); 2nd Mech. responds (~35 min). | **3 BRTS guards + 1 Selnor rifleman wounded** (evac'd to Mercy-North). **2 trucks burned; Iron Marker spotted.** Draeven recon crosses ~3 km near Mirek by dusk. | Crisis officially exceeds policing; sustained armed confrontation begins. |
| **10** | Mon, Oct 18 | `13:00–21:30 OST` | Bramwell Field -> Highgate flank -> Radar Site 3 | Yuura, WO Taro, Yuusei | *Kite-7* flies `15 min` hop to pick up stranded forward relay/spotter pair; total sortie `1.8 hrs` in 400-m ceiling fog. | Zero casualties; **near-miss IFF clutter** reveals radar-valley blind spot over Sable Gap (`CLU-007`). | Air-ground-air-defense comms lag exposed; flight-hour spare blades flagged short. |
| **11** | Wed, Oct 20 | `08:00–17:30 OST` | Pellford (FLH South) | Yuume, Dep. Dir. Savic, BRTS liaison | Audit of 22 fuel/parts manifests; `Verne -> Dalen` convoy delayed `4 hrs` by mud & customs. | Fuel drops to **~5.5 days reserve** north of Bramwell; **double-billed invoice batch** found (`CLU-008`). | Operational planners forced to cap armored patrol mileage; Savic tells Yuume to hold report. |
| **12** | Thu, Oct 21 | `08:30–22:00 OST` / `09:30–23:00 DST` | Calder Station, Port Talis/Dalen link, Kaldor | Yuuki, Yuuko, Langley *(still at Talis -> prepares inland trip)*, Yuurei | Parallel morning intel fusion + evening Kaldor briefing (1-hr TZ offset explicitly logged!). | Zero combat. *Langley* barred temporarily from Node 4 pending ROIC countersignature (`CLU-009`). | Competing intel narratives harden; **Yuurei** sees first odd wording inside Doren's annex (`CLU-010`). |
| **13** | Sat, Oct 23 | `09:00–21:00 OST` | Calder Station / Halveth link | Yuumi, Gen. Montal, Brig. Gen. Valen, Cmdr. Harren | Dispute over proposed shelling of **Sable Gap timber barn** near civilian shepherd hamlet (`4 hrs` urgent review). | Zero combat. Operation revised to warning + encirclement patrol instead of blind artillery. | Establishes Yuumi's red line under OHC Art. 51/57; creates friction with impatient Selnor hawks. |
| **14** | Sun–Mon, Oct 24–25 | `18:00–04:30 DST` (`17:00–03:30 OST`) | Gulf of Oris (18–26 nm NW of Port Talis) | Yuusha, Capt. Olin, Cmdr. Korr *(+ brief Halveth beat: Yuuka's 39th birthday unopened card)* | *DVS Aldren* tracks dark AIS-off tug near subsea cable (`22:15 DST`). Close-pass near neutral feeder & Brey cutter (`01:40 DST`). | Warning shots fired across bow; **zero collision impact (<180 m close-pass); 1 sailor bruised during hard rudder turn.** Tug escapes N (`CLU-011`). | Maritime risk spikes; marine-insurance rates jump again; Yuusha earns Olin's quiet trust. |
| **15** | Tue–Wed, Oct 26–27 | `19:30–03:15 OST` | Bramwell -> Sable Gap -> Mercy-North | Yuura, WO Taro, Yuuri, Dr. Kest, Sgt. Maj. Ryn | Night MEDEVAC sortie `2.2 hrs` total flight (fog + icing + ground fire); Role 2 OR run through `03:10 OST`. | **WO Taro: shrapnel right forearm (grounded!).** **2 wounded infantry saved.** **Sgt. Maj. Kaleb Ryn dies on OR table (`02:48 OST`).** *Kite-7* grounded 48 hrs for rotor-blade/tailpatch inspection. | Heavy operational/emotional cost; air-abort protocol tightened. |
| **16** | Thu, Oct 28 | `07:30–19:00 OST` | Oakhaven Reception Center | Yuunagi, Dr. Sabine Holt, Marta Lind, Lina Teren | Influx pushes camp to **~3,200 displaced civilians**; water-rumor riot (`14:20 OST`); shelter-schoolhouse incident filmed nearby (`16:05 OST`). | **4 minor riot injuries (bruises/cut brow);** 10% water stock spilled during scuffle. **Marta Lind mentions midnight Sallow Canal barges (`CLU-013`).** | Civilian event turns political; Lina Teren obtains schoolhouse video + leaked contractor rumor. |
| **17** | Sat, Oct 30 | `08:00–23:30 OST` / `09:00–00:30 DST` | Halveth, Kaldor | Yuuka, PM Halden, Min. Sorel, Lina Teren, Yuurei | *Free Corridor Dispatch* publishes leak `09:00 OST`; parliamentary uproar through night. **Yuurei** checks archive in Kaldor (`21:00 DST`). | Zero combat. Selnor coalition loses 2 wavering MPs to abstention. **Yuurei spots `OST` timestamp on supposedly `DST` attack order (`CLU-014`).** | Government legitimacy shaken in Halveth; Pragmatist-Hardliner fracture opens in Kaldor. |
| **18** | **Mon–Tue, Nov 1–2** | **`20:00–06:30 OST`** (`21:00–07:30 DST`) | Alderstone, Highgate, Radar Site 3, Dalen, Mercy-North, Gulf of Oris | Yuuna, Moric, Brel, Darek, Yuusei, Yuura *(different airframe: Kite-4!)*, Yuuri, Dr. Kest, Yuusha, Olin | ***THE LONG NIGHT*** (~10.5 hrs simultaneous crisis). Storm ceiling `180 m`, Substation Alpha breaker trip `22:08 OST` blacks out east valley + spoofs datalinks! | **Cpl. Lukas Brel KIA (01:14 OST, Alderstone).** **Sgt. Dana Moric severe left-leg crush/shrapnel.** **Alderstone rail-approach span demolished.** **Highgate Pass crest LOST to Iron Marker + Draeven vanguard.** **Dalen transformer #2 fire.** **Mercy-North hits MASCAL T4 expectant triage.** **12 Selnor KIA / 31 WIA + 7 civilians KIA across Highgate/Mirek.** *DVS Aldren* halts firing on miscalibrated tanker. | Toren freezes contractor flights; Avenne demands ceasefire inquiry; Highway N-1 severed! |
| **19** | Wed, Nov 3 *(+ Nov 4 note)* | `07:00–20:00 OST` | Alderstone S bank, Mercy-North, Pellford | Yuuna, Lt. Darek, Yuuri, Dr. Kest, Yuume, Dep. Dir. Savic | Aftermath triage, vehicle recovery, emergency audit (~24–48 hrs stabilization). | 2nd Mech. down to **~58% combat effectiveness**; Selnor north-bank reserves **<3 days diesel**; Yuume uncovers **double-billed winter fuel (`CLU-015`)**. | Key realization: brute escalation breaks Selnor's economy & ASA coalition faster than Draeven vanguard. |
| **20** | Fri, Nov 5 *(+ Nov 6 note)* | `08:00–23:55 OST` | Dalen Node 4, Calder Station, Kaldor courier | Langley *(drove 4 hrs via Halveth-Bramwell south road!)*, Yuuki, Yuuko, Yuumi, Yuurei *(courier)*, Yuuka *(secure call)* | Forensic relay extraction at Node 4 (`11:30 OST`) -> hash verified with Calder (`17:40 OST`); encrypted diplomatic packet leaves Kaldor (`21:00 DST`). | Zero combat. Physical relay serial traced to BRTS subcontractor (`CLU-016`); **Yuuki** correlates RF drift + Marta's barge times (`CLU-003`, `CLU-013`). **ICD-203 confidence assessment completed.** | First credible diplomatic off-ramp emerges; uncertainties preserved honestly. |
| **21** | Sun–Mon, Nov 7–8 | `10:00–02:00 OST` | Calder Station + Halveth link | Yuuka, Yuumi, Gen. Montal, Brig. Gen. Valen, Cmdr. Harren, Min. Sorel *(link)* | 16-hr emergency summit; *Operation Quiet Anchor* approved `01:45 OST` (Mon Nov 8). | Brey pontoon module convoy dispatched from Pellford/Bramwell (`~18 hrs` prep to Nov 9 dawn); **BRTS operating license suspended**. | Selnor rejects cross-border offensive; 48-hr deconfliction window opened to Kaldor Pragmatists. |
| **22** | **Tue–Wed, Nov 9–10** | **`04:30–10:30 OST`** (`05:30–11:30 DST`) | Ravelin bend N of Bramwell, Sable Gap, Port Talis Approaches, Radar Site 3, Mercy-North, Oakhaven | Yuuna, Darek, Yuura (*Kite-7* cleared!), Yuusei, Yuusha, Olin, Korr, Yuume, Yuunagi, Holt, Yuuri, Yuuki, Yuuko, Langley | ***THE LAST OPERATION*** (~30 hrs active window). Pontoon assembly (`~4.5 hrs` under smoke & harassment), evacuation buses, EW spoofing, patrol-boat standoff. | **3 sappers minor/moderate shrapnel; 1 civilian bus driver injured (saved by Yuuri);** *no KIA in final op.* **Piotr Maren captured** by Selnor gendarmes near Sable Gap (`06:15 OST`). Draeven vanguard withdraws north of line (`09:20 OST`). Rogue patrol boat turns back (`08:40 DST`, `CLU-017`). | Highgate Pass demilitarized; Iron Marker cell collapses; Alderstone remains broken. |
| **23** | Thu, Nov 11 *(+ Nov 12–13)* | `08:00–19:30 OST` | Alderstone, Mercy-North, Calder Station | Yuuna, Yuuri, Yuumi, Yuume | UXO sweep, memorial roll call for Brel/Ryn/fallen, legal docket drafting. | Preliminary tribunal docket names **BRTS (Voss), ROIC negligence**, AND refers **Selnor Oct 28 schoolhouse breach** to military board. | Public grief collides with anger over contractor impunity; press demands full 2028 inquiry. |
| **24** | Tue–Fri, Nov 16–19 | `09:00–18:30 OST` | Calder Station Diplomatic Annex | Yuuka, Yuurei, Dep. Min. Krelin, Yuumi, Gen. Montal, Meren Observer | 4 days formal talks; **Calder Interim Accord signed Fri, Nov 19, `17:10 OST`.** | Ceasefire verified; **4-km demilitarized strip** along Veycross; joint rail/river inspections; **Doren quietly reassigned/suspended** in Kaldor (NOT arrested). | Imperfect peace: Selnor PM survives no-confidence vote via 2028 commission pledge; tensions linger. |
| **25** | **Sun, Dec 12** | `07:45–16:30 OST` | Halveth, Alderstone, Mercy-North, Oakhaven, Radar Site 3, Bramwell, Pellford, Calder, Port Varenka, Kaldor, Port Talis Ferry | All 13 principals across independent scenes (NO forced group reunion!) | 23 days post-accord / 69 days post-Oct 4. Short winter daylight (`07:55–16:35 OST`). | **Moric** in Halveth Rehab (cane/brace, recovering); **WO Taro** light deck duty (sling off, grip rehab); **temp steel trusses** rising beside Alderstone pier; **Yuuki** took 14 hrs sleep after Nov 30 birthday! | Complete emotional & narrative closure; zero cliffhanger; wider world stays alive. |

---

## 3. Daylight & Travel Sanity Checks
- **Oct 4, 2027:** Sunrise ~07:05 OST, Sunset ~17:20 OST. Redwater incident (`14:12 OST`) occurs in crisp grey afternoon daylight.
- **Nov 1–2, 2027 (*Long Night*):** Sunset ~16:48 OST; storm blackout plunges Dalen east valley into pitch darkness from `22:08 OST` until dawn ~07:35 OST.
- **Dec 12, 2027:** Cold clear-to-drizzle winter sunrise ~07:55 OST; afternoon ferry sails ~15:40 OST before early dusk ~16:35 OST.
- **Distance Enforcement Verified:** Zero instantaneous cross-country teleports. Langley's move `Port Talis -> Dalen Node 4` (`~250 km`) takes ~4 hrs driving via south bank between Ch. 12 and Ch. 20 (she departs Nov 4 afternoon/Nov 5 early morning, NOT mid-scene!). Yuuka drives `85 km` (`1.5 hrs`) Halveth <-> Calder on Ch. 8 & Ch. 21/24. Yuusha's *DVS Aldren* operates strictly inside the northern Gulf of Oris (`6–8 hrs` south of Port Varenka).

---

<a id="doc-10"></a>

## [DOCUMENT 10 / 12] `CONTINUITY.md`

**Source path:** `story-workspace/universes/one-warfare/CONTINUITY.md`

---

# ONE WARFARE — Continuity Ledger & State Baseline

> [!CAUTION]
> **PRIVATE PRODUCTION DOCUMENTATION — NEVER PUBLISH.**
> Updated after each Pass 2 drafting batch. Currently reflects the **Pass 1 Pre-Drafting Baseline + Planned Campaign I End-State** (marked `PLANNED`, NOT yet `CONFIRMED CANON` until Pass 2 manuscript completes and is approved).

---

## 1. Isolation, Canon & Compliance Checks (Pass 1)

| Check | Status | Verification |
|---|---|---|
| Fresh-start universe (zero prior ONE WARFARE drafts imported) | **PASS** | Zero pre-existing `one-warfare` directories or files found in repository; all nations, geographies, treaties, units, and characters designed fresh from this brief. |
| Sacred Timeline isolation | **PASS** | `continuity_category: "AU"`; zero edits to `canon-packs/yuu-household/`; zero Fukuoka/Mizuno/*Yuu-kai*/mansion/2005–2008 imports. |
| Shared surnames ≠ kinship | **PASS** | All 6 surname pairs (`Kanzaki`, `Fujimoto`, `Minase`, `Tachibana`, `Kurose`, `Shiraishi`) explicitly unrelated individuals; verified zero inherited sibling/cousin ties. |
| All 13 characters human & female (`she/her`) | **PASS** | Explicitly verified for all 13 — including **Yuusei Kurose** (`she/her`) and **Langley Verica** (`human-au`, zero robotic/artificial/supernatural traits). |
| Self-insert exclusion (no Edgi Axel / Axel Zeed) | **PASS** | Zero user-surrogate characters anywhere in principal cast, supporting cast, or world history. |
| Zero forced 12/13 plot mechanics | **PASS** | Unit sizes, ASA member count (`6`), treaties, and threats have zero symbolic connection to 12 or 13. |
| Existing Fablefold universes untouched | **PASS** | No edits to any other folder in `story-workspace/universes/`, `src/`, `supabase/`, or pre-existing modified guideline files. |

---

## 2. Character Interaction & Meeting Matrix (Campaign I — Prevents Forced Reunions!)

| Pair | Shared Surname? | Meet in Person in Campaign I? | Actual Contact Type |
|---|---|---|---|
| **Yuuna & Yuuka** | Yes (`Kanzaki`) | Brief once (Ch. 23/25 Halveth corridor/briefing edge) | Professional only — zero kinship, dry respect across tactical vs. strategic worlds. |
| **Yuuri & Yuuki** | Yes (`Fujimoto`) | **No** | Never meet; indirect chain (SIGINT warning -> evacuation -> Mercy-North caseload). |
| **Yuura & Yuume** | Yes (`Minase`) | Yes, brief friction (Ch. 11/19 Pellford/Bramwell fuel flightline) | Professional clash over spare rotor parts & fuel authorizations. |
| **Yuumi & Yuuko** | Yes (`Tachibana`) | Yes (frequent, Calder Station) | Daily fusion-cell professional friction (concise legal rigor vs. sprawling data depth). |
| **Yuusei & Yuusha** | Yes (`Kurose`) | **No** | Never meet; opposing militaries — poignant thematic mirror on calm watch discipline. |
| **Yuurei & Yuunagi** | Yes (`Shiraishi`) | Brief chilly encounter (Ch. 24 Calder corridor) | Opposing nations; zero warmth, zero family tie. |
| **Yuuki & Langley** | No | Yes (Ch. 20 Calder secure video / Ch. 22 live sync; **no forced buddy hug!**) | Mutual dry-wit respect across raw signal drift & forensic packet captures. |
| **Yuuri & Yuunagi** | No | Yes (Ch. 07, Ch. 16, Ch. 22) | Steady medical-humanitarian working trust. |
| **Yuura & Yuuri** | No | Yes (Ch. 15, Ch. 22 handoffs at Mercy-North helipad) | Somber professional trust forged by Sgt. Maj. Ryn's death. |
| **Yuura & Yuusei** | No | Radio voice only (Ch. 10, Ch. 18, Ch. 22) | Never share a room — bond lives inside disciplined cockpit-to-radar voice calls! |
| **Yuuka & Yuurei** | No | Once across table (Ch. 24 Calder talks) | Razor-sharp opposing diplomats halting catastrophe without fake friendship. |
| **Yuuka & Yuumi** | No | Yes (Ch. 08, Ch. 21, Ch. 24) | Mutual respect; Yuumi keeps Yuuka's emergency orders legally bounded. |

---

## 3. Running Casualty, Injury, Equipment & Logistics Tracker (Planned Campaign I)

| Asset / Person | Pre-Oct 4 Baseline | Key Shifts & Damage | Post-Accord Status (Dec 12, 2027) |
|---|---|---|---|
| **Cpl. Lukas Brel** (1st Eng. Co.) | Healthy, active | **KIA, Ch. 18 (`2027-11-01/02`, `01:14 OST`)** at Alderstone southern firing box. | Deceased — honored at Ch. 23 roll call; wrench tag carried by Yuuna. |
| **Sgt. Dana Moric** (1st Eng. Co.) | Healthy, active | **WIA, Ch. 18 (`2027-11-02`)** — severe left-leg shrapnel/crush injury. | Recovering Halveth Rehab (cane/brace); **non-deployable** for foreseeable 2028. |
| **Sgt. Maj. Kaleb Ryn** (Orrin Liaison) | Healthy, active | **WIA Ch. 15 (`2027-10-26`); Died on Mercy-North OR table `2027-10-27 02:48 OST`.** | Deceased — repatriated to Orrin; cited in Ch. 19/23 accountability context. |
| **WO Benji Taro** (Brey, *Kite-7*) | Healthy, active | **WIA Ch. 15 (`2027-10-26`)** — right forearm shrapnel; grounded Ch. 16–22. | Returned light deck duty Ch. 25 (sling off, grip therapy ongoing). |
| **Selnor 2nd Mech. / 1st Eng. Co.** | ~100% strength | Ch. 09: 1 WIA. Ch. 18: heavy attrition (**~58% combat effective**, 2 trucks + 1 engineer loader lost/damaged). Ch. 22: 3 minor/mod WIA. | Reconstituting near Camp Orla; awaiting replacement vehicles & sappers in 2028. |
| **Brey *Kite-7* Helicopter** | Serviceable | Ch. 15: minor small-arms skin holes + tail rotor inspection (grounded 48 hrs; *Kite-4* flies Ch. 18!). Cleared again before Ch. 22. | Operational; flight-hour spare blades tightly rationed. |
| **Alderstone Viaduct** | Intact dual-track | Ch. 05: culverted charges cleared. **Ch. 18: southern rail-approach span demolished by Yuuna.** | **Severely damaged / impassable**; temporary steel-truss engineering begun Dec 2027 (full rebuild `2028+`). |
| **Dalen Substation Alpha / Node 4** | Active (unpatched relay!) | **Ch. 18: breaker trip + transformer #2 fire** (east valley blackout). Ch. 20: relay serial extracted by Langley. | Partially restored (~75% grid capacity); **Node 4 legacy relay quarantined**; ROIC under receivership. |
| **Selnor North-Bank Fuel** | **61% paper strength** (Ch. 04) | Ch. 11: ~5.5 days. Ch. 19: **<3 days**. Ch. 22: Yuume requisitions idle ROIC tankers under Yuumi order. | Stabilized via Pellford rail reopening; **double-billed invoice audit active**. |
| ***DVS Aldren* (Draeven Frigate)** | 100% operational | Ch. 14 close-pass maneuver strain; Ch. 22 active deconfliction (zero gunfire hits). | Pier-side Port Varenka, routine maintenance; intact. |
| **Redwater Rail Gate** | Open | Ch. 01: derailment shuts both tracks (`Oct 4`). | Reopening limited joint-inspected freight under **Calder Interim Accord**. |
| **Piotr Maren (Iron Marker)** | Free, armed (`~45–55` fighters) | Ch. 22 (`06:15 OST`): **Captured alive by Selnor gendarmes** near Sable Gap; cell disperses. | In Halveth pre-trial detention pending 2028 testimony. |

---

## 4. Planned Campaign I End-State Snapshot (For Future Campaign II Retrieval — *Do NOT Treat as Published Canon Until Pass 2 Approval!*)

- **Treaty State:** **Calder Interim Accord** (`2027-11-19`) active; 4-km demilitarized Veycross strip monitored by neutral Meren & Avenne observers; full replacement for expiring 2014 Treaty of Bramwell **not yet negotiated** (`2028–2029` deadline!).
- **Selnor:** PM Halden survived no-confidence narrowly by pledging a **2028 parliamentary inquiry**; Defense Minister Sorel weakened but still in seat (`UNRESOLVED` if dismissed later); October 28 schoolhouse-clearing breach referred to independent military board; Alderstone Viaduct out of service.
- **Draeven Union:** **Deputy Sec. Ivar Doren quietly suspended/reassigned** (NOT arrested — faction retains political influence!); **Deputy Min. Tomasz Krelin** leads fragile Pragmatist hold; Western Fleet integrity intact.
- **Avenne Security Accord:** Deeply bruised by **Toren**'s Ch. 18 contractor flight freeze, **Orrin**'s Ch. 11/19 procurement scandal, and debates over whether Halveth Protocol commits members beyond limited stabilization! *(Organic launch pad for Campaign II's thematic focus — **without** forcing a cliffhanger!)*
- **Non-State / Corporate:** **BRTS** loses Accord-region operating licenses & faces tribunal docket (Julian Voss named); **ROIC** placed under partial public receivership.
- **Unresolved Questions Intentionally Preserved (`UNRESOLVED`):**
  1. Did ROIC senior executives knowingly approve the bypassed Node 4 relay or purely neglect oversight? (Explicitly left `Low Confidence` in Yuuko's final report!)
  2. Who inside Kaldor approved the back-channel verbal order sent to the rogue patrol-boat CO in Ch. 22? (Yuurei's final unverified binder page!)
  3. Exact long-term 2028–2029 Treaty of Bramwell replacement terms.
  4. Full geographic/political situation across Orthell *outside* the Ravelin Basin.

---

## 5. Confirmed Plans vs. Speculative Opportunities Cross-Link
- **`CONFIRMED CANON (Baseline Only)`:** Pre-2027 world/treaty framework + 13 character human-AU rules in `FRANCHISE_BIBLE.md`.
- **`PLANNED DEVELOPMENT`:** Campaign I (*The Quiet Front*), Campaign II (*The Broken Shield*), Campaign III (*No Safe Horizon*), Prequels A–C, Spin-Offs A–E — tracked in `FRANCHISE_ROADMAP.md`.
- **`SPECULATIVE OPPORTUNITY`:** `OPP-001` through `OPP-005` — tracked in `FRANCHISE_ROADMAP.md` §4 and `CLUE_LEDGER.md` §4C.

---

<a id="doc-11"></a>

## [DOCUMENT 11 / 12] `CLUE_LEDGER.md`

**Source path:** `story-workspace/universes/one-warfare/CLUE_LEDGER.md`

---

# ONE WARFARE: The Quiet Front — Private Clue & Information Ledger

> [!CAUTION]
> **STRICTLY PRIVATE PRODUCTION DOCUMENTATION — NEVER PUBLISH.**
> Follows `CLUE_AND_CONTINUITY_LEDGER_TEMPLATE.md`. NEVER copy any entry from this file's Truth, Knowledge Asymmetry, Red-Herring, or Expansion columns into reader-facing summaries, `CHAPTER_SUMMARIES.json`, `COMPANION_DATA.json`, or spoiler-blind chat reports.

---

## 1. Story Identification
- **Story Title / Slug:** *ONE WARFARE: The Quiet Front* / `one-warfare-the-quiet-front`
- **Primary / Secondary Genres:** Military / War · Action / Adventure · Mystery / Thriller (Geopolitical / Intelligence)
- **Continuity / Expansion:** `AU` (`new-au`) · Level 6 `multi-season-campaign` · Universe ID `one-warfare`
- **Ledger Stage:** Pass 1 Pre-Drafting Schema (Planned Ch. 01–25)

---

## 2. Master Clue, Intelligence & Reader Attention Details Ledger

| ID | Detail / Signal / Object / Report | Category | First Appearance | Reader-Facing Emphasis (Natural Prose) | Reader Knowledge at Intro | Character / Institutional Knowledge Split | Underlying Truth / Actual Significance (SPOILER) | Type | Payoff Ch(s). | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `CLU-001` | Derailment freight manifest carries **Selnor turbine parts + commercial medical stock**, flipping signal **2 seconds before** gunfire. | `evidence` | `Ch. 01` | Concrete beat on green-to-red aspect flicker timing on guard booth log. | Looks like either a rail glitch + ambush or coordinated sabotage. | **Selnor public/hawks:** assumes Draeven sabotage. **Draeven MFA/Fleet:** told Selnor staged ambush. **Doren (off-page):** knows Iron Marker acted. | Timed signal spoof routed via commercial VLAN relay synced with Iron Marker treeline volley. | `genuine` | `Ch. 02, Ch. 20` | `planned-resolved` |
| `CLU-002` | **3.4-second NTP clock skew + unauthorized loopback** inside Talis CLS maintenance VLAN. | `evidence` | `Ch. 02` | Contrast: Langley expects military intrusion, instead mutters it looks like sloppy contractor gear. | Weird technical defect in civilian fiber gear; unclear if hostile. | **Langley:** sees artifact, lacks physical Node 4 access. **Yuuko:** dismisses as low-priority noise initially. | Artifact of bypassed legacy vendor maintenance relay installed by BRTS-linked subcontractor (`2025–2026`). | `genuine` | `Ch. 12, Ch. 20` | `planned-resolved` |
| `CLU-003` | Encrypted **short-burst UHF traffic** matching neither Draeven military nets nor standard freight bands. | `anomaly` | `Ch. 02` | Yuuki pauses her noodle cup; notes messy carrier frequency drift. | Unidentified radio user near border. | **Yuuki:** suspects commercial/smuggler rig, low confidence. **Yuuko:** wonders if Draeven recon masked net. | Repurposed commercial transceivers used by **Black Barge** boatmen & **Iron Marker** cell! | `genuine` | `Ch. 12, Ch. 20` | `planned-resolved` |
| `CLU-004` | **Selnor diesel reserve reads 61%**, plus unitemized emergency **BRTS "stabilization rider"** line in Pellford sheets. | `evidence` | `Ch. 04` | Yuume taps a red pen furiously beside blank tonnage receipts. | Supply readiness looks sloppier than ministers claim. | **Yuume:** knows shortfall exists, assumes ordinary waste. **PM/Public:** told "ready." **Min. Sorel:** knows about emergency waiver. | Sorel hid expedited BRTS contracting; Voss's arm double-bills fuel & pads margins during panic. | `genuine` | `Ch. 11, Ch. 17, Ch. 19` | `planned-resolved` |
| `CLU-005` | **Alderstone culvert tampering** uses commercial mining blasting caps rather than Draeven military demolition blocks. | `evidence` | `Ch. 05` | Yuuna curses at cheap mismatched crimped wire sitting inside dry mud. | Someone tried rigging a bridge approach with non-standard gear. | **Yuuna / Maj. Reik:** logs it as "irregular saboteur." **Calder Intel:** slow to connect to Oct 4. | Points directly to **Iron Marker** + surplus smuggling, NOT regular Draeven engineer doctrine! | `genuine` | `Ch. 09, Ch. 20` | `planned-resolved` |
| `CLU-006` | Draeven Fleet captains receive **generic convoy escort orders** lacking border-incident intel annexes. | `character` | `Ch. 06` | Capt. Olin grumbles over sparse chart notes with Yuusha. | Draeven navy seems oddly under-briefed about an incident their own state press blames on Selnor. | **Olin / Yuusha / Adm. Halen:** genuinely unaware of *Pale Gate*. **Doren:** deliberately silos Fleet. | Proves Draeven's institutional military & Foreign Ministry did NOT plan Oct 4. | `genuine` | `Ch. 14, Ch. 20, Ch. 22` | `planned-resolved` |
| `CLU-007` | **Highland radar valley shadow** near Sable Gap + momentary unflagged low-altitude track during fog. | `anomaly` | `Ch. 04, Ch. 10` | Yuusei taps the dark granite pocket on Radar Site 3 screen. | Mountains blind ground radar; small drones/craft slip through. | **Yuusei:** flags terrain gap. **Brey pilots:** assume IFF lag. | Exploited by Iron Marker scouts and later triggers Ch. 18/22 spoofing & friendly-fire hazard! | `genuine` | `Ch. 18, Ch. 22` | `planned-resolved` |
| `CLU-008` | **Duplicate invoice batch & shell subcontractor code** (`BRTS-Sub4`) flagged at Pellford. | `evidence` | `Ch. 11` | Yuume spots identical tank-car seal numbers on two different billing dates. | Routine-looking procurement rot or outright fraud. | **Yuume:** suspects theft. **Dep. Dir. Savic:** warns her to sit on it. | Same shell subcontractor code tied to **Node 4** legacy maintenance contract (`CLU-002` + `CLU-016`). | `genuine` | `Ch. 19, Ch. 20, Ch. 23` | `planned-resolved` |
| `CLU-009` | **ROIC stalls Langley's Node 4 audit ticket** citing "safety lockouts." | `misleading` -> `genuine` | `Ch. 12` | Corporate lawyer speaks smoothly while avoiding eye contact on video. | Sounds like either bureaucratic caution or hiding a foreign spy breach. | **Langley:** cynical, smells cover-up. **Selnor MoD:** assumes hostile cyber-tampering. | ROIC is terrified auditors will expose **its own unpatched 2025 corner-cut** & void its insurance! | `incomplete` | `Ch. 20, Ch. 23` | `planned-resolved` |
| `CLU-010` | **Apparent Draeven brigade staging report** (3rd-party HUMINT) claiming full 4-brigade invasion imminent. | `red-herring` | `Ch. 02, Ch. 12` | Yuuko cites satellite railcar counts enthusiastically. | Looks like looming conventional invasion. | **Yuuko (early):** assigns High likelihood. **Yuuki:** notes traffic volume doesn't match radio density! **Doren:** happy for Selnor to believe it! | Deliberate bluff amplification of *ordinary autumn rail maintenance + readiness posturing* — **NOT** full-scale invasion order! | `misleading` | `Ch. 17, Ch. 20` | `planned-resolved` |
| `CLU-011` | **Unidentified AIS-off vessel near Talis subsea cables** encountered by *DVS Aldren*. | `anomaly` | `Ch. 14` | Low silhouette running dark off port bow without flag lights. | Looks like Selnor minelayer or covert submarine tender. | **Cmdr. Korr / Fleet HQ:** fears hostile mine-laying. **Yuusha:** notes tug engine acoustics & shallow cable-spool frame! | **BRTS-subcontracted survey tug** racing to haul off a tampered diagnostic tap before Teraline finds it. | `misleading` | `Ch. 20, Ch. 23` | `planned-resolved` |
| `CLU-012` | **Unopened birthday card / private fatigue moments** (Yuuka Oct 24) & **Brel's Dalen sister letter**. | `character` | `Ch. 05, Ch. 14` | Quiet domestic pause beside loud briefing maps. | Human weight grounding the characters. | Known only privately by respective characters. | Deepens emotional stake of Ch. 18 loss & Ch. 25 closure (no puzzle twist). | `atmospheric` | `Ch. 18, Ch. 25` | `planned-resolved` |
| `CLU-013` | **Marta Lind mentions flat-bottom timber barges** sliding down Sallow Canal "with no horn lights" on Sunday nights before Oct 4. | `evidence` | `Ch. 16` | Casual elder observation while holding warm tea cup in Oakhaven hall. | Local village color about smugglers. | **Yuunagi:** logs carefully in civilian notebook. **Security HQ:** initially ignores village gossip. | Exact timing correlates 1-to-1 with **Yuuki's burst-radio drift (`CLU-003`)**, proving **Black Barge** supplied Iron Marker on Oct 3–4! | `genuine` | `Ch. 20` | `planned-resolved` |
| `CLU-014` | **Supposedly intercepted "Selnor attack order"** in Kaldor briefing carries `22:14` timestamp matching **`OST` (UTC+2) instead of `DST` (UTC+3)**. | `evidence` | `Ch. 17` *(seed contrast in Ch. 02/12!)* | Yuurei puts two printed headers side-by-side; her fingertip stops on one digit. | Looks like routine dry clerical detail until Yuurei freezes. | **Draeven Security Council:** presented as genuine. **Yuurei:** recognizes metadata forgery pattern used to rush cabinet approval! | Smoking proof **Doren's hardliner staff doctored intelligence** to bounce Kaldor into endorsing Ch. 18 escalation! | `genuine` | `Ch. 20, Ch. 24` | `planned-resolved` |
| `CLU-015` | **Double-billed winter fuel invoices** match identical truck seal numbers from BRTS depots missing from Camp Orla receipts. | `evidence` | `Ch. 19` | Yuume slams two carbon copies side by side on crate top. | Confirms corruption worsened Nov 1 fuel starvation. | **Yuume / Savic (tries to stall):** known locally. **Yuumi:** elevates into tribunal evidence. | Anchors Ch. 23 legal docket & Ch. 21 license suspension of BRTS. | `genuine` | `Ch. 21, Ch. 23` | `planned-resolved` |
| `CLU-016` | **Physical relay hardware serial inside Dalen Node 4** (`BRTS-Sub4`) matches Pellford voucher & Oct 4 loopback MAC. | `evidence` | `Ch. 20` | Langley photographs dust-coated label under flashlight after Nov 1 fire. | Proves technical entry route cleanly. | **Langley -> Yuuko -> Yuuka/Yuumi.** **ROIC executives:** still deny *knowledge*. | Resolves *how* Oct 4 & Nov 1 breaker trips occurred — while honestly leaving executive foreknowledge **unresolved / Low Confidence**! | `genuine` | `Ch. 20, Ch. 23` | `planned-partial` *(ROIC exec intent intentionally Low Conf.!)* |
| `CLU-017` | **Drafted verbal order pushing Draeven patrol boat toward Port Talis blockade** on Nov 10 (`Ch. 22`). | `continuity-seed` | `Ch. 22` | Static-heavy voice call with no formal Fleet routing header. | Someone inside Kaldor tried one last reckless sabotage of the truce. | **Capt. Olin / Yuusha:** reject it, obey written Krelin stand-down. **Yuurei (Ch. 25):** files caller-ID trace as *pending*. | Deliberately unresolved loose end illustrating Doren's faction still has informal levers (NOT a cliffhanger!). | `incomplete` | `Ch. 25` *(unverified)* | `intentionally-open` |
| `CLU-018` | **Unrepaired Oct 28 schoolhouse-clearing footage** held by Lina Teren & referred by Yuumi. | `evidence` | `Ch. 16, Ch. 17` | Brief sharp video frame beside Yuunagi's quiet distress. | Shows Selnor's own soldiers cut corners with civilian shelter rules. | **Public:** outrage. **Selnor MoD:** tries burying. **Yuumi:** refuses double standards, logs docket Ch. 23! | Prevents sanitized "good guys never err" framing; fuels Selnor's 2028 parliamentary commission. | `genuine` | `Ch. 23, Ch. 24` | `planned-resolved` |

---

## 3. Epistemic Separation Audit (Who Knows What — Campaign I Midpoint & Ending)

1. **Facts Known to Reader (by Ch. 20–24):** Oct 4 signal spoof came through Node 4 legacy relay; Iron Marker + Black Barge triggered ground ambush; Draeven Foreign Ministry & Western Fleet were blindsided; Doren doctored `OST/DST` metadata; Sorel hid BRTS waiver; Selnor troops breached Oct 28 shelter rules; BRTS double-billed fuel & sent dark tug.
2. **Facts NOT Established (Even at Ch. 25!):** Exact criminal liability of top ROIC boardroom executives (`Low Confidence`); exact caller behind Ch. 22 rogue patrol-boat verbal order (`pending review` in Yuurei's binder).
3. **Speculative Interpretations (Flagged Clearly as Speculation, Never Fact):** Whether Doren's suspension permanently neutralizes Draeven's nationalist-industrial bloc; whether ASA survives its next crisis unified after Toren's Ch. 18 freeze.

---

## 4. Long-Term Continuity & Expansion Record (`CONFIRMED` / `PLANNED` / `SPECULATIVE`)

### A. Baseline Established Snapshot (`CONFIRMED CANON` — Pre-Campaign)
- Orthell continent, Ravelin Basin geography, 9 named nations/states, 2014 Bramwell Treaty, 2019 Halveth Protocol, 1996/2011 OHC, 1998 Maritime Charter, 13 independent adult human-AU character rules (`she/her`, Langley human). *(Campaign I events become `CONFIRMED CANON` only after Pass 2 execution + approval!)*

### B. Confirmed Continuation Plans (`PLANNED DEVELOPMENT`)
| Plan ID | Type | Working Title | Status | Key Dependency |
| :--- | :--- | :--- | :--- | :--- |
| `PLAN-001` | `campaign` | *ONE WARFARE: The Broken Shield* (Campaign II) | `deferred-direction-only` | Must preserve Campaign I end-state (`CONTINUITY.md` §4). |
| `PLAN-002` | `campaign` | *ONE WARFARE: No Safe Horizon* (Campaign III) | `deferred-direction-only` | Must preserve Campaigns I & II; deliver complete trilogy closure. |
| `PLAN-003`–`005` | `prequel` | *Before the Front*, *Shadow Protocol*, *First Deployment* | `conceptual-deferred` | Align strictly with pre-2027 dates & Oct 4 blind spots. |
| `PLAN-006`–`010` | `spin-off` | *Black Signal*, *Blue Watch*, *Dust and Iron*, *Lifeline*, *Broken Frequency* | `conceptual-deferred` | Optional independent stories preserving injuries, casualties, world rules. |

### C. Speculative Opportunities (`SPECULATIVE OPPORTUNITY` — Not Canon Commitments)
- Tracked in `FRANCHISE_ROADMAP.md` §4 (`OPP-001`–`OPP-005`). Zero forced sequel hooks planted in Ch. 25.

### D. Natural Closure Verification
- **Does Campaign I resolve its central crisis cleanly on its own?** **YES** — Highgate Pass demilitarized, Iron Marker cell broken, ceasefire & 4-km buffer signed, accountability docket filed, every principal arc brought to earned emotional rest.

---

<a id="doc-12"></a>

## [DOCUMENT 12 / 12] `MILITARY_REFERENCE.md`

**Source path:** `story-workspace/universes/one-warfare/MILITARY_REFERENCE.md`

---

# ONE WARFARE — Military & Geopolitical Reference

This document grounds **ONE WARFARE** in credible modern military, legal, medical, intelligence, and humanitarian practice—while keeping clear boundaries between real-world references, fictional adaptations, and original inventions. It is **not** a military encyclopedia; it includes only what strengthens story credibility and readability.

---

## 1. Reference Boundary Classification

| Category | Real-World Reference (Public Doctrine / Law) | Fictional Adaptation (Orthell / ASA / Selnor / Draeven) | Original Fictional Invention |
|---|---|---|---|
| **Joint Command Staff** | NATO/standard joint staff designations: `J-1` Personnel, `J-2` Intelligence, `J-3` Operations, `J-4` Logistics, `J-5` Plans, `J-6` Communications, `J-9` Civil-Military Cooperation. | **ASA Joint Task Force ("Operation Stillwater")** uses the same functional staff pattern (called "Intel desk", "Ops desk", "Logistics", etc. in dialogue rather than dumping codes!). | Six-member Avenne Security Accord unanimity voting, 2019 Halveth Protocol Associated Partner tier, national caveat cards. |
| **Laws of Armed Conflict (IHL)** | 1977 Additional Protocol I to the Geneva Conventions: **Art. 48 & Art. 52** (*Distinction* — military objectives only; presumption of civilian protection when doubtful); **Art. 51(5)(b)** (*Proportionality* — prohibiting excessive incidental civilian harm relative to concrete, direct military advantage); **Art. 57** (*Precautions in attack* — verify targets, choose means/methods minimizing harm, suspend/cancel if disproportionate, advance warning when feasible). | Enforced by **Yuumi Tachibana** under the **Orthell Humanitarian Conventions (OHC)** (fictionalized universal ratification mirroring customary IHL obligations). In-prose legal arguments stay crisp, concrete, and human—never dry statute recitals. | Calder Interim Accord Tribunal & BRTS licensing revocation mechanism. |
| **Maritime Law** | UNCLOS zones measured from baseline: **Territorial Sea** (`0–12 nm`, full sovereignty, innocent passage for ships, submarines surfaced, no automatic air overflight); **Contiguous Zone** (`12–24 nm`, customs/fiscal/immigration/sanitary enforcement); **Exclusive Economic Zone / EEZ** (`12–200 nm`, resource sovereign rights, high-seas freedom of navigation & overflight). | **Gulf of Oris** applies the 12/24/200 nm regime under the **Orthell Maritime Charter**. Note the Gulf narrows toward the **Port Talis Approaches**, creating overlapping EEZ claims where naval miscalculations happen quickly! | Draeven/Selnor 2014 Bramwell commercial transit notice regime & Port Talis submarine-cable protection corridor. |
| **Military Medical Support** | **NATO AJP-4.10** continuum: **Role 1** (unit aid, hemorrhage control/tourniquet/airway), **Role 2** (forward surgical/damage-control surgery, basic X-ray/lab, short holding; `R2F`/`R2B`/`R2E`), **Role 3** (theatre hospital, ICU, CT, specialists), **Role 4** (home-nation definitive care/rehab). **"10-1-2" rule:** 10 min lifesaving aid, 1 hr advanced resuscitation, 2 hrs damage-control surgery. **Triage:** `T1` Immediate (Red), `T2` Delayed (Yellow), `T3` Minimal (Green), `T4` Expectant (Blue/Black — *requires senior medical command authority in MASCAL*). | **Role 2 "Mercy-North"** (converted agricultural depot near Harrowfield) operates as a Role 2 Basic/Enhanced facility staffed by Selnor Army surgeons + Brey/Toren medical consumables. `Role 3` = Halveth Central Military Hospital; `Role 4` = rear national centers. | Specific supply shortages (e.g., cold-chain O-negative blood units, surgical sterilization fuel), humanitarian mixed-triage ward policy. |
| **Civil-Military / Humanitarian** | **UN-CMCoord** (OCHA) & **Oslo/MCDA Guidelines**: 4 core humanitarian principles (**Humanity, Neutrality, Impartiality, Independence**), **Distinction** between aid workers and armed forces, *coexistence* vs. *cooperation* spectrum, military assets as **last resort** in relief to avoid militarizing aid. | **International Basin Relief (IBR)** strictly enforces armed-escort refusal & emblem separation at **Oakhaven Reception Center**—creating genuine tension when Selnor commanders want to park armored vehicles beside aid tents. | **Yuunagi's** Ravelin civilian-barge corridor protocol co-signed by IBR and Selnor Civil-Affairs. |
| **Intelligence Analytic Standards** | **ICD 203** uncertainty tradecraft: strict separation of **Likelihood** (probability: *almost no chance, very unlikely, unlikely, roughly even chance, likely, very likely, almost certainly*) from **Confidence** (*High, Moderate, Low* — strength/independence of evidentiary base), placed in **separate sentences** with explicit justification. | **ASA Joint Intelligence Fusion Center** (`Calder Station`) uses the exact Likelihood vs. Confidence distinction—dramatized organically when **Yuuko** refuses to let a minister conflate "likely" with "proven"! | `OST` (UTC+2) vs. `DST` (UTC+3) cross-border timestamp discrepancy. |
| **Logistics & Contracting** | Standard classes of supply (water/rations, POL = fuel/oils/lubricants, ammo, repair parts, medical), rail vs. road throughput bottlenecks, private security contractor accountability gaps (weak chain of command vs. sovereign troops). | **Pellford Forward Logistics Hub** tracks pallet tonnage, diesel days-of-supply, helicopter rotor-blade flight-hour limits, and customs clearances across 6 national borders. | **ROIC** fiber-signaling architecture & **BRTS** dual-subcontracting billing discrepancy. |
| **Air Defense & Rotary Aviation** | Integrated air defense terrain masking (mountain valleys blind ground radar!), IFF (Identify Friend or Foe) transponder spoofing risks, **Blue-on-Blue** (friendly fire) prevention via **airspace corridors / timing windows**, rotary-wing hazards (fog/IMC, rotor icing, brownout, weight-vs-fuel trade-offs). | **Selnor Sector North** integrates aging static ridge radars with mobile medium-range SAM launchers and MANPADS pickets; **Brey No. 4 Detachment** flies twin-engine utility/MEDEVAC helicopters (`Kite` callsigns) with realistic weather minimums. | **Highgate Pass / Sable Gap** autumn fog inversion & micro-cell blackout dynamics. |
| **Communications Forensics** | Commercial subsea/terrestrial fiber landing stations, VLAN segmentation, NTP clock skew, loopback diagnostics, switch firmware audit logs, lawful maintenance-access warrants. | **Teraline Forensics (Meren)** operates strictly with signed regulatory/insurer access authorizations—no Hollywood instant decryption or illegal god-mode hacks. | **3.4-second timing skew** + bypassed legacy maintenance VLAN relay inside Dalen Substation Alpha / Talis CLS. |

---

## 2. Combat & Operational Readability Rules (For Pass 2 Prose)

Every tactical, naval, aviation, or engineering scene must satisfy Fablefold's **6-point Shared Readability Rule** (`genres/README.md` §3):
1. **Where** characters are (compass landmarks, ridge/bridge/deck anchors).
2. **What** the immediate objective is.
3. **What** is moving/happening around them.
4. **What** resources/equipment apply (and their limits: fuel, ammo, batteries, light, weather).
5. **What** blocks success.
6. **What** changes when the scene ends.

**Anti-Jargon Limits:**
- Never introduce more than **two** unfamiliar military/technical terms in one paragraph.
- Explain functional effect in context (*"the bridge-layer unfolded its folding metal ramp"* rather than dumping chassis model numbers).
- Prefer natural human callsigns and civic landmarks (*"Alderstone north pier"*, *"Kite-7"*, *"Mercy-North"*) over alphanumeric grid soup.
- Zero real-world actionable bomb-making, demolition wiring instructions, malware exploits, or tactical weapon-fabrication recipes. Keep combat engineering and cyber forensics vivid yet strictly narrative-level.

---

## 3. Verification Sources Consulted (Pass 1)
- ICRC / OHCHR public texts of **1977 Additional Protocol I to the Geneva Conventions** (Articles 48, 51, 52, 57).
- **NATO AJP-4.10** public summaries on Role 1–4 medical support, 10-1-2 timelines, and T1–T4 triage.
- **UNCLOS** public maritime zone definitions (12 nm territorial sea, 24 nm contiguous zone, 200 nm EEZ, innocent passage vs. freedom of navigation).
- **UN OCHA** public summaries of **UN-CMCoord** and the **Oslo Guidelines** (humanitarian principles, distinction, last-resort MCDA).
- **ICD 203** public analytic standards summaries (likelihood vs. confidence separation).
