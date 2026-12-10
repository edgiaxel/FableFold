# Universal Writing Standards: Simple Conversational Novel Style

These standards apply to every story produced for Fablefold unless a specific universe explicitly requests a different style in its `STORY_METADATA.md` and `STORY_BIBLE.md`. They are cast-agnostic and apply across all genres, time periods, and universes.

---

## 1. Core Writing Philosophy

The default Fablefold writing style is **Simple Conversational Novel Style**.

The goal is to write engaging, complete novels for entertainment that are effortless to read, including for non-native English readers, without watering down the plot, emotion, or worldbuilding.

- Write like a clear, lively modern novel, never a screenplay, chat transcript, roleplay log, or dry summary.
- **Simplify the language, never the story.** Keep complex plots, political conflicts, mysteries, historical events, and deep character relationships 100% intact. Simply tell them in plain, everyday English.
- Readers should always know what is happening on the first read, without stopping to decode hard vocabulary or reread tangled sentences.
- Avoid chat-roleplay artifacts: no out-of-character brackets, stat boxes, ASCII art, system prompts, or meta notes to the reader.
- Maintain a consistent point of view and narrative tense within each scene, documented in `STORY_METADATA.md` and `STORY_BIBLE.md`.

---

## 2. Everyday Vocabulary & Plain English

Use clear, everyday conversational English as the strict default (roughly B1/B2 daily spoken clarity).

- **Prefer:** Common words people actually use in daily life, clear verbs, direct phrasing, and simple sentence structure.
- **Avoid:** High-level literary words, Old English or archaic phrasing (`"Nor do I"`, `"I have no desire to"`, `"perchance"`, `"hitherto"`), stacked metaphors, long multi-clause sentences, and obscure technical jargon.
- **Historical & Period Settings Rule:** Even when a story takes place in the past, at sea, in royal courts, or in a fantasy world, **do not force Old English or heavy historical jargon for "immersion."** Accessibility always wins over period vocabulary.
  - Swap specialist terms for plain words whenever possible:
    - *larboard bow* -> *front left side*
    - *starboard quarter* -> *back right side*
    - *pale chop* -> *rough white waves*
    - *dipped their ensigns* -> *lowered their flags to say hello*
    - *merchant skippers* -> *trade captains*
    - *consignment* -> *cargo* or *shipment*
    - *transit levy / war-risk premiums* -> *extra tax / shipping insurance prices*
    - *futtock shrouds / spritsail yard* -> *upper ropes / front mast*
    - *weather gage* -> *the wind on our side*
  - If a specialized term truly matters to the plot, keep it rare and make its meaning immediately obvious through plain context or dialogue.

### Readability Comparison

- **Too dense / technical:** *"Unless Sable Shoals drags us east into the rocks. Look at that pale chop off the larboard bow."*
- **Simple conversational style:** *"Unless the current pulls us into those rocks first. Look at the rough white waves off our front left."*

- **Too formal / dense:** *"Normally, merchant skippers dipped their ensigns and shouted harbor prices across the chop."*
- **Simple conversational style:** *"Usually, trade captains lowered their flags to say hello and yelled out market prices across the water."*

---

## 3. Dialogue-First Storytelling (50% Dialogue / 50% Narration)

Let characters carry much of the scene through natural spoken conversation.

- **Target balance:** Aim for roughly **50% dialogue and 50% narration** overall. Adjust naturally by scene (an action or quiet moment may lean slightly more on narration; a group scene may lean more on dialogue), never padding empty chatter just to hit a quota.
- **Show through dialogue when natural:** Instead of writing long narration paragraphs to explain what characters see, think, or remember, let them point it out, ask questions, react, joke, or argue about it out loud.
- **Natural spoken English:** Use normal everyday contractions (`don't`, `won't`, `can't`, `it's`, `they're`, `what's`, `I'm`) and direct phrasing (`"Same for my partners"` instead of `"Nor do my partners"`).
- **Keep dialogue grounded in the world:** Keep speech casual and natural without breaking the setting with modern internet slang (no `"bro"`, `"lol"`, or smartphone metaphors in a historical world).
- **Interactive exchanges:** Characters should respond directly to each other, interrupt when stressed, challenge ideas, and show real emotion instead of delivering stiff speeches.

---

## 4. Clean, Selective Narration

Narration sets the scene, moves the action, and grounds emotion without overwhelming the reader.

- Keep descriptions short, visual, and purposeful. Focus on the 2 or 3 details that matter right now instead of listing every object, fabric, or weather change.
- Write direct sentences with one main idea each. Vary sentence length naturally so the prose flows smoothly without feeling choppy or exhausting.
- Do not repeat in narration what dialogue or action already made clear.
- Ground readers early in each scene so they immediately know where they are, who is there, and what is happening.

