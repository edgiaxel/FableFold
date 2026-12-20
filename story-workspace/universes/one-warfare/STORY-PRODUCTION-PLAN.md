# FABLEFOLD — PASS 2 REVISED PRODUCTION PLAN: ONE WARFARE

> **STRICTLY PRIVATE PRODUCTION DOCUMENTATION — NEVER PUBLISH.**
> **Workflow Gate:** **Outcome C — REVISION REQUIRED (Pass 2 Plan Revision Only).**
> **Execution Restriction:** NO manuscript chapters drafted. NO opening scenes drafted. NO publication. Awaiting Creative Director re-review before any manuscript execution authorization.
> **Client Status:** Spoiler-Blind Reader (`YES` — zero contents exposed in user-facing output).

---

## Pass 2 Editorial Revision Summary (Outcome C Resolution Map)

| Directive | What Was Revised | Where Documented |
| :--- | :--- | :--- |
| **Revision A — Military Campaign Scale** | Upgraded from a contained maritime incident into a **credible 3-theatre, multi-domain regional campaign (~95,000 mobilized personnel)** encompassing mechanized/armored ground warfare (`Boren Pass` / `Drelin River` / `Halen`), air superiority & IADS (`Tarnis AB` / `FALCON` Wing), special operations & CSAR (`TG Kestrel-S`), diesel-electric submarines (`ONS Thalassa`), surface escort/UNREP (`MNS Vesper` TU), combat engineering, logistics/railheads (`Corvo` + `Pier 3`), cyber/EW, SIGINT, medical, legal, humanitarian, and strategic diplomacy — with zero apocalyptic destruction inflation. | Sections 2, 5, 8, 9, 10, 11 |
| **Revision B — Character Distribution** | Retained all 13 Yuu Household principals faithfully (names, core personalities, `she/her`, `human-au` Langley, non-kinship shared surnames). Sharpened **Yuuna** (embedded w/ armored/mechanized brigade), **Yuura** (`CSAR` + SOF rotary insertion + hot-LZ MEDEVAC), **Yuuri** (Forward Battalion Aid Station + *Harrow* Role 2E), and **Yuusha** (3-ship ASW/Surface Screen TU Lead). Added **4 recurring operational supporting POV anchors** (`Lt. Col. Renata Vos`, `Maj. Tomas Reid`, `Capt. Nadia Ekstrom`, `Cmdr. Mateo Salgado`) covering armor/infantry, fixed-wing air/IADS, SOF/recon, and submarines organically. | Sections 6, 7, 11 |
| **Revision C — Geopolitical & Operational Structure** | Preserved **Talan Sea & Sera Strait (`Theatre 1`)**; added **Eastern Isthmus: Boren Pass / Drelin River / Halen / Tarnis AB (`Theatre 2`)** and **Strategic Rear & Capitals: Vardis, Corvo Transit Hub (Delmar), Sola, Brestav (`Theatre 3`)**. Mapped explicit cross-theatre dependencies + Karsova's limited-objective coercive offensive (**Operation `IRON TIDE`**). | Section 5 & [`GEOGRAPHY_AND_ORGS.md`](./GEOGRAPHY_AND_ORGS.md) |
| **Revision D — Military Realism & Legal Corrections** | Verified & corrected **San Remo Manual (1994)** exact rules (`Rule 37` = seabed cables/pipelines **beyond national jurisdiction**; `Rules 39–41` = distinction & military objectives at sea; `Rule 42` = indiscriminate methods; `Rule 46(a–d)` = maritime attack precautions, **46(c) = methods/means**, NOT advance warning; land artillery governed by **AP I Arts. 48, 51, 52, 57**); **LEGAD advises / Commander decides** (NO automatic legal veto; **SNR Red Card**); **Oslo** (peacetime disasters only) & **`MCDA Guidelines`** (scoped strictly to military/civil-defence assets supporting UN humanitarian ops; civilian protection rests on **Geneva IV / AP I & humanitarian principles**); **SHOL** platform-pair specific; **NATO `AJP-3`** authorities verified. | Sections 4, 8, 15 & [`GEOGRAPHY_AND_ORGS.md`](./GEOGRAPHY_AND_ORGS.md) §3 |
| **Revision E — Narrative Structure** | Expanded cleanly from 15 to **18 chapters** (`Tue 2032-10-12` – `Wed 2032-12-08`, **58 days**, verified 2032 calendar) so ground battles, air war/CSAR, submarine ops, logistics crunch, urban defense, multi-front storm, turning point, settlement, and operational withdrawal each receive genuine narrative space. | Sections 10, 11 & [`TIMELINE.md`](./TIMELINE.md) |
| **Revision F — Narrative Balance** | Preserved political nuance, intelligence uncertainty (`CLU-001`–`014`), logistics constraints, civilian/medical toll, domestic accountability, and character growth. Combat drives politics; politics reshapes combat. | Sections 2, 9, 11 |
| **Revision G — Technical Documentation** | Synchronized all 4 private production files verbatim (`STORY-PRODUCTION-PLAN.md`, `GEOGRAPHY_AND_ORGS.md`, `TIMELINE.md`, `CLUE_LEDGER.md`). | All 4 files |

### Template Compliance Cross-Reference (`STORY_PRODUCTION_PROMPT_TEMPLATE.md` §2)
1. Story Metadata -> §1 · 2. Applicable Genre Standards -> §4 · 3. Canon & Continuity Classification -> §3 · 4. Setting & Timeline -> §5 & §12 · 5. Character & Relationship Config -> §6 & §7 · 6. Worldbuilding Requirements -> §5, §8 & §15 · 7. Chapter-by-Chapter Outline -> §11 · 8. Chapter-Specific Production Notes -> §11 (per chapter) · 9. Clues & Continuity -> §13 · 10. Narrative & Technical Risks -> §16.2 · 11. Suggested Improvements -> §16.3 · 12. Estimated Manuscript Scope -> §16.4 · 13. Future-Continuity Notes -> §14.

---

## 1. Project Identification (Story Metadata)

| Field | Planned Value (`STORY_METADATA.md` Target for Execution Pass) |
| :--- | :--- |
| **Working Title** | `ONE WARFARE` |
| **Working Slug** | `one-warfare` |
| **Universe Path** | `story-workspace/universes/one-warfare/` |
| **Publication Status** | `draft` *(Planning revision only; zero chapters exist)* |
| **Completion Status** | `ongoing` *(Planned complete standalone campaign novel)* |
| **Canon Packs** | `["yuu-household"]` *(Read-only baseline for names, pronouns & personalities)* |
| **Original Cast** | `true` *(Adds 4 recurring operational anchors + political, military, NGO, media & syndicate cast)* |
| **Cast Mode** | `hybrid` |
| **Primary Genre** | `Military Action / Military War` |
| **Secondary Genres** | `Geopolitical Thriller`, `Political Drama`, `Intelligence Thriller` |
| **Display Genres (`genres`)** | `["Military War", "Geopolitical Thriller", "Political Drama", "Intelligence Thriller"]` |
| **Slice of Life Mode** | `n/a` |
| **Tags (Spoiler-Free Target)** | `["modern-military", "geopolitical", "combined-arms", "ensemble", "intelligence", "alternate-universe"]` |
| **POV & Tense** | `Third-person limited (rotating among 13 principals + 4 recurring operational anchors), past tense` |
| **Dialogue Style** | `speaker-labeled` *(Period-free, rank-free labels matching `src/lib/reader/blocks.ts`)* |
| **Writing Standard** | `Accessible Cinematic Novel Style`, adapted for modern combined-arms military fiction |
| **Setting Era** | Fictional contemporary geopolitical environment, **October 12 – December 8, 2032** (`58 days`) |
| **Planned Scope (Guidance Only)** | **18 chapters** across 5 phases (no hard word-count or chapter-count cap) |
| **Immersive Story Guide Target** | Enabled at execution (`COMPANION_DATA.json`, `map.mode: "sea"` / `"world"`, strictly chapter-gated) + selective `fablefold-scene`, `fablefold-document`, `fablefold-diagram` |
| **Spoiler-Blind Reader** | **YES** |

---

## 2. Creative Foundation

### 2.1 Core Premise (Revised Scale)
In autumn 2032, a colliding maritime incident and telemetry disruption inside the **Sera Strait** ignites a full-scale, limited-objective regional war: hardliners inside the **Karsovan Federation** launch **Operation `IRON TIDE`**, thrusting mechanized/armored brigades across **Boren Pass** toward the **Drelin River** and seizing **Kaldor Isle** under contested airspace and submarine pickets, forcing the **Republic of Veyra** and a deeply divided nine-state **Meridian Compact** (`CJTF Sera`, **Operation `CLEAR CHANNEL`**) into a multi-theatre combined-arms campaign.

Twelve women and one independent female human specialist (`Langley Verica`) — reinforced on the ground, in fixed-wing cockpits, under the sea, and behind enemy horizons by four recurring operational anchors — fight, supply, analyze, govern, treat wounded, protect civilians, and negotiate across **three interlocking theatres**. Modern warfare emerges as a single connected system: armor holds a bridge only if sealift and railheads survive; fighters screen a crossing only if intel separates real threats from noise; coalition ships hold a lane only if legal mandates, national Red Cards, and diplomatic exits keep nine competing governments aligned.

### 2.2 Three Interconnected Layers (Enforced in Every Chapter)
- **Layer A — Tactical Operations:** Armor/mechanized river defense, urban railhead security, combat bridging, air-superiority/DCA intercepts, IADS friction, submarine thermal-layer tracking, covert SOF recon & personnel recovery, `CSAR`/hot-LZ MEDEVAC, EW-jammed surface escort, trauma triage, Marrow Point engineering under storm fire.
- **Layer B — Operational Campaign:** Cross-theatre coupling (`Port Calen <-> Halen Railhead <-> Tarnis AB <-> Corvo Hub`), `UNREP`, Ro-Ro crane & bridge load bottlenecks, munition/SAM/fuel sustainment, J1–J9 coordination, battle-damage & Order-of-Battle tracking, `MCDA` relief corridor management, operational adaptation after losses.
- **Layer C — Strategic & Political Conflict:** Nine-state Meridian Compact `TOA` / `OPCON` / `SNR Red Card` friction, **45-day sunset (`Wed 2032-12-01`)**, Veyran parliamentary survival & domestic energy scandal, Karsovan factional struggle (hardliners vs. diplomats vs. fleet/ground professionals), `San Remo` dual-use target law, track-1.5 Sola diplomacy, independent press pressure, tribunal accountability.

---

## 3. Continuity Classification & Isolation Audit (Preserved)

| Governance Check | Status |
| :--- | :--- |
| **`continuity_category` / `track`** | `AU` / `standalone-au` (**New Independent AU**, `continuation_intent: "new-au"`, `shared_continuity_with: []`) |
| **`canon_packs`** | `["yuu-household"]` (read-only; untouched!) |
| **`langley_form`** | **`human-au`** (zero droid body, sensors, tail, or omniscient AI capabilities) |
| **Pronouns** | Strict **`she/her`** for all 12 sisters (**explicitly including Yuusei Kurose**) and **Langley Verica** |
| **Sacred Timeline Isolation** | Zero Fukuoka household, zero Mizuno tree, zero sibling pairs (shared surnames = **NO kinship**), zero 2026 school timelines |
| **Self-Insert Exclusion** | **PASS** — Zero Edgi Axel, Axel Zeed, older-brother/cousin stand-ins, or user-avatar characters |
| **12/13 Symbolism Check** | **PASS** — Zero forced `12/13` plot mechanics. Compact = `9` states; Theatres = `3`; Strait islands = `3`; Mobilized = `~95,000`; Mandate sunset = `45 days`; `RIG-A` = `2 dead, 11 injured`; Supporting anchors = `4` |
| **Existing Stories Isolation** | **PASS** — Zero edits or plot borrowing from unrelated universes |

---

## 4. Genre-Specific Storytelling Requirements & Corrected Doctrine

### 4.1 Loaded Layer 2 Modules
- **Primary:** [`MILITARY_WAR.md`](../../production-guidelines/genres/MILITARY_WAR.md)
- **Secondary:** [`ACTION_ADVENTURE.md`](../../production-guidelines/genres/ACTION_ADVENTURE.md) · [`MYSTERY_THRILLER.md`](../../production-guidelines/genres/MYSTERY_THRILLER.md)
- *(Audit Note: No standalone `POLITICAL_DRAMA.md` exists yet in `genres/`; handled via Layer 3 political realism rules without weakening Layer 1/2 standards.)*

