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
| **Layer 3 · Story-Specific** | Individual brief: premise, setting, timeline, cast/relationship config, worldbuilding, plot architecture, chapter-by-chapter outline, clues, climax, ending, and optional continuity seeds. | Created in **Stage 1** below -> validated in **Stage 2** -> stored in `story-workspace/universes/<story-slug>/` |

---

## 2. Two-Pass Creative Production Workflow

**Normal cadence:** **One Blueprint -> One Production Plan -> One Review -> Execution.** Do not introduce unnecessary extra planning rounds.

```text
User (premise + prefs)
  └─▶ Stage 1 · ChatGPT (Creative Director Blueprint + Mandatory Chapter Outline + Pass 1 Prompt)
        └─▶ Stage 2 · Greg (Inspect Repo/Canon -> Write STORY-PRODUCTION-PLAN.md -> STOP)
              └─▶ Stage 3 · ChatGPT (Review Plan -> Outcome A / B / C -> Pass 2 Prompt)
                    └─▶ Execution · Greg (Draft -> Dual QA -> Publish -> Spoiler-Safe Report)
                          └─▶ Approval (SACRED-TIMELINE only: Canon Timeline Update Protocol)
                                └─▶ Reading & Spoiler-Safe Discussion (User in Fablefold)
```

---

### Stage 1 — Creative Director Blueprint (User -> ChatGPT)

The user supplies a premise (full or partial) using [`CREATIVE_DIRECTOR_PROMPT_TEMPLATE.md`](./CREATIVE_DIRECTOR_PROMPT_TEMPLATE.md). **ChatGPT acts as the Creative Director**—it must **not** merely hand Greg a list of rules and tell Greg to invent the story.

ChatGPT is responsible for:
1. Interpreting and refining the premise.
2. Selecting the **primary genre** and any **secondary genres** (plus `Slice of Life` mode if applicable).
3. Selecting the applicable Layer 1 and Layer 2 guidelines.
4. Establishing the central narrative intention and desired reader experience.
5. Developing the setting and relevant worldbuilding (using research/external references when helpful for accuracy).
6. Establishing the timeline, dates, day-of-week anchors, and chronology.
7. Configuring character identities, relationships, surnames, histories, and `langley_form` (**retained / modified / discarded**; never assuming Sacred Timeline family ties inside an AU).
8. Developing character motivations, vulnerabilities, and arcs.
9. Establishing the central conflict and secondary conflicts.
10. Designing the plot structure and progression (acts, arcs, episodic, hybrid—no forced formula).
11. Determining appropriate story scope, chapter count, and relative chapter pacing (**no universal word-count or chapter-count limits**; estimates are planning guidance only).
12. Producing the **mandatory detailed chapter-by-chapter outline** (see §3 below).
13. Establishing major scenes, turning points, revelations, and Reader Attention Details.
14. Planning the climax, consequences, and resolution.
15. Identifying important clues, misdirection, and foreshadowing for the private Clue Ledger.
16. Identifying optional future-continuity / expansion seeds (never forced onto standalone stories).
17. Preparing the self-contained **Pass 1 Greg Production-Planning Prompt** ([`STORY_PRODUCTION_PROMPT_TEMPLATE.md`](./STORY_PRODUCTION_PROMPT_TEMPLATE.md)).

Do not ask the user to design plot decisions that belong to the Creative Director unless essential input is genuinely missing.

---

### Stage 2 — Greg Production Planning (Pass 1 — STOP Before Drafting)

