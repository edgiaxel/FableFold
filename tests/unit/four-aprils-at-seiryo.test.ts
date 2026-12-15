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
  "story-workspace/universes/four-aprils-at-seiryo",
);

const EXCLUDED_NAME_PATTERN = /\b(edgi axel|axel zeed|axel|vienna|bagas|fajar|tania|nadia)\b/i;

function resolveExpectedSummary<T extends { chapter: number }>(
  updates: T[] | undefined,
  currentChapter: number,
): T | null {
  if (!updates || updates.length === 0) {
    return null;
  }
  let best: T | null = null;
  for (const upd of updates) {
    if (upd.chapter <= currentChapter && (!best || upd.chapter >= best.chapter)) {
      best = upd;
    }
  }
  return best;
}

describe("Four Aprils at Seiryo (Chapters 1 to 46)", () => {
  it("validates staged AU metadata fields and spoiler-free status", () => {
    const metadataRaw = fs.readFileSync(path.join(STORY_DIR, "STORY_METADATA.md"), "utf8");
    expect(metadataRaw).not.toMatch(/[—–]/);
    expect(metadataRaw).not.toMatch(/<[a-zA-Z][^>]*>/);
    expect(metadataRaw).not.toMatch(EXCLUDED_NAME_PATTERN);

    expect(metadataRaw).toContain('slug: "four-aprils-at-seiryo"');
    expect(metadataRaw).toContain('publication_status: "published"');
    expect(metadataRaw).toContain('completion_status: "completed"');
    expect(metadataRaw).toContain('publication_readiness: "published"');
    expect(metadataRaw).toContain('continuity_category: "AU"');
    expect(metadataRaw).toContain('continuity_track: "standalone-au"');
    expect(metadataRaw).toContain('langley_form: "human-au"');
    expect(metadataRaw).toContain("planned_chapters: 46");
    expect(metadataRaw).toContain("chapter_count: 46");
    expect(metadataRaw).toContain("word_count: 96586");
  });

  it("parses all 46 chapters cleanly with zero prohibited dashes, HTML, period speakers, or excluded names", () => {
    const chaptersDir = path.join(STORY_DIR, "chapters");
    const files = fs
      .readdirSync(chaptersDir)
      .filter((file) => file.endsWith(".md"))
      .sort();

    expect(files).toHaveLength(46);

    let totalWords = 0;

    files.forEach((file, idx) => {
      const content = fs.readFileSync(path.join(chaptersDir, file), "utf8");
      const padded = String(idx + 1).padStart(2, "0");
      expect(file.startsWith(`${padded}-`)).toBe(true);
      expect(content).not.toMatch(/[—–]/);
      expect(content).not.toMatch(/(?<!-)--(?!-)/);
      expect(content).not.toMatch(/<[a-zA-Z][^>]*>/);
      expect(content).not.toMatch(EXCLUDED_NAME_PATTERN);
      expect(content).not.toMatch(/^\*\*[^*\n]*\.[^*\n]*\*\*:?/m);

      const bodyWithoutTitle = content.replace(/^# .*\n+/, "");
      const strippedDirectives = bodyWithoutTitle.replace(/```fablefold-[\s\S]*?```/g, "");
      const wordCount = strippedDirectives.trim().split(/\s+/).length;
      expect(wordCount).toBeGreaterThanOrEqual(1500);
      expect(wordCount).toBeLessThanOrEqual(2500);
      totalWords += wordCount;

      const blocks = parseChapterMarkdown(bodyWithoutTitle);
      expect(blocks.length).toBeGreaterThan(20);
      expect(blocks.some((b) => b.type === "dialogue")).toBe(true);
      expect(blocks.some((b) => b.type === "narration")).toBe(true);
      expect(blocks.some((b) => b.type === "code")).toBe(false);

      const fenceCount = (bodyWithoutTitle.match(/```fablefold-(scene|document|diagram)\b/g) ?? []).length;
      const parsedDirectiveCount = blocks.filter(
        (b) => b.type === "scene" || b.type === "document" || b.type === "diagram",
      ).length;
      expect(parsedDirectiveCount).toBe(fenceCount);
    });

    expect(totalWords).toBe(96586);
  });

  it("validates spoiler-free chapter summaries for Chapters 1 to 46", () => {
    const summariesPath = path.join(STORY_DIR, "CHAPTER_SUMMARIES.json");
    const chaptersDir = path.join(STORY_DIR, "chapters");
    const rawSummaries = fs.readFileSync(summariesPath, "utf8");
    expect(rawSummaries).not.toMatch(/[—–]|--/);
    expect(rawSummaries).not.toMatch(/<[a-zA-Z][^>]*>/);
    expect(rawSummaries).not.toMatch(EXCLUDED_NAME_PATTERN);

    const entries = JSON.parse(rawSummaries) as SummaryEntry[];
    const mdFiles = fs
      .readdirSync(chaptersDir)
      .filter((file) => file.endsWith(".md"))
      .sort();

    expect(entries).toHaveLength(46);
    entries.forEach((entry, index) => {
      expect(entry.chapterNumber).toBe(index + 1);
      expect(entry.bullets.length).toBeGreaterThanOrEqual(3);
      expect(entry.bullets.length).toBeLessThanOrEqual(5);
      for (const bullet of entry.bullets) {
        expect(bullet.trim().length).toBeGreaterThanOrEqual(10);
        expect(bullet).not.toMatch(/[—–]|--|</);
      }

      const formatted = formatSummaryBullets(entry.bullets);
      expect(formatted.length).toBeLessThanOrEqual(4000);
      expect(parseChapterSummary(formatted)?.bullets).toHaveLength(entry.bullets.length);

      const firstLine = fs
        .readFileSync(path.join(chaptersDir, mdFiles[index]!), "utf8")
        .split("\n")[0]!
        .trim();
      expect(firstLine).toBe(`# Chapter ${entry.chapterNumber}: ${entry.title}`);
    });
  });

  it("gates Story Guide companion data strictly across Chapters 1 to 46 with zero early leaks", () => {
    const companionPath = path.join(STORY_DIR, "COMPANION_DATA.json");
    const rawJson = fs.readFileSync(companionPath, "utf8");
    expect(rawJson).not.toMatch(/[—–]|--/);
    expect(rawJson).not.toMatch(/<[a-zA-Z][^>]*>/);
    expect(rawJson).not.toMatch(EXCLUDED_NAME_PATTERN);

    const companionData = JSON.parse(rawJson) as StoryCompanionData;
    const rawLocations = companionData.map?.locations ?? [];
    const rawCharacters = companionData.characters ?? [];
    const rawRelationships = companionData.relationships ?? [];
    const rawCodex = companionData.codex ?? [];

    let prevLocations = 0;
    let prevCharacters = 0;
    let prevCodex = 0;

    for (let chapter = 1; chapter <= 46; chapter++) {
      const filtered = filterCompanionForChapter(companionData, chapter);
      expect(filtered).not.toBeNull();
      expect(filtered!.stats.unlockedLocations).toBeGreaterThanOrEqual(prevLocations);
      expect(filtered!.stats.unlockedCharacters).toBeGreaterThanOrEqual(prevCharacters);
      expect(filtered!.stats.unlockedCodex).toBeGreaterThanOrEqual(prevCodex);
      prevLocations = filtered!.stats.unlockedLocations;
      prevCharacters = filtered!.stats.unlockedCharacters;
      prevCodex = filtered!.stats.unlockedCodex;

      for (const loc of rawLocations) {
        const resultLoc = filtered!.map?.locations.find((item) => item.id === loc.id);
        if (!resultLoc) {
          throw new Error(`Missing location ${loc.id} at chapter ${chapter}`);
        }
        if (loc.unlockChapter > chapter) {
          expect(resultLoc.locked).toBe(true);
          expect("name" in resultLoc).toBe(false);
          expect("summary" in resultLoc).toBe(false);
        } else {
          expect(resultLoc.locked).toBe(false);
          if (!resultLoc.locked) {
            const expectedUpd = resolveExpectedSummary(loc.updates, chapter);
            expect(resultLoc.summary).toBe(expectedUpd?.summary ?? loc.summary);
          }
        }
      }

      for (const ch of rawCharacters) {
        const resultChar = filtered!.characters.find((item) => item.id === ch.id);
        if (ch.unlockChapter > chapter) {
          expect(resultChar).toBeUndefined();
        } else {
          expect(resultChar).toBeDefined();
          const expectedUpd = resolveExpectedSummary(ch.updates, chapter);
          expect(resultChar!.summary).toBe(expectedUpd?.summary ?? ch.summary);
        }
      }

      for (const rel of rawRelationships) {
        const resultRel = filtered!.relationships.find((item) => item.id === rel.id);
        if (rel.unlockChapter > chapter) {
          expect(resultRel).toBeUndefined();
        } else if (resultRel) {
          const expectedUpd = resolveExpectedSummary(rel.updates, chapter);
          expect(resultRel.label).toBe(expectedUpd?.label ?? rel.label);
        }
      }

      for (const entry of rawCodex) {
        const resultEntry = filtered!.codex.find((item) => item.id === entry.id);
        if (entry.unlockChapter > chapter) {
          expect(resultEntry).toBeUndefined();
        } else {
          expect(resultEntry).toBeDefined();
          const expectedUpd = resolveExpectedSummary(entry.updates, chapter);
          expect(resultEntry!.summary).toBe(expectedUpd?.summary ?? entry.summary);
        }
      }
    }

    const ch46 = filterCompanionForChapter(companionData, 46);
    expect(ch46?.stats.unlockedLocations).toBe(rawLocations.length);
    expect(ch46?.stats.unlockedCharacters).toBe(rawCharacters.length);
    expect(ch46?.stats.unlockedCodex).toBe(rawCodex.length);
    expect(ch46?.guideConfig.tabs.map).toBe("Fukuoka Atlas");
    expect(ch46?.map?.mode).toBe("location");
    expect(ch46?.timeline).toHaveLength(20);
  });

  it("ensures every chapter scene directive uses strictly unlocked locations and active characters", () => {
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
