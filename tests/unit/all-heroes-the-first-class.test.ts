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
  "story-workspace/universes/all-heroes-the-first-class",
);
const EXPECTED_CHAPTERS = 24;

describe("ALL HEROES: The First Class (Season 1, Chapters 1 to 24)", () => {
  it("parses all 24 chapters safely with period-free speaker labels, zero HTML, zero leaked IDs, and zero canon violations", () => {
    const chaptersDir = path.join(STORY_DIR, "chapters");
    const files = fs
      .readdirSync(chaptersDir)
      .filter((file) => file.endsWith(".md"))
      .sort();

    expect(files).toHaveLength(EXPECTED_CHAPTERS);

    const bannedTerms = [
      "edgi axel",
      "axel zeed",
      "verica",
      "fukuoka",
      "mizuno",
      "kanzaki",
      "fujimoto",
      "minase",
      "tachibana",
      "kurose",
      "shiraishi",
      "yuu-kai",
      "vienna",
    ];

    let totalWords = 0;

    files.forEach((file, idx) => {
      const content = fs.readFileSync(path.join(chaptersDir, file), "utf8");
      const padded = String(idx + 1).padStart(2, "0");
      expect(file.startsWith(`${padded}-`)).toBe(true);
      expect(content).not.toMatch(/[—–]/);
      expect(content).not.toMatch(/(?<!-)--(?!-)/);
      expect(content).not.toMatch(/<[a-zA-Z][^>]*>/);
      expect(content).not.toMatch(/CLU-\d{3}/);

      const lower = content.toLowerCase();
      for (const term of bannedTerms) {
        expect(lower).not.toContain(term);
      }

      for (const line of content.split("\n")) {
        const m = line.match(/^\*\*([^*]+?):\*\*/);
        if (m) {
          const speaker = m[1]!.trim();
          expect(speaker).not.toContain(".");
          expect(speaker.length).toBeLessThanOrEqual(48);
          expect(speaker.split(/\s+/).length).toBeLessThanOrEqual(5);
        }
      }

      const bodyWithoutTitle = content.replace(/^# .*\n+/, "");
      const bodyNoDirectives = bodyWithoutTitle.replace(
        /```fablefold-[a-z]+\n[\s\S]*?\n```/g,
        "",
      );
      totalWords += bodyNoDirectives.trim().split(/\s+/).length;

      const blocks = parseChapterMarkdown(bodyWithoutTitle);
      expect(blocks.length).toBeGreaterThan(20);
      expect(blocks.some((b) => b.type === "dialogue")).toBe(true);
      expect(blocks.some((b) => b.type === "narration")).toBe(true);
      expect(blocks.some((b) => b.type === "code")).toBe(false);
    });

    expect(totalWords).toBeGreaterThanOrEqual(80000);
    expect(totalWords).toBeLessThanOrEqual(100000);
  }, 20000);

  it("validates spoiler-free chapter summaries for Chapters 1 to 24", () => {
    const summariesPath = path.join(STORY_DIR, "CHAPTER_SUMMARIES.json");
    const chaptersDir = path.join(STORY_DIR, "chapters");
    const entries = JSON.parse(fs.readFileSync(summariesPath, "utf8")) as SummaryEntry[];
    const mdFiles = fs
      .readdirSync(chaptersDir)
      .filter((file) => file.endsWith(".md"))
      .sort();

    expect(entries).toHaveLength(EXPECTED_CHAPTERS);
    entries.forEach((entry, index) => {
      expect(entry.chapterNumber).toBe(index + 1);
      expect(entry.bullets.length).toBeGreaterThanOrEqual(3);
      expect(entry.bullets.length).toBeLessThanOrEqual(5);
      for (const bullet of entry.bullets) {
        expect(bullet).not.toMatch(/[—–]|--|</);
        expect(bullet).not.toMatch(/CLU-\d{3}/);
      }
      const formatted = formatSummaryBullets(entry.bullets);
      expect(parseChapterSummary(formatted)?.bullets).toHaveLength(entry.bullets.length);

      const mdHeader = fs
        .readFileSync(path.join(chaptersDir, mdFiles[index]!), "utf8")
        .split("\n")
        .slice(0, 3)
        .join("\n")
        .toLowerCase();
      expect(mdHeader).toContain(entry.title.toLowerCase());
    });
  });

  it("gates COMPANION_DATA.json strictly across Chapters 1 to 24 with zero spoiler leaks", () => {
    const companionPath = path.join(STORY_DIR, "COMPANION_DATA.json");
    const rawJson = fs.readFileSync(companionPath, "utf8");
    expect(rawJson).not.toMatch(/[—–]|--/);
    expect(rawJson).not.toMatch(/<[a-zA-Z][^>]*>/);
    expect(rawJson).not.toMatch(/CLU-\d{3}/);
    expect(rawJson.toLowerCase()).not.toContain("verica");
    expect(rawJson.toLowerCase()).not.toContain("nadia kestrel");
    expect(rawJson.toLowerCase()).not.toContain("antarctic");

    const companionData = JSON.parse(rawJson) as StoryCompanionData;
    expect(companionData.map?.mode).toBe("location");
    expect(companionData.map?.levels?.map((l) => l.id)).toEqual(["metro", "campus"]);

    const ch1 = JSON.stringify(filterCompanionForChapter(companionData, 1));
    expect(ch1).not.toContain("Caleb Osei");
    expect(ch1).not.toContain("Brassline");
    expect(ch1).not.toContain("Storm Gate Four");
    expect(ch1).not.toContain("Substation 9");
    expect(ch1).not.toContain("Turnstile");

    const ch12 = JSON.stringify(filterCompanionForChapter(companionData, 12));
    expect(ch12).toContain("Brassline");
    expect(ch12).not.toContain("Caleb Osei");
    expect(ch12).not.toContain("Turnstile");
    expect(ch12).not.toContain("Ledger Breaker Circle");

    const ch17 = JSON.stringify(filterCompanionForChapter(companionData, 17));
    expect(ch17).toContain("Turnstile");
    expect(ch17).not.toContain("Caleb Osei");
    expect(ch17).not.toContain("Substation 9");

    const ch20 = JSON.stringify(filterCompanionForChapter(companionData, 20));
    expect(ch20).toContain("Substation 9");
    expect(ch20).toContain("Caleb Osei");
    expect(ch20).not.toContain("Arrested alive");
    expect(ch20).not.toContain("FAGSA Tribunal Room");

    let prevLoc = 0;
    let prevChar = 0;
    let prevCodex = 0;
    for (let chapter = 1; chapter <= EXPECTED_CHAPTERS; chapter++) {
      const filtered = filterCompanionForChapter(companionData, chapter);
      expect(filtered).not.toBeNull();
      expect(filtered!.stats.unlockedLocations).toBeGreaterThanOrEqual(prevLoc);
      expect(filtered!.stats.unlockedCharacters).toBeGreaterThanOrEqual(prevChar);
      expect(filtered!.stats.unlockedCodex).toBeGreaterThanOrEqual(prevCodex);
      prevLoc = filtered!.stats.unlockedLocations;
      prevChar = filtered!.stats.unlockedCharacters;
      prevCodex = filtered!.stats.unlockedCodex;
    }

    const ch24 = filterCompanionForChapter(companionData, EXPECTED_CHAPTERS)!;
    expect(ch24.stats.unlockedLocations).toBe(companionData.map?.locations.length);
    expect(ch24.stats.unlockedCharacters).toBe(companionData.characters?.length);
    expect(ch24.stats.unlockedCodex).toBe(companionData.codex?.length);
    expect(ch24.stats.unlockedTimeline).toBe(companionData.timeline?.length);

    const chaptersDir = path.join(STORY_DIR, "chapters");
    const mdFiles = fs
      .readdirSync(chaptersDir)
      .filter((f) => f.endsWith(".md"))
      .sort();

    mdFiles.forEach((file, idx) => {
      const chNum = idx + 1;
      const filtered = filterCompanionForChapter(companionData, chNum)!;
      const unlockedLocIds = new Set(
        (filtered.map?.locations ?? []).filter((l) => !l.locked).map((l) => l.id),
      );
      const body = fs
        .readFileSync(path.join(chaptersDir, file), "utf8")
        .replace(/^# .*\n+/, "");
      const blocks = parseChapterMarkdown(body);
      const scenes = blocks.filter((b) => b.type === "scene");
      expect(scenes.length).toBeGreaterThanOrEqual(1);
      for (const scene of scenes) {
        if (scene.type !== "scene") continue;
        if (scene.locationId) {
          expect(unlockedLocIds.has(scene.locationId)).toBe(true);
        }
      }
    });
  }, 20000);

  it("keeps required Pass 2 production artifacts intact without migrating directory", () => {
    for (const filename of [
      "STORY_METADATA.md",
      "STORY-PRODUCTION-PLAN.md",
      "STORY_OUTLINE.md",
      "PRODUCTION_LOG.md",
      "WORLD_BIBLE.md",
      "ABILITY_REGISTER.md",
      "INSTITUTION_REGISTER.md",
      "CHARACTER_CONTINUITY.md",
      "TIMELINE_LEDGER.md",
      "CLUE_LEDGER.md",
      "FUTURE_EXPANSION_REGISTER.md",
      "CHAPTER_SUMMARIES.json",
      "COMPANION_DATA.json",
    ]) {
      expect(fs.existsSync(path.join(STORY_DIR, filename))).toBe(true);
    }
  });
});
