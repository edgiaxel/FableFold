import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { parseChapterMarkdown } from "@/lib/reader/blocks";
import { filterCompanionForChapter, type StoryCompanionData } from "@/lib/reader/companion";
import { formatSummaryBullets, parseChapterSummary } from "@/lib/reader/summary";

interface SummaryEntry {
  chapterNumber: number;
  title: string;
  bullets: string[];
}

const STORY_DIR = path.resolve(
  process.cwd(),
  "story-workspace/universes/the-hunger-game",
);

describe("The Hunger Game: Twelve Women, One Survivor (Chapters 1 to 22)", () => {
  it("parses all 22 chapters cleanly with zero prohibited dashes, HTML, male pronouns, or excluded characters", () => {
    const chaptersDir = path.join(STORY_DIR, "chapters");
    const files = fs
      .readdirSync(chaptersDir)
      .filter((file) => file.endsWith(".md"))
      .sort();

    expect(files).toHaveLength(22);

    files.forEach((file, idx) => {
      const content = fs.readFileSync(path.join(chaptersDir, file), "utf8");
      const padded = String(idx + 1).padStart(2, "0");
      expect(file.startsWith(padded)).toBe(true);
      expect(content).not.toMatch(/[—–]/);
      expect(content).not.toMatch(/(?<!-)--(?!-)/);
      expect(content).not.toMatch(/<[a-zA-Z][^>]*>/);
      expect(content.toLowerCase()).not.toContain("edgi axel");
      expect(content.toLowerCase()).not.toContain("axel zeed");
      expect(content.toLowerCase()).not.toContain("langley");
      expect(content.toLowerCase()).not.toContain("vienna");
      expect(content).not.toMatch(/\b(he|him|his|himself)\b/i);

      const bodyWithoutTitle = content.replace(/^# .*\n+/, "");
      const strippedDirectives = bodyWithoutTitle.replace(/```fablefold-[\s\S]*?```/g, "");
      const wordCount = strippedDirectives.trim().split(/\s+/).length;
      expect(wordCount).toBeGreaterThanOrEqual(1500);
      expect(wordCount).toBeLessThanOrEqual(2500);

      const blocks = parseChapterMarkdown(bodyWithoutTitle);
      expect(blocks.length).toBeGreaterThan(20);
      expect(blocks.some((b) => b.type === "dialogue")).toBe(true);
      expect(blocks.some((b) => b.type === "narration")).toBe(true);
      expect(blocks.some((b) => b.type === "code")).toBe(false);
    });
  });

  it("validates spoiler-free chapter summaries for Chapters 1 to 22", () => {
    const summariesPath = path.join(STORY_DIR, "CHAPTER_SUMMARIES.json");
    const chaptersDir = path.join(STORY_DIR, "chapters");
    const entries = JSON.parse(fs.readFileSync(summariesPath, "utf8")) as SummaryEntry[];
    const mdFiles = fs
      .readdirSync(chaptersDir)
      .filter((file) => file.endsWith(".md"))
      .sort();

    expect(entries).toHaveLength(22);
    entries.forEach((entry, index) => {
      expect(entry.chapterNumber).toBe(index + 1);
      expect(entry.bullets.length).toBeGreaterThanOrEqual(3);
      expect(entry.bullets.length).toBeLessThanOrEqual(5);
      for (const bullet of entry.bullets) {
        expect(bullet).not.toMatch(/[—–]|--|</);
      }
      const formatted = formatSummaryBullets(entry.bullets);
      expect(parseChapterSummary(formatted)?.bullets).toHaveLength(entry.bullets.length);

      const mdHeader = fs
        .readFileSync(path.join(chaptersDir, mdFiles[index]!), "utf8")
        .split("\n")
        .slice(0, 5)
        .join("\n")
        .toLowerCase();
      expect(mdHeader).toContain(entry.title.toLowerCase());
    });
  });

  it("gates Story Guide companion data strictly across Chapters 1 to 22 with zero leaks", () => {
    const companionPath = path.join(STORY_DIR, "COMPANION_DATA.json");
    const rawJson = fs.readFileSync(companionPath, "utf8");
    expect(rawJson).not.toMatch(/[—–]|--/);
    expect(rawJson).not.toMatch(/<[a-zA-Z][^>]*>/);

    const companionData = JSON.parse(rawJson) as StoryCompanionData;
    const ch1 = filterCompanionForChapter(companionData, 1);
    expect(ch1).not.toBeNull();
    expect(ch1?.stats.unlockedLocations).toBe(4);

    const serializedCh1 = JSON.stringify(ch1);
    expect(serializedCh1).not.toContain("Storm Conduit Tunnels");
    expect(serializedCh1).not.toContain("Mercy General Hospital");
    expect(serializedCh1).not.toContain("AEGIS-IX");
    expect(serializedCh1).not.toContain("Pier 1 West Breakwater");

    const ch9 = filterCompanionForChapter(companionData, 9);
    const serializedCh9 = JSON.stringify(ch9);
    expect(serializedCh9).toContain("Metro Spire Plaza & Fountain");
    expect(serializedCh9).not.toContain("Underground Parking B2 & Hangar B");
    expect(serializedCh9).not.toContain("AEGIS-IX MK-IV Siege Walker");
    expect(serializedCh9).not.toContain("Lone Survivor");

    const ch17 = filterCompanionForChapter(companionData, 17);
    expect(JSON.stringify(ch17)).not.toContain("AEGIS-IX MK-IV Siege Walker");
    expect(JSON.stringify(ch17)).not.toContain("West Plaza Atrium");

    let prevLocations = 0;
    let prevCharacters = 0;
    let prevCodex = 0;
    for (let chapter = 1; chapter <= 22; chapter++) {
      const filtered = filterCompanionForChapter(companionData, chapter);
      expect(filtered).not.toBeNull();
      expect(filtered!.stats.unlockedLocations).toBeGreaterThanOrEqual(prevLocations);
      expect(filtered!.stats.unlockedCharacters).toBeGreaterThanOrEqual(prevCharacters);
      expect(filtered!.stats.unlockedCodex).toBeGreaterThanOrEqual(prevCodex);
      prevLocations = filtered!.stats.unlockedLocations;
      prevCharacters = filtered!.stats.unlockedCharacters;
      prevCodex = filtered!.stats.unlockedCodex;
    }

    const ch22 = filterCompanionForChapter(companionData, 22);
    expect(ch22?.stats.unlockedLocations).toBe(companionData.map?.locations.length);
    expect(ch22?.stats.unlockedCharacters).toBe(companionData.characters?.length);
    expect(ch22?.stats.unlockedCodex).toBe(companionData.codex?.length);
    expect(ch22?.stats.unlockedTimeline).toBe(companionData.timeline?.length);
    expect(ch22?.guideConfig.tabs.map).toBe("Kuroshima Map");
    expect(ch22?.map?.mode).toBe("location");

    const chaptersDir = path.join(STORY_DIR, "chapters");
    const mdFiles = fs.readdirSync(chaptersDir).filter((f) => f.endsWith(".md")).sort();
    mdFiles.forEach((file, idx) => {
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
