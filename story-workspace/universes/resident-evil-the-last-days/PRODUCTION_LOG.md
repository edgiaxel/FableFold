# Production Log: Resident Evil: The Last Days

## Project Parameters

- **Title:** Resident Evil: The Last Days
- **Slug:** `resident-evil-the-last-days`
- **Structure:** 20 chapters plus 1 Epilogue (`21` sequential chapter entries)
- **Style Standards:** Simple Conversational Novel Style (`WRITING_STANDARDS.md`) + `antislop` + `antislop-copywriting` (zero em dashes, zero en dashes, zero inline boldface outside dialogue speaker tags, everyday B1/B2 English, balanced dialogue/narration, short paragraphs)
- **Canon Pack:** `yuu-household` (read-only baseline, adapted to September 1998 Raccoon City AU)

## Phase Tracking

| Phase | Status | Notes |
|---|---|---|
| Phase 1: Repository & Guideline Inspection | Complete | Verified guidelines, `yuu-household` canon pack, `src/lib/reader/blocks.ts`, `src/lib/reader/companion.ts`, and isolated git worktree `story/resident-evil-the-last-days`. |
| Phase 2: Internal Production Suite | Complete | Authored all 10 production documents (`STORY_METADATA.md`, `STORY_BIBLE.md`, `CHARACTERS.md`, `WORLD_BUILDING.md`, `TIMELINE.md`, `SURVIVAL_SYSTEMS.md`, `REFUGEE_COMMUNITIES.md`, `STORY_OUTLINE.md`, `CONTINUITY.md`, `RESOURCE_TRACKER.md`). |
| Phase 3: Sequential 21-Chapter Manuscript | Complete | Drafted Chapters 1 through 20 plus Epilogue sequentially with ledger and resource updates after every batch. |
| Phase 4: Formatting & Continuity QA Audit | Complete | Normalized all speaker labels (`**LANGLEY:**`, zero periods in speaker tags), stripped all non-speaker inline boldface, verified timeline/headcounts/injuries/weapons/1998 tech across all 21 chapters (`0` errors, `0` warnings). |
| Phase 5: Story Guide & Parser Validation | Complete | Created spoiler-gated `COMPANION_DATA.json` (15 locations, 10 routes, 31 characters, 15 relationships, 18 codex entries) and verified `filterCompanionForChapter` monotonically across Chapters 1 through 21 alongside `parseChapterMarkdown` (`3,609` blocks, `122` interactive directives, `0` fallback code blocks). |
| Phase 6: Application & Build Verification | Complete | Verified via `npm run typecheck`, `npm run lint`, `npm test` (20 unit tests passed, 4 skipped), and `npm run build` in isolated worktree. |
| Phase 7: Supabase Publication & Git Delivery | Complete | Published to linked Supabase project `vgsrlpbheqhlvblaclmh` with verified authenticated/admin readback + anon RLS checks (`86,381` DB words across 21 ordered chapters + spoiler-gated Story Guide); committed and pushed cleanly to `story/resident-evil-the-last-days`. |

## Final QA Summary

- **Manuscript Files:** 21 / 21 (`01-an-ordinary-evening.md` through `21-epilogue-another-morning.md`)
- **Total Word Count:** 86,381 prose words (excluding `fablefold-*` directive blocks and top H1 chapter headings)
- **Dialogue / Narration Balance:** 48% dialogue blocks overall across `3,609` parsed reader blocks (`100` scene moods, `13` documents, `9` tactical/flow diagrams, `0` fallback code blocks)
- **Paragraph Comfort:** Max paragraph length <= 80 words across all 21 chapters
- **Readability & Hygiene Checks:** PASS (`0` em dashes, `0` en dashes, `0` inline boldface outside speaker labels, `0` dotted speaker tags, `0` raw HTML, `0` post-1998 tech terms, `0` placeholders, strict `she/her` for all 13 household members)
- **Story Guide Gating:** PASS (`filterCompanionForChapter` verified cleanly for Chapters 1 through 21 with zero future-chapter leaks)
