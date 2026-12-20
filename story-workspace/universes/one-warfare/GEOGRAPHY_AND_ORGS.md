# ONE WARFARE — Geography, Multi-Theatre Map & Organizational Reference Ledger (Pass 2 Revised)

> **STRICTLY PRIVATE PRODUCTION DOCUMENTATION — NEVER PUBLISH.**
> **Project:** ONE WARFARE (`one-warfare`) · **Continuity:** New Independent AU (`2032`) · **Stage:** Pass 2 Editorial Revision Only (Outcome C Resolution)
> Supports `STORY-PRODUCTION-PLAN.md`. Do not expose in reader-facing surfaces or un-gated `COMPANION_DATA.json`.

---

## 1. Multi-Theatre Campaign Geography (3 Interconnected Theatres)

- **Regional Time Zone:** Talan Standard Time (**TST, UTC+3**). All operational timestamps use TST unless noted.
- **External Political Time Zones:**
  - **Republic of Halveria (`Vardis City`, Meridian Compact HQ):** Central Pelagic Time (**CPT, UTC+1**, `-2 hr` vs. TST).
  - **Republic of Delmar (`Corvo Transit Hub`):** **CPT, UTC+1** (`-2 hr` vs. TST).
  - **Valen Confederation (`Sola`, Neutral Summit City):** **UTC+1** (`-2 hr` vs. TST).
  - **Karsovan Federation (`Brestav`, Capital):** **TST, UTC+3** (`= TST`).

### 1.1 Theatre Architecture & Interlocking Strategic Logic

1. **Theatre 1 — Talan Sea & Sera Strait (Maritime, Littoral, Amphibious & Subsurface Theatre)**
   - Controls **22% of regional refined fuel & subsea fiber traffic** (`18–26 nm` wide; `~7 nm` deep-draft lane).
   - Includes **Northern Talan Basin** (submarine acoustic patrol zone), **Serrat Island**, **Kaldor Isle**, **Nera Island (`FSB Nera`)**, **`RIG-A` (`Kestrel Shoal`)**, **Marrow Point**, **Oster Bay**, **Port Calen**, **Valka Yard**, and **Cape Valka**.
2. **Theatre 2 — The Eastern Isthmus: Boren Pass & Drelin River Line (Land, Armor, Mechanized, Artillery, Air-Superiority & IADS Theatre)**
   - Land bridge immediately east-northeast of **Port Calen** (`~110–185 km` corridor) linking Karsova's **Zarek Province** into eastern **Veyra**.
   - Key terrain: **Boren Pass** (highland valley carrying the **M-4 military highway & freight rail line**), **Drelin River** (autumn-swollen river obstacle), **Halen** (eastern railhead & town, pop. ~42,000), and **Tarnis Airfield** (`2,600 m` paved main runway supporting fighter/air-defense & transport ops).
3. **Theatre 3 — Strategic Hinterland, Overland Corridors & Diplomatic Capitals**
   - **Vardis City** (Halveria, Compact HQ & `JIC-Meridian`), **Corvo Transit Hub** (Delmar, cross-border rail/road reinforcement corridor — political choke point when trade-exposed states threaten transit delays!), **Sola** (Valen Confederation, neutral summit city), and **Brestav** (inland Karsovan capital).

**Mandatory Cross-Theatre Coupling:**
- **Theatre 1 -> Theatre 2:** If **Port Calen & Sera Strait** close, Ro-Ro sealift of armored spare parts, artillery ammunition, SAM reloads, and bulk fuel starves **Halen Railhead** and **Tarnis AB**.
- **Theatre 2 -> Theatre 1:** If **Drelin River / Boren Pass** collapses and Karsovan armor + mobile SAMs seize **Tarnis AB**, **Port Calen** is flanked by land and `CJTF Sera`'s fleet loses air cover inside the strait.
- **Theatre 3 <-> Both Fronts:** **Corvo Transit Hub** rail clearances, **Vardis** political caveats/TOA Red Cards, and **Brestav** factional control govern which units, munitions, and airspace corridors actually operate each week.

### 1.2 Combined Regional Map Grid (`0..100` X West-East, `0..100` Y North-South)

