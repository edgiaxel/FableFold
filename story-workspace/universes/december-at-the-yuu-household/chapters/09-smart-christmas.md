# Chapter 9: Smart Christmas

### Wednesday Afternoon, Third Floor Network Closet & Living Room

```fablefold-scene
{"mood": "interior", "label": "Wednesday, December 9, 2026", "effect": "none"}
```

By two o'clock on Wednesday, the upstairs hallway felt warm near the stairwell window, though a steady floor fan kept Yuuko's third-floor network rack cool while she crouched beside blinking green fiber lights with a coil of thin sensor cables draped over one wrist.

Yuuko pushed up her imaginary glasses and clicked through a local automation script on her laptop. Every time she tapped `Enter`, her tablet showed the five-story Wi-Fi mesh refreshing neatly across every floor.

**Yuuko:** "Alright. Node One covers the living room tree, Node Two manages the stairwell garlands, and Node Three handles the porch awning lights once we mount them. All scheduled for sunset at seventeen forty-five and midnight shutoff so Me-chan sleeps better."

**LANGLEY:** "And how many hours of manual wiring did you spend to avoid walking three steps to flip a wall switch?"

L.A.N.G.L.E.Y. hovered slightly behind Yuuko's shoulder, projecting two unimpressed yellow dots on her display.

**Yuuko:** "It isn't about avoiding three steps, Ley-chan! It's about unified load balancing, automatic dusk schedules based on weather darkness, and live wattage readouts so nobody forgets the upstairs string overnight."

**LANGLEY:** "Translation: you wanted an excuse to stick four smart relays behind Yuumi's velvet curtains."

Downstairs in the living room ten minutes later, Yuumi discovered that exact placement before Yuuko even finished rolling her tape.

Yuumi stopped cold halfway across the rug, balancing two porcelain teacups on a brass tray while staring directly at the corner window behind the Christmas tree. Three bright white plastic zip-ties gripped a bulky gray smart plug right along the dark wooden baseboard, dangling a short red temperature sensor wire across the hem of the red tree skirt.

**Yuumi:** "Yuuko. Why is there an exposed hospital monitor taped to our living-room baseboard?"

**Yuuko:** "It's a Wi-Fi smart relay with an ambient lux probe! I left three millimeters of airflow clearance so it won't overheat behind the velvet!"

**Yuumi:** "It looks like a stray cable from a parking garage. Those white plastic ties ruin the entire lower drape of the tree skirt."

**Yuuko:** "The matte black ties were four meters upstairs in Yuuna's spare drawer, and throughput testing takes priority until calibration ends!"

**Yuumi:** "Presentation does not wait for calibration, Ko-chan. Either tuck that plastic brick cleanly behind the wooden pot stand or wrap it in dark cloth before dinner."

Yuusei walked through the dining arch holding two sealed courier envelopes and a small bottle of cold green tea, glancing briefly at the tree corner without stopping.

**Yuusei:** "Looks neat if you hide the white ties. Hey, Ko-chan, can you add a dim setting after ten? Bright lights bounce straight off the staircase mirror when I run downstairs at three."

**Yuuko:** "Oh! Yes, smart night-dimming mode! Give me ten minutes to map the scene presets!"

```fablefold-diagram
{
  "title": "Smart Christmas Lighting Plan",
  "caption": "Tap each floor node to inspect Yuuko's December 9 automation setup.",
  "kind": "flow",
  "nodes": [
    {
      "id": "router",
      "label": "Floor 3 Server Hub",
      "x": 16,
      "y": 48,
      "detail": "Local Home Control server tracks sunset time and shuts off decorative plugs cleanly at midnight."
    },
    {
      "id": "tree-plug",
      "label": "Floor 1 Tree Relay",
      "x": 44,
      "y": 66,
      "detail": "Smart relay tucked behind tree stand with matte black cloth wrap and 60% late-night dim rule."
    },
    {
      "id": "stair-plug",
      "label": "Floor 2 Stair Node",
      "x": 66,
      "y": 32,
      "detail": "Controls warm-white landing bulbs and drops power automatically after 22:00."
    },
    {
      "id": "safety",
      "label": "Weather Surge Guard",
      "x": 86,
      "y": 54,
      "detail": "Added by Yuuna after evening thunder to trip safely instead of cycling relays during voltage dips."
    }
  ],
  "links": [
    { "from": "router", "to": "tree-plug", "label": "5 GHz mesh" },
    { "from": "router", "to": "stair-plug", "label": "Night dim timer" },
    { "from": "tree-plug", "to": "safety", "label": "Surge isolated", "dashed": true }
  ]
}
```

---

### Early Evening, Lightning & Strobe Mode

```fablefold-scene
{"mood": "storm", "label": "Evening Storm Surge", "effect": "flash"}
```

Everything ran smoothly until six-fifteen, when dark monsoon clouds rolled fast across Jalan Kenanga and let loose a bright fork of lightning right beyond the neighborhood rooftops.

Thunder rattled the patio doors two seconds later, followed by a brief half-second brownout that made the kitchen refrigerator hum drop low before snapping back up.

Inside the living room, Yuuko's smart relay tried to recover its Wi-Fi handshake mid-dip, misread a corrupted status packet, and slammed straight into its factory test loop.

Instead of a soft amber glow, the two-meter Christmas tree exploded into rapid disco strobe flashes, pulsing bright gold, off, bright gold, off five times a second while the second-floor stair lights blinked out of sync above them.

Yve Saint Laurent sat up sharply on his woven mat, ears straight up as shadow tree branches danced violently across the ceiling.

**Yuura:** "Whoa! Did Ko-chan install a Christmas rave button?!"

**Yuumi:** "Turn that off immediately! My eyes are burning!"

**Yuuko:** "Hold on! The local MQTT broker dropped its static lease during the dip, let me open the terminal..."

**Yuuna:** "Out of the way, tech support!"

Yuuna trotted in from the dining hall wearing kitchen slippers, ignored the flashing tablet completely, reached behind the red velvet skirt without hesitation, and clicked the hardware surge strip rocker switch off.

Silence and calm warm lamp light returned instantly to the living room. Yve blinked twice, let out a long breath through his nose, and lay back down calmly beside Yuunagi's feet.

**Yuuna:** "Smart plugs don't outsmart wet tropical power lines, Ko-chan. Wait five minutes while the rain passes, then put an inline surge blocker in front of your fancy brick."

Yuuko slumped down onto the rug edge beside her laptop, her cheeks slightly pink behind her hand. She always hated when real hardware failed after she bragged about the setup.

**Yuuko:** "I... forgot brownout debounce on the boot config. Sorry, Mii-chan. Sorry, Yve."

**Yuumi:** "Hmph. Apology accepted, provided the white zip-ties stay gone once you reset it."

**Yuuna:** "Come on, grab the small multimeter. I'll show you which capacitor buffer keeps the relay from freaking out next time thunder hits."

**Yuuko:** "Really? Thank you, Nana-chan!"

L.A.N.G.L.E.Y. glided gently over the coffee table, letting her display switch from critical warning yellow back to soft sky blue.

**LANGLEY:** "Strobe incident duration: eleven seconds. Actual bulb damage: zero. Smart timer efficiency once corrected: acceptable."

Half an hour later, rain still pattered gently across the garden awning while the tree glowed steady and soft again behind neat matte-black cloth ties, looking every bit as calm as Yuumi had pictured.
