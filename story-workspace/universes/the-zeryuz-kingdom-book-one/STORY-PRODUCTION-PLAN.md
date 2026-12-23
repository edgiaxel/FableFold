# STORY-PRODUCTION-PLAN.md — The Zeryuz Kingdom: Volume I (*The First Oath*)

> [!CAUTION]
> **STRICTLY PRIVATE PRODUCTION DOCUMENTATION — NEVER PUBLISH.**
> **Workflow Gate:** **PASS 1 COMPLETE — STOP BEFORE DRAFTING.**
> Zero manuscript chapters, prologues, opening scenes, scripted dialogue, `CHAPTER_SUMMARIES.json`, `COMPANION_DATA.json`, or Supabase records have been created.

---

## Schema Cross-Reference (Template §2 × Brief Part XIV)

This master plan satisfies **all 13 required sections** of `story-workspace/production-guidelines/STORY_PRODUCTION_PROMPT_TEMPLATE.md` §2 and **all 23 required items** of the Creative Director's Pass 1 Brief (Part XIV), cross-linked to the dedicated modular universe records inside `story-workspace/universes/the-zeryuz-kingdom-book-one/` without redundant duplication:

| Template §2 Section | Brief Part XIV Items | Dedicated Companion File |
| :--- | :--- | :--- |
| **1. Story Metadata** | #1 Project metadata | [`STORY_METADATA.md`](./STORY_METADATA.md) |
| **2. Applicable Genre Standards** | #2 Creative direction, #3 Genre classification | `story-workspace/production-guidelines/genres/` |
| **3. Canon, Continuity & Expansion Classification** | #3 Continuity classification, #20 Confirmed vs. speculative | [`CONTINUITY_RECORD.md`](./CONTINUITY_RECORD.md), [`FUTURE_EXPANSION_NOTES.md`](./FUTURE_EXPANSION_NOTES.md) |
| **4. Setting & Timeline** | #5 Worldbuilding foundation, #15 Timeline baseline | [`UNIVERSE_BIBLE.md`](./UNIVERSE_BIBLE.md), [`TIMELINE.md`](./TIMELINE.md), [`TIMELINE_LEDGER.md`](./TIMELINE_LEDGER.md) |
| **5. Character & Relationship Configuration** | #7 Full roster, #8 7 original RKs, #9 Royal/gov cast, #16 Dev matrix | [`CHARACTER_BIBLE.md`](./CHARACTER_BIBLE.md) |
| **6. Worldbuilding Requirements** | #5 Worldbuilding, #6 Government & military hierarchy, #17 Conflict progression | [`UNIVERSE_BIBLE.md`](./UNIVERSE_BIBLE.md), [`MILITARY_STRUCTURE.md`](./MILITARY_STRUCTURE.md), [`FACTION_AND_INSTITUTION_REGISTER.md`](./FACTION_AND_INSTITUTION_REGISTER.md) |
| **7. Supplied Chapter-by-Chapter Outline** | #12 Act structure, #13 Complete 32-chapter outline | *Inline in §7 below* |
| **8. Chapter-Specific Production Notes** | #14 Pacing, Ease In/Develop/Ease Out, Immersive/Companion plan | *Inline in §8 below* |
| **9. Important Clues & Continuity Details** | #18 Private clue-management, #19 Continuity doc plan | [`CLUE_LEDGER.md`](./CLUE_LEDGER.md) |
| **10. Narrative, Scope & Technical Risks** | #22 Scope alignment audit, #23 Risks & implementation notes | *Inline in §10 below* |
| **11. Suggested Improvements** | #23 Non-disruptive refinements (CD holds approval) | *Inline in §11 below* |
| **12. Agreed Manuscript Scope & Reading Experience Plan** | #4 Narrative scale & targets, #14 Length distribution, #21 Technical checklist | *Inline in §12 below* |
| **13. Long-Term Continuity & Franchise Plan** | #10 Main saga arch, #11 Prequel arch, #20 Continuation vs. speculative | [`FUTURE_EXPANSION_NOTES.md`](./FUTURE_EXPANSION_NOTES.md) |

---

## 1. Story Metadata

- **Franchise / Shared Universe:** *The Zeryuz Kingdom* (`series_or_universe_id: "zeryuz-kingdom"`)
- **Volume I Working Title:** *The Zeryuz Kingdom: The First Oath*
- **Slug & Workspace Location:** `the-zeryuz-kingdom-book-one` -> `story-workspace/universes/the-zeryuz-kingdom-book-one/`
- **Publication / Completion Status:** `draft` / `ongoing` (Pass 1 Planning Only)
- **Continuity Category / Track:** `AU` / `standalone-au` / `continuation_intent: "new-au"`
- **Cast Ownership Model:** `hybrid` (`canon_packs: ["yuu-household"]`, `original_cast: true`)
- **Langley Verica Form (`langley_form`):** `human-au` (**fully human** — proposed AU name **Langley Harren**)
- **POV & Tense:** Third-person limited, past tense — controlled rotating multi-POV anchored strictly to **one POV character per scene** with clean `---` or `###` breaks between shifts (primary access to Royal Knights, Royal Court/Isolde, Regular military/Ralph, ordinary citizens/civilians, and bordering kingdoms).
- **Dialogue Style:** `speaker-labeled` (`**Speaker:** "Line."`) — strictly period-free speaker tags (`**Langley:**` or `**LANGLEY:**`, never `**L.A.N.G.L.E.Y.:**`), 1–5 words, max 48 characters (`src/lib/reader/blocks.ts`).
- **Prose & Punctuation Baseline:** Accessible Cinematic Novel Style (`WRITING_STANDARDS.md`) — clear, vivid, mobile-friendly paragraphs, contextual vocabulary without glossary dumps, periods/commas/colons preferred over em/en dashes, zero raw HTML, zero roleplay/chat artifacts, zero fourth-wall clue warnings.
- **Spoiler-Blind Reader:** **YES.** Zero plot twists, clues, fates, or future-volume disclosures in user-facing reports.

---

## 2. Applicable Genre Standards & Creative Direction

### Core Creative Direction
The Kingdom of Zeryuz justifies escalating territorial ambition under **King Frederick Fritzgerald** as national security, shaping ordinary citizens, soldiers, and young **Royal Knights** through credible institutions and state propaganda. Book I (*The First Oath*) follows thirteen human women from disparate corners of Zeryuz through a **full, un-rushed military academy**, selection into the **exact twenty-member Royal Knight Order**, early professional postings, and an escalating border provocation at **Redford Crossing** that forces the first fracture between obedience to the Crown and responsibility to living people.

*Central Thematic Questions Preserved (No Simplistic Answers):*
1. Is loyalty to one's country equivalent to loyalty to its ruler?
2. Can military obedience remain virtuous when orders become immoral?
3. Can a government preserve peace through perpetual warfare?
4. How does propaganda influence decent people who believe they are defending home?
5. Can former comrades remain friends after choosing opposing political sides?
6. Is rebellion justified when legitimate institutions turn oppressive?
7. What responsibilities do military leaders owe civilians?
8. Can revolution build a better system without repeating the old regime's failures?
9. Does removing a tyrant automatically fix the conditions that produced tyranny?

### Loaded Layer 1 & Layer 2 Modules
- **Layer 1 (Universal):** `UNIVERSAL_STORYTELLING_STANDARDS.md`, `WRITING_STANDARDS.md`, `CHARACTER_DESIGN_GUIDELINES.md`, `CONTINUITY_RULES.md`, `CLUE_AND_CONTINUITY_LEDGER_TEMPLATE.md`, `IMMERSIVE_COMPONENTS.md`, `PUBLISHING_GUIDELINES.md`.
- **Layer 2 (Primary & Secondary Modules Loaded):**
  - *Primary:* `story-workspace/production-guidelines/genres/FANTASY.md` (High Fantasy — organic cultures, zero gratuitous spellcasting, political depth).
  - *Secondary:* `MILITARY_WAR.md` (operational/logistical clarity, ranks, friction, human cost), `ACTION_ADVENTURE.md` (spatial clarity, earned injury/fatigue, varied rhythm), `ROMANCE_DRAMA.md` (earned interpersonal drama, subtext, grief, ideological rift without instant amnesia), `MYSTERY_THRILLER.md` (fair-play clues, `CLUE_LEDGER.md`, knowledge asymmetry, conspiracy tension), `HISTORICAL_FICTION.md` (period material realism, non-archaic accessible prose, transit/coinage/logistics discipline).
- **Tone Note (No dedicated Political module exists yet):** Political Drama & Tragedy are governed jointly by `FANTASY.md` + `ROMANCE_DRAMA.md` + `MYSTERY_THRILLER.md` + `HISTORICAL_FICTION.md`, with explicit anti-monolith rules inside `FACTION_AND_INSTITUTION_REGISTER.md`.
- **Atmosphere Progression:**
  - *Act I–II (Academy):* Grounded, aspirational, character-driven, warm, laced with real humor and ordinary routines.
  - *Act III (Early Service):* Militarily demanding, politically watchful, quietly suspicious, emotionally complicated.
  - *Act IV (First Cracks):* Tense, morally dangerous, tragic, consequential — **without erasing humor or human affection.**
- **Shared Readability Rule:** Every combat, siege, patrol, escort, and border-standoff scene states cleanly: **(1) Where**, **(2) Objective**, **(3) What is happening**, **(4) Capabilities/limits**, **(5) Obstacles**, and **(6) Consequence**. Zero glossary dumps!

---

## 3. Canon, Continuity & Story Expansion Classification

- **Classification:** **New Independent AU** (`continuity_category: "AU"`, `shared_continuity_with: []`).
- **Story Expansion Plan (1–6 Scale):** **Level 6 — `multi-season-campaign`** (three-volume main saga + standalone historical prequel + shared-universe expansion capacity).
- **Strict Isolation Audits:**
  - Zero connection to `SACRED-TIMELINE`, Fukuoka, Japan, Nishi Ward mansion, *Yuu-kai*, Mizuno genealogy, or any modern vehicle/tech/occupation.
  - Zero connection to *The Four Crowns*, *Hogwarts*, *One Warfare*, *All Heroes*, *The Hollow Below*, or any other Fablefold AU.
  - **Zero** biological relation among the 13 protagonists.
  - **Zero** Axel Zeed / Edgi Axel self-insert or reader-avatar stand-in.
  - **Zero** forced "12" or "13" plot mechanics (Royal Council deliberately holds **11** voting seats; Royal Knights capped at **20**; Supreme Knights = **3**).
  - Canon pack `story-workspace/canon-packs/yuu-household/` remained **100% read-only** during Pass 1.

---

## 4. Setting & Timeline Summary

*(Full details in [`UNIVERSE_BIBLE.md`](./UNIVERSE_BIBLE.md), [`TIMELINE.md`](./TIMELINE.md), and [`TIMELINE_LEDGER.md`](./TIMELINE_LEDGER.md).)*

- **Macro Realm:** **The Great Realm of Orestha** — five sovereign independent kingdoms (**Zeryuz**, **Meridal**, **Halstane**, **Veldar**, **Kessara**) plus the neutral religious-commercial buffer **Free March of Oren**. Each kingdom has distinct economy, government, military doctrine, culture, and internal political fractures (*crucially: **Kessara** actively bargains with Zeryuz against Halstane — no cartoon good-vs-evil map!*).
- **Zeryuz Regions:** Belvorn (3-terrace capital), Serevale (breadbasket), Highpine (old noble woods), Cinderfeld (coal/iron foundries), Ashport (delta port), Ironmarch & Stainford (frontier walls/bridges).
- **Magic Policy:** Strictly low-to-zero active magic (ceremonial *Oath-iron* metallurgy folklore only; flagged `UNRES-02`).
- **Calendar:** **High Realm Calendar (`HRC`)**, 12 months / 365 days (`Y820` leap year), 7-day week parity (`UNRES-04` covers fictional vs. standard month names).
- **Book I Chronology:** **14 Thawmarch Y819 -> 10 Mistwane Y822 HRC** (~3 years, 8 months; protagonists age from **17–21** entering Academy -> **20–24** at Royal Oath -> **21–25** at Book I close).
- **Historical Anchor:** **Y796–Y802** Three-Border War -> **Y805** Frederick ascends -> **Y811** Queen Beatrix dies -> **Y812** Previous Generation Crisis -> **Y815–Y818** Renewal Decree -> **Y819** Book I opens.

---

## 5. Character & Relationship Configuration

*(Full profiles & complete 20-member matrix in [`CHARACTER_BIBLE.md`](./CHARACTER_BIBLE.md).)*

