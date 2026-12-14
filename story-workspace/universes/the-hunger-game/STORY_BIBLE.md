# Story Bible: The Hunger Game: Twelve Women, One Survivor

## 1. Mandatory Pre-Generation Continuity Declaration

1. **Continuity Category:** `AU` (Standalone Alternate Universe)
2. **Selected Canon Pack(s):** `["yuu-household"]`
3. **Timeline Placement:** Independent AU Competition Chronology (`Competition Day 1: 00:00 to 24:00`, `Competition Day 2: 24:00 to 48:00`, concluding at `Day 3, 00:00` / `Hour 48:00`). Completely separate from Sacred Timeline Fukuoka history.
4. **Character Interpretations & Support Cast:** Strictly the twelve Yuu Household sisters (`Yuuna`, `Yuuri`, `Yuuka`, `Yuuki`, `Yuura`, `Yuumi`, `Yuusei`, `Yuuko`, `Yuume`, `Yuusha`, `Yuurei`, `Yuunagi`), all `she/her`. Zero external human contestants, zero Edgi Axel, zero Axel Zeed, zero user surrogate.
5. **Langley Verica's Physical Form:** `omitted` (L.A.N.G.L.E.Y. is excluded from this AU competition).
6. **Story-Specific Restrictions & Adaptations:**
   - **Zero Initial Equipment:** Every contestant drops with everyday clothes and a non-removable biometric wrist band (tracks HP status, safe-zone boundary alert, and 10-minute revival countdown on elimination; carries no radio comms, no map, and no weapons).
   - **No Plot Armor:** No character is protected by narrative favoritism or reduced to incompetence for convenience. Every choice produces real physical, tactical, and psychological consequences.
   - **Strict Prose Rules:** Accessible Cinematic Novel Style (`WRITING_STANDARDS.md`). Zero em dashes, zero en dashes, zero raw HTML, zero stat-box UI dumps inside prose. Track numeric HP, ammo, and inventories privately in `COMBAT_AND_STATE_TRACKER.md`.

---

## 2. Core Premise & Narrative Philosophy

- **Central Question:** When twelve sisters who grew up sharing one roof are forced into a closed forty-eight-hour survival arena where only one can stand at the end, what breaks first: their tactics, their loyalty, or their sense of who they are?
- **POV & Tense:** Ensemble third-person limited, past tense, rotating clearly across scene headings (`###`) with zero head-hopping inside a scene.
- **Tonal Balance:** Grounded urban survival thriller, tactical spatial clarity, emotional weight, and psychological tension. Violence carries shock, exhaustion, and aftermath.

---

## 3. Core Mechanics Summary (Internal Rules)

### 3.1 Health Pool & Damage Model
- Base HP: `100 / 100` for every contestant.
- Armor (`Light Ballistic Vest`: 40 durability / 35% torso reduction; `Heavy Tactical Plate`: 70 durability / 55% torso reduction; `Ballistic Helmet`: 30 durability / 50% head critical reduction).
- Bleeding condition: Unbandaged knife or bullet wounds drain `3 HP per 10 minutes` until wrapped with a Bandage or Medkit.
- Weapon Damage Profiles:
  - **Assault Rifle (5.56 carbine):** `25 to 34 HP` torso, high versatility (10 to 120 m), moderate ammo scarcity.
  - **Submachine Gun (9mm compact):** `14 to 20 HP` per round landed, deadly under 20 m, fast magazine drain.
  - **Shotgun (12-gauge pump):** `55 to 85 HP` under 8 m, drops steeply past 18 m (`15 to 25 HP`), slow shell reload.
  - **Sniper Rifle (.308 scoped bolt-action):** `65 to 95 HP` torso (`100` unarmored headshot), devastating range, clumsy indoors.
  - **Pistol (9mm sidearm / suppressed 9mm):** `18 to 26 HP` close/mid range, light weight, easy concealment.
  - **Melee (Combat Knife / Crowbar / Bat / Rebar):** `18 to 32 HP` knife (causes bleed), `14 to 24 HP` blunt/crowbar; silent, zero ammo, high exposure risk.
  - **Throwables:** `Frag Grenade` (`50 to 90 HP` inner / `20 to 40 HP` outer), `Flashbang` (`4 to 6s` sensory stun), `Smoke Grenade` (18s thick visual screen, breaks turret lock).
- Healing:
  - **Bandage:** Stops bleeding and restores `+15 HP` (takes ~20s, heals up to `75 HP` max).
  - **Medkit:** Restores `+45 HP` (takes ~60s, heals up to `100 HP`).

### 3.2 Elimination & Ten-Minute Revival Rule
- At `0 HP`, a contestant collapses in biometric elimination (incapacitated, unable to act or self-revive). Her wrist band flashes amber-red on a local `10:00` countdown.
- Any active contestant carrying a rare **Revival Kit** (only **3 kits** exist on the island) can revive her within `10:00`.
- Successful revival consumes the kit, returns the contestant at **`30 HP`**, and restores **zero ammunition or spent supplies**.
- At `10:00` expired without revival, the contestant's biometric lock turns black (permanent elimination) and a single bronze tower bell rings once across the entire island (no name or location broadcast).

### 3.3 Shrinking Arena Schedule (48 Hours)
- **Stage 0 (Day 1, 00:00 to 06:00):** Full 6 km x 6 km island open.
- **Stage 1 (Day 1, 06:00 to 14:00):** Outer seawall, far northern residential fringe, and far dock piers seal (`-2 HP/min` outside).
- **Stage 2 (Day 1, 14:00 to 22:00):** North Rail Yard, Deep Industrial South, and Sunmall west wall close (`-4 HP/min` outside).
- **Stage 3 (Day 1, 22:00 to Day 2, 08:00):** Night ring tightens around Central Sector (Mercy Hospital east wing, West Office, Metro Concourse, Tower 9 west edge, Botanical north; `-6 HP/min` outside).
- **Stage 4 (Day 2, 08:00 to 18:00):** Metro Spire Plaza, Underground Parking B1-B2, West Office Annex, Plaza Arcade, and East Crane edge (`-10 HP/min` outside).
- **Stage 5 (Day 2, 18:00 to 22:00):** Tight ring covering Metro Spire Plaza, Sunken Fountain, West Atrium, and Upper Garage Ramp (`-15 HP/min` outside). **The Warden (MK-IV Siege Walker)** deploys from Sub-Hangar B.
- **Stage 6 (Day 2, 22:00 to Day 3, 00:00 [48:00]):** Final 120m to 15m tightening around Sunken Plaza Fountain (`-25 HP/min` outside).

### 3.4 Automated Defenses & The Warden
- **Surveillance Drones:** Hovering optical sweepers along transit lines and pier alleys; spotlights trigger a 3-second target ping before alerting nearby turrets or patrol units.
- **Automated Turrets:** Tripod/ceiling 5.56 defense mounts with a 1.5s laser lock-on whine (`22 to 32 HP` per tracked burst). Blinded by smoke grenades, outflanked by cover, or disabled via local power junction boxes.
- **Autonomous Patrol Units:** Armored tracked/quadruped droids guarding high-value industrial and hospital vaults.
- **The Warden (MK-IV Siege Walker):** 7-meter four-legged autonomous suppression mech housed beneath Metro Spire Plaza (`Hangar B`). Twin rotary autocannons (`35 to 50 HP`), shoulder micro-rocket pods (`65 to 95 HP` splash), long-range thermal radar, and dorsal cooling/junction vulnerability behind armored skirts. Fires indiscriminately on every detected contestant.
