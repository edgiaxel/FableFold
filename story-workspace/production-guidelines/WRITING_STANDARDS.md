# Writing, Prose & Markdown Formatting Standards

These standards govern **prose clarity, Reader Attention Details, and Fablefold Markdown rendering** across new stories.

- Narrative structure, scene flow (`Ease In -> Develop -> Ease Out`), chronology, pacing, and **zero arbitrary length limits** live in [`UNIVERSAL_STORYTELLING_STANDARDS.md`](./UNIVERSAL_STORYTELLING_STANDARDS.md).
- Genre-specific tone, vocabulary, and pacing expectations live in [`genres/`](./genres/README.md).
- Cast configuration and relationship flexibility live in [`CHARACTER_DESIGN_GUIDELINES.md`](./CHARACTER_DESIGN_GUIDELINES.md).

*Existing published manuscripts remain preserved as written. Do not rewrite or truncate completed stories solely to match revised standards.*

---

## 1. Accessible, Genre-Appropriate Prose

The **default** Fablefold baseline is **Accessible Cinematic Novel Style**: clear, engaging modern fiction that stays effortless to follow—including for non-native English readers—**without stripping away atmosphere, emotional depth, sophistication, or genre voice**.

Do **not** force every story into identical vocabulary, sentence rhythm, tone, or descriptive density.

Maintain these prose fundamentals across genres:
- **Clarity of action and space:** Readers should understand what is happening, where characters stand, and what changed on the first read.
- **Sophistication without obscurity:** Do not oversimplify prose until it loses nuance, mood, or voice—and do not reach for needlessly dense wording merely to sound literary.
- **Genre-appropriate voice:** A quiet `Daily Chronicle`, a tense horror story, a sharp thriller, a historical drama, and a military sci-fi campaign naturally sound different. Match sentence rhythm, diction, and restraint to the declared Layer 2 genres and Layer 3 brief.
- **Contextual vocabulary:** Technical, historical, magical, cultural, or military terms are welcome when they fit the setting. **Introduce unfamiliar terms in context** so their practical meaning is clear immediately—never dump multiple new names, ranks, locations, vehicles, and invented concepts into the same paragraph.
- **Natural dialogue and distinct voices:** Characters should speak differently according to personality, background, stress, and setting. Use natural contractions and realistic exchanges where appropriate; adjust dialogue-to-narration ratio naturally to the scene (there is **no rigid 50/50 quota**).
- **Avoid roleplay/chat artifacts:** Never include out-of-character brackets, stat boxes, ASCII art, system prompts, or meta instructions inside manuscript prose.
- **Consistent POV & tense:** Keep POV and narrative tense consistent within each scene, declared in `STORY_METADATA.md` and `STORY_BIBLE.md`.
- **Default house punctuation preference:** Unless a story's Layer 3 style brief specifies otherwise, prefer periods, commas, colons, or clean sentence breaks instead of em dashes or en dashes for clean mobile readability.

### Readability Example (Contextual Clarity)
- **Overloaded:** *"Three platoons under Captain A crossed Sector Seven while Corporal B calibrated the Mark-IV rail-lance beside the armored carrier heading east past Hill 19."*
- **Readable in context:** *"The squad pushed past the low ridge toward the eastern bridge. Ahead of them, the armored carrier slowed so the gunner could steady the heavy anti-armor launcher across its hood."*

*(If a specialized term genuinely matters, introduce it cleanly one concept at a time and anchor what it does in action.)*

---

## 2. Mobile-First Paragraphs & Reading Comfort

Fablefold is mobile-first. Clean spacing keeps long reading sessions comfortable on narrow screens:
- Keep paragraphs light and focused (break cleanly between distinct actions, beats, reactions, or speakers).
- Avoid dense walls of text—especially in dialogue-heavy or fast-moving scenes.
- Longer reflective or atmospheric paragraphs are fine selectively when the rhythm earns it, as long as each remains clear and scannable on mobile.
- Put spoken dialogue on its own clean lines.

---

## 3. Reader Attention Details (Editorial Convention)

Important details—clues, peculiar objects, unusual names, odd reactions, distinctive landmarks, seemingly minor choices—should register naturally in the reader's mind **without breaking immersion**.

### Ways to Emphasize in Reader-Facing Prose
- **Distinctive description:** Spend one extra concrete beat on an unusual detail.
- **Repetition:** Let a name, object, or habit recur naturally at a meaningful moment.
- **Contrast:** Place an odd detail directly beside ordinary routine.
- **Character reaction:** Show someone pausing, stiffening, changing the subject, or misremembering.
- **Contextual exposition:** Explain briefly why a detail feels out of place or notable right now.
- **Deliberate narrative pause:** Give a consequential detail a quiet beat before moving on.
- **Meaningful consequences:** Show a small earlier choice rippling forward later.

