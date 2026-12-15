# Chapter 5: Rogue Bludger, Hospital Bed

### Saturday Morning, November 7, 1992, Quidditch Pitch Stands

```fablefold-scene
{"mood":"storm","atmosphere":"vignette","tension":2,"label":"Storm Over the Quidditch Pitch","effect":"rumble","locationId":"quidditch-pitch","activeCharacters":["yuura","cal-mercer","yuuna","maeve-osullivan","yuusha","bea-holloway"]}
```

Gray rain slanted across the Quidditch stadium from ten in the morning, drumming loud against soaked wooden boards and turning the grass below into slick black mud. Heavy scarlet and emerald banners whipped sideways like wet sails above students huddled inside waxed hoods.

In the crowded Gryffindor stand, Yuuna wiped rain steadily out of her eyes beside Cal Mercer and Maeve O'Sullivan while Yuura balanced on her boots behind them, passing round a dented tin flask of hot apple squash.

**Yuura:** "Drink a sip before kickoff, Cal, or your teeth are going to rattle straight out of your skull!"

**Cal Mercer:** "Can you even see the gold hoops through this sheet of water, Nana? Half the pitch looks like the Black Lake."

**Yuuna:** "Barely! Look at Slytherin's new black brooms shining right through the drizzle. Shiny broom polish won't save them if Wood blocks every shot!"

**Maeve:** "Nimbus Two Thousand and Ones! Malfoy's father bought all seven of them just so his brat could fly Seeker!"

**Yuura:** "Wait till Harry dives past him anyway! Look across at the yellow stand, Nana-chan! Sasha tied oilskins right over her buckets!"

Across the oval, Yuusha pounded tin wash-buckets wrapped in yellow oilcloth while Bea Holloway shouted beside her and Yuuri stayed dry under the back overhang with Oliver Finch.

**Yuusha:** "Hear that dry thud, Bea? Oilcloth keeps the tin booming even in floodwater!"

**Bea Holloway:** "Better than drowning! Though look how dark those rain clouds sit over the far hoops!"

**Yuuri:** "Do you think Madam Hooch will stop the game if lightning hits, Oliver?"

**Oliver:** "Not unless somebody gets blown off a broom, Yuuri. Keep your collar zipped tight."

*Madam Hooch blew her silver whistle, and fourteen wet brooms shot straight into the storm.*

**Lee Jordan:** "And they're off! Slytherin takes early pace on slick new handles, though Gryffindor's Chasers are closing fast through the mist!"

Red and green blurs zipped through sheets of water. Five minutes in, Slytherin surged sixty points ahead while Marcus Flint bumped Angelina Johnson hard near the middle hoop.

**Yuuna:** "Blind referee! Flint clipped her elbow clean off the line!"

**Cal Mercer:** "Forget Flint, look near the south post! What is that Bludger doing?"

Fred Weasley swung hard and cracked an iron Bludger away from Harry. Instead of flying toward the Chasers, the black ball stopped mid-air and screamed right back at Harry's head.

**Maeve:** "Bludgers don't turn corners by themselves!"

**Yuura:** "Look at Fred and George! Both of them are trying to box it in, and it's punching straight past their bats!"

**Cal Mercer:** "Something's jinxed that ball! Look how it completely ignores Flint and Wood!"

Across the field in green scarves, Yuume leaned over the soaked rail beside Caspian Flint-Vane while Yuumi held a shielding umbrella neatly over her collar.

**Yuume:** "Something's wrong with that iron ball, Caspian. It hasn't chased anybody wearing green once since kickoff."

**Caspian:** "Or anyone wearing red except Potter. Keep your head down if it dips past the railings."

**Yuumi:** "Really, if this match turns dangerous, Madam Hooch ought to halt play right now."

**Yuume:** "Look! Wood just whistled for a huddle down in the mud!"

Midfield beneath gray sheets of rain, Gryffindor's soaked team dropped down to confer beside Oliver Wood while Fred and George pointed angrily toward the circling black Bludger overhead.

**Cal Mercer:** "Reckon Wood calls the match off?"

**Yuuna:** "No way! Potter would rather fly through lightning than let Malfoy brag at dinner!"

Sure enough, Gryffindor kicked back into the sky within thirty seconds. Almost at once, the rogue Bludger streaked past Fred's bat again, forcing Harry to throw his body sideways along the broom shaft.

---

### Mid-Morning, Wooden Pitch Trench and Wet Turf

```fablefold-scene
{"mood":"storm","atmosphere":"thunderstorm","tension":3,"label":"The Trench Chase","effect":"flash","locationId":"quidditch-pitch","activeCharacters":["cal-mercer","yuuna","maeve-osullivan","yuura","lockhart","mcgonagall"]}
```

Harry banked sharply down into the narrow wooden trench circling under the spectator stands.

