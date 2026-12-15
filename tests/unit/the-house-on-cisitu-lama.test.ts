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
  "story-workspace/universes/the-house-on-cisitu-lama",
);

const HOUSEHOLD_NAMES = [
  "Yuuna",
  "Yuuri",
  "Yuuka",
  "Yuuki",
  "Yuura",
  "Yuumi",
  "Yuusei",
  "Yuuko",
  "Yuume",
  "Yuusha",
  "Yuurei",
  "Yuunagi",
  "Langley",
];

describe("The House on Cisitu Lama (Complete 20 Chapters)", () => {
  it("parses Chapters 1 to 20 cleanly with strict word counts, speaker labels, zero prohibited dashes/HTML/backticks, and translated Japanese", () => {
    const chaptersDir = path.join(STORY_DIR, "chapters");
    const files = fs
      .readdirSync(chaptersDir)
      .filter((file) => file.endsWith(".md"))
      .sort();

    expect(files).toHaveLength(20);

    files.forEach((file, idx) => {
      const content = fs.readFileSync(path.join(chaptersDir, file), "utf8");
      const padded = String(idx + 1).padStart(2, "0");
      expect(file.startsWith(padded)).toBe(true);
      expect(content).not.toMatch(/[—–]/);
      expect(content).not.toMatch(/(?<!-)--(?!-)/);
      expect(content).not.toMatch(/<[a-zA-Z][^>]*>/);
      expect(content.toLowerCase()).not.toContain("edgi axel");
      expect(content.toLowerCase()).not.toContain("axel zeed");
      expect(content).not.toContain("**L.A.N.G.L.E.Y.:**");

      // Speaker labels must not contain periods inside bold marker
      const speakerMatches = [...content.matchAll(/^\*\*([^*]+):\*\*/gm)];
      expect(speakerMatches.length).toBeGreaterThan(5);
      for (const match of speakerMatches) {
        expect(match[1]).not.toMatch(/[.?!]/);
      }

      // Every Japanese utterance must include Romaji line + English translation line
      const lines = content.split("\n");
      lines.forEach((line, lineIdx) => {
        if (line.includes("「")) {
          const romajiLine = lines[lineIdx + 1]?.trim() ?? "";
          const englishLine = lines[lineIdx + 2]?.trim() ?? "";
          expect(romajiLine).toMatch(/^\*.+\*$/);
          expect(englishLine).toMatch(/^".+"$/);
        }
      });

      // None of the 13 household members should ever share a sentence with male pronouns
      const sentences = content.split(/(?<=[.!?])\s+/);
      for (const sentence of sentences) {
        if (
          sentence.includes("Pak Dedi") ||
          sentence.includes("Pak Wirya") ||
          sentence.includes("Raka") ||
          sentence.includes("almarhum suami")
        ) {
          continue;
        }
        for (const member of HOUSEHOLD_NAMES) {
          if (sentence.includes(member)) {
            expect(sentence).not.toMatch(/\b(he|him|his|himself)\b/i);
          }
        }
      }

      const bodyWithoutTitle = content.replace(/^# .*\n+/, "");
      const strippedDirectives = bodyWithoutTitle.replace(/```fablefold-[\s\S]*?```/g, "");
      expect(strippedDirectives).not.toContain("`");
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

  it("validates spoiler-free chapter summaries for Chapters 1 to 20", () => {
    const summariesPath = path.join(STORY_DIR, "CHAPTER_SUMMARIES.json");
    const chaptersDir = path.join(STORY_DIR, "chapters");
    const entries = JSON.parse(fs.readFileSync(summariesPath, "utf8")) as SummaryEntry[];
    const mdFiles = fs
      .readdirSync(chaptersDir)
      .filter((file) => file.endsWith(".md"))
      .sort();

    expect(entries).toHaveLength(20);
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

  it("gates Story Guide companion data strictly across Chapters 1 to 20 with zero leaks", () => {
    const companionPath = path.join(STORY_DIR, "COMPANION_DATA.json");
    const rawJson = fs.readFileSync(companionPath, "utf8");
    expect(rawJson).not.toMatch(/[—–]/);
    expect(rawJson).not.toMatch(/(?<!-)--(?!-)/);
    expect(rawJson).not.toMatch(/<[a-zA-Z][^>]*>/);

    const companionData = JSON.parse(rawJson) as StoryCompanionData;
    const ch1 = filterCompanionForChapter(companionData, 1);
    expect(ch1).not.toBeNull();
    expect(ch1?.stats.unlockedLocations).toBe(5);

    const serializedCh1 = JSON.stringify(ch1);
    expect(serializedCh1).not.toContain("Upper Rear Shared Bathroom");
    expect(serializedCh1).not.toContain("Two-Meter Upper Wall Overhang");
    expect(serializedCh1).not.toContain("Pamali Magrib");
    expect(serializedCh1).not.toContain("Zero-Reverb Staircase Recording");
    expect(serializedCh1).not.toContain("Self-Latching Kitchen Corridor");
    expect(serializedCh1).not.toContain("Sunken 1938 Stone Retaining Sump");
    expect(serializedCh1).not.toContain("1978 Wirya Plaque");

    const ch6 = filterCompanionForChapter(companionData, 6);
    const serializedCh6 = JSON.stringify(ch6);
    expect(serializedCh6).not.toContain("Zero-Reverb Staircase Recording");
    expect(serializedCh6).not.toContain("October 2022 Tenant Walkout");
    expect(serializedCh6).not.toContain("23:54 Burst Photos (No Shadow)");
    expect(serializedCh6).not.toContain("Self-Latching Kitchen Corridor");
    expect(serializedCh6).not.toContain("Sunken 1938 Stone Retaining Sump");

    const ch12 = filterCompanionForChapter(companionData, 12);
    const serializedCh12 = JSON.stringify(ch12);
    expect(serializedCh12).not.toContain("1978 Bandung Parcel Extract");
    expect(serializedCh12).not.toContain("Mbak Dian");
    expect(serializedCh12).not.toContain("Sunken 1938 Stone Retaining Sump");
    expect(serializedCh12).not.toContain("All-Thirteen Threshold Roll Call");

    const ch16 = filterCompanionForChapter(companionData, 16);
    const serializedCh16 = JSON.stringify(ch16);
    expect(serializedCh16).not.toContain("Sunken 1938 Stone Retaining Sump");
    expect(serializedCh16).not.toContain("1978 Wirya Plaque");
    expect(serializedCh16).not.toContain("All-Thirteen Threshold Roll Call");

    let prevLocations = 0;
    let prevCharacters = 0;
    let prevCodex = 0;
    for (let chapter = 1; chapter <= 20; chapter++) {
      const filtered = filterCompanionForChapter(companionData, chapter);
      expect(filtered).not.toBeNull();
      expect(filtered!.stats.unlockedLocations).toBeGreaterThanOrEqual(prevLocations);
      expect(filtered!.stats.unlockedCharacters).toBeGreaterThanOrEqual(prevCharacters);
      expect(filtered!.stats.unlockedCodex).toBeGreaterThanOrEqual(prevCodex);
      prevLocations = filtered!.stats.unlockedLocations;
      prevCharacters = filtered!.stats.unlockedCharacters;
      prevCodex = filtered!.stats.unlockedCodex;
    }

    const ch20 = filterCompanionForChapter(companionData, 20);
    expect(ch20?.stats.unlockedLocations).toBe(companionData.map?.locations.length);
    expect(ch20?.stats.unlockedRooms).toBe(companionData.map?.rooms?.length);
    expect(ch20?.stats.unlockedCharacters).toBe(companionData.characters?.length);
    expect(ch20?.stats.unlockedCodex).toBe(companionData.codex?.length);
    expect(ch20?.stats.unlockedTimeline).toBe(companionData.timeline?.length);

    // Every chapter's fablefold-scene live map/character links must be unlocked at that chapter
    const chaptersDir = path.join(STORY_DIR, "chapters");
    const files = fs.readdirSync(chaptersDir).filter((f) => f.endsWith(".md")).sort();
    files.forEach((file, idx) => {
      const chNum = idx + 1;
      const filtered = filterCompanionForChapter(companionData, chNum)!;
      const unlockedRoomIds = new Set(
        (filtered.map?.rooms ?? []).filter((r) => !r.locked).map((r) => r.id),
      );
      const unlockedLocIds = new Set(
        (filtered.map?.locations ?? []).filter((l) => !l.locked).map((l) => l.id),
      );
      const unlockedLevelIds = new Set((filtered.map?.levels ?? []).map((lvl) => lvl.id));
      const unlockedCharIds = new Set(filtered.characters.map((c) => c.id));

      const body = fs.readFileSync(path.join(chaptersDir, file), "utf8").replace(/^# .*\n+/, "");
      const blocks = parseChapterMarkdown(body);
      for (const b of blocks) {
        if (b.type !== "scene") continue;
        if (b.floorId) {
          expect(unlockedLevelIds.has(b.floorId)).toBe(true);
        }
        if (b.locationId) {
          expect(unlockedRoomIds.has(b.locationId) || unlockedLocIds.has(b.locationId)).toBe(true);
        }
        for (const cid of b.activeCharacters ?? []) {
          expect(unlockedCharIds.has(cid)).toBe(true);
        }
      }
    });
  });

  it("declares completed published AU metadata with human-au Langley and 20 chapters", () => {
    const metadata = fs.readFileSync(path.join(STORY_DIR, "STORY_METADATA.md"), "utf8");
    expect(metadata).toContain('publication_status: "published"');
    expect(metadata).toContain('completion_status: "completed"');
    expect(metadata).toContain('continuity_category: "AU"');
    expect(metadata).toContain('langley_form: "human-au"');
    expect(metadata).toContain("planned_chapters: 20");
    expect(metadata).toContain("chapter_count: 20");
    expect(metadata).toContain("word_count: 37593");
    expect(metadata).not.toMatch(/[—–]/);
    expect(metadata).not.toMatch(/(?<!-)--(?!-)/);
  });
});