- **13 Established Protagonists (ALL female `she/her`, human, zero Sacred Timeline surnames/kinship):**
  `Yuuna Brant` (Cinderfeld, breach/smith), `Yuuri Delan` (Serevale, medic/scout), `Yuuka Mercer` (Belvorn, command/logistics), `Yuuki Sorrel` (Highpine, crossbow/recon), `Yuura Bellon` (Ashport, courier/flanker), `Yuumi Ashcombe` (Highpine nobility, estoc/court — **proposed SK-III Opt A**), `Yuusei Calder` (Ironmarch, endurance logistics), `Yuuko Linwood` (Ashport/Veldar immigrant, siege/forensics), `Yuume Tarrant` (Stainford, quartermaster/night watch), `Yuusha Vargen` (Ironmarch camps, halberd/bass-lute *Onikoro*), `Yuurei Mourne` (Belvorn fallen house, fencing/archives), `Yuunagi Rowan` (Oren-Serevale abbey, spear/herbalism), **`Langley Harren` (`L.A.N.G.L.E.Y.` — FULLY HUMAN harbor-surveyor/optics/crypto)**.
- **7 Original Recurring Royal Knights (equal narrative weight, 3 F / 4 M):**
  **`Ralph Aldmere`** (*required name*, m, 25, Stainford transfer, skeptical constitutionalist & major Book II bridge), **`Brenna Halstead`** (f, 28, Ironmarch transfer, **SK-I Strategy**, principled loyalist), **`Gideon Falk`** (m, 29, ministry transfer, **SK-II Scrutiny**, absolute royalist), **`Orin Castell`** (m, 24, Cinderfeld foundry hawk), **`Nadia Kestrel`** (f, 22, Ashport nationalist foil to Yuura), **`Tomas Corwin`** (m, 23, Serevale devout monarchist), **`Mirabel Osk`** (f, 26, Veldar-born medical transfer).
- **Exact Count Check:** `13 + 7 = 20` Royal Knights (`16 F, 4 M`). `3` Supreme Knights inside the `20` (never +3).
- **Royal Family:** **King Frederick Fritzgerald** (51->54, former Royal Knight, wounded shoulder from Y809 yet formidable fighter & tactician, coherent worldview), **Crown Princess Isolde Fritzgerald** (18->21, organic long-arc heir, *not* a rubber-stamp replacement), **Duke Halvor Fritzgerald** (hawkish kinsman).
- **Supporting Cast:** Full 14-category register populated in `CHARACTER_BIBLE.md` §6 (instructors, veterans, government, nobles, palace staff, ordinary soldiers, physicians, merchants, named civilians, clergy, neighboring monarchs/jarls, diplomats, intelligence clerks, early dissidents).

---

## 6. Worldbuilding, Government & Military Requirements

*(Full specifications in [`MILITARY_STRUCTURE.md`](./MILITARY_STRUCTURE.md) and [`FACTION_AND_INSTITUTION_REGISTER.md`](./FACTION_AND_INSTITUTION_REGISTER.md).)*

