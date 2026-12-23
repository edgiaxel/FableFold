# Greg Production Prompt Templates (ChatGPT -> Greg · Two-Pass Workflow)

These copy-paste templates define the **Pass 1** (Production Planning & STOP), **`STORY-PRODUCTION-PLAN.md`** schema, and **Pass 2** (Review Outcome & Execution Authorization) contracts between **ChatGPT** (Creative Director) and **Greg** (Production Agent).

Rules live once in their authoritative files—**do not paste duplicate walls of guideline text into individual prompts**. Reference the exact docs instead:
- Framework index: [`README.md`](./README.md)
- Layer 1 Universal: [`UNIVERSAL_STORYTELLING_STANDARDS.md`](./UNIVERSAL_STORYTELLING_STANDARDS.md) · [`WRITING_STANDARDS.md`](./WRITING_STANDARDS.md) · [`CHARACTER_DESIGN_GUIDELINES.md`](./CHARACTER_DESIGN_GUIDELINES.md) · [`CONTINUITY_RULES.md`](./CONTINUITY_RULES.md)
- Layer 2 Genres: [`genres/README.md`](./genres/README.md) (+ only the declared primary/secondary genre files)
- Ledgers & Tech: [`CLUE_AND_CONTINUITY_LEDGER_TEMPLATE.md`](./CLUE_AND_CONTINUITY_LEDGER_TEMPLATE.md) · [`IMMERSIVE_COMPONENTS.md`](./IMMERSIVE_COMPONENTS.md) · [`PUBLISHING_GUIDELINES.md`](./PUBLISHING_GUIDELINES.md) · [`CANON_TIMELINE_UPDATE_PROTOCOL.md`](./CANON_TIMELINE_UPDATE_PROTOCOL.md)

---

## 1. PASS 1 — Greg Production-Planning Prompt Template

*ChatGPT fills every `<...>` section completely before delivering this prompt. Do not leave major creative decisions blank for Greg to invent.*