### 4.2 Shared Readability & Tactical Boundaries
- **Shared Readability Rule:** Every ground, air, naval, submarine, SOF, engineering, and humanitarian scene clearly establishes (1) where, (2) objective, (3) surrounding action, (4) resources & real limits, (5) obstacles, and (6) consequences.
- **Anti-Jargon Rule:** Introduce one concept at a time in action. Never stack ranks, unit IDs, vehicle codes, weapon names, coordinates, and acronyms in one paragraph.
- **Period-Free, Rank-Free Speaker Labels (`src/lib/reader/blocks.ts`):** `**Yuuna:**` .. `**Yuunagi:**`, `**Langley:**`, `**Renata Vos:**`, `**Tomas Reid:**`, `**Nadia Ekstrom:**`, `**Mateo Salgado:**`, `**Ilya Krov:**`, `**Viktor Zorin:**`, `**Claire Lindholm:**`, `**Hannah Sato:**`, `**Viktor Dalen:**`, `**Henrik Solis:**`, `**Mara Novak:**`, `**Emil Kowalski:**`. *(NEVER `**L.A.N.G.L.E.Y.:**`, `**Lt. Col. Vos:**`, or `**Maj. Reid:**`!)*
- **House Punctuation (Execution Pass):** Prefer periods, commas, colons, and clean breaks over em/en dashes inside chapter prose and `fablefold-*` JSON.
- **Tactical Safety Boundaries:** Narrative, spatial, and human focus only — zero actionable instructions for explosives, sabotage, weapon employment, SCADA attacks, or radar evasion (`GEOGRAPHY_AND_ORGS.md` §4).

### 4.3 Corrected Doctrinal Guardrails (Revision D)
1. **San Remo Manual (1994) — Exact Rule Numbers Verified:**
   - **Rule 37:** Sea-bed cables and pipelines not exclusively serving belligerents — **scope limited to high seas / seabed beyond national jurisdiction** (Part I, §IV). Do **not** overstate direct Rule 37 reach inside territorial sea or EEZ (`RIG-A` / Marrow Point approaches engage coastal-state sovereignty, **UNCLOS Art. 113** peacetime criminalization via Art. 58(2), and general IHL protection of civilian objects until maritime zone verified).
   - **Rules 39–41 & 42:** Distinction (39), military objective definition (40), attacks limited strictly to military objectives / presumed civilian status (41), indiscriminate means prohibition (42).
   - **Rule 46 (a–d) (armed conflict at sea):** (a) feasible measures to gather info on civilian/protected objects; (b) feasible measures limiting attacks to military objectives; (c) **feasible precautions in the choice of methods and means to avoid or minimize collateral casualties or damage** *(NOT advance warning!)*; (d) **proportionality / cancel-or-suspend** when expected collateral harm would be excessive. **Scope limit:** San Remo applies to maritime/sea-related operations (`Cape Valka` coastal review, Ch. 12). **Land artillery around Halen (`Ch. 11`)** is governed strictly by **Additional Protocol I Arts. 48, 51, 52 & 57**, NEVER San Remo Rule 46!
2. **Command Authority & `LEGAD` (`NATO AJP-3`):** **Full Command** stays national; **`TOA`** transfers conditional **`OPCOM`/`OPCON`/`TACOM`/`TACON`** bound by national caveats. **`LEGAD` advises; Commander decides — NO automatic legal veto!** Formal non-concurrence triggers documented record + **`SNR` (Senior National Representative) `Red Card`** risk under national caveats.
3. **Humanitarian Frameworks (Pass 3 Scoped):** **Oslo Guidelines (rev. 2006/2007)** = *peacetime natural/technological/environmental disasters only* (Ch. 01–02 contrast). During active armed conflict (`Ch. 06–18`), **civilian protection, humanitarian access, camp neutrality, and checkpoint conduct rest on IHL (`Geneva Convention IV`, `Additional Protocol I`) and established humanitarian principles** (humanity, neutrality, impartiality, independence). **UN `MCDA Guidelines` (2003, rev. Jan 2006)** govern *only* **the use of military and civil-defence assets supporting UN humanitarian activities** — NOT a standalone legal code for checkpoints or camp protection.
4. **Shipboard Aviation (`SHOL`):** Always **unique to each aircraft-ship pairing**, gross weight, wind/airwake, day/NVG, and securing gear. Declared fictional baseline: **`PELICAN-2` unassisted on NV *Harrow* Aft Spot 2** (tighter motion margin) vs. **harpoon deck-lock grid on `MNS Vesper`**.

---

## 5. Complete World & Geopolitical Foundation (3 Theatres)

Full map grid, transit matrix, and force directory live in [`GEOGRAPHY_AND_ORGS.md`](./GEOGRAPHY_AND_ORGS.md).
- **Theatre 1 — Talan Sea & Sera Strait:** Maritime/littoral/subsurface chokepoint (`Port Calen`, `Marrow Point`, `Oster Bay`, `Serrat Island` / `Wren Strip`, `Kaldor Isle` / `Old Beacon Hill`, `Nera Island` / `FSB Nera`, `RIG-A`, `Northern Talan Basin`, `Valka Yard`, `Cape Valka`).
- **Theatre 2 — Eastern Isthmus (`Boren Pass` & `Drelin River`):** Land-air corridor connecting Karsova's `Zarek Province` into eastern Veyra (`Boren Pass` + M-4 highway/rail, `Drelin River`, `Halen` railhead town pop. 42,000, `Tarnis Airfield` `2,600 m` runway!).
- **Theatre 3 — Strategic Rear & Diplomatic Capitals:** `Vardis City` (Halveria, `UTC+1`), **`Corvo Transit Hub`** (Delmar, `UTC+1` — overland rail reinforcement leverage!), `Sola` (Valen Confederation, `UTC+1`), `Brestav` (Karsova, `UTC+3`).
- **Mobilized Scale (~95,000 total):** Karsova (`~28,000` forward under **Operation `IRON TIDE`**: 2 combined-arms brigades, artillery, Air Army, Northern Fleet, 2 subs, ~180 naval infantry on Kaldor); Veyra (`~30,000` active + reserves); Meridian Compact **`CJTF Sera`** (`~37,000`: multinational armor/mech brigade, `MCC` 3-ship TU + *Harrow* + 2 subs, `ACC` `FALCON` Wing + tankers/SAMs + `PELICAN-2`, `SOCC` `TG Kestrel-S`).

---

## 6. Detailed Character Roster (13 Principals + 4 Operational Anchors)

### 6.1 Principal Cast (Retained / Modified / Discarded — Zero Sacred Timeline Ties)
*All 13 retain core name, legal surname (shared surnames = **NO kinship**!), `she/her` pronouns, core personality, speaking cadence & signature quirks; modified to realistic 2032 career-stage ages & multinational military/civilian histories; discarded all Fukuoka/Mizuno/sibling/droid lore.*

| # | Name / Label | Age (`10-12`) & DOB | Nationality / Assignment (Pass 2) | Core Personality, Flaw & Campaign Arc |
| :---: | :--- | :--- | :--- | :--- |
| 01 | **Yuuna Kanzaki**<br>`**Yuuna:**` | **31** (`2001-03-12`) | **Nordmark** · Captain, Combat Engineer Co. (**embedded w/ `LCC` armored/mech `Task Force Iron`**, Theatre 2 + coastal rapid support!) | Blunt, aggressive, mechanically fearless; hates delay. **Flaw:** recklessness under impatience. **Anchor:** SSgt. Bram Halvorsen. **Arc:** Bridges/barricades under fire (`Ch. 06, 11`), injured at Marrow (`Ch. 13`), supervises bypass & UXO lanes calmly (`Ch. 15, 17`). |
| 02 | **Yuuri Fujimoto**<br>`**Yuuri:**` | **28** (`2004-05-08`) | **Solvic** · Lt. / Surgeon-Officer, **Forward Battalion Aid Station (Halen)** & **Role 2E (NV *Harrow*)** | Quiet, gentle, conflict-averse, hides anxiety in cuffs, sharp silent observer. **Flaw:** reluctant to challenge seniors. **Anchor:** Nurse-Lead Tomasz Krol. **Arc:** Spots `CLU-001` burn mismatch (`Ch. 02`), loses first surgical trauma patient (`Ch. 11`), testifies firmly (`Ch. 14`). |
| 03 | **Yuuka Kanzaki**<br>`**Yuuka:**` | **38 -> 39** (`1993-10-24`, Ch. 06) | **Veyra** · Senior National Security Adviser, Cabinet Security Secretariat (*no kinship to Yuuna*) | Composed executive poise, absorbs fatigue quietly. **Flaw:** over-controls bad news early. **Anchor:** PM Henrik Solis & Daniel Okafor. **Arc:** Holds cabinet through `IRON TIDE` (`Ch. 06, 12`), chooses public disclosure of Veyra's own `RIG-A` failure (`Ch. 14, 16`). |
| 04 | **Yuuki Fujimoto**<br>`**Yuuki:**` | **25 -> 26** (`2006-11-30`, Ch. 17) | **Halveria** · SIGINT Analyst, Forward J2 Calen (**cues air/sub/SOF EW tracks**; *no kinship to Yuuri*) | Sleepy, deadpan, dark dry humor, scripts Python correlators. **Flaw:** defensive detachment. **Anchor:** Martin Beyer. **Arc:** Flags `CLU-003` (`Ch. 02`), cues `FALCON` CSAR (`Ch. 07`), refuses inflated Ch. 10 co-sign, correlates `FALCON-3` card (`CLU-013`, Ch. 14). |
| 05 | **Yuura Minase**<br>`**Yuura:**` | **27** (`2005-06-01`) | **Orense** · Flight Lt., **`PELICAN-2` (`CSAR`, SOF Insertion & Hot-LZ MEDEVAC)** | Energetic, fast-talking, morale spark. **Flaw:** eagerness tempts margin-stretching. **Anchor:** Lt. Sofia Navarro & Owen Pike. **Arc:** `RIG-A` hoist (`Ch. 02`), **platform-specific SHOL abort** (`Ch. 06`), **night CSAR w/ `TG Kestrel-S` (`Ch. 07`)**, storm-break extraction (`Ch. 13, 15`). |
| 06 | **Yuume Minase**<br>`**Yuume:**` | **32** (`2000-02-29`, leap yr) | **Veld / Compact** · Defense Logistics & Procurement (`J8` — **shells, SAMs, tank track pins, fuel, seals**; *no kinship to Yuura*) | Tough budget hawk, heavy boots, tsundere care, 02:00 auditor. **Flaw:** bristly armor. **Anchor:** Broker Viktor Hanz. **Arc:** Fixes seal/coupling shortages (`Ch. 04`), spots `PO-8841-CX` (`CLU-002`, Ch. 09), claws back overbilling (`Ch. 16`). |
| 07 | **Yuumi Tachibana**<br>`**Yuumi:**` | **33** (`1999-09-23`) | **Astria** · Senior Legal Counsel / **`LEGAD`**, `CJTF Sera` HQ (**NO veto — advises!**) | Immaculate perfectionist, icy politeness. **Flaw:** rigid tone grates under fire. **Anchor:** VAdm Claire Lindholm. **Arc:** Air/urban ROE (`Ch. 05, 07, 11`), writes **`San Remo 39–41/46` non-concurrence** sparking SNR Red Card (`Ch. 12`), codifies Dissent Annex (`Ch. 16`). |
| 08 | **Yuuko Tachibana**<br>`**Yuuko:**` | **30** (`2002-01-20`) | **Nordmark / Compact** · Senior Strategic Intel (`JIC-Meridian` — **BDA & Order of Battle**; *no kinship to Yuumi*) | Talkative, logic-obsessed, imaginary glasses tic, ICD-203 devotee. **Flaw:** mirror-imaging & clean-model pride. **Anchor:** Deputy Dir. Nora Vance. **Arc:** Inflates `CLU-007` under pressure (`Ch. 10`), owns mistake publicly in **Revision #2** (`Ch. 14`). |
| 09 | **Yuusei Kurose**<br>`**Yuusei:**` | **31** (`2001-03-21`) | **Taran** · **`J4` Movements Coordinator** (**`Pier 3`, `Halen Railhead`, `Corvo`, ship `UNREP`**; *female, `she/her`*) | Frantic coffee-fueled workaholic, dry dad jokes. **Flaw:** refuses rest/delegation. **Anchor:** Emil Kowalski. **Arc:** Collapse (`Ch. 09`) breaks solo heroics -> trusts Kowalski (`CLU-010`) -> dual-front surge (`Ch. 15`) -> sleeps full night (`Ch. 18`). |
| 10 | **Yuusha Kurose**<br>`**Yuusha:**` | **34** (`1998-07-23`) | **Nordmark** · Commander, **3-Ship ASW/Surface Escort Task Unit Lead (`MNS Vesper`)** (*no kinship to Yuusei*) | Relaxed, music-loving (`Onikoro` dry below, `CLU-011`). **Flaw:** 2028 SAR guilt / old off-duty escapism. **Anchor:** XO Jonas Berg & **Capt. Ilya Krov**. **Arc:** Escort standoff (`Ch. 05`), stormy `UNREP` (`Ch. 08`), holds fire under radar paint (`Ch. 13`), **joint VHF pincer** (`Ch. 15`). |
| 11 | **Yuurei Shiraishi**<br>`**Yuurei:**` | **38** (`1994-09-09`) | **Halveria / External** · Senior Diplomatic & Intel Liaison (Vardis / Sola) | Refined, calculating, velvet-voiced archive memory (`CLU-005`). **Flaw:** rattled when rogue actors defy precedent. **Anchor:** Deputy FM Viktor Dalen. **Arc:** Sola back-channel (`Ch. 12`), split dossier (`Ch. 14`), **Interim Sera-Drelin Regime** (`Ch. 16`). |
| 12 | **Yuunagi Shiraishi**<br>`**Yuunagi:**` | **30** (`2002-04-22`) | **CivicPort / Orense** · `J9` / **UN-CMCoord (IHL + humanitarian principles; `MCDA` for military-asset relief support)** (*no kinship to Yuurei*) | Calm, earthy, rosemary sprig (`CLU-012`), chamomile tea. **Flaw:** silent endurance until **Silent Berserker** shift. **Anchor:** Dr. Hannah Sato (TRC). **Arc:** Shifts from peacetime Oslo (`Ch. 01`) to wartime **Geneva IV / AP I & humanitarian principles (`MCDA` military-asset coord.)** (`Ch. 06–11`), stops checkpoint abuse cold (`Ch. 11`), gathers `CLU-006`, plants clinic rosemary (`Ch. 18`). |
| 13 | **Langley Verica**<br>`**Langley:**` | **28 -> 29** (`2003-11-14`, Ch. 14) | **Halverian** (civilian) · **J6/J2 Cyber & EW Specialist** (**`Tarnis` IADS telemetry, `Pier 3` PLC, `Marrow` ring buffer**) | **`human-au`:** dark charcoal silver-sheen hair, muted teal-grey eyes, dark minimalist gear, tiny silver cat badge clip. Dry, cynical, sarcastic; hates "contractor/IT" slights. **Flaw:** stubborn loner. **Arc:** Firewall stonewall (`Ch. 04, 10`), pulls Marrow drive in squall (`Ch. 13`), cracks Redwater relay (`Ch. 14`). |

