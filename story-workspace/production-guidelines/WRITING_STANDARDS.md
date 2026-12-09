# Universal Writing Standards

These standards apply to every story produced for Fablefold, regardless of genre, tone, setting, or whether the story uses an original cast or optional canon packs.

## 1. Narrative Priority & Long-Form Craft

- **Write long-form fiction, not chat transcripts.** Narration anchors the reader in place, time, sensory atmosphere, physical movement, and interiority. Dialogue emerges from scenes rather than replacing them.
- **Show scene grounding early.** Establish where characters are, what the room or setting feels like, and what is already in motion before rapid dialogue begins.
- **Avoid chat-roleplay artifacts.** Do not include out-of-character brackets, stat HUDs, ASCII boxes, system prompts, or meta commentary addressed to a reader or operator.
- **Earn pacing shifts.** Let quiet emotional beats breathe with full paragraphs and reserve clipped, rapid exchanges for genuine argument, panic, comedy, or action.
- **Maintain consistent point of view and tense.** Choose the POV structure (e.g. close third-person, rotating third-person limited, first-person) and narrative tense in `STORY_METADATA.md` and `STORY_BIBLE.md`, and hold it consistently within each scene.

## 2. Dialogue, Action, and Scene Formatting (Fablefold Markdown)

Fablefold renders chapter Markdown safely with distinct visual treatments for narration, dialogue, action beats, and scene headings. Follow these formatting conventions so chapters render cleanly without raw HTML:

- **Narration:** Write ordinary Markdown paragraphs separated by blank lines.
- **Scene Headings:** Use level-3 headings (`###`) for clear time, date, or location shifts when the story uses scene markers (for example: `### 06:15 AM - Old Ferry Dock` or `### Tuesday Evening, Harbor Archive`).
- **Character Dialogue:** Two formats are supported depending on the story's narrative style:
  1. *Standard literary prose dialogue* integrated inside narration paragraphs (recommended for atmospheric or literary fiction).
  2. *Speaker-labeled dialogue* (`**Character Name:** "Spoken line."`) for ensemble-heavy or dialogue-driven chapters where fast banter benefits from explicit speaker cues. Any character name is supported dynamically.
- **Standalone Action Beats:** When using speaker-labeled dialogue, standalone physical beats or silent reactions between lines may be written as an italicized paragraph (`*She set the ledger down without looking up.*`).
- **Scene Breaks:** Use a standard Markdown horizontal rule (`---`) between scenes when a heading is unnecessary.
- **Prohibited Markup:** Never embed raw HTML (`<div>`, `<script>`, `<span>`, inline styles), `javascript:` links, or unverified external images.

## 3. Dialogue Craft Principles

- **Natural rhythm over rigid turn-taking.** Characters do not deliver polite, equal-length speeches in sequence. Vary line lengths from a single sharp reaction to a fuller explanation when the moment warrants it.
- **Interruptions with purpose.** Characters may cut one another off when urgency, impatience, or emotion justifies it, rather than forcing an interruption on every exchange.
- **Distinct voices without caricature.** Differentiate characters through word choice, sentence rhythm, priorities, and what they notice or evade, rather than repeating the same catchphrase or gag in every scene.
- **Subtext and action.** Pair speech with concrete gestures, silences, and physical context so readers feel tension or warmth without every emotion being stated aloud.

## 4. Chapter Structure & Pacing

- Every chapter should have a clear dramatic turn: a question raised, a relationship shifted, a secret uncovered, a decision made, or a cost paid.
- Avoid recapping the previous chapter in the opening paragraph unless a time skip genuinely requires brief orientation.
- Do not force every member of an ensemble into every chapter. Use only the characters whose presence serves the scene.
- End chapters on resonance, momentum, or deliberate quiet rather than artificial cliffhangers on every installment.

## 5. Revision & Quality Assurance Checklist

Before marking any chapter ready for publishing:

1. **Voice check:** Cover the character names and verify each speaking line still sounds unmistakably like that character.
2. **Prose balance:** Confirm narration, setting, and physical blocking carry equal weight alongside dialogue.
3. **Continuity check:** Cross-check character knowledge, physical locations, time of day, objects, and emotional carry-over against the universe's `TIMELINE.md` and `CONTINUITY_LOG.md`.
4. **Clarity & polish:** Trim redundant filler phrases, repeated beats, and accidental tense or pronoun slips.
5. **Formatting check:** Confirm valid clean Markdown with zero raw HTML, zero production notes, and accurate chapter numbering.
