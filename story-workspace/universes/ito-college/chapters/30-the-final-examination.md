# Chapter 30: The Final Examination

### Mid May Afternoon, Ardhana Embedded Systems Research Lab

```fablefold-scene
{"mood": "tension", "label": "Twenty Minutes Before Sign-Off", "effect": "none"}
```

At one thirty-five on a humid Thursday afternoon, the overhead ceiling vents of the Ardhana Embedded Systems Research Lab rattled unevenly against dry heat while a single yellow bench lamp glared straight down onto Bench 1.

Twenty-five minutes remained before Pak Baskara and Professor Gunawan walked through the frosted glass door for the final Computer Engineering hardware capstone evaluation.

Langley stood rigid beside the green oscilloscope screen wearing a faded dark gray work shirt pushed past her elbows, two fingers braced lightly against the edge of her bench notebook while Mei-Ling Tan held a yellow probe tip rock-steady on pin four of their automotive CAN-bus reliability board.

For six straight days, both seniors had logged twelve-hour bench shifts verifying thermal cycle tolerances across four hundred runs. Yesterday at five, everything had run flat and spotless. Five minutes ago, switching on the secondary chamber cooling fan for final warm-up had blown their clean numbers straight sideways.

**Mei-Ling:** "There it goes again, Verina. The instant that auxiliary fan relay pulls current, bus clock skew jumps from zero-point-six microseconds straight up to fourteen, and frames seventeen through twenty-two drop off the log completely."

Langley squinted sharply at the dancing jagged green waveform stretching across the oscilloscope display. Her eyes felt gritty from four hours of sleep, and a stale cardboard cup of black coffee sat cold beside her soldering iron stand.

**Langley:** "Software polling didn't change since Tuesday, Tan. Look at the baseline spike right before packet seventeen drops. Every single miss lines up cleanly with the cooling fan motor kick-in."

**Mei-Ling:** "Ground bounce across the test harness?"

**Langley:** "Either ground bounce or a noisy regulator return path pulling voltage down when the fan starts. Don't guess, check supply ripple on the five-volt rail right now before we burn ten minutes chasing phantom firmware bugs."

Mei-Ling shifted her red probe cleanly across the voltage regulator pin while Langley leaned low over the warm aluminum rig, rolling two dial clicks left on the scope until the trace snapped sharp into high-frequency view.

A ragged sawtooth dip jumped straight off the screen every three seconds.

**Langley:** "Found it. Look at that two-hundred-millivolt sag on the five-volt bus. When Dito borrowed the shared bench power supply Tuesday morning, somebody swapped back a skinny unshielded return jumper instead of our heavy copper return strap."

**Mei-Ling:** "Wait, check the capacitor leg beside regulator two as well. See that dull gray ring around the solder pad? Vibration from the thermal fan cracked the joint half loose."

Langley checked her wristwatch cleanly once. One forty-three. Seventeen minutes remained until two o'clock sharp, and Pak Baskara never allowed late starts once exam schedules posted on the department door.

Panic didn't make solder flow cleaner. Letting out one steady breath, Langley flipped the main rig power toggle cleanly off, reached for her flush wire cutters, and glanced calmly across the anti-static mat at Mei-Ling.

**Langley:** "Grab a fresh low-ESR electrolytic capacitor from bin four and hold the braided copper strap ready with tweezers. I'm clearing the cracked solder pad cleanly first."

**Mei-Ling:** "Iron tip's already at three hundred fifty degrees. Say when."

Langley wicked away the dull gray solder smoothly using braided copper desoldering tape, seated the replacement capacitor cleanly through the bright through-holes, and touched the iron tip smoothly against both pads until shiny twin fillets formed without a single bridge.

Halfway through soldering the braided copper ground strap straight from the regulator tab onto the aluminum chassis star-ground screw, the hot brass barrel brushed briefly across the side of her left thumb knuckle.

Langley hissed quietly once through clenched teeth without flinching or letting the braided wire slip out of place until the tin cooled solid silver.

**Mei-Ling:** "Thumb okay, Ley-chan?"