Half the lower Gryffindor row leaned over the dripping rail, watching oak beams splinter inches behind Harry's broom while Draco chased him grinning from two lengths back.

**Cal Mercer:** "He went down under the stands! What's he trying to do, shake it off on the posts?"

**Yuuna:** "Look behind him! Malfoy followed him straight down the gap!"

**Maeve:** "Careful, Harry! Those cross-beams sit barely six feet above the dirt!"

Below their boots, scarlet and emerald cloaks streaked furiously between wooden posts as the rogue iron ball smashed planks into splinters inches behind Harry's heels.

```fablefold-diagram
{
  "title": "Quidditch Match Trench Incident",
  "caption": "Path of the rogue Bludger chase on November 7 before Gilderoy Lockhart reached the turf.",
  "kind": "tactical",
  "nodes": [
    {
      "id": "gryffindor-rail",
      "label": "Gryffindor Stand",
      "x": 20,
      "y": 24,
      "kind": "Spectators",
      "detail": "Yuuna, Cal Mercer, Maeve, and Yuura watch overhead as splinters fly below the planks."
    },
    {
      "id": "trench-run",
      "label": "Lower Wooden Trench",
      "x": 45,
      "y": 54,
      "kind": "Hazard",
      "detail": "Harry weaves past thick support beams while the Bludger shatters heavy timber behind him."
    },
    {
      "id": "slytherin-tail",
      "label": "Malfoy Pursuit",
      "x": 26,
      "y": 76,
      "kind": "Opponent",
      "detail": "Draco chases Harry along the trench mocking him, missing the Snitch hovering beside his ear."
    },
    {
      "id": "wet-midfield",
      "label": "Muddy Midfield",
      "x": 80,
      "y": 50,
      "kind": "Impact",
      "detail": "The Bludger shatters Harry's right arm before he catches the Snitch; Lockhart vanishes the bones."
    }
  ],
  "links": [
    { "from": "gryffindor-rail", "to": "trench-run", "label": "Direct sightline", "dashed": true },
    { "from": "trench-run", "to": "wet-midfield", "label": "High climb" },
    { "from": "slytherin-tail", "to": "wet-midfield", "label": "Delayed turn", "dashed": true }
  ]
}
```

**Yuura:** "Watch that corner beam! Oh no, Harry's broom tail grazed the brace!"

**Yuuna:** "Pull up, Potter! Climb out over the grass before you run out of track!"

**Cal Mercer:** "He climbed back out! Look at Malfoy grinning instead of watching the sky!"

**Yuuna:** "Wait, did Malfoy's broom clip the cross-bar?! Look at him skidding sideways into the trench mud!"

**Maeve:** "Forget Malfoy, Harry spotted something! Look at his hand!"

Seconds later, Harry shot cleanly back up out of the wooden trench into pouring rain. Malfoy laughed too long behind him, completely missing the tiny gleaming Golden Snitch fluttering three inches past his own left ear until Harry dove past him and stretched out his right arm.

*The rogue iron Bludger streaked sideways through the rain and smashed squarely into Harry's extended right elbow with a dull, sickening crack.*

**Yuuna:** "No!"

**Cal Mercer:** "His arm snapped clean!"

Harry cried out yet stayed upright long enough to grab the Golden Snitch with his left fist before slamming into mud.

**Lee Jordan:** "Harry Potter has caught the Snitch! Gryffindor wins!"

**Maeve:** "Did we win? Wait, why isn't he standing up?!"

**Yuura:** "Fred and George barely got that crazy ball back in the crate! Look at his elbow!"

Teachers hurried out across the wet turf. Striding ahead of Madam Pomfrey came Gilderoy Lockhart in soaked turquoise robes, flashing bright teeth.

**Lockhart:** "Stand back, everyone! Never fear, Harry, a simple fracture is child's play for me! Watch closely!"

Up at the wet fence, Yuuna cupped both hands round her mouth and roared down across the mud.

**Yuuna:** "Don't let that peacock touch his sleeve! Wood, pull him back!"

Her shout drowned completely under roaring wind. Lockhart spun his wand with a crisp flourish, planted one boot squarely in a puddle, and spoke confidently.

**Lockhart:** "Brackium Emendo!"

A soft blue pop flashed over Harry's sleeve. Harry breathed out in relief, then stared blankly as his entire right arm bent sideways like a boneless rubber glove.

**Maeve:** "Did he just vanish every bone in Harry's arm?!"

**Cal Mercer:** "Look how it flops! Even Professor McGonagall looks ready to hex him!"

**Yuuna:** "Not a single spell works right when that idiot waves a wand! Wait till Madam Pomfrey sees what he did!"

**Professor McGonagall:** "Out of the way, Lockhart! Straight to the Hospital Wing, Potter, right this minute!"

