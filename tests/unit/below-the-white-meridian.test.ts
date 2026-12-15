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
  "story-workspace/universes/below-the-white-meridian",
);

describe("Below the White Meridian (Chapters 1 to 18)", () => {
  it("parses all 18 chapters cleanly with zero prohibited dashes, HTML, male pronouns, or excluded characters", () => {
    const chaptersDir = path.join(STORY_DIR, "chapters");
    const files = fs
      .readdirSync(chaptersDir)
      .filter((file) => file.endsWith(".md"))
      .sort();

    expect(files).toHaveLength(18);

    files.forEach((file, idx) => {
      const content = fs.readFileSync(path.join(chaptersDir, file), "utf8");
      const padded = String(idx + 1).padStart(2, "0");
      expect(file.startsWith(padded)).toBe(true);
      expect(content).not.toMatch(/[—–]/);
      expect(content).not.toMatch(/(?<!-)--(?!-)/);
      expect(content).not.toMatch(/<[a-zA-Z][^>]*>/);
      expect(content.toLowerCase()).not.toContain("edgi axel");
      expect(content.toLowerCase()).not.toContain("axel zeed");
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

  it("validates spoiler-free chapter summaries for Chapters 1 to 18", () => {
    const summariesPath = path.join(STORY_DIR, "CHAPTER_SUMMARIES.json");
    const chaptersDir = path.join(STORY_DIR, "chapters");
    const entries = JSON.parse(fs.readFileSync(summariesPath, "utf8")) as SummaryEntry[];
    const mdFiles = fs
      .readdirSync(chaptersDir)
      .filter((file) => file.endsWith(".md"))
      .sort();

    expect(entries).toHaveLength(18);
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

  it("gates Story Guide companion data strictly across Chapters 1 to 18 with zero leaks", () => {
    const companionPath = path.join(STORY_DIR, "COMPANION_DATA.json");
    const rawJson = fs.readFileSync(companionPath, "utf8");
    expect(rawJson).not.toMatch(/[—–]|--/);
    expect(rawJson).not.toMatch(/<[a-zA-Z][^>]*>/);

    const companionData = JSON.parse(rawJson) as StoryCompanionData;
    const ch1 = filterCompanionForChapter(companionData, 1);
    expect(ch1).not.toBeNull();
    expect(ch1?.stats.unlockedLocations).toBe(3);

    const serializedCh1 = JSON.stringify(ch1);
    expect(serializedCh1).not.toContain("Sub-Level -4 Containment Vault");
    expect(serializedCh1).not.toContain("Protocol GLASS-ZERO");
    expect(serializedCh1).not.toContain("Project Glass Meridian");
    expect(serializedCh1).not.toContain("North Surface Bleed Stack");

    const ch8 = filterCompanionForChapter(companionData, 8);
    const serializedCh8 = JSON.stringify(ch8);
    expect(serializedCh8).not.toContain("Protocol GLASS-ZERO");
    expect(serializedCh8).not.toContain("Sub-Level -4 Containment Vault");

    let prevLocations = 0;
    let prevCharacters = 0;
    let prevCodex = 0;
    for (let chapter = 1; chapter <= 18; chapter++) {
      const filtered = filterCompanionForChapter(companionData, chapter);
      expect(filtered).not.toBeNull();
      expect(filtered!.stats.unlockedLocations).toBeGreaterThanOrEqual(prevLocations);
      expect(filtered!.stats.unlockedCharacters).toBeGreaterThanOrEqual(prevCharacters);
      expect(filtered!.stats.unlockedCodex).toBeGreaterThanOrEqual(prevCodex);
      prevLocations = filtered!.stats.unlockedLocations;
      prevCharacters = filtered!.stats.unlockedCharacters;
      prevCodex = filtered!.stats.unlockedCodex;
    }

    const ch18 = filterCompanionForChapter(companionData, 18);
    expect(ch18?.stats.unlockedLocations).toBe(companionData.map?.locations.length);
    expect(ch18?.stats.unlockedCharacters).toBe(companionData.characters?.length);
    expect(ch18?.stats.unlockedCodex).toBe(companionData.codex?.length);
    expect(ch18?.guideConfig.tabs.map).toBe("Outpost Plan");
    expect(ch18?.map?.mode).toBe("floorplan");
    expect(ch18?.map?.levels).toHaveLength(4);
    expect(ch18?.map?.rooms).toHaveLength(10);
    expect(ch18?.timeline).toHaveLength(9);
  });

  it("ensures every chapter scene uses unlocked Outpost Shirahoshi rooms/locations and zero spoilers", () => {
    const companionData = JSON.parse(
      fs.readFileSync(path.join(STORY_DIR, "COMPANION_DATA.json"), "utf8"),
    ) as StoryCompanionData;
    const files = fs
      .readdirSync(path.join(STORY_DIR, "chapters"))
      .filter((file) => file.endsWith(".md"))
      .sort();

    files.forEach((file, idx) => {
      const chNum = idx + 1;
      const content = fs.readFileSync(path.join(STORY_DIR, "chapters", file), "utf8");
      const blocks = parseChapterMarkdown(content);
      const filtered = filterCompanionForChapter(companionData, chNum)!;
      const unlockedPlaceIds = new Set([
        ...(filtered.map?.locations ?? []).filter((l) => !l.locked).map((l) => l.id),
        ...(filtered.map?.rooms ?? []).filter((r) => !r.locked).map((r) => r.id),
      ]);
      const unlockedCharIds = new Set(filtered.characters.map((c) => c.id));

      const scenes = blocks.filter((b) => b.type === "scene");
      expect(scenes.length).toBeGreaterThan(0);
      for (const sc of scenes) {
        if (sc.locationId) {
          expect(unlockedPlaceIds.has(sc.locationId)).toBe(true);
        }
        for (const cid of sc.activeCharacters ?? []) {
          expect(unlockedCharIds.has(cid)).toBe(true);
        }
      }
    });
  });
});