**Langley:** "Tiny blister, nothing melted that counts. Cool water after Pak Baskara signs off. Check continuity from regulator pin three to chassis ground right now."

Mei-Ling tapped both probes cleanly across the gleaming solder bridge. The multimeter emitted one crisp, unbroken beep.

**Mei-Ling:** "Zero-point-zero-two ohms. Flip power back on and trigger the thermal fan relay manually."

Langley pressed the rocker switch back onto green, tapped the fan relay override, and held her breath while the noisy chamber blower spun loudly up to full speed beside the bench.

On the green oscilloscope screen, the jagged sawtooth voltage ripple vanished instantly into a razor-flat horizontal line. Packet counter logged forty frames, eighty frames, one hundred sixty, two hundred consecutive test cycles with clock skew holding steady at zero-point-six microseconds and zero dropped packets.

**Mei-Ling:** "One fifty-seven on the wall clock, Verina. Two hundred clean cycles and zero frame loss under peak fan draw."

Langley set her wire cutters gently back into the tray, tore off a narrow strip of blue paper tape to wrap lightly over her stinging red thumb knuckle, and wiped dark rosin smoke neatly off the aluminum board housing just as footsteps echoed cleanly outside the lab corridor.

At exactly two o'clock, Pak Baskara pushed open the glass lab door beside Professor Gunawan, both carrying stiff blue graduation clearance folders and black fountain pens. Neither professor smiled warmly or praised them early.

For six full minutes, Pak Baskara leaned calmly over the oscilloscope screen watching live thermal cycles tick upward while Professor Gunawan scrolled silently through their automated stress logs. Finally, Pak Baskara lifted a small pocket magnifying glass and bent low over regulator two.

**Pak Baskara:** "Fresh copper ground strap tied straight to the star screw, new bypass capacitor, and blue tape wrapped around your thumb knuckle, Langley. What failed at one-thirty?"

**Langley:** "Voltage sag from a thin harness return wire coupled with a heat-fatigued regulator joint whenever the auxiliary fan motor kicked on, Pak Baskara. Software timers were fine, so we rebuilt the physical return path and replaced the cracked joint."

**Pak Baskara:** "Smart call fixing hardware noise at the bench instead of burying packet timeouts inside sloppy firmware retry loops. Two hundred cycles hold solid, Professor?"

**Professor Gunawan:** "Flat within specification limits across all four test temperatures. Both theoretical write-ups cleared Tuesday without revision holds."

Pak Baskara slid his magnifying glass neatly back inside his shirt pocket, uncapped his black fountain pen, and signed both stiff blue Computer Engineering capstone clearance forms with crisp, deliberate strokes before handing them cleanly across the anti-static mat.

**Pak Baskara:** "Solid field engineering under clock pressure. Go run cold water over that thumb, both of you, and send your final bound copies up to the registrar before five Friday."

Once the frosted glass door clicked softly shut behind both professors, Mei-Ling sagged slowly sideways onto her metal stool and stared silently at her signed blue clearance sheet until a quiet, exhausted laugh escaped her throat.

**Mei-Ling:** "We actually made it, Verina. No more thermal chamber runs. Next time I touch a four-hundred-cycle board, it sits inside a Jurong factory lab."

**Langley:** "Go buy cold grass jelly tea downstairs first, Tan. My hands feel like coffee grounds and lead solder, and I still owe Room four-oh-two two hours of sleep."

```fablefold-diagram
{
  "title": "CAN-Bus Clock-Glitch Field Recovery (1:35 PM to 2:00 PM)",
  "caption": "Tap each diagnostic step to follow Langley and Mei-Ling's pre-defense hardware fix.",
  "kind": "flow",
  "nodes": [
    { "id": "symptom", "label": "1:35 PM: Frame Drop", "x": 14, "y": 42, "detail": "Aux cooling fan kicks on; clock skew spikes to 14 microseconds and drops packets 17-22." },
    { "id": "probe", "label": "1:40 PM: Rail Probe", "x": 36, "y": 24, "detail": "Scope isolates 200mV sag on 5V rail plus a cracked regulator capacitor solder joint." },
    { "id": "rework", "label": "1:48 PM: Hardware Fix", "x": 62, "y": 68, "detail": "Re-solder bypass cap and add braided copper strap to star ground (minor thumb burn)." },
    { "id": "signoff", "label": "2:00 PM: Clean Pass", "x": 86, "y": 38, "detail": "200 thermal fan cycles pass at 0.6 us skew; Pak Baskara signs graduation clearance." }
  ],
  "links": [
    { "from": "symptom", "to": "probe", "label": "Scope Trace" },
    { "from": "probe", "to": "rework", "label": "Steady Benchwork" },
    { "from": "rework", "to": "signoff", "label": "Verified Live" }
  ]
}
```

