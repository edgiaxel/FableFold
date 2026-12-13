# Yuu Household Main Canon Timeline

This document governs **Track A: Main Household Canon** — a single continuous timeline shared by all slice-of-life and life-era stories featuring the 12 Yuu sisters and L.A.N.G.L.E.Y.

Stories on this track share persistent history, aging, house upgrades, vehicles, pets, friends, and running jokes across eras. Alternate Universe (AU) stories (such as *The Four Crowns*, *Resident Evil: The Last Days*, *Ito College*, *Hogwarts: The Other Side of the Great Hall*, or *The Sprite: A World Divided*) stay on **Track B: Standalone AUs** and never alter this timeline.

---

## 1. Two-Track Continuity Model

| Track | `continuity_track` | Purpose | Rules |
|---|---|---|---|
| **Track A: Main Canon** | `main-canon` | Continuous life story of the Yuu Household across childhood, school, college, and adulthood | Shares one timeline, aging math, established vehicles, house rooms, pets, friends, and past events |
| **Track B: Standalone AU** | `standalone-au` | Genre AUs & crossovers placing the cast in separate worlds | Isolated from Track A & each other; may optionally borrow harmless "canon nods" (habits, nicknames, items) without affecting Track A |

---

## 2. Sister Ages Across Life Eras

Ages below are anchored strictly to recorded birthdays in [`CHARACTER_ROSTER.md`](./CHARACTER_ROSTER.md) (birth years `2003`–`2008`).  
*Note: Cohort labels (`1st Gen`, `2nd Gen`, `3rd Gen`) reflect household cohort grouping, not chronological birth order.*

| # | Name | Birthday | Childhood Era (~2013) | High School Era (~2020–2022) | College / Dec 2026 Anchor (`Dec 2026`) | Adulthood Era (~2030+) |
|---|---|---|---|---|---|---|
| 01 | **Yuuna** | 12 Mar 2003 | 10 | 17–19 | 23 | 27+ |
| 10 | **Yuusha** | 23 Jul 2003 | 9–10 | 16–19 | 23 | 26–27+ |
| 02 | **Yuuri** | 8 May 2004 | 9 | 16–18 | 22 | 26+ |
| 06 | **Yuumi** | 23 Sep 2004 | 8–9 | 15–18 | 22 | 25–26+ |
| 08 | **Yuuko** | 20 Jan 2005 | 8 | 15–17 | 21 | 25+ |
| 11 | **Yuurei** | 9 Sep 2005 | 7–8 | 14–17 | 21 | 24–25+ |
| 03 | **Yuuka** | 24 Oct 2005 | 7–8 | 14–17 | 21 | 24–25+ |
| 07 | **Yuusei** | 21 Mar 2006 | 7 | 14–16 | 20 | 24+ |
| 12 | **Yuunagi** | 22 Apr 2006 | 7 | 14–16 | 20 | 24+ |
| 04 | **Yuuki** | 30 Nov 2006 | 6–7 | 13–16 | 20 | 23–24+ |
| 05 | **Yuura** | 1 Jun 2007 | 6 | 13–15 | 19 | 23+ |
| 09 | **Yuume** | 29 Feb 2008 | 5 | 12–14 | 18 | 22+ |
| 13 | **L.A.N.G.L.E.Y.** | Unspecified | `[Pending user canon]` | `[Pending user canon]` | Active household companion | Active household companion |

---

## 3. Master Era Roadmap & Anchored Stories

### Era 1: Childhood (`~2010–2016`)
- **Planned stories:** Childhood mischief, moving in / early house memories, early L.A.N.G.L.E.Y. dynamics, elementary school days.
- **Anchored stories:** *(None published yet)*
- **Key state to preserve:** How cohort mentorships formed (Yuuna→Yuumi, Yuuki→Yuusei, Yuuri→Yuuko, Yuuka→Yuume/Yuusha), early house quirks before smart-home upgrades.

### Era 2: Middle & High School (`~2017–2024`)
- **Planned stories:** School festivals, clubs, exam cramming, field trips, learning to drive, first jobs/busking.
- **Anchored stories:** *(None published yet)*
- **Key state to preserve:** School friendships, Yuusha forming her music habit / getting bass `"Onikoro"`, early DIY/appliance disasters.

### Era 3: College & Young Adulthood (`~2024–2028`)
- **Anchored starting story:** **[`december-at-the-yuu-household`](../../universes/december-at-the-yuu-household/STORY_METADATA.md)** (`Dec 1, 2026 – Jan 1, 2027`, ages `18–23`).
- **Established milestones from `December at the Yuu Household`:**
  - Household lives together in the **5-story house** on Jalan Kenanga in a tropical Indonesian metropolitan suburb (see [`MANSION_LAYOUT.md`](./MANSION_LAYOUT.md) and [`LOCATIONS.md`](./LOCATIONS.md)).
  - **Yve Saint Laurent** (male German Shepherd, ~8 months old in Dec 2026 -> born ~April 2026).
  - **Smart-home & workshop baseline:** Yuuko's 5-story Wi-Fi mesh & smart plugs; Yuuna's Basement B1 workshop & motorized display turntable; Yuume's yellow-folder budget system (`Rp 4,500,000` holiday cap closed `Rp 160,000` under budget).
  - **Recurring local cast & places:** Neighbors **Ibu Ratna** and **Mbak Sari** ([`SUPPORTING_CHARACTERS.md`](./SUPPORTING_CHARACTERS.md)); **Grand Atrium Mall**, **Pasar Segar**, **Jaya Hardware**, **Taman Senja Night Market**, and **Park Plaza**.
  - **Vehicles:** Three confirmed fleet vehicles (**BMW M3 Touring**, **Toyota Innova Zenix Hybrid**, **Ford Raptor**); the silver MPV used for December mall/market runs corresponds to the **Toyota Innova Zenix Hybrid** ([`VEHICLE_REGISTRY.md`](./VEHICLE_REGISTRY.md)).
  - **Post-story state handoff:** Recorded in [`HOUSEHOLD_STATE.md`](../../universes/december-at-the-yuu-household/HOUSEHOLD_STATE.md).
- **Planned future stories in this era:** Vacations, beach/field trips, garage/vehicle repair episodes, university/work arcs, seasonal follow-ups after Jan 1, 2027.

### Era 4: Full Adulthood (`~2029+`)
- **Planned stories:** Careers, independent apartments vs. home base gatherings, weddings/milestones, long-term reunions.
- **Anchored stories:** *(None published yet)*

---

## 4. Rules for Adding a New Story to Main Canon

1. Set `continuity_track: "main-canon"` and `canon_era: "<era>"` in the story's `STORY_METADATA.md`.
2. Read [`HOUSEHOLD_CANON_DETAILS.md`](./HOUSEHOLD_CANON_DETAILS.md) and any earlier-dated stories in this timeline before outlining.
3. Never contradict an already-published event, pet adoption date, vehicle, or recurring friend from an earlier calendar date.
4. After a main-canon story finishes, promote its new permanent facts (friends, vehicles, jobs, pets, recurring places) back into [`HOUSEHOLD_CANON_DETAILS.md`](./HOUSEHOLD_CANON_DETAILS.md) and add the story entry to Section 3 above.
