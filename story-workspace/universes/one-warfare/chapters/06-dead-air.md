# Chapter 6: Dead Air

```fablefold-scene
{
  "mood": "night",
  "atmosphere": "rain",
  "tension": 2,
  "label": "Marlow Point Forward EW Van",
  "locationId": "loc-marlow",
  "activeCharacters": ["langley", "yuuki", "yuuko"]
}
```

### Sunday, October 21, 2029, 22:05 NST (23:05 AST): Marlow Point Headland & NCIC Link

The inside of a forward electronic-warfare van smelled permanently of hot transformer varnish, damp wool socks, and stale black tea.

Warrant Officer 1 Langley Verica hated every cubic meter of it, though she hated lazy headquarters memos even more. She wedged one booted foot against the bolted steel desk rail to keep her stool steady as wet ocean gusts slammed sideways against the aluminum box mounted above the Marlow Point cliffs. Outside the narrow baffled vent, surf boiled invisibly against dark shale eighty meters below. Inside, pale green frequency traces flickered across three battered spectrum monitors, casting tired emerald lines across the shadows under Langley's eyes.

She tapped two sharp keys on the analyzer deck, zooming smoothly down onto a narrow spike inside the coastal band. It pulsed steadily, paused, vanished beneath sea-spray rain noise, and returned like a careful metronome.

On the open encrypted voice loop from Fort Aldermark, two hundred and forty kilometers northwest across the Halcyon Narrows, Yuuki Sorensen's flat voice drifted through the headset with audible crunching of dry saltine crackers.

**Langley:** "Tell your branch chief that if one more captain writes 'cyber attackers broke our compass' on a situation slide, I am personally mailing him an introductory physics book with sharp corners."

**Yuuki:** *(over link)* "Already told him. He asked if the book came in executive bullet points."

**Langley:** "Hopeless. Does nobody teach basic radio propagation anymore? You can buy interference off a freight pallet; you do not need a trench coat and a glowing skull on a laptop screen."

**Yuuki:** *(over link)* "Sounds less dramatic for the minister's press office."

Langley let out a dry breath through her nose that almost counted as a laugh, rubbing stiff knuckles beside the warm casing of the receiver rack. Half her shift had been spent climbing up a slick steel tripod mast in driving drizzle just to reseat a rain-fouled coaxial collar because coastal salt ate cheap gaskets twice as fast as Aldermark's dry lab manuals promised. Her jacket sleeves still hung heavy and cold around her wrists.

**Langley:** "Did you match the timestamp from the Barrow blackout yesterday?"

Across the strait in the windowless basement floor of NCIC Aldermark, Yuuki paused mid-bite and tapped her stylus against a printed strip of amber waveform logs taped to her monitor bezel. Her civilian Defense Intelligence pass hung crooked against a drab olive parka she never bothered taking off because maintenance never turned the basement vents below arctic.

**Yuuki:** "Yeah. Right on the dot. Saturday, seventeen twelve Ardessan, sixteen twelve our clock. Ninety seconds of dirty drift right before the mortar rounds walked onto that culvert. Same narrow Ku-band burst cadence I logged near Marlow nine hours before Pier Three went dark. Three pulses, clean timing gap, commercial satellite lease profile."

Langley sat straighter, dry amusement cooling into sharp professional focus. She did not do cinematic hacking miracles; she stared at boring carrier phase drift, oscillator sag, and noisy power floors until liars tripped over math.

**Langley:** "Hold on. You checked the pulse spacing against normal coastal vessel traffic?"

**Yuuki:** "Filtered out harbor tugs, ferries, pilot boats, and two fishing trawlers chasing storm shelter. Nothing civilian fires a tight three-pulse block like that unless it is bouncing automated telemetry through a leased business transponder. Wait, let me push the raw CSV to your side buffer."

A green progress bar crawled slowly across Langley's right monitor, hesitating whenever wind shook the temporary relay mast bolted outside her rear bumper. She waited patiently, taking one grim sip from a chipped mug of tea that had gone lukewarm an hour ago.

**Langley:** "Got it. Look at that floor rise twenty seconds before each burst."

**Yuuki:** "Saw it. Something warms up, blasts its packet, cools off. Nobody on a bridge deck is talking voice through that channel."

**Langley:** "No. They are steering something, or feeding coordinates to something that listens cleanly while normal GPS lies to the tanks."

Down in Aldermark, Yuuki leaned back slowly in her creaking plastic chair. The fluorescent tubes overhead hummed at a faint flat pitch that made her temples ache. On her second screen sat the short logistics summary clipped to the Barrow ambush report: *one wheeled armored vehicle disabled, three Ardessan liaison troopers evacuated to Redbank Role 2.*

