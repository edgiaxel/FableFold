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
- **Agreed Manuscript Scale:** `75,000–95,000` words (Option A approved; calibrated planning range **`81,800–95,000`** words; preferred planning center **`~89,850`** words; `~5.5–7.9 hours` across the full range and `~6.0–7.5 hours` at center at `200–250 wpm`, `~6.81 hours` at Fablefold's `220 wpm` estimator). Planning references only, never hard caps or permission to truncate developed scenes.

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
- **Dialogue Style:** `speaker-labeled` (approved in Pass 2; clean bold labels with **zero periods**, 1–5 words, max 48 characters, e.g., `**Yuuka:** "..."`, `**Langley:** "..."`, `**Kenji:** "..."`) matching `src/lib/reader/blocks.ts`. Keep Langley entirely human with zero robotic or system-message formatting.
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
  - **Scientific Closure Framing (Pass 2 Refinement 7):** Keep three evidentiary tiers strictly distinct: (1) **observed evidence** (measured hydrothermal drop, pressure telemetry, and acoustic quiescence from Jan 10 through Apr 12, 2045); (2) **supported scientific interpretation** (finite asymmetric pulse cycle matching prior historical logs); (3) **predicted future behavior** (strongly supported projection of multi-year low-flux quiescence **with stated uncertainty**, never claiming three months of monitoring literally guarantees multiple future years). The immediate regional threat (`FUKA-MI` and clutch) is conclusively resolved with zero portal-destroying weapon and zero sequel hook.
  - All thirteen principals and all six primary Jaeger pilots receive earned, proportionate conclusions.
  - Zero new primary antagonist introduced in Chapter 35 or 36.
  - Zero cliffhanger. Zero sequel pitch or advertisement.
