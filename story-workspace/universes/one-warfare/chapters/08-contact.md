# Chapter 8: Contact

```fablefold-scene
{
  "mood": "dawn",
  "atmosphere": "fog",
  "tension": 2,
  "label": "Kestler Industrial District, Rail Line 3",
  "locationId": "loc-kestler",
  "activeCharacters": ["yuume", "yuuri"]
}
```

### Monday, October 29, 2029, 05:10 AST — Kestler Staging Yard

East of Port Halcyon, the Kestler Industrial District smelled of cold slag, wet rust, and spilled machine oil.

Corporal Yuuri Castell had rotated back into Bravo Company's line at four o'clock the previous afternoon, closing out her forty-eight-hour Halley Camp detachment cleanly. Her boots were stiff with dried clay, her olive sleeve carried a faint crease from folding bandages all Friday night, and she tucked an extra chest seal quietly into her outer vest pocket.

Ten meters left behind the brick wall of a ruined brake shop, Staff Sergeant Yuume Ferreira walked her eight-soldier squad through a final gear check.

**Yuume:** "Two mags chest, spares tight, radio batteries clicked off until line-of-sight breaks. Novak, why is half a roll of medical tape wrapped around your rifle grip?"

Pfc. Tomas Novak rubbed his neck sheepishly under his helmet strap.

**Novak:** "Slips in rain, Sarge. Sends home better pictures if I stop dropping it."

**Yuume:** "I swear on my paycheck, you lose one piece of issued tape again I am charging you double. Stay glued to Patel's left shoulder. Everybody clear?"

Briefing was short and simple: push two hundred meters east along Rail Line Three inside Kestler, clear a sheet-metal freight depot flagged by brigade intelligence as a lightly held mortar-spotter nest, and hold the north siding so supply convoys could finally bypass damaged harbor streets.

```fablefold-diagram
{
  "title": "Kestler Rail Line 3: Depot Assault",
  "caption": "Spatial layout of Bravo Company 2nd Squad's urban engagement.",
  "kind": "tactical",
  "nodes": [
    { "id": "stg", "label": "Brick Brake Shop", "x": 14, "y": 52, "detail": "Starting cover and Yuuri's initial staging wall." },
    { "id": "gap", "label": "Exposed Gravel Siding (35m)", "x": 42, "y": 50, "detail": "Cross-alley fire lane; Novak struck crossing east." },
    { "id": "dep", "label": "Sheet-Metal Depot", "x": 70, "y": 44, "detail": "Target building; fortified far beyond intel estimate." },
    { "id": "plt", "label": "Adjacent Rifle Platoon", "x": 42, "y": 22, "detail": "Pinned across rail cut; unable to suppress cleanly." },
    { "id": "att", "label": "Depot Attic Relay", "x": 82, "y": 30, "detail": "Commercial UPS relay box discovered after clearing." }
  ],
  "links": [
    { "from": "stg", "to": "gap" },
    { "from": "gap", "to": "dep" },
    { "from": "plt", "to": "dep", "label": "suppression blocked", "dashed": true },
    { "from": "dep", "to": "att" }
  ]
}
```

---

### Monday, October 29, 2029, 06:18 AST — Contact East

```fablefold-scene
{
  "mood": "tension",
  "atmosphere": "vignette",
  "tension": 3,
  "label": "Sheet-Metal Depot Firefight",
  "effect": "rumble",
  "locationId": "loc-kestler",
  "activeCharacters": ["yuume", "yuuri"]
}
```

The freight depot was not lightly held.

As soon as Yuume's point pair reached the rusted switching box halfway across the rail apron, heavy machine-gun fire ripped horizontal sparks off the iron tie plates. Simultaneously, the sharp buzz of a small overhead quadcopter drifted past shattered skylight panes.

**Kors:** "Contact east! Second-floor vent slot! Not two spotters, Sarge, that is a braced belt-fed gun!"

Rounds tore jagged daylight straight through corrugated steel behind Yuume's elbow. Her squad slammed sideways into shallow concrete drainage curbs beneath the brake shop overhang. Radios immediately dissolved into harsh overlapping bursts of broadband static.

**Yuume:** "One-Two, confirm flanking fire! Do you have eyes on the vent?"

Only ragged squealing answered from the adjacent platoon channel across the rail cut.

