export interface ParsedChapterSummary {
  bullets: string[];
  paragraphs: string[];
}

export function parseChapterSummary(raw: string | null | undefined): ParsedChapterSummary | null {
  if (!raw) {
    return null;
  }

  const lines = raw
    .replace(/\r\n?/g, "\n")
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  if (lines.length === 0) {
    return null;
  }

  const bullets: string[] = [];
  const paragraphs: string[] = [];

  for (const line of lines) {
    if (/^[-*•]\s+/.test(line)) {
      const cleaned = line.replace(/^[-*•]\s+/, "").trim();
      if (cleaned) {
        bullets.push(cleaned);
      }
    } else {
      paragraphs.push(line);
    }
  }

  if (bullets.length === 0 && paragraphs.length === 0) {
    return null;
  }

  return { bullets, paragraphs };
}

export function formatSummaryBullets(bullets: string[]): string {
  return bullets
    .map((b) => b.trim().replace(/^[-*•]\s+/, ""))
    .filter((b) => b.length > 0)
    .map((b) => `- ${b}`)
    .join("\n");
}
