# Chapter 40: Thesis Ink and Coffee Rings

### Thursday Night, October 3, 2030, Central Library 4F

```fablefold-scene
{"mood":"night","atmosphere":"none","tension":0,"label":"Packet Traces Past Midnight","effect":"none","locationId":"central-library","activeCharacters":["yuuko","yuuki","langley","m09-shuhei"]}
```

Desk lamps cast pale circles across Central Library's fourth-floor study tables at midnight as Tachibana Yuuko stared at a frozen red progress bar on her laptop.

Four days before Monday's thesis interim review, her network simulation had crashed at eighty-seven percent for the third straight night. Red error lines filled her terminal beside paper coffee cups and battered printouts.

One bay over, Fujimoto Yuuki sat curled sideways in a wooden armchair wearing thick socks, tapping through unit tests with one hand while holding a half-eaten rice ball in the other.

**Yuuko:** "Memory overflow again," Yuuko muttered, catching her right hand halfway toward her nose. She pressed her fingers flat onto the table and exhaled. "Same buffer drop every time node forty-two switches queues."

Yuuki peered around the divider with heavy eyes, swallowed her bite of tuna rice ball, and nodded toward the stairs.

**Yuuki:** "Stop glaring at raw hex logs by yourself, Tachibana. Langley and Okada are still downstairs in the server closet clearing library backups."

**Yuuko:** "They spent all day on their own HCI latency charts," Yuuko said, rubbing her forehead. "It's already twelve-twenty. I hate dragging them up here."

**Yuuki:** "Verica hates unfinished socket bugs more than late nights," Yuuki said, sliding her feet into canvas sneakers. "Wait here and drink water. I'm grabbing canned coffee from the lobby anyway."

Ten minutes later, Langley Verica and Okada Shuhei came up the stairs behind Yuuki. Langley carried her silver-cat travel mug, while Shuhei balanced three cold cans of unsweetened tea against his arm.

**Langley:** "Heard node forty-two ate your thesis run again, Tachibana," Langley said, pulling a chair beside Yuuko's desk so their voices stayed low for the empty room. "Show us the crash log before your battery drops."

**Yuuko:** "Thanks for coming up," Yuuko said, scooting sideways to give them room instead of launching into a rushed speech about her queue design. "It freezes right when packet burst load doubles past three hundred cycles."

Shuhei sat on her other side, pushed his black sleeves past his wrists, and leaned toward the screen beside Langley.

Two years ago, Yuuko would have talked nonstop while anyone read her code, anxious to prove she understood every piece first. Tonight she kept her mouth shut, waited five full breaths, and watched how Langley and Shuhei worked together.

Langley scrolled three pages of trace logs with two fingers while Shuhei pointed once at line four-hundred-twelve. When Langley reached absently for her cold mug, her eyes still fixed on the cursor, Shuhei nudged his own unopened tea can an inch toward her right hand.

**Shuhei:** "Look at the cleanup flag inside the retry loop, Verica," Shuhei murmured at one-fifteen. "See the second release?"

**Langley:** "Yeah. The thread drops the pointer twice whenever a timeout hits during handoff," Langley answered, resting her chin on her knuckles. "Good catch, Okada. Fix line four-nineteen, Tachibana, and cap the retry limit before the queue forks."

**Yuuko:** "Got it," Yuuko whispered, typing the four-line edit steadily. "Running test batch one now."

While the progress bar crept past eighty-seven percent and held steady at ninety-one, Yuuki leaned against the bookcase beside Yuuko, watching the two people sitting under the single study lamp.

Shuhei rested one arm along the back of Langley's chair as he tracked the CPU graph over her shoulder. When Langley rubbed the back of her neck, Shuhei reached into his messenger bag, pulled out a disposable heat patch, and placed it beside her mouse pad.

**Shuhei:** "Shoulders looked tight before midnight, Verica," Shuhei murmured over the monitor hum. "Don't hunch through the whole test log."

**Langley:** "Yes, mom," Langley replied dryly, though there was no bite in it. She peeled the backing off the warm patch and pressed it neatly beneath her collar.

Across the desk, Yuuko's fingers paused over her trackpad. Down beside her arm, Yuuki's sleepy eyes widened slightly before shifting straight toward Yuuko with silent understanding.

Both stayed silent. Neither had questioned why two quiet engineering majors always finished library shifts at the exact same minute since April. Now, watching Shuhei's relaxed reach and Langley's easy reply, both women saw the same silent answer under the lamps.

At one-thirty, the terminal printed a clean green *Simulation Complete: Zero Dropped Frames*.

**Yuuko:** "One hundred percent," Yuuko breathed out, slumping back in relief. "You two just saved Monday's entire interim review."