Inside that screaming sheet-metal bowl, Yuume's pulse slammed hard against her throat. Wait where they were and incoming mortar corrections would walk right down the drainage ditch in ninety seconds. Move without suppression and somebody had to cross thirty-five meters of bare gravel.

**Yuume:** "Smoke out right! Kors, Patel, lay heavy burst on that high vent slot! Rest of us bound south roll-up door on my whistle!"

White smoke puffed thick across the rails. Not thick enough.

Yuume blew once, sprinted hard leaning low behind her rifle, lunging past concrete pallets into the lee of the side loading bay. Spc. Samira Patel poured furious controlled bursts into the upper window.

Halfway across the gravel gap, Pfc. Tomas Novak hit the edge of a slick rail tie, spun half sideways, and dropped flat without making a sound except a sharp knocked-out breath.

**Kors:** "Novak down! Open siding!"

*Yuuri did not pause to calculate her own odds. She grabbed her heavy aid pack, dropped straight down behind white drifting haze, and crawled flat over sharp gravel straight toward Novak's outstretched boot.*

Bullets cracked violently high off the steel roll-up frame above her shoulders. Shrapnel sprayed dust across her cheek. With Patel firing desperate covering bursts and Kors lunging out to grab Novak's drag handle, they hauled him back against the concrete loading pier.

Dark arterial blood soaked fast beneath the lower seam of his front armor plate. Too high for a tourniquet. Yuuri pressed gloved palms hard onto the chest seal, eyes stinging with grit, voice shaking slightly yet clear as bell glass.

**Yuuri:** "Stay with me, Tomas! Look right here! Pressure is holding, hold on!"

Novak blinked once slowly through pale dust, lips parting to say something half-formed about his boots or his mother's porch, and then his gaze simply lost focus against the flat gray morning sky.

Yuuri kept pressing for four more full minutes anyway, shoulders trembling violently as Yuume shouted for her team to breach the side steel door.

---

### Monday, October 29, 2029, 10:40 AST — The Attic

It took twenty ugly minutes of room-by-room clearing and two thrown stun canisters before the last defenders slipped out the east loading alley toward Kestler's canal bridges.

When silence finally settled across wet concrete, Yuume climbed the rusted iron ladder to the depot's upper loft with Patel behind her.

There were no sleeping mats, no battered camp stoves, no signs of desperate starving fighters.

Sitting neat as office hardware on bolted aluminum brackets sat two clean dark-gray encrypted radio relay boxes wired directly to a weatherproof rooftop whip antenna, powered by matching rows of pristine commercial industrial backup batteries.

**Yuume:** "Bag both units. Do not yank the harnesses, photograph every cable sticker first."

She looked down silently through the floor grate at the main bay, where a damp olive poncho lay folded smoothly over Tomas Novak's body beside a neat row of his unclipped pouches.

She climbed down slowly, boots heavy as iron, and stepped outside beside Corporal Dana Kors.

**Yuume:** "They pre-positioned that gun before dawn. They knew which siding we came down."

**Kors:** "Could be lucky guess, Sarge."

**Yuume:** "No lucky guess wires brand-new battery racks into a depot we marked cleared twelve hours ago."

---

### Tuesday, October 30, 2029, 01:30 AST — Unfinished Letter

Under dim red bulb light behind Customs Plaza lines, Yuume sat alone on an overturned ammo crate with a cheap lined notebook balanced on her knee.

She had tried to write four opening sentences to Novak's family in Estara. Every phrase sounded fake, stiff, copied off a brass pamphlet. She hated being twenty-five and expected to act made of cement when her own hands would not stop shaking around a bic pen.

Two meters away, Yuuri quietly placed a steaming styrofoam cup of sweet tea beside Yuume's boot, said nothing sentimental, and sat down beside her watching rain drip steadily off the broken gutter.

**Yuume:** "I am supposed to tell them he did not suffer."

**Yuuri:** "He didn't stay scared long. That is true."

**Yuume:** "I still sent him across thirty-five meters of bare gravel."

Yuuri stared straight into the wet dark for a quiet beat, keeping her voice soft and honest.

**Yuuri:** "If you had kept us in that ditch, none of us would be sitting here tonight. I hate it too. Both things can be true."

Yuume swallowed hard once, rubbed her damp forearm fast across her eyes before anyone else walked past, and picked the cheap pen back up.
