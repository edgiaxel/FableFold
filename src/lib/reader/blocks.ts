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
import {
  inferAtmosphereFromMood,
  normalizeSceneTension,
  type SceneAtmosphere,
  type SceneCharacterPosition,
  type SceneEffect,
  type SceneMood,
  VALID_SCENE_ATMOSPHERES,
  VALID_SCENE_EFFECTS,
  VALID_SCENE_MOODS,
} from "@/lib/reader/immersive";

export type InlineNode =
  | { type: "text"; value: string }
  | { type: "emphasis"; children: InlineNode[] }
  | { type: "strong"; children: InlineNode[] }
  | { type: "delete"; children: InlineNode[] }
  | { type: "code"; value: string }
  | { type: "break" }
  | { type: "link"; url: string; children: InlineNode[] }
  | { type: "image"; url: string; alt: string };

export interface DiagramNode {
  id: string;
  label: string;
  x: number;
  y: number;
  kind?: string;
  detail?: string;
}

export interface DiagramLink {
  from: string;
  to: string;
  label?: string;
  dashed?: boolean;
}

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
    }
  | {
      index: number;
      type: "scene";
      mood: SceneMood;
      atmosphere: SceneAtmosphere;
      tension: number;
      label?: string;
      effect: SceneEffect;
      locationId?: string;
      floorId?: string;
      activeCharacters?: string[];
      characterPositions?: Record<string, SceneCharacterPosition>;
    }
  | {
      index: number;
      type: "document";
      title: string;
      subtitle?: string;
      seal?: string;
      date?: string;
      lines: string[];
    }
  | {
      index: number;
      type: "diagram";
      title: string;
      caption?: string;
      kind: "tactical" | "timeline" | "flow";
      nodes: DiagramNode[];
      links: DiagramLink[];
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

function clampPercent(value: unknown, fallback = 50): number {
  const n = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(n)) {
    return fallback;
  }
  return Math.min(96, Math.max(4, n));
}

function asOptionalString(value: unknown): string | undefined {
  return typeof value === "string" && value.trim() ? value.trim() : undefined;
}

function parseDirectiveJson(rawValue: string): Record<string, unknown> | null {
  try {
    const parsed = JSON.parse(rawValue);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return null;
    }
    return parsed as Record<string, unknown>;
  } catch {
    return null;
  }
}

function convertSceneDirective(rawValue: string, index: number): ReaderBlock | null {
  const obj = parseDirectiveJson(rawValue);
  if (!obj) {
    return null;
  }
  const moodCandidate = typeof obj.mood === "string" ? (obj.mood.trim().toLowerCase() as SceneMood) : "default";
  const mood: SceneMood = VALID_SCENE_MOODS.has(moodCandidate) ? moodCandidate : "default";

  const atmosphereCandidate =
    typeof obj.atmosphere === "string"
      ? (obj.atmosphere.trim().toLowerCase() as SceneAtmosphere)
      : undefined;
  const atmosphere: SceneAtmosphere =
    atmosphereCandidate && VALID_SCENE_ATMOSPHERES.has(atmosphereCandidate)
      ? atmosphereCandidate
      : inferAtmosphereFromMood(mood);

  const tension = normalizeSceneTension(obj.tension);
  const effectCandidate =
    typeof obj.effect === "string" ? (obj.effect.trim().toLowerCase() as SceneEffect) : "none";

  const locationId = asOptionalString(obj.locationId ?? obj.location);
  const floorId = asOptionalString(obj.floorId ?? obj.floor);
  const activeCharacters = Array.isArray(obj.activeCharacters)
    ? obj.activeCharacters
        .filter((item): item is string => typeof item === "string" && item.trim().length > 0)
        .map((item) => item.trim())
    : undefined;

  let characterPositions: Record<string, SceneCharacterPosition> | undefined;
  if (obj.characterPositions && typeof obj.characterPositions === "object" && !Array.isArray(obj.characterPositions)) {
    const parsedPositions: Record<string, SceneCharacterPosition> = {};
    for (const [charKey, rawPos] of Object.entries(obj.characterPositions as Record<string, unknown>)) {
      if (!charKey.trim() || !rawPos || typeof rawPos !== "object" || Array.isArray(rawPos)) {
        continue;
      }
      const posObj = rawPos as Record<string, unknown>;
      const entry: SceneCharacterPosition = {};
      if (typeof posObj.x === "number" && Number.isFinite(posObj.x)) {
        entry.x = clampPercent(posObj.x);
      }
      if (typeof posObj.y === "number" && Number.isFinite(posObj.y)) {
        entry.y = clampPercent(posObj.y);
      }
      const posFloor = asOptionalString(posObj.floorId ?? posObj.floor);
      if (posFloor) {
        entry.floorId = posFloor;
      }
      const posLoc = asOptionalString(posObj.locationId ?? posObj.location);
      if (posLoc) {
        entry.locationId = posLoc;
      }
      if (entry.x !== undefined || entry.y !== undefined || entry.floorId || entry.locationId) {
        parsedPositions[charKey.trim()] = entry;
      }
    }
    if (Object.keys(parsedPositions).length > 0) {
      characterPositions = parsedPositions;
    }
  }

  return {
    index,
    type: "scene",
    mood,
    atmosphere,
    tension,
    label: asOptionalString(obj.label),
    effect: VALID_SCENE_EFFECTS.has(effectCandidate) ? effectCandidate : "none",
    locationId,
    floorId,
    activeCharacters: activeCharacters && activeCharacters.length > 0 ? activeCharacters : undefined,
    characterPositions,
  };
}