---

### Next Morning, Digital Media Studio 2B

```fablefold-scene
{"mood": "interior", "label": "Hard Questions Under Critique Glass", "effect": "none"}
```

By eight forty-five Friday morning, thin gray sunlight filtered quietly through Studio 2B's high skylight panes onto four exhausted Digital Media seniors standing shoulder to shoulder in the narrow concrete hallway outside Critique Room One.

Axel shifted his weight gently from one sore foot to the other wearing a pressed pale-blue dress shirt and dark slacks, cradling his thick printed senior thesis binder tightly against his chest while three black-eyed circles showed clearly beneath Bagas, Fajar, and Tania's eyes.

**Bagas:** "Okay, honest question before Doctor Hadi unlocks that glass door. Did anybody actually sleep past three AM, or are we all surviving purely on sesame buns and sheer stubbornness?"

**Tania:** "Stop fidgeting, Bagas, your left shirt collar flipped straight up again like a paper airplane. Hold still two seconds."

Tania stepped forward calmly in her neat charcoal blazer and smoothed Bagas's collar flat with two damp fingertips while Fajar quietly popped two peppermint tablets and passed the tin around without speaking.

**Fajar:** "Audio demo laptop sits plugged into battery backup already, offline street transcript index verified twice at seven-thirty, and Bagas's cracked backup phone holds eighty-six percent charge. Everything breaks smoothly today or it doesn't break at all."

**Axel:** "We didn't fake a single screen in eight months, guys. Walk inside, keep answers simple, and don't over-promise if Pak Danang asks tough archive maintenance questions."

At nine sharp, the tall frosted glass door swung smoothly open. Doctor Hadi Pranoto gestured calmly toward the four chairs facing his long pine review table, seated directly beside visiting archival media examiner Pak Danang, a sharp-eyed Jakarta heritage curator wearing thin wire-framed glasses and holding a clipped stack of rubric sheets.

For twenty-five minutes, Axel, Tania, Bagas, and Fajar walked through their senior capstone project, Ardhana Living Street Archive, cleanly playing Pak Harun's 1998 flood-night audio snippet alongside the north-gate guitar luthier's workshop memories while switching effortlessly between Javanese and Indonesian scrolling captions on Bagas's budget smartphone build.

Nobody stumbled on cue, and Tania's clean visual layout drew a brief appreciative nod from Pak Danang when she pulled up the neighborhood timeline scrubber.

Yet the instant Axel finished his closing screen transition, neither Doctor Hadi nor Pak Danang leaned back with easy smiles.

**Pak Danang:** "Your interface craft and oral pacing hold up genuinely well, team. Still, let me challenge the hardest assumption on page forty-one of your binder. Student capstone servers die inside eighteen months once seniors graduate and free lab credits expire. What happens to Pak Harun's neighborhood recordings two years from now when nobody sits in Studio Two-B anymore?"

Silence tightened instantly across the bright wooden table. Four years earlier, Axel might have panicked and scrambled to invent an ambitious five-year campus club handover pledge he had no power to guarantee.

Instead, Axel glanced briefly at Tania and Fajar, pulled open his backup terminal tab cleanly without rushing, and clicked straight into the lightweight export package he and Bagas had stayed up until three in the morning packaging properly.

**Axel:** "Fair challenge, Pak Danang. We stopped assuming municipal servers stay funded forever back in March. Right here under export mode is a completely static offline HTML and audio bundle totaling four hundred eighty megabytes. Any neighborhood library PC, flash drive, or static school archive reads every audio track and transcript cleanly without running a backend database or needing monthly server rent."

