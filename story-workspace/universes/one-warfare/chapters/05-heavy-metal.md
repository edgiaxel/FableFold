# Chapter 5: Heavy Metal

```fablefold-scene
{
  "mood": "dawn",
  "atmosphere": "overcast",
  "tension": 1,
  "label": "Gate M-4 Staging Yard, Ardessa Border",
  "locationId": "loc-gate-m4",
  "activeCharacters": ["yuusha", "yuuna"]
}
```

### Thursday, October 18, 2029, 05:30 AST — Border Crossing M-4 to Redbank Depot

Heavy armor never arrives quietly. Before the sun cleared the wet hills above Border Crossing M-4, diesel exhaust hung chest-high across the staging gravel, coating steel fenders and canvas tarps in a thin slick of grime.

Sergeant First Class Yuusha Aldridge sat casually on the rear deck of her Lancer-4 main battle tank, *Anvil-2*, swinging one muddy boot over the engine grille while humming a low bass riff under her breath. Off-duty, everyone in 3rd Armored Regiment knew Aldridge as the loud woman who bet half her paycheck on terrible hockey games and kept a cheap practice bass under her bunk. Inside the motor pool before a cross-border roll, there was not a drop of alcohol anywhere near her. Her eyes stayed bright, clear, and annoyingly sharp.

**Yuusha:** "Duarte, if you drop one more grease rag on my turret ring, I am charging you rent."

Gunner Sergeant Leo Duarte wiped cold condensation off the primary sight glass without glancing back.

**Duarte:** "You owe the whole troop coffee from Tuesday's card game, Sarge."

**Yuusha:** "That debt adjusts for inflation. Mikkels, give me track tension before we kiss the mud highway."

Driver Corporal Henrik Mikkels grunted cheerfully from beneath the front fender, tapping the steel link twice with a pry bar. Across the row of twenty-ton tank transporters, a loud furious shout cut cleanly over idling diesels.

**Yuuna:** "Who signed off on eight-ton tow shackles for a forty-ton recovery boom? Tell me their name so I can mail them a brick!"

Yuusha grinned slowly and hopped straight off *Anvil-2*'s hull.

Fifty meters away beside an olive-drab armored recovery vehicle, Sergeant First Class Yuuna Halberg held a heavy steel shackle pin in one grease-blackened fist like she wanted to bend it into a pretzel. Her Norvale Combat Engineer section had been cross-attached to clear roads and drag stuck Estaran armor north along Highway M-4.

**Yuuna:** "Your precious Redbank lift manifest said heavy-rated hardware!"

Her handheld radio squawked sharply on the logistics net before the pale-faced clerk could answer.

**Yuusei:** *(over radio)* "This is Dalgaard at Redbank J4. If you are screaming about pin lot forty-two, those crates came off a jammed civil freight pallet at two in the morning. Stop yelling at my runner and pick up the right set at Bay Four when you clear the depot. And yes, I slept twelve minutes last night. Out."

Yuuna glared at the dead speaker for two seconds, snorted out a rough breath, and tossed the wrong pin cleanly into the salvage tray.

**Yuusha:** "Sounds like somebody upstairs runs on battery acid and spite."

**Yuuna:** "Sounds like somebody actually does her job instead of blaming rain. Nice paint job on your tank. Try not to park it in a ditch so I have to wipe your nose before lunch."

**Yuusha:** "No promises, sweetheart. Keep the winch greased."

---

### Friday, October 19, 2029, 14:10 AST — Highway R-7 Culvert Bypass

Rain settled in hard by Friday afternoon, turning the unpaved shoulders of Highway R-7 into shiny brown paste.

Ten kilometers west of Barrow Crossroads, the column ground to a dead halt. A concrete drainage culvert beneath the secondary tarmac had slumped sideways after overnight rainwater washed out its abutment, leaving a jagged crack wide enough to swallow a tank track or snap an ambulance axle.

While wheeled supply trucks bunched uneasily along the wet verge, Yuuna pulled her engineering rig straight to the lip with Corporal Piotr Kowal guiding her steel plow blades through sleet-cold drizzle.

**Yuuna:** "No standing around waiting for HQ approval! Lay the steel bridging plates across the sound pier, check the edge grade, keep them thirty seconds apart!"

It took ninety miserable minutes of ankle-deep slurry, bruised knuckles, and diesel roar before *Anvil-2* creaked cautiously across the trembling steel slats and climbed back onto firm tarmac on the eastern rise.

During a ten-minute radiator cool-down past the bend, Yuusha slid down from the turret with two hot tin mugs from the crew's small thermos and handed one straight into Yuuna's filthy palm without saying a word.

