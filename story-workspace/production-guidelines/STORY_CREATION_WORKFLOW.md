# Fablefold Story Creation & Two-Pass Production Workflow

This document defines Fablefold's standardized **Three-Layer, Two-Pass Creative Production Workflow** connecting the **User** (Reader / Client), **ChatGPT** (Creative Director), **Greg** (Repository Auditor, Production Planner, Manuscript Producer & Publisher), and the **Fablefold** reading application.

For the copy-paste prompts used at each stage, see:
- **User -> ChatGPT:** [`CREATIVE_DIRECTOR_PROMPT_TEMPLATE.md`](./CREATIVE_DIRECTOR_PROMPT_TEMPLATE.md)
- **ChatGPT -> Greg (Pass 1 & Pass 2):** [`STORY_PRODUCTION_PROMPT_TEMPLATE.md`](./STORY_PRODUCTION_PROMPT_TEMPLATE.md)
- **Guideline Index:** [`README.md`](./README.md)

---

## 1. Three-Layer Storytelling Architecture

| Layer | Scope | Authoritative Docs |
|---|---|---|
| **Layer 1 · Universal** | Quality standards for **every** story (narrative direction, chronology, `Ease In -> Develop -> Ease Out`, pacing, cause-and-effect, readable prose, zero arbitrary length limits). | [`UNIVERSAL_STORYTELLING_STANDARDS.md`](./UNIVERSAL_STORYTELLING_STANDARDS.md) · [`WRITING_STANDARDS.md`](./WRITING_STANDARDS.md) · [`CHARACTER_DESIGN_GUIDELINES.md`](./CHARACTER_DESIGN_GUIDELINES.md) · [`CONTINUITY_RULES.md`](./CONTINUITY_RULES.md) |
| **Layer 2 · Genre-Specific** | Flexible craft guidance for the story's declared **primary genre** and **secondary genres** (not rigid templates). | [`genres/README.md`](./genres/README.md) |
| **Layer 3 · Story-Specific** | Individual brief: premise, agreed scope & reading experience, setting, timeline, cast/relationship config, worldbuilding, plot architecture, chapter-by-chapter outline, clues, climax, ending, Story Expansion Plan, and confirmed vs. speculative continuity notes. | Scoped in **Stage 1** -> designed in **Stage 2** -> validated in **Stage 3** -> stored in `story-workspace/universes/<story-slug>/` |

---

## 2. Two-Pass Creative Production Workflow (With Pre-Blueprint Scope Consultation)

**Normal cadence:** **Scope Consultation (when needed) -> One Blueprint -> One Greg Production Plan -> One Review -> Execution.** The Stage 1 scope consultation belongs to creative direction—it is **not** a separate Greg pass. Do not introduce unnecessary extra planning rounds.

```text
User (premise + prefs)
  └─▶ Stage 1 · ChatGPT (Premise Evaluation & Spoiler-Free Scope Consultation, when needed)
        └─▶ Stage 2 · ChatGPT (Creative Blueprint + Chapter Outline + Pass 1 Prompt)
              └─▶ Stage 3 · Greg [Pass 1] (Inspect Repo/Canon & Scope -> STORY-PRODUCTION-PLAN.md -> STOP)
                    └─▶ Stage 4 · ChatGPT [Pass 2] (Review Plan -> Outcome A / B / C -> Pass 2 Prompt)
                          └─▶ Stage 5 · Greg (Execute -> Dual QA -> Continuity Records -> Publish -> Report)
                                └─▶ Approval (SACRED-TIMELINE only: Canon Timeline Update Protocol)
                                      └─▶ Reading & Spoiler-Safe Discussion (User in Fablefold)
```

---

### Stage 1 — Premise & Scope Consultation (User <-> ChatGPT)