- **Government Architecture:** Absolute monarchy checked practically by institutional friction — **Crown** (Frederick), **Royal Council** (11 voting seats, divided between expansion hawks, cautious institutionalists, and wavering nobles!), **Chancellor** (`Lord Henrik Solberg` — treasury/seals/double-warrants), **Prime Minister** (`Lady Sybil Marrow` — taxes/ministries/**Royal Heraldry & Chronicle Bureau** propaganda), **Lord Marshal** (`Sir Alden Corvel` — army/6 Regional Banners, *former Royal Knight*).
- **Military Hierarchy (Exact):**
  1. **Regular Knights:** ~4,800 professional knights across 6 Regional Banners (~48,000 total troops).
  2. **Royal Knights:** **EXACTLY 20** sworn members (13 protagonists + 7 originals). Specialized strategic instrument, sworn to *"the Crown, the Charter, and the Living Realm of Zeryuz"*.
  3. **Supreme Knights:** **EXACTLY 3** selected **FROM** the 20 (Chairs of Strategy, Scrutiny, Precedence — explicit checks & anti-omnipotence rules in `MILITARY_STRUCTURE.md` §2C!).
  4. **Crown Guard:** **SEPARATE INSTITUTION** (~180 personal royal guards under `Lord Captain Bramwell Gorr`, paid via Privy Purse, rival loyalty to Royal Knights).
- **Propaganda Mechanics:** Weekly *King's Banner Broadsheets*, academy history framing, Lantern pulpit advisories, real road/pension stability (why ordinary citizens *genuinely* support the King!), and Guild Charter press-licensing.
- **Political & Military Conflict Progression (Book I):**
  - *Act I:* Personal ambitions & social class inside Academy walls -> collective teamwork.
  - *Act II:* Merit competition, veteran shadows of Y812, field doctrine -> selection & oath.
  - *Act III:* Palace politics, real border logistics, *King's Peace* broadsheets vs. ground truth -> quiet doubts.
  - *Act IV:* Council war-budget vote -> split orders -> fair-play intelligence unmasking -> **Redford Crossing Crisis** (*The First Fracture*) -> political containment beneath one banner!

---

## 7. Complete 32-Chapter Outline (Preserving All Supplied Chapters & Purposes)

*Every chapter follows `Ease In -> Develop -> Ease Out` (`UNIVERSAL_STORYTELLING_STANDARDS.md` §3). Word counts and reading times (~220 wpm default) are planning guides, **never hard caps**.*

### ACT I — BEFORE THE OATH (Ch. 1–8 · Spring Y819 – Ashleaf Y819)

#### Chapter 1 — The Kingdom Beneath the Banner
- **Date / Window / Location:** `14 Thawmarch Y819 (Mon)` · Belvorn (Upper Crown Terrace, Grand Parade Road, Lower Ward Square).
- **POV / Characters:** Yuuka Mercer (civic angle) & brief closing window via Princess Isolde; King Frederick Fritzgerald, Sir Alden Corvel, Crown Guard, citizenry.
- **Purpose:** Introduce Zeryuz as a powerful kingdom and establish its public identity, monarchy, Royal Knight institution, and military culture through observable events.
- **Ease In:** Dawn bells over Belvorn's three basalt terraces; baker stalls, banner-stitchers, and veterans gathering for **Banner Day** and the first *Renewal Call* in four years.
- **Develop:** Military parade showing Regular Banners, crisp Crown Guard discipline, King Frederick speaking effortlessly like an old soldier (naming fallen men!), and **Princess Isolde** watching quietly beside Lord Marshal Corvel from the parapet. Show *why* ordinary citizens cheer the King (bread stabilization, road repairs, pensions) while one subtle sour note lands (`broadsheet` rumor of Halstane toll raids).
- **Key Interactions / Exposition:** Yuuka helping her mother keep track of a debt-broker's tax slip amidst the cheering; Corvel exchanging a guarded look with Dame Marlowe.
- **Emotional Progression / Character Dev:** Pride tinged with quiet economic pinch; establishes Yuuka's civic desire to make institutions work fairly.
- **Clues / Attention Details:** Noticeable new armor gleam on Cinderfeld parade pikes vs. worn Serevale boots; Isolde's stillness during her father's vow.
- **Ease Out:** Evening proclamation nails the **Bastion College Renewal Rolls** to the square post; Yuuka walks toward the clerk's line as the lens widens across the kingdom.
- **Contribution / Scale:** Grounds reader promise & world scale. **Extended opener (`~4,000–4,500 words` · `~18–20 min`).**

#### Chapter 2 — Thirteen Different Roads
- **Date / Window / Location:** `15–28 Thawmarch Y819` · 5 regional hub clusters: (1) Cinderfeld, (2) Serevale/Oren border, (3) Highpine, (4) Ashport, (5) Ironmarch/Stainford/Belvorn.
- **POV / Characters:** Rotating brief anchors across all **13 protagonists** separately (zero artificial group tavern scene!), plus parents/mentors (Garrick & Maren Brant, Hanna Delan, Jory Sorrel, Piotr & Tess Bellon, House Ashcombe creditors, Harlan Calder, Jonas Linwood, Marta Tarrant, Maddox Vargen, Lord Cassian Mourne, Abbot-Steward Callum, Alistair Harren).
- **Purpose:** Establish the thirteen protagonists' distinct origins, family circumstances, social classes, and reasons for military service.
- **Ease In:** Hammer sparks in Cinderfeld dawn as **Yuuna** patches her father's furnace-scarred knee brace beside stamped steel crates (`CLU-003` seed!).
- **Develop:** Five crisp intersecting regional sequences introducing all 13 organically — **Yuuna** (merit exam); **Yuuri & Yuunagi** (separate village & cloister send-offs, passing on the road without yet speaking!); **Yuuki & Yuumi** (contrasting Highpine woods vs. debt-ridden noble manor); **Yuura, Yuuko & Langley** (Ashport docks, bookbinder's crate, rigged harbor ledger!); **Yuusei & Yuusha** (Ironmarch winter depot & tavern camp debt); **Yuume & Yuurei** (Stainford toll-bridge squeeze & Belvorn faded archive house); **Yuuka** departing Belvorn's lower gate.
- **Key Interactions / Exposition:** Grounded family stakes, currency (`Marks`, `pence`, war-tax levies), zero exposition dumps.
- **Emotional Progression / Character Dev:** Establishes thirteen distinct desires — survival, pride, honor, curiosity, escape, revenge-recovery, truth.
- **Clues / Attention Details:** `CLU-003` (`CF-4B` overstruck foundry mark glimpsed by Yuuna); Langley burning a copy of a falsified harbor scale sheet; Cassian Mourne's quiet warning about "missing ink."
- **Ease Out:** Separate wagon roads, river barges, and muddy boots all funnel onto the stone bridge approaching **Belvorn's Middle Spire**.
- **Contribution / Scale:** Core cast foundation. **Extended tapestry centerpiece (`~4,600–5,200 words` · `~21–24 min`).** *(See `UNRES-05` option to split Ch. 2A/2B if CD wants extra breathing room!)*

#### Chapter 3 — The Academy Gates
- **Date / Window / Location:** `1–5 Rainrise Y819` · Bastion College (Belvorn Middle Spire).
- **POV / Characters:** Yuuna, Yuuri · All 13 protagonists, **Dame Helena Marlowe**, Master Darian Pike, Mistress Sabine Hart; **early background cameos** of cadets **Orin Castell, Nadia Kestrel, Tomas Corwin** (`R-07` fix!).
- **Purpose:** Introduce the military academy's admission, training structure, hierarchy, instructors, institutional culture, and first dynamics.
- **Ease In:** Wet spring rain against iron gates; sixty entering cadets queuing under barked muster rolls (`3` tracks visible: noble silk cloaks, garrison wool, town-guild packs).
- **Develop:** Kit issue (Yuume horrified at replacement fees!), barracks allocation, Dame Marlowe's spare blunt welcome speech (*"The gate does not care whose crest sits on your trunk"*), morning bell shock (Yuuki asleep upright on her boots; Yuusei already organizing the bunk schedule), Yuuri startled into spilling ink before **Yuunagi** calmly hands her a clean cloth.
- **Key Interactions / Exposition:** First brush between **Yuuna & Yuumi** (mud splash on polished boots); **Orin Castell** sneering lightly at Cinderfeld forge hands; **Tomas Corwin** politely helping **Yuuri** lift her crate.
- **Emotional Progression / Character Dev:** Disorientation, class friction, fragile early camaraderie.
- **Clues / Attention Details:** `CLU-004` (Marlowe's scarred left hand flexing unconsciously near the old Y812 plaque).
- **Ease Out:** Master Pike blows the whistle for the first dawn obstacle formation before anyone finishes breakfast.
- **Contribution / Scale:** Anchors the Academy setting. **Substantial standard (`~3,200–3,600 words` · `~15–16 min`).**

#### Chapter 4 — First Impressions
- **Date / Window / Location:** `10–22 Rainrise Y819` · Bastion drill yard, mud obstacle wall, mess hall.
- **POV / Characters:** Yuumi, Yuura · Mixed training squads incl. Yuuna, Yuuki, Yuusei, Yuuko, Nadia, Tomas, Langley.
- **Purpose:** Establish friendships, rivalries, misunderstandings, and initial judgments through practical academy activities.
- **Ease In:** Yuumi waking half an hour early to polish boots — furious when squad assignments pair her beside blunt **Yuuna** and muddy **Yuura**.
- **Develop:** Practical wall-climb, timber-carry, and mounted-tack relays expose temperament clashes: **Yuuna** bulldozing ahead, **Yuumi** issuing clipped posture critiques, **Yuura** talking fast with **Nadia Kestrel** (discovering they both know Ashport's lower dock — and clashing over Meridal boats!), **Yuuko** lecturing **Yuusei** mid-haul until Yuusei cuts her off, **Langley** keeping dry tally of squad inefficiencies in a pocket slate.
- **Key Interactions / Exposition:** Misunderstandings sharpen (Yuuna thinks Yuumi is spoiled; Yuumi thinks Yuuna has no discipline; everyone thinks Yuuki doesn't care).
- **Emotional Progression / Character Dev:** Pride, irritation, early spark of reluctant laughter in the mess hall.
- **Clues / Attention Details:** Langley notes one instructor's roster marks noble cadets *differently* from merit cadets on the first day's posting — minor unfairness seeded naturally.
- **Ease Out:** Storm swells overnight, knocking loose a supply shed ridge-beam; mixed squad gets ordered to lash it down together before dawn or lose Sunday leave.
- **Contribution / Scale:** First teamwork pivot. **Substantial standard (`~3,000–3,400 words` · `~14–15 min`).**

#### Chapter 5 — Beyond Swordsmanship
- **Date / Window / Location:** `3–25 Bloomtide Y819` · Bastion lecture rooms, map hall, quartermaster depot, law chambers.
- **POV / Characters:** Yuuko, Langley · Mistress Sabine Hart, Master Pike, Yuuka, Yuume, Yuurei, Yuusei, Orin, Tomas.
- **Purpose:** Demonstrate knighthood requires strategy, discipline, military law, history, logistics, and command — not merely swordplay.
- **Ease In:** **Yuuko** thrilled to trade bruises for charts, pushing up imaginary spectacles while reciting wagon-axle load ratios.
- **Develop:** Rotating lessons reveal non-combat aptitudes: **Mistress Hart** drilling **military law & Oath wording** (*"Crown, Charter, and Living Realm"* — `CLU-002`); **Master Pike** breaking down why 20 wagons of fodder win a border war faster than one duel; **Yuume** exposing bad hay-cost estimates; **Yuurei** effortlessly citing old border treaties; **Orin** arguing aggressively that artillery beats scruples; **Langley** catching sanitized phrasing in the official Y812 academy chronicle.
- **Key Interactions / Exposition:** **Yuuka vs. Orin** over requisition ethics; **Yuuko vs. Langley** gleefully dismantling each other's math; **Yuurei** spotting **Yuunagi**'s quiet unbothered stillness during heated class debate.
- **Emotional Progression / Character Dev:** Respect shifts; "weak swordsmen" prove formidable minds.
- **Clues / Attention Details:** `CLU-001` (neatly sliced **Folio #14** ribbon inside the academy archive reference); `CLU-002` (exact Oath phrase emphasized by Mistress Hart).
- **Ease Out:** Command posts notice for the first live **night-exercise simulation** outside Belvorn walls — mixed squads, real fatigue, zero mercy.
- **Contribution / Scale:** Broadens world/institutional scope. **Substantial standard (`~3,000–3,500 words` · `~14–16 min`).**

#### Chapter 6 — The First Failure
- **Date / Window / Location:** `8–10 Sunclimb Y819` · Serevale training ridge (~12 mi outside Belvorn).
- **POV / Characters:** Yuuki, Yuuna · Squad leads, **Surgeon-Major Editha Cole**, peer cadet **Hector** (injured!).
- **Purpose:** Establish genuine consequences of inexperience; allow failure without rescuing every protagonist.
- **Ease In:** Dusk rain-drizzle along muddy chalk switchbacks; **Yuuki** drowsy on lookout duty, wanting the mock-raid over so she can sleep.
- **Develop:** **Shared Readability action:** clear ridge, bridge-marker objective, blunt limits (blunted staves, chalk-arrows, lantern rules). **Yuuna** charges early without checking the flank; **Yuuki** skips a double-check to save walking; **Yuumi** hesitates to override **Yuuna** in front of rivals -> **total squad collapse**, mock-banner captured, **Hector** tumbles down wet bank dislocating/bruising his shoulder, **Yuuna** sprains her wrist hard bracing a beam!
- **Key Interactions / Exposition:** **Editha Cole** treats injuries without sugarcoating (*"In real war, that sprain kills two people"*); quiet shame replaces banter.
- **Emotional Progression / Character Dev:** Shock, guilt, humility — **Yuuki** stops shrugging off drills when she realizes laziness hurts teammates; **Yuuna** swallows pride in the infirmary.
- **Clues / Attention Details:** **Yuuri**'s calm field-splinting catches **Editha Cole**'s sharp nod (`medical track` setup).
- **Ease Out:** Silent wagon ride back to Belvorn in morning mist; **Dame Marlowe** pins the failure scores publicly, inviting cadets to go home or reflect for mid-summer leave.
- **Contribution / Scale:** Early humbling hinge. **Substantial standard (`~3,100–3,500 words` · `~14–16 min`).**

#### Chapter 7 — The People Behind the Armor
- **Date / Window / Location:** `20 Sunclimb – 4 Highsun Y819` · Belvorn Lower Ward markets, tea-stalls, barracks mail table.
- **POV / Characters:** Yuuri, Yuume, Yuusha · Home letters, parcels, rotating small pairs (Yuunagi, Yuuka, Yuura, Yuuna with wrist-wrap).
- **Purpose:** Deepen emotional foundations through family ties, outside friendships, expectations, and ordinary lived life.
- **Ease In:** Mail-cart arrives with dust from six provinces; **Yuuri** clutching a pressed marigold and worried note from her widowed mother.
- **Develop:** Grounded vignettes: **Yuume** haggling fiercely over mending-thread in the market for **Yuuna**'s torn tunic while denying she cares; **Yuusha** sneaking onto a tavern stoop with her battered bass-lute ***Onikoro***, laughing off a bar debt while hiding a bitter flash of memory from Y817; **Yuuri** confiding village levy fears to **Yuunagi** over chamomile; **Yuuka** writing careful hopeful letters home masking her own empty coin purse; **Yuumi** hiding a cold creditor letter from House Ashcombe inside a silk scarf!
- **Key Interactions / Exposition:** Ordinary urban Belvorn life (bread prices, lantern-keepers, rumors of rising border duties).
- **Emotional Progression / Character Dev:** Warmth, homesickness, unspoken affection deepening into genuine friendship.
- **Clues / Attention Details:** First hint of Y819 **Border Readiness Levy** straining ordinary merchants (`CLU-003` backdrop).
- **Ease Out:** Notice posted: Autumn specialization evaluations begin — cadet paths split across specialized yards.
- **Contribution / Scale:** Emotional anchor of Act I. **Substantial standard (`~3,000–3,400 words` · `~14–15 min`).**

#### Chapter 8 — The Shape of a Knight
- **Date / Window / Location:** `12 Goldfield – 28 Ashleaf Y819` · Bastion forge, stables, optics tower, infirmary, fencing hall.
- **POV / Characters:** Yuusei, Yuunagi · All 13 + instructors + brief rumor mentions of veteran officers **Ralph Aldmere** & **Mirabel Osk** (`R-07` fix!).
- **Purpose:** Evaluate individual specializations and introduce mentors / specialized instructors.
- **Ease In:** **Yuusei** awake at 03:00 hauling dummy packs through fog with bitter chicory-tea in a tin mug.
- **Develop:** Montage of grounded trials: **Yuuna/Yuusha** (heavy infantry/breach), **Yuuki** (windlass crossbow tower — hitting a fluttering cloth strip while half-yawning!), **Yuura** (courier saddle runs), **Yuuko/Orin** (bridge stress model clash), **Yuuri/Yuunagi** (infirmary herb & triage drill — mention of famed transfer surgeon **Mirabel Osk**!), **Langley** (mirror-flag crypto & terrain mapping), **Yuumi/Yuurei** (courtly fencing & diplomatic briefs). Brief overheard mess-room rumor referencing *"disgraced border-captain **Ralph Aldmere**"* applying to return next year.
- **Key Interactions / Exposition:** **Yuusei & Yuuki** odd-couple deal (Yuuki shortcuts cipher routing; Yuusei promises not to burn Yuuki's blanket... for one week).
- **Emotional Progression / Character Dev:** Confidence earned in individual craft; pride in belonging to distinct disciplines.
- **Clues / Attention Details:** **Orin Castell** bragging carelessly about new Cinderfeld foundry contracts expanding next season (`CLU-003` echo).
- **Ease Out:** Bell-tower proclamation sets dates for the **Year 1–to–Year 2 Major Examination** — bottom twelve cadets dismissed from the Renewal Track.
- **Contribution / Scale:** Sets specializations cleanly for Act II. **Substantial standard (`~3,000–3,400 words` · `~14–15 min`).**

---

### ACT II — THE MAKING OF KNIGHTS (Ch. 9–16 · Mistwane Y819 – Ashleaf Y821)

#### Chapter 9 — The Examination
- **Date / Window / Location:** `5–12 Mistwane Y819` · Bastion College & Sere Gorge river-course.
- **POV / Characters:** Yuuka, Orin Castell (foil!) · 48 surviving Year-1-to-2 cadets across 4 rotating test squads.
- **Purpose:** Major multi-part evaluation testing combat, strategy, leadership, and teamwork — exposing individual brilliance vs. collective effectiveness.
- **Ease In:** Crisp autumn frost on gorge timber; horns mark **Day 1 of Four** across endurance march, bridge puzzle, combat bouts, and live tactical defense.
- **Develop:** Structured, readable trials (Shared Readability! Clear gorge crossings, wooden barricades, flag objectives): **Orin** scores dazzling solo points with siege-launch mechanics while stranding his flankers; **Yuuka** holds a weaker squad together with steady timing and **Yuume**'s spare rope rigs; **Yuuna vs. Yuumi** exhibition bout ends in tense breathless draw (crowd buzzing!); **Langley & Yuuko** solve a flawed map trap planted by Master Pike.
- **Key Interactions / Exposition:** **Nadia Kestrel** fights savagely to keep her slot; **Tomas Corwin** risks his own score pulling a limping peer across the rope line.
- **Emotional Progression / Character Dev:** High-stakes strain, grit, mutual awe across former class divides.
- **Clues / Attention Details:** Unspoken tension: **Orin** uses unauthorized heavier counterweight pin during mock-siege test — noticed by **Yuuko**!
- **Ease Out:** Final whistle drops as rain hits the gorge; judges sequester scores overnight, leaving all cohorts suspended in uncertainty.
- **Contribution / Scale:** Act II marquee set-piece. **Extended centerpiece (`~3,900–4,400 words` · `~18–20 min`).**

#### Chapter 10 — The Cost of Victory
- **Date / Window / Location:** `14–16 Mistwane Y819` · Infirmary, scoring courtyard, records hall.
- **POV / Characters:** Yuumi, Yuuko · Finalists, 2 dismissed peer cadets (named!), Dame Marlowe.
- **Purpose:** Explore consequences of competitive ambition, ethics of effectiveness, and reactions to success/failure.
- **Ease In:** Morning board reveals survivors & twelve cut names; stunned silence of friends packing kit trunks in the courtyard rain.
- **Develop:** **Yuuko** debates reporting **Orin**'s rule-bending pin — clashes with **Yuumi**, who warns rigid squeamishness looks weak in courtly competition; meanwhile **Yuuna** furious at how harshly noble patronage softened **Orin**'s reprimand while commoner peers lost seats! **Yuuri** sits quietly helping a weeping cut cadet mend a coat strap before departure.
- **Key Interactions / Exposition:** Sharp ethical question planted cleanly: *Does winning at someone else's expense build a stronger knight, or a more cynical one?*
- **Emotional Progression / Character Dev:** Bittersweet survival guilt, **Yuumi vs. Yuuna** frost deepens, **Yuuko** learns numbers don't resolve moral grey zones.
- **Clues / Attention Details:** **Yuumi** quietly learns House Ashcombe's creditors delayed foreclosure *only* because she placed top five.
- **Ease Out:** Winter pass-closure ends Year 1; fast-bridge to **Spring Y820**, sharper steel, older voices, and field campaigns ahead.
- **Contribution / Scale:** Quiet moral gut-punch after action. **Compact/focused (`~2,000–2,400 words` · `~9–11 min`).**

#### Chapter 11 — A Different Kind of Enemy
- **Date / Window / Location:** `18–22 Rainrise Y820` *(Leap Year)* · Highpine northern forest training ground (~55 mi north of Belvorn).
- **POV / Characters:** Yuusei, Yuura · Year 2 senior cohort + Dame Marlowe + Highpine veteran scouts.
- **Purpose:** Introduce grounded realities of military conflict via a controlled field simulation teaching tactical decision-making, terrain, and supply fragility.
- **Ease In:** Dense pine fog and damp wool packs; cadets ordered to defend a mock grain-convoy moving through valley switchbacks against instructor "raiders."
- **Develop:** **Shared Readability operational drill:** clear road, wet ravine, mule-wagon speed, horn-signal lag! **Yuusei** pushes forced-march cadence trying to beat clock -> exhausted scouts miss an ambush flank; **Yuura** improvises fast decoys along the stream bed; mock "prisoners" and "panicked villagers" test restraint under noise and fog of war.
- **Key Interactions / Exposition:** Shows real military truth: enemies don't stand politely in rows, and supply wagons dictate who lives.
- **Emotional Progression / Character Dev:** **Yuusei** confronts burnout limits; **Yuura** tastes the thrill *and* sudden sober quiet of seeing how easily a real convoy burns.
- **Clues / Attention Details:** Veteran instructor comments offhand: *"Wait till you see **Halstane** pine woods. Fewer trails, steeper mud."*
- **Ease Out:** Muddy debrief around guttering torches — **Dame Marlowe** abruptly cuts off a cadet boasting about "wiping out highland savages," assigning them mandatory **Archive Day**.
- **Contribution / Scale:** Tactical education & anti-dogma setup. **Substantial standard (`~3,100–3,500 words` · `~14–16 min`).**

#### Chapter 12 — The Instructor's Shadow
- **Date / Window / Location:** `2–4 Highsun Y820` · Bastion Archive Vault & Y812 Memorial Courtyard.
- **POV / Characters:** Yuurei, Langley · **Dame Helena Marlowe**, **Sir Alden Corvel**, **brief organic visit by Princess Isolde** (`R-08` fix!).
- **Purpose:** Introduce the Previous Generation of Royal Knights and institutional history through conflicting, incomplete interpretations.
- **Ease In:** Dust motes across carved marble names on the **Y812 Memorial**, where **three names were chiseled shallower** than the rest (`CLU-001` visual echo!).
- **Develop:** **Dame Marlowe** leads a rare candid seminar; **Sir Alden Corvel** visits alongside quiet **Princess Isolde** (studying academy rolls — exchanges polite, observant greeting with **Yuurei & Yuumi**!). **Yuurei** asks one razor-polite question about **Lord Cassian Mourne's** old office; Marlowe stalls, then admits her generation *"obeyed orders that broke three friends before anyone thought to ask who wrote them."* **Langley** compares Marlowe's scarred left wrist against the official "bandit raid" entry in the pamphlet!
- **Key Interactions / Exposition:** Seeds **Prequel (*The Previous Generation*)** organically without derailing Book I into an info-dump!
- **Emotional Progression / Character Dev:** Unsettling shift from youthful awe to historical doubt; **Yuurei** tightens guard.
- **Clues / Attention Details:** `CLU-001` (Folio #14 gap re-confirmed by Langley); `CLU-004` (Marlowe's wrist scar mismatch); **Isolde** quietly notices her father's portrait hangs higher than the Charter plaque.
- **Ease Out:** Evening rain clears; cadets leave the vault carrying questions nobody in textbooks will answer.
- **Contribution / Scale:** Historical soul & Prequel bridge. **Substantial standard (`~3,200–3,600 words` · `~15–16 min`).**

#### Chapter 13 — The Examination of Command
- **Date / Window / Location:** `10–14 Ashleaf Y820` · Earthwork mock-fortification beside western river bend (~20 mi from Belvorn).
- **POV / Characters:** Yuuka, Yuuna · Rotating Year-2-to-3 command panels; **Tomas**, **Nadia**, **Yuume**, **Yuuko**.
- **Purpose:** Evaluate leadership — exploring authority vs. competence vs. confidence vs. responsibility, with consequences.
- **Ease In:** Autumn wind ripping pennants across muddy trenches; **Yuuka** handed overall captaincy of Blue Wing while **Yuuna** leads forward spear-line against **Nadia's** river assault.
- **Develop:** Complex multi-front mock-siege: bad signal flag misread causes bridge reserve to stall; **Yuuka** must choose between holding a hopeless trench to save pride or pulling back cleanly *and enduring judge criticism*; **Yuuna** obeys reluctantly — watching **Tomas** get caught in a mock-capture sacrifice when **Orin** refuses to yield high ground!
- **Key Interactions / Exposition:** Sharp command debrief exposing burden of issuing orders that cost real friends inside real fog-of-war.
- **Emotional Progression / Character Dev:** **Yuuka** tastes loneliness of authority; **Yuuna** realizes leadership isn't just swinging first.
- **Clues / Attention Details:** **Master Pike** notes privately to Marlowe: *"Half of these candidates can lead a charge. Only four know when to refuse one."*
- **Ease Out:** Year 2 concludes under early frost; the surviving **36 finalists** know one quiet winter stands between them and Final Selection.
- **Contribution / Scale:** Leadership crucible. **Substantial standard (`~3,200–3,500 words` · `~15–16 min`).**

#### Chapter 14 — An Ordinary Evening
- **Date / Window / Location:** `29 Frostgate Y820` (Fri · Midwinter Vigil) · Lower Ward warm inn & snow-dusted Bastion courtyard.
- **POV / Characters:** Yuusha, Yuuri · **All 13 off-duty** (natural clusters across tables, NOT one rigid monologue) + **Tomas & Nadia**.
- **Purpose:** Provide lived-in breathing room — deepening friendships, rivalries, humor, and personal worries before politics fractures everything.
- **Ease In:** Snow drifting past tallow lanterns; **Yuume** clutching her discounted spiced-cider tally while **Yuusha** tries to haggle an extra pitcher on "future knight credit."
- **Develop:** Pure human warmth: **Yuusha** plays ***Onikoro*** low and unexpectedly sweet as snow settles; **Yuuki** falls asleep upright against **Yuusei**'s shoulder until Yuusei cracks an awful winter dad-joke; **Yuuna** clumsily patches **Yuuri**'s frayed woolen glove; **Yuumi** sighs over cheap tavern pewter yet smiles faintly when **Yuura** forces a hot pastry on her; **Langley** deadpans absurd quotes from her notebook while secretly buying **Yuuko** a dry pair of ink-stained mittens.
- **Key Interactions / Exposition:** Zero war lectures; *earned emotional capital* that makes Act IV & Books II–III hurt!
- **Emotional Progression / Character Dev:** Joy, quiet tenderness, nostalgic peak of innocence.
- **Clues / Attention Details:** Outside the inn window, town criers hang a fresh *Border Readiness* poster — ignored for one precious night.
- **Ease Out:** Midnight city bells toll the Midwinter Vigil; cadets walk arm-in-arm uphill toward the closing winter weeks and the final year ahead.
- **Contribution / Scale:** Emotional heart of the novel! **Compact/warm interlude (`~2,200–2,500 words` · `~10–11 min`).**

#### Chapter 15 — The Final Selection
- **Date / Window / Location:** `12–26 Windfall Y821` · Bastion Trial Grounds & 30-mile Ironmarch-road relay leg.
- **POV / Characters:** Yuuna, **Ralph Aldmere** (first transfer POV!) · **36 cadets + 12 veteran Regular transfers = 48 candidates**; **Brenna Halstead, Gideon Falk, Mirabel Osk** enter active on-page trials; **King Frederick** observes!
- **Purpose:** Demanding final evaluation demonstrating accumulated development — without tidily resolving every arc at once.
- **Ease In:** Shock across the yard when **twelve scarred Regular officers** march inside the Renewal Gate — including tired-eyed **Ralph Aldmere**, stern veteran **Brenna Halstead**, soft-spoken **Gideon Falk**, and crisp field surgeon **Mirabel Osk**.
- **Develop:** Multi-stage trial combining endurance ride, live-steel disarmed duels, ciphered field-problem, and moral interrogation board (run by **Corvel, Marlowe, and King Frederick** himself!). **King Frederick** steps into the pit to test **Yuuna** personally with blunted steel — overwhelming her with veteran economy (proving he's a lethal former Royal Knight!). **Ralph** draws fire protecting a lagging younger cadet rather than racing solo; **Gideon** passes interrogation with chilling quiet precision.
- **Key Interactions / Exposition:** **Mirabel** impresses **Yuuri** during mock-triage; **Ralph** exchanges wary eye-contact with **Yuusha** over Y817 Garrison scars.
- **Emotional Progression / Character Dev:** Respect earned across generations; palpable tension awaiting final verdict.
- **Clues / Attention Details:** **Frederick** lingers two extra beats watching **Yuumi**'s flawless poise and **Yuurei**'s surname — quiet calculation!
- **Ease Out:** Exhausted candidates stand bruised in dusk light; bells warn results post at **Grand Lantern Hall** in three weeks.
- **Contribution / Scale:** Culmination of Academy arc & seamless arrival of transfers. **Substantial standard (`~3,400–3,800 words` · `~15–17 min`).**

#### Chapter 16 — Twenty Names
- **Date / Window / Location:** `15–18 Ashleaf Y821` · Grand Lantern Hall, courtyard steps, Lower Ward farewell tavern.
- **POV / Characters:** Yuuka, Yuume · **ALL 20 selected Royal Knights** + non-selected peer **Cedric Bell** + families.
- **Purpose:** Reveal the **exact 20 selected members**, elevate the **7 original recurring knights** as full cast members, and show real personal cost of selection and non-selection.
- **Ease In:** Crisp cold morning before brass-pinned parchment boards; **Yuume** squeezing **Yuuka's** sleeve while pretending she isn't nervous.
- **Develop:** **Twenty Names** read aloud formally — confirming **13 protagonists + Ralph, Brenna, Gideon, Orin, Nadia, Tomas, Mirabel = EXACTLY 20**. Immediate emotional split: ecstatic pride vs. devastated **Cedric Bell** (trained 3 years, top-25, missed cut by one vote — returning to ordinary Regular Banner garrison!). All **7 original knights** get distinct grounded character beats in the afternoon roster gathering: **Ralph** quietly warning **Yuuna** to read orders twice, **Brenna** setting crisp field rules, **Gideon** greeting **Yuurei** too politely, **Mirabel** checking **Yuuri**'s kit, **Orin/Nadia/Tomas** reacting uniquely.
- **Key Interactions / Exposition:** **Yuuka & Yuuna** share a rare unguarded hug; **Cedric Bell** asks Yuuka awkwardly not to forget ordinary soldiers once they put on slate surcoats.
- **Emotional Progression / Character Dev:** Triumph braided with humility & bittersweet goodbyes.
- **Clues / Attention Details:** **Gideon** glances at a sealed paper already tucked inside his coat before leaving the hall (`Supreme Knight` foreshadowing).
- **Ease Out:** Tailors measure twenty slate-and-crimson surcoats as trumpets announce the **Royal Oath** on the Palace Terrace.
- **Contribution / Scale:** Structural pivot from Academy to Royal Knights! **Extended centerpiece (`~3,800–4,300 words` · `~17–20 min`).**

---

### ACT III — THE ROYAL KNIGHTS (Ch. 17–24 · Mistwane Y821 – Highsun Y822)

#### Chapter 17 — The Royal Oath
- **Date / Window / Location:** `2 Mistwane Y821 (Sat)` · Upper Crown Terrace, Palace Courtyard, Belvorn.
- **POV / Characters:** Yuumi, Ralph · King Frederick, **20 Royal Knights**, **Bishop Thomas Veren**, **Crown Guard** perimeter, public gallery.
- **Purpose:** Formally swear in the 20 Royal Knights, present Oath/ranks/political meaning, and establish the **3 Supreme Knights**.
- **Ease In:** Silver autumn sunlight off basalt stone; **Crown Guard** lining the inner doors in charcoal-and-brass — watching the new Order like rivals!
- **Develop:** Ceremonial Oath spoken aloud (*"to the Crown, the Charter, and the Living Realm of Zeryuz"* — `CLU-002`). **King Frederick** personally pins **EXACTLY THREE Supreme Knight seals** (`Option A` proposed — see `UNRES-01`): **Brenna Halstead** (*SK-I Strategy*), **Gideon Falk** (*SK-II Scrutiny*), and **Yuumi Ashcombe** (*SK-III Precedence*, shocking the court — and passing over **Ralph Aldmere** cleanly!). **Bishop Veren** delivers a polished *Gate-of-Order* sermon framing the Knights as shields against "treacherous borders."
- **Key Interactions / Exposition:** **Yuuna**'s stunned stare as **Yuumi** rises to take the Third Chair; **Ralph**'s tight half-smile; **Yuumi** secretly terrified *and* thrilled — finally able to save House Ashcombe and shape policy!
- **Emotional Progression / Character Dev:** Pride splinters subtly; old Academy equality officially vanishes behind institutional rank.
- **Clues / Attention Details:** **Ralph** passed over after submitting a written inquiry about missing Y817 escort logs (`CLU-008` echo).
- **Ease Out:** Iron doors swing open inward to the **Palace of the Basalt Seal** — transition from cadets to instruments of the Crown.
- **Contribution / Scale:** Institutional launch of Act III. **Substantial standard (`~3,200–3,600 words` · `~15–16 min`).**

#### Chapter 18 — The Palace and the Crown
- **Date / Window / Location:** `6–12 Mistwane Y821` · Palace of the Basalt Seal, Royal Council antechamber, Crown Guard Keep.
- **POV / Characters:** Yuurei, **Princess Isolde** · Frederick, Solberg, Marrow, Corvel, Gorr, 3 Supreme Knights.
- **Purpose:** Introduce the royal court, senior ministers, Crown Guard autonomy, and distinction between political authority and military command.
- **Ease In:** Quiet polished corridors thick with whispered parchment, wax smoke, and stiff **Crown Guard** halberds blocking Royal Knights from private royal stairs (`Capt. Bramwell Gorr` asserting hard boundaries!).
- **Develop:** First orientation meetings: **Chancellor Henrik Solberg** fretting over deficits; **Prime Minister Sybil Marrow** coolly briefing press-licensing and tax targets; **Lord Marshal Corvel** reminding young knights they do *not* outrank seasoned Banner generals; **Duke Halvor** dismissively talking over **Princess Isolde** until Isolde quietly quotes exact grain tonnage! **Yuurei** navigates courtly knives while watching **Gideon Falk** operate smoothly beside Frederick.
- **Key Interactions / Exposition:** **Isolde & Yuumi** first candid parlor exchange; **Isolde** quietly clasping a locked brass-bound treasury notebook (`CLU-009`!).
- **Emotional Progression / Character Dev:** Dazzling marble begins feeling cramped and watched; **Yuurei** realizes her father's old world never really ended.
- **Clues / Attention Details:** `CLU-009` (Isolde tracking Privy Purse leaks); **Gorr** refuses **Corvel's** request to verify late-night courier dispatches.
- **Ease Out:** Sealed dispatch bundles hit the Order table — the **first field assignments** send knights beyond the capital walls!
- **Contribution / Scale:** Political ecosystem centerpiece. **Extended centerpiece (`~3,800–4,200 words` · `~17–19 min`).**

#### Chapter 19 — The First Assignment
- **Date / Window / Location:** `20 Mistwane – 8 Deepcold Y821` (`19 days`, `T-01` transit-verified!) · Cinderfeld–Ashport eastern road & toll-bridge (~140 mi).
- **POV / Characters:** Yuuna, Yuusei · Field team: Yuuna, Yuusei, Yuuko, Yuume, Tomas, Orin (under regular Banner liaison).
- **Purpose:** Show Royal Knights in live professional operation — coordination, chain of command, practical judgment, consequences.
- **Ease In:** Cold sleet road beside iron wagons; Regular Knight captain **bitter** at taking writs from twenty-something Royal Knights!
- **Develop:** **Shared Readability convoy operation:** armed smugglers & desperate local deserters ambush a steel-parts wagon at a stone bridge; **Yuuna** negotiates surrender *without* slaughtering starving deserters (clashing with **Orin** who wanted sharp exemplary force!); **Yuusei** rescues pinned draft-horses & counts damaged crates; **Yuuko** inspects a recovered crossbow bolt and frowns.
- **Key Interactions / Exposition:** First real blood, bruised ribs, trembling hands afterward — zero glorification!
- **Emotional Progression / Character Dev:** Sobering jump from wooden practice blades to real men bleeding in ditch water.
- **Clues / Attention Details:** `CLU-003` (**Yuuna & Yuuko** spot an overstruck **`CF-4B` Cinderfeld foundry mark** on supposedly "foreign bandit" bolts — Orin brusquely waves it off as stolen salvage!).
- **Ease Out:** Mission report filed with mixed remarks; team rides home quieter, noticing guards along the eastern road doubling.
- **Contribution / Scale:** Grounded field-doctrine debut. **Substantial standard (`~3,200–3,600 words` · `~15–16 min`).**

#### Chapter 20 — Beyond the Capital
- **Date / Window / Location:** `18 Deepcold Y821 – 12 Thawmarch Y822` · Serevale farms, Ashport docks, Stainford bridge.
- **POV / Characters:** Yuura, Yuuri, Mirabel · Rotating inspection parties + **Factor Martin Hobb**, **Widow Hanna Delan**, **Marta Tarrant**.
- **Purpose:** Expand world beyond Belvorn — showing regional populations, ordinary troops, merchants, and policy effects combat cannot solve.
- **Ease In:** Winter thaw mud across **Serevale** granaries; **Yuuri** returning home in Royal Knight steel, startled when neighbors bow nervously instead of smiling like before!
- **Develop:** Three linked regional realities: **Serevale** (grain levies leaving farmers short of seed); **Ashport** (**Factor Hobb** explaining retaliatory Meridal harbor taxes crippling barge crews while **Yuura** sees empty dockside kitchens); **Stainford** (**Marta Tarrant** warning **Yuume** that doubled wagon-tolls force honest villagers into smuggling!). **Mirabel** treats winter cough in a poor wharf room while quietly scanning for royal spies.
- **Key Interactions / Exposition:** Ground-level humanity! **Yuura** realizes her Ashport optimism doesn't feed empty families.
- **Emotional Progression / Character Dev:** Alienation between armor and hometown; empathy sharpens into political unease.
- **Clues / Attention Details:** `CLU-005` (**Yuusei/Yuume** route copies mention unaccounted *30-ton* grain shifts listed as "spoilage" toward **Redford**!).
- **Ease Out:** Urgent orders redirect a detachment southeast toward **Redford Crossing** — rumors of **Halstane** border raids heating up.
- **Contribution / Scale:** Socioeconomic conscience of the realm. **Substantial standard (`~3,100–3,500 words` · `~14–16 min`).**

#### Chapter 21 — The Neighboring Border
- **Date / Window / Location:** `22 Rainrise – 14 Bloomtide Y822` · **Redford Crossing**, **Free March of Oren Abbey**, Riftgate Pass approaches.
- **POV / Characters:** Langley, Ralph · **Nora Berg** (Halstane envoy), **Jarl Torsten**, **Abbot-Steward Callum**, Nadia, Mirabel, Tomas.
- **Purpose:** Experience neighboring kingdoms directly — border tensions, trade, military deployments, diplomatic difficulties, *humanized* neighbors.
- **Ease In:** Mist rising over the wooden **Redford River** bridge; **Oren Abbey** bell marking the neutral sanctuary line where armed banners lower pikes.
- **Develop:** First diplomatic escort: **Envoy Nora Berg** (Halstane!) pleads honestly for winter grain wagons held by Zeryuz tariff clerks; **Abbot Callum** shares quiet facts on starving valley villages; **yet** **Jarl Torsten's** bitter highland horsemen genuinely harass a toll-station downstream (`CLU-006` — *real mixed truth!*). **Ralph** spots burned toll-wood but zero stolen silver — odd! **Nadia** fumes loudly over border arrogance; **Mirabel** speaks fluently to Veldar-trained caravan apothecaries, unsettling **Tomas**.
- **Key Interactions / Exposition:** Neighboring populations shown as worried farmers, proud mothers, stubborn lords — never monsters.
- **Emotional Progression / Character Dev:** **Langley** notes cold contradictions in both diplomats' maps; **Ralph** grows visibly grim.
- **Clues / Attention Details:** `CLU-006` (raid nuances); `CLU-010` (**Mirabel's** private letter tucked nervously at Oren courier desk — red herring seed!).
- **Ease Out:** Riders gallop up from Belvorn — border talks abruptly suspended after an alleged "Halstane burning" of a supply depot just east of the river!
- **Contribution / Scale:** Geopolitical heart of Book I. **Substantial standard (`~3,300–3,700 words` · `~15–17 min`).**

#### Chapter 22 — The Royal Command
- **Date / Window / Location:** `28 Bloomtide – 5 Sunclimb Y822` · Belvorn Palace vaults & Ashport courier wharf.
- **POV / Characters:** Yuumi, Gideon Falk (rare limited peek! *or* Yuumi + Yuurei — see `T-04`!) · Crown Guard (**Capt. Gorr**), Isolde, Marta Venn.
- **Purpose:** Show complex, politically sensitive royal assignments, Crown Guard friction, and diverging views of what the Royal Knights are *for*.
- **Ease In:** **Yuumi** denied entry to a palace side-door by **Capt. Gorr** — discovering Royal Knights don't enjoy full royal trust despite their oaths!
- **Develop:** **Gideon Falk** requests **Yuumi's** Third-Chair countersignature on an emergency transport warrant (*sealed contents — "anti-sabotage transfer"*), insisting trust keeps the kingdom united. **Yuumi** presses gently -> yields *conditionally* out of belief in stabilizing the Crown — while **Yuurei** watches **Marta Venn** note late-night Crown Guard riders bypassing the Marshal's gate entirely!
- **Key Interactions / Exposition:** **Yuumi vs. Yuurei** velvet-knife conversation over palace duty and family debts.
- **Emotional Progression / Character Dev:** **Yuumi's** tragic compromise begins quietly — not cruelty, but misplaced faith in controlled order.
- **Clues / Attention Details:** `CLU-009` (Isolde's clasp notebook clicks shut); seal number `41` glanced on Gideon's desk blotter (`CLU-007` advance!).
- **Ease Out:** Next morning's *King's Banner Broadsheet* hits Belvorn squares with thunderous headlines about Redford.
- **Contribution / Scale:** Sharp institutional turn. **Compact/tense (`~2,100–2,400 words` · `~10–11 min`).**

#### Chapter 23 — The King's Peace
- **Date / Window / Location:** `14–26 Sunclimb Y822` · Belvorn public squares, **Chronicle Bureau**, garrison mess hall.
- **POV / Characters:** Yuuko, Langley · **Ansel Greer** (Bureau deputy), **Clerk Simon Drew**, **Yuura** (bringing smuggled pamphlet), **Tessa Rorke** brief alley contact seed.
- **Purpose:** Show official propaganda mechanisms and direct clash between official narratives and observed reality.
- **Ease In:** Town crier reading the gleaming weekly *King's Banner Broadsheet* — praising Zeryuz generosity while describing "ferocious Halstane raids" near Redford.
- **Develop:** **Yuuko & Langley** visit the Chronicle Bureau to check routine archive stats — **and catch glaring mismatches**: casualty counts triple what **Ralph's** patrol saw, grain numbers reversed, **Tessa Rorke's** smuggled *Lindenhold* sheet (`CLU-008`) citing **Y817 Stainford's** delayed relief rider (horrifying **Ralph** later at mess!), and **Gideon's clerk** logging **Mirabel's** private Oren letter (`CLU-010`).
- **Key Interactions / Exposition:** **Ansel Greer** calmly explains: *"Citizens sleep better when complicated borders read cleanly."* **Ordinary soldiers** mostly believe the broadsheet!
- **Emotional Progression / Character Dev:** Disillusionment strikes **Yuuko** (data corrupted!) & anger sparks quietly inside **Langley**.
- **Clues / Attention Details:** `CLU-006` distortion exposed; `CLU-008` seeded; `CLU-010` watched by Gideon.
- **Ease Out:** **Yuuko & Langley** compare two different versions of the *same week* across a quiet candlelit desk — knowing silence is no longer neutral.
- **Contribution / Scale:** Propaganda theme centerpiece. **Substantial standard (`~3,000–3,400 words` · `~14–15 min`).**

#### Chapter 24 — The Uncomfortable Question
- **Date / Window / Location:** `6–16 Highsun Y822` · Highpine depot & Stainford bridge road.
- **POV / Characters:** Yuuri, Yuunagi, Tomas · Small garrison squad + border farming family.
- **Purpose:** Spark genuine ideological divergence inside ordinary Knight duties — without yet creating armed factions.
- **Ease In:** Dusty midsummer checkpoint; a farmer carting two sacks of flour eastward to his widowed sister in Oren gets hauled in under *"border-contraband treason."*
- **Develop:** **Tomas Corwin** insists rules are rules (*"if we bend them, chaos wins"*); **Yuuri** recognizes terrified eyes like her own village; **Yuunagi** steps quietly between a rough sergeant and the weeping daughter — **triggering her brief, chilling "Silent Berserker" stillness** (flat gaze, icy whisper) that freezes the yard! Later, heated campfire talk splits **Tomas**, **Nadia**, **Yuuri**, and **Yuunagi** without resolving friendship.
- **Key Interactions / Exposition:** First real interpersonal crack *inside* the 20 — earnest friends genuinely disagreeing!
- **Emotional Progression / Character Dev:** Guilt, loyalty ache, first hint that uniform and conscience are parting ways.
- **Clues / Attention Details:** **Yuume's** forwarded depot memo lists that confiscated cart as *"enemy supply interception"* — adding fuel to `CLU-005`!
- **Ease Out:** Trumpet dispatches recall senior officers east and west — **two Regional Banners are quietly mobilizing**.
- **Contribution / Scale:** Emotional pivot into Act IV. **Compact/razor-focused (`~2,100–2,500 words` · `~10–11 min`).**

---

### ACT IV — THE FIRST CRACKS (Ch. 25–32 · Goldfield Y822 – Mistwane Y822)

#### Chapter 25 — A Kingdom in Motion
- **Date / Window / Location:** `1–22 Goldfield Y822` · Belvorn depots, Cinderfeld foundries, Stainford, foreign dispatch stops.
- **POV / Characters:** Yuusei, Isolde (parallel) · Army quartermasters, **Factor Hobb**, Meridal/Veldar envoys, **Earl Rodrik Cinder**, Kessara trade-envoy rumor!
- **Purpose:** Demonstrate accelerating scale of royal military policy across economy, logistics, and neighboring borders.
- **Ease In:** **Yuusei** staring at double-height wagon columns rolling out of Cinderfeld smoke at 04:00 — *far too large for "bandit defense."*
- **Develop:** Multi-angle mobilization: foundry night shifts enrich **Earl Cinder**; bread jumps **2 pence** in Belvorn markets; **Kessara** signs an *opportunistic saltpeter-iron barter* with Zeryuz (crushing naive hopes of instant foreign unity!); Meridal and Veldar envoys rush sharp protest letters; **Isolde** quietly tracks empty treasury columns as armies mass toward the eastern roads.
- **Key Interactions / Exposition:** **Yuusei** confronts **Orin** briefly over rushed axle pins & doubled steel output.
- **Emotional Progression / Character Dev:** Rising dread — individual knights feel small inside a roaring state machine.
- **Clues / Attention Details:** **Yuusei** spots massive *off-ledger* freight headed straight for Redford (`CLU-005` escalation).
- **Ease Out:** Formal summons seals the **Grand Royal Council session** — war or restraint hangs on eleven votes and one king.
- **Contribution / Scale:** Strategic scale ramp. **Substantial standard (`~3,100–3,500 words` · `~14–16 min`).**

#### Chapter 26 — The Council Chamber
- **Date / Window / Location:** `28 Goldfield – 2 Windfall Y822` · Upper Council Chamber (11 voting chairs), Palace of the Basalt Seal.
- **POV / Characters:** Princess Isolde, Yuurei (silent archive attendant) · King Frederick, Solberg, Marrow, Corvel, Halvor, Earl Cinder, Countess Ashport, Marquess Highpine, Bishop Veren, Gideon (non-voting).
- **Purpose:** Substantial political showdown displaying government disagreements and how expansion gets justified lawfully.
- **Ease In:** Tall leaded glass pouring grey wind across carved oak; **King Frederick** standing rather than slouching on the throne, commanding the room like a field general.
- **Develop:** Fierce, intelligent debate (zero strawmen!): **Corvel** lays out winter frostbite, mule-feed math, and mountain passes that chew armies alive; **Solberg** warns deficits bankrupt two provinces; **Marrow & Duke Halvor** answer with genuine historical fear of divided borders and **Jarl Torsten's** actual toll-raids (`CLU-006`!); **Frederick** invokes his **own scars from Y796**, arguing soft compromises cost ten times more lives in the long run! **Isolde** speaks up citing starving grain data — sharply silenced yet *noticed* by **Highpine & Ashport**! Vote narrowly authorizes **"Defensive Redford Pacification Reserve."**
- **Key Interactions / Exposition:** Shows **Frederick's** formidable intellect and why decent officials still fold under his logic.
- **Emotional Progression / Character Dev:** **Isolde** loses naïveté; **Yuurei** realizes *"watching carefully"* won't stop a war vote.
- **Clues / Attention Details:** **Solberg** refuses to countersign an *un-itemized* winter requisition — **Frederick** pivots immediately to **Emergency Red-Wax Seal**, bypassing him! (`CLU-009` confirmed!)
- **Ease Out:** Sealed orders cut for the eastern road; **Council doors shut behind a nation slipping past the point of easy return.**
- **Contribution / Scale:** Political climax of the capital arc! **Extended centerpiece (`~4,000–4,600 words` · `~18–21 min`).**

#### Chapter 27 — Orders and Objections
- **Date / Window / Location:** `10–19 Windfall Y822` · Belvorn briefing yard -> eastern King's Road staging camp (~90 mi east).
- **POV / Characters:** Yuuna, Ralph, Tomas · Split RK vanguard (Yuuna, Yuusha, Yuunagi, Yuuri, Ralph, Nadia, Tomas, Orin, Brenna).
- **Purpose:** Bring ideological divisions directly into active professional duty — testing limits of obedience and responsibility.
- **Ease In:** Cold autumn marching camp; wagons stacked with *too few bandages and too many siege-bars*.
- **Develop:** Orders arrive to arrest border village elders suspected of aiding raiders. **Ralph** demands verified evidence from **Brenna Halstead**; **Brenna** answers icily that *soldiers don't audit Royal Seals in mud*; **Tomas** chooses obedience despite trembling hands; **Nadia** backs securing the border sharply; **Yuuna** snaps *"Those elders look like my dad's neighbors!"*
- **Key Interactions / Exposition:** Brutal clash of honest worldviews — nobody sounds evil!
- **Emotional Progression / Character Dev:** Mutual trust cracks open under rain-heavy canvas tents.
- **Clues / Attention Details:** **Yuuna** quietly hides a cracked **CF-4B bolt** inside her saddlebag before Gideon's men search camp gear.
- **Ease Out:** Disagreements remain painfully unresolved as orders push the vanguard closer to **Redford Crossing**.
- **Contribution / Scale:** Direct friction before climax. **Compact/sharp (`~2,100–2,400 words` · `~10–11 min`).**

#### Chapter 28 — The Weight of the Uniform
- **Date / Window / Location:** `21–24 Windfall Y822` · Eastern staging camp & Belvorn palace study (parallel).
- **POV / Characters:** Yuuka, Yuumi, Yuusha · Strictly **intimate 1-on-1 conversations** (zero group briefing!).
- **Purpose:** Deepen personal stakes through private human vulnerability right before the crisis strikes.
- **Ease In:** Quiet damp dusk; **Yuuka** scrubbing mud off a slate surcoat sleeve while her hands won't stop shaking.
- **Develop:** Three hushed duets: (1) **Yuuka & Ralph** — Yuuka admits she wanted institutions to be good so badly she stopped looking closely; (2) **Yuumi & Princess Isolde** (Belvorn!) — Isolde warns Yuumi she's wearing a gilt cage (*"My father loves armor better than doors"*); Yuumi defends her choice painfully, remembering House Ashcombe's debt; (3) **Yuusha & Yuuri** — **Yuusha pours out her spiced-ale flask onto the wet grass**, quietly telling Yuuri *"I'm done hiding from the noise if we're walking into that bridge."*
- **Key Interactions / Exposition:** **Langley** also resolves **`CLU-010`** privately with **Mirabel**, choosing trust over paranoia — earning a vital ally!
- **Emotional Progression / Character Dev:** Heartbreak, resolve, quiet grace before the storm.
- **Clues / Attention Details:** Sets up **Yuusha's sober Ch. 31 stand** and **Yuumi's agonizing Ch. 31 restraint** honestly!
- **Ease Out:** A dusty midnight relay horse from **Belvorn** thunders toward the camp carrying an unscheduled ink-tube (`Ch. 29` bridge).
- **Contribution / Scale:** Deep emotional preparation. **Compact/intimate (`~2,100–2,500 words` · `~10–11 min`).**

#### Chapter 29 — The Unseen Hand
- **Date / Window / Location:** `26 Windfall – 2 Ashleaf Y822` · Belvorn Archives -> Ashport courier stop -> fast ride dispatch.
- **POV / Characters:** Langley, Yuuko, Yuume · **Clerk Simon Drew**, **Yuurei** (quiet secret key-note!), **Tessa Rorke** brief handoff hint.
- **Purpose:** Advance political/intelligence threads via fair-play deduction — raising urgent questions *without* revealing every Book II secret!
- **Ease In:** Flickering tallow in a chilly side-vault; **Yuume's** stubborn fodder-invoice math finally lines up beside **Yuuko's** `CF-4B` steel-batch chart!
- **Develop:** Fair-play synthesis clicks clean:
  1. `CLU-003`: *CF-4B* bolts used in the "Halstane burning" came from **Castell-allied Cinderfeld runs** off the books.
  2. `CLU-005`: Diverted "spoilage" grain staged artificial shortages east of **Redford**.
  3. `CLU-007`: **Pre-dated emergency warrant `Dispatch 41`** stamped **3 days before** the alleged raid!
  - *Crucial restraint:* They do **NOT** prove whether King Frederick wrote every line personally vs. trusted **Gideon Falk** blindly — nor solve Y812 or Y817 (`CLU-001`, `CLU-008` stay cleanly open for Prequel/Book II!).
- **Key Interactions / Exposition:** **Yuurei** slips a waxless copy silently beneath **Langley's** blotter — refusing to name herself! **Simon Drew** chooses quiet conscience over safety to unlock the folio box.
- **Emotional Progression / Character Dev:** Cold clarity; **Langley** stops sneering and realizes people die if they wait for polite channels.
- **Clues / Attention Details:** **Departing `2 Ashleaf` late on fast mounts (`30 mi/day = 210 mi in 7 days` -> arrive `9 Ashleaf` directly inside Ch. 31! Verified `T-02`/`T-03`!)**
- **Ease Out:** Hooves clatter out Belvorn's East Gate through freezing rain — racing to catch **Royal Dispatch 44** before steel crosses the river!
- **Contribution / Scale:** Mystery payoff & climax launch. **Compact/razor-paced (`~2,200–2,500 words` · `~10–11 min`).**

#### Chapter 30 — The Order
- **Date / Window / Location:** `5–8 Ashleaf Y822` · Belvorn Palace -> **Redford Crossing** forward camp.
- **POV / Characters:** Yuumi, Gideon Falk (or Yuumi + Brenna — `T-04`!) · King Frederick, Crown Guard courier, **Miller Bram & Lina** (civilian town stake!).
- **Purpose:** Deliver the consequential institutional command testing the values and responsibilities of all 20 Royal Knights.
- **Ease In:** **Frederick** signing **Royal Dispatch 44 ("Winter Pacification")** calmly beside a warm hearth — genuinely believing one hard week now prevents spring slaughter!
- **Develop:** Fast relay courier (`2.5–3 days`) delivers **Dispatch 44** to **Redford Crossing** (`8 Ashleaf`): seize the timber bridge, detain border elders & **Miller Bram's** hamlet for "conspiracy," confiscate/burn relief grain destined for **Halstane** valleys to force a decisive border incident before snow closes Riftgate! **Gideon** & **Brenna** prepare execution; **Yuumi** sees the burning order and stiffens — realizing *"order"* just crossed into starving families.
- **Key Interactions / Exposition:** Shows every faction's exact reaction in real time — **Tomas** praying miserably; **Orin** sweating at the bridge barrels; **Ralph** reading **Dispatch 44** twice and quietly unbuckling his scabbard strap.
- **Emotional Progression / Character Dev:** Dread tightens like cold iron.
- **Clues / Attention Details:** Cross-reference: **Lina** waving innocently from the flour-mill shutters right beside the stacked straw torches.
- **Ease Out:** First heavy autumn **sleet** blows horizontally across the Redford timber planks as midnight watch bells begin to toll.
- **Contribution / Scale:** Loaded trigger to climax. **Compact/tightening-vise (`~2,000–2,400 words` · `~9–11 min`).**

#### Chapter 31 — The First Fracture
- **Date / Window / Location:** `9–11 Ashleaf Y822` · **Redford Crossing** (timber bridge, mud banks, grain sheds, **Oren Sanctuary Gate**).
- **POV / Characters:** Rotating crisp anchors: **Yuuna, Yuuka, Yuumi, Ralph** · **ALL 20 Royal Knights converge** (**Langley, Yuuko, Yuume** ride in exhausted on `9 Ashleaf` per verified 7-day transit `T-03`!), **Abbot Callum**, **Miller Bram & Lina**, **Cpl. Tam Miller**, Regular garrison.
- **Purpose:** Book I climax — earlier choices converge, confronting the limits of the institution and loyalty in a high-stakes emotional, military, and political confrontation.
- **Ease In:** Horizontal sleet slashing torchlight; **Shared Readability map:** narrow river, single timber bridge west-to-Oren, burning grain sheds on east bank, ridge archers above, 140 frightened villagers packed against wet posts!
- **Develop:**
  1. **Langley/Yuuko/Yuume** arrive battered from 7-day sprint delivering `CLU-007` (**Dispatch 41** pre-dated seal) & `CLU-003` (`CF-4B` match) directly onto the mud-splattered table!
  2. **The Break:** **Gideon** dismisses the papers as "Veldar forgeries" and orders arrests & bridge closure. **Ralph & Yuuna** plant steel across the bridge planking *protecting civilians retreating toward neutral Oren*. **Yuusha** fights **completely sober** — hauling jammed cart-axles and holding back panicking pike-men without killing fellow Zeryuz soldiers! **Yuuki** holds ridge-watch pinning crossbow tension so no accidental shot sparks massacre. **Yuuri & Mirabel** haul wounded villagers into **Abbot Callum's** Sanctuary Gate. **Yuunagi** stops **Tomas**'s drawn blade with one icy flat whisper (*"Put it down, Tomas. Look at her face."*) — breaking him!
  3. **The Truce (NOT the Heavy-Rain Duel!):** **Yuuna & Yuumi** lock eyes across wet sleet — ten brutal seconds of unspoken heartbreak and steel poised — **no full duel yet!** Instead **Yuumi** steps *between* **Brenna's** line and **Yuuna's** shield, using **Supreme Knight III's Seal** to order an immediate 12-hour **humanitarian stand-down**, sparing massacre *while formally logging the dissenters' names for the Crown!*
- **Key Interactions / Exposition:** Zero cartoonish deaths or miraculous cavalry rescues — outcome earned from **Yuuko's math, Langley's ink, Ralph's nerve, Yuusha's sobriety, Yuuri's triage, Yuuka's discipline, and Yuumi's agonizing political compromise!**
- **Emotional Progression / Character Dev:** Devastation, fierce pride, broken innocence, friendships strained *not* erased!
- **Clues / Attention Details:** **Miller Bram & Lina** cross safely into Oren; grain sheds partially saved (halting pretext!); **Gideon** silently tucks one duplicate parchment into his coat pocket.
- **Ease Out:** Dawn sleet stops over muddy planks strewn with dropped helmets; nobody cheers — **everyone knows the old world just cracked open.**
- **Contribution / Scale:** Climax of Volume I! **Extended centerpiece (`~4,400–5,000 words` · `~20–23 min`).**

#### Chapter 32 — Beneath the Same Banner
- **Date / Window / Location:** `18 Ashleaf – 10 Mistwane Y822` · Redford aftermath -> **Belvorn Palace Great Hall**.
- **POV / Characters:** Yuuka, Yuuna, **Isolde** (closing royal-court lens — clean limited-POV discipline!) · Remaining 20 RKs, King Frederick, Corvel, Solberg, Marrow.
- **Purpose:** Deliver satisfying Book I resolution — aftermath, changed relationships, new institutional status quo, natural opening for continuation without arbitrary cliffhanger.
- **Ease In:** Quiet eight-day return march; **Yuuna** nursing bruised knuckles while **Tomas** rides twenty silent paces back, ashamed to look up; *King's Banner Broadsheet* already twisting the story into *"Swift restraint prevented infiltrators from burning Oren's bridge."*
- **Develop:** **Calculated Mercy in Belvorn:** Why doesn't King Frederick execute **Yuuna, Ralph, Yuuka**? Because executing freshly sworn hero-knights right after Banner Year splits the Regular army and hands Veldar printers a riot! Instead — cold, brilliant politics: **Frederick keeps all 20 formally intact *beneath the same banner*,** promotes praise for *"Orderly Restraint,"* yet **disperses key knights to isolated/rival postings** (Ralph sent south toward **Stainford**, Yuuna/Yuusei split east/west, Yuumi kept tightly inside **Belvorn Palace** beside **Gideon**!). **Princess Isolde** quietly closes her brass-clasped ledger — now fully awake to her father's shadow-state!
- **Key Interactions / Exposition:** Quiet final courtyard beats: **Yuuna & Yuumi** exchanging one terse, aching farewell (*still caring, standing on opposite sides of a line*); **Yuusha** keeping her flask empty; **Yuuri & Yuunagi** tending a winter potted sage slip; **Langley** closing her notebook with dry, fond honesty.
- **Emotional Progression / Character Dev:** Sober maturity, unresolved ache, grounded resolve — *the Academy dream is over, and the real work has begun.*
- **Clues / Attention Details:** **Book I closes cleanly:** civilians safe inside Oren, Halstane invasion delayed until **spring thaw Y823**, immediate conspiracy exposed. Distant snow settles on the banners — leaving *The Broken Crown* wide open naturally, **zero cheap cliffhanger!**
- **Ease Out:** One silent lantern lit across the basalt terrace while snow dusts the twenty iron crests still stitched beneath the **Zeryuz banner**.
- **Contribution / Scale:** Complete, resonant Volume I finale! **Substantial standard (`~3,400–3,800 words` · `~15–17 min`).**

---

## 8. Chapter-Specific Production Notes & Immersive Plan

### Scene Rhythm & Ensemble Spotlight Discipline (`R-06`)
Every single one of the **20 Royal Knights** receives **at least 2 meaningful spotlight beats** across Book I:
- *High-frequency POV/Anchor rotations:* Yuuna (`Ch. 2,3,6,13,15,19,27,31,32`), Yuuka (`Ch. 1,9,13,16,28,31,32`), Yuumi (`Ch. 4,10,17,22,28,30,31`), Langley (`Ch. 5,12,21,23,29,31`), Yuurei (`Ch. 12,18,22,26,29`), Ralph (`Ch. 15,17,21,27,31`).
- *Dedicated spotlight guarantees:* Yuuri (`Ch. 3,7,20,24,28,31`), Yuuki (`Ch. 6,8,14,31`), Yuura (`Ch. 4,11,20,23`), Yuusei (`Ch. 8,11,19,25`), Yuuko (`Ch. 5,10,19,23,29`), Yuume (`Ch. 7,16,20,29`), Yuusha (`Ch. 7,14,28,31`), Yuunagi (`Ch. 8,14,24,31`), Brenna (`Ch. 15,17,27,30,31`), Gideon (`Ch. 15,17,22,30,31`), Orin (`Ch. 3,9,19,25,30`), Nadia (`Ch. 4,14,21,27`), Tomas (`Ch. 3,14,19,24,27,31`), Mirabel (`Ch. 8,15,20,21,28,31`).
- **Rule of Scene Discipline:** Never crowd > 5–6 speaking characters into a dialogue scene unless clearly staged (e.g., Council Chamber Ch. 26 or Oath Ch. 17). Give absent characters brief natural mentions rather than forced cameos.

### Immersive Components & `COMPANION_DATA.json` Plan (For Pass 2 Only — Do Not Build Yet!)
- **Recommended `map.mode`:** `"world"` (Orestha continent canvas showing **5 kingdoms + Oren**, Sere River, King's Iron Road, Riftgate Pass, **Redford Crossing** unlocking progressively!). Optional `map.levels`: `"realm"` (`unlockChapter: 1`) + `"belvorn"` (3-terrace capital & Bastion College inset, `unlockChapter: 3`).
- **Recommended `guideConfig.codexCategories`:** `kingdoms` (*Kingdoms*), `institutions` (*Orders & Offices*), `ranks` (*Ranks & Law*), `locations` (*Regions*), `records` (*Public Records*). *(Zero `"secret"` or `"clue-truth"` categories!)*
- **Recommended `fablefold-*` Directives (Restrained, High-Impact):**
  - `fablefold-document`: Official *King's Banner Broadsheet* excerpts (Ch. 1, 23), *Renewal Decree* (Ch. 16), *Royal Dispatch 44* (Ch. 30) — **strictly JSON-validated, zero em dashes!**
  - `fablefold-diagram`: Tactical/logistics diagrams ONLY where they boost readability (Ch. 9 gorge exam, Ch. 13 command earthworks, Ch. 21 Redford/Oren crossing, Ch. 31 bridge standoff!).
  - `fablefold-scene`: Subtle mood/atmosphere markers (`dawn`, `rain`, `overcast`, `night`, `tension`, `cozy` for Ch. 14!, `thunderstorm` / `storm` for Ch. 31 sleet!).
- **Strict Spoiler Gate:** Every companion entry gated strictly by `unlockChapter` + progressive `updates`; **zero** data copied from `CLUE_LEDGER.md` or `FUTURE_EXPANSION_NOTES.md`.

---

## 9. Private Clue & Continuity Summary

*(Full ledgers live in [`CLUE_LEDGER.md`](./CLUE_LEDGER.md) and [`TIMELINE_LEDGER.md`](./TIMELINE_LEDGER.md).)*
- **10 tracked Clue/Attention entries** (`CLU-001` through `CLU-010`) separating: reader-known, character-known, withheld truth, red herring/partial truth (`CLU-006`, `CLU-010`), propaganda vs. ground reality matrix, and Book I resolved payoffs vs. Prequel/Book II intentional seeds (`CLU-001`, `CLU-004`, `CLU-008`, `CLU-009`).
- **Hard anti-teleportation transit math verified** (`T-01`, `T-02`, `T-03`).

---

## 10. Narrative, Scope & Technical Risks (Pass 1 Audit)

| Risk ID | Category | Issue Found | Severity | Resolution / Proposed Fix |
| :--- | :--- | :--- | :--- | :--- |
| **`R-01`** | Worldbuilding | Prompt phrasing ("powerful kingdom in its nation" + "nation containing several independent kingdoms") creates mild ambiguity between nation & continent. | Low | **Resolved in `UNIVERSE_BIBLE.md`:** **Orestha** = historic overarching realm/continent (`Y402 Compact`); 5 sovereign kingdoms operate independently inside it. |
| **`R-02`** | Worldbuilding | Magic level left open ("if it strengthens the setting"). | Low | **Proposed:** Strictly **zero active combat magic**; ceremonial *Oath-iron* metallurgy folklore only. Confirm in `UNRES-02`. |
| **`R-03`** | Institutional / Logic | **CRITICAL:** How do 20 newly inducted graduates fill the entire Royal Knight Order at once — AND how are **3 Supreme Knights** credibly chosen from fresh cadets? | **High** | **Resolved via Y812 Reorganization + Mixed Cohort (`13` cadets + `7` transfers incl. veterans aged 25–29!)** -> Option A (`Brenna`, `Gideon`, `Yuumi`) vs. Option B (`Brenna`, `Gideon`, `Ralph`). Flagged `UNRES-01`. |
| **`R-04`** | Technical / Naming | `L.A.N.G.L.E.Y.` contains periods — `src/lib/reader/blocks.ts` **rejects** speaker labels containing `.`! Plus `Verica` is a Sacred Timeline surname. | **High** | **Resolved:** Fully human **Langley Harren**; dialogue tags strictly `**Langley:**` or `**LANGLEY:**`. Confirm tag convention in `UNRES-03`. |
| **`R-05`** | Scope / Pacing | Ch. 2 (*Thirteen Different Roads*) introduces 13 distinct origins separately — even at ~4,800 words, average is ~370 words per vignette. | **Medium** | Mitigated via **5 geographic hub clusters** (~4,600–5,200 words) **OR** optional 33-chapter split (Ch. 2 & 3). Flagged `UNRES-05`. |
| **`R-06`** | Character Balance | 20 named Royal Knights + 14 supporting categories risks flattening secondary knights or losing quieter protagonists. | **Medium** | Mitigated by §8 Spotlight Matrix + scene discipline (max 5–6 speaking voices per ordinary scene). |
| **`R-07`** | Outline Flow | Ch. 16 introduces the 7 original knights as full cast members — cold-dropping 7 major characters halfway through a novel feels abrupt. | **Medium** | **Resolved cleanly:** Seed peer cadets (`Orin, Nadia, Tomas`) early in Ch. 3–14 & rumor/trial mentions of transfers (`Ralph, Brenna, Gideon, Mirabel`) in Ch. 8 & 15 so Ch. 16 elevates them seamlessly! |
| **`R-08`** | Outline Flow | King Frederick's daughter (**Princess Isolde**) wasn't explicitly placed in Ch. 1–17's summary lines. | **Medium** | **Resolved cleanly:** Seed Isolde observing Banner Day (Ch. 1) & visiting Bastion Archive (Ch. 12) prior to full palace debut (Ch. 18, 22, 26, 28, 32)! |
| **`R-09`** | Mystery / Spoiler | Risk of Ch. 29 revealing too much of Book II (Y812/Y817) OR leaving Book I's Redford pretext foggy. | **Medium** | **Resolved via `CLUE_LEDGER.md`:** Book I cleanly solves *Redford* (`CLU-003/005/006/007`); Prequel/Book II seeds stay honestly framed. |
| **`R-10`** | Readability | Fictional month names (*Thawmarch–Greyend*) may add slight cognitive load alongside kingdom/character names. | Low | Flagged `UNRES-04`: keep crisp seasonal names *or* swap to familiar Gregorian parity months (`March–February`). |
| **`R-11`** | Technical / Parser | `word_count` excludes fenced `fablefold-*` blocks; em/en dashes discouraged; JSON must parse cleanly without breaking Classic Mode. | Low | Built into Pass 2 technical checklist (§12) and Dual QA. |
| **`R-12`** | Repo Layout | Saga needs multi-volume continuity without creating empty premature folders in Pass 1. | Low | Live in `story-workspace/universes/the-zeryuz-kingdom-book-one/` (`series_or_universe_id: "zeryuz-kingdom"`); create sibling `UNIVERSE_CONTINUITY.md` only when Book II / Prequel begins. |
| **`R-13`** | Canon Lock | Original draft briefly wrote "12 Royal Council chairs" — subtle accidental echo of 12 protagonists! | Low | **Already corrected in Pass 1** to **11 voting Council seats**! |
| **`T-01`** | Chronology | Initial Ch. 19 rough window (13 days) was too tight for a 140-mi round trip. | Low | **Fixed in `TIMELINE_LEDGER.md`:** widened to **19 days** (`20 Mistwane – 8 Deepcold Y821`). |
| **`T-02/03`** | Chronology | Fast convergence of **Langley/Yuuko/Yuume** from Belvorn to Redford Crossing (`210 mi`) between Ch. 29 and Ch. 31. | **Medium** | **Verified:** Departure late `2 Ashleaf` at `30 mi/day` covers `210 mi` in **7 days**, arriving **`9 Ashleaf`** inside Ch. 31! |
| **`T-04`** | POV Rule | Deciding whether King Frederick / Gideon receive direct limited-POV scenes or stay observed through knights/Isolde. | Low | Recommend keeping **Frederick** observed only in Book I (preserves mystery/imposing weight; use **Isolde** + **Yuumi** inside Palace!). CD to confirm. |

---

## 11. Suggested Improvements (Optional — CD Retains Final Authority)

1. **Keep Ch. 2 as 5 Regional Clusters** (or authorize **33 chapters** splitting Ch. 2 into Part I *Heartland & Forge* + Part II *Coasts & Frontiers* so every protagonist gets ~700–850 un-rushed words!).
2. **Adopt `Option A` for Supreme Knight III (`Yuumi Ashcombe`)** — plants emotional tragedy of the future **Yuuna vs. Yuumi heavy-rain confrontation** from Ch. 17 onward rather than waiting until Book II.
3. **Authorize early Ch. 1 / Ch. 12 Isolde cameos** (`R-08`) and **Ch. 3–15 original-knight sightings** (`R-07`) so the full 20-member cast feels organic before Ch. 16.
4. **Decide Romance Policy (`UNRES-07`):** Default recommended = strictly platonic/deeply comradely & political focus in Book I (avoid crowding a 20-member academy-political novel), keeping optional slow-burn doors organically open for Books II–III only if earned.
5. **Confirm whether `Oath-iron` stays purely metallurgical** (`zero magic`) across the whole saga for cohesive military-political stakes.

---

## 12. Agreed Manuscript Scope, Reading Experience & Technical Checklist

### Scope Math & Reading-Time Distribution (Estimates Only — Never Hard Caps!)
- **Brief Target Range:** **`90,000–110,000 words`** (**`~6.0–9.2 hours`** at `200–250 wpm`).
- **Exact Sum of Planned Per-Chapter Ranges:** **`98,800–112,100 words`** (midpoint **`~105,450 words`** — centered squarely at the upper half of the brief target, leaving natural room for organic trimming or expansion without silent compression!).
- **Estimated Reading Time (Exact Sum):** **`~7.5–8.5 hours`** at Fablefold default `220 wpm` (midpoint **`~8.0 hrs` / `~479 min`**) · **`~6.6–9.3 hours`** across `200–250 wpm`.

| Chapter Band | Count | Chapters | Est. Words / Ch. | Est. Read Time / Ch. (`220 wpm`) | Exact Subtotal Words |
| :--- | :---: | :--- | :---: | :---: | :---: |
| **Extended Centerpieces** | **7** | Ch. `1, 2, 9, 16, 18, 26, 31` | `3,800–5,200` | `17–24 min` | `28,500–32,200` *(mid `30,350`)* |
| **Substantial Standard** | **17** | Ch. `3, 4, 5, 6, 7, 8, 11, 12, 13, 15, 17, 19, 20, 21, 23, 25, 32` | `3,000–3,800` | `14–17 min` | `53,500–60,300` *(mid `56,900`)* |
| **Compact / Focused** | **8** | Ch. `10, 14, 22, 24, 27, 28, 29, 30` | `2,000–2,500` | `9–11 min` | `16,800–19,600` *(mid `18,200`)* |
| **TOTAL (32 Chapters)** | **32** | **Act I (8) · Act II (8) · Act III (8) · Act IV (8)** | *Mean ~3,088–3,503* | *Mean ~14–16 min* | **`98,800–112,100`** *(mid `105,450`)* |

### Scope Alignment Audit (All 12 Part XIII Checks!)
1. **90k–110k word target compatible with 32 chapters?** **YES** — exact per-chapter sum (`98,800–112,100`, midpoint `~105,450`) aligns cleanly with `90,000–110,000` (with minor `+2.1k` upper tail — acceptable as planning guidance, never a hard cap!) and organic variation (`2,000` to `5,200` words).
2. **Adequate academy narrative space?** **YES** — **16 full chapters (50% of Book I!, exact band sum `51,700–58,500` words, midpoint `55,100`!)** dedicated to origins, training, failures, friendships, exams, Y812 shadow, ordinary warmth, and Final Selection! Zero compression.
3. **All 13 protagonists receive meaningful development?** **YES** — dedicated origin hubs, track evaluations, personal arcs, spotlight rotations (§8), and distinct roles in Ch. 31–32.
4. **7 original Royal Knights independently developed?** **YES** — equal dossier depth, mixed politics, early pre-Ch. 16 seeds (`R-07`), Ralph as major Book II bridge.
5. **Avoids prematurely resolving trilogy's central conflict?** **YES** — Book I resolves *Redford Crossing* & the *Academy/First Oath* arc while continental war, rebellion, and monarchy resolution remain intact for Vols. II–III.
6. **Political development grows alongside character development?** **YES** — progresses from tax slips (Ch. 1–2) -> biased history (Ch. 5, 12) -> regional tolls (Ch. 20–21) -> *Broadsheets* (Ch. 23) -> Council vote (Ch. 26) -> Dispatch 44 (Ch. 30–32).
7. **Military operations understandable?** **YES** — Shared Readability Rule enforced across Ch. 6, 9, 11, 13, 15, 19, 21, 31; pre-modern logistics & transit verified in `TIMELINE_LEDGER.md`.
8. **Coherent government institutions?** **YES** — Crown, 11-seat divided Council, Chancellor, Prime Minister, Lord Marshal, Regular Knights, 20 Royal Knights, 3 Supreme Knights, separate Crown Guard.
9. **King Frederick richly developed?** **YES** — former Royal Knight, scarred warrior-tactician, coherent tragic philosophy, zero cartoon evil.
10. **Neighboring kingdoms have independent identities?** **YES** — 5 distinct economies/cultures/internal fractures (`Meridal`, `Halstane`, `Veldar`, `Kessara` — *non-coalition bargain!* — + neutral `Oren`).
11. **Ending delivers genuine closure?** **YES** — Redford civilians safe, winter pretext thwarted until spring, emotional transformation earned, no cheap cliffhanger.
12. **Future continuation hooks avoid undermining Book I?** **YES** — confirmed vs. speculative notes strictly isolated in `FUTURE_EXPANSION_NOTES.md`.

**OVERALL AUDIT VERDICT:** **PASS — ALIGNED** *(with 8 minor Creative Director confirmation items listed in §13 / `CONTINUITY_RECORD.md` §4).*

### Pass 2 Technical Production Checklist *(Execute ONLY After Pass 2 Approval!)*
- [ ] Apply Pass 2 rulings (`UNRES-01`..`08`) to `STORY_METADATA.md` & modular bibles; generate clean `STORY_BIBLE.md` / `STORY_OUTLINE.md` / `PRODUCTION_LOG.md` pointers without duplicating existing records.
- [ ] Draft Ch. 1–32 sequentially into `chapters/01-*.md` .. `32-*.md` in batches (recommended: `Ch. 1–8`, `Ch. 9–16`, `Ch. 17–24`, `Ch. 25–32` — updating `TIMELINE_LEDGER.md`, `CONTINUITY_RECORD.md`, `CLUE_LEDGER.md` after every batch!).
- [ ] Enforce `src/lib/reader/blocks.ts` compliance (period-free speaker tags, zero raw HTML, zero `javascript:`/`data:` URLs, clean valid `fablefold-*` JSON, zero em/en dashes default).
- [ ] Generate spoiler-free `CHAPTER_SUMMARIES.json` (neutral narrator recap per chapter, zero future leaks) and chapter-gated `COMPANION_DATA.json` (verify `filterCompanionForChapter(data, N)` for `N = 1..32` — zero `CLUE_LEDGER.md` leakage!).
- [ ] Run Dual QA: **Continuity QA** + **Literary, Scope & Technical QA** (checking finished word count & reading experience vs. ~90k–110k plan, never silently compressing!).
- [ ] Run `npm run typecheck`, `npm run lint`, `npm test`, `npm run build` cleanly.
- [ ] Publish reader-facing fields only to Supabase per `PUBLISHING_GUIDELINES.md` (unless local-only requested) + readback & anon-RLS verification.
- [ ] Never edit `SACRED-TIMELINE` canon files or unrelated universes.

---

## 13. Long-Term Continuity, Franchise Plan & Outstanding Decisions

*(Full breakdown in [`FUTURE_EXPANSION_NOTES.md`](./FUTURE_EXPANSION_NOTES.md).)*

### Confirmed Commitments (`PLANNED DEVELOPMENT` — Not Authorized to Draft Yet)
- **Main Saga:** Vol. I *The First Oath* (current) -> Vol. II *The Broken Crown* (expansion, conspiracies, fragmented resistance + exiles, **Ralph**'s major role) -> Vol. III *The Last Banner* (international escalation, coalition diplomacy, Frederick's fate, messy reconstruction & decisive closure).
- **Standalone Historical Prequel:** *The Previous Generation* (Y812 Crisis, independent cast/arc, readable alone).
- **Signature Planned Scene:** **Yuuna vs. Yuumi confrontation in heavy rain** (Vol. II finale or Vol. III — *NOT* forced into Book I!).

### Speculative Opportunities (`SPECULATIVE OPPORTUNITY` — Not Canon Commitments)
Individual knight novellas · Neighboring-kingdom stories · Belvorn palace espionage · Regular Banner frontlines · Y796–Y802 Three-Border War · Post-conflict reconstruction.

### Outstanding Decisions Requiring Creative Director Review (Pass 2)
1. **`UNRES-01` (`R-03`):** **Supreme Knight III:** **Option A** (Yuumi Ashcombe appointed Ch. 17 alongside Brenna & Gideon) vs. **Option B** (3 veterans: Brenna, Gideon, Ralph; Yuumi promoted in Book II).
2. **`UNRES-02` (`R-02`):** **Magic Baseline:** Confirm strictly zero active magic (*Oath-iron* purely metallurgical/ceremonial).
3. **`UNRES-03` (`R-04`):** **`L.A.N.G.L.E.Y.` Human Name & Tag:** Confirm **Langley Harren** (with `L.A.N.G.L.E.Y.` as cipher/registry tag only; `**Langley:**` in prose).
4. **`UNRES-04` (`R-10`):** **Calendar Labels:** Keep fictional *Thawmarch–Greyend* vs. standard Gregorian parity months (`March–February`).
5. **`UNRES-05` (`R-05`):** **Ch. 2 Structure:** Keep 32 chapters (Ch. 2 = ~4,800–5,200w 5-hub tapestry) vs. split into **33 chapters** (Ch. 2A/2B).
6. **`UNRES-06`:** **Exact Prequel Crisis Anchor:** Confirm **Y812 HRC** (7 years pre-Book I) vs. shifting earlier (e.g., Y808–Y810).
7. **`UNRES-07`:** **Romance Policy:** Strictly platonic/comradely focus in Book I vs. permitting organic, secondary slow-burn threads.
8. **`UNRES-08` (`T-04` & `R-11`):** Confirm **POV restraint** (no direct King Frederick / Gideon POV in Book I, using Isolde/Yuumi/knights instead) + confirm **`COMPANION_DATA.json` & `fablefold-*` directive scope** for Pass 2.
