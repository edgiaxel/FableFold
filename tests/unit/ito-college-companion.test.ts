import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { parseChapterMarkdown } from "@/lib/reader/blocks";
import { filterCompanionForChapter, type StoryCompanionData } from "@/lib/reader/companion";

describe("Between Classes & Heartbeats Story Guide (strict 33-chapter zero-spoiler gating)", () => {
  const companionPath = path.resolve(
    process.cwd(),
    "story-workspace/universes/ito-college/COMPANION_DATA.json",
  );
  const rawJson = fs.readFileSync(companionPath, "utf8");
  const companionData = JSON.parse(rawJson) as StoryCompanionData;
  const totalLocations = companionData.map?.locations.length ?? 0;

  it("contains zero prohibited dashes, raw HTML tags, or Langley acronyms", () => {
    expect(rawJson).not.toMatch(/[—–]/);
    expect(rawJson).not.toContain("--");
    expect(rawJson).not.toMatch(/<[a-zA-Z][^>]*>/);
    expect(rawJson).not.toMatch(/L\.A\.N\.G\.L\.E\.Y|\*\*LANGLEY:|\bLANGLEY\b/);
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
      "Banyuwangi",
      "Draft B",
      "Ruang Sipil Digital",
      "Hillside Villa",
    ]) {
      expect(serialized).not.toContain(futureTerm);
    }
  });

  it("unlocks Chapters 1 through 33 monotonically with valid links and zero early spoilers", () => {
    let prevLocations = 0;
    let prevCharacters = 0;
    let prevCodex = 0;

    for (let chapter = 1; chapter <= 33; chapter++) {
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

      if (chapter < 13) {
        expect(JSON.stringify(filtered)).not.toContain("Officially dating");
      }
      if (chapter < 22) {
        expect(JSON.stringify(filtered)).not.toContain("Painfully broken up");
      }
      if (chapter < 33) {
        expect(JSON.stringify(filtered)).not.toContain("Hillside Villa");
      }
    }

    const ch33 = filterCompanionForChapter(companionData, 33);
    expect(ch33?.stats.unlockedLocations).toBe(totalLocations);
    expect(ch33?.stats.unlockedCharacters).toBe(companionData.characters?.length);
    expect(ch33?.stats.unlockedCodex).toBe(companionData.codex?.length);
  });

  it("parses all 33 chapters cleanly with zero fallback code blocks, prohibited punctuation, or acronyms", () => {
    const chaptersDir = path.resolve(
      process.cwd(),
      "story-workspace/universes/ito-college/chapters",
    );
    const chapterFiles = fs.readdirSync(chaptersDir).filter((f) => f.endsWith(".md")).sort();
    expect(chapterFiles).toHaveLength(33);

    for (const file of chapterFiles) {
      const markdown = fs.readFileSync(path.join(chaptersDir, file), "utf8");
      expect(markdown).not.toMatch(/[—–]/);
      expect(markdown).not.toMatch(/L\.A\.N\.G\.L\.E\.Y|\*\*LANGLEY:|\bLANGLEY\b/);
      const blocks = parseChapterMarkdown(markdown);
      expect(blocks.length).toBeGreaterThan(20);
      expect(blocks.some((b) => b.type === "code")).toBe(false);
    }
  });
});
