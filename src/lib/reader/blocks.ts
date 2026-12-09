import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import { toString as mdastToString } from "mdast-util-to-string";
import type {
  Blockquote,
  Code,
  Heading,
  List,
  Paragraph,
  PhrasingContent,
  Root,
  RootContent,
} from "mdast";

export type InlineNode =
  | { type: "text"; value: string }
  | { type: "emphasis"; children: InlineNode[] }
  | { type: "strong"; children: InlineNode[] }
  | { type: "delete"; children: InlineNode[] }
  | { type: "code"; value: string }
  | { type: "break" }
  | { type: "link"; url: string; children: InlineNode[] }
  | { type: "image"; url: string; alt: string };

export type ReaderBlock =
  | {
      index: number;
      type: "heading";
      level: 1 | 2 | 3 | 4;
      isSceneHeading: boolean;
      children: InlineNode[];
    }
  | {
      index: number;
      type: "dialogue";
      speaker: string;
      children: InlineNode[];
    }
  | {
      index: number;
      type: "action";
      children: InlineNode[];
    }
  | {
      index: number;
      type: "narration";
      children: InlineNode[];
    }
  | {
      index: number;
      type: "blockquote";
      blocks: InlineNode[][];
    }
  | {
      index: number;
      type: "list";
      ordered: boolean;
      items: InlineNode[][];
    }
  | {
      index: number;
      type: "break";
    }
  | {
      index: number;
      type: "code";
      value: string;
    };

const markdownParser = unified().use(remarkParse).use(remarkGfm);

