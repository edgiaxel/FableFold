import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { parseChapterMarkdown } from "@/lib/reader/blocks";
import { filterCompanionForChapter, type StoryCompanionData } from "@/lib/reader/companion";
import { VALID_SCENE_ATMOSPHERES, VALID_SCENE_EFFECTS, VALID_SCENE_MOODS } from "@/lib/reader/immersive";

const STORY_DIR = path.resolve(
  process.cwd(),
  "story-workspace/universes/resident-evil-the-last-days",
);

describe("Resident Evil: The Last Days (Chapters 1 to 21)", () => {
  it("parses all 21 chapters cleanly with valid scenes and zero fallback code blocks", () => {
    const chaptersDir = path.join(STORY_DIR, "chapters");
    const files = fs.readdirSync(chaptersDir).filter((f) => f.endsWith(".md")).sort();
    expect(files).toHaveLength(21);

    files.forEach((file, idx) => {
      const content = fs.readFileSync(path.join(chaptersDir, file), "utf8");
      const padded = String(idx + 1).padStart(2, "0");
      expect(file.startsWith(padded)).toBe(true);
      expect(content).not.toMatch(/[—–]/);
      expect(content).not.toMatch(/(?<!-)--(?!-)/);
      expect(content).not.toMatch(/<[a-zA-Z][^>]*>/);

      const body = content.replace(/^# .*\n+/, "");
      const blocks = parseChapterMarkdown(body);
      expect(blocks.some((b) => b.type === "code")).toBe(false);
      const scenes = blocks.filter((b) => b.type === "scene");
      expect(scenes.length).toBeGreaterThanOrEqual(4);
      for (const scene of scenes) {
        if (scene.type !== "scene") continue;
        expect(VALID_SCENE_MOODS.has(scene.mood)).toBe(true);
        expect(VALID_SCENE_ATMOSPHERES.has(scene.atmosphere)).toBe(true);
        expect(VALID_SCENE_EFFECTS.has(scene.effect)).toBe(true);
      }
    });
  });

  it("gates Story Guide companion data and scene links strictly across Chapters 1 to 21", () => {
    const rawJson = fs.readFileSync(path.join(STORY_DIR, "COMPANION_DATA.json"), "utf8");
    expect(rawJson).not.toMatch(/[—–]|--/);
    expect(rawJson).not.toMatch(/<[a-zA-Z][^>]*>/);

    const companionData = JSON.parse(rawJson) as StoryCompanionData;
    const ch1 = filterCompanionForChapter(companionData, 1);
    expect(ch1?.stats.unlockedLocations).toBe(4);
    expect(JSON.stringify(ch1)).not.toContain("Hollow Creek Farmstead");
    expect(JSON.stringify(ch1)).not.toContain("Fairview Mill");

    let prevLocations = 0;
    let prevCharacters = 0;
    let prevCodex = 0;
    const chaptersDir = path.join(STORY_DIR, "chapters");
    const files = fs.readdirSync(chaptersDir).filter((f) => f.endsWith(".md")).sort();

    files.forEach((file, idx) => {
      const chNum = idx + 1;
      const filtered = filterCompanionForChapter(companionData, chNum)!;
      expect(filtered.stats.unlockedLocations).toBeGreaterThanOrEqual(prevLocations);
      expect(filtered.stats.unlockedCharacters).toBeGreaterThanOrEqual(prevCharacters);
      expect(filtered.stats.unlockedCodex).toBeGreaterThanOrEqual(prevCodex);
      prevLocations = filtered.stats.unlockedLocations;
      prevCharacters = filtered.stats.unlockedCharacters;
      prevCodex = filtered.stats.unlockedCodex;

      const unlockedLocIds = new Set(
        (filtered.map?.locations ?? []).filter((l) => !l.locked).map((l) => l.id),
      );
      const unlockedCharIds = new Set(filtered.characters.map((c) => c.id));
      const body = fs.readFileSync(path.join(chaptersDir, file), "utf8").replace(/^# .*\n+/, "");
      const blocks = parseChapterMarkdown(body);
      for (const scene of blocks) {
        if (scene.type !== "scene") continue;
        expect(scene.locationId).toBeTruthy();
        expect(unlockedLocIds.has(scene.locationId!)).toBe(true);
        for (const cid of scene.activeCharacters ?? []) {
          expect(unlockedCharIds.has(cid)).toBe(true);
        }
      }
    });

    const ch21 = filterCompanionForChapter(companionData, 21);
    expect(ch21?.stats.unlockedLocations).toBe(companionData.map?.locations.length);
    expect(ch21?.stats.unlockedCharacters).toBe(companionData.characters?.length);
    expect(ch21?.stats.unlockedCodex).toBe(companionData.codex?.length);
    expect(ch21?.stats.unlockedTimeline).toBe(companionData.timeline?.length);
    expect(ch21?.guideConfig.tabs.map).toBe("Arklay Map");
  });
});
