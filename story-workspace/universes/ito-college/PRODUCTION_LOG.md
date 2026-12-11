# Production Log: Between Classes & Heartbeats

## Project Parameters

- **Title:** Between Classes & Heartbeats
- **Slug:** `ito-college`
- **Target Structure:** 32 main chapters + Epilogue (33 entries), 4,000 to 5,500 words per main chapter plus 2,500 to 3,500 words Epilogue (~130,000 to 160,000 words total)
- **Style Standards:** Simple Conversational Novel Style (`production-guidelines/WRITING_STANDARDS.md`) + active `antislop` & `antislop-copywriting` rules (zero em dashes, zero en dashes, zero double hyphens, everyday B1/B2 English, ~50% dialogue / ~50% narration, short paragraphs <= 85 words)
- **Canon Pack:** `yuu-household` (read-only baseline, adapted as ordinary human university students in modern Ardhana, Indonesia; Axel as principal protagonist; strict `she/her` for all 12 sisters including Yuusei and Langley Verina)

## Milestone Progress

| Phase / Milestone | Status | Notes |
|---|---|---|
| Milestone 1 — Workspace, Docs & Ch 1–4 | Complete | Authored complete 33-chapter internal production suite and drafted Chapters 1–4 (`17,467` prose words). |
| Langley Naming Update (Retroactive) | Complete | Renamed `L.A.N.G.L.E.Y.` / `**LANGLEY:**` to `Langley Verina` / `Langley` / `Ley-chan` / `**Langley:**` across Chapters 1–4, all workspace docs, Story Guide, and tests (`0` remaining acronym forms). |
| Waves 1–7 — Chapters 5–33 | Complete | Drafted Chapters 5 through 32 plus Epilogue Chapter 33 (`148,076` total prose words across 33 chapters; every main chapter `4,069`–`5,077` words; Epilogue `2,801` words) with `CONTINUITY.md` updated after every chapter. |
| Story Guide (`1..33`) & Automated QA | Complete | Expanded `COMPANION_DATA.json` across Chapters 1–33 (18 locations, 15 routes, 42 characters, 27 relationship edges, 12 codex entries); verified zero-spoiler monotonic gating, `parseChapterMarkdown` (`0` fallback code blocks), `typecheck`, `lint`, `test`, and `build`. |
| Supabase Publication & GitHub Delivery | Complete | Published complete `ito-college` (`published` / `completed`, `33` chapters, `148,076` words, `story_companions`) to linked Supabase project `vgsrlpbheqhlvblaclmh` with verified admin readback, anon RLS (`0/0/0`), authenticated reader checks, and clean push to `origin/main`. |

## Final QA Verification Summary (Chapters 1–33)

- **Manuscript Files:** `33 / 33` (`01-first-day-at-ito.md` through `33-epilogue-a-few-years-later.md`)
- **Total Prose Word Count:** `148,076` prose words (excluding top H1 headings and `fablefold-*` fenced directive blocks)
  - Main chapters (1–32): min `4,069` (`02`), max `5,077` (`05`)
  - Epilogue (33): `2,801` words
- **Paragraph Comfort & Hygiene:** Max paragraph `84` words (`<= 85`), `0` em dashes, `0` en dashes, `0` stray `--` outside `---`, `0` raw HTML, `0` inline boldface outside speaker labels, `0` periods in speaker tags, `0` acronym/all-caps Langley forms, `0` fallback `code` blocks across `parseChapterMarkdown`.
- **Canon & Pronoun Integrity:** Zero sibling romance; all 12 sisters (strictly checked Yuusei) and Langley Verina strictly `she/her`; all 14 household members and full supporting cast resolved with believable four-year arcs.