Her habitual deadpan cracked by half a millimeter.

**Yuuki:** "Weird feeling, seeing those two timelines line up."

**Langley:** "Why? You literally wrote the filter script to catch repeats."

**Yuuki:** "Caught Pier Three's blip three days after my shift ended, filed it in a minor tab, went home and ate cold noodles. Now three guys are sitting in a wet field hospital because the same box blinked again."

Langley stared briefly at the pale green wave dancing quietly on her screen. She disliked sentiment almost as much as headquarters slides, yet her tone softened half a notch.

**Langley:** "You logged what nobody else even looked at, Sorensen. That is not your fault. Keep digging through the lease headers while I pull coastal clutter off the sea band. Frigate Bergen just logged odd returns off Kestrel-Two gas platform. Pulling their track feed now."

**Yuuki:** "Good luck. I am going to steal one more pack of crackers before night watch locks the pantry."

The encrypted voice line clicked softly into quiet hiss. Rain drummed hard against the van roof like scattered gravel as Langley tugged her thick headphones down tighter and went back to counting tiny lies inside the static.

---

### Monday, October 22, 2029, 08:40 NST (09:40 AST): Two Rooms, One Bad Theory

Morning brought gray sky and no sleep.

Inside Fort Aldermark's Intelligence Fusion Center, two concrete floors above Yuuki's chilly basement corridor, Captain Yuuko Nystrom stood briskly inside her glass-walled conference booth with two tablets tucked beneath her elbow and an immaculate pot of fresh coffee steaming beside her keyboard. Yuuko thrived on speed, clean hierarchy, and tidy color-coded confidence bars. She could rattle off maritime vessel hull numbers, port ownership filings, and regional radar profiles faster than most analysts could unlock a terminal.

When the encrypted conference bridge clicked open across three sites, Yuuko jumped straight in before the audio tone even finished dying.

**Yuuko:** "Okay, stay with me! Thank you both for hopping on early before Lieutenant Colonel Skoog's mid-morning brief. At zero two eighteen Norvale time, frigate Bergen picked up an unscheduled AIS vessel transponder broadcasting off Kestrel-Two shelf matching a known northern-basin intelligence auxiliary hull class. Speed fourteen knots, heading southeast, directly along the maritime corridor edge!"

She swiped a blue overlay straight onto the shared display: a crisp white triangle gliding neatly outside the coastal gas platform boundary, framed by thin dotted lines connecting it straight to Barrow Crossroads and the Veyran uprising timeline.

On the shipboard voice patch, bobbing faintly with metallic bulkhead echoes, Commander Erik Solberg sounded weary inside *NVS Bergen*'s darkened bridge.

**Solberg:** "Be clear, Captain. Let us not let the blue triangle outrun what my bridge actually logged. Radar only caught sea clutter through heavy rain squalls and four-meter swell. We saw the digital transponder beacon, not a steel hull visually."

**Yuuko:** "Understood, Commander, rain clutter explains weak skin paint! Look at the cross-reference, though! The transponder ID aligns with a hull class seen shadowing regional naval exercises twice last year. Probabilistic weighting puts state-level maritime backing at seventy-four percent! Combine that with precision drones at Barrow and the Veyran uprising timing. The briefing deck finally fits one clean model!"

In her freezing van at Marlow Point, wrapped inside a faded fleece liner with red eyes and ink smudged along the side of her left hand, Langley pinched the bridge of her nose for two full seconds.

**Langley:** "Captain Nystrom, do you ever stop admiring your own spreadsheet long enough to look at the actual radio wave?"

Silence snapped taut across the voice line. Down in the basement, Yuuki quietly halted a plastic spoon halfway toward a cup of instant ramen and raised both eyebrows at her desk speaker.

Inside her bright glass booth, Yuuko blinked once over the pixelated video link, her shoulders squaring immediately with wounded pride.

**Yuuko:** "Excuse me, Warrant Officer?"

**Langley:** "Pull up my secondary share. Not the tidy map icon. The raw carrier plot. Right there, bottom left corner. You see that phase line running beside the transponder packets?"

**Yuuko:** "I see minor transmission jitter consistent with heavy storm ducting over open water."

**Langley:** "Wrong. Storm ducting smears softly across a curve. Now look at the frequency step every time that 'fourteen-knot ship' reports a new bearing. Real steel hulls moving through rough swell bend their carrier signal smoothly with steady Doppler shift as angle and speed change. That signal does not curve. It jumps in flat stepped blocks. Zero motion signature. Somebody is broadcasting a fake ship ID from a stationary transmitter rig."

