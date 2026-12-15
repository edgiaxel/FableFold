import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { parseChapterMarkdown } from "@/lib/reader/blocks";
import { filterCompanionForChapter, type StoryCompanionData } from "@/lib/reader/companion";

const PUBLISHED_BOOKS = [
  { folder: "book-01-first-years", expectedChapters: 18, expectedTimeline: 12 },
  { folder: "book-02-chamber-beneath-castle", expectedChapters: 18, expectedTimeline: 12 },
  { folder: "book-03-shadows-of-azkaban", expectedChapters: 18, expectedTimeline: 12 },
  { folder: "book-04-tournament-year", expectedChapters: 20, expectedTimeline: 14 },
] as const;

describe("Hogwarts: The Other Side of the Great Hall (Books 1-4 QA & Story Guides)", () => {
  for (const book of PUBLISHED_BOOKS) {
    const bookDir = path.resolve(
      process.cwd(),
      "story-workspace/universes/hogwarts-other-side-great-hall",
      book.folder,
    );
    const companionPath = path.join(bookDir, "COMPANION_DATA.json");
    const rawJson = fs.readFileSync(companionPath, "utf8");
    const companionData = JSON.parse(rawJson) as StoryCompanionData;
    const totalLocations = companionData.map?.locations.length ?? 0;

    it(`${book.folder} Story Guide contains zero prohibited dashes, HTML, or stray names`, () => {
      expect(rawJson).not.toMatch(/[—–]/);
      expect(rawJson).not.toContain("--");
      expect(rawJson).not.toMatch(/<[a-zA-Z][^>]*>/);
      expect(rawJson).not.toMatch(/\bAxel\b/i);
    });

    it(`${book.folder} Story Guide unlocks monotonically across chapters 1..${book.expectedChapters}`, () => {
      const ch1 = filterCompanionForChapter(companionData, 1);
      expect(ch1).not.toBeNull();
      if (!ch1) {
        return;
      }

      const lockedAtCh1 = ch1.map?.locations.filter((loc) => loc.locked) ?? [];
      expect(ch1.stats.unlockedLocations + lockedAtCh1.length).toBe(totalLocations);
      for (const locked of lockedAtCh1) {
        expect(Object.keys(locked).sort()).toEqual(["id", "locked", "lockedLabel", "x", "y"]);
      }

      let prevLocations = 0;
      let prevCharacters = 0;
      let prevCodex = 0;

      for (let chapter = 1; chapter <= book.expectedChapters; chapter++) {
        const filtered = filterCompanionForChapter(companionData, chapter);
        expect(filtered).not.toBeNull();
        if (!filtered) {
          return;
        }

        expect(filtered.stats.unlockedLocations).toBeGreaterThanOrEqual(prevLocations);
        expect(filtered.stats.unlockedCharacters).toBeGreaterThanOrEqual(prevCharacters);
        expect(filtered.stats.unlockedCodex).toBeGreaterThanOrEqual(prevCodex);

        prevLocations = filtered.stats.unlockedLocations;
        prevCharacters = filtered.stats.unlockedCharacters;
        prevCodex = filtered.stats.unlockedCodex;

        const unlockedLocationIds = new Set(
          (filtered.map?.locations ?? []).filter((l) => !l.locked).map((l) => l.id),
        );
        const unlockedCharacterIds = new Set(filtered.characters.map((c) => c.id));

        for (const route of filtered.map?.routes ?? []) {
          expect(unlockedLocationIds.has(route.from)).toBe(true);
          expect(unlockedLocationIds.has(route.to)).toBe(true);
        }
        for (const rel of filtered.relationships) {
          expect(unlockedCharacterIds.has(rel.from)).toBe(true);
          expect(unlockedCharacterIds.has(rel.to)).toBe(true);
        }
      }

      const finalState = filterCompanionForChapter(companionData, book.expectedChapters);
      expect(finalState?.stats.unlockedLocations).toBe(totalLocations);
      expect(finalState?.stats.unlockedCharacters).toBe(companionData.characters?.length);
      expect(finalState?.stats.unlockedCodex).toBe(companionData.codex?.length);
      expect(finalState?.timeline).toHaveLength(book.expectedTimeline);
      expect(finalState?.guideConfig.tabs.map).toBeTruthy();
    });

    it(`${book.folder} chapters (${book.expectedChapters}) parse cleanly with unlocked scene locations and characters`, () => {
      const chaptersDir = path.join(bookDir, "chapters");
      const chapterFiles = fs
        .readdirSync(chaptersDir)
        .filter((f) => f.endsWith(".md"))
        .sort();
      expect(chapterFiles).toHaveLength(book.expectedChapters);

      chapterFiles.forEach((file, idx) => {
        const chNum = idx + 1;
        const markdown = fs.readFileSync(path.join(chaptersDir, file), "utf8");
        expect(markdown).not.toMatch(/[—–]/);
        expect(markdown).not.toMatch(/<[a-zA-Z][^>]*>/);
        expect(markdown).not.toMatch(/\bAxel\b/i);

        const blocks = parseChapterMarkdown(markdown);
        expect(blocks.length).toBeGreaterThan(20);
        expect(blocks.some((b) => b.type === "code")).toBe(false);

        const filtered = filterCompanionForChapter(companionData, chNum)!;
        const unlockedLocIds = new Set(
          (filtered.map?.locations ?? []).filter((l) => !l.locked).map((l) => l.id),
        );
        const unlockedCharIds = new Set(filtered.characters.map((c) => c.id));
        const scenes = blocks.filter((b) => b.type === "scene");
        expect(scenes.length).toBeGreaterThan(0);
        for (const sc of scenes) {
          if (sc.locationId) {
            expect(unlockedLocIds.has(sc.locationId)).toBe(true);
          }
          for (const cid of sc.activeCharacters ?? []) {
            expect(unlockedCharIds.has(cid)).toBe(true);
          }
        }
      });
    });
  }
});
