# Chapter 2: Marrow Point

```fablefold-scene
{
  "mood": "night",
  "atmosphere": "fog",
  "tension": 2,
  "label": "Sera Strait, Pre-Dawn Alert",
  "locationId": "loc-rig-a",
  "activeCharacters": ["yuusha"]
}
```

### Thursday, October 14, 2032, 05:40 TST: Sera Strait, North of Kestrel Shoal

The bridge clock aboard MNS Vesper glowed pale amber at 05:40 when the automated maritime safety ticker clicked twice and printed a thin white strip. Kurose Yuusha leaned over the steel bezel without waking the quiet rhythm of the night watch, scanning the three short lines twice.

A secondary strand of the Sera-North subsea fiber trunk had dropped offline twenty miles northwest of Port Calen, inside Veyra's coastal corridor not far from the offshore gas collector platform known on charts as Kestrel Shoal, or RIG-A.

**Jonas Berg:** "Could be a dragged fishing trawl in heavy swell. The Sera Maritime Safety Authority logged a coastal alert for the repair desk."

**Yuusha:** "Check the track archive for the feeder ship we logged Tuesday. Korvin."

*Berg tapped two keys across the historical plot display. A pale dotted ribbon emerged from the overnight fog, curving lazily north of RIG-A's safety perimeter before flickering out entirely at 05:32.*

**Yuusha:** "Wake the quartermaster and bring the ship to twelve knots, heading west-northwest toward Kestrel Shoal. Nobody puts a hull dead across a cable corridor by accident twice in forty-eight hours. Keep weapons tight and radios clear."

*Overhead, the pre-dawn horizon showed no hint of light yet, only black cloud pressing heavy against dark water.*

```fablefold-diagram
{
  "title": "Kestrel Shoal Sequence (05:40 to 07:24 TST)",
  "caption": "Tap each point to inspect how the overlapping events unfolded across the strait.",
  "kind": "tactical",
  "nodes": [
    { "id": "korvin", "label": "MV Korvin", "x": 28, "y": 32, "detail": "Loitered off Sera-North cable at 05:32 before transponder vanished." },
    { "id": "marrow", "label": "Marrow Point", "x": 34, "y": 76, "detail": "Subsea landing station. Remote pressure telemetry froze at 07:18." },
    { "id": "rig", "label": "RIG-A (Kestrel Shoal)", "x": 54, "y": 50, "detail": "Gas collector platform. Northern compressor deck ruptured at 07:24." },
    { "id": "vesper", "label": "MNS Vesper", "x": 74, "y": 38, "detail": "Closing from patrol station on visual and inertial dead reckoning." },
    { "id": "north", "label": "Karsovan EW Line", "x": 52, "y": 14, "detail": "Unnotified maritime electronic-warfare drill started at 07:12." }
  ],
  "links": [
    { "from": "korvin", "to": "rig", "label": "05:32 fade", "dashed": true },
    { "from": "north", "to": "rig", "label": "07:12 spoof", "dashed": true },
    { "from": "marrow", "to": "rig", "label": "07:18 freeze", "dashed": true },
    { "from": "vesper", "to": "rig", "label": "closing west" }
  ]
}
```

---

```fablefold-scene
{
  "mood": "storm",
  "atmosphere": "embers",
  "tension": 3,
  "label": "RIG-A Rupture & Rescue",
  "locationId": "loc-rig-a",
  "activeCharacters": ["yuusha", "yuura"]
}
```

### 07:12 to 10:30 TST: Kestrel Shoal and Orense Alert Deck

At 07:12, every satellite navigation screen on MNS Vesper's bridge snapped sideways at once. The digital chart insisted the frigate sat nine hundred meters inland on top of a Veyran beach ridge. A dry hiss swallowed the automated ship-identification feed.

**Yuusha:** "Dead reckoning. Pull the paper sheet, take visual bearings off Marrow's headland beacon, and keep radar tuned raw. Somebody north just flipped a big electronic jammer switch without sending a notice to mariners."

Four miles east, the sudden grey light of morning split apart.

