# Chapter 5: First Contact

```fablefold-scene
{
  "mood": "dawn",
  "atmosphere": "fog",
  "tension": 2,
  "label": "Western Sera Strait Escort",
  "locationId": "loc-serrat",
  "activeCharacters": ["yuusha"]
}
```

### Thursday, October 21, 2032, 04:30 TST: Western Sera Strait, Off Serrat Island

Cold chop slapped grey foam along the flared bow of MNS Vesper as she led her three-ship escort task unit slowly west beneath heavy pre-dawn fog. Ahead on the starboard quarter lumbered CS Meriwether, a white-hulled cable-repair ship carrying heavy steel drums of replacement subsea fiber, shadowed farther out by a low-riding fuel barge bound for Serrat Island's Harbor Wren.

Inside Vesper's darkened combat information center, soft green repeater rings rotated steadily across quiet faces. Two allied offshore patrol vessels held the flanks, answering Kurose Yuusha's tactical control cleanly on encrypted link while Jonas Berg braced one hip beside the navigation desk.

**Jonas Berg:** "Northern horizon shows one Karsovan frigate holding steady outside the twelve-mile coastal arc. Identified as KRF Bastion. Keeping radar active, holding polite distance."

**Yuusha:** "Keep her marked and stay ready to go manual. If they play electronic games again this morning, we do not wait for satellites to rescue us."

*At 06:15 TST, right on the western lip of Serrat's shoals, every satellite positioning dial dropped flat.*

```fablefold-diagram
{
  "title": "Western Strait Contact (06:15 to 07:10 TST)",
  "caption": "Positions during GNSS blackout off Serrat Island.",
  "kind": "tactical",
  "nodes": [
    { "id": "meriwether", "label": "CS Meriwether", "x": 38, "y": 54, "detail": "Slow cable-repair ship holding steady west of Serrat shoals." },
    { "id": "vesper", "label": "MNS Vesper TU", "x": 52, "y": 46, "detail": "Pivots steel flank between fast skiffs and cable vessel." },
    { "id": "skiffs", "label": "3 Unflagged Skiffs", "x": 42, "y": 30, "detail": "Lead craft carries rusted orange hoist bumper. No ensign." },
    { "id": "korvin", "label": "MV Korvin", "x": 26, "y": 24, "detail": "Turns south toward exclusion ring before peeling away north." },
    { "id": "bastion", "label": "KRF Bastion", "x": 70, "y": 18, "detail": "Remains passive north of the 12-nm coastal boundary." }
  ],
  "links": [
    { "from": "skiffs", "to": "meriwether", "label": "06:35 run" },
    { "from": "vesper", "to": "skiffs", "label": "warning burst" },
    { "from": "korvin", "to": "skiffs", "label": "06:50 fade", "dashed": true },
    { "from": "bastion", "to": "vesper", "label": "passive watch", "dashed": true }
  ]
}
```

---

```fablefold-scene
{
  "mood": "storm",
  "atmosphere": "fog",
  "tension": 3,
  "label": "Skiff Standoff & MEDEVAC",
  "locationId": "loc-serrat",
  "activeCharacters": ["yuusha", "yuura", "yuuri"]
}
```

### 06:35 to 08:15 TST: Off Serrat Shoals and NV Harrow Role 2E

Without waiting for permission, Yuusha stepped swiftly onto the steel bridge wing with night binoculars braced tight to her eyes. Through thinning mist, three low grey fast-skiffs sliced out from behind a commercial tanker's radar shadow, flying zero national flags. Behind them loomed the blunt rusted silhouette of MV Korvin, angling sharply south toward the cable ship's trailing stern cable.

A small Veyran coast guard cutter guarding Meriwether's port quarter surged forward to block the gap, blowing three sharp blasts on her horn. One skiff swerved recklessly tight across the cutter's bow and launched a blinding high-intensity flare right against the forward pilothouse. Glass shattered inward across the deck. Two seconds later a frantic voice cracked over open VHF: one Veyran sailor down on the wheelhouse floor with metal and glass deep in the shoulder and neck.

*Every relaxed smile left Yuusha's face in a single heartbeat. Her voice dropped calm, flat, and razor quiet.*

**Yuusha:** "Helm, hard starboard ten degrees. Put Vesper's flank squarely between those skiffs and Meriwether. Legal watch, confirm rules of engagement on Harrow net now."

*Through static snapped Tachibana Yuumi's crisp, unwavering voice from NV Harrow twelve miles southeast.*

**Yuumi:** "Confirmed. Unflagged vessels displaying hostile act against escorted partner cutter. Warning fire and defensive blocking maneuver authorized. Do not fire upon MV Korvin or any state naval vessel absent direct hostile intent."

**Yuusha:** "Understood. Foredeck gun, one short controlled warning burst fifty yards clear ahead of the lead skiff's bow. Do not paint KRF Bastion."

The deckplates thumped sharply beneath their boots as five brief tracers zipped high across grey foam ahead of the racing hull. Water geysered white. Instantly the three skiffs peeled hard north toward fading fog, while MV Korvin turned heavily around and melted behind two inbound tankers. Farther north, KRF Bastion never fired a single flare or moved closer than her twelve-mile patrol line.