export function sanitizeSafeUrl(
  rawUrl: string | null | undefined,
  allowedProtocols: string[] = ["https:", "http:"],
): string | null {
  if (!rawUrl) {
    return null;
  }
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return null;
  }
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) {
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed);
    if (allowedProtocols.includes(parsed.protocol)) {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

function convertInlineNodes(nodes: PhrasingContent[]): InlineNode[] {
  const result: InlineNode[] = [];

  for (const node of nodes) {
    switch (node.type) {
      case "text": {
        if (node.value) {
          result.push({ type: "text", value: node.value });
        }
        break;
      }
      case "emphasis": {
        const children = convertInlineNodes(node.children);
        if (children.length > 0) {
          result.push({ type: "emphasis", children });
        }
        break;
      }
      case "strong": {
        const children = convertInlineNodes(node.children);
        if (children.length > 0) {
          result.push({ type: "strong", children });
        }
        break;
      }
      case "delete": {
        const children = convertInlineNodes(node.children);
        if (children.length > 0) {
          result.push({ type: "delete", children });
        }
        break;
      }
      case "inlineCode": {
        result.push({ type: "code", value: node.value });
        break;
      }
      case "break": {
        result.push({ type: "break" });
        break;
      }
      case "link": {
        const safeUrl = sanitizeSafeUrl(node.url, ["https:", "http:"]);
        const children = convertInlineNodes(node.children);
        if (safeUrl && children.length > 0) {
          result.push({ type: "link", url: safeUrl, children });
        } else {
          result.push(...children);
        }
        break;
      }
      case "image": {
        const safeUrl = sanitizeSafeUrl(node.url, ["https:"]);
        if (safeUrl) {
          result.push({ type: "image", url: safeUrl, alt: node.alt?.trim() ?? "" });
        }
        break;
      }
      // Raw inline HTML nodes are intentionally dropped so untrusted markup never renders.
      case "html":
      default:
        break;
    }
  }

  return result;
}

function trimLeadingWhitespace(nodes: InlineNode[]): InlineNode[] {
  if (nodes.length === 0) {
    return nodes;
  }
  const [first, ...rest] = nodes;
  if (first.type === "text") {
    const trimmed = first.value.replace(/^\s+/, "");
    return trimmed ? [{ type: "text", value: trimmed }, ...rest] : rest;
  }
  return nodes;
}

function isPlausibleSpeakerName(candidate: string): boolean {
  const cleaned = candidate.trim();
  if (cleaned.length < 1 || cleaned.length > 48) {
    return false;
  }
  if (/[.?!\n]/.test(cleaned)) {
    return false;
  }
  const wordCount = cleaned.split(/\s+/).length;
  return wordCount <= 5;
}

function parseDialogueParagraph(paragraph: Paragraph): { speaker: string; children: InlineNode[] } | null {
  const rawChildren = paragraph.children;
  if (rawChildren.length < 2 || rawChildren[0].type !== "strong") {
    return null;
  }

  const firstStrongText = mdastToString(rawChildren[0]).trim();

  // Pattern 1: **Speaker:** "Line..."
  if (firstStrongText.endsWith(":")) {
    const speaker = firstStrongText.slice(0, -1).trim();
    if (!isPlausibleSpeakerName(speaker)) {
      return null;
    }
    const body = trimLeadingWhitespace(convertInlineNodes(rawChildren.slice(1)));
    if (body.length === 0) {
      return null;
    }
    return { speaker, children: body };
  }

  // Pattern 2: **Speaker**: "Line..."
  const secondNode = rawChildren[1];
  if (secondNode.type === "text" && secondNode.value.trimStart().startsWith(":")) {
    if (!isPlausibleSpeakerName(firstStrongText)) {
      return null;
    }
    const remainderText = secondNode.value.replace(/^\s*:\s*/, "");
    const tailNodes = convertInlineNodes(rawChildren.slice(2));
    const body: InlineNode[] = remainderText
      ? [{ type: "text", value: remainderText }, ...tailNodes]
      : trimLeadingWhitespace(tailNodes);

    if (body.length === 0) {
      return null;
    }
    return { speaker: firstStrongText, children: body };
  }

  return null;
}

function parseActionParagraph(paragraph: Paragraph): InlineNode[] | null {
  const meaningful = paragraph.children.filter(
    (child) => !(child.type === "text" && child.value.trim() === ""),
  );
  if (meaningful.length !== 1 || meaningful[0].type !== "emphasis") {
    return null;
  }
  const inner = convertInlineNodes(meaningful[0].children);
  return inner.length > 0 ? inner : null;
}

function convertParagraph(paragraph: Paragraph, index: number): ReaderBlock | null {
  const dialogue = parseDialogueParagraph(paragraph);
  if (dialogue) {
    return {
      index,
      type: "dialogue",
      speaker: dialogue.speaker,
      children: dialogue.children,
    };
  }

  const action = parseActionParagraph(paragraph);
  if (action) {
    return {
      index,
      type: "action",
      children: action,
    };
  }

  const inline = convertInlineNodes(paragraph.children);
  if (inline.length === 0) {
    return null;
  }

  return {
    index,
    type: "narration",
    children: inline,
  };
}

function convertHeading(node: Heading, index: number): ReaderBlock | null {
  const children = convertInlineNodes(node.children);
  if (children.length === 0) {
    return null;
  }
  const clampedDepth = Math.min(4, Math.max(1, node.depth)) as 1 | 2 | 3 | 4;
  return {
    index,
    type: "heading",
    level: clampedDepth,
    isSceneHeading: clampedDepth >= 3,
    children,
  };
}

function convertBlockquote(node: Blockquote, index: number): ReaderBlock | null {
  const blocks: InlineNode[][] = [];
  for (const child of node.children) {
    if (child.type === "paragraph") {
      const inline = convertInlineNodes(child.children);
      if (inline.length > 0) {
        blocks.push(inline);
      }
    }
  }
  if (blocks.length === 0) {
    return null;
  }
  return {
    index,
    type: "blockquote",
    blocks,
  };
}

function convertList(node: List, index: number): ReaderBlock | null {
  const items: InlineNode[][] = [];
  for (const item of node.children) {
    const itemInline: InlineNode[] = [];
    for (const child of item.children) {
      if (child.type === "paragraph") {
        if (itemInline.length > 0) {
          itemInline.push({ type: "text", value: " " });
        }
        itemInline.push(...convertInlineNodes(child.children));
      }
    }
    if (itemInline.length > 0) {
      items.push(itemInline);
    }
  }
  if (items.length === 0) {
    return null;
  }
  return {
    index,
    type: "list",
    ordered: Boolean(node.ordered),
    items,
  };
}

function convertCode(node: Code, index: number): ReaderBlock | null {
  if (!node.value.trim()) {
    return null;
  }
  return {
    index,
    type: "code",
    value: node.value,
  };
}

export function parseChapterMarkdown(markdown: string): ReaderBlock[] {
  if (!markdown || !markdown.trim()) {
    return [];
  }

  const tree = markdownParser.parse(markdown) as Root;
  const blocks: ReaderBlock[] = [];

  for (const node of tree.children as RootContent[]) {
    const nextIndex = blocks.length;
    let converted: ReaderBlock | null = null;

    switch (node.type) {
      case "heading":
        converted = convertHeading(node, nextIndex);
        break;
      case "paragraph":
        converted = convertParagraph(node, nextIndex);
        break;
      case "blockquote":
        converted = convertBlockquote(node, nextIndex);
        break;
      case "list":
        converted = convertList(node, nextIndex);
        break;
      case "thematicBreak":
        converted = { index: nextIndex, type: "break" };
        break;
      case "code":
        converted = convertCode(node, nextIndex);
        break;
      // Drop raw block HTML nodes so untrusted markup is never injected into the DOM.
      case "html":
      default:
        break;
    }

    if (converted) {
      blocks.push(converted);
    }
  }

  return blocks;
}

function inlineNodesToPlainText(nodes: InlineNode[]): string {
  return nodes
    .map((node) => {
      switch (node.type) {
        case "text":
        case "code":
          return node.value;
        case "break":
          return " ";
        case "image":
          return node.alt;
        case "emphasis":
        case "strong":
        case "delete":
        case "link":
          return inlineNodesToPlainText(node.children);
      }
    })
    .join("");
}

export function extractBlockExcerpt(block: ReaderBlock | undefined, maxLength = 180): string {
  if (!block) {
    return "";
  }

  let text = "";
  switch (block.type) {
    case "heading":
    case "action":
    case "narration":
      text = inlineNodesToPlainText(block.children);
      break;
    case "dialogue":
      text = `${block.speaker}: ${inlineNodesToPlainText(block.children)}`;
      break;
    case "blockquote":
      text = block.blocks.map(inlineNodesToPlainText).join(" ");
      break;
    case "list":
      text = block.items.map(inlineNodesToPlainText).join(" ");
      break;
    case "code":
      text = block.value;
      break;
    case "break":
      return "Scene break";
  }

  const normalized = text.replace(/\s+/g, " ").trim();
  if (normalized.length <= maxLength) {
    return normalized;
  }
  return `${normalized.slice(0, maxLength - 3).trimEnd()}...`;
}

export function estimateReadingMinutes(wordCount: number): number {
  if (!Number.isFinite(wordCount) || wordCount <= 0) {
    return 1;
  }
  return Math.max(1, Math.round(wordCount / 220));
}