### 6.2 Four Recurring Operational Supporting POV Anchors (Revision B)
*Dedicated tactical voices anchoring armor/infantry, fixed-wing air/IADS, special operations, and submarines — zero crowding of the 13 principals, zero surname clashes, full independent agency:*

| Anchor & Speaker Label | Age / Nat. / Role | Theatre / Unit | Personality, Limits & Core Story Function |
| :--- | :--- | :--- | :--- |
| **Renata Vos**<br>`**Renata Vos:**` | **41** · Veyra · Lt. Col., **`Task Force Iron`** (1st Mech Coastal Brigade) | **Theatre 2** (`Boren Pass`, `Drelin River`, `Halen`) | Stoic, protective of mobilized conscripts, deeply practical; despises capital-city optimism. Pairs tightly with **Yuuna** (bridging/defense), **Yuuri** (casualties), **Yuusei** (155mm/fuel), **Yuumi** (urban ROE). |
| **Tomas Reid**<br>`**Tomas Reid:**` | **36** · Astria · Major, **`FALCON` Wing** (Fighter / DCA / Air Support) | **Theatre 2 & 1 Skies** (`Tarnis AB`) | Crisp, wryly superstitious, fiercely loyal to wingmen; stressed by **short runway shelters, tanker schedules, & national caveats**. Pairs with **Yuura** (CSAR!), **Yuuki** (EW cueing), **Yuumi** (air-strike ROE). |
| **Nadia Ekstrom**<br>`**Nadia Ekstrom:**` | **33** · Nordmark · Capt., **`TG Kestrel-S`** (Special Operations Task Group) | **Theatre 1 & 2** (forward ridges, `Kaldor`/`Cape Valka` recon) | Quiet, methodical, unsentimental, allergic to cowboy bravado; bounded by stealth, battery, comms windows & extraction risk. Anchors **Ch. 07 CSAR**, **Ch. 08 sub-drop**, and **Ch. 13 `CLU-014` ground-truth proof**! |
| **Mateo Salgado**<br>`**Mateo Salgado:**` | **39** · Orense · Cmdr., **`ONS Thalassa`** (Diesel-Electric Attack Sub) | **Theatre 1** (`Northern Talan Basin`) | Measured, softly observant, lives by battery percentages & thermal layers; hates surface politics. Anchors **Ch. 05 acoustic contact**, **Ch. 08 ASW hunt + SOF drop**, **Ch. 15 silent deterrence**, **Ch. 17 exit**. |

*(Other non-POV supporting cast unchanged/expanded: **PM Henrik Solis, Daniel Okafor, MP Mara Novak, Pavel Rask, Emil Kowalski** [Veyra]; **Gen. Tomas Varek, FM Elena Orlova, Deputy FM Viktor Dalen, Maj. Gen. Viktor Zorin, Rear Adm. Sergei Moroz, Capt. Ilya Krov, Col. Anton Melnik** [Karsova]; **VAdm Claire Lindholm, Halverian/Astrian SNR, Nora Vance, Martin Beyer, SSgt. Bram Halvorsen, Tomasz Krol, Lt. Sofia Navarro, Owen Pike, Lt. Cmdr. Jonas Berg, Viktor Hanz, Dr. Hannah Sato, Tessa Lind, Bramov**.)*

---

## 7. Character Relationship Configuration (Key Cross-Branch Friction)

| Pair | Dynamic | Friction -> Earned Shift |
| :--- | :--- | :--- |
| **Yuuna <-> Renata Vos** | Engineer <-> Ground Cmdr | Vos demands hold-lines fast; Yuuna snaps at politics — mutual iron trust forged holding **Halen & Drelin** (`Ch. 06, 11, 15`). |
| **Tomas Reid <-> Yuura** | Fighter <-> CSAR | Reid blames himself for `FALCON-3`; Yuura proves disciplined CSAR beats reckless heroism (`Ch. 07, 15`). |
| **Nadia Ekstrom <-> Mateo Salgado** | SOF <-> Submarine | Tight covert launch/extraction trust under sonar threat (`Ch. 08`) — unspoken professional bond. |
| **Yuumi <-> Lindholm + SNR** | `LEGAD` <-> Command / Red Card | Advice vs. decision friction (`Ch. 12`) evolves into durable Dissent-Review Annex (`Ch. 16`). |
| **Yuuna <-> Yuunagi** | Combat Eng. <-> `MCDA` Civ-Mil | Demolition urgency vs. Oster/Halen civilian lifelines (`Ch. 06, 11`). |
| **Yuuki <-> Langley** | SIGINT <-> Cyber/EW | Dry sarcastic truce across `CLU-003/004/013` -> Nov 14 muffin & Nov 30 note! |
| **Yuuki <-> Yuuko** | Raw Signal <-> Model Synthesis | Ch. 10 refusal to co-sign heals humbly in Ch. 14 Revision #2. |
| **Yuusei <-> Yuume <-> Kowalski** | Movements <-> Procurement <-> Union | Burnout (`Ch. 09`) shifts to shared trust, labor safety & dual-front flow (`Ch. 15`). |
| **Yuusha <-> Capt. Ilya Krov** | Opposing Escort Skippers | Standoff (`Ch. 05, 13`) -> peer-to-peer VHF de-confliction stopping war (`Ch. 15`). |
| **Yuurei <-> Viktor Dalen** | Back-Channel Envoys | `2029-11-18` precedent (`CLU-005`) -> split dossier (`Ch. 14`) -> Sola Accord (`Ch. 16`). |
| **Yuuri <-> Yuunagi** | Med. <-> Humanitarian | Shared calm anchors trauma & **humanitarian neutrality** (`Ch. 11, 18`). |

*(Shared surnames `Kanzaki`, `Fujimoto`, `Minase`, `Tachibana`, `Kurose`, `Shiraishi` explicitly indicate **NO kinship**; one dry manifest-clerk line in `Ch. 04` clarifies once.)*

---

## 8. Military & Political Organizational Structure

Full order-of-battle, NATO `AJP-3` command tree, and entity breakdown live in [`GEOGRAPHY_AND_ORGS.md`](./GEOGRAPHY_AND_ORGS.md) §2:
- **CJTF Sera (`OPCON` under VAdm Claire Lindholm, `TOA` caveats + `SNR Red Card`):** `LCC` (Vos + Yuuna + multinational mech/armor), `MCC` (Yuusha 3-ship TU + *Harrow* + Salgado `ONS Thalassa` + UNREP), `ACC` (Reid `FALCON` Wing + IADS/SAM + airlift + Yuura `PELICAN-2`), `SOCC` (Ekstrom `TG Kestrel-S`), `J2`/`JIC-Meridian` (Vance, Yuuko, Beyer, Yuuki), `J4` (Yuusei, Yuuri), `J6/J2` (Langley), `J8` (Yuume), `J9` (Yuunagi), `LEGAD` (Yuumi — *advisory only!*).
- **Karsova (`Operation IRON TIDE`):** Hardliners (Varek) vs. Diplomats (Orlova/Dalen) vs. Professionals (Zorin, Moroz, Krov, Melnik).
- **External / Civil:** Veyran Cabinet + Energy Board + Port Authority; `SMSA`; `TRC` (Geneva IV / AP I & humanitarian principles; `MCDA` asset coord.); Redwater Syndicate (*MV Korvin*); *Harbor Wire*.

---

## 9. Central & Secondary Conflicts (Balanced Multi-Domain)

- **Central Conflict:** Stop **Operation `IRON TIDE`** (limited-objective multi-domain offensive across **Boren Pass, Drelin River, and Kaldor Isle**) and the **Sera Strait** confrontation from spiraling into full-scale regional war — while exposing the true dual-cause trigger behind Oct 14, preserving coalition cohesion, protecting civilians, and securing settlement **before the `Wed 2032-12-01` 45-day mandate sunset**.
- **Secondary Conflicts:** Ground attrition vs. `Tarnis AB` survival; airspace/IADS friction & downed-pilot CSAR; submarine stealth vs. ASW hunt; dual-use `San Remo` target law (`LEGAD` vs. `SNR Red Card`); coalition `Corvo` railhead & `Pier 3` logistics triage; intelligence mirror-imaging (`CLU-007`); Veyran domestic negligence (`PO-8841-CX`); `MCDA` humanitarian neutrality vs. securitized checkpoints; Redwater contractor autonomy exceeding state handlers.

---

## 10. Complete Narrative Architecture (5 Phases · 18 Chapters · 58 Days)

| Phase | Chapters | Dates (2032) | Dramatic Function |
| :--- | :---: | :--- | :--- |
| **Phase I — The Crisis** | `01–03` | Oct 12 – Oct 17 | All-theatre baseline -> `RIG-A` & subsea incident -> Divided 9-state authorization (`45-day` sunset = **`Wed Dec 1`**). |
| **Phase II — Deployment** | `04–05` | Oct 18 – Oct 22 | Multi-modal mobilization (`Pier 3`, `Corvo`, `Tarnis AB`) -> First contact at sea, in air (`FALCON`), and under water (`ONS Thalassa`). |
| **Phase III — Multi-Domain Campaign** | `06–11` | Oct 24 – Nov 8 | **`IRON TIDE` erupts** (Boren/Kaldor/SHOL abort) -> Air war & CSAR -> Submarine & UNREP -> Logistics/Corvo crunch & `PO-8841-CX` -> Flawed intel spiral -> Halen urban defense, trauma & `MCDA` crisis. |
| **Phase IV — Escalation & Consequences** | `12–14` | Nov 10 – Nov 16 | Cape Valka `San Remo` / `SNR Red Card` showdown & Sola contact -> Multi-front storm night (`Marrow`, `Kaldor`, `Drelin`, `CLU-014` proof!) -> Full truth, `Revision #2`, Veyran disclosure & Sola dossier. |
| **Phase V — Convergence & Resolution** | `15–18` | Nov 19 – Dec 8 | Synchronized multi-domain turning point (`Breakwater and Pass`) -> Ceasefire, reckoning & Sola Accord (`Nov 28`) -> Operational withdrawal & `Dec 1` sunset -> Peacetime recovery & closure (zero cliffhanger). |

