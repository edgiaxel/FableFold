# Genre Module · Mystery / Detective / Thriller

> **Layer 2 guideline — flexible, not mandatory.** Apply alongside [`UNIVERSAL_STORYTELLING_STANDARDS.md`](../UNIVERSAL_STORYTELLING_STANDARDS.md) when Mystery, Detective, or Thriller is the story's primary or secondary genre.

## 1. Narrative Purpose & Reader Experience
Engage the reader's curiosity, pattern recognition, and tension through **questions worth solving**, **evidence**, **investigation**, **misdirection**, **escalation**, and **logically satisfying answers**.

- **Mystery / Detective:** Centers on uncovering hidden truth—who, why, how, or what actually happened.
- **Thriller:** Centers on urgency, danger, ticking clocks, pursuit, leverage, or preventing impending harm. (Both often combine smoothly.)

## 2. Information Architecture & Private Clue Ledger
Every Mystery / Detective / Thriller **must** maintain a private, production-only clue ledger using [`CLUE_AND_CONTINUITY_LEDGER_TEMPLATE.md`](../CLUE_AND_CONTINUITY_LEDGER_TEMPLATE.md). Track:
- The clue or detail and where it first appears
- What the **reader** knows at that moment
- What **each key character** knows (and doesn't know)
- Its **actual significance** (truth hidden from reader)
- Whether it is `genuine`, `misleading` (red herring), or `incomplete`
- When and how it becomes relevant
- Whether it is resolved

**Strict separation:** Never expose the production clue ledger or spoil future relevance in `COMPANION_DATA.json`, chapter summaries, or narrator warnings ("Remember this—it will matter later"). Emphasize important details naturally using [`WRITING_STANDARDS.md`](../WRITING_STANDARDS.md) Reader Attention Details.

## 3. Fair-Play & Logical Consistency
- Give attentive readers a reasonable chance to spot crucial clues before the final reveal.
- **Twists must reinterpret established facts, never arbitrarily contradict them.**
- Distinguish cleanly between what is proven fact, witness belief, hypothesis, and unknown gap.
- Check alibis, travel times, lock/access rules, and message timing against the Timeline Ledger.

## 4. Storytelling Structures & Pacing
- Supports whodunits, inverted ("howcatchem") mysteries, procedural investigations, conspiracy arcs, locked-room puzzles, cat-and-mouse thrillers, or dual timeline reveals.
- Alternate investigation/discovery, false leads or pressure spikes, synthesis/deduction, and personal consequences.
- Raise thriller tension by narrowing options, time, resources, or trust—not merely adding bigger fights.

## 5. Prose Style & Vocabulary
- Crisp, observant, unambiguous prose. Keep physical details (doors, times, receipts, handwriting, distances, wording of statements) exact enough that readers can recall and compare them accurately later.
- Technical, forensic, legal, or intelligence terms should be explained in context without textbook lectures.

## 6. Dialogue & Exposition
- Subtext matters: evasions, over-specific answers, changed stories, silence, and defensive pivots reveal as much as confessions.
- Avoid characters explaining deductions to people who already knew the same clues, and avoid dumping an entire solution monologue with zero prior setup.

## 7. Character Development
- Show how bias, loyalty, guilt, pride, ambition, or blind spots distort how investigators and suspects interpret evidence.
- Antagonists and culprits need believable motives, practical methods, and understandable risk calculations.

## 8. Conflict & Stakes
- Pair intellectual puzzles with human stakes: reputation, freedom, safety, grief, complicity, betrayal, or protecting someone vulnerable.

## 9. Scene Construction & Transitions
- Every investigation scene should shift the board: add a fact, eliminate a theory, expose a lie, create a complication, or increase pressure.
- Abrupt cuts work deliberately in thrillers when used to jump across parallel clock pressure—always re-orient place and time swiftly.

## 10. Worldbuilding Requirements
- Establish practical constraints early: who has authority to search, how fast records/tests take, communication limits, surveillance/evidence realities, and institutional friction.

## 11. Common Mistakes to Avoid
- Withholding vital facts the POV character clearly sees just to cheat a surprise twist.
- Introducing the real culprit or decisive clue in the final chapter with zero earlier footprint.
- Contradicting earlier timestamps, witness quotes, or physical layout.
- Confusing vague confusion with genuine mystery.
- Leaking hidden solution clues inside `COMPANION_DATA.json` codex entries before `unlockChapter`.

## 12. Climax & Resolution
- Deliver a fair, earned revelation/confrontation where earlier details click together cleanly.
- Follow the reveal with consequences—emotional, legal, relational, or personal—not an instant curtain drop the second the answer is spoken.

## 13. Combining with Other Genres
- **+ Horror:** Unreliable perception and dread heighten every clue and make investigation dangerous.
- **+ Cyberpunk / Sci-Fi:** Surveillance, data trails, and systemic tech rules shape both crimes and loopholes.
- **+ Historical Fiction:** Period forensics, records, and social access shape what can realistically be discovered.