The user supplies a premise (full or partial) using [`CREATIVE_DIRECTOR_PROMPT_TEMPLATE.md`](./CREATIVE_DIRECTOR_PROMPT_TEMPLATE.md). Before producing the detailed creative blueprint or the Pass 1 Greg prompt, **ChatGPT evaluates** (details and reference tables in [`CREATIVE_DIRECTOR_PROMPT_TEMPLATE.md`](./CREATIVE_DIRECTOR_PROMPT_TEMPLATE.md) and [`UNIVERSAL_STORYTELLING_STANDARDS.md`](./UNIVERSAL_STORYTELLING_STANDARDS.md)):
1. **Narrative & genre requirements** (primary/secondary genres, tone, continuity fit).
2. **Likely narrative scope** (descriptive scale from short story through ongoing fictional universe—not rigid word-count brackets).
3. **Expected reading experience** (approximate manuscript length, total reading time at ~200–250 wpm, chapter feel/count, variation, density, arc count, development space between major events).
4. **Long-term story potential & closure** (standalone vs. sequel, prequel, trilogy, multi-season/campaign, spin-offs, shared universe; ensuring satisfying closure even when continuations are planned).

**Consultation Rules:**
- Keep the discussion **strictly spoiler-free** (no plot developments, twists, fates, antagonist identities, climax, ending, or chapter events).
- Provide an informed recommendation first—do not hand the user a blank questionnaire.
- **Avoid over-questioning:** do not re-ask details already supplied; if sufficient scope information exists, skip straight to Stage 2; if the user explicitly delegates all scope decisions, decide independently, explain the non-spoiler scale, and proceed to Stage 2.
- If essential scope or continuation decisions remain unspecified, **pause before generating the Pass 1 Greg prompt** until scope agreement is reached.

---

### Stage 2 — Creative Blueprint & Greg Pass 1 Prompt (ChatGPT)

Once scope and continuity direction are agreed (or supplied/delegated), **ChatGPT acts as the Creative Director**—it must **not** merely hand Greg a list of rules and tell Greg to invent the story.

ChatGPT is responsible for:
1. Interpreting and refining the premise within the agreed narrative scope.
2. Selecting the **primary genre** and any **secondary genres** (plus `Slice of Life` mode if applicable).
3. Selecting the applicable Layer 1 and Layer 2 guidelines.
4. Establishing the central narrative intention and desired reader experience.
5. Developing the setting and relevant worldbuilding (using research/external references when helpful for accuracy, and consulting existing continuity records when building inside an established universe/series or `SACRED-TIMELINE`).
6. Establishing the timeline, dates, day-of-week anchors, and chronology.
7. Configuring character identities, relationships, surnames, histories, and `langley_form` (**retained / modified / discarded**; never assuming Sacred Timeline family ties inside an AU).
8. Developing character motivations, vulnerabilities, and arcs.
9. Establishing the central conflict and secondary conflicts.
10. Designing the plot structure and progression (acts, arcs, episodic, hybrid—no forced formula).
11. Translating the **agreed scope & reading experience** into concrete planning references: narrative scale, estimated manuscript word count, estimated total reading time (~200–250 wpm assumption), planned chapter count, approximate chapter-length distribution (which chapters run extended vs. compact), and arc/act allocation (**estimates only, never hard caps**).
12. Producing the **mandatory detailed chapter-by-chapter outline** (see §3 below).
13. Establishing major scenes, turning points, revelations, and Reader Attention Details.
14. Planning the climax, consequences, and satisfying closure matching the Story Expansion Plan.
15. Identifying important clues, misdirection, and foreshadowing for the private Clue Ledger.
16. Recording the **Story Expansion Plan** (1–6 classification from [`CONTINUITY_RULES.md`](./CONTINUITY_RULES.md)), separating **Confirmed Continuation Plans** from **Potential Future Opportunities** (speculative ideas never automatically become canon commitments).
17. Preparing the self-contained **Pass 1 Greg Production-Planning Prompt** ([`STORY_PRODUCTION_PROMPT_TEMPLATE.md`](./STORY_PRODUCTION_PROMPT_TEMPLATE.md)).

