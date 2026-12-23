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
  "story-workspace/universes/one-warfare-the-quiet-front",
);
const EXPECTED_CHAPTERS = 25;

describe("ONE WARFARE: The Quiet Front (Complete Campaign I, Chapters 1 to 25)", () => {
  it("parses all 25 chapters safely with period-free speaker labels, zero HTML, zero leaked IDs, and zero canon violations", () => {
    const chaptersDir = path.join(STORY_DIR, "chapters");
    const files = fs
      .readdirSync(chaptersDir)
      .filter((file) => file.endsWith(".md"))
      .sort();

    expect(files).toHaveLength(EXPECTED_CHAPTERS);

    files.forEach((file, idx) => {
      const content = fs.readFileSync(path.join(chaptersDir, file), "utf8");
      const padded = String(idx + 1).padStart(2, "0");
      expect(file.startsWith(`${padded}-`)).toBe(true);
      expect(content).not.toMatch(/[—–]/);
      expect(content).not.toMatch(/(?<!-)--(?!-)/);
      expect(content).not.toMatch(/<[a-zA-Z][^>]*>/);
      expect(content).not.toMatch(/CLU-\d{3}/);
      expect(content.toLowerCase()).not.toContain("edgi axel");
      expect(content.toLowerCase()).not.toContain("axel zeed");
      expect(content.toLowerCase()).not.toContain("vienna");
      expect(content.toLowerCase()).not.toContain("fukuoka");
      expect(content.toLowerCase()).not.toContain("mizuno");
      expect(content.toLowerCase()).not.toContain("yuu-kai");
      expect(content).not.toMatch(/\?\s+No,/);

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
      const blocks = parseChapterMarkdown(bodyWithoutTitle);
      expect(blocks.length).toBeGreaterThan(20);
      expect(blocks.some((b) => b.type === "dialogue")).toBe(true);
      expect(blocks.some((b) => b.type === "narration")).toBe(true);
      expect(blocks.some((b) => b.type === "code")).toBe(false);
    });
  });

  it("validates spoiler-free chapter summaries for Chapters 1 to 25", () => {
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

  it("gates COMPANION_DATA.json strictly across Chapters 1 to 25 with zero leaks", () => {
    const companionPath = path.join(STORY_DIR, "COMPANION_DATA.json");
    const rawJson = fs.readFileSync(companionPath, "utf8");
    expect(rawJson).not.toMatch(/[—–]|--/);
    expect(rawJson).not.toMatch(/<[a-zA-Z][^>]*>/);
    expect(rawJson).not.toMatch(/CLU-\d{3}/);

    const companionData = JSON.parse(rawJson) as StoryCompanionData;
    const s1 = JSON.stringify(filterCompanionForChapter(companionData, 1));
    expect(s1).not.toContain("Alderstone Viaduct");
    expect(s1).not.toContain("Iron Marker");
    expect(s1).not.toContain("Sallow Canal");
    expect(s1).not.toContain("Calder Interim Accord");
    expect(s1).not.toContain("Piotr Maren");

    const s13 = JSON.stringify(filterCompanionForChapter(companionData, 13));
    expect(s13).not.toContain("Sallow Canal");
    expect(s13).not.toContain("Kaleb Ryn");
    expect(s13).not.toContain("Piotr Maren");
    expect(s13).not.toContain("Calder Interim Accord");
    expect(s13).not.toContain("Julian Voss");

    const s19 = JSON.stringify(filterCompanionForChapter(companionData, 19));
    expect(s19).toContain("Sallow Canal");
    expect(s19).not.toContain("Piotr Maren");
    expect(s19).not.toContain("Ravelin Pontoon Crossing");
    expect(s19).not.toContain("Calder Interim Accord");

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

    const ch25 = filterCompanionForChapter(companionData, EXPECTED_CHAPTERS)!;
    expect(ch25.stats.unlockedLocations).toBe(companionData.map?.locations.length);
    expect(ch25.stats.unlockedCharacters).toBe(companionData.characters?.length);
    expect(ch25.stats.unlockedCodex).toBe(companionData.codex?.length);
    expect(ch25.stats.unlockedTimeline).toBe(companionData.timeline?.length);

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
      expect(scenes.length).toBeGreaterThanOrEqual(2);
      for (const scene of scenes) {
        if (scene.type !== "scene") continue;
        expect(unlockedLocIds.has(scene.locationId!)).toBe(true);
        for (const cid of scene.activeCharacters ?? []) {
          expect(unlockedCharIds.has(cid)).toBe(true);
        }
      }
    });
  });

  it("maintains R-02 franchise hub and Campaign I folder separation", () => {
    const hubDir = path.resolve(process.cwd(), "story-workspace/universes/one-warfare");
    expect(fs.existsSync(path.join(hubDir, "FRANCHISE_BIBLE.md"))).toBe(true);
    expect(fs.existsSync(path.join(hubDir, "FRANCHISE_ROADMAP.md"))).toBe(true);
    expect(fs.existsSync(path.join(hubDir, "MILITARY_REFERENCE.md"))).toBe(true);
    expect(fs.existsSync(path.join(STORY_DIR, "STORY_METADATA.md"))).toBe(true);
    expect(fs.existsSync(path.join(STORY_DIR, "STORY-PRODUCTION-PLAN.md"))).toBe(true);
    expect(fs.existsSync(path.join(STORY_DIR, "CLUE_LEDGER.md"))).toBe(true);
  });
});
