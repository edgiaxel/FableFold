import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { parseChapterMarkdown } from "@/lib/reader/blocks";
import { filterCompanionForChapter, type StoryCompanionData } from "@/lib/reader/companion";
import { VALID_SCENE_EFFECTS, VALID_SCENE_MOODS } from "@/lib/reader/immersive";
import { formatSummaryBullets, parseChapterSummary } from "@/lib/reader/summary";

interface SummaryEntry {
  chapterNumber: number;
  title: string;
  bullets: string[];
}

const STORY_DIR = path.resolve(
  process.cwd(),
  "story-workspace/universes/the-black-veil",
);

const CHAPTER_COUNT = 28;

describe("The Black Veil (Chapters 1 to 28)", () => {
  it("declares valid spoiler-free AU metadata for published release", () => {
    const metadataPath = path.join(STORY_DIR, "STORY_METADATA.md");
    const raw = fs.readFileSync(metadataPath, "utf8");

    expect(raw).not.toMatch(/[—–]/);
    expect(raw).not.toMatch(/(?<!-)--(?!-)/);
    expect(raw).not.toMatch(/<[a-zA-Z][^>]*>/);
    expect(raw).toContain('slug: "the-black-veil"');
    expect(raw).toContain('publication_status: "published"');
    expect(raw).toContain('completion_status: "completed"');
    expect(raw).toContain('publication_readiness: "published"');
    expect(raw).toContain('continuity_category: "AU"');
    expect(raw).toContain('continuity_track: "standalone-au"');
    expect(raw).toContain('langley_form: "human-au"');
    expect(raw).toContain('"yuu-household"');
    expect(raw).toContain("chapter_count: 28");
  });

  it("parses all 28 chapters cleanly with valid formatting, directives, and word counts", () => {
    const chaptersDir = path.join(STORY_DIR, "chapters");
    const files = fs
      .readdirSync(chaptersDir)
      .filter((file) => file.endsWith(".md"))
      .sort();

    expect(files).toHaveLength(CHAPTER_COUNT);

    let totalWords = 0;

    files.forEach((file, idx) => {
      const content = fs.readFileSync(path.join(chaptersDir, file), "utf8");
      const padded = String(idx + 1).padStart(2, "0");
      expect(file.startsWith(padded)).toBe(true);
      expect(content).not.toMatch(/[—–]/);
      expect(content).not.toMatch(/(?<!-)--(?!-)/);
      expect(content).not.toMatch(/<[a-zA-Z][^>]*>/);

      const lower = content.toLowerCase();
      expect(lower).not.toContain("edgi axel");
      expect(lower).not.toContain("axel zeed");
      expect(lower).not.toContain("shelby");
      expect(lower).not.toContain("sacred timeline");
      expect(lower).not.toContain("l.a.n.g.l.e.y.");

      const speakerPrefixes = content.match(/^\*\*[^*\n]+:\*\*/gm) ?? [];
      for (const prefix of speakerPrefixes) {
        expect(prefix).not.toContain(".");
      }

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

      for (const block of blocks) {
        if (block.type === "scene") {
          expect(VALID_SCENE_MOODS.has(block.mood)).toBe(true);
          expect(VALID_SCENE_EFFECTS.has(block.effect)).toBe(true);
        }
      }
    });

    expect(totalWords).toBe(57577);
  });

  it("validates spoiler-free chapter summaries for Chapters 1 to 28", () => {
    const summariesPath = path.join(STORY_DIR, "CHAPTER_SUMMARIES.json");
    const chaptersDir = path.join(STORY_DIR, "chapters");
    const entries = JSON.parse(fs.readFileSync(summariesPath, "utf8")) as SummaryEntry[];
    const mdFiles = fs
      .readdirSync(chaptersDir)
      .filter((file) => file.endsWith(".md"))
      .sort();

    expect(entries).toHaveLength(CHAPTER_COUNT);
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

      const mdHeader = fs
        .readFileSync(path.join(chaptersDir, mdFiles[index]!), "utf8")
        .split("\n")
        .slice(0, 5)
        .join("\n")
        .toLowerCase();
      expect(mdHeader).toContain(entry.title.toLowerCase());
    });
  });

  it("gates Story Guide companion data strictly across Chapters 1 to 28 with zero future leaks", () => {
    const companionPath = path.join(STORY_DIR, "COMPANION_DATA.json");
    const rawJson = fs.readFileSync(companionPath, "utf8");
    expect(rawJson).not.toMatch(/[—–]|--/);
    expect(rawJson).not.toMatch(/<[a-zA-Z][^>]*>/);

    const companionData = JSON.parse(rawJson) as StoryCompanionData;
    const locations = companionData.map?.locations ?? [];
    const routes = companionData.map?.routes ?? [];
    const characters = companionData.characters ?? [];
    const relationships = companionData.relationships ?? [];
    const codex = companionData.codex ?? [];

    expect(locations.length).toBeGreaterThan(0);
    expect(characters.length).toBeGreaterThanOrEqual(13);
    expect(codex.length).toBeGreaterThan(0);

    const locationIds = new Set(locations.map((loc) => loc.id));
    const characterIds = new Set(characters.map((ch) => ch.id));

    for (const loc of locations) {
      expect(loc.x).toBeGreaterThanOrEqual(5);
      expect(loc.x).toBeLessThanOrEqual(95);
      expect(loc.y).toBeGreaterThanOrEqual(5);
      expect(loc.y).toBeLessThanOrEqual(95);
    }

    for (const route of routes) {
      expect(locationIds.has(route.from)).toBe(true);
      expect(locationIds.has(route.to)).toBe(true);
    }

    for (const ch of characters) {
      expect(ch.x).toBeGreaterThanOrEqual(5);
      expect(ch.x).toBeLessThanOrEqual(95);
      expect(ch.y).toBeGreaterThanOrEqual(5);
      expect(ch.y).toBeLessThanOrEqual(95);
    }

    for (const rel of relationships) {
      expect(characterIds.has(rel.from)).toBe(true);
      expect(characterIds.has(rel.to)).toBe(true);
    }

    let prevLocations = 0;
    let prevCharacters = 0;
    let prevCodex = 0;

    for (let chapter = 1; chapter <= CHAPTER_COUNT; chapter++) {
      const filtered = filterCompanionForChapter(companionData, chapter);
      expect(filtered).not.toBeNull();
      expect(filtered!.stats.unlockedLocations).toBeGreaterThanOrEqual(prevLocations);
      expect(filtered!.stats.unlockedCharacters).toBeGreaterThanOrEqual(prevCharacters);
      expect(filtered!.stats.unlockedCodex).toBeGreaterThanOrEqual(prevCodex);
      prevLocations = filtered!.stats.unlockedLocations;
      prevCharacters = filtered!.stats.unlockedCharacters;
      prevCodex = filtered!.stats.unlockedCodex;

      const serialized = JSON.stringify(filtered);

      for (const loc of locations) {
        if (loc.unlockChapter > chapter) {
          const entry = filtered!.map?.locations.find((item) => item.id === loc.id);
          expect(entry?.locked).toBe(true);
          expect(serialized).not.toContain(loc.summary);
        }
        for (const upd of loc.updates ?? []) {
          if (upd.chapter > chapter && upd.summary) {
            expect(serialized).not.toContain(upd.summary);
          }
        }
      }

      for (const ch of characters) {
        if (ch.unlockChapter > chapter) {
          expect(filtered!.characters.some((item) => item.id === ch.id)).toBe(false);
          expect(serialized).not.toContain(ch.summary);
        }
        for (const upd of ch.updates ?? []) {
          if (upd.chapter > chapter && upd.summary) {
            expect(serialized).not.toContain(upd.summary);
          }
        }
      }

      for (const rel of relationships) {
        if (rel.unlockChapter > chapter) {
          expect(filtered!.relationships.some((item) => item.id === rel.id)).toBe(false);
        }
        for (const upd of rel.updates ?? []) {
          if (upd.chapter > chapter) {
            expect(serialized).not.toContain(upd.label);
          }
        }
      }

      for (const item of codex) {
        if (item.unlockChapter > chapter) {
          expect(filtered!.codex.some((c) => c.id === item.id)).toBe(false);
          expect(serialized).not.toContain(item.summary);
        }
        for (const upd of item.updates ?? []) {
          if (upd.chapter > chapter) {
            expect(serialized).not.toContain(upd.summary);
          }
        }
      }
    }

    const finalChapter = filterCompanionForChapter(companionData, CHAPTER_COUNT);
    expect(finalChapter?.stats.unlockedLocations).toBe(locations.length);
    expect(finalChapter?.stats.unlockedCharacters).toBe(characters.length);
    expect(finalChapter?.stats.unlockedCodex).toBe(codex.length);
    expect(finalChapter?.stats.unlockedTimeline).toBe(companionData.timeline?.length);
    expect(finalChapter?.guideConfig.tabs.map).toBe("Birmingham Grid");
    expect(finalChapter?.map?.mode).toBe("location");

    const chaptersDir = path.join(STORY_DIR, "chapters");
    const files = fs.readdirSync(chaptersDir).filter((f) => f.endsWith(".md")).sort();
    files.forEach((file, idx) => {
      const chNum = idx + 1;
      const filtered = filterCompanionForChapter(companionData, chNum)!;
      const unlockedLocIds = new Set(
        (filtered.map?.locations ?? []).filter((l) => !l.locked).map((l) => l.id),
      );
      const unlockedCharIds = new Set(filtered.characters.map((c) => c.id));
      const body = fs.readFileSync(path.join(chaptersDir, file), "utf8").replace(/^# .*\n+/, "");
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
