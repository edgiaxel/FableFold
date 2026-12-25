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

const STORY_DIR = path.resolve(process.cwd(), "story-workspace/universes/one-warfare-no-safe-horizon");
const CHAPTERS_DIR = path.join(STORY_DIR, "chapters");
const EXPECTED_CHAPTERS = 25;
const BANNED = ["edgi axel", "axel zeed", "vienna", "fukuoka", "mizuno", "yuu-kai"];

const chapters = fs
  .readdirSync(CHAPTERS_DIR)
  .filter((file) => file.endsWith(".md"))
  .sort()
  .map((file) => ({ file, content: fs.readFileSync(path.join(CHAPTERS_DIR, file), "utf8") }));

const readJson = <T>(name: string) =>
  JSON.parse(fs.readFileSync(path.join(STORY_DIR, name), "utf8")) as T;

describe("ONE WARFARE: No Safe Horizon (Campaign III)", () => {
  it("parses every chapter with clean speaker labels and no forbidden text", () => {
    expect(chapters).toHaveLength(EXPECTED_CHAPTERS);

    chapters.forEach(({ file, content }, index) => {
      expect(file.startsWith(`${String(index + 1).padStart(2, "0")}-`)).toBe(true);
      expect(content).toMatch(new RegExp(`^# Chapter ${index + 1}: `));
      expect(content).not.toMatch(/[—–]/);
      expect(content).not.toMatch(/(?<!-)--(?!-)/);
      expect(content).not.toMatch(/<[a-zA-Z][^>]*>/);
      expect(content).not.toMatch(/NSH-\d{2}/);
      expect(content).not.toMatch(/\?\s+No,/);
      for (const term of BANNED) {
        expect(content.toLowerCase()).not.toContain(term);
      }

      for (const line of content.split("\n")) {
        const speaker = line.match(/^\*\*([^*]+?):\*\*/)?.[1]?.trim();
        if (speaker === undefined) continue;
        expect(speaker).not.toContain(".");
        expect(speaker.split(/\s+/).length).toBeLessThanOrEqual(5);
      }

      const blocks = parseChapterMarkdown(content.replace(/^# .*\n+/, ""));
      expect(blocks.length).toBeGreaterThan(20);
      expect(blocks.some((block) => block.type === "dialogue")).toBe(true);
      expect(blocks.some((block) => block.type === "narration")).toBe(true);
      expect(blocks.some((block) => block.type === "code")).toBe(false);
    });
  });

  it("has a valid summary for every chapter", () => {
    const entries = readJson<SummaryEntry[]>("CHAPTER_SUMMARIES.json");
    expect(entries).toHaveLength(EXPECTED_CHAPTERS);

    entries.forEach((entry, index) => {
      expect(entry.chapterNumber).toBe(index + 1);
      expect(entry.bullets.length).toBeGreaterThanOrEqual(3);
      expect(entry.bullets.length).toBeLessThanOrEqual(5);
      for (const bullet of entry.bullets) {
        expect(bullet).not.toMatch(/[—–]|--|</);
      }
      expect(parseChapterSummary(formatSummaryBullets(entry.bullets))?.bullets).toHaveLength(
        entry.bullets.length,
      );
      expect(chapters[index]!.content.split("\n")[0]).toBe(
        `# Chapter ${index + 1}: ${entry.title}`,
      );
    });
  });

  it("does not reveal later companion entries early", () => {
    const companion = readJson<StoryCompanionData>("COMPANION_DATA.json");
    const visibleAt = (chapter: number) =>
      JSON.stringify(filterCompanionForChapter(companion, chapter));

    const hiddenUntil: Array<[text: string, chapter: number]> = [
      ["Case Lodestar", 6],
      ["The Pending Page", 9],
      ["Destroyed on 24 April", 14],
      ["Killed on 25 April", 14],
      ["Four Sentences", 19],
      ["The Redwater Settlement", 24],
      ["Naros Corridor Company", 25],
    ];
    for (const [text, chapter] of hiddenUntil) {
      expect(visibleAt(chapter - 1)).not.toContain(text);
      expect(visibleAt(chapter)).toContain(text);
    }
  });

  it("unlocks every location and character by the scene that uses it", () => {
    const companion = readJson<StoryCompanionData>("COMPANION_DATA.json");

    chapters.forEach(({ content }, index) => {
      const filtered = filterCompanionForChapter(companion, index + 1)!;
      const locationIds = new Set(
        (filtered.map?.locations ?? []).filter((item) => !item.locked).map((item) => item.id),
      );
      const characterIds = new Set(filtered.characters.map((item) => item.id));
      const scenes = parseChapterMarkdown(content.replace(/^# .*\n+/, "")).filter(
        (block) => block.type === "scene",
      );

      expect(scenes.length).toBeGreaterThanOrEqual(2);
      for (const scene of scenes) {
        if (scene.type !== "scene") continue;
        expect(locationIds.has(scene.locationId!)).toBe(true);
        for (const id of scene.activeCharacters ?? []) {
          expect(characterIds.has(id)).toBe(true);
        }
      }
    });

    const last = filterCompanionForChapter(companion, EXPECTED_CHAPTERS)!;
    expect(last.stats.unlockedLocations).toBe(companion.map?.locations.length);
    expect(last.stats.unlockedCharacters).toBe(companion.characters?.length);
    expect(last.stats.unlockedCodex).toBe(companion.codex?.length);
    expect(last.stats.unlockedTimeline).toBe(companion.timeline?.length);
  });
});
