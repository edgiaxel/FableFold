# Character Design & Relationship Flexibility Guidelines

These guidelines apply to original casts, canon-pack casts, and crossover stories. They define **how characters behave and how relationships may be configured** without forcing one recurring cast or one family arrangement onto every Fablefold story.

---

## 1. Cast Ownership Models

Declare `cast_mode` and `canon_packs` in `STORY_METADATA.md`:

- **Standalone original cast (`standalone-original`):** All characters are created for the story inside `universes/<story-slug>/CHARACTERS.md` (or `characters/`). `canon_packs: []`.
- **Single canon pack (`canon-pack` / `hybrid`):** Draws from one pack in `canon-packs/<pack-name>/`, optionally adding story-specific original supporting characters inside the universe folder.
- **Multi-pack crossover (`multi-pack`):** References two or more canon packs and defines how they intersect inside the universe's `STORY_BIBLE.md` and `CHARACTERS.md`.
- **Promoting a reusable original cast:** Extract baseline profiles (stripped of single-story spoilers) into a new `canon-packs/<new-pack-name>/` folder with `CANON_OVERVIEW.md`, `CHARACTER_ROSTER.md`, `RELATIONSHIPS.md`, and `characters/`.

---

## 2. Characters & Relationships Are Configurable per Story

The twelve Yuu Household sisters and **Langley Verica (`L.A.N.G.L.E.Y.`)** are **recurring characters, NOT mandatory components of every story's worldbuilding**.

- **On the `SACRED-TIMELINE`:** Their established identities, legal surnames, six Mizuno maternal branches, *Yuu-kai* upbringing, living parents/grandparents, Nishi Ward household, and floating cat-droid **Langley Verica** remain authoritative and preserved inside `story-workspace/canon-packs/yuu-household/`.
- **In Alternate Universes (`AU`):** Individual stories may **freely reinterpret** their relationships, backgrounds, surnames, parents, childhoods, and household arrangements. Depending on the premise, they may be:
  - Biological or extended family (cousins, siblings, or a different family tree)
  - Longtime friends
  - Colleagues, squadmates, or classmates
  - Members of the same (or rival) organizations
  - Strangers brought together by circumstance
  - Individuals meeting for the first time during the story
  - Separate protagonists whose paths merely intersect
  - People sharing a location or objective without sharing a childhood or home
- **Langley Verica (`L.A.N.G.L.E.Y.`)** may likewise be reinterpreted when an AU requires it (`droid`, `human-au`, specialized period automaton, or `omitted`).
- **Do NOT import Sacred Timeline assumptions into an AU silently:** Do not assume the twelve sisters share the same parents, childhood, surname, family history, or mansion living arrangement unless the AU brief explicitly declares it.
- **Do NOT force the number 12 or 13 into plot mechanics:** Never build supernatural systems, rituals, prophecies, curses, symbolism, organizations, locations, or central conflicts around "twelve" or "thirteen." The cast size is a casting choice, **not** a universal plot mechanism.
- **The world does not revolve around the cast:** A story must feel like a naturally existing world in which these characters participate—not a stage built exclusively around their identities.

### Mandatory Per-Story Character Declaration
In every story's `STORY_BIBLE.md` and `CHARACTERS.md`, explicitly state which character elements are:
- **Retained** (kept from the canon pack baseline)
- **Modified** (adapted for this AU's setting, era, age, role, or relationships)
- **Discarded / Omitted** (not present or not applicable in this story)

Do not force all thirteen Yuu Household members into every narrative—select only the cast that serves the premise (full ensemble, small group, duo, solo lead, rival factions, or non-household leads).

---

## 3. Core Character Behavior Standards

- **No self-insert or surrogate leads:** Edgi Axel, Axel Zeed, and renamed user-avatar protagonists are permanently excluded (`CONTINUITY_RULES.md`). The user is strictly **the reader**.
- **Independent lives and agency:** Important characters need personal goals, routines, worries, flaws, beliefs, and blind spots outside the central plot. Characters should never exist solely as plot props or exposition dispensers.
- **Langley Verica as a full character:** When present, portray **Langley Verica** with dry wit, analytical pride, genuine sensitivities, and personal relationships—never as a passive generic AI assistant. Keep dialogue speaker labels free of periods (`**LANGLEY:**` or `**Langley:**`).
- **Gender & pronoun baseline (Yuu Household):** On the `SACRED-TIMELINE` (and by default across `yuu-household` AUs unless explicitly redesigned in the AU brief), **all twelve sisters (including Yuusei) and Langley Verica use `she/her`**. Exclude rejected legacy WIP names (`Vienna ("Vy")`) and legacy male pronouns for Langley.
- **Emotional range & internal contradiction:** Combine strengths with real vulnerabilities and contradictions (competence paired with exhaustion, poise paired with longing, skepticism paired with quiet care). Let events trigger believable fear, anger, doubt, warmth, embarrassment, exhaustion, grief, humor, and courage.
- **Morally varied casts:** Allow characters to disagree, make mistakes, fail, act selfishly, or become antagonists where the story warrants it. Readers should understand *why* a character behaves that way, even when disagreeing with them.
- **Avoid catchphrase flattening & personality blending:** Never lock a character into one repeating trait or catchphrase every scene. Keep each character's instincts, vocabulary, stress reactions, and decisions distinct in group scenes.
- **Respect `UNRESOLVED` canon boundaries:** On the `SACRED-TIMELINE`, do not invent permanent answers for `UNRESOLVED` profile fields silently.

---

## 4. Scene Cast Discipline

- Include in a scene only the characters who have a concrete reason to be there. Background mentions of absent characters maintain a lived-in world without crowding dialogue.
- Rotate focus across chapters in larger ensembles rather than forcing cameos for every character in every chapter.
- Adapt group scene size to readability and genre need (no rigid hard cap—just ensure every speaking character in the scene remains easy to distinguish and contributes meaningfully).

---

## 5. Character Profile Standard (Non-Prescriptive)

Character profiles establish baselines, never cages. A normally composed leader can break under real pressure; a cautious character can step up when it counts; a playful character can turn deadly quiet.

Document profiles cleanly (marking unknown `SACRED-TIMELINE` fields as `UNRESOLVED` rather than fabricating filler):

1. **Identity & Basics:** Full name, nickname(s), pronouns/gender, age/birthday, key visual cues, legal surname/branch (if applicable), role/occupation.
2. **Retained / Modified / Discarded Status:** *(Required when drawing from a canon pack.)*
3. **Core Personality:** Temperament, motivations, fears/vulnerabilities, internal tensions, usual tendencies.
4. **Speaking Style:** Cadence, vocabulary, tone under stress, conversational habits.
5. **Strengths & Weaknesses:** Practical skills, emotional strengths, blind spots, breaking points.
6. **Personal Details:** Likes, dislikes, hobbies, habits, tastes.
7. **Relationships:** Specific dynamics with key counterparts (defined per story for AUs).
8. **Growth & Boundaries:** Possible evolution across the story plus any non-negotiable canon/AU constraints. *(If a secondary character naturally supports an independent future spin-off, note it privately as a `SPECULATIVE OPPORTUNITY` in `CLUE_LEDGER.md`—never force spin-off hooks into the current story.)*