### Boundary Rules
- **Do not** routinely insert explicit warnings such as *"Remember this object. It will be important later."* Direct narrator commentary is only allowed sparingly when it fits a story's deliberate narrative voice and genre.
- **Maintain two separate records:**
  1. **Reader-facing details:** What the manuscript actually communicates.
  2. **Production-only Clue Ledger:** Why the detail exists, who knows what, when it pays off, and whether it is resolved—tracked privately using [`CLUE_AND_CONTINUITY_LEDGER_TEMPLATE.md`](./CLUE_AND_CONTINUITY_LEDGER_TEMPLATE.md) and **never** exposed in full to the reader or `COMPANION_DATA.json`.

This convention applies across **all genres**, not only mysteries.

---

## 4. Character Expression in Prose

Keep character voices distinct and grounded (see [`CHARACTER_DESIGN_GUIDELINES.md`](./CHARACTER_DESIGN_GUIDELINES.md)):
- Never flatten a character into one repeating trait, catchphrase, or emotional register.
- Allow reactions to linger proportionally—shock, fear, grief, embarrassment, relief, and humor take real narrative space.
- Avoid characters lecturing each other on shared world facts solely for the reader's benefit.

---

## 5. Fablefold Markdown Formatting & Parser Conventions

These formatting rules match `src/lib/reader/blocks.ts` directly so every chapter renders safely and cleanly on mobile and desktop:

- **Chapter Heading (in workspace chapter files):** `# Chapter N: Title`
- **Scene Headings:** Level-3 headings (`###`) for time, date, or location shifts (for example, `### 06:30 — Kitchen` or `### Late Afternoon, Harbor North Pier`).
- **Narration:** Standard Markdown paragraphs separated by blank lines.
- **Character Dialogue:**
  - *Speaker-labeled dialogue* (`**Character Name:** "Spoken line."`) for ensemble or dialogue-driven stories. **Parser requirement:** Keep speaker names free of periods `.` (for example, `**LANGLEY:**` or `**Langley:**`, never `**L.A.N.G.L.E.Y.:**`), and keep them short (1–5 words, max 48 characters, no `?`, `!`, or line breaks) so Fablefold recognizes every dialogue block cleanly.
  - *Standard prose dialogue* when a story declares `dialogue_style: "literary-prose"` in `STORY_METADATA.md`.
- **Standalone Action Beats:** Single-paragraph italicized physical beats (`*She closed the brass case and looked out over the water.*`), used naturally where visually effective.
- **Scene Breaks:** Standard Markdown horizontal rule (`---`).
- **Immersive Story Components (Optional):** Fenced JSON directives (`fablefold-scene`, `fablefold-document`, `fablefold-diagram`) and spoiler-gated `COMPANION_DATA.json`. Follow [`IMMERSIVE_COMPONENTS.md`](./IMMERSIVE_COMPONENTS.md) strictly.
- **Security / Prohibited Markup:** Zero raw HTML (`<div>`, `<script>`, `<span>`), zero `javascript:`/`data:` URLs, zero unverified external images.
- **Chapter Summary (Mandatory for Publication):** Every finished chapter includes a concise, neutral narrator-recap **Chapter Summary** (3–5 short bullet points or one brief recap paragraph) capturing key events, revelations, and character shifts present in **that chapter only**—never line-by-line dialogue and never future spoilers. Stored in `CHAPTER_SUMMARIES.json` and `chapters.summary` (collapsed by default beneath the chapter body in Fablefold).

---

## 6. Editorial Quality Checklist

Before approving any chapter for publication, verify all six dimensions (with **no arbitrary word-count pass/fail target**):

1. **Readable, Genre-Appropriate Prose:** Can the reader follow every scene effortlessly on the first read while preserving the intended atmosphere, nuance, and genre tone? Are unfamiliar terms introduced cleanly in context without jargon dumps?
2. **Dialogue & Voice Distinctiveness:** Do characters sound distinct, natural, and grounded in the setting—with zero exposition lectures or catchphrase flattening?
3. **Narrative Space, Reading Experience & Mobile Comfort:** Are paragraphs comfortable on narrow screens? Does the chapter give key scenes, reactions, and transitions the narrative space called for by the agreed reading experience—without silent compression, rushing, or artificial padding?
4. **Reader Attention Details & Consistency:** Are important details emphasized organically without fourth-wall leaks, and recorded in the private Clue Ledger?
5. **Chapter Summary Accuracy:** Does `chapters.summary` accurately recap that chapter in neutral narrator voice with zero future spoilers?
6. **Continuity, Parser & Security Compliance:** Do chronology, names, locations, pronouns, Markdown syntax (`src/lib/reader/blocks.ts`, period-free speaker labels, zero raw HTML), and `fablefold-*` directives match `TIMELINE.md`, `CONTINUITY.md`, and `IMMERSIVE_COMPONENTS.md`?