A deep flat concussion rolled across the hull hard enough to rattle the ceramic mugs inside the bridge rack. Ahead on the horizon, a ragged orange crown bloomed off the northern compressor deck of RIG-A, followed three seconds later by a rising column of black greasy smoke drifting south toward the mainland shore.

**Yuusha:** "Mayday relay on open maritime channel. All stations, Kestrel Shoal is burning. Launch the duty rescue boat and call nearest air alert."

Eighteen minutes later, Flight Lieutenant Minase Yuura banked the twin-engine maritime utility helicopter Pelican-Two down through ragged smoke cloud above the listing platform. Beside her, co-pilot Sofia Navarro rattled off fuel endurance and wind speed over the intercom while crew chief Owen Pike cleared the cabin rescue hoist at the open side door.

**Yuura:** "Okay, smoke is pushing south at twenty-two knots, so we come in off the northwest corner where we can see deck steel. Keep calling rotor clearance, Sofia. I am not letting heat bloom eat my tail rotor."

*Beneath the skids, three figures in torn yellow coveralls waved frantically near the scorched corner of the single helipad. A secondary gas vent roared like a blowtorch forty meters down the walkway, spitting orange glare across wet metal. Yuura kept her chattering morning energy locked tight behind steady hands on the cyclic, holding a crisp hover while heat rippled the windshield glass.*

**Owen Pike:** "First survivor on the strop. Coming up smooth. Watch the drift, ma'am, crosswind gusting left."

**Yuura:** "Got it. Holding flat. Steady breath, everybody, one at a time."

Over the next ninety minutes, between Vesper's small rigid inflatable boat hauling seven soaked platform hands from two orange life rafts and Pelican-Two making two shuttle lifts straight to the coastal triage apron outside Oster Bay, eleven injured workers came off the water. Two men who had stood nearest the northern compressor manifold did not come up from the lower grate.

---

```fablefold-scene
{
  "mood": "rain",
  "atmosphere": "overcast",
  "tension": 2,
  "label": "Oster Bay Triage Apron",
  "locationId": "loc-oster",
  "activeCharacters": ["yuuri"]
}
```

### 10:45 TST: Oster Bay Receiving Clinic

The wet asphalt outside Oster Bay's clinic smelled sharply of diesel, salt spray, and rotten eggs. Fujimoto Yuuri knelt smoothly beside a wheeled stretcher, pulling her medical gloves tight over sleeves she had rolled cleanly past her wrists. Inside the receiving bay, nurse-lead Tomasz Krol directed two municipal paramedics carrying oxygen tanks past swinging plastic curtains.

**Tomasz Krol:** "Three inhalation cases, two compound fractures, one severe facial thermal burn. Ambulances are backing up outside the gate because Port Calen's coastal road is jammed with press vans."

**Yuuri:** "Keep the oxygen line open on Bed Two and label every soot sample before anyone washes his face. I-I will check the burn margins myself."

*She leaned gently over the conscious platform technician on Bed Two, apologizing softly whenever the cool gauze brushed his blistered cheek. The man coughed harshly, grabbing her wrist with soot-blackened fingers, whispering that the pressure screen back on the deck had stayed flat green right up until the steel pipe split apart.*

*Yuuri blinked once behind her pale mask, studying the dark oily film crusted across his collar and brow. She gently turned a disposable swab across the shoulder strap of his burned coverall, holding it close beneath the overhead clinic lamp. Dark rusty scale flakes clung to the fabric alongside harsh yellow sulfur staining. She checked his jacket, his forearm, his boots, then checked the next stretcher over.*

**Yuuri:** "Tomasz... did anyone pull metal fragments out of these wounds?"

**Tomasz Krol:** "Only bent rail bolts from the deck blast on one leg. Why?"

**Yuuri:** "No tiny pitting. No high-velocity fragmentation dust across the chest fabric. This looks like a sour-gas flash and internal rust blowout, not a warhead."

*Her voice dropped almost to a whisper as she glanced toward the clinic doorway, where two harried ministry inspectors were already taping off the hallway with blue plastic line.*

**Tomasz Krol:** "Are you sure you want to put that in the chart? Television news just called it a missile strike."

*Yuuri swallowed hard and felt the familiar cold urge to stay quiet and not make trouble for important people. Then she looked down at the blackened cotton swab sitting inside the clear evidence bag.*

