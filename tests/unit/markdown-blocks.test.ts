import { describe, expect, it } from "vitest";
import {
  estimateReadingMinutes,
  extractBlockExcerpt,
  parseChapterMarkdown,
  sanitizeSafeUrl,
} from "@/lib/reader/blocks";

describe("parseChapterMarkdown", () => {
  it("separates scene headings, narration, action beats, arbitrary character dialogue, and breaks", () => {
    const markdown = [
      "### 11:45 PM · Harbor Pier",
      "",
      "Rain tapped against the iron pilings while the ferry drifted away.",
      "",
      "*Elena knelt beside the wet rope locker and checked the brass lock.*",
      "",
      '**Sora:** "Did the night watch leave a lantern?"',
      "",
      '**Captain Voss**: "Only the one by the slipway."',
      "",
      "---",
      "",
      "- Check the tide ledger",
      "- Seal the lower hatch",
    ].join("\n");

    const blocks = parseChapterMarkdown(markdown);

    expect(blocks.map((b) => b.index)).toEqual([0, 1, 2, 3, 4, 5, 6]);
    expect(blocks[0]).toMatchObject({ type: "heading", level: 3, isSceneHeading: true });
    expect(blocks[1]).toMatchObject({ type: "narration" });
    expect(blocks[2]).toMatchObject({ type: "action" });
    expect(blocks[3]).toMatchObject({ type: "dialogue", speaker: "Sora" });
    expect(blocks[4]).toMatchObject({ type: "dialogue", speaker: "Captain Voss" });
    expect(blocks[5]).toMatchObject({ type: "break" });
    expect(blocks[6]).toMatchObject({ type: "list", ordered: false });
  });

  it("drops raw HTML blocks, inline HTML tags, and unsafe javascript/data URLs", () => {
    const unsafeMarkdown = [
      '<script>alert("xss")</script>',
      "",
      'A normal paragraph with <img src="x" onerror="alert(1)" /> and a [bad link](javascript:alert(2)).',
      "",
      '![bad img](data:text/html,<script>alert(3)</script>)',
      "",
      "[Safe link](https://example.com/story)",
    ].join("\n");

    const blocks = parseChapterMarkdown(unsafeMarkdown);
    const serialized = JSON.stringify(blocks);

    expect(serialized).not.toContain("<script>");
    expect(serialized).not.toContain("onerror");
    expect(serialized).not.toContain("javascript:");
    expect(serialized).not.toContain("data:text/html");

    const lastBlock = blocks[blocks.length - 1];
    expect(lastBlock.type).toBe("narration");
    if (lastBlock.type === "narration") {
      expect(lastBlock.children[0]).toMatchObject({
        type: "link",
        url: "https://example.com/story",
      });
    }
  });

  it("does not misclassify bold lead-ins or prose sentences ending with periods as dialogue", () => {
    const markdown = [
      "**First chapter note.** This is ordinary narration with a bold opener.",
      "",
      "*Quick pause* before continuing normal narration.",
    ].join("\n");

    const blocks = parseChapterMarkdown(markdown);
    expect(blocks[0]?.type).toBe("narration");
    expect(blocks[1]?.type).toBe("narration");
  });

  it("extracts readable excerpts and reading time estimates", () => {
    const blocks = parseChapterMarkdown('**Elena:** "Check the north meridian before dawn."');
    expect(extractBlockExcerpt(blocks[0])).toBe('Elena: "Check the north meridian before dawn."');
    expect(extractBlockExcerpt(blocks[0], 20)).toBe('Elena: "Check the...');
    expect(estimateReadingMinutes(0)).toBe(1);
    expect(estimateReadingMinutes(880)).toBe(4);
  });

  it("sanitizes URLs conservatively", () => {
    expect(sanitizeSafeUrl("https://cdn.example.com/cover.jpg", ["https:"])).toBe(
      "https://cdn.example.com/cover.jpg",
    );
    expect(sanitizeSafeUrl("http://insecure.example.com/cover.jpg", ["https:"])).toBeNull();
    expect(sanitizeSafeUrl("javascript:alert(1)")).toBeNull();
    expect(sanitizeSafeUrl("//evil.example.com/x")).toBeNull();
    expect(sanitizeSafeUrl("/stories/slug")).toBe("/stories/slug");
  });

  it("parses fablefold-scene, fablefold-document, and fablefold-diagram directives and ignores malformed JSON", () => {
    const markdown = [
      '```fablefold-scene\n{"mood": "night", "label": "Night Watch", "effect": "rumble"}\n```',
      "",
      '```fablefold-document\n{"title": "Harbor Dispatch", "seal": "Black Wax", "date": "Sept 30", "lines": ["Line one.", "Line two."]}\n```',
      "",
      '```fablefold-diagram\n{"title": "Ship Positions", "kind": "tactical", "nodes": [{"id": "a", "label": "Alpha", "x": 120, "y": 40}], "links": [{"from": "a", "to": "missing"}]}\n```',
      "",
      "```fablefold-scene\n{not-valid-json}\n```",
    ].join("\n");

    const blocks = parseChapterMarkdown(markdown);
    expect(blocks).toHaveLength(3);
    expect(blocks[0]).toMatchObject({
      type: "scene",
      mood: "night",
      label: "Night Watch",
      effect: "rumble",
    });
    expect(blocks[1]).toMatchObject({
      type: "document",
      title: "Harbor Dispatch",
      seal: "Black Wax",
      date: "Sept 30",
      lines: ["Line one.", "Line two."],
    });
    expect(blocks[2]).toMatchObject({
      type: "diagram",
      title: "Ship Positions",
      kind: "tactical",
    });
    if (blocks[2]?.type === "diagram") {
      expect(blocks[2].nodes[0].x).toBe(96);
      expect(blocks[2].links).toHaveLength(0);
    }
    expect(extractBlockExcerpt(blocks[1])).toBe("Harbor Dispatch: Line one.");
  });
});
