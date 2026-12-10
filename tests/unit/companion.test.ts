import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { filterCompanionForChapter, type StoryCompanionData } from "@/lib/reader/companion";

describe("filterCompanionForChapter (strict spoiler-free server gate)", () => {
  const trialPath = path.resolve(
    process.cwd(),
    "story-workspace/universes/the-four-crowns/COMPANION_DATA.json",
  );
  const trialData = JSON.parse(fs.readFileSync(trialPath, "utf8")) as StoryCompanionData;

  it("excludes all Chapter 2+ characters, clues, and location details when viewing Chapter 1", () => {
    const ch1 = filterCompanionForChapter(trialData, 1);
    expect(ch1).not.toBeNull();
    if (!ch1) {
      return;
    }

    expect(ch1.stats.unlockedLocations).toBe(4);
    expect(ch1.stats.unlockedCharacters).toBe(5);
    expect(ch1.stats.unlockedCodex).toBe(5);

    const lockedNodes = ch1.map?.locations.filter((loc) => loc.locked) ?? [];
    expect(lockedNodes.length).toBe(7);

    // Locked nodes must only expose safe anonymous coordinates and generic placeholder label
    for (const locked of lockedNodes) {
      expect(Object.keys(locked).sort()).toEqual(["id", "locked", "lockedLabel", "x", "y"]);
    }

    const serialized = JSON.stringify(ch1);
    expect(serialized).not.toContain("Solmere");
    expect(serialized).not.toContain("Port Aurelia");
    expect(serialized).not.toContain("Cinder Point");
    expect(serialized).not.toContain("Yuuna");
    expect(serialized).not.toContain("Yuusei");
    expect(serialized).not.toContain("Yuume");
    expect(serialized).not.toContain("Batch 412-9");
  });

  it("unlocks Chapter 2 locations and characters with isNew flags while keeping Chapter 3+ locked", () => {
    const ch2 = filterCompanionForChapter(trialData, 2);
    expect(ch2).not.toBeNull();
    if (!ch2) {
      return;
    }

    expect(ch2.stats.unlockedLocations).toBe(7);
    expect(ch2.stats.unlockedCharacters).toBe(11);
    expect(ch2.stats.unlockedCodex).toBe(10);

    const portAurelia = ch2.map?.locations.find((loc) => loc.id === "port-aurelia");
    expect(portAurelia).toMatchObject({
      locked: false,
      name: "Port Aurelia",
      isNew: true,
    });

    const lockedNodes = ch2.map?.locations.filter((loc) => loc.locked) ?? [];
    expect(lockedNodes.length).toBe(4);
    expect(JSON.stringify(lockedNodes)).not.toContain("Eastern Island Realm");
  });

  it("applies progressive updates only up to the active chapter", () => {
    const ch1 = filterCompanionForChapter(trialData, 1);
    const ch2 = filterCompanionForChapter(trialData, 2);

    const sableCh1 = ch1?.map?.locations.find((l) => l.id === "sable-shoals");
    const sableCh2 = ch2?.map?.locations.find((l) => l.id === "sable-shoals");

    expect(sableCh1 && !sableCh1.locked ? sableCh1.summary : "").not.toContain("Cinder Point");
    expect(sableCh2 && !sableCh2.locked ? sableCh2.summary : "").toContain("Cinder Point");
    expect(sableCh2 && !sableCh2.locked ? sableCh2.isNew : false).toBe(true);
  });

  it("returns null cleanly for missing companion data", () => {
    expect(filterCompanionForChapter(null, 1)).toBeNull();
    expect(filterCompanionForChapter({}, 1)).toBeNull();
  });
});
