# Chapter 2: Blackwater

```fablefold-scene
{
  "mood": "night",
  "atmosphere": "rain",
  "tension": 2,
  "label": "Port Halcyon, Gate 9 Rail Spur",
  "locationId": "loc-port-halcyon",
  "activeCharacters": ["yuume", "yuuri"]
}
```

### Tuesday, October 9, 2029, 19:42 AST (18:42 NST) — Port Halcyon, Gate 9

Fine coastal drizzle hung sideways beneath the halogen yard lamps outside Gate Nine, turning stacked steel containers dark as coal.

Staff Sergeant Yuume Ferreira crouched beside the concrete bumper at the freight spur and tugged the lace of her left boot tighter. Her entire advance detachment had rotated into Port Halcyon four days earlier for what Verena called a "joint maritime port security familiarization." In plain language, eight Estaran infantry soldiers and one attached field medic were babysitting wet gravel in full armor because two capitals wanted to look busy while diplomats argued.

**Yuume:** "Novak, stop draining your spare headlamp battery lighting up puddles. Those things cost real money and quartermaster hates me enough already."

Pfc. Tomas Novak clicked the tiny red lens off, grinning apologetically beneath the brim of his helmet.

**Novak:** "Checking my lace, Sarge. Thought I heard a crane groan down by Three."

Two paces left under the tin awning of the customs guard shack, Corporal Yuuri Castell adjusted her trauma bag strap for the third time in ten minutes. Her shoulders stayed slightly hunched inside her rain shell. Dockyards smelled too sharp: wet rust, spilled diesel, and salt. Beside her, a tired Ardessan harbor foreman named Tarek Dema shared a dry bench with his teenage daughter Mira, waiting out the evening bus suspension after an early shift cancellation.

**Yuuri:** "Do you want another dry towel? The collar of her coat is soaked through."

**Tarek:** "Thank you, miss. Bus stopped at Seven. My shift lead said the grid had a strange hiccup twice this afternoon, so nobody wanted to lock the lift gates until electricians cleared it."

As if summoned by his voice, the tall yard lamps above the rail spur blinked amber, dropped to dull orange, and died.

Darkness swallowed Port Halcyon whole. Only the dull red obstruction lights on distant gantry cranes remained against the low cloud deck.

**Yuume:** "Radio check, squad net. Kors, confirm sector south."

**Kors:** "Static, Sarge. Local Ardessan patch dropped out too. Only clean line is short-range."

---

### Tuesday, October 9, 2029, 19:55 AST — Pier 3 Blast & First Confusion

```fablefold-scene
{
  "mood": "tension",
  "atmosphere": "embers",
  "tension": 3,
  "label": "Pier 3 Detonation",
  "effect": "rumble",
  "locationId": "loc-port-halcyon",
  "activeCharacters": ["yuume", "yuuri"]
}
```

The first sound was not a boom. It was a heavy chest-thumping pressure slap across the harbor basin, followed half a second later by a deep rolling crack that rattled every loose sheet of corrugated tin above their heads.

A bright orange sheet of flame punched skyward from Pier Three's municipal fuel manifold, lighting black diesel smoke billowing across the dark slipway. Burning slick spread out across the black harbor water almost instantly, painting the wet concrete in flickering copper light.

A second shockwave shredded the customs transformer hut two hundred meters west. Shrapnel hissed across asphalt and punched wet thuds into empty cargo pallets.

Glass burst inward from the guard shack window.

**Yuume:** "Down! Off the open lane! Behind the blue container stack, move!"

For one awful split second nobody moved cleanly. Mira Dema screamed as sharp dust sprayed over her coat; Novak stumbled upright toward the road instead of the cover stack, staring wide-eyed at the burning pier. Yuume grabbed Novak by his pack handle and yanked him hard into the gravel beside the heavy steel corner of a forty-foot container.

Automatic rifle cracks snapped sharp and erratic from somewhere east near the harbor police gate. Rounds sparked violently off concrete curbs fifty meters away.

**Yuume:** "Hold fire! Do not shoot into dark glass! Positive ID only! Patel, watch the east rail gap!"

**Patel:** "Copy! Seeing muzzle flashes past the customs booth, cannot tell if it is police returning fire or hostiles!"

```fablefold-diagram
{
  "title": "Port Halcyon: Night of October 9",
  "caption": "Schematic positions around Gate 9 during the Pier 3 attack.",
  "kind": "tactical",
  "nodes": [
    { "id": "p3", "label": "Pier 3 Fuel Berth", "x": 18, "y": 28, "detail": "Initial detonations and burning oil slick on harbor water." },
    { "id": "rad", "label": "Harbor Radar Mast", "x": 38, "y": 22, "detail": "Knocked offline at 19:55 AST." },
    { "id": "g9", "label": "Gate 9 / Blue Containers", "x": 52, "y": 58, "detail": "Yuume's 2nd Squad cover line and Yuuri's triage nook." },
    { "id": "cp", "label": "Customs Plaza", "x": 68, "y": 72, "detail": "Fallback rallying point with Ardessan port police." },
    { "id": "p4", "label": "Pier 4 (CMG Lease)", "x": 84, "y": 30, "detail": "Dark-lit and completely untouched behind separate security fence." }
  ],
  "links": [
    { "id": "l1", "from": "p3", "to": "g9", "label": "smoke drift", "dashed": true },
    { "from": "g9", "to": "cp", "label": "fallback lane (120m)" },
    { "from": "p3", "to": "rad", "dashed": true }
  ]
}
```