*Yuusha stood motionless at the rail, clicking three crisp telephoto frames with the deck camera before lowering the lens. Across the fleeing lead skiff's rusted steel bow hung a bright battered orange rubber hoist bumper, peeled half-loose from an older salvage tug.*

**Yuusha:** "Log that orange bumper. And tell Berg to call Pelican-Two for urgent medical hoist off the cutter."

Ten minutes later, Flight Lieutenant Minase Yuura dropped Pelican-Two down into swirling rotor wash above the rolling Veyran cutter deck. No flat runway waited here, only slick wet metal pitching sharply beneath gray gusts. Co-pilot Sofia Navarro counted steady fuel margins aloud while Owen Pike fed the steel cable gently down beside the wheelhouse hatch.

**Yuura:** "Easy, easy, wind shifting right ten knots. Holding just off her masthead. Bring the litter clean, Owen."

*She kept her shoulders loose despite the roar hammering inside her helmet, lifting softly as Pike locked the injured sailor's harness inside the cabin door. Twenty-four minutes later, wheels kissed softly down on NV Harrow's forward landing spot, where deck crews slammed securing pins home and stretcher bearers sprinted straight toward Role Two Enhanced.*

Inside the bright white bay, Fujimoto Yuuri stepped smoothly up beside Tomasz Krol, applying steady sterile pressure to heavy arterial bleeding while the young sailor whimpered softly through his teeth.

**Yuuri:** "I have you. Breathe slowly for me, okay? You are safe on Harrow. Tomasz, cross-match type O ready now."

*Not once did her fingers shake while she clamped and dressed the tearing wound. Only after the patient rolled stably into recovery forty minutes later did she lean lightly against the corridor sink, tucking her damp wrists briefly inside her sleeves before letting out one long quiet breath.*

---

```fablefold-scene
{
  "mood": "tension",
  "atmosphere": "overcast",
  "tension": 2,
  "label": "Air Intercept & Northern Basin",
  "locationId": "loc-basin",
  "activeCharacters": ["tomas-reid", "mateo-salgado", "yuuki"]
}
```

### Friday, October 22, 2032, 11:20 to 19:00 TST: Strait Skies and Northern Talan Basin

High above grey cloud decks northeast of Serrat Island, Major Tomas Reid rolled his Falcon fighter gently left beside his wingman as a crisp voice from Forward J2 Calen buzzed softly inside his headset. Down in Calen's basement annex, Fujimoto Yuuki slouched half-sideways across her glowing console watching two fast radar dots sweep southbound from Karsova's coast.

**Yuuki:** "Two unscheduled northern patrol birds crossing the center line bearing two-ten. No attack profile yet. They look like maritime recon testing your reaction clock."

**Tomas Reid:** "Copy, J2. Moving west to intercept cleanly at twenty-two thousand feet. Remember the caveat, Two: visual escort only, zero lock unless they turn hot."

Five minutes later, Reid slid neatly off the wingtip of a heavy twin-tail Karsovan recon jet, close enough to read stenciled paint along its grey fuselage. Through his canopy glass, the opposing pilot tilted briefly north, lingered ten agonizing seconds over open sea, then banked steadily back toward Valka Yard without crossing the Veyran coast.

**Tomas Reid:** "Heading north again. Clock recorded. Tell Vardis they tested the fence and the fence answered."

Four hundred feet beneath cold rolling swell in the Northern Talan Basin, silence ruled everything. Inside the dimly lit blue-red glow of the attack submarine ONS Thalassa, Commander Mateo Salgado leaned lightly against the brass lip of the plotting hood, wiping a single drop of condensation off his brow. His submarine ran quietly on battery at five knots, tucked carefully beneath a sharp autumn thermal layer where warm surface currents split away from frigid deep water, bending active sonar echoes sideways.

The sonar chief tapped one crisp pencil mark onto the dark waterfall display without raising his voice above a murmur.

**Mateo Salgado:** "Classify that broadband hum before you wake the coffee urn."

*Through the quiet speakers crept the faint measured throb of two slow diesel-electric propulsion shafts easing southward from Valka Yard's outer trench, far below shipping draft, invisible to every satellite passing above cloud.*

**Mateo Salgado:** "Log two northern boats entering the basin edge. Do not ping. Do not climb. Record every blade turn cleanly and wait for night drift to send our flash."

*Back aboard MNS Vesper that evening, Yuusha sat quietly in her dark mess deck beside a cooling mug, scrolling past the magnified photo of the fleeing skiff's peeled orange hoist bumper. No music played. Her jaw stayed tight around one stubborn question: if those three skiffs worked for Karsova's fleet, why had KRF Bastion sat still twelve miles away without lifting a single signal flag?*

*Far northeast across the dark border ridge of Zarek Province, thermal cameras mounted along a hillside watchtower caught long trails of heavy vehicle dust rising slowly beneath the clouds.*