---

## 5. Paragraph and Mobile Reading Comfort

Fablefold is mobile-first. Clean spacing makes long chapters relaxing to read.

- Keep paragraphs short and focused (typically 1 to 3 clear sentences per paragraph).
- Put each distinct action, reaction, or speaker change on its own paragraph.
- Avoid heavy walls of prose.
- Put spoken dialogue on its own clean lines.
- Do not use em dashes or en dashes in narrative prose; use periods, commas, colons, or clean sentence breaks instead.

---

## 6. Character Expression and Emotional Range

Character profiles define baseline personalities, never rigid scripts.

- Avoid repeating one dominant trait or catchphrase in every scene (no constant shouting from blunt characters, constant stammering from shy characters, constant lecturing from smart characters, or constant jokes from playful characters).
- Give characters full emotional range: fear, anger, curiosity, embarrassment, sadness, frustration, warmth, doubt, exhaustion, confidence, and quiet courage.
- Let story events change characters gradually and visibly across chapters.

---

## 7. Narrative Pacing and Genre Application

Every scene should accomplish a clear purpose: move the plot forward, deepen a relationship, reveal a clue, build tension, or show real consequences.

- **Horror & Suspense:** Build tension through clear, eerie details, silence, uncertainty, and believable reactions rather than heavy literary prose.
- **Mystery & Politics:** Present clues, factions, and stakes in plain, easy-to-follow terms so readers can piece things together alongside the characters.
- **Drama:** Let emotional moments breathe through simple, honest exchanges instead of stiff melodrama.
- **Action:** Keep movement, distance, and danger crystal clear; trim long internal thoughts during fast scenes.

---

## 8. Fablefold Markdown Formatting Conventions

Fablefold renders chapter Markdown safely with distinct visual styling for narration, dialogue, standalone action beats, and scene headings:

- **Chapter Heading (in workspace chapter files):** `# Chapter N: Title`
- **Scene Headings:** Use level-3 headings (`###`) for time, date, or location shifts (for example, `### Late Afternoon, Out on the Pearl Current`).
- **Narration:** Ordinary Markdown paragraphs separated by blank lines.
- **Character Dialogue:**
  - *Speaker-labeled dialogue* (`**Character Name:** "Spoken line."`) for ensemble or dialogue-driven stories. Keep speaker names free of periods `.` (for example, `**LANGLEY:**`) so Fablefold's reader parser recognizes every dialogue block cleanly.
  - *Standard prose dialogue* when a universe explicitly specifies `literary-prose`.
- **Standalone Action Beats:** Short italicized single-paragraph physical beats (`*He closed his brass case and looked out over the water.*`), used naturally and sparingly.
- **Scene Breaks:** Standard Markdown horizontal rule (`---`).
- **Immersive Story Components:** Fablefold supports optional interactive fenced blocks (`fablefold-scene`, `fablefold-document`, `fablefold-diagram`) rendered in Immersive mode (and cleanly skipped or flattened in Classic mode), alongside a universe-level `COMPANION_DATA.json` file for spoiler-gated maps, character webs, and clue logs. Follow [`IMMERSIVE_COMPONENTS.md`](./IMMERSIVE_COMPONENTS.md) for JSON schemas, strict chapter-gating rules, and reusable component patterns across any story or genre.
- **Prohibited Markup:** Never embed raw HTML (`<div>`, `<script>`, `<span>`), `javascript:`/`data:` URLs, or unverified external images.

---

## 9. Editorial Quality Checklist

Before marking any chapter ready for publication, check all five dimensions:

1. **Simple, Everyday English:** Can a non-native English reader understand every sentence on the first try without looking up obscure words or archaic terms?
2. **Dialogue & Flow:** Does dialogue carry roughly half the chapter, sounding like real people talking with natural contractions and back-and-forth reactions?
3. **Short, Comfortable Paragraphs:** Are paragraphs light, visual, and easy to scan on a phone screen with zero prose walls?
4. **Story & Character Integrity:** Are all plot events, clues, character voices, emotional stakes, and relationships preserved completely?
5. **Continuity & Clean Formatting:** Do dates, names, locations, and Fablefold Markdown rules (`src/lib/reader/blocks.ts`, zero em dashes, zero raw HTML) match `TIMELINE.md` and `CONTINUITY.md`?

---

## 10. Final Principle

Fablefold stories are meant to be enjoyed. Keep the worlds deep, the plots sharp, and the English simple enough to read effortlessly from the first page to the last.
