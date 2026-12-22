# Chapter 11: The Invisible Front

```fablefold-scene
{
  "mood": "night",
  "atmosphere": "thunderstorm",
  "tension": 2,
  "label": "Marlow Point & NCIC Fusion Floor",
  "locationId": "loc-marlow",
  "activeCharacters": ["langley", "yuuki", "yuuko"]
}
```

### Friday, November 9, 2029, 13:15 NST (14:15 AST) — Noise Floor

For seventy-two hours, autumn storm static and deliberate radio interference blurred the line between honest failure and manipulation.

A supply convoy rolling north of Redbank nearly steered straight into an active coalition mortar registration box after a crisp, spoofed voice message duplicated a battalion relay frequency word for word. Only a suspicious driver noticing the accent on the map reference prevented friendly fire.

Inside NCIC Aldermark, the glass wall separating Yuuko Nystrom's analytical booth from the basement signals floor no longer mattered. Yuuko had dragged two rolled stacks of shipping registries down three flights of stairs to sit beside Yuuki Sorensen's humming desk while Langley Verica joined live over an encrypted screen from her rain-beaten van above Marlow Point.

**Yuuki:** "Third fake distress ping off Port Halcyon since noon. Same lazy pulse interval. Whoever bought this spoofing kit didn't even randomize the warm-up tone."

**Langley:** *(over feed)* "Amateurs with expensive catalogs. That is good news for us and terrible news for their invoices."

**Yuuko:** "Check the serial batch on the Kestler warehouse battery bank against Corvalis maritime customs exports, file nineteen-B. Tell me I am not hallucinating."

---

### Saturday, November 10, 2029, 21:40 NST — The Thread Connects

```fablefold-diagram
{
  "title": "Attribution Path: Verified Technical Correlation",
  "caption": "How separate raw clues converge without speculative leaps.",
  "kind": "flow",
  "nodes": [
    { "id": "n1", "label": "Ch 03: -CV Trucks", "x": 15, "y": 50, "detail": "Corvalis commercial freight leases observed at Veyran Rail Yard." },
    { "id": "n2", "label": "Ch 08: Relay Box", "x": 38, "y": 50, "detail": "Industrial UPS batch matches Corvalis neutral export lot." },
    { "id": "n3", "label": "Ch 06: Fake AIS", "x": 62, "y": 50, "detail": "Flat stepped carrier drift proves fixed relay, not moving warship." },
    { "id": "n4", "label": "MMRS / CMG", "x": 85, "y": 50, "detail": "Satellite leases traced to Meridian Maritime Risk Services." }
  ],
  "links": [
    { "from": "n1", "to": "n2", "label": "freight match" },
    { "from": "n2", "to": "n3", "label": "same vendor" },
    { "from": "n3", "to": "n4", "label": "billing link", "dashed": true }
  ]
}
```

It took twenty-six grinding hours of boring cross-checks, cold takeout noodles, and scratched spreadsheet cells before the picture locked flat and ugly.

No dramatic keystrokes, no magical intrusion into locked military servers. Simply matching exported hardware lot numbers from the Kestler attic rack (**Yuuko**), raw Ku-band uplink lease blocks and timestamps recorded since October 9 (**Yuuki**), Commander Solberg's *NVS Bergen* raw radar-clutter logs, and RF phase fingerprinting confirming the "foreign intelligence vessel" AIS track bounced from a fixed coastal relay near Marlow (**Langley**).

All four trails ended inside one single vendor ledger registered in neutral **Corvalis**: **Meridian Maritime Risk Services (MMRS)**, the licensed maritime-security and salvage subsidiary of **Crown Meridian Group**.

Yuuko dropped her tablet lightly onto the desk, all rapid-fire chatter drained completely from her voice.

**Yuuko:** "Crown Meridian owns forty percent of Pier Four. Publicly they insure ships and keep LNG flowing."

**Langley:** "And quietly they lease dual-use satcom relays and spoofing boxes through shell freighters to a faction inside Veyran. Let me guess: Port Halcyon burns on Pier Three, municipal credit collapses, Parliament panics, and Crown Meridian steps in waving a thirty-year exclusive concession contract while keeping Pier Four shiny and untouched."

**Yuuki:** "Wait. Stay accurate. We do *not* have proof Crown Meridian invented Ardessa's coup or commanded Colonel Kovac's coastal troops. Remember the checkpoint report out of Halley Camp. Kovac's officer tossed dual-use contractor radios into the mud."

**Yuuko:** "That makes it sharper, not smaller. Crown Meridian did not start a civil war from scratch. They poured clean corporate fuel on the hardest edge of it, Radek Malen and General Brzek, to profit from the fire."

---

### Sunday, November 11, 2029, 23:20 NST (00:20 AST next day) — Institutional Warning

When the trio finished compiling the thirty-page technical attribution packet, Lieutenant Colonel Vera Skoog read the executive cover page silently for ninety seconds before shutting the folder with a sharp snap.

**Skoog:** "You three understand what you are accusing here? Crown Meridian sits on three parliamentary energy boards in Norvale. Without physical signed invoices proving delivery to Veyran or Kestler fighters, publishing this kills our careers and invites an injunction before breakfast."

**Langley:** "We know the difference between an RF signature and a courtroom receipt, ma'am. That is why we are sending two sealed copies directly to Strategic Liaison Brandt and Captain Moreau instead of pasting it on a morning slide."

Down on the wiretap desk beside Yuuki's sleeve, an overnight intercept popped amber across the queue: a courier chatter fragment linked to Radek Malen ordering a physical freight-manifest archive locked inside an abandoned **Kestler North Yards rail office** before midnight Thursday.

Yuuki stared briefly at the glowing line, deadpan tired eyes hardening into sharp resolve.

**Yuuki:** "Physical receipts just gave us an address."