---

## 11. Detailed Chapter-by-Chapter Outline (18 Chapters — All Mandatory Items)

*Relative lengths follow narrative need (no hard word-count caps). Every chapter executes `Ease In -> Develop -> Ease Out` and honors the Shared Readability Rule.*

---

### Chapter 01 — Quiet Strait
- **Date / Time:** Tue Oct 12 – Wed Oct 13, 2032 (`07:00` – `21:30` TST / `05:00` – `19:30` CPT).
- **Location / Theatre:** T1: Port Calen, `MNS Vesper`, Oster Bay; T2: **Boren Pass, Halen Railhead, Tarnis AB**; T3: Vardis City.
- **POV:** Yuuka, Yuusha, **Renata Vos**, Yuuki *(brief Yuurei close)*.
- **Cast:** Above + **Tomas Reid** (radio/patrol brief), Yuunagi (**Dr. Sato**), Yuuri, Yuuko, Nora Vance, Martin Beyer, Henrik Solis, Jonas Berg.
- **Narrative Purpose:** Anchor all **three theatres** in ordinary pre-war routine before rupture — economic trade, railheads, aging border infrastructure, and quiet cracks.
- **Ease In:** Dawn fog lifting over Calen piers; Yuuka scans insurance notices ahead of Jan 2033 Talan Accord renewal.
- **Develop:** (1) Solis & deputy brush off unflagged trawlers and drop a dry aside on **Pavel Rask** deferring `RIG-A` inspection (`CLU-002`/`009` seed). (2) `MNS Vesper` spots *MV Korvin* loitering near Sera-North cable amid brief GPS drift; Yuusha stows `Onikoro` dry (`CLU-011`). (3) **Theatre 2:** **Vos** drives along **Boren Pass** logging unusual freight-train density in Karsova's Zarek Province dismissed by Brestav as "autumn exercise"; **Reid** runs routine CAP near `Tarnis AB`. (4) **Oster Bay:** **Yuunagi** tends potted rosemary (`CLU-012`) during a calm peacetime **Oslo**-referenced port drill (deliberate contrast before wartime `MCDA`!). (5) **Vardis / Forward J2:** **Yuuki** notes quiet radio bursts; **Yuurei** checks `2029-11-18` ledger (`CLU-005`).
- **Character Interactions:** Solis<->Yuuka; Vos<->border observer (skeptical realism); Sato<->Yuunagi; Beyer<->Yuuki.
- **Military & Political Progression:** Establishes UNCLOS transit passage, Veyra's Associate Partner vulnerability, and quiet Karsovan buildup.
- **Reader Attention Details:** *MV Korvin* wake, Zarek rail movement, `RIG-A` deferred whisper, `2029-11-18` mark, `Onikoro`, rosemary sprig, peacetime Oslo citation.
- **Character Development:** Crisp baseline competence + flaws prior to crisis shock.
- **Ease Out:** `10-13 21:30`: Karsovan northern radio band drops silent twelve hours before Thursday dawn.
- **Campaign Contribution:** Makes every later battlefield & diplomatic shift geographically grounded.
- **Pacing / Directives:** *Medium-full establishing chapter.* Unlocks base 3-theatre map in `COMPANION_DATA.json`.

---

### Chapter 02 — Marrow Point
- **Date / Time:** Thu Oct 14, 2032 (`05:40` – `20:15` TST).
- **Location / Theatre:** T1: `RIG-A`, Marrow Point, Sera Strait, Port Calen, Oster Bay; T3: Vardis.
- **POV:** Yuusha, Yuura, Yuuri, Yuuki, Yuuka.
- **Cast:** Above + Navarro, Pike, Krol, Beyer, Solis, Okafor, Langley (remote SMSA call), Yuuko & Yuurei (Vardis alert).
- **Narrative Purpose:** Inciting incident — readable maritime rescue fused with immediate fog-of-war ambiguity and incompatible public stories.
- **Ease In:** `05:40` SMSA snag alert flags secondary Sera-North fiber trunk offline behind *MV Korvin*'s last wake.
- **Develop:** (1) `07:12–07:24`: Unnotified Karsovan EW drill wipes GNSS; `07:16` commercial-relay burst (`CLU-003`); `07:18` Marrow Point SCADA pressure alarms freeze; **`07:24` `RIG-A` compressor deck ruptures** (`2 dead, 11 injured`; *no sabotage instructions*). (2) `PELICAN-2` (**Yuura**) executes smoke-blind hoist rescue; `MNS Vesper` recovers raft survivors via dead reckoning. (3) **Oster Bay triage:** **Yuuri** spots **sour-gas flash & rust soot with ZERO shrapnel pitting (`CLU-001`)**, logs quietly. (4) Both capitals issue clashing accusations; Solis requests emergency Compact consult (`15:30 TST`). (5) **Yuuki** prints `07:12` vs `07:16` mismatch (`CLU-003`); Beyer pressures for fast attribution.
- **Character Interactions:** Yuura<->Pike; Yuuri<->Krol; Solis<->Yuuka; Yuuki<->Beyer.
- **Military & Political Progression:** Triggers diplomatic emergency; hardens media/public optics before facts verify.
- **Reader Attention Details:** `CLU-001`, `CLU-003`, *MV Korvin* blackout drift, Marrow telemetry freeze (`CLU-004`).
- **Character Development:** Yuura snaps into taut focus; Yuuri records honest evidence quietly.
- **Ease Out:** `20:15 TST`: Yuuka packs for Vardis's dawn Council session.
- **Campaign Contribution:** Ignites crisis chain across all three theatres.
- **Pacing / Directives:** *High-tempo centerpiece.* `fablefold-diagram` (`RIG-A` / Marrow / *Korvin* `05:40–07:24`).

---

### Chapter 03 — Nine Chairs
- **Date / Time:** Fri Oct 15 – Sun Oct 17, 2032 (`10-15 09:00` TST – `10-17 20:00` CPT / `22:00` TST).
- **Location / Theatre:** T3: Vardis City (Compact Council); T1: Calen, *Vesper*; T2 cutaway (**Vos**).
- **POV:** Yuuka, Yuurei, Yuumi.
- **Cast:** Above + Yuuko, Yuume, Yuusei, Solis (VTC), MP Mara Novak (Calen), Nordmark/Halverian/Delmar delegates, **Vos** cutaway.
- **Narrative Purpose:** Translate political disunity directly into exact **NATO-style command limits (`TOA`, `OPCON`, `SNR Red Card`, `Dec 1` sunset)**.
- **Ease In:** `10-15 11:30 CPT`: Jet-lagged Yuuka steps into Vardis rain; Yuurei maps which capitals already hesitate.
- **Develop:** (1) 9-state split: **Nordmark/Astria/Taran** (deterrence/armor/air), **Halveria/Orense/Veld** (no mainland strikes, strict `TOA` caveats & `SNR Red Card`), **Solvic/Delmar/Porten** (grain/gas exposure, `Corvo` rail concerns). (2) Backroom: **Yuumi** tightens mandate wording; **Yuusei** shows real sealift/rail timelines; **Yuume** cuts bloated charter rates; deputy footnote cites **Rask's retrofit bid (`CLU-009`)**. (3) `10-17 18:00 CPT`: Council narrowly passes **Operation `CLEAR CHANNEL` (`CJTF Sera`, `OPCON` under VAdm Lindholm, 45-day sunset = `Wed Dec 1, 2032`)**.
- **Character Interactions:** Yuuka<->Yuurei; Yuumi<->hawk delegate; Yuume<->Yuusei.
- **Military & Political Progression:** Activates full joint air/land/sea/SOF deployment inside tight legal walls.
- **Reader Attention Details:** `CLU-009`, `TOA` caveats, `SNR Red Card`, **`Dec 1` sunset**.
- **Character Development:** Yuuka balances survival against domestic sovereignty backlash.
- **Ease Out:** `10-17 22:00 TST`: Return jet banks east; orders hit docks, bases, and railheads.
- **Campaign Contribution:** Establishes rules & political clock governing entire war.
- **Pacing / Directives:** *Taut political thriller.* `fablefold-document` (`CLEAR CHANNEL` public mandate summary).

---

### Chapter 04 — Pier Three and Railhead
- **Date / Time:** Mon Oct 18 – Tue Oct 19, 2032 (`06:00` – `22:00` TST).
- **Location / Theatre:** T1: Calen **Pier 3**, `FSB Nera`, *Harrow*; T2: **Tarnis AB, Halen Railhead**; T3: **`Corvo Hub`**.
- **POV:** Yuusei, Yuume, Yuuna, **Tomas Reid** *(short Langley scene)*.
- **Cast:** Above + Kowalski, Halvorsen, Viktor Hanz, Yuura, Yuuri, Yuumi, **Vos** (meeting coalition vanguard).
- **Narrative Purpose:** Make **multi-modal, multi-branch deployment** physically vivid (sealift + tactical airlift + **`Corvo` heavy railhead** + fighter beddown!).
- **Ease In:** `10-18 06:00`: Yuusei on her fourth espresso watches Ro-Ro armor roll onto Pier 3 while three national convoys fight over lanes.
- **Develop:** (1) Pier 3: **Kowalski** blocks double-stacking beside Crane #2 (`CLU-010` seed). (2) `FSB Nera`: incompatible fuel nozzles & missing helo rotor seals; **Yuume** slashes **Hanz's** surcharge (*"bulk discount, not charity!"*), routes adapter machining via **Yuuna** (single dry joke notes shared surnames = zero kinship!). (3) **`Tarnis AB` & `Corvo`:** **Reid** lands `FALCON` Wing into cramped shelters with thin tanker support; **Vos** meets inbound armor flats rolling off **Halen Railhead** (`12–14 hr` from `Corvo`!). (4) **Calen J6:** **Langley** hits firewall walls between coalition & Veyran port IT (`CLU-004` prep).
- **Character Interactions:** Yuusei<->Kowalski; Yuume<->Hanz; Reid<->airbase fuel crew; Yuuna<->Vos (first crisp sizing-up!).
- **Military & Political Progression:** Stands up `CJTF Sera` multi-domain posture — still fragile and un-tested.
- **Reader Attention Details:** Crane #2 lock (`CLU-010`), `Corvo` single-track rail bottleneck, `Tarnis` shelter shortage, Nera apron crack, J6 firewall.
- **Character Development:** Yuusei's unsustainable pace; Langley's realistic non-magic limits.
- **Ease Out:** `10-19 22:00`: *CS Meriwether* hails VHF; `FALCON` briefs CAP; `ONS Thalassa` clears outer buoy silent.
- **Campaign Contribution:** Plants physical friction that erupts across Phase III battles.
- **Pacing / Directives:** *Brisk multi-modal mobilization.* Unlocks `Corvo`, `Halen`, `Tarnis AB`, `FSB Nera`, *Harrow*.

---

### Chapter 05 — First Contact
- **Date / Time:** Thu Oct 21 – Fri Oct 22, 2032 (`10-21 04:30` – `10-22 19:00` TST).
- **Location / Theatre:** T1: West Strait (*CS Meriwether*, `MNS Vesper` TU), **Northern Talan Basin (`ONS Thalassa`)**; Skies above Strait (`FALCON`).
- **POV:** Yuusha, Yuura, **Tomas Reid**, **Mateo Salgado** *(brief Yuuri bay)*.
- **Cast:** Above + Berg, Navarro, Pike, Krol, Yuumi (VHF ROE), Yuuki (live radar/EW feed).
- **Narrative Purpose:** First live contact across **surface sea, fixed-wing air, AND subsurface** — proving incomplete info and tight ROE govern modern encounters!
- **Ease In:** `10-21 04:30`: Cold chop as **`MNS Vesper`** (leading 3-ship ASW/Escort Task Unit!) shepherds *CS Meriwether* past western shoals.
- **Develop:** (1) `06:15`: GNSS spoofing hits -> dead reckoning! Three unflagged grey skiffs + *MV Korvin* box *Meriwether*; splintering flare/deflection wounds Veyran cutter sailor. **Yuusha** verifies ROE with Yuumi, holds fire on *Korvin*, fires controlled warning burst clear of lead skiff — logs **rusted orange hoist bumper (`CLU-006`)**! (2) **`PELICAN-2` (`Yuura`)** hoists wounded sailor to **Yuuri's** Role 2E bay. (3) `10-22` Air: **`FALCON` (`Reid`)** scrambles from `Tarnis AB` intercepting armed northern recon flight crossing center line, holding weapons tight inside political red lines! (4) `10-22` Subsurface: **`ONS Thalassa` (`Salgado`)** logs **two Karsovan diesel-electric submarines** slipping silently into **Northern Talan Basin** thermal layers!
- **Character Interactions:** Yuusha<->Berg; Yuusha<->Yuumi; Reid<->wingman under adrenaline; Salgado<->sonar chief (tense quiet precision).
- **Military & Political Progression:** First blood spilled; air & undersea chessboard activates simultaneously!
- **Reader Attention Details:** `CLU-006` bumper; `KRF Bastion` holds back past 12 nm; Karsovan subs deploying quiet.
- **Character Development:** Reader witnesses Yuusha's quiet-steel shift, Reid's disciplined restraint, Salgado's patient temperament.
- **Ease Out:** `10-22 19:00`: Across the land border northeast, thermal imaging catches vehicle dust moving behind **Zarek ridge**.
- **Campaign Contribution:** Launches real multi-domain war tempo.
- **Pacing / Directives:** *High-momentum action-operational chapter.* `fablefold-diagram` (`Meriwether` / `Vesper` / skiffs maneuver).

