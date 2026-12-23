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

const UNIVERSES = path.resolve(process.cwd(), "story-workspace/universes");
const STORY_DIR = path.join(UNIVERSES, "tokyo-ghoul-the-ghoul-society-book-1");
const CHAPTERS_DIR = path.join(STORY_DIR, "chapters");
const EXPECTED_CHAPTERS = 26;

const files = fs
  .readdirSync(CHAPTERS_DIR)
  .filter((file) => file.endsWith(".md"))
  .sort();
const read = (file: string) => fs.readFileSync(path.join(CHAPTERS_DIR, file), "utf8");

// Parsing a full-length book is the slow part, so each chapter is parsed only once.
const PARSE_TIMEOUT_MS = 30_000;
const parsed = new Map<string, ReturnType<typeof parseChapterMarkdown>>();
const blocksOf = (file: string) => {
  const blocks = parsed.get(file) ?? parseChapterMarkdown(read(file).replace(/^# .*\n+/, ""));
  parsed.set(file, blocks);
  return blocks;
};

const companion = JSON.parse(
  fs.readFileSync(path.join(STORY_DIR, "COMPANION_DATA.json"), "utf8"),
) as StoryCompanionData;

describe("Tokyo Ghoul: The Ghoul Society, Book One", { timeout: PARSE_TIMEOUT_MS }, () => {
  it("has 26 clean, sequential chapters that parse safely", () => {
    expect(files).toHaveLength(EXPECTED_CHAPTERS);

    files.forEach((file, idx) => {
      const content = read(file);
      expect(file.startsWith(`${String(idx + 1).padStart(2, "0")}-`)).toBe(true);
      expect(content.startsWith(`# Chapter ${idx + 1}: `)).toBe(true);
      expect(content).not.toMatch(/[—–]/);
      expect(content).not.toMatch(/(?<!-)--(?!-)/);
      expect(content).not.toMatch(/<[a-zA-Z][^>]*>/);
      expect(content).not.toMatch(/CLU-\d/);
      expect(content).not.toMatch(/\?\s+No,/);
      expect(content.toLowerCase()).not.toMatch(/\baxel\b|fukuoka|mizuno|yuu-kai/);

      for (const line of content.split("\n")) {
        const speaker = line.match(/^\*\*([^*]+?):\*\*/)?.[1]?.trim();
        if (speaker) {
          expect(speaker).not.toContain(".");
          expect(speaker.length).toBeLessThanOrEqual(48);
          expect(speaker.split(/\s+/).length).toBeLessThanOrEqual(5);
        }
      }

      const blocks = blocksOf(file);
      expect(blocks.length).toBeGreaterThan(20);
      expect(blocks.some((b) => b.type === "narration")).toBe(true);
      expect(blocks.some((b) => b.type === "code")).toBe(false);
    });
  });

  it("parses every immersive directive", () => {
    for (const file of files) {
      const content = read(file);
      const fences = [...content.matchAll(/```fablefold-(scene|document|diagram)\n([\s\S]*?)\n```/g)];
      expect((content.match(/```fablefold-/g) ?? []).length).toBe(fences.length);
      for (const [, , json] of fences) {
        expect(() => JSON.parse(json!)).not.toThrow();
      }
      const blocks = blocksOf(file);
      const count = (kind: string) => fences.filter((f) => f[1] === kind).length;
      expect(blocks.filter((b) => b.type === "scene")).toHaveLength(count("scene"));
      expect(blocks.filter((b) => b.type === "document")).toHaveLength(count("document"));
    }
  });

  it("has a valid summary for every chapter", () => {
    const entries = JSON.parse(
      fs.readFileSync(path.join(STORY_DIR, "CHAPTER_SUMMARIES.json"), "utf8"),
    ) as SummaryEntry[];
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
      expect(read(files[index]!).split("\n")[0]).toBe(
        `# Chapter ${entry.chapterNumber}: ${entry.title}`,
      );
    });
  });

  it("unlocks story guide entries in step with the chapters", () => {
    const raw = JSON.stringify(companion);
    expect(raw).not.toMatch(/[—–]|--/);
    expect(raw).not.toMatch(/<[a-zA-Z][^>]*>/);
    expect(raw).not.toMatch(/CLU-\d/);

    files.forEach((file, idx) => {
      const filtered = filterCompanionForChapter(companion, idx + 1)!;
      const places = new Set(
        [...filtered.map!.rooms, ...filtered.map!.locations]
          .filter((place) => !place.locked)
          .map((place) => place.id),
      );
      const levels = new Set(filtered.map!.levels.map((level) => level.id));
      const people = new Set(filtered.characters.map((c) => c.id));

      for (const character of filtered.characters) {
        expect(places, `${character.id} in chapter ${idx + 1}`).toContain(character.locationId);
      }
      for (const entry of filtered.timeline) {
        expect(places, `${entry.id} in chapter ${idx + 1}`).toContain(entry.locationId);
      }

      const scenes = blocksOf(file).filter((b) => b.type === "scene");
      expect(scenes.length).toBeGreaterThanOrEqual(2);
      for (const scene of scenes) {
        if (scene.type !== "scene") continue;
        expect(places).toContain(scene.locationId);
        expect(levels).toContain(scene.floorId);
        for (const id of scene.activeCharacters ?? []) {
          expect(people, `${id} in chapter ${idx + 1}`).toContain(id);
        }
      }
    });

    const last = filterCompanionForChapter(companion, EXPECTED_CHAPTERS)!;
    expect(last.map!.rooms).toHaveLength(companion.map!.rooms!.length);
    expect(last.map!.rooms.every((room) => !room.locked)).toBe(true);
    expect(last.stats.unlockedLocations).toBe(companion.map!.locations.length);
    expect(last.stats.unlockedCharacters).toBe(companion.characters!.length);
    expect(last.stats.unlockedCodex).toBe(companion.codex!.length);
    expect(last.stats.unlockedTimeline).toBe(companion.timeline!.length);
  });

  it("never sends later story facts to an earlier chapter", () => {
    // Each term may first appear in the filtered guide at the given chapter.
    const firstAllowed: Array<[RegExp, number]> = [
      [/culvert|boiler room|room-b3|room-b5/i, 10],
      [/room-b3|boiler room/i, 12],
      [/half human/i, 15],
      [/Fusa was his mother|Kurata's mother|Son and mother/i, 18],
      [/handwriting on the portion cards|The writing is Yuuka's/i, 19],
      [/fifty-three|She killed|Yuuka killed/i, 12],
      [/fifty-three|Yuuka killed|It was Yuuka/i, 20],
      [/asahina|pension/i, 21],
      [/Toki killed|parents of Yuusei|white kettle/i, 22],
      [/forty minutes/i, 24],
      [/died on 20 July|died covering|left eye|forearm|hall falls/i, 25],
      [/Missing, with|new quinque|gave herself up|Obon/i, 26],
    ];
    for (let chapter = 1; chapter <= EXPECTED_CHAPTERS; chapter++) {
      const visible = JSON.stringify(filterCompanionForChapter(companion, chapter));
      for (const [term, first] of firstAllowed) {
        if (chapter < first) {
          expect(visible, `${term} visible in chapter ${chapter}`).not.toMatch(term);
        }
      }
    }
  });

  it("keeps private production records beside the story", () => {
    for (const name of [
      "STORY_METADATA.md",
      "STORY-PRODUCTION-PLAN.md",
      "STORY_BIBLE.md",
      "CHARACTERS.md",
      "WORLD_BUILDING.md",
      "TIMELINE.md",
      "STORY_OUTLINE.md",
      "CONTINUITY.md",
      "CLUE_LEDGER.md",
      "PRODUCTION_LOG.md",
    ]) {
      expect(fs.existsSync(path.join(STORY_DIR, name)), name).toBe(true);
    }
    expect(
      fs.existsSync(
        path.join(UNIVERSES, "tokyo-ghoul-the-ghoul-society/UNIVERSE_CONTINUITY.md"),
      ),
    ).toBe(true);
  });
});
