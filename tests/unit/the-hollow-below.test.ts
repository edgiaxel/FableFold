import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { parseChapterMarkdown } from "@/lib/reader/blocks";
import {
  filterCompanionForChapter,
  type StoryCompanionData,
} from "@/lib/reader/companion";

interface SummaryItem {
  chapter: number;
  title: string;
  summary: string;
}

const STORY_DIR = path.resolve(
  process.cwd(),
  "story-workspace/universes/the-hollow-below",
);

describe("THE HOLLOW BELOW (32-chapter AU draft validation)", () => {
  it("parses all 32 chapters cleanly with zero dashes, HTML, private leaks, or bad speaker tags", () => {
    const chaptersDir = path.join(STORY_DIR, "chapters");
    const files = fs
      .readdirSync(chaptersDir)
      .filter((file) => file.endsWith(".md"))
      .sort();

    expect(files).toHaveLength(32);

    let totalBodyWords = 0;

    files.forEach((file, idx) => {
      const content = fs.readFileSync(path.join(chaptersDir, file), "utf8");
      const padded = String(idx + 1).padStart(2, "0");
      expect(file.startsWith(`${padded}-`)).toBe(true);
      expect(content).not.toMatch(/[—–]/);
      expect(content).not.toMatch(/<[a-zA-Z/][^>]*>/);
      expect(content).not.toMatch(/javascript:|data:text\/html/i);
      expect(content).not.toMatch(/\b(Axel|Edgi|Zeed)\b/);
      expect(content).not.toContain("L.A.N.G.L.E.Y.");
      expect(content).not.toMatch(/\b(Kanzaki|Fujimoto|Minase|Tachibana|Kurose|Shiraishi)\b/);
      expect(content).not.toMatch(/\b(CLU-\d{3}|PLAN-\d{3}|OPP-\d{3})\b/);

      const bodyWithoutTitle = content.replace(/^# .*\n+/, "");
      const strippedDirectives = bodyWithoutTitle.replace(
        /```fablefold-[\s\S]*?```/g,
        "",
      );
      const wordCount = strippedDirectives.trim().split(/\s+/).length;
      totalBodyWords += wordCount;

      expect(wordCount).toBeGreaterThanOrEqual(2000);
      expect(wordCount).toBeLessThanOrEqual(4500);

      // Verify speaker tags are period-free and concise
      for (const line of strippedDirectives.split(/\r?\n/)) {
        const m =
          line.match(/^\*\*([^*]+?):\*\*\s/) ?? line.match(/^\*\*([^*]+?)\*\*:\s/);
        if (m) {
          const speaker = m[1].trim();
          expect(speaker).not.toMatch(/[.?!]/);
          expect(speaker.length).toBeLessThanOrEqual(48);
          expect(speaker.split(/\s+/).length).toBeLessThanOrEqual(5);
        }
      }

      const blocks = parseChapterMarkdown(bodyWithoutTitle);
      expect(blocks.length).toBeGreaterThan(20);
      expect(blocks.some((b) => b.type === "dialogue")).toBe(true);
      expect(blocks.some((b) => b.type === "narration")).toBe(true);
      expect(blocks.some((b) => b.type === "code")).toBe(false);
    });

    expect(totalBodyWords).toBeGreaterThanOrEqual(85000);
    expect(totalBodyWords).toBeLessThanOrEqual(110000);
  }, 30_000);

  it("validates spoiler-free sequential CHAPTER_SUMMARIES.json", () => {
    const summaries = JSON.parse(
      fs.readFileSync(path.join(STORY_DIR, "CHAPTER_SUMMARIES.json"), "utf8"),
    ) as SummaryItem[];

    expect(summaries).toHaveLength(32);
    summaries.forEach((entry, idx) => {
      expect(entry.chapter).toBe(idx + 1);
      expect(entry.title.trim().length).toBeGreaterThan(0);
      expect(entry.summary.trim().length).toBeGreaterThan(40);
      expect(entry.summary).not.toMatch(/[—–]/);
      expect(entry.summary).not.toMatch(/\b(CLU-\d{3}|PLAN-\d{3}|OPP-\d{3})\b/);
    });
  });

  it("strictly gates COMPANION_DATA.json against future spoilers across chapters 1 to 32", () => {
    const companion = JSON.parse(
      fs.readFileSync(path.join(STORY_DIR, "COMPANION_DATA.json"), "utf8"),
    ) as StoryCompanionData;

    const ch1 = filterCompanionForChapter(companion, 1);
    expect(ch1).not.toBeNull();
    expect(ch1!.map?.locations.filter((l) => !l.locked).map((l) => l.id)).toEqual([
      "meridian-academy",
    ]);
    expect(ch1!.characters.some((c) => c.id === "mendoza")).toBe(false);
    expect(ch1!.codex.some((c) => c.id === "cdx-quench")).toBe(false);
    expect(ch1!.codex.some((c) => c.id === "cdx-sond")).toBe(false);
    expect(ch1!.timeline.some((t) => t.id === "tl-ch30")).toBe(false);

    const ch10 = filterCompanionForChapter(companion, 10);
    expect(ch10!.map?.locations.filter((l) => !l.locked).map((l) => l.id)).toContain(
      "kamaishi-sector",
    );
    expect(ch10!.map?.locations.filter((l) => !l.locked).map((l) => l.id)).not.toContain(
      "salar-9",
    );

    const ch23 = filterCompanionForChapter(companion, 23);
    expect(ch23!.codex.some((c) => c.id === "cdx-quench")).toBe(true);
    expect(ch23!.codex.some((c) => c.id === "cdx-sond")).toBe(false);
    const veyrAt23 = ch23!.codex.find((c) => c.id === "cdx-veyr-early");
    expect(veyrAt23?.summary).not.toContain("non-sentient homeostatic");

    const ch32 = filterCompanionForChapter(companion, 32);
    expect(ch32!.characters.length).toBeGreaterThanOrEqual(20);
    expect(ch32!.map?.locations.every((l) => !l.locked)).toBe(true);
    expect(ch32!.timeline.some((t) => t.id === "tl-ch32")).toBe(true);
    expect(JSON.stringify(companion)).not.toMatch(/FIRST LIGHT|PLAN-001|OPP-00|CLU-00/);
  });
});