**Langley:** "Send us a coffee voucher next week and call it square," Langley said briskly, shutting her laptop lid before yawning. "Pack up, Tachibana. The guard locks the north door at one-forty."

---

### Friday Evening, October 18, 2030, Nishijin Coffee Counter and Walkway

```fablefold-scene
{"mood":"sunset","atmosphere":"sunlight","tension":0,"label":"Coffee Rings on the Nishijin Table","effect":"none","locationId":"kamome-coffee","activeCharacters":["yuuko","langley","yuuki","m09-shuhei"]}
```

Late October light slanted through the street window of *Kamome Coffee* near Nishijin Station Friday evening as roasted espresso steam drifted past the counter.

Langley Verica sat at the small corner table by the brick wall drinking black Americano while her silver-cat mug stayed dry inside her bag. Across from her, Okada Shuhei stirred two sugar packets into iced coffee and checked his printed thesis milestones.

Her interim review had passed Tuesday, and Yuuko's simulation had cleared her faculty check Monday. Six months after walking the long river path past Muromi in April, sitting opposite Shuhei on Friday felt easy and ordinary.

The brass shop bell clinked behind them.

Tachibana Yuuko walked in carrying two library bags, followed by Fujimoto Yuuki holding a crumpled bean-roast coupon. Both stopped short halfway to the counter when they spotted Langley and Shuhei sharing the corner table.

**Yuuko:** "Oh," Yuuko blinked, lowering her hand onto her bag strap instead of touching her face. "Didn't know you two came all the way out to Kamome after shift."

**Langley:** "Good espresso and zero freshmen yelling about printer toner," Langley said, nodding toward the counter. "Grab your beans before the roast tray closes, Kii."

Yuuki didn't budge toward the display. She leaned against the wooden divider beside their table, tilted her head, and looked straight from Shuhei's spare cardigan draped across Langley's chair back down to the overlapping coffee rings on the table.

**Yuuki:** "Quick question before I hand over my stamp card," Yuuki deadpanned, keeping her voice low enough not to draw stares from the clerk. "Since April, Okada keeps leaving heat patches by Terminal A, walking thirty extra minutes past Muromi every Thursday, and drinking dark roast he hates so nobody steals your corner seat."

Shuhei paused with his straw halfway to his glass, unbothered. Beside him, Yuuko looked from one friend to the other and kept quiet.

**Yuuki:** "Are you two going to admit you're dating, or do I owe Kurose five hundred yen for betting on November?"

Two weeks earlier, Langley might have dodged behind a joke about bad data. Sitting under warm window light across from Shuhei, she met Yuuki's gaze straight on.

**Langley:** "Tell Sei to keep her five hundred yen," Langley said flatly, setting her palm beside her saucer. "We've been going out since late April. Neither of us saw much reason to post a family notice about walking along the river."

Open relief broke across Yuuko's face. She tapped one finger against the wood edge and smiled warmly.

**Yuuko:** "I knew it at one-thirty in the library," Yuuko said under her breath. "Good for both of you. Watching you finish each other's terminal traces was already smoother than half the couples on campus."

**Shuhei:** "Thanks, Tachibana," Shuhei nodded, faint red touching the tips of his ears as he folded his napkin. "And Fujimoto, I don't hate dark roast. Just prefer it iced."

**Yuuki:** "Sure you do," Yuuki snorted, lifting two fingers in a brief wave as she steered Yuuko toward the register. "Don't burn dinner, you two. We'll leave you your corner."

Five minutes later, Yuuki and Yuuko headed out toward Nishijin Arcade with bags of ground beans.

Langley and Shuhei stayed until dusk turned indigo outside, then pulled on their jackets and walked west along the walkway toward Meinohama. At the stone corner where Langley's route cut back toward Seiryo-ryo and Shuhei's continued toward North Wing, Shuhei slowed until they stopped beneath a yellow streetlamp.

**Shuhei:** "Tachibana looked glad," Shuhei noted, slipping his hands into his coat pockets.

**Langley:** "Tachibana likes clean outcomes," Langley smiled faintly, adjusting her strap. "Besides, Kii spotted your cardigan on my chair the second she walked in."

Shuhei watched a subway train rattle overhead on the viaduct before turning back to face her. A faint crease sat between his brows.

**Shuhei:** "Hey, Verica," Shuhei said. "Right now, our Fridays happen on autopilot because we share Terminal A and Building Four."

Langley raised one eyebrow and waited.

**Shuhei:** "After March," Shuhei went on, "my network leads point toward Hakata offices, and your HCI interviews look set around Tenjin. Different trains, different schedules, no library desk keeping us in the same building. I don't want us drifting out of routine once dorm doors close."