Pak Danang leaned slightly forward, scanning the neat folder tree and checksum manifest on Axel's monitor while Doctor Hadi watched Axel's quiet, unpolished posture without prompting him once.

**Doctor Hadi:** "Good engineering instinct on the static bundle, Axel. Now answer the second hard question honestly. Did Pak Harun's grandson and the Jalan Kenanga guitar shop owner explicitly consent to downloadable open audio clips, or only in-booth playback? Remember privacy cuts both ways when recording ordinary working families."

**Fajar:** "We actually ran into that exact split in February, Doctor Hadi. Pak Harun's family checked Tier One public listening and school archive export cleanly on their signed sheet. Meanwhile, Ibu Mina at the corner herbal stall asked for in-library playback only without bulk downloads, so Bagas flagged her clip metadata under non-export mode right inside our release table."

**Bagas:** "And if anyone triggers the offline community flash-drive builder, Ibu Mina's track excludes automatically unless she signs an updated release with the campus archive desk next semester."

Pak Danang looked steadily across all four tired faces: Bagas holding his cracked test phone cleanly, Fajar coiled quietly beside his audio interface, Tania sitting tall beside her typography sheets, and Axel resting two calm palms flat beside his red-marked thesis binder.

For ten long seconds, only the scratch of Doctor Hadi's ink pen sliding down four separate rubric columns broke the quiet room. Finally, Doctor Hadi clicked his pen cap cleanly shut and lifted his eyes with genuine, unhurried pride.

**Doctor Hadi:** "Real civic design isn't flashy agency slides, Axel, Tania, Bagas, Fajar. It's remembering Ibu Mina's privacy box and building static fallback folders at three in the morning when nobody is clapping yet. Clean defense across all four roles. Sign-off approved with distinction."

**Pak Danang:** "Send me a copy of that dual-tier oral consent template for our Jakarta community archive workshop next month, Axel. Well earned, all four of you."

Five minutes later, the moment the frosted glass door clicked quietly behind them out in the empty east wing corridor, all four seniors dropped straight down onto the cool tiled floor leaning shoulder to shoulder against the concrete wall, letting out four long breathless groans that turned quickly into helpless tired laughter.

**Bagas:** "Okay, someone confirm Pak Danang actually praised our static bundle and didn't kick us back into June summer revisions, because my brain stopped parsing nouns ten minutes ago."

**Tania:** "Signed and stamped, Bagas. We are officially done presenting inside Studio Two-B forever."

**Fajar:** "Never deleting that cracked phone's test playlist either. Come on, Axel, my stomach thinks morning started four hours ago. Let's grab hot noodle soup outside before your afternoon library check."

As Axel pushed himself slowly back onto his feet clutching his stamped blue thesis folder, his phone buzzed gently in his trouser pocket with one short text from Nadia waiting outside Humanities: *Stats committee signed off cleanly! Half alive, starving, proud of you already. See you at five?*

Axel exhaled slowly, smiling softly down at the tiny glass screen while Bagas tossed an arm loudly across his shoulders down the bright stairwell.

---

### Same Afternoon, Science Wing Seminar Room & Canteen

```fablefold-scene
{"mood": "day", "label": "Quiet Certainty Over Chalk Dust", "effect": "none"}
```

By one-thirty that afternoon, warm tropical sun poured steadily across the broad concrete walkway of the Engineering & Science Wing while cicadas hummed lazily in the tall acacia trees outside Information Systems Seminar Room Two.

Inside the cool, lightly air-conditioned room, Yuuko stood calmly beside a tidy digital slide display wearing a crisp cream cardigan over dark pleated trousers, answering her third consecutive database-recovery question from a sharp-eyed Information Systems lecturer without once rushing into rapid-fire defensive jargon.

When the senior examiner challenged whether her distributed query cache risked returning stale inventory readings during campus power spikes, Yuuko didn't panic or treat the room like a glitchy network diagram needing frantic rescue. She calmly pulled up slide fourteen, traced the three-second write-ahead verification log step by step, acknowledged the exact tiny window where manual operator override took priority, and earned two clean approval signatures at two-fifteen sharp.