A man in a torn Ardessan dock-police jacket staggered around the container edge holding his left thigh, dark blood soaking rapidly between his fingers. Behind him, a second dockworker limped hard clutching a split shoulder.

Yuuri stood paralyzed for two endless heartbeats. Her stomach dropped cold, her breath jammed high beneath her collarbone, and every drill manual she had ever read evaporated into loud white rushing noise.

*She stared at her shaking gloves, swallowed hard, and forced herself to kneel directly in the oily puddle.*

**Yuuri:** "Hey. Look at me, not the pier. I am a medic. Let me see your leg."

She dragged Tarek and Mira sideways against the deepest concrete notch behind the container tires, shoved a spare folded parka around Mira's shoulders so the girl stopped looking at the flames, and turned straight to the bleeding policeman. Her fingers trembled pulling the tourniquet windlass free, then steadied the instant pressure became muscle memory. Two twists. Lock. Mark time directly on his damp collar in black marker: `20:03`.

**Yuume:** "Castell! How bad?"

**Yuuri:** "Arterial bleed controlled on the officer. One dockworker has shoulder lacerations. Tarek took glass across his wrist. I need thirty seconds to wrap before we displace!"

**Yuume:** "You get sixty, then we move to Customs Plaza before those gunmen box us against the fence!"

A short burst of gunfire drummed against the far end of the container row. Metal rang hard twice. Yuume stayed crouched close enough to shoulder the angle, chest pounding fast beneath her ceramic plate. She sounded fierce, barking orders like she had done it for twenty years, though her free hand gripped her rifle sling white-knuckled so nobody could see it vibrate.

---

### Wednesday, October 10, 2029, 01:15 AST — Customs Plaza Consolidation

By one in the morning, heavy black smoke drifted thick and low across the harbor apron, tasting of tar and burnt rubber. Ardessan reinforcements from a motorized police unit had pushed back the scattered ambushers near the rail gate, though nobody could say cleanly who had fired first, how many fighters had slipped away into Kestler's alleys, or why coastal backup sirens had taken twenty minutes to sound.

Behind the smashed glass front of Customs Plaza, wounded dockworkers sat lined on dry wool blankets under battery lantern light. Port Halcyon Mayor Nadia Solis arrived in a mud-splattered municipal sedan with a flashlight jammed under one arm, refusing a bodyguard's suggestion to wait at city hall.

**Solis:** "Fourteen confirmed injured or dead down at Three. My harbor director cannot raise Veyran district dispatch. Who has eyes on the north slip?"

Yuume leaned her bruised shoulder against a steel pillar beside the entrance, letting her rifle hang low while she counted magazines inside her chest rig: nobody in her squad had fired a blind round, yet every soldier looked ten years older than they had at six o'clock.

She glanced across the dark basin toward the eastern breakwater.

Through parting ribbons of oil smoke, Pier Four sat behind its tall galvanized fence. Its automated container cranes stood upright, undamaged, lit by neat white perimeter floodlights humming steadily on an independent diesel backup bank. Not a single window on Pier Four's control building appeared cracked.

**Kors:** "Lucky fence, Sarge. Blast missed Four completely."

**Yuume:** "Must have been an awfully careful wind."

She wiped soot off her knuckles and turned back to check on Yuuri, who sat cross-legged beside an exhausted Mira Dema, calmly cleaning fine glass dust from Tarek's forearm with saline gauze while trying not to stare at the two covered stretchers resting beneath plastic sheeting along the west wall.

---

### Wednesday, October 10, 2029, 04:15 AST (03:15 NST) — Warning Order

Thin gray light had not yet reached the eastern skyline when the squad's encrypted tactical net sputtered back to life with a harsh chirp.

**Brigade Duty:** "Bravo Two-Actual, confirm accountability. Caelum reports coordinated action by armed elements tied to the Veyran Security Directorate. Maintain defensive cordon at Customs Plaza. Higher command is convening an emergency stabilization vote."

Yuume clicked her radio handset once in acknowledgment, looking down at her quiet soldiers slumped against dry shipping crates.

**Yuume:** "Listen up. Check your water, check your dressings, keep boots laced. We are not going home on Friday."

Nobody joked back. Across the dark oily basin, the fire at Pier Three still hissed softly against cold rain, casting restless orange shadows over the untouched white fence of Pier Four.