```markdown
# FABLEFOLD — PASS 1 PRODUCTION-PLANNING BRIEF (STOP BEFORE DRAFTING)

## ASSIGNMENT
You are **Greg**, Fablefold's repository auditor, production planner, and manuscript engineer.
This is **Pass 1 (Stage 3: Production Planning)**.

- **DO** inspect the repository, canon/continuity references, and supplied Creative Director Blueprint.
- **DO** validate feasibility, **scope-vs-outline alignment**, chronology, continuity, Story Expansion Plan, cast configuration, and outline completeness.
- **DO** save `story-workspace/universes/<story-slug>/STORY-PRODUCTION-PLAN.md`.
- **DO NOT** draft manuscript chapters, invent replacement plot arcs, silently compress the agreed scope, modify existing stories or canon packs, or publish anything in Pass 1.
- **STOP** immediately after saving the plan and return a **spoiler-free status report**.

---

## 1. STORY METADATA, SCOPE & LAYER SELECTION
- **Working Title:** <title>
- **Target Slug:** <lowercase-kebab-case>
- **Primary Genre:** <genre> -> Load `story-workspace/production-guidelines/genres/<FILE>.md`
- **Secondary Genre(s):** <none | genre(s)> -> Load matching file(s)
- **Slice of Life Mode (if applicable):** <daily-chronicle | narrative | combined | n/a>
- **Continuity Category:** <SACRED-TIMELINE | AU>
- **Story Classification:** <main-canon | existing-au (parent slug) | new-au | standalone-no-continuation>
- **Story Expansion Plan:** <1: standalone | 2: standalone-with-potential | 3: first-installment | 4: series-installment | 5: shared-universe | 6: multi-season-campaign>
- **Series / Shared Universe ID (if applicable):** <none | universe-or-series-slug>
- **Canon Pack(s):** <["yuu-household"] | other | []>
- **Langley Verica Form (`langley_form`):** <droid | human-au | omitted | not-applicable>
- **POV & Tense / Dialogue Style:** <e.g., third-person limited, past tense / speaker-labeled | literary-prose | mixed>
- **Writing Style & Tone:** <declared Layer 3 prose voice, atmosphere, vocabulary notes>
- **Agreed Narrative Scale & Reading Experience (Guidance — No Hard Caps):**
  - **Narrative Scale:** <short-story | extended-short-story | novella | standard-novel | long-form-novel | multi-part-novel | multi-season | multi-campaign | ongoing-universe>
  - **Estimated Manuscript Word Count:** <approx range, e.g., ~60,000–75,000 words>
  - **Estimated Total Reading Time:** <approx at ~200–250 wpm, e.g., ~4–6.25 hours>
  - **Planned Chapter Count & Arc/Act Structure:** <e.g., 22 chapters across 3 acts>
  - **Expected Chapter-Length Variation:** <approximate distribution, noting which chapters run extended vs. compact/transitional>
  - **Intended Reading Experience:** <density, breathing room between major events, chapter feel>
- **Immersive Components / Story Guide:** <enabled + map mode & custom categories | minimal | none>
- **Spoiler-Blind Reader:** YES (do not expose plot/plan details in user-facing output)

---

## 2. CREATIVE DIRECTOR BLUEPRINT (AUTHORITATIVE — PRESERVE)
- **Premise & Narrative Intention:** <complete premise, what the story is about, reader promise>
- **Setting, Worldbuilding & Fictional Systems:** <locations, cultures, rules, tech/magic/period facts, fact-vs-fiction notes>
- **Timeline & Chronology Anchor:** <exact start/end date(s), day of week, calendar, historical context>
- **Character & Relationship Configuration (Retained / Modified / Discarded):**
  - <list cast members, roles, motivations, arcs, relationships, surnames/histories retained, modified, or discarded; confirm zero Axel self-insert and no forced 12/13 plot mechanics>
- **Central & Secondary Conflicts / Stakes:** <conflicts, opposition, stakes, Independent Threat details if relevant>
- **Plot Structure, Climax & Closure Direction:** <structure, turning points, intended climax, consequences, ending, and degree of narrative closure>
- **Private Clues & Reader Attention Details (Production-Only):** <initial clue ledger entries, hidden truths, red herrings, knowledge asymmetry, payoff timing>
- **Long-Term Continuity & Expansion Direction (Production-Only — Keep Strictly Separated):**
  - **Confirmed Continuation Plans:** <none | explicitly planned sequel / prequel / trilogy / seasons / campaigns / spin-offs + dependencies>
  - **Potential Future Opportunities (Speculative — Not Canon):** <none | organizations, secondary characters, historical events, locations, or unresolved threads that could inspire future stories without binding canon>
  - **Required Continuity Records to Consult / Maintain:** <e.g., `CLUE_LEDGER.md`, `CONTINUITY.md`, `SACRED-TIMELINE` handoff/ledgers, parent AU docs, optional `UNIVERSE_CONTINUITY.md`>
- **Explicit Constraints & Must-Avoids:** <user/creative-director rules>

---

## 3. MANDATORY CHAPTER-BY-CHAPTER OUTLINE
*(Repeat for every planned chapter. Do not leave major beats blank.)*

### Chapter <N>: <Working Title>
- **Date / Day / Time Window / Location(s):** <...>
- **Characters Involved:** <...>
- **Chapter Purpose:** <...>
- **Opening Situation (`Ease In`):** <...>
- **Important Scenes & Progression (`Develop`):** <include whether multiple scenes or narrative threads coexist>
- **Key Character Interactions:** <...>
- **Plot Developments:** <...>
- **Exposition / Worldbuilding:** <...>
- **Emotional Progression & Reactions:** <...>
- **Clues / Reader Attention Details:** <...>
- **Character Development:** <...>
- **Ending & Transition (`Ease Out`):** <...>
- **Contribution to Larger Story:** <...>
- **Relative Length, Narrative Space & Reading-Time Guidance (Not a Cap):** <e.g., compact transitional (~10–15 min) | full standard chapter | extended centerpiece with multiple threads (~30–40 min)>

---

## 4. REQUIRED INSPECTION & DELIVERABLE
1. Read:
   - `story-workspace/production-guidelines/README.md`
   - `story-workspace/production-guidelines/UNIVERSAL_STORYTELLING_STANDARDS.md`
   - `story-workspace/production-guidelines/WRITING_STANDARDS.md`
   - `story-workspace/production-guidelines/CHARACTER_DESIGN_GUIDELINES.md`
   - `story-workspace/production-guidelines/CONTINUITY_RULES.md`
   - `story-workspace/production-guidelines/CLUE_AND_CONTINUITY_LEDGER_TEMPLATE.md`
   - `story-workspace/production-guidelines/IMMERSIVE_COMPONENTS.md`
   - `story-workspace/production-guidelines/PUBLISHING_GUIDELINES.md`
   - Only the applicable file(s) in `story-workspace/production-guidelines/genres/`
   - `src/lib/reader/blocks.ts` and `src/lib/reader/companion.ts`
   - For `SACRED-TIMELINE`: `CURRENT-TIMELINE-HANDOFF.md`, `MASTER_EVENT_LEDGER.md`, `CHARACTER_LIFECOURSE_REGISTER.md`, and `REAL_WORLD_HISTORICAL_REFERENCES.md`
   - For sequels, series, or shared universes: relevant prior universe `CONTINUITY.md`, `CLUE_LEDGER.md`, and any shared `UNIVERSE_CONTINUITY.md`
2. Audit the supplied blueprint against repository rules, canon, chronology, ages/academic dates, character configs, worldbuilding consistency, clue logic, Story Expansion Plan, and technical requirements.
3. **Audit scope-vs-outline alignment:** verify whether the actual chapter count, scene density, and planned chapter-length distribution match the agreed narrative scale and reading experience. Flag immediately if the outline appears too small, over-compressed, or unnecessarily inflated before execution.
4. Flag any contradictions, missing details, scope mismatches, or risks explicitly rather than silently overriding the Creative Director's decisions.
5. Write `story-workspace/universes/<story-slug>/STORY-PRODUCTION-PLAN.md` containing **all 13 required sections** from §2 of `STORY_PRODUCTION_PROMPT_TEMPLATE.md`.
6. **STOP.** Return only a spoiler-free status report confirming:
   - Workspace/canon/continuity-record inspection complete
   - Exact saved file path for `STORY-PRODUCTION-PLAN.md`
   - Chapter-by-chapter plan, scope-vs-outline alignment check, & technical audit complete
   - Any non-spoiling technical blockers, scope mismatches, or count of open review flags
   - Explicit confirmation that manuscript drafting has NOT started
```

