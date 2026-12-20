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

const STORY_DIR = path.resolve(process.cwd(), "story-workspace/universes/one-warfare");

describe("One Warfare (Batch 1: Chapters 1 to 6)", () => {
  it("parses Chapters 1 to 6 cleanly with zero prohibited dashes, raw HTML, bad speaker labels, or self-inserts", () => {
    const chaptersDir = path.join(STORY_DIR, "chapters");
    const files = fs
      .readdirSync(chaptersDir)
      .filter((file) => file.endsWith(".md"))
      .sort();

    expect(files).toHaveLength(6);

    files.forEach((file, idx) => {
      const content = fs.readFileSync(path.join(chaptersDir, file), "utf8");
      const padded = String(idx + 1).padStart(2, "0");
      expect(file.startsWith(padded)).toBe(true);
      expect(content).not.toMatch(/[—–]/);
      expect(content).not.toMatch(/(?<!-)--(?!-)/);
      expect(content).not.toMatch(/<[a-zA-Z][^>]*>/);
      expect(content.toLowerCase()).not.toContain("edgi axel");
      expect(content.toLowerCase()).not.toContain("axel zeed");
      expect(content).not.toMatch(/\*\*[^*\r\n]*\.[^*\r\n]*:\*\*/);

      const bodyWithoutTitle = content.replace(/^# .*\r?\n+/, "");
      const blocks = parseChapterMarkdown(bodyWithoutTitle);
      expect(blocks.length).toBeGreaterThan(20);
      expect(blocks.some((b) => b.type === "dialogue")).toBe(true);
      expect(blocks.some((b) => b.type === "narration")).toBe(true);
      expect(blocks.some((b) => b.type === "code")).toBe(false);

      const speakerNames = blocks
        .filter((b) => b.type === "dialogue")
        .map((b) => b.speaker);
      expect(speakerNames.every((s) => !s.includes("."))).toBe(true);
      expect(speakerNames.some((s) => s.includes("L.A.N.G.L.E.Y."))).toBe(false);
    });
  });

  it("validates spoiler-free chapter summaries for Chapters 1 to 6", () => {
    const entries = JSON.parse(
      fs.readFileSync(path.join(STORY_DIR, "CHAPTER_SUMMARIES.json"), "utf8"),
    ) as SummaryEntry[];
    const mdFiles = fs
      .readdirSync(path.join(STORY_DIR, "chapters"))
      .filter((file) => file.endsWith(".md"))
      .sort();

    expect(entries).toHaveLength(6);
    entries.forEach((entry, index) => {
      expect(entry.chapterNumber).toBe(index + 1);
      expect(entry.bullets.length).toBeGreaterThanOrEqual(3);
      expect(entry.bullets.length).toBeLessThanOrEqual(5);
      for (const bullet of entry.bullets) {
        expect(bullet).not.toMatch(/[—–]|--|</);
        expect(bullet.toLowerCase()).not.toContain("redwater");
        expect(bullet.toLowerCase()).not.toContain("po-8841-cx");
        expect(bullet.toLowerCase()).not.toContain("bramov");
      }
      const formatted = formatSummaryBullets(entry.bullets);
      expect(parseChapterSummary(formatted)?.bullets).toHaveLength(entry.bullets.length);

      const mdHeader = fs
        .readFileSync(path.join(STORY_DIR, "chapters", mdFiles[index]!), "utf8")
        .split("\n")
        .slice(0, 3)
        .join("\n")
        .toLowerCase();
      expect(mdHeader).toContain(entry.title.toLowerCase());
    });
  });

  it("gates Story Guide companion data strictly across Chapters 1 to 6 with zero private leaks", () => {
    const rawJson = fs.readFileSync(path.join(STORY_DIR, "COMPANION_DATA.json"), "utf8");
    expect(rawJson).not.toMatch(/[—–]|--/);
    expect(rawJson).not.toMatch(/<[a-zA-Z][^>]*>/);
    expect(rawJson.toLowerCase()).not.toContain("redwater");
    expect(rawJson.toLowerCase()).not.toContain("po-8841-cx");
    expect(rawJson.toLowerCase()).not.toContain("bramov");
    expect(rawJson.toLowerCase()).not.toContain("red-herring");
    expect(rawJson.toLowerCase()).not.toContain("revision #2");
    expect(rawJson.toLowerCase()).not.toContain("seed-001");

    const companionData = JSON.parse(rawJson) as StoryCompanionData;
    const ch1 = filterCompanionForChapter(companionData, 1)!;
    expect(ch1.map?.mode).toBe("world");
    expect(JSON.stringify(ch1)).not.toContain("Kestrel Shoal (RIG-A)");
    expect(JSON.stringify(ch1)).not.toContain("Operation IRON TIDE");
    expect(JSON.stringify(ch1)).not.toContain("ONS Thalassa");

    let prevLocations = 0;
    let prevCharacters = 0;
    let prevCodex = 0;
    for (let chapter = 1; chapter <= 6; chapter++) {
      const filtered = filterCompanionForChapter(companionData, chapter)!;
      expect(filtered.stats.unlockedLocations).toBeGreaterThanOrEqual(prevLocations);
      expect(filtered.stats.unlockedCharacters).toBeGreaterThanOrEqual(prevCharacters);
      expect(filtered.stats.unlockedCodex).toBeGreaterThanOrEqual(prevCodex);
      prevLocations = filtered.stats.unlockedLocations;
      prevCharacters = filtered.stats.unlockedCharacters;
      prevCodex = filtered.stats.unlockedCodex;
    }

    const ch6 = filterCompanionForChapter(companionData, 6)!;
    expect(ch6.stats.unlockedLocations).toBe(companionData.map?.locations.length);
    expect(ch6.stats.unlockedCharacters).toBe(companionData.characters?.length);
    expect(ch6.stats.unlockedCodex).toBe(companionData.codex?.length);
    expect(ch6.timeline).toHaveLength(6);
  });

  it("ensures every scene directive references unlocked locations and characters only", () => {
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
});