Aligns directly with future Pass 2 `COMPANION_DATA.json` (`map.mode: "sea"` or `"world"` with `terrainPaths`).

```text
   X: 0        15        30        45        60        75        90       100
Y:0   +--------------------------------------------------------------------+
      |         KARSOVAN FEDERATION  [Brestav — 520 km inland N]           |
Y:12  |     Northern Talan Basin        [Zarek Province Staging]           |
      |    (Submarine Patrol Zone)          \  M-4 Rail/Road               |
Y:22  |~~~ [Valka Yard] (50,24)  [Cape Valka] \__ [Boren Pass] (82,25) ====|
      |                          (64,23)           \ (Highland Ridge)      |
Y:34  |  Outer Pelagic  == Deep-Draft Lane (7 nm) ==+=== [Drelin River] ===|
      |  Approach       [Serrat Is.]  [Kaldor Isle] |   [Halen Railhead]   |
Y:44  |                  (19,43)       (50,41)      |      (85,43)         |
      |                 (Wren Strip)  (Old Beacon)  |    (pop. 42,000)     |
Y:52  |                              [RIG-A] (41,51)|   [Tarnis Airfield]  |
      |                                             |      (76,56)         |
Y:60  |~~~ South Coast ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~+      (2,600 m rwy)   |
      |           [Marrow Pt]  [Oster Bay]  [Port Calen] ------------------|
Y:68  |             (26,64)      (40,66)      (56,64)     M-4 Corridor     |
      |          (Fiber Vault) (Desal/Camp) (Pier 3/Cap)                   |
Y:78  |                                      [Nera Isle]  <- [Corvo Hub]   |
Y:88  |           REPUBLIC OF VEYRA            (70,74)     (Delmar Rail,   |
      |                                       (FSB Nera)   ~680 km SW/E)   |
Y:100 +--------------------------------------------------------------------+
```

*Off-Map Strategic Distances:*
- **Vardis City (Halveria, `UTC+1`):** `~1,450 km` west-northwest (`~4 hr` charter jet / `~2.5–3 hr` military jet from Port Calen).
- **Sola (Valen Confederation, `UTC+1`):** `~1,180 km` northwest (`~3 hr 15 min` diplomatic flight from Port Calen; `~1 hr 15 min` from Vardis).
- **Corvo Transit Hub (Delmar, `UTC+1`):** `~680 km` overland rail/highway corridor connecting continental coalition depots into western Veyra (`~11–14 hr` heavy military rail transit + border clearance).

### 1.3 Key Locations, Capabilities & Verified Transit Matrix

