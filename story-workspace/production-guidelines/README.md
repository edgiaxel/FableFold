# Fablefold Production Guidelines — Index & Source-of-Truth Map

This directory defines Fablefold's **three-layer, genre-aware storytelling and production framework**. It supports standalone stories, alternate universes, ongoing series, and `SACRED-TIMELINE` canon works—from a quiet daily household chronicle to supernatural horror, mystery/thriller, military sci-fi, historical drama, or multi-arc fantasy.

---

## 1. Three-Layer Storytelling Architecture

| Layer | Purpose | Authoritative Documents |
|---|---|---|
| **Layer 1 · Universal Standards** | Quality expectations that apply to **every** story regardless of genre. Establishes standards, **never** a single plot formula or arbitrary length limit. | [`UNIVERSAL_STORYTELLING_STANDARDS.md`](./UNIVERSAL_STORYTELLING_STANDARDS.md) · [`WRITING_STANDARDS.md`](./WRITING_STANDARDS.md) · [`CHARACTER_DESIGN_GUIDELINES.md`](./CHARACTER_DESIGN_GUIDELINES.md) · [`CONTINUITY_RULES.md`](./CONTINUITY_RULES.md) |
| **Layer 2 · Genre-Specific Modules** | Flexible craft guidance tailored to each genre. Stories declare one **primary genre** and zero or more **secondary genres**; modules are guidelines, **never** rigid templates. | [`genres/README.md`](./genres/README.md) (`10` modular guides under [`genres/`](./genres/)) |
| **Layer 3 · Story-Specific Brief** | Individual premise, setting, timeline, cast configuration, plot architecture, chapter-by-chapter outline, clues, and optional continuity seeds defined per story. | Created per story via [`CREATIVE_DIRECTOR_PROMPT_TEMPLATE.md`](./CREATIVE_DIRECTOR_PROMPT_TEMPLATE.md) -> executed inside `story-workspace/universes/<story-slug>/` |

---

## 2. One Authoritative Source per Rule

Avoid duplicating rules across files. Use this map to locate the single owner of each rule:

| Rule Domain | Authoritative File |
|---|---|
| Core storytelling standards, narrative direction, chronology/5W1H, `Ease In -> Develop -> Ease Out` flow, descriptive narrative scope, reading-time reference (~200–250 wpm), chapter-level planning & length freedom, story structures | [`UNIVERSAL_STORYTELLING_STANDARDS.md`](./UNIVERSAL_STORYTELLING_STANDARDS.md) |
| Genre conventions, subgenre flexibility, Slice of Life modes (`Daily Chronicle` vs `Narrative Slice of Life`), Horror techniques & Independent Threat Principle, shared Action/Fantasy/Sci-Fi/Military readability | [`genres/README.md`](./genres/README.md) & individual files in [`genres/`](./genres/) |
| Prose accessibility, dialogue/exposition balance, vocabulary in context, Reader Attention Details (reader-facing craft), Fablefold Markdown parser syntax, mandatory neutral chapter summary | [`WRITING_STANDARDS.md`](./WRITING_STANDARDS.md) |
| Cast ownership models, configurable character relationships in AUs, non-mandatory 12/13 count, independent agency, Langley Verica rules, `she/her` canon baseline, profile template | [`CHARACTER_DESIGN_GUIDELINES.md`](./CHARACTER_DESIGN_GUIDELINES.md) |
| `SACRED-TIMELINE` vs `AU` isolation, four continuity classifications, Axel self-insert exclusion, read-only canon packs, `UNRESOLVED` boundaries, 6-level Story Expansion Plan, confirmed vs. speculative continuity & universe-level records | [`CONTINUITY_RULES.md`](./CONTINUITY_RULES.md) |
| Post-approval Sacred Timeline ledger/handoff updates & snapshot versioning | [`CANON_TIMELINE_UPDATE_PROTOCOL.md`](./CANON_TIMELINE_UPDATE_PROTOCOL.md) |
| Private production-only Timeline Ledger, Clue & Reader Attention Details Ledger, Confirmed Continuation Plans & Speculative Future Opportunities template | [`CLUE_AND_CONTINUITY_LEDGER_TEMPLATE.md`](./CLUE_AND_CONTINUITY_LEDGER_TEMPLATE.md) |
| Story Creation & Two-Pass Production Workflow (Stage 1 Premise & Scope Consultation -> Stage 2 Blueprint & Pass 1 Prompt -> Stage 3 Greg Plan & STOP -> Stage 4 Review & Pass 2 -> Stage 5 Execute -> Dual QA -> Publish), role boundaries, spoiler protection | [`STORY_CREATION_WORKFLOW.md`](./STORY_CREATION_WORKFLOW.md) |
| User -> ChatGPT Creative Director intake, pre-blueprint spoiler-free scope consultation & story-design prompt template | [`CREATIVE_DIRECTOR_PROMPT_TEMPLATE.md`](./CREATIVE_DIRECTOR_PROMPT_TEMPLATE.md) |
| ChatGPT -> Greg Pass 1 (Production Plan & Scope Alignment), `STORY-PRODUCTION-PLAN.md` 13-section schema, and Pass 2 (Approval / Notes / Revision) prompt templates | [`STORY_PRODUCTION_PROMPT_TEMPLATE.md`](./STORY_PRODUCTION_PROMPT_TEMPLATE.md) |
| `fablefold-scene` / `fablefold-document` / `fablefold-diagram` syntax and spoiler-gated `COMPANION_DATA.json` schema | [`IMMERSIVE_COMPONENTS.md`](./IMMERSIVE_COMPONENTS.md) |
| Reader-facing boundary, metadata/safety validation gate, Supabase publication lifecycle, archival | [`PUBLISHING_GUIDELINES.md`](./PUBLISHING_GUIDELINES.md) |

---

## 3. Quick Navigation

- **Starting a new story?** Fill in [`CREATIVE_DIRECTOR_PROMPT_TEMPLATE.md`](./CREATIVE_DIRECTOR_PROMPT_TEMPLATE.md) and give it to **ChatGPT**.
- **Planning or executing a story as Greg?** Follow [`STORY_CREATION_WORKFLOW.md`](./STORY_CREATION_WORKFLOW.md) and [`STORY_PRODUCTION_PROMPT_TEMPLATE.md`](./STORY_PRODUCTION_PROMPT_TEMPLATE.md).
- **Updating the Sacred Timeline after an approved canon story?** Follow [`CANON_TIMELINE_UPDATE_PROTOCOL.md`](./CANON_TIMELINE_UPDATE_PROTOCOL.md).
- **Checking universe metadata & directory layout?** See [`../universes/README.md`](../universes/README.md).
