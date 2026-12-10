# Production Log: The Four Crowns

## Project Parameters

- **Title:** The Four Crowns
- **Slug:** `the-four-crowns`
- **Target Chapters:** 32 (4 Acts of 8 chapters each)
- **Style Standards:** Simple Conversational Novel Style (`WRITING_STANDARDS.md`) + active `antislop` (During mode) + `antislop-copywriting` (zero em dashes, everyday B1/B2 English even in historical settings, ~50% dialogue / ~50% narration, short paragraphs)
- **Canon Pack:** `yuu-household` (read-only baseline, adapted to historical maritime AU)

## Phase Tracking

| Phase | Status | Notes |
|---|---|---|
| Phase 1: Repository Inspection | Complete | Verified guidelines, `yuu-household` canon pack, `src/lib/reader/blocks.ts`, Supabase project link, and Git repository state. |
| Phase 2: Story Preparation | Complete | Authored all 11 internal production documents (`STORY_METADATA.md` through `WORLD_BUILDING.md`). |
| Phase 3: Initial 32-Chapter Manuscript & 6-Pass QA | Complete | Completed initial 32-chapter draft and 6-pass continuity/editorial QA. |
| Phase 4: Simple Conversational Novel Style Rewrite (Ch. 1 to 32) | Complete | Updated `WRITING_STANDARDS.md` globally; rewrote Chapter 1 for user review and approval, then rewrote Chapters 2 to 32 preserving 100% of plot, characters, clues, and continuity in plain everyday English. |
| Phase 5: Final Readability, Parser & Antislop Gate | Complete | Verified all 32 chapters: 130,525 manuscript words (130,317 reader body words), 52% dialogue blocks, max paragraph 78 words, 0 em dashes, 0 en dashes, 0 raw HTML, 0 banned jargon/anachronisms, strictly `she/her` for Yuusei and L.A.N.G.L.E.Y., and 5,629 clean `src/lib/reader/blocks.ts` blocks. |
| Phase 6: Supabase Publication & GitHub Delivery | Complete | Removed test story `the-station-beyond-midnight` locally and from Supabase; updated all 32 chapters of `the-four-crowns` in linked Supabase project `vgsrlpbheqhlvblaclmh` with verified readback; verified unit tests; pushed to `origin/main`. |
| Phase 7: Full 32-Chapter Story Guide & Tier 3 Directive Rollout | Complete | Expanded spoiler-gated `COMPANION_DATA.json` across Chapters 1 to 32 (17 locations, 15 routes, 30 characters, 28 relationships, 31 codex entries); enriched Chapters 3 to 32 with verified `fablefold-scene`, `fablefold-document`, and `fablefold-diagram` directives (191 total across 32 chapters); published and read back cleanly from Supabase. |

## Final QA Verification Summary

- **Manuscript Chapter Files:** 32/32 (`01-the-ocean-between-crowns.md` through `32-a-new-horizon.md`)
- **Total Word Count:** 130,525 prose words / 130,793 stored reader words (`chapters.word_count` excluding directive code blocks)
- **Dialogue / Narration Balance:** 52% dialogue blocks (`2,793` dialogue, `2,474` narration, `154` action) alongside `191` parsed interactive directives (`134` scene mood, `38` document, `19` diagram) across `5,819` parsed reader blocks
- **Paragraph Comfort:** Max paragraph length `78` words across all 32 chapters (`0` paragraphs over 85 words)
- **Readability & Antislop Checks:** PASS (0 em dashes, 0 en dashes, 0 stray double hyphens, 0 raw HTML tags, 0 fallback `code` directive blocks, 0 AI buzzwords, 0 placeholders)
- **Canon & Period Checks:** PASS (0 banned references, 0 anachronisms, all 12 protagonists + L.A.N.G.L.E.Y. represented with 95 to 193 dialogue lines each, strictly `she/her` for Yuusei and L.A.N.G.L.E.Y.)
- **Story Guide Gating:** PASS (`filterCompanionForChapter` verified monotonically from Chapter 1 through Chapter 32: Ch. 1 unlocks 4/17 areas & 5 characters; Ch. 2 unlocks 7/17 areas & 11 characters; Ch. 32 unlocks 17/17 areas, 30 characters, 28 relationships, 31 codex entries with zero future-chapter leaks)
- **Supabase Readback Verification:** PASS (`the-four-crowns` published/completed, 32/32 chapters ordered 1 to 32 with non-null `published_at`, `story_companions.data` populated, and clean Markdown parser validation)
