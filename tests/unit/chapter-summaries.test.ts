import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { formatSummaryBullets, parseChapterSummary } from "@/lib/reader/summary";

interface SummaryEntry {
  chapterNumber: number;
  title: string;
  bullets: string[];
}

const PUBLISHED_SUMMARIES = [
  {
    slug: "a-house-full-of-december",
    dir: "story-workspace/universes/a-house-full-of-december",
    expectedCount: 12,
  },
  {
    slug: "the-first-boxes",
    dir: "story-workspace/universes/the-first-boxes",
    expectedCount: 12,
  },
  {
    slug: "a-little-fright-at-home",
    dir: "story-workspace/universes/a-little-fright-at-home",
    expectedCount: 8,
  },
  {
    slug: "the-hunger-game",
    dir: "story-workspace/universes/the-hunger-game",
    expectedCount: 22,
  },
  {
    slug: "below-the-white-meridian",
    dir: "story-workspace/universes/below-the-white-meridian",
    expectedCount: 18,
  },
  {
    slug: "the-four-crowns",
    dir: "story-workspace/universes/the-four-crowns",
    expectedCount: 32,
  },
  {
    slug: "resident-evil-the-last-days",
    dir: "story-workspace/universes/resident-evil-the-last-days",
    expectedCount: 21,
  },
  {
    slug: "the-sprite-a-world-divided",
    dir: "story-workspace/universes/the-sprite-a-world-divided",
    expectedCount: 24,
  },
  {
    slug: "hogwarts-other-side-great-hall-book-1",
    dir: "story-workspace/universes/hogwarts-other-side-great-hall/book-01-first-years",
    expectedCount: 18,
  },
  {
    slug: "hogwarts-other-side-great-hall-book-2",
    dir: "story-workspace/universes/hogwarts-other-side-great-hall/book-02-chamber-beneath-castle",
    expectedCount: 18,
  },
  {
    slug: "hogwarts-other-side-great-hall-book-3",
    dir: "story-workspace/universes/hogwarts-other-side-great-hall/book-03-shadows-of-azkaban",
    expectedCount: 18,
  },
  {
    slug: "the-house-on-cisitu-lama",
    dir: "story-workspace/universes/the-house-on-cisitu-lama",
    expectedCount: 12,
  },
] as const;

describe("chapter summary parsing and formatting", () => {
  it("returns null for empty or whitespace-only inputs", () => {
    expect(parseChapterSummary(null)).toBeNull();
    expect(parseChapterSummary(undefined)).toBeNull();
    expect(parseChapterSummary("")).toBeNull();
    expect(parseChapterSummary("   \r\n  ")).toBeNull();
  });

  it("parses bullet lists and paragraphs accurately", () => {
    const parsed = parseChapterSummary("- First point\r\n* Second point\n• Third point\nClosing note.");
    expect(parsed).toEqual({
      bullets: ["First point", "Second point", "Third point"],
      paragraphs: ["Closing note."],
    });
  });

  it("normalizes bullet formatting and roundtrips through parseChapterSummary", () => {
    const formatted = formatSummaryBullets([
      "- Event one happens.",
      "  Event two follows. ",
      "   ",
      "• Event three settles.",
    ]);
    expect(formatted).toBe("- Event one happens.\n- Event two follows.\n- Event three settles.");
    expect(parseChapterSummary(formatted)).toEqual({
      bullets: ["Event one happens.", "Event two follows.", "Event three settles."],
      paragraphs: [],
    });
  });
});

describe("published chapter summaries corpus integrity", () => {
  it("covers all 215 published chapters matching markdown manuscripts on disk", () => {
    let totalChapters = 0;

    for (const story of PUBLISHED_SUMMARIES) {
      const jsonPath = path.resolve(process.cwd(), story.dir, "CHAPTER_SUMMARIES.json");
      const chaptersDir = path.resolve(process.cwd(), story.dir, "chapters");

      expect(fs.existsSync(jsonPath)).toBe(true);
      expect(fs.existsSync(chaptersDir)).toBe(true);

      const entries = JSON.parse(fs.readFileSync(jsonPath, "utf8")) as SummaryEntry[];
      const mdFiles = fs
        .readdirSync(chaptersDir)
        .filter((file) => file.endsWith(".md"))
        .sort();

      expect(entries).toHaveLength(story.expectedCount);
      expect(mdFiles).toHaveLength(story.expectedCount);

      entries.forEach((entry, index) => {
        totalChapters += 1;
        expect(entry.chapterNumber).toBe(index + 1);
        expect(entry.title.trim().length).toBeGreaterThan(0);
        expect(entry.bullets.length).toBeGreaterThanOrEqual(3);
        expect(entry.bullets.length).toBeLessThanOrEqual(5);

        for (const bullet of entry.bullets) {
          expect(bullet.trim().length).toBeGreaterThanOrEqual(10);
          expect(bullet).not.toMatch(/[—–]|--|</);
        }

        const formatted = formatSummaryBullets(entry.bullets);
        expect(formatted.length).toBeLessThanOrEqual(4000);
        expect(parseChapterSummary(formatted)?.bullets).toHaveLength(entry.bullets.length);

        const padded = String(entry.chapterNumber).padStart(2, "0");
        const matchingMd = mdFiles.find(
          (file) => file.startsWith(`chapter-${padded}`) || file.startsWith(padded),
        );
        expect(matchingMd).toBeDefined();

        const mdHeader = fs
          .readFileSync(path.join(chaptersDir, matchingMd!), "utf8")
          .split("\n")
          .slice(0, 15)
          .join("\n")
          .toLowerCase();
        const normalizedTitle = entry.title
          .toLowerCase()
          .replace(/^chapter\s+\d+\s*[:—-]\s*/i, "");
        expect(mdHeader).toContain(normalizedTitle);
      });
    }

    expect(totalChapters).toBe(215);
  });
});