---

### Chapter 06 — Iron Tide
- **Date / Time:** Sun Oct 24 – Mon Oct 25, 2032 (`10-24 00:05` – `10-25 18:00` TST).
- **Location / Theatre:** T2: **Boren Pass & Drelin North Bank**; T1: **Kaldor Isle**, Oster Causeway, *Harrow* **Aft Spot 2**.
- **POV:** Yuuka (**turns 39**), **Renata Vos**, Yuuna, Yuura.
- **Cast:** Above + Halvorsen, Solis, Yuunagi, Yuusha, Yuuko, Navarro, **Maj. Gen. Viktor Zorin** (brief off-side glimpse/order tone).
- **Narrative Purpose:** **Escalation into full regional military campaign!** Hardliners trigger **Operation `IRON TIDE`** (limited-objective land + island offensive) — showing real armor/mech/artillery/engineering combat AND weather-physics limits!
- **Ease In:** `10-24 00:05`: **Yuuka** pauses over an unopened birthday square in her empty Calen office (**39**) before the **Kaldor** red-line rings.
- **Develop:** (1) `03:20`: **~180 Karsovan naval infantry** seize **Kaldor Isle** (`Old Beacon Hill`), shutting civilian ferries (`Cape Valka` noted on north chart, `CLU-008` seed!). (2) `04:30`: **Zorin's Southern Group** (2 mech/armor brigade groups + artillery + mobile SAMs) thrusts into **Boren Pass**! **Vos (`Task Force Iron`)** executes fierce delaying defense across rocky ridgelines; **Yuuna** drops steel/concrete obstacles & refuses reckless blasting of the Oster desalination conduit (*"three thousand people drink seawater if we blow it"*), learning engineering choices outlive tactical orders! (3) `22:30` Gale: **`PELICAN-2`** faces **unassisted *Harrow* Aft Spot 2 SHOL envelope exceeded** (airwake + violent roll/pitch; *explicitly platform-pair specific, NOT universal!*). Fighting impatience, **Yuura calls ABORT**, diverts to `FSB Nera` — costing stranded watch-boat **9 freezing hours**. (4) Formal humanitarian shift declared: active armed conflict places civilian protection & access under **Geneva Convention IV, Additional Protocol I & humanitarian principles**, with **UN `MCDA Guidelines`** scoping military-asset relief support!
- **Character Interactions:** Vos<->Yuuna (iron partnership born in mud!); Yuura<->Navarro (sting of wise abort); Yuuka<->Solis (cabinet shock).
- **Military & Political Progression:** Shifts conflict irreversibly from gray-zone standoff to active multi-theatre armed conflict!
- **Reader Attention Details:** `CLU-008` dual-use note; `MCDA` transition; Yuuka's quiet 39th; platform-specific SHOL discipline.
- **Character Development:** Yuuna matures beyond brute impatience; Yuura learns hard limits of safety.
- **Ease Out:** `10-25 18:00`: Armored columns dig into **Drelin north bank**; **Karsovan SAM coverage stretches across Boren's ridge shadow**.
- **Campaign Contribution:** Sets physical front lines for the rest of the novel.
- **Pacing / Directives:** *Grand multi-sector escalation centerpiece.* `fablefold-scene` (`night`/`storm`/`tension: 3`).

---

### Chapter 07 — Sky Over Boren
- **Date / Time:** Wed Oct 27 – Thu Oct 28, 2032 (`10-27 05:00` – `10-28 21:00` TST).
- **Location / Theatre:** T2: **Boren Pass skies, `Tarnis AB`, Forward Ridge north of Drelin**.
- **POV:** **Tomas Reid**, **Nadia Ekstrom**, Yuura *(short Yuuki EW cue beat)*.
- **Cast:** Above + Navarro, Pike, Yuumi (air ROE check), `FALCON-3` pilot.
- **Narrative Purpose:** Showcase **fixed-wing air superiority, IADS friction, SOF ground-recon, and high-risk `CSAR` recovery** as vital campaign pillars!
- **Ease In:** `10-27 05:00`: **`Tarnis AB`** pre-dawn scramble; limited hardened shelters & tight tanker time force **Reid** to split 2-ship defensive patrols over **Boren Pass**.
- **Develop:** (1) `14:15–14:45`: Contested air battle against Karsovan fighters + mobile **SAM** pops masked behind karst crests! **`FALCON-3` takes fragmentation damage & ejects north of Drelin bank** (friendly wing now down an airframe!). (2) `22:00–05:30`: **`TG Kestrel-S` (`Ekstrom`)** infiltrates cold rocky ravine on foot with battery-limited radio, locating the injured pilot ahead of enemy search patrols; **Yuuki** times an **EW blind-spot cue** while **`FALCON`** provides standoff suppression; **`PELICAN-2` (`Yuura`)** flies nap-of-the-earth night/dawn **`CSAR`** pickup — extracting **both** team & pilot under distant flare light! (3) Pilot hands over intact **`FALCON-3` flight-data card (`CLU-013`)** tucked in vest!
- **Character Interactions:** Reid<->Yuura (raw pilot-to-pilot gratitude); Ekstrom<->Yuura (terse, icy-pro respect); Yuuki<->air tasking officer (deadpan precision saving real lives!).
- **Military & Political Progression:** Preserves fragile coalition air cover over Drelin & Tarnis; reduces `FALCON` airframe count permanently into Ch. 15!
- **Reader Attention Details:** **`CLU-013`** flight-data card (later proves Theater 2 Karsovan Air Army EW != Redwater sea-lane spoofing!); fuel/tanker limits.
- **Character Development:** Reid absorbs leader's guilt without freezing; Yuura executes fearless *disciplined* recovery!
- **Ease Out:** `10-28 21:00`: **Ekstrom** receives next silent warning order — **pack drysuits for `ONS Thalassa`**.
- **Campaign Contribution:** Integrates Air Force, SOF, and CSAR seamlessly into main campaign & clue web.
- **Pacing / Directives:** *Taut high-stakes action chapter.* `fablefold-scene` (`night`/`tension: 3`/`flash` -> `dawn`).

---

### Chapter 08 — Deep Water
- **Date / Time:** Sat Oct 30 – Sun Oct 31, 2032 (`10-30 03:00` – `10-31 20:00` TST).
- **Location / Theatre:** T1: **Northern Talan Basin** (`ONS Thalassa`), outer Cape Valka approaches, central Strait **UNREP** lane.
- **POV:** **Mateo Salgado**, Yuusha, **Nadia Ekstrom**.
- **Cast:** Above + Berg, sonar chief, replenishment oiler crew, Yuusei (remote UNREP scheduling).
- **Narrative Purpose:** Give **diesel-electric submarines, ASW warfare, covert SOF insertion, and naval underway replenishment (`UNREP`)** authentic sensory weight!
- **Ease In:** `10-30 03:00`: Dead quiet inside **`ONS Thalassa`** beneath cold autumn **thermal layer** — crew sweating softly in recycled air, listening to surface propellers overhead.
- **Develop:** (1) `08:20–12:40` **ASW Prosecution:** **Salgado** shadows a Karsovan diesel-electric boat until an enemy frigate begins active-ping sweeping overhead; battery ticks down while snorkeling is suicide — nerve-shredding patience & decoy-noise discipline save the boat! (2) Night surface break: **`ONS Thalassa`** launches **`TG Kestrel-S` (`Ekstrom`)** in silent dark inflatables toward outer **Cape Valka / Valka Yard coast** — tasking **`CLU-014` ground-truth verification** (battery & comms silence limit = days until check-in!). (3) `10-31` Heavy swell: **`MNS Vesper` Task Unit** conducts tricky **underway replenishment (`UNREP`)** alongside fleet oiler while screening convoy lane — reminding readers warships burn fuel furiously!
- **Character Interactions:** Salgado<->Ekstrom (two quiet realists parting without speeches); Yuusha<->Berg (steady sea-keeping grit).
- **Military & Political Progression:** Plants **`TG Kestrel-S`** off Cape Valka *before* Ch. 12's strike debate — zero deus ex machina!
- **Reader Attention Details:** Battery/thermal limits; **`CLU-014`** silent mission launched; stormy `UNREP` fuel anxiety.
- **Character Development:** Patience & silence as courage; contrast between loud ground war and blind acoustic sea.
- **Ease Out:** `10-31 20:00`: `Ekstrom` vanishes into surf haze; behind Calen Pier 3, **Delmar rail delays freeze half a brigade's shells.**
- **Campaign Contribution:** Grounds subsurface + SOF realism directly into Phase IV payoff.
- **Pacing / Directives:** *Claustrophobic naval thriller chapter.* `fablefold-scene` (`eerie`/`dread`/`tension: 3`).

---

### Chapter 09 — Weight Limits
- **Date / Time:** Tue Nov 2 – Wed Nov 3, 2032 (`05:00` – `20:00` TST).
- **Location / Theatre:** T1: Calen **Pier 3**, `FSB Nera`; T2: **Halen Railhead / Drelin Road**; T3: **`Corvo Hub`**.
- **POV:** Yuusei, Yuume *(short Langley tech beat + Vos ammo call)*.
- **Cast:** Above + Kowalski, Yuuna (bridge load survey), Yuuka (Delmar diplomatic phone call), **Vos** (urgent 155mm call).
- **Narrative Purpose:** Show **logistics & procurement as strategic weapons** — proving Delmar rail politics + broken cranes + fuel limits directly pinch front-line artillery and SAMs!
- **Ease In:** `11-02 05:00`: **Delmar** stalls one heavy military train at **`Corvo Transit Hub`** (`24 hr`!) amid domestic protests over rising gas costs; **Yuusei** has not slept horizontally in 40 hours.
- **Develop:** (1) `11:15`: **Pier 3 Crane #2 locks out** (bearing failure + suspicious **PLC firmware reset flag** noted by **Langley** — `CLU-004` hint!). Bridge weight cap forces `1 hr 30 min` detour on Drelin heavy haul. (2) **Brutal Triage:** With **Vos** begging for **155mm shells** & `Tarnis` asking for **SAM reloads**, Yuusei & Yuume must bump one cargo tonight: *munitions*, *tank track pins & Role 2 surgical generators*, or *Oster desal membranes*. Munitions split + generators win — **leaving 24-hr SAM reload shortfall**! (3) `11-03 02:30`: **Yuusei collapses** on Pier 3; **Yuume** forces 6-hr cot rest & electrolyte packs, learning **Kowalski's honest truth (`CLU-010` resolved!)**: locked shed protected **exhausted dockworkers on triple shifts**, NOT espionage! (4) `11-03 14:30`: Auditing `RIG-A` & depot valve spares, **Yuume discovers `PO-8841-CX` (`2032-08-19`, Rask signature — `CLU-002`)**!
- **Character Interactions:** Yuusei<->Kowalski (shouting -> humbled respect); Yuume<->Yuusei (gruff affection); Yuusei<->Vos (guilt of rationed shells!).
- **Military & Political Progression:** Coalition trade politics (`Corvo`) visibly starve Theatre 2 guns; exposes domestic Veyran cover-up.
- **Reader Attention Details:** **`CLU-002`**, Crane #2 PLC anomaly (`CLU-004`), **`CLU-010`** innocent resolution.
- **Character Development:** Yuusei breaks solo-hero cycle permanently; Yuume sees paper trails uncover human betrayal.
- **Ease Out:** `11-03 20:00`: Yuume locks `PO-8841-CX` away; northern cloud bank swallows optical satellites.
- **Campaign Contribution:** Links Theatre 3 politics -> Theatre 2 firepower -> core intelligence revelation!
- **Pacing / Directives:** *High-pressure operational thriller.* `fablefold-document` (`PO-8841-CX` redacted excerpt).