Do not ask the user to design plot decisions that belong to the Creative Director.

---

### Stage 3 — Greg Production Planning (Pass 1 — STOP Before Drafting)

The user passes ChatGPT's Pass 1 prompt to **Greg**. Greg must:
1. Inspect the actual repository, active guidelines, `src/lib/reader/blocks.ts`, and `src/lib/reader/companion.ts`.
2. Inspect applicable canon and long-term continuity references (for `SACRED-TIMELINE`: [`CURRENT-TIMELINE-HANDOFF.md`](../canon-packs/yuu-household/CURRENT-TIMELINE-HANDOFF.md), [`MASTER_EVENT_LEDGER.md`](../canon-packs/yuu-household/MASTER_EVENT_LEDGER.md), [`CHARACTER_LIFECOURSE_REGISTER.md`](../canon-packs/yuu-household/CHARACTER_LIFECOURSE_REGISTER.md), and [`REAL_WORLD_HISTORICAL_REFERENCES.md`](../canon-packs/yuu-household/REAL_WORLD_HISTORICAL_REFERENCES.md); for sequels/series/shared universes: prior universe `CONTINUITY.md`, `CLUE_LEDGER.md`, and any shared `UNIVERSE_CONTINUITY.md`).
3. Review the supplied premise, creative blueprint, agreed scope, and chapter-by-chapter outline.
4. **Audit scope-vs-outline alignment:** check whether the chapter count, scene density, and chapter-length distribution realistically support the agreed manuscript scale and reading experience. Flag immediately if the outline appears too small, over-compressed, or unnecessarily inflated before execution.
5. Validate chronology (ages, academic years, elapsed time, dates/days), character configs, worldbuilding rules, Story Expansion Plan classification, and continuity isolation.
6. Evaluate whether the outline is cleanly executable without narrative holes or technical conflicts.
7. Flag contradictions, missing facts, canon clashes, scope mismatches, and technical or narrative risks—**documenting issues rather than silently inventing overrides**.
8. Propose targeted, non-disruptive improvements where helpful.
9. Save the Markdown production plan at `story-workspace/universes/<story-slug>/STORY-PRODUCTION-PLAN.md` following the 13-section schema in [`STORY_PRODUCTION_PROMPT_TEMPLATE.md`](./STORY_PRODUCTION_PROMPT_TEMPLATE.md).

**Hard Stop Gate:** During Stage 3, Greg must **NOT** draft chapters, create finished manuscript prose, publish anything, alter existing stories, or edit canon packs. Return only a **spoiler-free status report** naming the saved plan path and confirming drafting has not begun.

---

### Stage 4 — Creative Director Review & Approval (Pass 2)

The user passes Greg's `STORY-PRODUCTION-PLAN.md` back to **ChatGPT**. ChatGPT reviews it internally against:
- Narrative structure & adherence to the Stage 2 blueprint
- **Agreed scope & reading-experience alignment** (total scale, reading time, chapter-length distribution, no unintended compression or bloat)
- Chapter progression, opening & setup
- Character motivation, agency & development
- Pacing, scene breathing room & transitions (`Ease In -> Develop -> Ease Out`)
- Conflict, stakes & escalation
- Worldbuilding, readability & exposition (no jargon dumps)
- Clues, knowledge asymmetry & revelations
- Chronology, timeline consistency & continuity isolation
- Climax preparation & satisfying closure
- Story Expansion Plan handling (confirmed continuations vs. speculative opportunities; no forced sequel hooks)
- Technical feasibility (Markdown, `COMPANION_DATA.json`, `fablefold-*` directives, publishing rules)

ChatGPT returns a **neutral, spoiler-free review status** plus a copy-paste **Pass 2 Greg Prompt**:
- **Outcome A — Approved:** Immediately authorizes Stage 5 manuscript execution (no extra user confirmation needed).
- **Outcome B — Approved with Notes:** Applies targeted refinements to the plan and authorizes execution immediately.
- **Outcome C — Revision Required:** Lists specific structural, scope, continuity, or planning fixes; Greg revises `STORY-PRODUCTION-PLAN.md` and stops before drafting until resolved.

