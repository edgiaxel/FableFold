# Canon Packs

Canon packs are optional, reusable fictional character collections and world baselines stored under `story-workspace/canon-packs/<pack-name>/`.

## Rules for Canon Packs

1. **Optional by design:** Stories are never required to use a canon pack. Standalone original stories keep their characters inside `story-workspace/universes/<story-slug>/` with `canon_packs: []`.
2. **Read-only during story drafting:** Treat canon pack files as shared reference baselines. Record single-story developments, injuries, secrets, or AU variations inside the specific story's universe folder (`STORY_BIBLE.md` and `CONTINUITY.md`), not here.
3. **Respect Sacred Timeline isolation & `UNRESOLVED` boundaries:** Fablefold recognizes **one Sacred Timeline (`SACRED-TIMELINE`)** and **independent Alternate Universes (`AU`)**. Never let AU events overwrite the Sacred Timeline, and never invent permanent answers for `UNRESOLVED` canon details.
4. **Strict fictional hygiene:** Canon packs must contain purely fictional material with zero private user identities, zero self-insert configurations, and zero chat-roleplay system prompts.
5. **Standard pack structure:**
   - `README.md`: Pack index, Sacred Timeline vs. AU rules, and classification legend.
   - `CANON_OVERVIEW.md`: Family structure, Fukuoka baseline, Langley Verica rules, and unresolved boundaries.
   - `CHARACTER_ROSTER.md`: Master index table of all 13 household members, legal surnames, ages/birthdays, and links.
   - `RELATIONSHIPS.md`: Sisterhood dynamics, mentor pairings, six biological sibling pairs, parents/grandparents, and Langley's ties.
   - `characters/`: One dedicated Markdown profile per household member (`01-yuuna.md`–`13-langley.md`).

## Available Canon Packs

- [`yuu-household/`](./yuu-household/README.md): Consolidated Sacred Timeline canon pack covering the **twelve human first-cousin sisters** across six Mizuno maternal branches (retaining individual legal surnames in Fukuoka, Japan), living Mizuno grandparents and parents, and female floating cat-droid **Langley Verica (`L.A.N.G.L.E.Y.`)** as the 13th household member.
