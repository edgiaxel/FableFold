import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { filterCompanionForChapter, type StoryCompanionData } from "@/lib/reader/companion";

describe("filterCompanionForChapter (strict spoiler-free server gate)", () => {
  const companionPath = path.resolve(
    process.cwd(),
    "story-workspace/universes/the-four-crowns/COMPANION_DATA.json",
  );
  const companionData = JSON.parse(
    fs.readFileSync(companionPath, "utf8"),
  ) as StoryCompanionData;
  const totalLocations = companionData.map?.locations.length ?? 0;

  it("excludes all Chapter 2+ characters, clues, and location details when viewing Chapter 1", () => {
    const ch1 = filterCompanionForChapter(companionData, 1);
    expect(ch1).not.toBeNull();
    if (!ch1) {
      return;
    }

    expect(ch1.stats.unlockedLocations).toBe(4);
    expect(ch1.stats.unlockedCharacters).toBe(5);
    expect(ch1.stats.unlockedCodex).toBe(5);

    const lockedNodes = ch1.map?.locations.filter((loc) => loc.locked) ?? [];
    expect(lockedNodes.length).toBe(totalLocations - 4);

    // Locked nodes must only expose safe anonymous coordinates and generic placeholder label
    for (const locked of lockedNodes) {
      expect(Object.keys(locked).sort()).toEqual(["id", "locked", "lockedLabel", "x", "y"]);
    }

    const serialized = JSON.stringify(ch1);
    for (const forbidden of [
      "Solmere",
      "Port Aurelia",
      "Cinder Point",
      "Yuuna",
      "Yuusei",
      "Yuume",
      "Batch 412-9",
      "Hoshizora",
      "Veloria",
      "Ironhaven",
      "Whitecliff",
      "Beacon Isle",
      "L.A.N.G.L.E.Y.",
      "Pact of",
      "Crossing Seven",
    ]) {
      expect(serialized).not.toContain(forbidden);
    }
  });

  it("unlocks Chapter 2 locations and characters with isNew flags while keeping Chapter 3+ locked", () => {
    const ch2 = filterCompanionForChapter(companionData, 2);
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
    expect(lockedNodes.length).toBe(totalLocations - 7);

    const serialized = JSON.stringify(ch2);
    for (const forbidden of [
      "Hoshizora",
      "Veloria",
      "Ironhaven",
      "Whitecliff",
      "Beacon Isle",
      "Yuuka",
      "Yuurei",
      "L.A.N.G.L.E.Y.",
      "Pact of",
      "Crossing Seven",
      "Mara Veylen",
      "Gullsrest",
    ]) {
      expect(serialized).not.toContain(forbidden);
    }
  });

  it("applies progressive updates only up to the active chapter", () => {
    const ch1 = filterCompanionForChapter(companionData, 1);
    const ch2 = filterCompanionForChapter(companionData, 2);

    const sableCh1 = ch1?.map?.locations.find((l) => l.id === "sable-shoals");
    const sableCh2 = ch2?.map?.locations.find((l) => l.id === "sable-shoals");

    expect(sableCh1 && !sableCh1.locked ? sableCh1.summary : "").not.toContain("Cinder Point");
    expect(sableCh2 && !sableCh2.locked ? sableCh2.summary : "").toContain("Cinder Point");
    expect(sableCh2 && !sableCh2.locked ? sableCh2.isNew : false).toBe(true);
  });

  it("unlocks late arcs monotonically through Chapter 32 without dangling references", () => {
    let prevLocations = 0;
    let prevCharacters = 0;
    let prevCodex = 0;

    for (let chapter = 1; chapter <= 32; chapter++) {
      const filtered = filterCompanionForChapter(companionData, chapter);
      expect(filtered).not.toBeNull();
      if (!filtered) {
        return;
      }

      expect(filtered.stats.unlockedLocations).toBeGreaterThanOrEqual(prevLocations);
      expect(filtered.stats.unlockedCharacters).toBeGreaterThanOrEqual(prevCharacters);
      expect(filtered.stats.unlockedCodex).toBeGreaterThanOrEqual(prevCodex);

      prevLocations = filtered.stats.unlockedLocations;
      prevCharacters = filtered.stats.unlockedCharacters;
      prevCodex = filtered.stats.unlockedCodex;

      const unlockedLocationIds = new Set(
        (filtered.map?.locations ?? []).filter((l) => !l.locked).map((l) => l.id),
      );
      const unlockedCharacterIds = new Set(filtered.characters.map((c) => c.id));

      for (const route of filtered.map?.routes ?? []) {
        expect(unlockedLocationIds.has(route.from)).toBe(true);
        expect(unlockedLocationIds.has(route.to)).toBe(true);
      }
      for (const rel of filtered.relationships) {
        expect(unlockedCharacterIds.has(rel.from)).toBe(true);
        expect(unlockedCharacterIds.has(rel.to)).toBe(true);
      }
    }

    const ch16 = filterCompanionForChapter(companionData, 16);
    expect(JSON.stringify(ch16)).not.toContain("Crossing Seven");
    expect(JSON.stringify(ch16)).not.toContain("Charter of the Open Current");

    const ch32 = filterCompanionForChapter(companionData, 32);
    expect(ch32?.stats.unlockedLocations).toBe(totalLocations);
    expect(ch32?.stats.unlockedCharacters).toBe(companionData.characters?.length);
    expect(ch32?.stats.unlockedCodex).toBe(companionData.codex?.length);
  });

  it("returns null cleanly for missing companion data", () => {
    expect(filterCompanionForChapter(null, 1)).toBeNull();
    expect(filterCompanionForChapter({}, 1)).toBeNull();
  });
});
