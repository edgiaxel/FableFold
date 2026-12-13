# Worldbuilding, Timeline & Continuity Rules

Long-form fiction stays immersive when settings, chronology, and character knowledge remain coherent from Chapter 1 to the finale.

## 1. Canon Layering & Isolation

- **Canon packs are read-only baselines.** A story using a canon pack must never mutate files inside `canon-packs/` to reflect events from a single story unless a completed **Main Canon (`continuity_track: "main-canon"`)** story explicitly promotes permanent timeline updates.
- **Separate Main Canon vs. Standalone AU tracks.** Every story referencing a canon pack declares `continuity_track` in `STORY_METADATA.md`:
  - `main-canon`: Shares a single continuous timeline across life eras (for `yuu-household`, governed by `canon-packs/yuu-household/MAIN_CANON_TIMELINE.md` and `HOUSEHOLD_CANON_DETAILS.md`). Events, relationships, vehicles, pets, and friends carry forward chronologically.
  - `standalone-au`: Independent AU or crossover world. Never alters the main canon timeline, though it may borrow harmless character nods or household references when noted in `STORY_BIBLE.md`.
- **Universe-local canon lives in the universe folder.** Every story records its own world rules, local setting adaptations, character developments, and continuity decisions inside `universes/<story-slug>/`.
- **No cross-universe bleed.** Events, injuries, secrets, or relationship shifts from Story A do not carry into Story B unless both share `continuity_track: "main-canon"` or Story B explicitly declares itself a sequel in `shared_continuity_with`.
- **Standalone universes remain self-contained.** A standalone story must make complete sense without knowledge of any canon pack or other Fablefold story.

## 2. Required Universe Continuity Documents

Every active story universe should maintain:

- `STORY_BIBLE.md`: Premise, tone, core themes, genre rules, setting rules, POV/tense, and any universe-specific adaptation of imported canon packs.
- `WORLDBUILDING.md`: Locations, geography/layout, technology or magic rules, institutions, daily economics, and sensory details that stay fixed across chapters.
- `TIMELINE.md`: Chronological sequence of major story events (dates, days of week, time of day, weather, travel duration, and chapter numbers).
- `OUTLINE.md`: Arc-level and chapter-by-chapter beats, kept updated when drafts diverge from early plans.
- `CONTINUITY_LOG.md`: Running ledger updated after every completed chapter tracking:
  - What each key character now knows or believes.
  - Physical state (injuries, fatigue, lost/acquired objects, money/debts).
  - Relationship shifts and unresolved promises.
  - Open plot threads and foreshadowing planted for later payoff.

## 3. Timeline & Logistics Discipline

- **Track elapsed time explicitly.** Verify that morning, afternoon, night, sleep cycles, and calendar dates align across consecutive chapters.
- **Track character whereabouts.** Know where active characters are during multi-location scenes so nobody teleports between rooms, floors, or districts without movement being shown or implied.
- **Track information asymmetry.** A character cannot react to a secret or conversation they did not witness unless another character told them on or off screen (and off-screen relays must be noted in `CONTINUITY_LOG.md`).

## 4. Handling Ambiguous or Unspecified Canon

- If a canon pack leaves an attribute `Unspecified` (for example, a household's origin, city name, or an absent detail), the story universe may choose either to keep it unspecified or to define a universe-local answer inside `STORY_BIBLE.md`.
- Universe-local choices apply only to that story universe unless explicitly promoted to the canon pack after human review.
- Never silently contradict a canon pack's explicit facts (such as character names, gender/pronouns, core temperaments, or recorded birthdays) without recording an intentional Alternate Universe (AU) note in `STORY_METADATA.md` and `STORY_BIBLE.md`.