Yuuna stared at it sideways, then took a long gulping sip.

**Yuuna:** "Awful. Tastes like rust."

**Yuusha:** "Free coffee beats pride on Highway Seven. You ever stop running at redline?"

**Yuuna:** "Only when nobody leaves me half-broken culverts."

For a quiet heartbeat beneath rattling rain, neither of them joked. Eastward across gray olive groves, low clouds hid Bracken Ridge and Sallow Pass completely. Somewhere beyond that fog, Ardessan police no longer answered their radios.

---

### Saturday, October 20, 2029, 17:12 AST — Barrow Approach Ambush

```fablefold-scene
{
  "mood": "tension",
  "atmosphere": "fog",
  "tension": 3,
  "label": "Barrow Crossroads Approach, Dusk",
  "effect": "rumble",
  "locationId": "loc-barrow",
  "activeCharacters": ["yuusha", "yuuna"]
}
```

The convoy reached the western lip of Barrow Crossroads as thin dusk flattened the wet fields into charcoal silhouettes.

Without warning, *Anvil-2*'s dashboard navigation terminal froze.

**Mikkels:** "Sarge, GPS just snapped us three hundred meters into an orchard south of the road. Clock drift too."

Every loose smile dropped off Yuusha's face in less than half a second. She pulled the commander's hatch half-shut, voice shifting overnight from bright banter to quiet, razor-flat command.

**Yuusha:** "Ignore digital map. Eyes on terrain only. All callsigns, possible interference. Spread out along the treeline berm."

```fablefold-diagram
{
  "title": "Barrow Crossroads Approach: Dusk Contact",
  "caption": "Ninety-second navigation drift precedes loitering munition and mortar strikes.",
  "kind": "tactical",
  "nodes": [
    { "id": "culv", "label": "Wet Culvert (R-7)", "x": 16, "y": 54, "detail": "Temporary steel crossing laid Oct 19." },
    { "id": "anv", "label": "Anvil-2 MBT", "x": 45, "y": 44, "detail": "Pulled into ditch berm as GPS snaps offline." },
    { "id": "apc", "label": "Lead Wheeled APC", "x": 64, "y": 56, "detail": "Disabled by overhead loitering drone hit." },
    { "id": "arv", "label": "Yuuna's ARV Rig", "x": 32, "y": 72, "detail": "Moves forward under mortar smoke to tow crew clear." },
    { "id": "ridge", "label": "Tree Line (East)", "x": 84, "y": 32, "detail": "Unseen spotters directing pre-zeroed rounds." }
  ],
  "links": [
    { "from": "culv", "to": "anv" },
    { "from": "anv", "to": "apc", "label": "120m" },
    { "from": "arv", "to": "apc", "label": "recovery pull", "dashed": true },
    { "from": "ridge", "to": "apc", "label": "mortar / drone arc", "dashed": true }
  ]
}
```

Ninety seconds after the navigation flicker, a high buzzing whine dropped out of the overcast above the flanking wheeled APC leading the Ardessan liaison escort.

It hit the engine deck in a white snap of sparks and smoke. Two seconds later, three mortar rounds walked straight across the wet tarmac as if someone had pre-marked every culvert drain.

**Duarte:** "Drone! High east! No thermal outline past the cloud!"

**Yuusha:** "Smoke canisters out! Reverse left behind the embankment! Do not blind-fire into the farm shed!"

Metal shredded past the turret cupola. Across the road, the disabled APC tilted sideways onto a ruined axle, black smoke pouring through its roof hatch as three coughing troopers tumbled clear into the wet grass.

Yuuna did not wait for a neat staff order. Her heavy recovery rig roared straight through white smoke billows, Kowal slinging the tow hook cleanly beneath the APC's front frame while Yuusha rolled *Anvil-2*'s heavy 120mm tube north to cover the dark tree ridge and intimidate spotters back down behind the crest.

By `17:45 AST`, all three wounded liaison troops were loaded onto an outbound armored ambulance heading back toward Redbank Role 2. Darkness swallowed the road.

Standing beside the scarred flank of the towed APC, Yuuna pried a curved splinter of pale matte fiberglass out of the torn radiator grille and turned it over beneath her dim red penlight.

**Yuuna:** "Look at the edge stamp. Not army olive plastic. That is neutral commercial drone shell, export batch code."

Yuusha leaned heavily against her steel fender, wiping grit from beneath her collar. For the first time since crossing Gate M-4, nobody felt like cracking a joke.

**Yuusha:** "They said we were walking into angry dockyard thugs with stolen rifles."

**Yuuna:** "Whoever lied to the briefing room forgot to bring a shovel for the road."
