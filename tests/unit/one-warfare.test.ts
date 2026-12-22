import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { parseChapterMarkdown } from "@/lib/reader/blocks";
import { filterCompanionForChapter } from "@/lib/reader/companion";

const STORY_DIR = path.resolve(process.cwd(), "story-workspace/universes/one-warfare");
const CHAPTERS_DIR = path.join(STORY_DIR, "chapters");

const EXPECTED_CHAPTERS = [
  "01-quiet-before-deployment.md",
  "02-blackwater.md",
  "03-eyes-forward.md",
  "04-lines-of-authority.md",
  "05-heavy-metal.md",
  "06-dead-air.md",
  "07-the-people-left-behind.md",
  "08-contact.md",
  "09-the-cost-of-holding-ground.md",
  "10-fault-lines.md",
  "11-the-invisible-front.md",
  "12-no-easy-extraction.md",
  "13-the-price-of-logistics.md",
  "14-the-broken-alliance.md",
  "15-the-longest-night.md",
  "16-the-last-offensive.md",
  "17-after-the-fire.md",
  "18-one-warfare.md",
];

describe("One Warfare: Modern Military Operations (Full 18-Chapter Package)", () => {
  const companionRaw = JSON.parse(
    fs.readFileSync(path.join(STORY_DIR, "COMPANION_DATA.json"), "utf8"),
  );
  const summariesRaw = JSON.parse(
    fs.readFileSync(path.join(STORY_DIR, "CHAPTER_SUMMARIES.json"), "utf8"),
  ) as Array<{ chapter_number: number; title: string; summary: string }>;

  it("contains exactly 18 sequentially numbered chapters", () => {
    const files = fs
      .readdirSync(CHAPTERS_DIR)
      .filter((f) => f.endsWith(".md"))
      .sort();
    expect(files).toEqual(EXPECTED_CHAPTERS);
  });

  it("parses every chapter cleanly with parser-safe speaker labels and zero unsafe markup", () => {
    const legacyOrForbidden =
      /\b(Kanzaki|Fujimoto|Minase|Tachibana|Kurose|Shiraishi|Edgi Axel|Axel Zeed|Fukuoka|Mizuno|Yuu-kai|Nishi Ward|Onikoro)\b/i;

    let totalWords = 0;

    for (const file of EXPECTED_CHAPTERS) {
      const raw = fs.readFileSync(path.join(CHAPTERS_DIR, file), "utf8");
      expect(raw, `${file} should not contain raw HTML`).not.toMatch(/<\/?(div|span|script|iframe|style)\b/i);
      expect(raw, `${file} should not contain unsafe URLs`).not.toMatch(/(javascript:|data:text\/html)/i);
      expect(raw, `${file} should not contain legacy surnames or Sacred Timeline leaks`).not.toMatch(
        legacyOrForbidden,
      );
      expect(raw, `${file} should not contain L.A.N.G.L.E.Y. speaker label`).not.toMatch(
        /\*\*L\.A\.N\.G\.L\.E\.Y\.:\*\*/,
      );

      // Verify zero em/en dashes inside fenced fablefold-* JSON directives
      const directiveMatches = raw.matchAll(/```fablefold-(?:scene|document|diagram)\n([\s\S]*?)```/g);
      for (const match of directiveMatches) {
        expect(match[1], `${file} directive JSON must parse`).not.toMatch(/[—–]/);
        expect(() => JSON.parse(match[1])).not.toThrow();
      }

      const blocks = parseChapterMarkdown(raw);
      expect(blocks.length, `${file} should yield parsed blocks`).toBeGreaterThan(5);

      for (const block of blocks) {
        if (block.type === "dialogue") {
          expect(block.speaker, `${file} speaker must not contain periods`).not.toContain(".");
          expect(block.speaker.length, `${file} speaker length`).toBeLessThanOrEqual(48);
        }
      }

      const bodyWithoutDirectives = raw.replace(/```[\s\S]*?```/g, " ");
      const words = bodyWithoutDirectives
        .replace(/[#*_`>|]/g, " ")
        .split(/\s+/)
        .filter(Boolean).length;
      totalWords += words;
    }

    expect(totalWords).toBeGreaterThan(50000);
  });

  it("enforces chapter-gating and zero private clue-ledger leaks in COMPANION_DATA.json", () => {
    const serializedRaw = JSON.stringify(companionRaw);
    expect(serializedRaw).not.toMatch(/\b(CLU-\d+|SEED-\d+|red herring|SPOILER|Actual Truth)\b/i);
    expect(serializedRaw).not.toMatch(
      /\b(Kanzaki|Fujimoto|Minase|Tachibana|Kurose|Shiraishi|Edgi Axel|Axel Zeed)\b/i,
    );

    // Ch 1–10 must NOT leak CMG subsidiary MMRS or Corvalis attribution
    for (let ch = 1; ch <= 10; ch++) {
      const filtered = filterCompanionForChapter(companionRaw, ch);
      expect(filtered).not.toBeNull();
      const text = JSON.stringify(filtered);
      expect(text, `Ch ${ch} must not reveal MMRS`).not.toMatch(/\bMMRS\b/i);
      expect(text, `Ch ${ch} must not reveal MeridianLink`).not.toMatch(/MeridianLink/i);
      expect(text, `Ch ${ch} must not unlock Task Group Sable`).not.toMatch(/Task Group Sable/i);
    }

    // Ch 11 unlocks attribution
    const ch11 = filterCompanionForChapter(companionRaw, 11);
    expect(JSON.stringify(ch11)).toMatch(/MMRS/);
    expect(JSON.stringify(ch11)).toMatch(/Corvalis/);

    // Ch 12 unlocks Task Group Sable
    const ch12 = filterCompanionForChapter(companionRaw, 12);
    expect(JSON.stringify(ch12)).toMatch(/Task Group Sable/);

    // Ch 18 unlocks all 13 protagonists
    const ch18 = filterCompanionForChapter(companionRaw, 18);
    expect(ch18?.characters.length).toBe(13);
  });

  it("provides spoiler-safe summaries for all 18 chapters", () => {
    expect(summariesRaw.length).toBe(18);
    summariesRaw.forEach((entry, idx) => {
      expect(entry.chapter_number).toBe(idx + 1);
      expect(entry.summary.trim().length).toBeGreaterThan(40);
      if (idx + 1 <= 10) {
        expect(entry.summary, `Summary Ch ${idx + 1} must not leak MMRS`).not.toMatch(
          /\b(MMRS|Crown Meridian Group's subsidiary)\b/i,
        );
      }
    });
  });

  it("enforces monotonic Ch 01 -> Ch 02 timestamps and local draft status", () => {
    const ch1 = fs.readFileSync(path.join(CHAPTERS_DIR, "01-quiet-before-deployment.md"), "utf8");
    const ch2 = fs.readFileSync(path.join(CHAPTERS_DIR, "02-blackwater.md"), "utf8");
    expect(ch1).toContain("18:40 NST");
    expect(ch1).toContain("19:40 AST");
    expect(ch2).toContain("19:42 AST");
    expect(ch2).toContain("19:55 AST");

    const metadata = fs.readFileSync(path.join(STORY_DIR, "STORY_METADATA.md"), "utf8");
    expect(metadata).toContain('publication_status: "draft"');
    expect(metadata).toContain('slug: "one-warfare"');
    expect(metadata).toContain('langley_form: "human-au"');
  });
});
