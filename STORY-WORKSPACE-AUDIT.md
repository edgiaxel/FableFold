# Fablefold Story Workspace Audit

**Audit Date:** 2026-12-13  
**Workspace Root:** `/home/axel/Development/FableFold/story-workspace/`  
**Scope:** Complete directory inventory, continuity classification, preservation vs. removal actions, and future remake notes.

---

## 1. Workspace Structure Summary (Post-Consolidation)

| Path | Role | Current Status | Notes |
| :--- | :--- | :--- | :--- |
| `story-workspace/README.md` | Workspace index & operational rules | Updated | Enforces two categories (`SACRED-TIMELINE`, `AU`) and Axel self-insert exclusion. |
| `story-workspace/canon-packs/` | Shared canon packs (`README.md`, `yuu-household/`) | Consolidated | `yuu-household/` holds 11 top-level guides + 13 character profiles (`01-yuuna.md`–`13-langley.md`) aligned to Sacred Timeline. |
| `story-workspace/production-guidelines/` | Authoring, continuity, component & publishing rules | Updated | 7 files: `CONTINUITY_RULES.md`, `CHARACTER_DESIGN_GUIDELINES.md`, `WRITING_STANDARDS.md`, `PUBLISHING_GUIDELINES.md`, `IMMERSIVE_COMPONENTS.md`, `STORY_CREATION_WORKFLOW.md`, `STORY_PRODUCTION_PROMPT_TEMPLATE.md`. |
| `story-workspace/universes/` | Active stories & series (`README.md` + 4 active universes) | Audited | Houses `hogwarts-other-side-great-hall`, `resident-evil-the-last-days`, `the-four-crowns`, and excluded `the-sprite-a-world-divided`. |
| `story-workspace/source-material/` | Historical unredacted reference file (`household-full-reference.md`) | Preserved (Excluded) | Local gitignored pre-migration reference; never fed to story generation or published. |
| `story-workspace/archive/` | — | Absent *(Deleted by Owner)* | Project owner removed the December archive and explicitly declined archival for `ito-college`. |

---

## 2. Story & Universe Inventory

| Slug / Folder | Title | Category | Workspace & DB Status | Chapters (Meta / DB) | Words (Meta / DB) | Decision & Action |
| :--- | :--- | :---: | :--- | :---: | :---: | :--- |
| **`december-at-the-yuu-household`** *(previous)* | *December at the Yuu Household* | Superseded Household | **Removed** *(also deleted from `archive/` by owner)* | `32` -> `0` | `36,240` -> `0` | **Removed permanently.** Obsolete pre-Fukuoka baseline; future rewrite will use the consolidated `SACRED-TIMELINE`. |
| **`ito-college`** *(previous)* | *Between Classes & Heartbeats* | Obsolete `AU` | **Removed** *(deleted directly per owner directive)* | `33` -> `0` | `148,076` -> `0` | **Removed permanently.** Centered on Axel; deleted from `universes/`, `tests/unit/`, and Supabase (`55498714-4e37-443c-b94a-8812bd9aba09`). See Remake Notes (§3). |
| **`hogwarts-other-side-great-hall`** | *Hogwarts: The Other Side of the Great Hall* (Books 1–8) | `AU` | Series root `draft` (`published` Books 1–3; `draft` Books 4–8) | `54` pub / `148` planned (`54` DB) | `136,340` meta / `137,569` DB | **Preserved.** Updated root + 8 `BOOK_METADATA.md` files to `continuity_category: "AU"`; chapters & human Langley AU untouched. |
| **`resident-evil-the-last-days`** | *Resident Evil: The Last Days* | `AU` | `published` / `completed` | `21` / `21` | `86,381` / `86,381` | **Preserved.** Updated metadata/bible wording to remove Axel strings without touching any of the 21 chapters. |
| **`the-four-crowns`** | *The Four Crowns* | `AU` | `published` / `completed` | `32` / `32` | `130,525` / `130,793` | **Preserved.** Updated metadata to `continuity_category: "AU"`; all 32 chapters untouched. |
| **`the-sprite-a-world-divided`** | *The Sprite: A World Divided* | `AU` *(Owner Exclusion)* | `published` / `completed` | `24` / `24` | `85,259` / `85,259` | **Preserved Unmodified.** Owner-authorized exclusion (`"keep that as it is for the sprite dont modify anything"`); 0 edits made. |

**Active Totals:** `6` published story volumes across `4` active universes totaling **`131`** published chapters and **`440,002`** DB words (`46,432 + 45,379 + 45,758 + 86,381 + 130,793 + 85,259`), plus `5` planned draft sequel folders (`94` planned unwritten chapters) in `hogwarts-other-side-great-hall`. Currently **zero** published `SACRED-TIMELINE` stories exist (awaiting future canon stories such as the new *December at the Yuu Household*).

---

## 3. Requirements Recorded for Future `ito-college` Remake

Before deleting `ito-college` (*Between Classes & Heartbeats*, `55498714-4e37-443c-b94a-8812bd9aba09`, `33` chapters, `148,076` words, Indonesian university romance/slice-of-life AU), its structural state and remake requirements were recorded:
- **Why Retired:** Centered on **Axel** (19, Digital Media) as primary viewpoint anchor, Nadia's love interest, and household brother figure, alongside room/dorm ties (`Bagas`, `Fajar`, `Tania`, `Nadia`).
- **Remake Requirements:**
  1. Classify under `continuity_category: "AU"` (`canon_packs: ["yuu-household"]`), independent from Sacred Timeline events in Fukuoka.
  2. Cast strictly from the **13 Yuu Household members** (`12` sisters + `Langley Verica`, adapted cleanly as `human-au` or `droid` per AU brief) plus genuinely independent college supporting characters—with **zero Axel** and **zero renamed surrogate protagonist**.
  3. Rebuild `STORY_BIBLE.md`, `CHARACTERS.md`, `STORY_OUTLINE.md`, `CHAPTER_SUMMARIES.json`, and `COMPANION_DATA.json` through the standardized ChatGPT -> Greg pipeline (`STORY_CREATION_WORKFLOW.md`) and follow Accessible Cinematic Novel Style (~1,800–2,200 words/chapter).