Ten minutes later, rather than lingering outside in the noisy IS hallway comparing scores, Yuuko tucked her signed pink clearance slip neatly inside her binder and hurried quietly up two flights of concrete stairs to Mathematics Seminar Room 3B.

Slipping silently through the rear door onto an empty wooden chair near the back wall, she watched Nathaniel "Nathan" Kusuma standing calm and slender at the wide green chalkboard in a slightly rumpled white shirt dusted pale white across his left sleeve cuff.

Chalk lines of clean stochastic queuing proofs filled nearly every inch of slate behind his shoulders. Watching him pause calmly when the senior Mathematics chair interrupted mid-theorem, lift his glasses slightly up his nose, and derive the boundary condition from scratch in four neat lines without blinking made something warm and surprisingly quiet settle inside Yuuko's chest.

When the Mathematics committee nodded politely at three-oh-five and stamped Nathan's final thesis cover sheet clean, Yuuko didn't jump up waving from the back row. She waited peacefully on the shaded concrete bench outside the Science Wing canteen until Nathan stepped through the heavy swinging glass doors carrying his worn satchel and wiping pale chalk smudges off his knuckles with a damp napkin.

Seeing her sitting calmly under the acacia shade holding two iced cups of unsweetened jasmine tea immediately erased half the gray exhaustion around Nathan's dark eyes.

**Nathan:** "Wait, how long were you sitting at the back of three-B without coughing once, Ko-chan? Almost dropped my chalk piece when I turned around after theorem four and spotted your green binder."

**Yuuko:** "Caught the last twenty minutes of your boundary proof, Nathan. Even without following half your measure-theory notation, watching you silence Professor Santoso with four neat chalk lines felt way better than any movie."

Nathan sat slowly down beside her on the warm concrete bench, leaning his tired shoulders calmly back against the brick pillar as he accepted one cold tea cup cleanly.

**Nathan:** "Three hours of sleep last night, zero leftover brain cells for probability jokes today, Yuuko. Wait, how did your own Information Systems defense wrap at two?"

**Yuuko:** "Cleared cleanly without revisions. Professor Hartono grilled my cache staleness window for ten solid minutes, and for once I didn't try over-explaining every single edge case until everyone's eyes glazed over. Just gave him the plain engineering answer and stopped talking."

Nathan turned his head slowly sideways along the pillar, letting a quiet, completely unforced smile soften his tired face while breeze stirred dry yellow acacia blossoms across their sneakers.

**Nathan:** "Look at us. Two literal overthinkers graduating without turning our final thesis panels into math-diagram panic attacks."

Instead of pulling out a pocket checklist to organize when he should sleep, eat protein, or pack Room 410 boxes, Yuuko simply slid her small silver tin of spicy ginger candies cleanly across the concrete bench between their knees and bumped her shoulder lightly against his chalk-dusted sleeve.

**Yuuko:** "Eat two ginger candies, finish your cold tea, and skip checking Jakarta apartment listings until Sunday afternoon. Today counts exclusively for surviving May exams."

**Nathan:** "Zero apartment spreadsheets until Sunday. Best math rule you ever proposed, Ko-chan."

---

### Late May Afternoon, Mechanical Bay 1, Registrar & Floor 4 Kitchen

```fablefold-scene
{"mood": "sunset", "label": "When the Signatures Dry", "effect": "glow"}
```

Four days later, by four o'clock on the final Friday afternoon of May, late golden sunlight slanted through the tall arched windows of Main Academic Hall as the last waves of exhausted seniors queued quietly along the timber counter of the University Registrar Office holding thick stamped clearance packets.

Earlier at one-thirty over in Mechanical Engineering Bay 1, Yuuna had completed her final drivetrain tolerance inspection beside Dito Kurniawan and Raka Mahendra, wiping orange citrus soap up to her elbows one last time before dropping her battered steel locker key cleanly onto Raka's gloved palm so next year's sophomore crew took over clean benches.

Now, standing near the wide sunlit courtyard outside Main Academic Hall clutching her stamped emerald Mechanical Engineering clearance slip, Yuuna watched her siblings and friends trickle slowly down the wide stone staircase looking bruised around the eyes, carrying ink-smudged fingers, and grinning faintly like marathon runners crossing chalk tape.