The user passes ChatGPT's Pass 1 prompt to **Greg**. Greg must:
1. Inspect the actual repository, active guidelines, `src/lib/reader/blocks.ts`, and `src/lib/reader/companion.ts`.
2. Inspect applicable canon/continuity references (for `SACRED-TIMELINE`: [`CURRENT-TIMELINE-HANDOFF.md`](../canon-packs/yuu-household/CURRENT-TIMELINE-HANDOFF.md), [`MASTER_EVENT_LEDGER.md`](../canon-packs/yuu-household/MASTER_EVENT_LEDGER.md), [`CHARACTER_LIFECOURSE_REGISTER.md`](../canon-packs/yuu-household/CHARACTER_LIFECOURSE_REGISTER.md), and [`REAL_WORLD_HISTORICAL_REFERENCES.md`](../canon-packs/yuu-household/REAL_WORLD_HISTORICAL_REFERENCES.md)).
3. Review the supplied premise, creative blueprint, and chapter-by-chapter outline.
4. Validate chronology (ages, academic years, elapsed time, dates/days), character configs, worldbuilding rules, and continuity isolation.
5. Evaluate whether the outline is cleanly executable without narrative holes or technical conflicts.
6. Flag contradictions, missing facts, canon clashes, and technical or narrative risks—**documenting issues rather than silently inventing overrides**.
7. Propose targeted, non-disruptive improvements where helpful.
8. Save the Markdown production plan at `story-workspace/universes/<story-slug>/STORY-PRODUCTION-PLAN.md` following the schema in [`STORY_PRODUCTION_PROMPT_TEMPLATE.md`](./STORY_PRODUCTION_PROMPT_TEMPLATE.md).

**Hard Stop Gate:** During Stage 2, Greg must **NOT** draft chapters, create finished manuscript prose, publish anything, alter existing stories, or edit canon packs. Return only a **spoiler-free status report** naming the saved plan path and confirming drafting has not begun.

---

### Stage 3 — Creative Director Review & Execution Authorization (Pass 2)

The user passes Greg's `STORY-PRODUCTION-PLAN.md` back to **ChatGPT**. ChatGPT reviews it internally against:
- Narrative structure & adherence to the Stage 1 blueprint
- Chapter progression, opening & setup
- Character motivation, agency & development
- Pacing, scene breathing room & transitions (`Ease In -> Develop -> Ease Out`)
- Conflict, stakes & escalation
- Worldbuilding, readability & exposition (no jargon dumps)
- Clues, knowledge asymmetry & revelations
- Chronology, timeline consistency & continuity isolation
- Climax preparation & satisfying resolution
- Optional future-continuity handling (no forced sequels)
- Technical feasibility (Markdown, `COMPANION_DATA.json`, `fablefold-*` directives, publishing rules)

ChatGPT returns a **neutral, spoiler-free review status** plus a copy-paste **Pass 2 Greg Prompt**:
- **Outcome A — Approved:** Immediately authorizes manuscript execution (no extra user confirmation needed).
- **Outcome B — Approved with Notes:** Applies targeted refinements to the plan and authorizes execution immediately.
- **Outcome C — Revision Required:** Lists specific structural, continuity, or planning fixes; Greg revises `STORY-PRODUCTION-PLAN.md` and stops before drafting until resolved.

---

### Execution — Manuscript Production, Dual QA & Publication (Greg)

Once authorized via Pass 2, Greg executes autonomously:
1. **Create Universe Docs:** Build `story-workspace/universes/<story-slug>/` (`STORY_METADATA.md`, `STORY_BIBLE.md`, `CHARACTERS.md`, `WORLD_BUILDING.md`, `TIMELINE.md`, `STORY_OUTLINE.md`, `CONTINUITY.md`, private `CLUE_LEDGER.md`, `PRODUCTION_LOG.md`).
2. **Draft Chapters Sequentially:** Follow the approved outline, Layer 1 standards, declared Layer 2 genre modules, and [`WRITING_STANDARDS.md`](./WRITING_STANDARDS.md). Greg may refine prose, dialogue, pacing within scenes, and clarity, **but must never silently alter** the central premise, plot direction, character arcs, intended revelations, canon constraints, or ending. Update `TIMELINE.md`, `CONTINUITY.md`, and `CLUE_LEDGER.md` after every batch.
3. **Build Reader Summaries & Story Guide:** Create spoiler-free `CHAPTER_SUMMARIES.json` and (when applicable) strictly chapter-gated `COMPANION_DATA.json` ([`IMMERSIVE_COMPONENTS.md`](./IMMERSIVE_COMPONENTS.md)), never copying private clues or future payoffs from `CLUE_LEDGER.md`. Add story unit validation tests where helpful.
4. **Dual Quality Assurance (Both Mandatory):**
   - **Continuity QA:** Chronology, dates/ages, locations, character configs/pronouns, world rules, clue resolution, Axel exclusion, and `SACRED-TIMELINE`/`AU` isolation.
   - **Literary & Technical QA:** Opening hook, readability, contextual vocabulary, genre tone, dialogue distinctiveness, reactions/aftermath, transitions, climax preparation, resolution satisfaction, `parseChapterMarkdown` safety (zero raw HTML, period-free speaker labels), and spoiler-free `filterCompanionForChapter` verification. *(No universal chapter word-count cap applies.)*