---

## 2. Required Schema for `STORY-PRODUCTION-PLAN.md`

Greg must include all 13 sections cleanly:
1. **Story Metadata** (title, slug, statuses, POV/tense, dialogue style, style notes)
2. **Applicable Genre Standards** (primary, secondary, `Slice of Life` mode if applicable, loaded Layer 2 module paths, shared readability notes if relevant)
3. **Canon, Continuity & Story Expansion Classification** (`SACRED-TIMELINE` / `existing-au` / `new-au` / `standalone-no-continuation`, Story Expansion Plan 1–6, series/universe ID if any, canon packs, isolation checks, Axel exclusion check)
4. **Setting & Timeline** (geography, dates/day-of-week anchor, ages/school stages if `SACRED-TIMELINE`, draft Timeline Ledger overview)
5. **Character & Relationship Configuration** (retained / modified / discarded table, `langley_form`, pronouns, arcs, supporting cast, confirmation of zero forced 12/13 plot mechanics)
6. **Worldbuilding Requirements** (rules, systems, period/technical facts, fact-vs-fiction separation, `UNRESOLVED` boundaries respected)
7. **Supplied Chapter-by-Chapter Outline** (preserved intact from Creative Director Blueprint)
8. **Chapter-Specific Production Notes** (execution guidance, `Ease In -> Develop -> Ease Out` rhythm, multi-scene/multi-thread handling, transitions, scene directives / `COMPANION_DATA.json` unlock plan if used)
9. **Important Clues & Continuity Details** (draft private Clue / Reader Attention Details Ledger schema & knowledge asymmetry tracking)
10. **Narrative, Scope & Technical Risks** (contradictions, canon conflicts, **scope-vs-outline mismatches**, compression/bloat risks, jargon-density risks, pacing bottlenecks, abrupt cuts, missing facts, parser/companion risks)
11. **Suggested Improvements** (targeted, optional refinements preserving the Creative Director's central premise, agreed scope, plot, arcs, revelations, and ending)
12. **Agreed Manuscript Scope & Reading Experience Plan** (narrative scale, estimated total word count, estimated total reading time at ~200–250 wpm, planned chapter count, arcs/acts, approximate chapter-length distribution, per-chapter reading-time/space expectations, and explicit scope-vs-outline alignment verdict — explicitly planning references, **not** hard caps)
13. **Long-Term Continuity & Franchise Plan** (standalone closure confirmation; **Confirmed Continuation Plans** strictly separated from **Potential Future Opportunities**; dependencies, canon facts future installments must preserve, and continuity records to maintain — or `None — standalone story`)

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