**Yuuri:** "I am only writing what my eyes see. Someone who understands pipes can argue about it later."

---

```fablefold-scene
{
  "mood": "tension",
  "atmosphere": "vignette",
  "tension": 3,
  "label": "Competing Statements & Signal Strip",
  "locationId": "loc-calen",
  "activeCharacters": ["yuuka", "yuuki", "langley"]
}
```

### 15:30 to 20:15 TST: Port Calen Cabinet and Forward J2 Annex

By early afternoon, the fog had broken into sharp flat glare, and every news ticker across the Talan Sea screamed conflicting versions of morning.

In Brestav, the Karsovan Foreign Ministry broadcast a terse statement blaming reckless Veyran offshore negligence staged close to a "scheduled defensive fleet communications exercise." Across Port Calen, opposition deputies and port-union leaders crowded Parliament steps demanding immediate strikes on northern patrol craft. Inside the Cabinet Secretariat, Yuuka watched a silent feed from Vardis City while Henrik Solis paced past her table with a dead telephone clamped against his shoulder.

**Henrik Solis:** "Two dead citizens on live television, Yuuka. If I walk out there and tell the cameras we are waiting for lab swabs, this government falls before dinner. Send the formal request to the Meridian Compact for emergency consultation."

**Yuuka:** "Understood. I will ask for maritime corridor protection and technical investigation teams, not open-ended retaliation. Until we know what actually hit Kestrel Shoal, escalation only buys us a war we cannot fund."

*She opened her secure line to Halveria, speaking briefly with Langley Verica, an independent maritime control auditor recommended by the Compact technical desk to review the Sera Maritime Safety Authority's raw logs remotely from Vardis.*

**Langley:** "Let me guess. Somebody wants me to say Brestav sent a magic death packet straight down the fiber pipe before lunch."

**Yuuka:** "I want you to tell me whether Marrow Point's station lost its pressure alarm cleanly or by design."

**Langley:** "Give me the raw switch dump and stop letting politicians touch the timestamps. Remote logs say the shore telemetry froze at zero-seven-eighteen, six minutes before the fire. Anything tighter requires someone standing inside Marrow Point physically pulling the offline buffer, which your energy lawyers will probably stall for three weeks."

Four blocks away beneath Port Calen's ministry courtyard, Fujimoto Yuuki stared bleary-eyed at a narrow curled strip of thermal printer paper resting beside her elbow. At 07:12 TST, the Karsovan Northern Fleet had tripped its unnotified maritime jamming exercise. At 07:16 TST, four full minutes later, a short burst using commercial maritime syntax, completely inconsistent with Karsovan military burst formatting, had flashed briefly across the low-band repeater pointing south toward Marrow.

Martin Beyer leaned across her desk, tapping the folder already stamped with a shiny red priority tab.

**Martin Beyer:** "Vardis needs an initial attribution assessment by breakfast, Yuuki. Write down Karsovan hybrid coordination, moderate-to-high urgency."

**Yuuki:** "Four minutes late, wrong packet structure, commercial relay headers. If their navy coordinated that, somebody forgot to set two wristwatches."

**Martin Beyer:** "Fog of war makes clocks messy."

**Yuuki:** "Messy clocks do not switch military encryption into cargo-barge phrasing. I can write unverified overlap. I am not signing unified state command."

*Beyer stared at her for three tense seconds, grabbed the slim cover sheet instead of waiting for her initials, and walked briskly out the heavy steel door. Alone beneath the humming fluorescent tube, Yuuki folded the thermal strip cleanly inside her hoodie pocket and stared down at the pale green map where red pins were already spreading across the strait.*

At 20:15 TST, Daniel Okafor laid a packed charcoal overnight bag gently beside Yuuka's chair in the empty Cabinet room.

**Daniel Okafor:** "Charter wheels up at zero-nine-thirty local tomorrow. Vardis called an emergency nine-state Council session for dawn."

*Yuuka picked up her coat slowly, catching her own tired reflection in the black window above Port Calen's shimmering piers. Far out in the dark, a bright cluster of harbor patrol lights crawled cautiously past Marrow Point.*