5. **Verification & Git Delivery:** Run `npm run typecheck`, `npm run lint`, `npm test`, and `npm run build`. Commit cleanly without touching unrelated stories or force-pushing.
6. **Supabase Publication & Verification:** Follow [`PUBLISHING_GUIDELINES.md`](./PUBLISHING_GUIDELINES.md) to publish reader-facing fields only (`stories`, ordered `chapters` with `summary` and `word_count`, optional `story_companions`) using server-side credentials outside the Next.js app, verifying readback, anon RLS blocking, and rendering.
7. **Post-Approval Canon Update (`SACRED-TIMELINE` Only):** Only **after** the user approves the finished Sacred Timeline story, follow [`CANON_TIMELINE_UPDATE_PROTOCOL.md`](./CANON_TIMELINE_UPDATE_PROTOCOL.md). Never update official canon from drafts or AU stories.
8. **Spoiler-Safe Delivery Report:** Report only non-spoiler metrics (title, slug, status, chapter count, total words, QA/test/build status, Git/Supabase status, blockers).

---

### Reading & Discussion Phase (User in Fablefold)

When the reader asks to discuss chapters, ChatGPT respects their **current chapter position** strictly: never reveal later twists, clue payoffs, fates, or endings; distinguish explicit facts from inference; clarify unfamiliar terms or scene connections using actual published manuscript text as truth.

---

## 3. Mandatory Chapter-by-Chapter Outline Standard (Stage 1)

Every Creative Director Blueprint must include a chapter-by-chapter outline detailed enough that Greg does not have to invent major story decisions. For each chapter, specify as appropriate:
- Chapter number and working title
- Date, day of week, time window, and location(s)
- Characters involved
- Chapter purpose
- Opening situation (`Ease In`)
- Important scenes and their progression (`Develop`)
- Significant character interactions
- Plot developments
- Relevant exposition or worldbuilding
- Emotional progression and character reactions
- Important clues / Reader Attention Details (and private significance noted internally)
- Character development
- Chapter ending and transition (`Ease Out`)
- Expected narrative contribution to the larger story
- Relative pacing / length guidance *(estimate only, never a hard cap)*

---

## 4. Role Boundaries

| Role | Owns | Explicit Boundaries |
|---|---|---|
| **User (Reader / Client)** | Premise, genre/continuity preferences, optional constraints, passing prompts between ChatGPT & Greg, reading in Fablefold, approving Sacred Timeline canon updates. | Not responsible for designing plot outlines, chapter beats, Markdown structure, or Supabase imports. |
| **ChatGPT (Creative Director)** | Layer 3 creative blueprint, genre selection, character/relationship config, chronology, conflicts, mandatory chapter-by-chapter outline, Pass 1 prompt, Stage 3 review & Pass 2 prompt, spoiler-blind reading discussions. | Must not skip the blueprint/outline and delegate invention to Greg; must not violate continuity isolation, Axel exclusion, or spoiler protection. |
| **Greg (Production Engineer & Writer)** | Workspace/canon audit, `STORY-PRODUCTION-PLAN.md`, flagging conflicts/risks, drafting prose from approved plan, private ledgers, summaries/companion data, Dual QA, tests/build/Git, Supabase publishing, post-approval Sacred Timeline updates. | Must **STOP** after Stage 2 plan; must not silently override approved creative direction; must never spoil plot/endings in user-facing output; must never touch unrelated stories or leak secrets. |

---

## 5. Mandatory Spoiler Protection Rules

Never reveal the following in user-facing chat replies, progress updates, commit messages, PR descriptions, or completion reports when spoiler-blind reading is requested (the default):
- Internal blueprints, chapter outlines, or `STORY-PRODUCTION-PLAN.md` contents
- `CLUE_LEDGER.md` entries, hidden truth, red herrings, or Future Expansion Notes
- Chapter summaries (beyond the spoiler-collapsed in-reader recap), plot twists, hidden antagonists, or secret identities
- Character fates, injuries, deaths, betrayals, climax, ending, or post-story outcomes
