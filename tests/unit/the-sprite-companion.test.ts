import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { parseChapterMarkdown } from "@/lib/reader/blocks";
import { filterCompanionForChapter, type StoryCompanionData } from "@/lib/reader/companion";

describe("The Sprite Story Guide (strict zero-spoiler chapter gating)", () => {
  const companionPath = path.resolve(
    process.cwd(),
    "story-workspace/universes/the-sprite-a-world-divided/COMPANION_DATA.json",
  );
  const rawJson = fs.readFileSync(companionPath, "utf8");
  const companionData = JSON.parse(rawJson) as StoryCompanionData;
  const totalLocations = companionData.map?.locations.length ?? 0;

  it("contains zero prohibited dashes, HTML tags, or canon omissions", () => {
    expect(rawJson).not.toMatch(/[—–]/);
    expect(rawJson).not.toMatch(/<[a-zA-Z][^>]*>/);
    expect(rawJson.toLowerCase()).not.toContain("langley");
  });

  it("exposes only Chapter 1 locations and survivors on Chapter 1", () => {
    const ch1 = filterCompanionForChapter(companionData, 1);
    expect(ch1).not.toBeNull();
    if (!ch1) {
      return;
    }

    expect(ch1.stats.unlockedLocations).toBe(2);
    expect(ch1.stats.unlockedCharacters).toBe(8);
    expect(ch1.stats.unlockedCodex).toBe(2);

    const lockedNodes = ch1.map?.locations.filter((loc) => loc.locked) ?? [];
    expect(lockedNodes.length).toBe(totalLocations - 2);
    for (const locked of lockedNodes) {
      expect(Object.keys(locked).sort()).toEqual(["id", "locked", "lockedLabel", "x", "y"]);
    }

    const serialized = JSON.stringify(ch1);
    for (const futureTerm of [
      "Central Spire",
      "New Meridian",
      "Hollow Shaft",
      "Glassline",
      "Seed-01",
      "Legior",
      "Colonel Vance",
      "Martin Okafor",
    ]) {
      expect(serialized).not.toContain(futureTerm);
    }
  });

  it("unlocks all 24 chapters monotonically with valid links and reaches 100% at Chapter 24", () => {
    let prevLocations = 0;
    let prevCharacters = 0;
    let prevCodex = 0;

    for (let chapter = 1; chapter <= 24; chapter++) {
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

    const ch24 = filterCompanionForChapter(companionData, 24);
    expect(ch24?.stats.unlockedLocations).toBe(totalLocations);
    expect(ch24?.stats.unlockedCharacters).toBe(companionData.characters?.length);
    expect(ch24?.stats.unlockedCodex).toBe(companionData.codex?.length);
    expect(ch24?.stats.unlockedTimeline).toBe(companionData.timeline?.length);
    expect(ch24?.guideConfig.tabs.map).toBe("Sprite Basin");
    expect(ch24?.map?.mode).toBe("world");
  });

  it("links every Sprite chapter scene strictly to unlocked map locations and characters", () => {
    const chaptersDir = path.resolve(
      process.cwd(),
      "story-workspace/universes/the-sprite-a-world-divided/chapters",
    );
    const files = fs
      .readdirSync(chaptersDir)
      .filter((f) => f.endsWith(".md"))
      .sort();
    expect(files).toHaveLength(24);

    files.forEach((file, idx) => {
      const chNum = idx + 1;
      const filtered = filterCompanionForChapter(companionData, chNum)!;
      const unlockedLocIds = new Set(
        (filtered.map?.locations ?? []).filter((l) => !l.locked).map((l) => l.id),
      );
      const unlockedCharIds = new Set(filtered.characters.map((c) => c.id));

      const body = fs
        .readFileSync(path.join(chaptersDir, file), "utf8")
        .replace(/^# .*\n+/, "");
      const blocks = parseChapterMarkdown(body);
      expect(blocks.some((b) => b.type === "code")).toBe(false);

      const scenes = blocks.filter((b) => b.type === "scene");
      expect(scenes.length).toBeGreaterThanOrEqual(3);
      for (const scene of scenes) {
        if (scene.type !== "scene") continue;
        expect(scene.locationId).toBeTruthy();
        expect(unlockedLocIds.has(scene.locationId!)).toBe(true);
        for (const cid of scene.activeCharacters ?? []) {
          expect(unlockedCharIds.has(cid)).toBe(true);
        }
      }
    });
  });
});