Nobody spoke for five heavy seconds. Outside *NVS Bergen*'s hull, a dull wave thud echoed faintly through Solberg's open mic before he tapped the switch.

**Solberg:** "Warrant Officer, how sure are you on that curve?"

**Langley:** "Sure enough to bet my pension against a blue triangle, Commander. A moving freighter does not hold zero frequency drift across twelve nautical miles in four-meter swell. Either the laws of physics took a holiday off Kestrel-Two, or someone parked a box on fixed footing and typed a scary hull number into it."

Down in the basement, Yuuki leaned slightly closer to her microphone, dry tone cutting cleanly beneath the tension.

**Yuuki:** "And before anyone calls it a rogue northern navy buoy floating out there by itself, the packet headers sit inside the same commercial satellite relay lease block we flagged before Port Halcyon burned. Zero state military crypto. Commercial leased framing, neutral registry pattern."

Yuuko's mouth opened, closed, and opened again. She dragged her second tablet closer toward the video camera, scrolling rapidly through her source tabs while faint red climbed up along the line of her neck. Her brisk confidence stumbled visibly against the jagged green plot staring back from Langley's corner frame.

**Yuuko:** "Wait. Even if the ship signature is spoofed, why would domestic rebels in Ardessa bother buying commercial satellite spoofing? Rebels blow up fuel pipes and ambush supply trucks. They do not fake foreign naval hulls to scare frigate captains."

**Langley:** "Because rebels are not always the only ones profiting when oil ports catch fire, Captain. Someone gets rich on rerouted freight insurance or emergency berth contracts. Stop feeding the hawks a tidy foreign-navy monster before you check who actually pays the satellite invoice."

**Yuuko:** "Hold on. You are leaping straight from a carrier-drift plot to corporate conspiracy inside a live crisis briefing!"

**Langley:** "I am leaping nowhere! I am telling you what the radio wave *does not* do. You are the one drawing straight blue lines to a foreign fleet before checking if there is even steel sitting on the water!"

Yuuko stood abruptly, bracing both fingertips against the conference table edge while trying to pull her voice back toward brisk staff control.

**Yuuko:** "My job is not giving Lieutenant Colonel Skoog a shrug at ten hundred hours! Defense Ministry wants actionable likelihood tiers before the cabinet call. Without carrier ownership records from Corvalis, I cannot walk into the fusion room and tell them to kill a seventy-four-percent assessment on one carrier-drift plot!"

**Yuuki:** "Nobody asked you to kill it."

Yuuko turned sharply toward the small audio indicator box labeled *NCIC Basement Det. 3*.

**Yuuki:** "We are asking you to stop hiding the uncertainty under nice blue bars. Put the drift anomaly on page one instead of burying it behind a comforting story everyone upstairs already wants to believe."

The room inside *NVS Bergen* murmured softly with distant bridge chatter.

**Solberg:** "For the record, Captain, my morning ship's log already states unconfirmed contact, electronic signature only. If Aldermark writes 'foreign vessel confirmed' on top of my callsign, I will put a formal correction in writing before lunch."

Yuuko swallowed hard, staring straight at the cold stacked lines of Langley's stepped waveform plot. Slowly, her hand slipped off the tablet edge.

**Yuuko:** "Fine. Send me the timestamped drift overlay and the exact header strings from Port Halcyon. I need them verified before eleven."

**Langley:** "Already in your inbox. Try reading them without the pretty triangles."

---

### Monday, October 22, 2029, 19:15 NST (20:15 AST): Dead Batteries and Cold Floor

By evening, storm wind flattened into steady pounding rain that washed dead pine needles across the concrete parking slab outside the Marlow Point compound.

Langley stepped briefly outside the rear van door just to stretch cramps out of her calves and reset the backup diesel generator choke before midnight frost crept off the ridge. The air smelled strongly of kelp, wet rust, and burnt fuel. Two hundred meters inland stood a dark row of shuttered coastal cottages evacuated four days earlier; no porch lights burned along the lane. Only the faint pulsing red tower light on top of the commercial fiber landing station blinked rhythmically above the cliffs.

Back inside the van, she pulled off her rain-slick gloves and opened a flat manila folder holding three hand-annotated spectrum printouts taped edge to edge. Her eyes burned fiercely from thirty-six hours of pale monitor flicker.

A soft text ping blinked across the internal defense terminal beside her elbow.

*Still awake?*

Langley tapped back with one crooked thumb: *No. I am a polite ghost trapped inside an aluminum box.*

Two seconds later: *Brought coffee down to basement annex. Found out Skoog told Nystrom to keep the seventy-four-percent slide on deck until "billing proof" arrives. Nystrom looked like she swallowed a thumbtack.*