Yuusei stepped down the lower steps beside Farhan Rizky, carrying neither radio nor color-coded clipboard anywhere near her navy tote, just a plain warm thermos of barley tea and her freshly bound Industrial clinic replenishment thesis stamped cleanly across the cover.

**Yuuna:** "Look at Sei-chan walking out of final thesis clearance before five o'clock without shaking once! Somebody check her pulse before Raka arrives."

**Yuusei:** "Steady sixty-eight beats per minute, Nana-chan. Farhan's event-management defense cleared at eleven, my clinic simulation passed clean at two, and neither of us is setting an alarm clock before nine tomorrow morning."

**Farhan:** "Wait until you hear what Yuuri did over at Humanities at noon, Yuuna. Ibu Ratna's entire clinical panel barely asked three follow-up questions before stamping her bound thesis cover clean, and Arga stood waiting outside holding two fresh warm mango pastries."

Walking smoothly down the adjacent stone ramp came Yuume and Reza Prakoso balancing thick crimson PKPA bar-prep study folders on top of their clean Law clearance cards, closely followed by Yuumi carrying Adrian's scuffed camera strap draped comfortably around her wrist and Yuunagi walking calmly beside Satria Nugraha, who carried two small potted rosemary cuttings saved from the closed greenhouse bench.

**Yuume:** "Don't celebrate past five-thirty yet, everyone. Bar drill mock two still waits Monday afternoon, even if university exams officially died ten minutes ago."

**Reza:** "Let your shoulders drop for one evening, Me-chan. Even your red spiral ledger says tuition debt cleared zero today."

Near the limestone archway ten yards behind them, Yuurei walked quietly down the steps beside Leon Wijaya, wearing neither stiff blazer armor nor polite three-foot distance as she tucked her signed International Relations clearance slip neatly inside her cream leather bag and laughed softly at something Leon muttered low near her ear.

**Raka:** "Hey, look at all those stamped blue and green folders. Did anybody see Yuuki and Kenji come out of Computer Science Wing yet?"

**Axel:** "Kenji texted ten minutes ago saying Rainstep v1.0 cleared full project grading with an A, and Yuuki went straight back to Room four-oh-seven without stopping to celebrate."

**Yuura:** "Wait, is Kii-chan crying or packing?"

**Bima:** "Knowing Yuuki? Face-down on her mattress without taking her shoes off yet."

```fablefold-document
{
  "title": "Ito College Class of 2030: Registrar Clearance Summary",
  "subtitle": "Office of Academic Records | Late May Final Week",
  "date": "May 24, 2030",
  "lines": [
    "Computer Engineering (Langley & Mei-Ling): CAN-bus reliability capstone signed by Pak Baskara.",
    "Digital Media (Axel, Bagas, Fajar & Tania): Ardhana Living Street Archive cleared with distinction.",
    "Information Systems & Math (Yuuko & Nathan): Distributed fault-tolerance & stochastic theorems approved.",
    "Engineering, Law, Sciences & Arts (Yuuna, Yuusei, Yuume, Yuuri, Yuumi, Yuura, Yuusha, Yuurei, Yuunagi): All faculty stamps cleared.",
    "Computer Science (Yuuki & Kenji): Rainstep v1.0 final build graded; student sleeping in Room 407."
  ]
}
```

By eight-thirty that evening, warm amber light spilled softly across the broad wooden table inside Angsana Tower Floor 4's common kitchen. Nobody had hung plastic banners or popped dramatic sparkling cider corks. Most doors stood propped loosely ajar by heavy shoeboxes, and half the household wore faded college tees, soft cotton shorts, and tired eyes.

On the stove burner, Yuuka ladled steaming bowls of clear ginger-chicken noodle soup sprinkled generously with crispy fried shallots while Yuura stacked warm paper napkins and Yuumi set out sliced sweet papaya. Down the hall in Room 407, Yuuki truly had fallen dead asleep crosswise over her bare sheet wearing gray athletic socks until Yuuka quietly tugged her sneakers off and left cold mango juice beside her lamp.