---

### Chapter 10 — Uncertain Signals
- **Date / Time:** Fri Nov 5 – Sat Nov 6, 2032 (`08:00` TST / `06:00` CPT – `21:00` TST).
- **Location / Theatre:** T3: **Vardis (`JIC-Meridian`)**; T1: Calen Forward J2 & Marrow Point office.
- **POV:** Yuuko, Yuuki, Langley.
- **Cast:** Above + Nora Vance, Martin Beyer, Yuurei (corridor), port IT manager.
- **Narrative Purpose:** Realistic intelligence tradecraft — **ICD 203 standards**, cloud gaps, mirror-imaging, politicized pressure, firewall stonewalls, and **`CLU-013`** signal mismatch!
- **Ease In:** `11-05 06:00 CPT`: 36-hour overcast blinds Valka Yard optical passes; **Yuuko** pushes up imaginary glasses over fuzzy radar echoes.
- **Develop:** (1) **Mirror-Imaging (`CLU-007`):** With *Operation `IRON TIDE`* already burning at Boren Pass, **Yuuko** drafts *"Roughly even chance" (Moderate Confidence; cloud gap)* for a **second-front Serrat amphibious assault**. **Nora Vance** strips caveats, pushing **"Likely"** into the Council headline! (2) **Refusal:** On secure VTC, **Yuuki** refuses to co-sign, citing **both `CLU-003` (`4-min` gap)** and **new timing anomalies from `FALCON-3`'s `CLU-013` card** (Karsovan Air Army EW != sea-lane spoofing!). Sharp clash with Yuuko! (3) **Locked Hatch (`CLU-004` partial):** **Langley** gets stonewalled by liability-scared Port IT; pulls partial commercial switch log pointing to **non-state vessel relay** — **but air-gapped Marrow Point ring buffer stays locked!** (4) Vance deploys **Yuuko** forward to Calen (`11-08`).
- **Character Interactions:** Yuuko<->Vance; Yuuko<->Yuuki (intellectual fracture); Langley<->IT chief.
- **Military & Political Progression:** Inflated `CLU-007` Serrat invasion alarm rockets to *Harrow* war room & Vardis hawks!
- **Reader Attention Details:** Cloud gap; stripped ICD-203 caveat (`CLU-007`); `CLU-013` corroborating `CLU-003`; locked ring buffer (`CLU-004`).
- **Character Development:** Yuuko's pride/clean-model bias creates the story's costliest analytical error.
- **Ease Out:** `11-06 21:00`: Langley circles **Marrow Point Substation B** — *if logs wipe, nobody ever proves the trigger.*
- **Campaign Contribution:** Sets fuse directly under Ch. 12's Cape Valka showdown!
- **Pacing / Directives:** *Taut intel thriller.* `fablefold-document` contrasting draft hedged note vs. executive slide.

---

### Chapter 11 — Halen Line
- **Date / Time:** Sun Nov 7 – Mon Nov 8, 2032 (`06:00` – `20:00` TST).
- **Location / Theatre:** T2: **Halen Town & Drelin Bank**; T1: **Oster Bay Camp**, **Kaldor Haven**, *Harrow* Role 2E.
- **POV:** **Renata Vos**, Yuuri, Yuunagi *(Yuuna active on perimeter)*.
- **Cast:** Above + **Dr. Hannah Sato**, Krol, Yuura (MEDEVAC shuttle), Yuumi (urban ROE review), civilians.
- **Narrative Purpose:** Fuse **urban mechanized combat**, **mass-casualty medical realism**, and **`MCDA` Complex-Emergency humanitarian protection** (corrected Pass 2 doctrine!).
- **Ease In:** `11-07 06:00`: Autumn sleet & artillery thuds wake **Halen** outskirts; **Vos** checks strict **urban collateral ROE (`Additional Protocol I` land-warfare analogue: distinction, proportionality, precautions)** beside **Yuuna** fortifying the municipal substation & hospital corner.
- **Develop:** (1) `07:30–11:00`: **Halen Railhead Defense:** Karsovan armored probe + artillery bracketing hit switching yards; Vos refuses blind counter-battery near apartments, holds street intersections with Yuuna's hasty barricades! Meanwhile Kaldor battery shells outer spit (**2 fishermen injured; ~2,600 displaced** across Oster, Wren & Halen!). (2) `14:00–17:10`: **Forward Aid -> Role 2E:** **Yuura** flies critical casualties from Halen Aid Station to *Harrow*; **Yuuri** fights through triage — **loses first surgical patient (`17:10`)**, hides shaking hands in cuffs behind bulkhead before returning to the next litter. (3) `11-08 10:15`: **`MCDA` Checkpoint Crisis (Silent Berserker):** At Oster Bay jetty, a panicked reserve corporal shoves an elderly evacuee off the dialysis ferry line. **Yuunagi** (upholding **Geneva IV / AP I civilian-protection & humanitarian neutrality principles**, using **UN `MCDA Guidelines`** strictly for military-asset relief coordination!) drops her smile; room freezes ten degrees colder; dead-calm whisper compels him to lower his rifle & step off quay. **Dr. Sato** trusts her permanently. (4) **Skipper Statement (`CLU-006`):** Karsovan-heritage fisherman testifies **grey skiffs w/ rusted orange hoist bumpers** intimidated *his* boat too!
- **Character Interactions:** Vos<->Yuuna; Yuuri<->Krol; Yuunagi<->Dr. Sato; Yuuna offers Yuuri awkward silent tea.
- **Military & Political Progression:** Halen holds — barely; civilian toll sparks public outrage demanding retaliation against **Cape Valka**.
- **Reader Attention Details:** `CLU-006` dual-victim match; `CLU-001` burn recall; `CLU-012` rosemary sprig; `MCDA` doctrine accuracy.
- **Character Development:** Emotional heart of the novel — grief borne honestly; moral authority without shouting.
- **Ease Out:** `11-08 20:00`: Above Role 2E, *Harrow*'s war-room doors seal — **hawks demand Cape Valka strikes now.**
- **Campaign Contribution:** Anchors human cost right before the strategic crisis peak!
- **Pacing / Directives:** *Deep ground-and-human centerpiece.* `fablefold-scene` (`rain` -> `melancholy` -> `tension`).

---

