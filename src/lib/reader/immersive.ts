export type SceneMood =
  | "default"
  | "dawn"
  | "day"
  | "sunset"
  | "night"
  | "storm"
  | "interior"
  | "tension";

export type SceneEffect = "none" | "rumble" | "flash" | "glow";

export const VALID_SCENE_MOODS = new Set<SceneMood>([
  "default",
  "dawn",
  "day",
  "sunset",
  "night",
  "storm",
  "interior",
  "tension",
]);

export const VALID_SCENE_EFFECTS = new Set<SceneEffect>([
  "none",
  "rumble",
  "flash",
  "glow",
]);

export function inferMoodFromHeading(headingText: string): SceneMood {
  const lower = headingText.toLowerCase();

  if (/(storm|gale|squall|thunder|tempest|hurricane)/.test(lower)) {
    return "storm";
  }
  if (/(midnight|late night|night|dark|moon)/.test(lower)) {
    return "night";
  }
  if (/(sunset|dusk|evening|twilight)/.test(lower)) {
    return "sunset";
  }
  if (/(dawn|sunrise|first light|pre-dawn)/.test(lower)) {
    return "dawn";
  }
  if (/(chamber|hall|vault|wing|office|yard|cabin|archive|library|room|senate|palace|bunker)/.test(lower)) {
    return "interior";
  }
  if (/(battle|ambush|raid|broadside|alarm|fire|attack)/.test(lower)) {
    return "tension";
  }
  if (/(morning|midday|noon|afternoon|day)/.test(lower)) {
    return "day";
  }

  return "default";
}

export const SPEAKER_ACCENT_COUNT = 8;

export function getSpeakerAccentIndex(speaker: string): number {
  const normalized = speaker.trim().toLowerCase();
  if (!normalized) {
    return 0;
  }
  let hash = 0;
  for (let i = 0; i < normalized.length; i++) {
    hash = (hash * 31 + normalized.charCodeAt(i)) >>> 0;
  }
  return hash % SPEAKER_ACCENT_COUNT;
}
