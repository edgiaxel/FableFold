# Chapter 14: Dead Water

```fablefold-scene
{
  "mood": "sunset",
  "atmosphere": "overcast",
  "tension": 1,
  "label": "Unopened Card in Halveth",
  "locationId": "halveth",
  "activeCharacters": ["yuuka"]
}
```

### 17:05 OST (18:05 DST), Sunday 24 October, Halveth, National Security Secretariat

Sunday dusk brought a thinner drizzle along the Ravelin stone wall, leaving the river surface flat and oiled under pale orange lamps.

On the corner of Yuuka Kanzaki's blotter sat an unopened cream envelope printed with crisp royal-blue border trim and her home address written in her older friend Elena's round, stubborn hand. *Do not leave it sealed until November,* read the small penciled line across the corner flap. Thirty-nine years old today, and the nearest thing she had to celebration sat beside a cooling ceramic mug and two draft transit advisories from the Ministry of Transport.

She rested two fingertips gently against the paper edge for half a breath, listening to rain hiss softly past the window frame. Then her secure desk line chimed once.

**Yuuka:** "Kanzaki."

**Duty Officer:** "Maritime desk flagged elevated surface chatter northwest of Port Talis, ma'am. Brey cutter logged two unscheduled maneuvers inside the outer contiguous edge, overlapping with Draeven escort patrol *Aldren*."

Yuuka pulled her fingers back cleanly from the cream envelope and opened the maritime binder.

**Yuuka:** "Any threat broadcast or weapon lock?"

**Duty Officer:** "None so far. Just poor visibility and tighter shipping lanes."

**Yuuka:** "Keep Commander Harren's liaison sheet pinned on the morning wall. Call me if anyone closes inside twelve miles."

She set the handset softly onto its cradle, tucked Elena's unopened envelope neatly upright against the brass lamp base where she could not forget it, and reached for her fountain pen. Outside, darkness slid down over Halveth's wet slate roofs before the street lamps finished clicking awake.

---

```fablefold-scene
{
  "mood": "night",
  "atmosphere": "fog",
  "tension": 2,
  "label": "Dark Track Off Port Talis",
  "locationId": "gulf-of-oris",
  "activeCharacters": ["yuusha", "olin", "korr"]
}
```

### 22:15 DST (21:15 OST), *DVS Aldren*, Northern Gulf of Oris

Eighteen to twenty-six nautical miles northwest of Port Talis, autumn sea fog swallowed everything past two hundred meters in damp grey wool.

Three-meter swells rolled steady against *DVS Aldren*'s port bow, knocking steel coffee rings gently against the combat information center's narrow steel consoles. Dim red watch lamps washed across tired faces; outside, wind hummed dull and wet across the superstructure antennas.

Over the intercom, the surface-plot watchstander leaned close to his hood.

**Rating Anton:** "Lieutenant, bearing two-zero-five, range six point four miles. Intermittently dropping in rain clutter. Speed under four knots, holding nearly dead in the water right across the charted cable corridor."

Senior Lieutenant Yuusha Kurose set her battered plastic water tumbler straight down inside its steel ring. Every trace of her shore-leave slouch vanished cleanly. Her posture straightened, voice quiet and exact.

**Yuusha:** "AIS transponder?"

**Rating Anton:** "Dark, ma'am. Zero civilian broadcast. No registry echo on the automated port list."

**Yuusha:** "Put the acoustic trace on my auxiliary pane and pull the Orthell Maritime Charter overlay. Verify distance off Selnor's baseline."

A crisp dotted arc lit across the dark glass. **Twenty-two point four nautical miles** northwest of Port Talis: just beyond the twelve-mile territorial sovereignty line, hugging the outer margin of Selnor's twenty-four-mile contiguous customs zone and overlapping straight into EEZ water where high-seas freedom of navigation governed every hull.

Commander Ilse Korr stepped quietly behind Yuusha's shoulder, boots planted steady against the deck roll.

**Cmdr Korr:** "Fleet Headquarters flashed a cautionary advisory at twenty-one-forty DST noting possible Selnor coastal mine-laying or covert cable tampering west of the approaches. Captain should be called to the bridge immediately."

**Yuusha:** "Already ringing him up. Wait before you sound action stations, Commander. Look at that diesel signature."

She leaned forward, tapping her knuckle softly against the green harmonic bars pulsing weakly along the bottom strip of Anton's screen.

**Yuusha:** "Twin low-speed commercial four-stroke diesels, heavy shaft cavitation like a blunt work propeller, maybe forty meters hull length. No turbine whine, no high-frequency military fire-control sweep. That isn't a frigate and it isn't a fast attack craft."

