# Universal Writing Standards — Accessible Cinematic Novel Style

These standards apply to every story produced for Fablefold unless a specific universe explicitly requests a different writing style in its `STORY_METADATA.md` and `STORY_BIBLE.md`. They remain strictly cast-agnostic and apply regardless of genre, setting, or whether a story uses an original cast or optional canon packs.

---

## 1. Core Writing Philosophy

The default Fablefold writing style is **Accessible Cinematic Novel Style**.

The goal is to write immersive, emotionally engaging novels that are easy and comfortable to read without sacrificing narrative depth, atmosphere, worldbuilding, or complexity.

- Write like a professionally crafted modern novel—never a screenplay, chat transcript, roleplay log, or simplified summary.
- Prioritize clear communication, natural English, strong characterization, purposeful descriptions, meaningful dialogue, visual reading comfort, and smooth narrative flow.
- Readers should be able to picture and understand every beat without rereading sentences to decode what happened.
- Avoid chat-roleplay artifacts: no out-of-character brackets, stat HUDs, ASCII boxes, system prompts, or meta commentary addressed to a reader or operator.
- Maintain a consistent point of view and narrative tense within each scene, documented in `STORY_METADATA.md` and `STORY_BIBLE.md`.

---

## 2. Language and Readability

Use natural, accessible English as the default.

- **Prefer:** Familiar vocabulary, clear sentence construction, direct descriptions, natural dialogue, varied sentence lengths, and precise wording.
- **Avoid unnecessarily:** Overly ornate literary vocabulary, tangled multi-clause sentences, stacked metaphors, abstract descriptions, and decorative technical jargon that does not serve the scene.
- **Simplify the delivery, not the story.** Complex mysteries, historical cover-ups, political conflicts, scientific concepts, and nuanced emotional themes are welcome—communicate them clearly.
- Use advanced or technical terms when they fit the setting or plot, and make unfamiliar concepts easy to follow through context, dialogue, or character reactions.

### Validation Example

- **Too dense:** *"His smile never faltered, yet the warmth never reached the corners of his eyes behind the rimless lenses."*
- **Accessible cinematic direction:** *"His smile stayed polite, but his eyes were cold."*

Use this as a compass for clarity and natural rhythm—keep the prose atmospheric and expressive without making readers wrestle with the phrasing.

---

## 3. Narration and Selective Description

Narration anchors the reader in place, mood, and interiority, and every descriptive detail should earn its space.

- Use narration purposefully to establish location, atmosphere, weather, character appearance, physical movement, emotional states, environmental clues, and worldbuilding context.
- **Describe selectively.** Focus on the details that matter to the scene rather than cataloging every object, gesture, sound, or surface in a room.
- Do not repeat the same environmental mood using multiple stacked metaphors.
- Do not narrate information that dialogue or physical action has already communicated clearly.
- Establish scene grounding early so readers immediately know where characters are and what is already in motion.

---

## 4. Paragraph and Visual Formatting

Visual reading comfort—especially on mobile screens—is essential.

- Use shorter, visually separated paragraphs by default.
- Focus most paragraphs on one main idea, action, or observation.
- Separate distinct physical actions, speaker turns, or shifts in focus into clean paragraphs to control pacing.
- Avoid heavy walls of prose unless a longer paragraph naturally holds a unified thought or atmospheric beat.
- Do not artificially break every single sentence into its own paragraph; aim for smooth, breathable rhythm rather than choppy whitespace.
- Give spoken dialogue its own clean lines.

---

## 5. Dialogue and Character Interaction

Use meaningful dialogue generously to bring scenes and relationships alive.

- Characters should speak because they have something real to ask, challenge, notice, hide, argue over, or share—not merely to feed exposition to the reader.
- Encourage natural back-and-forth: questions and replies, disagreements, purposeful interruptions, emotional reactions, shared deductions, character-specific humor, and quiet interpersonal moments.
- Let characters react directly to one another rather than taking turns delivering isolated speeches.
- When an investigation uncovers a clue, let characters discuss what it means and disagree on next steps instead of summarizing everything in narration.
- Do not force jokes into tense scenes, and do not force every member of an ensemble to speak in every scene.

### Narration-to-Dialogue Balance

As a loose starting guideline, aim for roughly:
- **55–65% narration**
- **35–45% dialogue**

