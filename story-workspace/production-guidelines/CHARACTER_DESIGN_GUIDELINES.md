# Character Design & Characterization Guidelines

These guidelines apply to both original story casts and characters imported from optional canon packs.

## 1. Cast Ownership Models

A Fablefold story may use any of the following cast structures:

- **Standalone original cast:** All characters are created specifically for the story and documented inside `universes/<story-slug>/characters/`.
- **Single canon pack:** The story draws characters from one pack in `canon-packs/<pack-name>/`, optionally adding story-specific original supporting characters inside its own universe folder.
- **Multi-pack crossover:** The story references two or more canon packs and documents how their worlds and relationships intersect inside its own universe `STORY_BIBLE.md` and `RELATIONSHIPS.md`.
- **Promoting an original cast to a canon pack:** If an original cast proves reusable across future stories, extract their baseline profiles (stripped of single-story spoilers) into a new folder under `canon-packs/<new-pack-name>/` with `CANON_OVERVIEW.md`, `CHARACTER_ROSTER.md`, `RELATIONSHIPS.md`, and `characters/`.

## 2. Core Principles of Characterization

- **Independent lives and agency:** Every recurring character needs goals, routines, worries, and blind spots that exist even when the plot is not focused on them. Characters must never exist solely to react to a single central figure or external operator.
- **Contradictions create depth:** Strong characters carry internal tension (for example, competence paired with hidden insecurity, warmth paired with firm boundaries, cynicism paired with quiet care).
- **Allow emotional range and development:** Canon traits establish who a character is at the start, not a cage preventing growth or emotional variety. Characters should experience believable fear, anger, curiosity, embarrassment, sadness, frustration, warmth, doubt, exhaustion, confidence, and quiet courage as story events leave lasting marks. Avoid repeating one dominant trait (constant shouting, constant stammering, constant lecturing, constant laziness, constant jokes, or unbreakable composure) in every scene.
- **No personality blending:** In ensemble scenes, keep each character's instincts, vocabulary, emotional threshold, and problem-solving approach distinct.
- **Respect canon gaps:** When using a canon pack, never silently overwrite established traits. Where a canon profile marks a detail as `Unspecified`, either leave it unspecified or document a story-local decision in the universe's `CONTINUITY_LOG.md`.

## 3. Ensemble Scene Discipline

- **Select the right cast for the scene.** Bring in only the characters who have a concrete reason to be present. Background mentions of absent characters can establish a lived-in setting without overcrowding the dialogue.
- **Let relationships carry scenes.** Focus on how characters challenge, comfort, irritate, misunderstand, and rely on each other directly.
- **Avoid catchphrase dependency.** Signature habits or speech quirks should appear naturally and sparingly; overusing them flattens characters into caricatures.
- **Balance spotlight over arcs.** In a large cast, rotate focus across chapters rather than giving everyone a forced cameo in every chapter.

## 4. Character Profile Standard (Non-Prescriptive Design)

Character profiles must never dictate a story's outcome or lock characters into one-note reactions. A character who is usually aggressive need not be aggressive in every scene; a shy character can still make a courageous decision; a composed leader can lose control under real pressure; a lazy character can become fiercely determined when something truly matters to her.

**A character profile should answer:**
- Who is this person?
- What motivates her?
- What does she fear or avoid?
- How does she usually behave?
- What makes her distinct from the others?
- How might she grow or change?

**A character profile should not dictate:**
- What she must say in every scene.
- How she must react to every situation.
- Which single personality trait must dominate every interaction.

Whether creating an original character inside a universe folder or authoring a reusable canon-pack profile, document the following sections cleanly (marking unknown fields as `Unspecified` rather than fabricating filler):

1. **Identity & Basics:** Full name, nickname(s), pronouns/gender, age or birthday, height, role/occupation.
2. **Core Personality:** Primary temperament, motivations, fears/vulnerabilities, internal tensions, and usual behavioral tendencies.
3. **Speaking Style:** Typical cadence, vocabulary, tone under stress, and conversational habits.
4. **Strengths & Weaknesses:** Practical skills, emotional strengths, blind spots, and breaking points.
5. **Personal Details:** Likes, dislikes, hobbies, favorite foods/drinks, aesthetic tastes, notable habits.
6. **Relationships:** Specific dynamics with key counterparts (kept factual and story-relevant).
7. **Growth & Canon Boundaries:** How she might evolve across arcs, plus any non-negotiable canon boundaries (such as pronouns/gender or preserved baseline facts).
