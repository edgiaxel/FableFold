export type SceneMood =
  | "default"
  | "dawn"
  | "day"
  | "sunset"
  | "night"
  | "storm"
  | "rain"
  | "interior"
  | "tension"
  | "sad"
  | "melancholy"
  | "fun"
  | "joyful"
  | "cozy"
  | "eerie"
  | "dread"
  | "mystery"
  | "triumph";

export type SceneAtmosphere =
  | "none"
  | "rain"
  | "thunderstorm"
  | "sunlight"
  | "fog"
  | "waterline"
  | "flicker"
  | "snow"
  | "vignette"
  | "petals"
  | "sparkles"
  | "overcast"
  | "embers"
  | "confetti";

export type SceneEffect =
  | "none"
  | "rumble"
  | "flash"
  | "glow"
  | "flicker"
  | "thunder"
  | "shiver"
  | "bloom";

export interface SceneCharacterPosition {
  x?: number;
  y?: number;
  floorId?: string;
  locationId?: string;
}

export interface ActiveSceneState {
  mood: SceneMood;
  atmosphere: SceneAtmosphere;
  tension: number;
  label?: string;
  locationId?: string;
  floorId?: string;
  activeCharacters?: string[];
  characterPositions?: Record<string, SceneCharacterPosition>;
}

export const DEFAULT_ACTIVE_SCENE: ActiveSceneState = {
  mood: "default",
  atmosphere: "none",
  tension: 0,
};

export const VALID_SCENE_MOODS = new Set<SceneMood>([
  "default",
  "dawn",
  "day",
  "sunset",
  "night",
  "storm",
  "rain",
  "interior",
  "tension",
  "sad",
  "melancholy",
  "fun",
  "joyful",
  "cozy",
  "eerie",
  "dread",
  "mystery",
  "triumph",
]);

export const VALID_SCENE_ATMOSPHERES = new Set<SceneAtmosphere>([
  "none",
  "rain",
  "thunderstorm",
  "sunlight",
  "fog",
  "waterline",
  "flicker",
  "snow",
  "vignette",
  "petals",
  "sparkles",
  "overcast",
  "embers",
  "confetti",
]);

export const VALID_SCENE_EFFECTS = new Set<SceneEffect>([
  "none",
  "rumble",
  "flash",
  "glow",
  "flicker",
  "thunder",
  "shiver",
  "bloom",
]);

export function normalizeSceneTension(raw: unknown): number {
  if (typeof raw === "number" && Number.isFinite(raw)) {
    return Math.min(3, Math.max(0, Math.round(raw)));
  }
  if (typeof raw === "string") {
    const lower = raw.trim().toLowerCase();
    if (lower === "low") return 1;
    if (lower === "medium" || lower === "moderate") return 2;
    if (lower === "high" || lower === "critical") return 3;
    const n = Number(lower);
    if (Number.isFinite(n)) {
      return Math.min(3, Math.max(0, Math.round(n)));
    }
  }
  return 0;
}

export function inferAtmosphereFromMood(mood: SceneMood): SceneAtmosphere {
  switch (mood) {
    case "storm":
    case "rain":
      return "rain";
    case "dawn":
    case "day":
      return "sunlight";
    case "sunset":
    case "triumph":
      return "sparkles";
    case "fun":
    case "joyful":
      return "confetti";
    case "cozy":
      return "embers";
    case "sad":
    case "melancholy":
      return "overcast";
    case "eerie":
    case "dread":
    case "tension":
      return "vignette";
    case "mystery":
      return "fog";
    case "night":
      return "vignette";
    case "interior":
    case "default":
    default:
      return "none";
  }
}

export function inferMoodFromHeading(headingText: string): SceneMood {
  const lower = headingText.toLowerCase();

  if (/(thunderstorm|lightning|gale|squall|tempest|hurricane|storm|monsoon)/.test(lower)) {
    return "storm";
  }
  if (/(rain|drizzle|downpour)/.test(lower)) {
    return "sad";
  }
  if (/(blackout|sump|hollow|whisper|shadow|creep|dread|eerie)/.test(lower)) {
    return "eerie";
  }
  if (/(midnight|late night|night|dark|moon|01:|02:|03:|04:)/.test(lower)) {
    return "night";
  }
  if (/(sunset|dusk|evening|twilight|magrib)/.test(lower)) {
    return "sunset";
  }
  if (/(dawn|sunrise|first light|pre-dawn|subuh)/.test(lower)) {
    return "dawn";
  }
  if (/(festival|celebrat|laugh|party|carnival|picnic|summer)/.test(lower)) {
    return "fun";
  }
  if (/(dinner|tea|coffee|kitchen|hearth|warm|morning walk)/.test(lower)) {
    return "cozy";
  }
  if (/(grief|funeral|farewell|tears|sorrow|alone|empty)/.test(lower)) {
    return "melancholy";
  }
  if (/(chamber|hall|vault|wing|office|yard|cabin|archive|library|room|senate|palace|bunker)/.test(lower)) {
    return "interior";
  }
  if (/(battle|ambush|raid|broadside|alarm|fire|attack|surge|rescue)/.test(lower)) {
    return "tension";
  }
  if (/(morning|midday|noon|afternoon|day|campus|sunlight)/.test(lower)) {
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