Langley's jaw tightened. *Of course she did. Easier to blame a fleet nobody can photograph than admit your whole coalition map might be pointed the wrong direction.*

*You think Nystrom folds?*

Langley glanced across her clutter of coax adapters, cold tea rings, and clipped frequency cards. She remembered Yuuko's flushed defensiveness on video, then the slight stunned stillness when Solberg backed them up without hesitation.

*She likes being right more than she likes being liked,* Langley typed. *Give her twelve quiet hours alone with that stepped phase plot. She'll hate us both, and then she'll fix it.*

Down in Aldermark, Yuuki read the reply inside her half-dark basement bay, rubbed one swollen eye gently beneath her sleeve, and pulled up a fresh terminal window. Instead of packing her bag for a bunk, she started writing a narrow cross-index script comparing every encrypted commercial burst packet near Marlow Point against known maritime relay schedules over the past ninety days.

Two floors above her, through glass walls overlooking an empty dark corridor, Captain Yuuko Nystrom had not gone home either.

---

### Tuesday, October 23, 2029, 10:50 NST (11:50 AST): The Dissenting Footnote

Two hours before the midday joint intelligence briefing, Yuuko sat alone inside her glass booth staring at Langley's stepped phase plot printed directly beside her pristine threat matrix.

Her tablet glowed cleanly with version four of the morning brief. Page one looked gorgeous: tight executive summary, clean risk icons, bold navy headers, and a crisp blue triangle hovering smoothly beside Kestrel-Two shelf. *High-Confidence Foreign State Support (74%).*

Every instinct honed across five years of climbing the intelligence ladder screamed at her to leave the draft untouched. Officers praised analysts who brought crisp certainty into loud rooms where generals grew impatient and politicians checked watches. Nobody handed out commendations for walking into Lieutenant Colonel Skoog's glass office carrying half-finished math and an embarrassing footnote.

Yet beside the mouse pad sat the raw black-and-white waveform Langley had dumped straight from the wet cliffside van. Flat stepped blocks. Zero Doppler curve. Commercial satellite framing logged nine hours before Pier Three went dark, and ninety seconds before mortar rounds crippled an escort crew outside Barrow Crossroads.

And beneath those ink lines echoed Commander Solberg's dry, tired voice through static: *radar saw sea clutter, not steel.*

Yuuko pressed her palms briefly against her burning eyes. Slowly, memory dragged up the quiet humiliation of realizing she had defended a comforting story louder than she had checked her own data. She remembered how briskly she had waved away Yuuki's dry voice earlier in the week, thinking a twenty-six-year-old civilian contractor in a basement lacked "strategic synthesis."

Maybe synthesis was just a polite word for falling in love with your own chart.

She set the coffee cup down softly, pulled her keyboard square beneath her wrists, and highlighted the neat blue phrase across page one. *High-Confidence Foreign State Support.*

Her finger hovered briefly above the delete key. Then she pressed it.

In its place, she typed a sober, uncomfortable revision: *Unconfirmed Attribution: Maritime Signature Anomalous (Confidence: Low to Moderate Pending Verification).*

At the foot of page two, right beneath the chart box where senior officers could not pretend they missed it without turning the sheet, she inserted a tight two-line dissenting footnote noting stationary AIS phase drift inconsistent with a moving vessel and flagging overlapping commercial satellite burst traffic pending carrier billing review from Corvalis.

It made the whole briefing uglier. Less tidy. Harder to sell to hawks upstairs who wanted clean answers before Thursday's press call.

She clicked *Save*, pushed version five straight into the shared NCIC briefing queue before her nerves talked her out of it, and leaned back hard against her chair feeling hollow and strangely steady.

Three minutes later, down on the chilly basement floor, Yuuki refreshed the shared draft queue between sips of gray instant coffee. Her eyes slid quickly down page one, stopped abruptly at the missing blue label, and dropped straight down to page two.

For the first time in three sleepless days, Yuuki let out a tiny crooked smile. She leaned over her cramped keyboard and tapped one short message straight across the secure link to the van terminal at Marlow Point.

*Miracles exist. Someone actually read page two.*

Back on the windy cliff at Marlow, rain still hissed softly sideways across wet grass and iron guy-wires. Langley stared briefly at the line glowing pale green in the corner of her monitor, muted the faint clink of her coffee mug rattling against vibration on the steel floor, and felt the brittle knot between her shoulders loosen just one notch.

Then she dragged open a blank query sheet, squared her cracked glasses across her nose, and began indexing every commercial satellite lease carrier registered within six hundred kilometers west of Ardessa.