Adjust naturally for genre and scene purpose (an atmospheric horror sequence may lean heavier on narration; a family discussion or argument may lean heavier on dialogue). Never pad empty chatter just to hit a ratio.

---

## 6. Character Expression and Emotional Range

Character profiles establish behavioral foundations, never rigid scripts.

- Avoid repeating the same dominant trait or catchphrase in every scene: no constant shouting from blunt characters, constant stammering from shy characters, constant lecturing from analytical characters, constant laziness from laid-back characters, constant jokes from playful characters, or unbreakable composure from responsible leaders.
- Give characters genuine emotional range—fear, anger, curiosity, embarrassment, sadness, frustration, warmth, affection, doubt, exhaustion, confidence, and quiet courage.
- Let story events leave visible emotional marks and allow gradual, earned growth across chapters.

---

## 7. Narrative Pacing and Genre Application

Maintain a deliberate, engaging pace where every scene accomplishes a clear purpose: advancing the plot, developing a character or relationship, revealing a clue, building atmosphere, raising tension, or showing consequences.

- Do not rush key moments just to pack more plot into a chapter, and do not stretch minor actions with filler description.
- Alternate naturally between investigation, character interaction, emotional quiet, atmospheric tension, and conflict.
- End chapters on resonance, momentum, or earned quiet rather than forced cliffhangers on every installment.

### Genre Application

- **Horror:** Build dread gradually through silence, sensory detail, uncertainty, and believable reactions. Avoid over-explaining supernatural phenomena or relying on cheap jump scares.
- **Mystery:** Present clues cleanly enough for readers to follow, let characters debate reasonable theories, and ensure revelations pay off earlier evidence.
- **Drama:** Let emotional shifts unfold through behavior, subtext, and honest exchanges rather than melodrama.
- **Action:** Keep spatial blocking and movement crystal clear; trim long internal monologues during urgent beats and carry physical consequences forward.

---

## 8. Fablefold Markdown Formatting Conventions

Fablefold renders chapter Markdown safely with distinct visual treatments for narration, dialogue, standalone action beats, and scene headings:

- **Chapter Heading (in workspace chapter files):** `# Chapter N — Title`
- **Scene Headings:** Use level-3 headings (`###`) for clear time, date, or location shifts (e.g., `### Tuesday, 10:20 AM — Municipal Archive`).
- **Narration:** Ordinary Markdown paragraphs separated by blank lines.
- **Character Dialogue:**
  - *Speaker-labeled dialogue* (`**Character Name:** "Spoken line."`) for ensemble-heavy or dialogue-driven stories. Keep speaker-labeled blocks primarily focused on spoken lines, placing surrounding physical movements cleanly in short narration or italicized action paragraphs so dialogue boxes stay crisp and readable. (Note: speaker names must avoid periods `.` so Fablefold's reader parser classifies them as dialogue blocks.)
  - *Standard literary prose dialogue* integrated inside narration paragraphs when a universe specifies `literary-prose`.
- **Standalone Action Beats:** Italicized single-paragraph physical beats or silent reactions (`*She set the ledger down without looking up.*`), used naturally and sparingly.
- **Scene Breaks:** Standard Markdown horizontal rule (`---`).
- **Prohibited Markup:** Never embed raw HTML (`<div>`, `<script>`, `<span>`, inline styles), `javascript:`/`data:` URLs, or unverified external images.

---

## 9. Editorial Quality Checklist

Before marking any chapter ready for publication, verify all five dimensions:

1. **Readability:** Every sentence reads cleanly on the first pass; vocabulary fits the tone without unnecessary complexity; technical or historical details are understandable in context.
2. **Paragraphs:** Paragraphs are visually comfortable and focused; long blocks are justified; dialogue lines and speaker changes are clearly separated.
3. **Dialogue:** Conversations feel natural and interactive; characters respond to one another rather than delivering isolated speeches; narration does not drown out active interaction.
4. **Characterization:** Characters show distinct voices, believable emotional range, and earned reactions beyond single-trait stereotypes.
5. **Pacing & Continuity:** Descriptions are purposeful; repetitive passages are cut; important moments have room to land; chronology, locations, clues, and clean Markdown formatting align with `TIMELINE.md` and `CONTINUITY.md`.

---

## 10. Final Principle

Fablefold stories should be easy to follow without feeling shallow, detailed without feeling exhausting, and rich in both narration and dialogue. Readers should feel immersed in the world—never tested by the prose.