### Chapter 12 — Red Card
- **Date / Time:** Wed Nov 10 – Thu Nov 11, 2032 (`10:00` TST / `08:00` CPT – `22:30` TST).
- **Location / Theatre:** T1: *Harrow* War Room, Calen Parliament; T3: **Sola** (`UTC+1`).
- **POV:** Yuumi, Yuuka, Yuurei.
- **Cast:** Above + **VAdm Claire Lindholm**, **Halveria/Astria SNR**, Solis, MP Mara Novak, **Viktor Dalen**, Yuuko (now in Calen), Yuusha (VTC).
- **Narrative Purpose:** Strategic & legal peak — **doctrinally accurate `LEGAD` non-concurrence + `SNR Red Card` halt** (NOT an imaginary lawyer veto!), Calen confidence brink, and Sola back-channel!
- **Ease In:** `11-10 10:00 TST`: **Cape Valka** target folder opens under red pins (`CLU-008`), backed by Yuuko's inflated `CLU-007` deck!
- **Develop:** (1) **`San Remo` Review (`14:00–19:00`):** **Yuumi** cites **Rules 39–41** (dual-use maritime/fishing/telecom node — distinction unverified), **Rule 46(a)** (insufficient feasible info-gathering under cloud gap), **Rule 46(c)** (feasible methods/means precautions unresolved), **Rule 46(d)** (proportionality unresolved), and verifies **Rule 37's** beyond-national-jurisdiction scope before invoking it for adjacent subsea cables. Crucially, she tells **Lindholm** directly: ***I advise; you decide. I hold no veto.*** She logs **Formal Written Non-Concurrence** — prompting the **Halverian/Astrian `SNR`** to warn of a **`TOA Red Card`** withholding key tankers & airframes! **Lindholm pauses launch pending `TG Kestrel-S` eyes-on proof!** (2) **Parliament (`11-11 10:00`):** **MP Novak** files no-confidence motion over fuel, `Halen`, & foreign presence; **Yuuka** buys `48-hr` grace. (3) **Sola (`11-11 16:00 CPT`):** **Yuurei** quotes **`2029-11-18` Brestav annex (`CLU-005`)** verbatim to **Dalen** — both realize Brestav moderates *also* fear runaway escalation!
- **Character Interactions:** Yuumi<->Lindholm<->SNR (accurate coalition friction!); Yuuka<->Novak; Yuurei<->Dalen.
- **Military & Political Progression:** Averts disastrous strike on Karsovan mainland; pins entire strategic choice on **`TG Kestrel-S`** & Marrow Point!
- **Reader Attention Details:** Exact `San Remo` rule citations; `SNR Red Card`; `CLU-005` activated; `20 days` left before `Dec 1` sunset.
- **Character Development:** Yuumi risks career cleanly; Yuurei leaves scripted precedent for urgent trust.
- **Ease Out:** `11-11 22:30`: Dalen leaves folded card — *bring proof Varek cannot bury.*
- **Campaign Contribution:** Pivots campaign from escalation trap toward truth-driven reversal.
- **Pacing / Directives:** *High-voltage strategic thriller.* `fablefold-document` (redacted header of Yuumi's Non-Concurrence).

---

### Chapter 13 — Fracture Point
- **Date / Time:** Fri Nov 12 – Sat Nov 13, 2032 (`11-12 20:30` – `11-13 11:30` TST).
- **Location / Theatre:** T1: **Marrow Point**, Oster Desal, **Serrat Channel** (`SV Harbor Dawn`), **Kaldor**; T2: **Drelin pontoon bridge**, **Cape Valka ridge**.
- **POV:** Yuuna, Langley, **Nadia Ekstrom**, Yuusha, Yuura *(tight thriller cross-cut; `Vos` on radio/scene)*.
- **Cast:** Above + Halvorsen, Berg, Navarro, Pike, Yuunagi (quay), Yuuri (trauma standby), Yuusei (remote dispatch).
- **Narrative Purpose:** **Multi-theatre night-squall crisis!** **Redwater** tries erasing tracks while **Karsovan probes** hit **Drelin River** — testing every front at once!
- **Ease In:** `11-12 20:30`: Storm hits Marrow Point as **Langley** arrives under emergency warrant minutes before power drops.
- **Develop:** (1) `21:40`: Cyber drop kills Marrow/Oster power; **Yuuna** drops into flooded vault w/ **Halvorsen** preserving Oster water & UPS; debris blast inflicts **minor shrapnel + mild concussion (`01:55` pull-back!)** while **Langley grabs intact offline ring-buffer (`CLU-004`) (`02:10`)**! (2) `22:15–01:10`: Unflagged craft raid Kaldor Beacon + harass ***SV Harbor Dawn*** in Serrat Channel simultaneously with a **night mechanized probe on Drelin pontoon** (held by **Vos**!). **`KRF Bastion`** paints **`MNS Vesper`** with fire-control radar (`01:10`) — **Yuusha** holds ice-cold fire, lights rescue strobes, talks clearly; *Bastion* backs off! (3) **Cape Valka Ridge (`03:40`):** **`TG Kestrel-S` (`Ekstrom`)** pushes encrypted burst photos through storm gap — **NO Serrat amphibious invasion loading at Valka Yard (`CLU-014` busts `CLU-007`!)** + **civilian fishing telecom active!** (4) `05:45`: **Yuura** waits for legal dawn ceiling break (SHOL lesson paid off!), lifts beacon techs & nurse + plasma!
- **Character Interactions:** Yuuna<->Langley (terror & grit!); Halvorsen<->Yuuna; Yuusha<->Berg (90-sec silence); Ekstrom silent professionalism.
- **Military & Political Progression:** Costs real blood & bruised ferry — yet war stops 1 millimeter short, AND **both smoking guns (`CLU-004` + `CLU-014`) arrive!**
- **Reader Attention Details:** `CLU-004` drive hashed; `CLU-014` recon burst; commercial contractor jargon on Kaldor.
- **Character Development:** Courage bounded by physics & humanity across 5 characters simultaneously.
- **Ease Out:** `11-13 11:30`: Dripping drive sits beside cold coffee; **Ekstrom** begins exfil trek.
- **Campaign Contribution:** Delivers decisive evidence ending Phase IV deadlock!
- **Pacing / Directives:** *Peak extended action-thriller centerpiece.* `fablefold-scene` (`thunderstorm`/`tension: 3`/`flash` -> `dawn`); `fablefold-diagram` (`Serrat Channel 00:20–01:10`).

---

### Chapter 14 — Two Ledgers
- **Date / Time:** Sun Nov 14 – Tue Nov 16, 2032 (`11-14 08:00` – `11-16 20:00` TST; `11-15 13:00` CPT in Sola).
- **Location / Theatre:** T1: Port Calen (Forward J2 / Cabinet); T3: **Sola**.
- **POV:** Langley (**turns 29**), Yuuko, Yuuka, Yuurei.
- **Cast:** Above + Yuuki, Yuume, Yuuri, **Tessa Lind**, **Viktor Dalen**, Nora Vance.
- **Narrative Purpose:** Fair-play synthesis of **every clue stream (`CLU-001`–`006`, `009`, `013`, `014`)**, painful analytic accountability, and courageous transparency!
- **Ease In:** `11-14 08:00`: **Langley turns 29** — Yuuki drops a stale wrapped muffin (*"No singing. Budget cut."*), brief warm flicker before opening ring-buffer hash.
- **Develop:** (1) `11:00` **Fusion:** **Langley + Yuuki** prove SCADA masking routed through ***MV Korvin* commercial relay (Redwater / Bramov)**, matching `CLU-003` & `CLU-013`! **Yuume** sets `PO-8841-CX` (`CLU-002`) beside **Yuuri's** burn chart (`CLU-001`)! **Ekstrom's `CLU-014`** kills `CLU-007`! (2) `17:00`: Facing **Vance**, **Yuuko** signs **Formal Analytic Revision #2** (*ICD-203 exact: likelihood != confidence!*), apologizing openly to **Yuuki**. (3) `11-15`: **Tessa Lind (*Harbor Wire*)** threatens partial leak -> **Yuuka** chooses **voluntary public parliamentary disclosure** instead of cover-up! (4) `11-15 13:00 CPT`: **Yuurei** hands **unredacted split dossier** (both Varek cut-out AND Rask failure!) to **Dalen** -> Dalen briefs **FM Orlova & Rear Adm. Moroz**!
- **Character Interactions:** Langley<->Yuuki; Yuuko<->Yuuki; Yuume<->Yuuri; Yuuka<->Yuurei; Yuurei<->Dalen.
- **Military & Political Progression:** Cracks **Brestav hardliners**; turns *IRON TIDE* politically untenable ahead of `Dec 1` sunset (`15 days` left!).
- **Reader Attention Details:** Complete fair-play convergence (`CLU-001`–`014` reconciled!).
- **Character Development:** **Yuuko's arc peak** (integrity over ego); **Yuuka's leap**; **Yuuri speaking firmly in command room**.
- **Ease Out:** `11-16 20:00`: Intercepted VHF panic — ***MV Korvin* weighs anchor inside northern strait edge!**
- **Campaign Contribution:** Converts intelligence truth into strategic endgame lever!
- **Pacing / Directives:** *Taut revelation & political drama.* `fablefold-document` (**Formal Analytic Revision #2**).

---

### Chapter 15 — Breakwater and Pass
- **Date / Time:** Fri Nov 19 – Sat Nov 20, 2032 (`11-19 04:30` – `11-20 14:00` TST).
- **Location / Theatre:** **T2: Drelin/Halen Crossing & skies; T1: Sera Strait Narrow Lane, Northern Basin, *Harrow***.
- **POV:** **Renata Vos**, **Tomas Reid**, Yuusha, **Mateo Salgado**, Yuusei *(brief Yuuna/Yuura/Yuuri beats)*.
- **Cast:** Above + **Capt. Ilya Krov (`KRF Bastion`)**, **Ekstrom**, Berg, Halvorsen, Kowalski, Yuumi, Yuuki.
- **Narrative Purpose:** **Grand multi-domain campaign turning point!** Before stand-down reaches forward units, **Zorin** launches one desperate armored push at **Drelin/Halen** while **Bramov / *MV Korvin*** races to scuttle & spark crossfire — **all 6 military categories converging cohesively!**
- **Ease In:** `11-19 04:30`: Artillery flashes along **Drelin north bank**; far west, **Bramov** slips ***MV Korvin*** + 2 skiffs toward the 7-nm deep-draft bottleneck.
- **Develop:** (1) **Ground & Combat Eng (`05:00–13:00`):** **Vos** fights disciplined reverse-slope armor/infantry defense protecting **Halen** & **`Tarnis AB` flank**; **Yuuna** (shoulder taped in sling — **lets Halvorsen swing steel!**) oversees emergency bypass bridge holding supply link intact! (2) **Air & CSAR (`06:30–14:00`):** Down one jet (`FALCON-3`), **Reid** stretches remaining **`FALCON`** sorties defending crossing airspace so **`PELICAN-2` (`Yuura`)** extracts wounded cleanly! (3) **Subsurface (`19:00`):** **`ONS Thalassa` (`Salgado`)** tracks Karsovan submarine closing the basin, holds quiet acoustic deterrence — zero first shot! (4) **Sea (`21:30–02:15`):** With Moroz's warning fresh, **Yuusha (sober, iron-calm, `Onikoro` silent below)** gets Yuumi clearance & calls **`Capt. Krov` (`KRF Bastion`)** directly on VHF! **Joint pincer boxes *MV Korvin* clear of shipping lane**, disables one skiff's steering defensively, **seizes Bramov & relay logs intact (`02:15`)**! (5) **Sustainment & Med:** **Yuusei + Kowalski + `Corvo` rail** feed *both* fronts; **Yuuri** anchors Role 2E surgery cleanly.
- **Character Interactions:** Vos<->Yuuna; Reid<->Yuura; Yuusha<->Krov (terse sailor trust); Yuusei<->Kowalski.
- **Military & Political Progression:** Preserves `Tarnis AB`, Halen, *and* Sera Strait; captures intact tribunal evidence; **`KRF Bastion` backs past 12 nm (`09:30`)** with one navigation-light salute!
- **Reader Attention Details:** Orange bumper skiff seized (`CLU-006`); `FALCON-3` absence felt operationally; `Yuuna` sling + `Yuusei` delegation persist!
- **Character Development:** Every Phase II/III setback matures into disciplined mastery.
- **Ease Out:** `11-20 14:00`: Guns fall quiet along Drelin ridge — leaving negotiators `11 days` before `Dec 1` sunset.
- **Campaign Contribution:** Operational climax proving combined-arms mastery **and** restraint!
- **Pacing / Directives:** *Grand extended centerpiece.* `fablefold-diagram` (`Vesper` + `Bastion` pincer off Kaldor).

---

### Chapter 16 — The Last Orders
- **Date / Time:** Mon Nov 22 – Sun Nov 28, 2032 (`11-22 08:00` – `11-28 20:00` TST / `17:00` CPT signing).
- **Location / Theatre:** T2: Drelin line; T1: Calen Parliament & *Harrow*; T3: **Sola & Vardis**.
- **POV:** Yuuka, Yuumi, Yuume, Yuurei.
- **Cast:** Above + Solis, Novak, Rask indictment, Lindholm, Hanz, **Dalen**, Yuuko, Langley.
- **Narrative Purpose:** Substantive political, legal, institutional & diplomatic settlement — proving battles never magically finish wars by themselves!
- **Ease In:** `11-22 08:00`: **Field ceasefire** freezes Drelin & Kaldor lines as **Brestav** asserts command (`Zorin` halts; **Gen. Tomas Varek** quietly reassigned inland — realistic, non-miraculous!).
- **Develop:** (1) `11-23`: **Yuuka** stands beside **PM Solis** releasing **`PO-8841-CX` publicly**; **Pavel Rask** suspended/indicted; **Solis survives confidence vote by 2 seats** on strict **"no permanent foreign base"** law (rotating transit only!). (2) `11-24–25`: **VAdm Lindholm** signs **Yuumi's binding `LEGAD` Dissent / `SNR` Review Annex** into Compact SOP; **Yuume** forces **full contractor overbilling clawback** from **Viktor Hanz** into public medical relief! (3) `11-28 17:00 CPT (19:00 TST)`: **Yuurei & Dalen** sign the **Interim Sera-Drelin Regime** in Sola (**3 days before `Dec 1` sunset!**): (a) mutual unannounced-EW moratorium, (b) phased withdrawal from **Boren Pass & Kaldor Isle**, (c) revived **SMSA pilotage & direct naval/air de-confliction hotline**, (d) demilitarized **Kaldor Beacon**.
- **Character Interactions:** Yuuka<->Novak; Yuumi<->Lindholm; Yuume<->Hanz; Yuurei<->Dalen.
- **Military & Political Progression:** Closes active hostilities & creates imperfect, durable guardrails (`Jan 15, 2033` treaty renewal stays honest calendar work ahead!).
- **Reader Attention Details:** Exact `3-day` sunset margin; real accountability on *every* side.
- **Character Development:** Principled closure across law, treasury, politics & diplomacy.
- **Ease Out:** `11-28 20:00`: Pens cap in Sola; lighthouse blinks steadily white on Kaldor Hill.
- **Campaign Contribution:** Delivers Layer C strategic resolution.
- **Pacing / Directives:** *Crisp multi-capital settlement.* `fablefold-document` (3/4-pillar Interim Regime card).

---

### Chapter 17 — Withdrawal Lines
- **Date / Time:** Mon Nov 29 – Wed Dec 1, 2032 (`11-29 07:00` – `12-01 20:00` TST).
- **Location / Theatre:** T2: **Boren Pass & Halen**; T1: **Kaldor Isle**, Northern Basin, Calen J2.
- **POV:** Yuuna, **Renata Vos**, **Mateo Salgado**, Yuuki.
- **Cast:** Above + Halvorsen, **Tomas Reid** (stand-down), Yuunagi, Langley, Karsovan engineering officer (neutral flag line).
- **Narrative Purpose:** Show the rare, realistic military reality of **actually ending a campaign** — phased disengagements, UXO hazard marking, trust at a fence line, and legislative sunset!
- **Ease In:** `11-29 07:00`: Frost dusts **Boren Pass** roadblocks as first Karsovan artillery tractors hitch up facing north.
- **Develop:** (1) `11-29–30`: **Yuuna** (arm stiff, out of sling) & **Halvorsen** exchange verified **mine/UXO hazard maps** across a neutral white-flag strip with a weary Karsovan engineer officer; **Vos** watches exhausted conscripts breathe without helmets for the first time in 5 weeks. (2) **Kaldor civil handover** (`Yuunagi` escorts returning SMSA weather techs); **`ONS Thalassa` (`Salgado`)** clears Northern Basin to surface sunlight; **`FALCON` (`Reid`)** stands down alert shelters. (3) `11-30 14:00`: **Yuuki turns 26** — half-empty Calen J2 annex, wool blanket, dry sticky note from **Langley** (*"Happy birthday. Two fewer system incidents today. Go to sleep."*), sleeps straight through rain. (4) **`12-01 20:00 TST`:** **45-day `CLEAR CHANNEL` mandate sunsets on schedule** into minimal rotating transit watch!
- **Character Interactions:** Yuuna<->Vos (quiet goodbye); Yuuna<->Karsovan sapper (tired mutual humanity); Yuuki/Langley note.
- **Military & Political Progression:** Completes physical military disengagement & legal mandate transition cleanly!
- **Reader Attention Details:** Exact `Dec 1` sunset; frost echoes Oct autumn chill turning into winter clarity.
- **Character Development:** Earned quiet decompression for frontline soldiers, submariners, pilots, & analysts.
- **Ease Out:** `12-01 20:00`: Radio traffic settles to routine peacetime harbor control.
- **Campaign Contribution:** Bridges ceasefire signature into genuine lived peace.
- **Pacing / Directives:** *Measured, poignant operational transition.* `fablefold-scene` (`overcast` -> `dawn`).

---

### Chapter 18 — After the Silence
- **Date / Time:** Thu Dec 2 – Wed Dec 8, 2032 (`12-02 09:00` – `12-08 16:00` TST).
- **Location / Theatre:** T1: Sera Strait, Oster Bay, Port Calen; T2: **Halen Railhead**; T3: Vardis.
- **POV:** Brief rotating closure vignettes across the ensemble *(NO forced single-room cast party!)*.
- **Cast:** All 13 principals + **Vos, Reid, Ekstrom, Salgado, Sato, Kowalski, Halvorsen, Berg**.
- **Narrative Purpose:** Satisfying, un-utopian standalone closure across military, civic, institutional, and personal threads. **Zero cliffhanger.**
- **Ease In:** `12-02 09:00`: Bright winter morning; first commercial container ship ***MV Alcor*** clears Sera Strait under restored SMSA pilotage while Kaldor boats fish beneath Beacon Hill.
- **Develop:** (1) `12-02`: **Yuusha** salutes outbound trawler from `Vesper`'s wing, then tunes dry **`Onikoro` bass** cleanly below — sober, steady (`CLU-011`). (2) `12-03`: **Halen Railhead** moves **grain & timber flats** instead of armored carriers (**Vos** & **Reid** share quiet coffee past repaired switching track; **Ekstrom** & **Salgado** check out quietly off-duty). (3) `12-04`: **Oster Bay Camp** folds tents toward local crews; **Yuunagi + Dr. Sato** plant the **rosemary sprig (`CLU-012`)** beside clinic steps while **Yuuri** watches calmly without hiding hands in cuffs. **Yuusei** hands Pier 3 clipboard to **Kowalski** and takes **one full night of sleep**. (4) `12-05–08`: **Yuume** files final clawback ledger; **Yuumi** locks crisp ROE binder; **Yuuko** leaves sticky note (*"Assumptions checked twice."*); **Yuurei** closes leather ledger beside **Yuuka**, who opens Port Calen window to normal harbor horns.
- **Character Interactions:** Warm, restrained, grounded micro-moments — zero melodrama, zero forced hooks.
- **Military & Political Progression:** Regional life resumes; `2033-01-15` treaty renewal noted calmly as real work ahead.
- **Reader Attention Details:** Mirrors Ch. 01 harbor fog reversed into crisp light; closes `CLU-011` & `CLU-012`.
- **Character Development:** Permanent quiet growth earned from 58 hard days.
- **Ease Out:** Container lights & fishing hulls clear Kaldor's lighthouse beam cleanly — **the strait and the pass stay open.**
- **Campaign Contribution:** Complete standalone ending.
- **Pacing / Directives:** *Unhurried coda.* `fablefold-scene` (`dawn` -> `day` / `cozy` / `tension: 0`).

---

## 12. Timeline Ledger Summary
Verified day-by-day across **58 days (`Tue 2032-10-12` – `Wed 2032-12-08`)** in [`TIMELINE.md`](./TIMELINE.md). Every chapter date, day-of-week, TST/CPT offset, `45-day` sunset (`2032-10-17 -> 2032-12-01`), birthday (`Yuuka 39`, `Langley 29`, `Yuuki 26`, `Yuume 32` leap yr), rail/air/sea transit time, injury (`Yuuna`), fatigue (`Yuusei`), and airframe loss (`FALCON-3`) is locked and cross-checked.

---

## 13. Private Clue Ledger Summary
Full matrix (`CLU-001`–`CLU-014`) in [`CLUE_LEDGER.md`](./CLUE_LEDGER.md) — cleanly linking maritime, energy, procurement, SIGINT, cyber, air (`CLU-013` `FALCON-3` card!), SOF/sub (`CLU-014` `TG Kestrel-S` coastal ridge recon!), and diplomatic clues, plus both explained red herrings (`CLU-007`, `CLU-010`) and atmospheric motifs (`CLU-011`, `CLU-012`). Strictly private; zero leakage into reader surfaces or `COMPANION_DATA.json`.

---

## 14. Optional Future Expansion Notes (Private — Standalone Protected)
Six optional seeds (`SEED-001`–`006`: Jan 2033 Accord, 2028 SAR prequel, Redwater insurer trail, `ONS Thalassa` / `TG Kestrel-S` joint ops, Northern Fleet/Southern Group aftermath, TRC complex-emergency drama) recorded privately in [`CLUE_LEDGER.md`](./CLUE_LEDGER.md) §4. **NONE required**; `ONE WARFARE` resolves completely in Chapters 01–18 with zero cliffhangers.

---

## 15. Research & Doctrinal Reference Ledger
Verified authoritative public sources recorded in [`GEOGRAPHY_AND_ORGS.md`](./GEOGRAPHY_AND_ORGS.md) §3:
- **San Remo Manual (1994, ICRC/IIHL — sea):** Rules **37** (*beyond national jurisdiction* seabed cables/pipelines), **39–41** (distinction & military objectives), **42** (indiscriminate methods), **46 (a–d)** (info-gathering, limiting to objectives, **methods/means precautions**, proportionality). **Land IHL:** **Geneva Convention IV & Additional Protocol I (Arts. 48, 51, 52, 57)**.
- **Humanitarian Frameworks:** **Oslo Guidelines (rev. 2006/2007)** (peacetime disasters only); **UN `MCDA Guidelines` (2003, rev. Jan 2006)** (strictly military/civil-defence assets supporting UN humanitarian activities in complex emergencies); civilian protection/access rooted in **IHL & humanitarian principles**.
- **NATO `AJP-3` Command Doctrine:** Full Command, `TOA`, `OPCOM`, `OPCON`, `TACOM`, `TACON`, `SNR` / `Red Card Holder`, and `LEGAD` advisory boundary (*no automatic veto*).
- **Shipboard Aviation `SHOL`:** Aircraft-ship pairing specific (unassisted vs. harpoon deck lock vs. RAST).
- **UNCLOS Part II/III**, **ICD 203** analytic standards, **NATO medical Roles 1/2E/3**, **MEDEVAC vs. CASEVAC vs. CSAR**, **strategic airlift / Ro-Ro sealift / heavy railhead HNS**.

---

## 16. Risks, Improvements, Audit & Scope

### 16.1 Repository & Revision Audit Record
- Repository guidelines, canon pack (`yuu-household`, read-only), `src/lib/reader/blocks.ts`, `companion.ts`, and `immersive.ts` remain verified & untouched. `source-material/` unread. Only `story-workspace/universes/one-warfare/` holds private planning files (`chapters/` intentionally absent).
- Pass 2 verifies all four files synchronized verbatim: `STORY-PRODUCTION-PLAN.md`, `GEOGRAPHY_AND_ORGS.md`, `TIMELINE.md`, `CLUE_LEDGER.md`.
- Note retained from Pass 1: no standalone `POLITICAL_DRAMA.md` exists in `genres/` yet; `WORLDBUILDING.md` preferred over `WORLD_BUILDING.md` at execution.

### 16.2 Production Risks & Mitigations
| Risk | Severity | Mitigation |
| :--- | :---: | :--- |
| **Cast bloat (13 principals + 4 operational anchors)** | **High** | Strict POV discipline (`2–4` POVs/chapter max except Ch. 18 coda); supporting anchors lead ONLY their dedicated branch chapters (`Vos` T2, `Reid` air, `Ekstrom` SOF, `Salgado` sub). |
| **Theatre whiplash (3 theatres)** | **High** | Mandatory `###` theatre/time markers + explicit causal handoffs (`Corvo` rail -> `Halen` shells; `Tarnis AB` -> strait cover) + `map.mode: "world"`/`"sea"` Story Atlas at execution. |
| **Doctrinal slip (Oslo/MCDA, San Remo, LEGAD veto, SHOL)** | **Medium** | Locked verbatim in §4.3 & checked in §17 Dual QA. |
| **Jargon overload** | **High** | Shared Readability Rule + one-concept-at-a-time contextual introduction. |
| **Companion leak / `L.A.N.G.L.E.Y.` parser break** | **High** | Period-free rank-free labels + automated `parseChapterMarkdown` & `filterCompanionForChapter` audits at execution. |
| **Tactical instruction leakage** | **Medium** | Enforce `GEOGRAPHY_AND_ORGS.md` §4 narrative/consequence focus only. |

### 16.3 Targeted Optional Improvements (For Creative Director Consideration)
1. **Use `map.mode: "world"` in Pass 3/Execution `COMPANION_DATA.json`** (rather than `"sea"` alone!) so **Boren Pass, Drelin River, Halen, Tarnis AB, AND Sera Strait** sit cleanly on one zoomable atlas with dynamic pins for *Harrow*, *Vesper*, and *ONS Thalassa*.
2. **4 High-Value `fablefold-document` Cards:** `CLEAR CHANNEL` mandate (Ch. 03), `PO-8841-CX` excerpt (Ch. 09), Yuuko draft vs. executive slide / Revision #2 (Ch. 10 / 14), Interim Regime (Ch. 16).
3. **4 Tactical `fablefold-diagram` Maps:** `RIG-A`/Marrow (Ch. 02), `Meriwether` first contact (Ch. 05), `Serrat Channel` storm night (Ch. 13), `Breakwater & Pass` pincer/crossing (Ch. 15).
4. **Optional `Ch. 15` Split:** If Creative Director wants extra room for **Drelin ground defense** vs. **Sera Strait pincer**, `Ch. 15` splits cleanly into `15` (Pass) and `16` (Breakwater), making 19 chapters — currently unified at **18 chapters** for cross-domain punch.

### 16.4 Estimated Manuscript Scope (Guidance Only — Zero Hard Caps)
- **Chapters:** **18** (`~52,000–72,000` words illustrative band depending on battle/dialogue breathing room; ~4–5.5 hr mobile read).
- **Compact chapters:** Ch. 03, Ch. 10, Ch. 16, Ch. 17, Ch. 18.
- **Standard multi-scene:** Ch. 01, Ch. 04, Ch. 08, Ch. 09, Ch. 12, Ch. 14.
- **Full extended centerpieces:** Ch. 02, Ch. 05, Ch. 06, Ch. 07, Ch. 11, Ch. 13, Ch. 15.

---

## 17. Editorial Quality Assurance Checklist (Pass 2 Verified + Future Execution Dual QA)

### Pass 2 Plan QA (Verified Before Submission)
- [x] Large-scale multi-theatre modern campaign (ground, armor, mechanized, SOF, CSAR, surface, submarine, fixed-wing air/IADS, engineering, medical, logistics, cyber/EW, SIGINT, intel, LEGAD, diplomatic, humanitarian).
- [x] All 4 supporting operational anchors fill branch gaps organically without sidelining 13 principals.
- [x] San Remo Rules **37 (beyond national jurisdiction), 39–41, 42, 46(a–d)** verified verbatim (`46(c)` = methods/means precautions); land artillery governed by **AP I Arts. 48, 51, 52, 57**; **LEGAD advice-only + SNR Red Card** accurate.
- [x] **Oslo** restricted to peacetime disasters; **`MCDA Guidelines`** scoped strictly to military/civil-defence assets supporting UN humanitarian ops; civilian protection grounded in **Geneva IV / AP I & humanitarian principles**.
- [x] **SHOL** documented as platform-pair specific (zero universal angle claim).
- [x] **NATO `AJP-3`** Full Command / TOA / OPCOM / OPCON / TACOM / TACON accurate.
- [x] All 4 supporting files (`STORY-PRODUCTION-PLAN.md`, `GEOGRAPHY_AND_ORGS.md`, `TIMELINE.md`, `CLUE_LEDGER.md`) synchronized on dates, days-of-week, TST/CPT offsets, locations, cast, and clues.
- [x] Zero Sacred Timeline edits, zero Axel self-inserts, zero `12/13` plot mechanics, zero manuscript chapters written, strict `she/her` for Yuusei & `human-au` Langley.

### Future Manuscript Execution Dual QA Gate (Applies Only After Approval)
- [ ] All timestamps, transits, injuries, airframe loss (`FALCON-3`), fatigue (`Yuusei`), & birthdays match `TIMELINE.md`.
- [ ] All `CLU-001`–`014` entries pay off cleanly; both red herrings resolved; zero cliffhanger.
- [ ] Shared Readability Rule & zero tactical-instruction violations verified per chapter.
- [ ] `parseChapterMarkdown` safety, period-free rank-free speaker labels, zero raw HTML, zero em/en dashes in prose/JSON.
- [ ] `CHAPTER_SUMMARIES.json` & `filterCompanionForChapter` leak tests pass `1..18`.
- [ ] `npm run typecheck`, `npm run lint`, `npm test`, `npm run build` pass.

---

**PASS 2 REVISION COMPLETE — HARD STOP. AWAITING CREATIVE DIRECTOR REVIEW. NO MANUSCRIPT CHAPTERS HAVE BEEN WRITTEN.**
