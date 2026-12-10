# Production Log: The Four Crowns

## Project Parameters

- **Title:** The Four Crowns
- **Slug:** `the-four-crowns`
- **Target Chapters:** 32 (4 Acts of 8 chapters each)
- **Target Manuscript Length:** 100,000 to 120,000 words (~3,100 to 3,800 words/chapter)
- **Style Standards:** Accessible Cinematic Novel Style (`WRITING_STANDARDS.md`) + active `antislop` (During mode) + `antislop-copywriting` (zero em dashes, natural voice, varied rhythm, verified facts)
- **Canon Pack:** `yuu-household` (read-only baseline, adapted to historical maritime AU)

## Phase Tracking

| Phase | Status | Notes |
|---|---|---|
| Phase 1: Repository Inspection | Complete | Verified `WRITING_STANDARDS.md`, `yuu-household` canon pack, `src/lib/reader/blocks.ts`, Supabase project link, and Git repository state. |
| Phase 2: Story Preparation | Complete | Authored all 11 production documents (`STORY_METADATA.md`, `STORY_BIBLE.md`, `WORLD_BUILDING.md`, `POLITICAL_FACTIONS.md`, `NAVAL_REFERENCE.md`, `CHARACTERS.md`, `HISTORICAL_RECORDS.md`, `TIMELINE.md`, `STORY_OUTLINE.md`, `CONTINUITY.md`, `PRODUCTION_LOG.md`). |
| Phase 3: Full Manuscript Writing (Ch. 1 to 32) | Complete | Completed all 32 chapters across Acts I to IV in `chapters/01-*.md` through `chapters/32-*.md`. |
| Phase 4: Six-Pass Editorial & Antislop Revision | Complete | Executed 6-pass review across all 4 acts (Structure, Characterization, Worldbuilding/Naval Realism, Continuity, Readability/Antislop, Final Polish) and applied surgical continuity, realism, and readability edits directly to chapter files. |
| Phase 5: Final QA & Delivery Gate | Complete | Verified 32 chapters, 117,348 manuscript words (117,140 body words), 0 em dashes, 0 en dashes, 0 raw HTML, 0 paragraphs >90 words, 0 banned lore/anachronisms, strictly `she/her` pronouns for Yuusei and L.A.N.G.L.E.Y., and 100% clean `src/lib/reader/blocks.ts` parsing (4,935 blocks). |
| Phase 6: Supabase Publication & GitHub Delivery | Complete | Upserted story (`82fe357f-6df3-4872-afb2-6e98a86b8c72`) and all 32 chapters to linked Supabase project `vgsrlpbheqhlvblaclmh` with verified readback (`publication_status: published`, `completion_status: completed`), verified Fablefold test suite, and delivered to `origin/main`. |

## Final QA Verification Summary

- **Manuscript Chapter Files:** 32/32 (`01-the-ocean-between-crowns.md` through `32-a-new-horizon.md`)
- **Total Word Count:** 117,348 words (manuscript files) / 117,140 words (stored reader body text)
- **Dialogue / Narration Balance:** 2,310 dialogue blocks, 2,287 narration blocks, 139 action blocks across 4,935 parsed reader blocks
- **Readability & Antislop Checks:** PASS (0 em dashes, 0 en dashes, 0 stray double hyphens, 0 raw HTML tags, 0 AI buzzwords, 0 negative-parallelism clichés, 0 paragraphs >90 words)
- **Canon & Period Checks:** PASS (0 banned references, 0 anachronisms, all 12 protagonists + L.A.N.G.L.E.Y. represented with balanced speaking roles, strictly `she/her` for Yuusei and L.A.N.G.L.E.Y.)
- **Supabase Readback Verification:** PASS (story published, 32/32 chapters ordered 1 to 32 with non-null `published_at` and clean Markdown parser validation)