**Madam Hooch:** "Somebody locked a nasty jinx onto that iron ball! Fred, George, get that crate bolted before it breaks out again!"

Across the wet oval, Yuuri pressed cold hands to her cheeks beside Oliver Finch while Yuusha set her damp drum spoons carefully inside her poncho pocket.

**Oliver:** "Poor Potter. Getting slammed by an iron ball is rotten enough without losing your bones in the mud afterward."

**Yuusha:** "Did you see his arm bend backwards like wet wool? Even Lockhart looked scared for half a second when everyone groaned."

**Yuuri:** "Come on, Oliver, Sasha. Let's get indoors before everyone freezes. Madam Pomfrey is going to have her hands full tonight."

---

### Saturday Night, November 7, 1992, Greenhouse Three to Hospital Wing

```fablefold-scene
{"mood":"night","atmosphere":"fog","tension":0,"label":"Evening in the Hospital Wing","effect":"none","locationId":"greenhouse-three","activeCharacters":["sprout","yuuri","tamsin-abbott-crane","pomfrey","mcgonagall","dumbledore"]}
```

By nine o'clock Saturday night, rain still tapped steadily across Greenhouse Three's misty glass roof, filling the warm bench room with sweet scents of crushed willow bark, damp moss, and clean potting soil. Yuuri sealed two grey stoneware jars with waxed cloth lids and laid them inside a covered wicker basket while Professor Sprout wiped rich dirt off her patched leather gloves.

**Professor Sprout:** "That fresh willow-bark salve soothes sore flying wrists nicely, Yuuri. Warm hands make all the difference when blending winter bark, dear. Take it straight up to Madam Pomfrey before curfew bells ring."

**Yuuri:** "Yes, Professor Sprout. Should I bring the empty glass pots back down?"

**Professor Sprout:** "Fetch them back tonight if Poppy has them washed already. Take Tamsin with you up the main stairs. No walking dark halls alone after dusk."

**Tamsin:** "Ready, Riri! Let's take the dry covered bridge so our wool doesn't soak through again."

Both girls hurried up through the quiet stairwells without lingering once. Outside the tall white-framed doors of the Hospital Wing, warm candle glow spilled softly through frosted glass while Tamsin paused beside a low wooden bench.

**Tamsin:** "I'll wait right here, Riri. Madam Pomfrey glares if two muddy boots track rainwater near her clean sheets. Knock softly."

**Yuuri:** "Only two minutes, Tamsin."

Yuuri stepped quietly inside the soap-scented ward. Under low oil lamps, crisp white iron beds stood in two silent rows. Near the far end, drawn linen curtains hid Harry's miserable low groans beside a tall glass bottle of Skele-Gro, while Madam Pomfrey bustled sharply behind the screens.

**Madam Pomfrey:** "Hold still, Mr. Potter, and drink the next cup slowly! Thirty-three bones to regrow overnight because that fool waved a wand over a clean break! Honestly, Sprout has more healing sense in her gardening trowel!"

Madam Pomfrey swept briskly out around the white screen holding a steaming pewter cup, stopping kindly when she saw Yuuri standing neatly by the entrance bench.

**Madam Pomfrey:** "Ah, thank goodness, Miss Yuuri. Fresh willow-bark salve from Pomona?"

**Yuuri:** "Yes, ma'am. Professor Sprout sealed both jars warm ten minutes ago."

**Madam Pomfrey:** "Splendid girl. Set the basket beside the linen trolley and wait one quick moment while I grab the empty pots off my sink shelf."

Madam Pomfrey vanished behind her dispensary door. Yuuri set the basket down next to the tall stacked trolley of white towels.

Then the heavy oak outer doors swung wide with a sharp bang.

Startled by urgent footsteps, Yuuri stepped half a pace behind the tall linen trolley, holding her breath out of the narrow aisle.

*Through a gap between folded white sheets, Yuuri saw Headmaster Dumbledore and Professor McGonagall carrying a terribly small, stiff boy between them.*

In the lamplight, she recognized first-year Colin Creevey. His wide eyes stared upward without blinking, and both frozen hands locked tight in front of his chest clutching a black Muggle camera by its dangling strap.

**Madam Pomfrey:** "Oh, good heavens! Another one?"

**Professor McGonagall:** "We found him on the stairs. Look at his strap, Albus. The plastic case feels scorched."

Yuuri pressed both trembling hands over her mouth behind the trolley. Gently, Dumbledore pried open the back latch of Colin's little camera.

*A thin puff of black melted-plastic smoke drifted into the lamplight and vanished.*

**Professor McGonagall:** "Melted solid inside. How could this happen under our noses, Albus?"

**Dumbledore:** "The Chamber truly has been opened again, Minerva. There can be no further doubt."

**Professor McGonagall:** "By whom? Surely no student inside these walls..."