Captain Marek Olin walked swiftly through the blacked-out curtain drying rain beads from his brow onto his wool sleeve.

**Capt Olin:** "Report."

**Cmdr Korr:** "Unlit AIS-off contact loitering along the Port Talis subsea trunk at twenty-two miles, sir. Fleet advisory warns of possible hostile mine-laying. Recommend closing under battle readiness and requesting Fleet weapon-posture clearance."

**Yuusha:** "Respectfully, sir, hold off on weapons posture. I'd bet my next shore leave that's a commercial salvage or survey tug sitting over a spool rig. Look at the draft echo and acoustic rhythm."

Olin stood two quiet seconds staring between Korr's rigid jaw and Yuusha's dead-calm eyes.

**Capt Olin:** "We do not gamble on *looks like* in black fog, and we do not shoot into an EEZ on a vague Fleet rumor. Ready bridge searchlight, sound maneuver stations only, keep the main gun stowed center. Steer two-one-zero, twelve knots, close cautiously to two thousand meters and hail on international VHF sixteen."

```fablefold-diagram
{
  "title": "Gulf of Oris Close-Pass Geometry",
  "caption": "24-25 Oct 2027 overnight encounter, 18 to 26 nm NW of Port Talis. Freedom of navigation applies in EEZ.",
  "kind": "tactical",
  "nodes": [
    { "id": "talis", "label": "Port Talis (12 nm Line)", "x": 84, "y": 76, "detail": "Selnor territorial sea ends at 12 nm; contiguous customs zone extends to 24 nm." },
    { "id": "cable", "label": "Subsea Cable Corridor", "x": 44, "y": 54, "detail": "Commercial trunks linking Port Talis west toward Nerris, Brey, and Meren." },
    { "id": "tug", "label": "Dark AIS-Off Vessel", "x": 46, "y": 46, "detail": "Low-speed commercial survey tug profile hauling near cable corridor." },
    { "id": "aldren", "label": "DVS Aldren", "x": 28, "y": 24, "detail": "Draeven frigate closing cautiously to identify under VHF hail." },
    { "id": "feeder", "label": "Neutral Feeder Ship", "x": 62, "y": 30, "detail": "Lit container feeder transiting south through EEZ lane." },
    { "id": "brey", "label": "Brey Patrol Cutter", "x": 70, "y": 60, "detail": "ASA littoral patrol monitoring outer approaches inside fog." }
  ],
  "links": [
    { "from": "talis", "to": "cable", "label": "Subsea Trunk", "dashed": true },
    { "from": "aldren", "to": "tug", "label": "Hail @ 2,000m" },
    { "from": "tug", "to": "feeder", "label": "Cuts Bow", "dashed": true },
    { "from": "brey", "to": "talis", "label": "Outer Watch", "dashed": true }
  ]
}
```

---

```fablefold-scene
{
  "mood": "storm",
  "atmosphere": "fog",
  "tension": 3,
  "label": "Close-Pass in Black Rain",
  "locationId": "gulf-of-oris",
  "activeCharacters": ["yuusha", "olin", "korr"]
}
```

### 01:20 DST (00:20 OST), Monday 25 October, *DVS Aldren* Bridge & Wing

Cold black rain hammered flat against the slanted bridge glass while *Aldren*'s bow lifted heavily and slapped spray across the forecastle rail. Out on the radar repeater, two new tracks crowded uncomfortably tight inside the same wet funnel: a brightly lit neutral container feeder southbound toward Brey, and a small high-speed Brey littoral patrol cutter creeping steadily north along the eastern edge watching everyone's wake.

Yuusha stepped straight onto the enclosed wing platform behind Captain Olin holding the waterproof bridge hailer handset.

**Yuusha:** *Voice crisp, steady, broadcasting cleanly on VHF Channel Sixteen.* "Unidentified vessel stationary at bearing zero-two-five from Talis subsea buoy four. This is Draeven warship *Aldren*. State your identity, registry, and commercial intent. You are unlit inside an active merchant transit lane."

Only hollow sea-hiss answered across Channel Sixteen.

Two thousand yards ahead, the dark silhouette suddenly coughed pale exhaust haze visible even against black cloud, pivoted stern-round sharply, and gathered speed east-southeast straight across the lit path of the neutral container feeder.

**Capt Olin:** "Searchlight on target. Fire one white illuminating flare right ahead of his beam."

The xenon beam sliced hard through thick wet mist, painting a squat, rusted steel stern riding low with a chipped white **A-frame hoist and heavy armored cable spool** bolted squarely behind its wheelhouse. Zero deck guns. Zero mine rails. No national flag flying from the stub mast.