Cool wind brushed Langley's collar. She remembered freshman Obon udon, sophomore winter noodles in Meinohama, and last December when she packed two gray crates convinced twelve cousins had no extra seat for her.

Standing under an ordinary streetlight with Shuhei waiting for a real answer, she dropped the urge to hide behind dry jokes.

**Shuhei:** "I want to keep Friday coffee going past March," Shuhei said plainly. "Every week, regardless of late deployments."

Langley straightened the crooked fold of his scarf, brushed her thumb against his wool sleeve, and met his dark eyes straight on.

**Langley:** "Put it on your calendar, then," Langley answered without flinching. "Same Nishijin table at six-thirty, even if your Hakata office runs late."

Warmth lit Shuhei's face at once. He caught her bare hand inside his warm pocket as they turned side by side toward the dorm lights.

---

### Monday Afternoon, October 28, 2030, Seiryo-ryo Rooftop Herb Planters

```fablefold-scene
{"mood":"day","atmosphere":"none","tension":0,"label":"Greenhouse Keys on the Rooftop","effect":"none","locationId":"seiryo-ryo","activeCharacters":["f10-yuzu","yuunagi","m10-takumi"]}
```

Clear October sky stretched above Seiryo-ryo's rooftop terrace Monday afternoon as crisp wind stirred empty clotheslines beside terracotta herb planters.

Shiraishi Yuunagi knelt by the southern bench in denim overalls, trimming dry shoots off thick rosemary bushes and packing dark soil around sage roots. Four days after celebrating Yuuka's twenty-second birthday inside Two-Oh-Four over homemade hot pot, calm order sat comfortably on her shoulders.

Beside her watering can lay two spiral copies of her finished Botanical and Urban Ecology thesis on coastal roof heat retention, signed that morning by her advisor.

Metal hinges creaked behind the stairwell. Inoue Yuzu stepped onto the terrace wearing a paint-stained architecture jacket and holding two cups of jasmine tea, trailed by Hasebe Takumi carrying a wooden crate of winter soil trays.

**Yuzu:** "Brought extra compost bags from the campus greenhouse, Shiraishi-senpai," Yuzu called, setting the crate beside the bench. "Did Professor Okamoto approve your roof soil data this morning?"

**Yuunagi:** "Signed and stamped at ten," Yuunagi smiled, wiping damp dirt off her palms before taking the warm cup. "Thank you both for hauling up the trays."

**Takumi:** "Least I can do after borrowing your moisture meter twice for Reina's props," Takumi grinned, wiping sweat from his forehead. "Speaking of senior crunch, Kato looks ready to drop inside West Atelier editing that graduation documentary before Friday."

**Yuzu:** "Tell her to sleep before Saturday's festival booths open," Yuzu said, kneeling beside Yuunagi to inspect the mint roots.

Watching Yuzu check young stems with sure hands, Yuunagi felt real pride. Over a year ago, this same Nagasaki junior had cried after Sosuke turned her down in Building Four. Now, twenty-one and leading the Garden Circle's winter beds beside Takumi, Yuzu stood on solid ground.

Yuunagi dried her hands on a cotton towel and pulled a small brass keychain from her apron pocket, tagged with faded green tape: *Seiryo Greenhouse Shed Two*.

She placed the brass ring on the bench between them.

**Yuunagi:** "My lab bench closes next week for incoming juniors," Yuunagi said. "Between final *Seiryosai* cleanup and December job panels, I won't reach Campus Lawn early enough to unlock the compost shed before frost hits."

Yuzu blinked down at the worn key, then looked up at Yuunagi.

**Yuzu:** "Are you sure, Shiraishi-senpai? You built half those cedar frames yourself freshman spring."

**Yuunagi:** "Built them so someone else could keep planting after March," Yuunagi answered, sliding the ring toward Yuzu's hand. "You know which seedlings freeze first in January wind, Yuzu, and Takumi builds stronger cold frames than I ever did. Take the key and run the spring watering roster."

Takumi let out a low whistle, tapping one knuckle on the bench.

**Takumi:** "Big shoes to fill, senpai. Don't worry, we won't let Yuuri's peppermint pot die before April."

**Yuunagi:** "Better not," Yuunagi laughed, thinking of Yuuri's panicked first spring and how far every one of the thirteen had come beneath this sky. "Otherwise Fujimoto will march up here from hospital shifts with a clipboard."

Yuzu clipped the brass key onto her backpack ring beside her dorm card and smiled warmly.

**Yuzu:** "Wait till next spring's herb beds, Shiraishi-senpai. Stop by on Saturdays before work."

**Yuunagi:** "Count on it," Yuunagi said, tucking her bound thesis under her arm.

Below on the Muromi path, afternoon buses rolled past yellow zelkova leaves toward November's final festival weekend.