| Location ID | Name | Grid | Theatre | Key Infrastructure & Operational Constraints | Transit Times (Weather-Permitting) |
| :--- | :--- | :--- | :---: | :--- | :--- |
| `loc-calen` | **Port Calen** (Capital, Veyra) | `56, 64` | T1/T3 | Pop. ~4.8M metro. Cabinet Security Secretariat; **Deepwater Port** Piers 1–4 (`Pier 3`: Ro-Ro sealift, Crane #2 rated 65 t); Naval Berth Annex; SAM battery ring. | Air to Vardis: `4 hr` charter / `2.5–3 hr` mil-jet (`-2 hr` clock shift westbound). Road to Halen: `~1 hr 55 min` (`130 km`). Road to Tarnis AB: `~1 hr 15 min` (`80 km`). |
| `loc-marrow` | **Marrow Point** | `26, 64` | T1 | Subsea Landing Station ("Lander East"), fiber trunk relay vault, Substation B (air-gapped ring-buffer audit log); low conduit pit prone to storm flooding. | Road from Calen: `~1 hr 45 min` (`96 km`). Helo from Calen/Nera: `~25–35 min`. |
| `loc-oster` | **Oster Bay** | `40, 66` | T1 | Desalination plant & grid substation; **Old Culvert Bridge** (low load rating blocking heavy armored recovery trucks without bypass); Relief Camp & Role 2 satellite clinic. | Road from Calen: `~50 min` (`48 km`, detour `2 hr 20 min` when Old Culvert closed). Boat to Kaldor: `~1 hr 10 min` (`19 nm`). |
| `loc-nera` | **Nera Island (`FSB Nera`)** | `70, 74` | T1 | Pop. ~6,500. Commercial fuel depot; designated rotary-wing & tactical turboprop apron (`1,600 m` strip; concrete apron crack limits heavy cargo cycles). | Boat to Calen: `~1 hr 20 min` (`26 nm`). Helo to Calen: `~15 min`. Helo to Halen: `~38 min`. |
| `loc-serrat` | **Serrat Island** (`Harbor Wren`) | `19, 43` | T1 | Pop. ~14,000. Fishing port, **`Wren Strip` (`1,450 m`)** tactical turboprop strip (crosswind-limited), breakwater pier, secondary fiber spur. | Ferry to Marrow/Calen: `~1 hr 40 min` / `~3 hr`. Helo from Nera: `~35 min`. |
| `loc-kaldor` | **Kaldor Isle** (`Kaldor Haven`) | `50, 41` | T1 | Pop. ~3,200. Historic stone lighthouse & civil weather/radar shack on **Old Beacon Hill** (~140 m elev.; northeast radar shadow). `14 nm` from Karsova, `19 nm` from Oster Bay. | Boat to Oster Bay: `~1 hr 10 min`. Boat to Valka Yard: `~50 min` (`14 nm`). Helo from *Harrow*: `~10–15 min` on station. |
| `loc-rig-a` | **Kestrel Shoal (`RIG-A`)** | `41, 51` | T1 | Offshore gas collector platform south of deep-draft lane near Sera-North cable corridor. Single medium helipad; compressor deck. | Boat from Calen: `~1 hr 15 min`. Helo from *Harrow*/Nera: `~15–20 min`. |
| `loc-valka` | **Valka Yard** (Karsova) | `50, 24` | T1 | Northern Fleet southern naval base & shipyard; aging drydocks; submarine pens; coastal SAM screen. | Sea to Kaldor: `~50 min`. Rail/road to Brestav: `~6 hr` (`520 km`). |
| `loc-cape-valka` | **Cape Valka** (Karsova) | `64, 23` | T1/T2 | **Dual-use** coastal radar, maritime vessel-traffic relay, fishing weather beacon, AND northern civilian telecom trunk node. | `~35 km` east of Valka Yard. |
| `loc-basin` | **Northern Talan Basin** | `15..45, 14..28` | T1 | Semi-enclosed deep/coastal shelf with strong autumn **thermal layers** creating sonar ambiguity for diesel-electric submarines. | Patrol transit at quiet `6–8 kt`: `~12–20 hr` sector shift. |
| `loc-boren` | **Boren Pass** | `82, 25` | T2 | Narrow highland valley (`~9 km` ridge-to-ridge) carrying M-4 highway & freight rail from Karsova's **Zarek Province** south toward Drelin River. Severe radar-horizon masking behind karst crests! | Road to Drelin/Halen: `~45 min` (`~38 km`). Fighter orbit from Tarnis AB: `~8–12 min` transit. |
| `loc-drelin` | **Drelin River & Halen Crossing** | `85, 43` | T2 | Autumn-swollen river (`~160–220 m` wide crossing span) + **Halen Railhead** town (pop. ~42,000; power substation, municipal hospital, rail yard switching tracks to Port Calen). Main ground-battle anchor! | Rail to Calen: `~2 hr 40 min`. Road to Tarnis AB: `~50 min` (`55 km`). |
| `loc-tarnis` | **Tarnis Airfield (`Tarnis AB`)** | `76, 56` | T2 | Paved `2,600 m` runway, hardened shelters (limited capacity), fuel farm, joint air-defense operations center (`ADOC`) covering eastern Veyra + Sera Strait approaches. | Air to Boren Pass: `~10 min` fighter dash. Road to Calen: `~1 hr 15 min` (`80 km`). |
| `loc-corvo` | **Corvo Transit Hub** (Delmar) | Off-map SE/SW | T3 | Multinational overland rail/road transfer yard feeding coalition armor spares, artillery pallets, and fuel tankers into Veyra. | Heavy military rail to Calen/Halen: `~11–14 hr` + customs/gauge checks. |
| `loc-harrow` | **NV *Harrow*** (Afloat Flagship) | Dynamic | T1 | Multipurpose amphibious command & **Role 2E Medical Ship** (`CJTF Sera` HQ afloat, twin flight spots — **Aft Spot 2 unassisted**, forward spot deck-lock-equipped, surgical bay, blood bank). | Stationed `10–22 nm` off Oster/Nera outside shore-artillery hazard arc (shifts further south during peak Phase III missile threats!). |
| `loc-vesper` | **MNS *Vesper*** (TU Lead) | Dynamic | T1 | Nordmark frigate leading **3-ship ASW/Surface Escort Task Unit** (`MNS Vesper` fitted with **harpoon deck lock** + 2 allied OPV/corvettes), towed array sonar, VLS air defense, UNREP-capable. | Cruise `12–18 kt`; sprint `26–28 kt` (heavy fuel penalty!). |
| `loc-thalassa` | **ONS *Thalassa*** (Submarine) | Dynamic | T1 | Orense diesel-electric attack submarine (quiet battery sprint / snorkel cycle exposure), tasked to **Northern Basin acoustic intel, enemy sub tracking & covert `TG Kestrel-S` insertion**. | Submerged quiet patrol `4–8 kt`; snorkel recharge mandatory periodically. |

---

## 2. Campaign Force Structure & Order of Battle (~95,000 Mobilized Personnel)

### 2.1 Republic of Veyra (`~30,000` active + mobilized reserves)
- **Government:** **PM Henrik Solis** (3-seat coalition majority); **Senior NSA Yuuka Kanzaki** (Cabinet Security Secretariat); **Deputy CoS Daniel Okafor**; Opposition **MP Mara Novak** (Sovereignty Bloc); Energy Board **Director Pavel Rask**; Port Master **Emil Kowalski** (`Pier 3`).
- **Land Forces:**
  - **1st Mechanized Coastal Brigade (`Task Force Iron` — `Lt. Col. Renata Vos`)** — armored reconnaissance, wheeled IFVs, towed/self-propelled artillery battery holding **Boren Pass / Drelin River** approaches.
  - **2nd Territorial Reserve Brigade** — urban/railhead defense, checkpoint security, and municipal power protection around **Halen** & **Oster Bay**.
- **Air & Air Defense:** Underfunded interceptor flight + aging medium SAM battery protecting **Tarnis AB** and **Port Calen**.
- **Coast Guard / Maritime:** Small offshore patrol cutters, coastal radar posts, and port security craft. *(Associate Maritime Partner to Meridian Compact — NO automatic mutual-defense trigger.)*

### 2.2 Karsovan Federation (`~28,000` committed forward under **Operation `IRON TIDE`** + strategic reserves)
- **Political Split (Deliberately Non-Monolithic):**
  - **State Security Council Hardliners:** **Deputy Defense Minister Gen. Tomas Varek** — authorizes gray-zone maritime harassment *and* persuades the Council to approve **limited-objective coercive offensive `IRON TIDE`** (seize **Boren Pass + Drelin north bank + Kaldor Isle**, intimidate Port Calen without attempting total occupation) before January 2033 accord renewal!
  - **Foreign Ministry Pragmatists:** **FM Elena Orlova** & **Deputy FM Viktor Dalen** — horrified by escalation into ground war; seek face-saving exit without regime collapse or ruinous sanctions.
  - **Operational Military Professionals:** **Maj. Gen. Viktor Zorin** (Southern Group of Forces ground commander — skeptical of timeline/fuel shortfalls yet executes orders rigorously), **Rear Adm. Sergei Moroz** (Northern Fleet), **Capt. Ilya Krov** (`KRF Bastion`), **Col. Anton Melnik** (Air Defense / IADS).
- **Committed Forward Elements:**
  - **Southern Group of Forces (`Theatre 2`):** 2 combined-arms mechanized/armored brigade groups, tube/rocket artillery group, tactical bridging unit, mobile SAM/EW umbrella shielding **Boren Pass**.
  - **Air Army Detachment (`Theatre 1 & 2`):** Air-superiority fighters, ground-attack jets, maritime patrol aircraft, standoff EW jammer orbits (north of Karsovan line).
  - **Northern Fleet (`Theatre 1`):** Surface task group centered on frigate **`KRF Bastion`** + corvettes, **2 diesel-electric submarines** patrolling **Northern Talan Basin**, naval infantry landing group (`Kaldor Isle` — company-plus reinforced, ~180 troops in Pass 2 scale, not 40!).

### 2.3 Meridian Compact — 9 Member States & `CJTF Sera` (`~37,000` deployed/committed under **Operation `CLEAR CHANNEL`**)
- **3 Internal Political Blocs:**
  1. **Maritime & Forward Hawks:** **Nordmark, Astria, Taran** — rapid deterrence, armored/air reinforcement, firm red lines.
  2. **Cautious Core / Treaty Minimalists:** **Halveria, Orense, Veld** — strict IHL verification, **no strikes into Karsovan mainland** caveat, **45-day parliamentary sunset (`Wed 2032-12-01`)**, active **SNR Red Card** oversight.
  3. **Trade-Exposed Pragmatists:** **Solvic, Delmar, Porten** — grain/gas exposure; **Delmar** controls overland **`Corvo Transit Hub`** clearance leverage!
- **Verified Command Authorities (NATO `AJP-3` Doctrine — Corrected Pass 2!):**
  - **Full Command:** Remains **strictly national** (defense ministries / home commanders); never transferred to `CJTF Sera`.
  - **Transfer of Authority (TOA):** Conditional handover of forces to **VAdm Claire Lindholm (`CJTF Sera` Commander)** — bound by **national caveats** and **Senior National Representative (`SNR`) / Red Card Holder (`RCH`)** safeguard!
  - **OPCOM (Operational Command):** Held only by designated strategic coalition authority (`Vardis` Joint Command) — assign missions, deploy, reassign; excludes national admin/logistics.
  - **OPCON (Operational Control):** Delegated to **VAdm Lindholm** — direct forces for specific missions/tasks limited by function, time, or location; **cannot break up national unit integrity**.
  - **TACOM / TACON:** Delegated to component/task-unit leads (`LCC` brigade, `ACC` wing, `MCC` Task Unit **`MNS Vesper`** — Yuusha exercises **TACON** over allied escort movements!).
  - **`LEGAD` (Yuumi Tachibana):** **Advisory ONLY — NO automatic command veto.** *LEGAD advises; Commander decides.* Formal written non-concurrence triggers documented record and prompts **SNR** review (who *does* hold national **Red Card** authority under TOA!).

- **Component Assignments (All 13 Principals + 4 Recurring Operational Anchors):**
  - **`LCC` — Land Component (`Theatre 2`):** Multinational Armored/Mechanized Brigade Combat Team (Nordmark/Astria armor + Taran mechanized + Veyran `Task Force Iron` under **Lt. Col. Renata Vos**!) + **Combat Engineer Co. (`Yuuna Kanzaki`)** + **Forward Battalion Aid Station rotation (`Yuuri Fujimoto`)**.
  - **`MCC` — Maritime Component (`Theatre 1`):** Amphibious Command & **Role 2E Medical Ship NV *Harrow*** (`Yuuri`), **3-ship ASW/Surface Escort Task Unit** led by **`MNS Vesper`** (`Yuusha Kurose`), replenishment oiler (**UNREP**), minesweeper/survey detachment, **2 allied diesel-electric submarines** including **`ONS Thalassa`** (`Cmdr. Mateo Salgado`).
  - **`ACC` — Air Component (`Theatre 1 & 2`):** Composite Fighter/DCA Wing **`FALCON` (`Maj. Tomas Reid`, Tarnis AB)**, coalition tanker/AEW orbits, tactical turboprop airlift (`Wren Strip`/`FSB Nera`), **`PELICAN-2` CSAR / SOF-Insertion / Hot-LZ MEDEVAC (`Yuura Minase`)**, land-based medium/long-range **SAM / IADS** defending **Calen** and **Tarnis AB**.
  - **`SOCC` — Special Operations (`Theatre 1 & 2`):** **`TG Kestrel-S` (`Capt. Nadia Ekstrom`)** — covert island/ridge recon, on-ground target verification (busts `CLU-007`!), maritime/submarine drop ops, high-risk downed-aircrew **CSAR**!
  - **Joint Staff & External Track:** **J2/`JIC-Meridian`** (`Nora Vance`, `Yuuko Tachibana`, `Martin Beyer`, `Yuuki Fujimoto`), **J4 Movements** (`Yuusei Kurose`), **J6/J2 Cyber & EW** (`Langley Verica`, `human-au`), **J8 Procurement** (`Yuume Minase`), **J9 Civil-Military Coord.** (`Yuunagi Shiraishi` + NGO **Dr. Hannah Sato**), **`LEGAD`** (`Yuumi Tachibana`), **External Diplomatic Track** (`Yuurei Shiraishi` -> `Viktor Dalen`, Sola).

### 2.4 Non-State, Civil & Independent Entities
- **Sera Maritime Safety Authority (SMSA):** Neutral civil vessel traffic, pilotage logs, notice-to-mariners, cable-repair permits (*CS Meriwether*).
- **Talan Relief Consortium (TRC) & CivicPort Medical:** Neutral humanitarian coalition (**Dr. Hannah Sato**); civilian protection, medical neutrality, and access grounded in **Geneva Convention IV, Additional Protocol I, and established humanitarian principles** (humanity, neutrality, impartiality, independence), using **`MCDA Guidelines` (Complex Emergencies, 2003 / rev. 2006)** specifically when coordinating military/civil-defence assets supporting UN humanitarian activities.
- **Redwater Maritime Syndicate (*Vostok-Line Auxiliaries*):** Deniable maritime-security & salvage cut-out broker (**Bramov**, ***MV Korvin*** + fast skiffs). Subcontracted by Varek's hardliner cut-outs to disrupt traffic and mask telemetry, then exceeds its mandate for salvage/extortion profit.
- ***Harbor Wire*:** Independent maritime/conflict investigative outlet (**Tessa Lind**).

---

## 3. Verified Realism & Reference Ledger (Fact vs. Fiction — Pass 2 Corrected!)

| Domain | Rule / Fact | Status | Verified Source & Exact Application |
| :--- | :--- | :---: | :--- |
| **Maritime Law** | Territorial sea (`12 nm`), EEZ (`200 nm`), International Strait **Transit Passage** (non-suspendable; overflight & submerged sub transit) | **Real-world fact** | UNCLOS Part II/III. Governs Sera Strait navigation, `ONS Thalassa` & `KRF Bastion` legal envelopes. |
| **IHL — Cables** | **San Remo Manual (1994) Rule 37:** *"Belligerents shall take care to avoid damage to cables and pipelines laid on the sea-bed which do not exclusively serve the belligerents."* **Scope limit:** Part I, Section IV concerns seabed cables/pipelines **beyond national jurisdiction** (high seas/EEZ caveats apply; territorial-sea cables engage coastal-state sovereignty & general IHL protection of civilian objects, alongside **UNCLOS Art. 113** peacetime duty). | **Real-world fact (Verified — Pass 3)** | ICRC / IIHL database. Never overstate direct Rule 37 reach inside territorial waters (`RIG-A` / Marrow Point); verify maritime legal zone first! |
| **IHL — Distinction & Objectives** | **San Remo Rules 39–41 & 42:** Rule **39** (distinction); Rule **40** (military objective by nature/location/purpose/use + definite military advantage); Rule **41** (attacks limited strictly to military objectives); Rule **42** (bans indiscriminate methods/means). | **Real-world fact (Verified)** | ICRC / IIHL database. Directly drives Yuumi's **Cape Valka** coastal/maritime review (`Ch. 12`); **Additional Protocol I** (Arts. 48, 51–52) governs **Halen** land artillery ROE (`Ch. 11`). |
| **IHL — Precautions & Proportionality** | **San Remo Rule 46 (a–d) (armed conflict at sea):** (a) feasible information-gathering on civilian/protected objects; (b) feasible measures limiting attacks to military objectives; (c) **feasible precautions in the choice of methods and means to avoid or minimize collateral casualties or damage** *(NOT advance warning!)*; (d) **proportionality / cancel-or-suspend** when collateral harm would be excessive. | **Real-world fact (Verified — Pass 3)** | ICRC / IIHL database. Maritime/coastal **Cape Valka** review (`Ch. 12`) only. **Land artillery at Halen (`Ch. 11`)** is governed by **Additional Protocol I Arts. 48, 51, 52 & 57** (NOT San Remo Rule 46!). |
| **Humanitarian Guidelines (Pass 3 Scoped!)** | **Oslo Guidelines (rev. 2006/2007):** Peacetime natural/technological/environmental disasters only.<br>**MCDA Guidelines (2003, rev. Jan 2006):** Coordination framework strictly for **use of military and civil-defence assets supporting UN humanitarian activities in complex emergencies** — NOT a standalone legal code for checkpoints, general civilian protection, neutrality/impartiality, or camp separation! | **Real-world fact (Verified — Pass 3)** | UN OCHA CMCS + **Geneva IV / AP I**. Civilian protection, access, medical care, and checkpoint conduct during hostilities rest on **IHL (Geneva IV, AP I) and established humanitarian principles** (`Ch. 06–18`). |
| **Coalition C2 & Red Card** | **Full Command** (national only), **TOA**, **OPCOM**, **OPCON**, **TACOM**, **TACON**, **SNR / Red Card Holder (RCH)**; **LEGAD advises, Commander decides** (no automatic legal veto). | **Real-world fact (Verified)** | NATO `AJP-3` doctrine. Drives Ch. 03 TOA caveats & Ch. 12 Cape Valka halt (`Yuumi` formal non-concurrence + `SNR` Red Card threat!). |
| **Shipboard Helicopter Limits (Corrected!)** | **SHOL** envelopes are **unique to each aircraft-ship pairing**, gross weight, relative wind/airwake, day vs. NVG, and securing gear (**unassisted** vs. **harpoon deck lock** vs. **RAST**). | **Real-world fact (Verified & Corrected)** | Standard naval aviation safety doctrine. *No universal `5°–8°` claim!* Fictional baseline declared: `PELICAN-2` unassisted on *Harrow* Aft Spot 2 has tighter motion limits than `MNS Vesper`'s deck-lock grid (`Ch. 06`). |
| **Intelligence Tradecraft** | **ICD 203:** Separate **likelihood** (probability) from **confidence** (source quality/gaps); never mix in one sentence; state key assumptions & gaps explicitly. | **Real-world fact** | ICD 203 Analytic Standards. Drives `Ch. 10` error & `Ch. 14` **Formal Analytic Revision #2**. |
| **Military Medicine** | **Role 1** (battalion aid/TCCC), **Role 2E** (damage-control surgery, X-ray, lab), **Role 3** (theater ICU); **MEDEVAC** vs. **CASEVAC**; **CSAR** vs. medical hoist. | **Real-world fact** | NATO medical doctrine. Anchors `Yuuri` (Forward Aid -> *Harrow* Role 2E) & `Yuura` (`CSAR` vs. `MEDEVAC`). |
| **Fictional Entities & Geography** | Veyra, Karsova, Meridian Compact (9 states), `CJTF Sera`, Boren Pass, Drelin River, Halen, Tarnis AB, Corvo Hub, Redwater, *Harbor Wire* | **Deliberate fiction** | Original 2032 setting; zero real nations, wars, or active units copied. |
| **2032 Tech Baseline** | Conventional armor, IFVs, artillery, diesel-electric subs, 4.5/5-gen-equivalent fighters, SAM/IADS, EW/GNSS spoof, cloud-limited sat passes, air-gapped backups | **Plausible extrapolation** | Zero futuristic sci-fi magic; logistics, weather, reloads, and human error dominate. |

---

## 4. Tactical & Operational Safety Boundaries (Mandatory Check)

All manuscript chapters depict ground, naval, submarine, air, SOF, cyber, and engineering warfare at **experiential, spatial, decision, and consequence level only**:
- **NO** instructions for rigging explosives, breaching mines, sabotaging pipelines/cables/power grids, or disabling industrial controllers.
- **NO** cyber exploit code, intrusion sequences, or SCADA attack tutorials.
- **NO** weapon design, munitions chemistry, fire-control targeting formulas, or SAM/radar evasion checklists.
- Focus on **terrain, fog of war, radio discipline, exhaustion, ethical friction, command tradeoffs, and human cost**.