**Yuusha:** "Confirmed, Captain! Survey tug! Commercial cable frame on the aft deck!"

High aloft, the white parachute flare bloomed chilly pale glare across black rollers, lighting up the looming black bow of the neutral container feeder swinging desperate horn blasts straight across *Aldren*'s starboard quarter.

*HOOOONK. HOOOONK. HOOOONK.*

The unlit tug accelerated blindly straight across the feeder's bow, forcing the giant merchant hull to kick hard starboard right toward *Aldren*'s own bow lane while the Brey cutter jumped sharply on tactical radio demanding every warship clear separation.

**Brey Cutter:** *Sharp, furious static across Channel Sixteen.* "Warship north-west! Hold heading immediately! You are crowding a neutral merchant lane inside the outer contiguous edge!"

**Cmdr Korr:** "Captain, that tug is deliberately risking a collision to cut our line! Request permission to put one warning burst across his open dead-ahead bow water!"

Olin hesitated one taut heartbeat. Peacetime law inside an EEZ made gunfire a diplomatic grenade, yet letting an unlit tug force a hundred-thousand-ton feeder into a warship's flank meant dead sailors on cold iron.

**Capt Olin:** "Bridge gun, one short controlled burst, thirty-millimeter tracer, *well clear* starboard open water ahead of his line! Force protection warning only! Log every second and exact coordinates!"

*THUMP-THUMP-THUMP.* Three blinding white arcs hissed briefly above choppy crests well forward of the tug's bow, vanishing dead into black troughs.

At 01:40 DST, the unlit tug rolled wildly under full wheel-over, dumping oily ballast wake behind its stern before carving sharply north back into the thickening bank of fog. Simultaneously, *Aldren*'s helm spun hard twenty degrees port to slice clean inside a terrifying **one-hundred-seventy-five-meter close-pass** past the container feeder's towering black side plates.

*Cold steel groaned down the ship's spine as the deck tilted violently over a quartering swell.*

Down inside the forward lookout alcove, a young deck rating lost his boot grip on wet steel and slammed hard shoulder-first against a welded stanchion, gasping as sharp bruised pain tore across his ribs.

By 01:55, *Aldren* steadied cleanly onto open northern bearing. The towering black wall of the merchant feeder faded safely astern, foghorns echoing thinner behind the rain. The mysterious cable tug had simply vanished northward across overlapping dark water.

---

```fablefold-scene
{
  "mood": "night",
  "atmosphere": "overcast",
  "tension": 1,
  "label": "Cold Water After the Turn",
  "locationId": "gulf-of-oris",
  "activeCharacters": ["yuusha", "olin", "korr"]
}
```

### 04:10 DST (03:10 OST), *DVS Aldren* Aft Passageway

Sickbay had taped the bruised lookout's ribs tightly and cleared him to rest in his rack until morning watch. Down inside the empty wardroom coffee pantry, Yuusha stood holding a thick tin mug of cold plain tap water in both hands, watching the tiny meniscus shiver softly with engine vibration.

Now that the adrenaline had ebbed, her fingers trembled faintly against the rim.

Commander Korr stepped quietly through the swaying curtain holding a bound brass-cornered ship's deck log.

**Cmdr Korr:** "Captain signed the disputed-incident report. Recorded warning burst as force-protection measure after unlit vessel cut across neutral merchant bow inside outer EEZ, zero collision, one minor crew bruise. Selnor coastal monitor and Brey cutter both filed formal protests already."

**Yuusha:** "Of course they did. Marine insurers will tack another three percent on Port Talis by breakfast."

Korr lingered unexpectedly beside the steel sink instead of turning sharply out.

**Cmdr Korr:** "Lieutenant... if I had pushed Captain Olin into treating that radar dot as a mine-layer at twenty-two-fifteen, we might have punched holes through an unarmed cable crew or slammed straight into that feeder hull."

Yuusha looked gently up across the steamless mug, her off-duty grin softened into something older and quieter.

**Yuusha:** "Glad you listened to the engine noise, Commander. Next time though, let's pray someone tells us why a rusted tug runs dark hauling a cable spool right past a fiber trunk."

**Cmdr Korr:** "Log the acoustic signature and photograph frame carefully. Fleet may ask questions when we touch pier."

**Yuusha:** "Wait till Kaldor starts yelling about *warning shots in an EEZ*. Hope you like writing calm letters."

A fleeting dry crease softened the corner of Korr's rigid mouth before she nodded once and slid back toward the bridge ladder. Alone beside the hum of the bulkheads, Yuusha poured herself one more glass of plain cold water and sat quietly listening to black Gulf swells slap along the dark steel skin beneath her boots.
