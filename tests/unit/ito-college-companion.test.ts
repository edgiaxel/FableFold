import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { parseChapterMarkdown } from "@/lib/reader/blocks";
import { filterCompanionForChapter, type StoryCompanionData } from "@/lib/reader/companion";

describe("Between Classes & Heartbeats Story Guide (strict zero-spoiler chapter gating)", () => {
  const companionPath = path.resolve(
    process.cwd(),
    "story-workspace/universes/ito-college/COMPANION_DATA.json",
  );
  const rawJson = fs.readFileSync(companionPath, "utf8");
  const companionData = JSON.parse(rawJson) as StoryCompanionData;
  const totalLocations = companionData.map?.locations.length ?? 0;

  it("contains zero prohibited dashes or raw HTML tags", () => {
    expect(rawJson).not.toMatch(/[—–]/);
    expect(rawJson).not.toContain("--");
    expect(rawJson).not.toMatch(/<[a-zA-Z][^>]*>/);
  });

  it("exposes only Chapter 1 locations and characters at Chapter 1 with locked future pins", () => {
    const ch1 = filterCompanionForChapter(companionData, 1);
    expect(ch1).not.toBeNull();
    if (!ch1) {
      return;
    }

    expect(ch1.stats.unlockedLocations).toBe(6);
    expect(ch1.stats.unlockedCharacters).toBe(23);
    expect(ch1.stats.unlockedCodex).toBe(3);

    const lockedNodes = ch1.map?.locations.filter((loc) => loc.locked) ?? [];
    expect(lockedNodes.length).toBe(totalLocations - 6);
    for (const locked of lockedNodes) {
      expect(Object.keys(locked).sort()).toEqual(["id", "locked", "lockedLabel", "x", "y"]);
    }

    const serialized = JSON.stringify(ch1);
    for (const futureTerm of [
      "Kopi Pelita",
      "Adrian Wijaya",
      "Raka Mahendra",
      "Arga Pratama",
      "Bima Santoso",
      "Kenji Watanabe",
      "Doctor Hadi",
      "Student Activity Center",
    ]) {
      expect(serialized).not.toContain(futureTerm);
    }
  });

  it("unlocks Chapters 1 through 4 monotonically with valid links and keeps future chapters sealed", () => {
    let prevLocations = 0;
    let prevCharacters = 0;
    let prevCodex = 0;

    for (let chapter = 1; chapter <= 4; chapter++) {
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

    const ch4 = filterCompanionForChapter(companionData, 4);
    expect(ch4?.stats.unlockedLocations).toBe(10);
    expect(ch4?.stats.unlockedCharacters).toBe(companionData.characters?.length);
    expect(ch4?.stats.unlockedCodex).toBe(companionData.codex?.length);
    expect(JSON.stringify(ch4)).not.toContain("Campus Auditorium");
    expect(JSON.stringify(ch4)).not.toContain("Jalan Kenanga North Gate");
  });

  it("parses all published chapters cleanly with zero fallback code blocks or prohibited punctuation", () => {
    const chaptersDir = path.resolve(
      process.cwd(),
      "story-workspace/universes/ito-college/chapters",
    );
    const chapterFiles = fs.readdirSync(chaptersDir).filter((f) => f.endsWith(".md")).sort();
    expect(chapterFiles).toHaveLength(4);

    for (const file of chapterFiles) {
      const markdown = fs.readFileSync(path.join(chaptersDir, file), "utf8");
      expect(markdown).not.toMatch(/[—–]/);
      const blocks = parseChapterMarkdown(markdown);
      expect(blocks.length).toBeGreaterThan(20);
      expect(blocks.some((b) => b.type === "code")).toBe(false);
    }
  });
});