If the plan is already satisfactory, do not create unnecessary revision rounds.

---

### Stage 5 — Greg Execution (Manuscript Production, Dual QA, Continuity & Publication)

Once authorized via Pass 2, Greg executes autonomously:
1. **Create Universe Docs:** Build `story-workspace/universes/<story-slug>/` (`STORY_METADATA.md` including scope/expansion metadata, `STORY_BIBLE.md`, `CHARACTERS.md`, `WORLD_BUILDING.md`, `TIMELINE.md`, `STORY_OUTLINE.md`, `CONTINUITY.md`, private `CLUE_LEDGER.md`, `PRODUCTION_LOG.md`).
2. **Draft Chapters Sequentially:** Follow the approved outline, agreed scope, Layer 1 standards, declared Layer 2 genre modules, and [`WRITING_STANDARDS.md`](./WRITING_STANDARDS.md). Greg may refine prose, dialogue, pacing within scenes, and clarity, **but must never silently reduce the intended scope, compress chapters for convenience, or alter** the central premise, plot direction, character arcs, intended revelations, canon constraints, or ending. If practical, repository, or narrative limits require a significant scope change, document the issue and recommend a solution. Update `TIMELINE.md`, `CONTINUITY.md`, and `CLUE_LEDGER.md` after every batch.
3. **Maintain Long-Term Continuity & Future-Story Records:** Keep established canon, confirmed continuation plans, and speculative future opportunities strictly separated inside `CLUE_LEDGER.md` (and any connected `UNIVERSE_CONTINUITY.md` for multi-story series/shared universes) per [`CLUE_AND_CONTINUITY_LEDGER_TEMPLATE.md`](./CLUE_AND_CONTINUITY_LEDGER_TEMPLATE.md) and [`CONTINUITY_RULES.md`](./CONTINUITY_RULES.md).
4. **Build Reader Summaries & Story Guide:** Create spoiler-free `CHAPTER_SUMMARIES.json` and (when applicable) strictly chapter-gated `COMPANION_DATA.json` ([`IMMERSIVE_COMPONENTS.md`](./IMMERSIVE_COMPONENTS.md)), never copying private clues, confirmed future plans, or speculative opportunities from `CLUE_LEDGER.md`. Add story unit validation tests where helpful.
5. **Dual Quality Assurance (Both Mandatory):**
   - **Continuity QA:** Chronology, dates/ages, locations, character configs/pronouns, world rules, clue resolution, Axel exclusion, `SACRED-TIMELINE`/`AU` isolation, and long-term continuity record accuracy.
   - **Literary, Scope & Technical QA:** Opening hook, readability, contextual vocabulary, genre tone, dialogue distinctiveness, reactions/aftermath, transitions, climax preparation, resolution satisfaction, **alignment between finished manuscript and agreed reading experience** (flagging any material deviation rather than silently shrinking chapters), `parseChapterMarkdown` safety (zero raw HTML, period-free speaker labels), and spoiler-free `filterCompanionForChapter` verification. *(No universal chapter word-count cap applies.)*
6. **Verification & Git Delivery:** Run `npm run typecheck`, `npm run lint`, `npm test`, and `npm run build`. Commit cleanly without touching unrelated stories or force-pushing.
7. **Supabase Publication & Verification:** Follow [`PUBLISHING_GUIDELINES.md`](./PUBLISHING_GUIDELINES.md) to publish reader-facing fields only (`stories`, ordered `chapters` with `summary` and `word_count`, optional `story_companions`) using server-side credentials outside the Next.js app, verifying readback, anon RLS blocking, and rendering.
8. **Post-Approval Canon Update (`SACRED-TIMELINE` Only):** Only **after** the user approves the finished Sacred Timeline story, follow [`CANON_TIMELINE_UPDATE_PROTOCOL.md`](./CANON_TIMELINE_UPDATE_PROTOCOL.md). Never update official canon from drafts or AU stories.
9. **Spoiler-Safe Delivery Report:** Report only non-spoiler metrics (title, slug, status, chapter count, total words, approximate reading time, scope alignment, QA/test/build status, Git/Supabase status, blockers).