**Dumbledore:** "Before guessing who opened the door, we must learn how something enters these corridors unseen. Put him straight to bed, Poppy."

Dumbledore turned quietly back toward the doors while Madam Pomfrey pulled white screens around Colin's stiff shape. The moment Pomfrey stepped back into her dispensary, Yuuri grabbed the two empty jars off the sideboard and slipped silently out the far latch.

Outside on the bench, Tamsin jumped up instantly at the sight of Yuuri's white face.

**Tamsin:** "Yuuri? Blimey, you look like you saw a ghost! Did Pomfrey yell at you?"

**Yuuri:** "Walk fast, Tamsin. Please. Just straight back down to the barrels."

**Tamsin:** "What happened in there? You're shaking!"

**Yuuri:** "Not in the hallway. Please just don't let go of my sleeve until we get downstairs."

---

### Sunday Morning, November 8, 1992, Hufflepuff Basement

```fablefold-scene
{"mood":"dawn","atmosphere":"sparkles","tension":0,"label":"Morning Panic Beside the Hearth","effect":"none","locationId":"hufflepuff-basement","activeCharacters":["yuusha","oliver-finch","yuuri","yuunagi","tamsin-abbott-crane"]}
```

By nine o'clock Sunday morning, gray rain finally eased outside the Hufflepuff cellar windows, yet word of Colin Creevey's attack raced across every breakfast table within minutes.

Near the round oak door, Hannah Abbott and Ernie Macmillan watched Professor Sprout pin a crisp warning onto the cork board.

```fablefold-document
{
  "title": "Hufflepuff House Safety Notice",
  "subtitle": "Posted by Professor Pomona Sprout, Head of House",
  "seal": "Badger Crest",
  "date": "Sunday, November 8, 1992",
  "lines": [
    "Effective immediately, no student may walk castle corridors alone after dusk or linger near unlit upper landings.",
    "Travel between common room, library, and classrooms in groups of three or more whenever possible.",
    "Report any unusual sounds, blocked drains, or stray wet tracks straight to a Prefect or Head of House."
  ]
}
```

Beside the yellow hearth rug, Yuuri sat curled beside Yuunagi holding warm chamomile tea while Oliver Finch and a strangely silent Yuusha listened closely across the bench.

**Yuusha:** "First Filch's cat, and now a little eleven-year-old kid who barely reaches my shoulder. Nobody plays a Halloween prank twice like that."

**Oliver:** "Creevey's Muggle-born too, isn't he? Always carrying that black camera around after Potter."

**Yuuri:** "Yes. The plastic film inside melted completely black."

Yuunagi glanced gently sideways at her younger sister's pale cheek, keeping her voice calm and low so the nervous crowd by the noticeboard wouldn't eavesdrop.

**Yuunagi:** "Tell Oliver and Sasha softly what you saw upstairs last night, Riri-chan. Keeping it bottled up won't stop your hands from shaking."

Yuuri swallowed carefully over the warm chamomile rim, looking down into her mug before speaking.

**Yuuri:** "He couldn't blink, Oliver. His fingers stayed locked onto that melted camera strap while black smoke came out of the film."

**Oliver:** "Did Dumbledore say how long it takes to revive him?"

**Yuuri:** "No, Oliver. Only that nobody knows how something is sneaking around inside the castle walls."

**Yuusha:** "And Potter was right down at the end of the ward too?"

**Yuuri:** "Behind a screen drinking Skele-Gro. He never saw them bring Colin in."

Tamsin set a warm plate of buttered scones gently onto Yuuri's knee.

**Tamsin:** "Eat half a scone, Riri. Your hands are still ice cold. And wait till you hear what Hannah saw by the library steps before breakfast: Ron Weasley and Hermione Granger whispering like they barely slept either."

**Yuunagi:** "Listen to Tamsin. Nobody walks up to the library or greenhouses alone this month, understand? Not even for one forgotten quill."

**Oliver:** "What about Potions tomorrow down in the dungeons? Those halls get darker than anywhere else."

**Yuunagi:** "Then we wait at the barrels and walk down in a tight group together, Oliver. Every single time."

**Yuuri:** "Should I tell Yuuka and Yuuna what happened before lunch, Nagi-chan? Nana-chan hates feeling left in the dark when something scares us."

**Yuunagi:** "Walk up to the Entrance Hall with me before noon and tell Yuuka softly, Riri-chan. She'll keep all thirteen of us watching the hallways together."

**Yuusha:** "Wait till Kaa-chan and Nana-chan hear about Colin at lunch. Nobody's sleeping easy with a creature freezing little first-years inside stone walls."

Yuunagi laid one warm palm steadily across Yuuri's cold knuckles as quiet settled around the yellow hearth. Outside the sunny grass windows, steam lifted lightly off wet turf while students stayed closer to the fire than they had since September.