function convertDocumentDirective(rawValue: string, index: number): ReaderBlock | null {
  const obj = parseDirectiveJson(rawValue);
  if (!obj) {
    return null;
  }
  const title = asOptionalString(obj.title);
  const rawLines = Array.isArray(obj.lines)
    ? obj.lines
        .filter((item): item is string => typeof item === "string" && item.trim().length > 0)
        .map((item) => item.trim())
    : [];

  if (!title || rawLines.length === 0) {
    return null;
  }

  return {
    index,
    type: "document",
    title,
    subtitle: asOptionalString(obj.subtitle),
    seal: asOptionalString(obj.seal),
    date: asOptionalString(obj.date),
    lines: rawLines,
  };
}

function convertDiagramDirective(rawValue: string, index: number): ReaderBlock | null {
  const obj = parseDirectiveJson(rawValue);
  if (!obj) {
    return null;
  }
  const title = asOptionalString(obj.title);
  const rawKind = typeof obj.kind === "string" ? obj.kind.trim() : "tactical";
  const kind: "tactical" | "timeline" | "flow" =
    rawKind === "timeline" || rawKind === "flow" ? rawKind : "tactical";

  const nodes: DiagramNode[] = Array.isArray(obj.nodes)
    ? obj.nodes
        .filter((n): n is Record<string, unknown> => Boolean(n && typeof n === "object"))
        .map((n, idx) => ({
          id: asOptionalString(n.id) ?? `node-${idx}`,
          label: asOptionalString(n.label) ?? `Point ${idx + 1}`,
          x: clampPercent(n.x, 20 + ((idx * 20) % 70)),
          y: clampPercent(n.y, 50),
          kind: asOptionalString(n.kind),
          detail: asOptionalString(n.detail),
        }))
    : [];

  if (!title || nodes.length === 0) {
    return null;
  }

  const nodeIdSet = new Set(nodes.map((n) => n.id));
  const links: DiagramLink[] = Array.isArray(obj.links)
    ? obj.links
        .filter((l): l is Record<string, unknown> => Boolean(l && typeof l === "object"))
        .map((l) => ({
          from: asOptionalString(l.from) ?? "",
          to: asOptionalString(l.to) ?? "",
          label: asOptionalString(l.label),
          dashed: Boolean(l.dashed),
        }))
        .filter((l) => nodeIdSet.has(l.from) && nodeIdSet.has(l.to))
    : [];

  return {
    index,
    type: "diagram",
    title,
    caption: asOptionalString(obj.caption),
    kind,
    nodes,
    links,
  };
}

function convertCode(node: Code, index: number): ReaderBlock | null {
  if (!node.value.trim()) {
    return null;
  }

  const lang = node.lang?.trim().toLowerCase();
  if (lang === "fablefold-scene") {
    return convertSceneDirective(node.value, index);
  }
  if (lang === "fablefold-document") {
    return convertDocumentDirective(node.value, index);
  }
  if (lang === "fablefold-diagram") {
    return convertDiagramDirective(node.value, index);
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
    case "scene":
      text = block.label ?? "Scene transition";
      break;
    case "document":
      text = block.lines[0] ? `${block.title}: ${block.lines[0]}` : block.title;
      break;
    case "diagram":
      text = block.caption ? `${block.title}: ${block.caption}` : block.title;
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
