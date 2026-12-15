import { describe, expect, it } from "vitest";
import { parseChapterMarkdown } from "@/lib/reader/blocks";
import { filterCompanionForChapter, type StoryCompanionData } from "@/lib/reader/companion";
import {
  VALID_SCENE_ATMOSPHERES,
  VALID_SCENE_EFFECTS,
  VALID_SCENE_MOODS,
} from "@/lib/reader/immersive";

describe("immersive engine & dynamic companion schemas", () => {
  it("parses extended fablefold-scene directives with atmosphere, tension, and live map sync fields", () => {
    const md = `
\`\`\`fablefold-scene
{
  "mood": "eerie",
  "atmosphere": "thunderstorm",
  "tension": "high",
  "label": "Midnight at the Stair",
  "effect": "thunder",
  "floorId": "ground",
  "locationId": "room-gudang",
  "activeCharacters": ["yuuna", "yuusha"],
  "characterPositions": {
    "yuuna": { "x": 62, "y": 54, "floorId": "ground" }
  }
}
\`\`\`

\`\`\`fablefold-scene
{
  "mood": "fun",
  "atmosphere": "confetti",
  "tension": 0,
  "effect": "bloom"
}
\`\`\`
`;
    const blocks = parseChapterMarkdown(md);
    expect(blocks).toHaveLength(2);

    const s1 = blocks[0];
    expect(s1.type).toBe("scene");
    if (s1.type === "scene") {
      expect(VALID_SCENE_MOODS.has(s1.mood)).toBe(true);
      expect(VALID_SCENE_ATMOSPHERES.has(s1.atmosphere)).toBe(true);
      expect(VALID_SCENE_EFFECTS.has(s1.effect)).toBe(true);
      expect(s1.mood).toBe("eerie");
      expect(s1.atmosphere).toBe("thunderstorm");
      expect(s1.tension).toBe(3);
      expect(s1.effect).toBe("thunder");
      expect(s1.floorId).toBe("ground");
      expect(s1.locationId).toBe("room-gudang");
      expect(s1.activeCharacters).toEqual(["yuuna", "yuusha"]);
      expect(s1.characterPositions?.yuuna).toEqual({ x: 62, y: 54, floorId: "ground" });
    }

    const s2 = blocks[1];
    expect(s2.type).toBe("scene");
    if (s2.type === "scene") {
      expect(s2.mood).toBe("fun");
      expect(s2.atmosphere).toBe("confetti");
      expect(s2.tension).toBe(0);
      expect(s2.effect).toBe("bloom");
    }
  });

  it("supports custom guideConfig, multi-level floorplans, character positions, and timelines without leaking spoilers", () => {
    const data: StoryCompanionData = {
      guideConfig: {
        tabs: {
          map: "House Plan",
          characters: "Cast",
          codex: "Evidence",
          timeline: "Timeline",
        },
        codexCategories: [
          { id: "anomaly", label: "Anomalies" },
          { id: "rule", label: "House Rules" },
        ],
      },
      map: {
        title: "Test House",
        mode: "floorplan",
        levels: [
          { id: "ground", label: "Ground", order: 1 },
          { id: "cellar", label: "Cellar", order: 2, unlockChapter: 4 },
        ],
        rooms: [
          {
            id: "hall",
            name: "Main Hall",
            levelId: "ground",
            x: 10,
            y: 20,
            w: 40,
            h: 30,
            unlockChapter: 1,
            summary: "Open hall.",
          },
          {
            id: "vault",
            name: "Hidden Vault",
            levelId: "ground",
            x: 55,
            y: 20,
            w: 30,
            h: 30,
            unlockChapter: 3,
            lockedLabel: "Sealed Wall",
            summary: "Secret vault behind brick.",
          },
          {
            id: "sump",
            name: "Stone Sump",
            levelId: "cellar",
            x: 20,
            y: 20,
            w: 50,
            h: 40,
            unlockChapter: 4,
            summary: "Deep sump.",
          },
        ],
        locations: [],
      },
      characters: [
        {
          id: "alice",
          name: "Alice",
          role: "Investigator",
          x: 20,
          y: 30,
          locationId: "hall",
          levelId: "ground",
          unlockChapter: 1,
          summary: "Starts in hall.",
          updates: [
            {
              chapter: 4,
              locationId: "sump",
              levelId: "cellar",
              summary: "Descends into the sump.",
            },
          ],
        },
      ],
      codex: [
        {
          id: "c1",
          title: "Cold Draft",
          category: "anomaly",
          unlockChapter: 1,
          summary: "Draft near wall.",
        },
        {
          id: "c2",
          title: "Never Open After Midnight",
          category: "rule",
          unlockChapter: 3,
          summary: "Strict household rule.",
        },
      ],
      timeline: [
        {
          id: "t1",
          dateLabel: "Day 1",
          title: "Arrival",
          summary: "Arrived at the hall.",
          characterIds: ["alice"],
          unlockChapter: 1,
        },
        {
          id: "t2",
          dateLabel: "Day 4",
          title: "Cellar Opened",
          summary: "Found Stone Sump.",
          characterIds: ["alice"],
          unlockChapter: 4,
        },
      ],
    };

    const ch1 = filterCompanionForChapter(data, 1);
    expect(ch1).not.toBeNull();
    expect(ch1?.guideConfig.tabs.map).toBe("House Plan");
    expect(ch1?.guideConfig.codexCategories).toEqual([{ id: "anomaly", label: "Anomalies" }]);
    expect(ch1?.map?.levels).toHaveLength(1);
    expect(ch1?.map?.rooms).toHaveLength(2);
    const lockedVault = ch1?.map?.rooms.find((r) => r.id === "vault");
    expect(lockedVault?.locked).toBe(true);
    expect(JSON.stringify(ch1)).not.toContain("Hidden Vault");
    expect(JSON.stringify(ch1)).not.toContain("Stone Sump");
    expect(JSON.stringify(ch1)).not.toContain("Never Open After Midnight");
    expect(ch1?.characters[0]?.locationId).toBe("hall");
    expect(ch1?.timeline).toHaveLength(1);

    const ch4 = filterCompanionForChapter(data, 4);
    expect(ch4?.map?.levels).toHaveLength(2);
    expect(ch4?.map?.rooms.every((r) => !r.locked)).toBe(true);
    expect(ch4?.characters[0]?.locationId).toBe("sump");
    expect(ch4?.characters[0]?.levelId).toBe("cellar");
    expect(ch4?.timeline).toHaveLength(2);
    expect(ch4?.guideConfig.codexCategories).toHaveLength(2);
  });
});
