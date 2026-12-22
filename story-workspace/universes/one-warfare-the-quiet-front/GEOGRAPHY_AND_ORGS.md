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
| **Pellford (FLH South)** | `(92, 68)` | Republic of Orrin (ASA) | Sprawling rail depot, fuel-bladder farm, bonded warehouses, customs gate. | **Yuume Minase's** Forward Logistics Hub South supporting *Operation Stillwater*. | ~185 km SE of Bramwell (~4.5–5 hrs loaded truck convoy depending on pass closure; ~45 min rotary ferry flight). |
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