Now eleven siblings and Langley sat comfortably crowded around the long table, some leaning elbows softly on bare wood and others propped gently on the window ledge watching city lights shimmer softly toward Ardhana's southern hills.

**Langley:** "Okay, official verdict after four years of Lab Group C, solder blisters, and Pak Baskara's magnifying glass. Never buying cheap unshielded jumper cables for the rest of my life."

**Axel:** "Pass the chili oil, Bagas. Wait, did Bagas and Fajar actually finish packing Room four-fourteen or did they abandon half their empty instant-noodle cups in the sink?"

**Bagas:** "Hey, four-fourteen is forty percent packed, Axel! Plus Tania, Clara, Dito, and Hendra promised to help me haul my broken fan downstairs before June tenth."

**Yuusha:** "Wait, stop talking about fans two hours after surviving finals! Look at Sei-chan eating warm chicken soup sitting down without checking her watch once. Honestly feels like witnessing an actual campus miracle."

**Yuusei:** "Hush, Sasha-chan. Next week my only schedule rule is sleeping until nine and helping Nagi-chan carry her balcony plants downstairs without breaking terracotta pots."

**Yuunagi:** "Two rosemary trays already go to Clara's sophomore cousin down on Floor Two anyway, Sei-chan. Less moving weight for June."

At nine-fifteen, Axel's phone chimed warmly beside his soup spoon with a short voice message notification. Smiling faintly, he quietly excused himself from the warm noisy table, slipped his rubber sandals on, and jogged two flights down the quiet stairwell to the narrow ground-floor banyan bench just outside Angsana Tower's glass lobby doors.

Sitting patiently beneath the warm yellow street lamp waiting on the damp stone bench sat Nadia Prameswari in a soft green oversized sweater, clutching a freshly bound navy-blue hardcover copy of her Clinical Psychology senior thesis neatly pressed against her lap.

Her silver thirty-five millimeter camera hung lightly around her neck, still holding that single unexposed frame thirty-six waiting inside the brass film advance dial.

Axel dropped quickly onto the stone bench right beside her, wrapping one steady arm warmly around her tired shoulders as she let her head rest heavily against his collarbone for five quiet seconds without speaking a single word.

**Axel:** "Hardcover binding looks real in the dark, Nad. How did Doctor Lestari and Ibu Ratna's final afternoon sign-off feel?"

**Nadia:** "Honestly? My hands shook slightly signing the last library archive release sheet at four-thirty, then Sinta bought me two cheap fried bananas outside Humanities and I sat on the curb laughing until my sides hurt. What about you? Did Studio Two-B survive Doctor Hadi's final file handoff?"

**Axel:** "All four static bundles uploaded cleanly before five, Bagas didn't crash a single server, and Pak Surya already checked off my library book clearance sheet. We don't owe Ito College another single exam paper ever again, Nadia."

Nadia lifted her head slightly in the soft amber street light, letting a tired, unmistakable grin break slowly across her face as she bumped her nose lightly against his cheek before glancing fondly up toward the warmly lit fourth-floor windows glowing high above Angsana's palm trees.

**Nadia:** "Weird thinking next time we walk onto South Courtyard in three weeks, we're wearing black commencement gowns instead of carrying spiral notebooks."

**Axel:** "Still saving frame thirty-six for graduation morning?"

**Nadia:** "Always saving thirty-six for June morning, four-oh-one. Go back upstairs and finish your warm soup before Yuuna steals the last chicken wing. Get real sleep tonight."

**Axel:** "Text me when you get back inside Melati three-oh-eight cleanly. Goodnight, Nadia."

Walking slowly back upstairs through the quiet warm stairwell of Angsana Tower toward the faint sound of laughter and clinking porcelain spoons spilling from Floor 4's kitchen, Axel felt four solid years of bruises, dead batteries, late coffee, and hard-won clearance stamps settle peacefully inside his chest.

Nothing had solved itself by magic, and every single signature had cost real sweat. Yet picturing his twelve sisters and Langley trading quiet tired smiles over ginger soup, Axel knew nobody had ever stood alone at the finish line.