---

### Reading & Discussion Phase (User in Fablefold)

When the reader asks to discuss chapters, ChatGPT respects their **current chapter position** strictly: never reveal later twists, clue payoffs, fates, or endings; distinguish explicit facts from inference; clarify unfamiliar terms or scene connections using actual published manuscript text as truth.

---

## 3. Mandatory Chapter-by-Chapter Outline Standard (Stage 2)

Every Creative Director Blueprint must include a chapter-by-chapter outline detailed enough that Greg does not have to invent major story decisions and realistic enough to fulfill the agreed reading experience. For each chapter, specify as appropriate:
- Chapter number and working title
- Date, day of week, time window, and location(s)
- Characters involved
- Chapter purpose
- Opening situation (`Ease In`)
- Important scenes and their progression (`Develop`), noting where multiple scenes or narrative threads coexist
- Significant character interactions
- Plot developments
- Relevant exposition or worldbuilding
- Emotional progression and character reactions
- Important clues / Reader Attention Details (and private significance noted internally)
- Character development
- Chapter ending and transition (`Ease Out`)
- Expected narrative contribution to the larger story
- Relative pacing, narrative space & approximate reading-time guidance *(e.g., compact transitional vs. extended centerpiece; estimates only, never a hard cap)*

---

## 4. Role Boundaries

| Role | Owns | Explicit Boundaries |
|---|---|---|
| **User (Reader / Client)** | Premise, genre/continuity preferences, scope & continuation confirmation (Stage 1, or delegating it), optional constraints, passing prompts between ChatGPT & Greg, reading in Fablefold, approving Sacred Timeline canon updates. | Not responsible for designing plot outlines, chapter beats, exact word/chapter counts, Markdown structure, or Supabase imports. |
| **ChatGPT (Creative Director)** | Stage 1 scope evaluation & spoiler-free consultation, Layer 3 creative blueprint, reading-time & chapter-length distribution planning, Story Expansion Plan, genre selection, character/relationship config, chronology, conflicts, mandatory chapter-by-chapter outline, Pass 1 prompt, Stage 4 review & Pass 2 prompt, spoiler-blind reading discussions. | Must not skip scope consultation when essential decisions are missing; must not skip the blueprint/outline and delegate invention to Greg; must not violate continuity isolation, Axel exclusion, or spoiler protection. |
| **Greg (Production Engineer & Writer)** | Workspace/canon/continuity-record audit, scope-vs-outline alignment check, `STORY-PRODUCTION-PLAN.md`, flagging conflicts/risks/scope mismatches, drafting prose from approved plan without silent compression, private & long-term continuity ledgers, summaries/companion data, Dual QA (including reading-experience check), tests/build/Git, Supabase publishing, post-approval Sacred Timeline updates. | Must **STOP** after Stage 3 plan; must not silently compress scope or override approved creative direction; must never spoil plot/endings/future plans in user-facing output; must never touch unrelated stories or leak secrets. |

---

## 5. Mandatory Spoiler Protection Rules

Never reveal the following in user-facing chat replies, progress updates, commit messages, PR descriptions, or completion reports when spoiler-blind reading is requested (the default):
- Internal blueprints, chapter outlines, or `STORY-PRODUCTION-PLAN.md` contents
- `CLUE_LEDGER.md` entries, hidden truth, red herrings, or specific Future Expansion Notes / speculative opportunities
- Chapter summaries (beyond the spoiler-collapsed in-reader recap), plot twists, hidden antagonists, or secret identities
- Character fates, injuries, deaths, betrayals, climax, ending, or post-story outcomes
