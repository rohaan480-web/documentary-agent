# Style guide: the documentary print reel

## 1. The idea in one line
**A documentary told through archive material on a desk.** Photos are printed, cut out and taped down. Headlines are set like newsprint, with marker highlights. The camera is a slow, curious documentarian that never stops moving. The voice guides the story, and every visual lands on a spoken word.

Why it works: treated images read as *evidence* instead of stock footage, which is what makes it feel authentic. Hard print-world graphics (bars, stamps, tape) feel editorial and human, while rounded UI boxes feel like a template.

## 2. Canvas and safe zones
- 1080×1920, 30 fps. Motion blur comes from 5 sub-frames over a 180° shutter, so fast moves smear naturally.
- **Safe zones:**
  - Keep the top 140 px for small corner meta only.
  - Keep the bottom 280 px free of key text; the platform's interface covers it.
  - Main text lives between about y 380 and y 1650.
- Centre-aligned compositions by default. Off-centre is fine for charts and labels.

## 3. Type system (4 roles, never more)
| Role | Font | Size (px at 1080 wide) | Use | Motion |
|---|---|---|---|---|
| **Headline** | Anton (condensed, caps) | 110–420 | The hammer words: numbers, "SCARY", "EVER.", the closing line | `rise` (mask slide-up) or on a `barWord` |
| **Connector** | Instrument Serif *italic*, lower case | 90–130 | Spoken glue: "that's", "but the money,", "now imagine that," "didn't" | `soft` (blur, rise, tracking settle) |
| **Caption** | IBM Plex Mono 600, caps, tracking +2 to +6 | 22–60 | Typewriter labels ("DAY ONE REVENUE"), record labels, sources, corner meta, numbered lists ("01 02 03") | `typeT` (typewriter with a block cursor) |
| **Grotesk** (optional) | Archivo 800 | 40–120 | An alternative for long numbers or labels when Anton feels too loud | `soft` |

Rules:
- **Contrast of scale is the drama.** Put a 400 px headline next to a 100 px serif connector next to 30 px mono.
- At most **two type roles per line** and **three per frame**.
- Lower-case italic serif for the voice's soft words; caps condensed for the punch words. This mirrors how the narrator stresses them.
- **Mono is for facts:** sources, dates, labels and units. That is what makes it feel researched.
- Spell out what the voice says. Text can abbreviate ("$4.7B"), but the voice must say it in full.

## 4. Colour (full method in `color-psychology.md`)
- A **neutral base**: ink `#100f0e`, newsprint paper `#ebe3d2`, bone white `#f4efe6`.
- **One emotional accent per beat,** carried by the image duotone, the marker bar and the headline: money green, hype pink and orange, alert yellow, threat red, trust blue, prestige gold.
- The accent **changes when the emotion changes,** not on every shot. Transitions between emotions are the turning points of the story.

## 5. Image treatments: nothing raw, ever
| Treatment | Look | When to use |
|---|---|---|
| **B&W documentary grade** (`doc`) | Warm black-and-white on paper tones, S-curve contrast, grain, vignette | Serious context, "the industry changes", archive, the past, neutral narration |
| **Duotone + halftone** (`duo`) | Two- or three-colour ramp in the beat's colour, print dots in the mid-tones | Emotional beats: money (green), hype (pink), threat (red), prestige (gold). The colour *is* the emotion. |
| **Torn-paper print** (`prints`) | The image printed with a white border, torn edges, tape, drop shadow; it drops onto paper | Evidence and comparisons: covers, posters, products, headlines, documents, "the record-holders" |
| **Cut-out with halftone outline** (`cutouts`) | Subject cut from the background, B&W, with a thick ring of coloured halftone dots | People and characters, the protagonist. Pair it with big type *behind* the subject. |
| **Wall** (`walls`) | A grid of many covers or faces in colour, cross-fading to B&W, tinted red | "Everyone else", the crowd, the competition, "all of them" |
| **Paper texture** | Newsprint with fibres and ink splatters, or dark card | Backgrounds for editorial beats, comparisons, calendars and lists |

Then the **film layer** sits over everything: gate weave at 12 fps, flicker, dust specks, the occasional scratch line, a slow warm light leak, fine grain and a vignette.

## 6. Graphic language (and what replaces "boxes")
- **Marker bar (`barWord`):** a hard-edged colour bar wipes left to right behind a word, and the word is revealed with it. It is tilted −4° to +3°, alternating between lines. Dark text on a light bar or light text on a dark bar.
- **Highlight underline (`hl`):** a thin yellow line under the key phrase of a serif line.
- **Strike-through (`strike`):** a red line drawn through the old record or cliché ("RAISE THE BAR").
- **Rubber stamp (`stamp`, `bigStamp`):** "PRE-ORDER", "SOLD OUT", "CONFIRMED", "EVER." The stamp slams in from 150% scale with a hit sound.
- **Tape bar (`tapeBar`):** a coloured strip across the eyes or mouth, with a word on it ("PART", "CENSORED", "SILENT"). It suits secrecy, fear and threat.
- **Tape strips (`tape`):** pinning prints to the page.
- **Text behind the subject:** a giant headline is drawn first and the cut-out rises in front, covering part of the word. Use it for the biggest beat.
- **Poster corner meta:** three small mono labels at the top ("TOPIC · A SHORT DOCUMENTARY · DATE"), drawn with a difference blend so they read on paper and on dark.
- **Source line:** a 22–24 px mono `SOURCE: …` under every stat.
- **Never use** rounded rectangles, pill buttons, app-style cards, drop-shadowed UI panels, emoji or stock icons.

## 7. Scene-pattern library (pick one per beat)
| Pattern | What happens | Best for |
|---|---|---|
| **Hook counter** | Duotone plate. A typewriter label is typed out, a giant number counts up with the voice, a marker-bar unit lands ("BILLION"), and the serif closer has an underline. | Opening number |
| **Logo reveal** | A treated location plate pulls back. A serif "that's" appears, then the logo scales in from 130% with blur and a glow and a flash. | Naming the subject |
| **Type behind subject** | A giant 2-line headline, then a cut-out rising in front, then 2–3 marker bars underneath. | "The biggest…", the hero beat |
| **Comparison page** | A paper page with torn prints spaced 1500 px apart. The camera whips down to each one *on its word*. Each has a mono label, a print with tape, a mono title, a big stat on a yellow bar, a note and a source. | "Bigger than X, Y, Z" |
| **Record smash** | The camera pulls back to show every record, red strikes run through each stat, and a giant red stamped word lands. | "Ever." / "All of them." |
| **Pile-up** | A counter while dozens of small prints rain into a pile. | Sales, users, copies, votes |
| **Paper cut-out headline** | Paper background with splatters, a cut-out from the bottom, three tilted bars at the top, and a stamp. | A statement about the subject |
| **Threat** | Red duotone, a serif connector, a giant red word behind the cut-out, a tape bar across the eyes, a slight jitter on the big word. | "The scary part", the twist |
| **Wall** | A grid of covers that zooms out slowly, turns red and B&W on the key word, with a typewriter line and black and red bars. | "Everyone else", the competition |
| **Calendar / timeline** | A newsprint calendar or timeline ruled with hard lines. Items fly off, red crosses mark them, and one date or event is highlighted in the accent colour. The camera then zooms into it. | Dates, schedules, eras |
| **Chart** | Graph paper with a print of the subject, a counter and a source. The line draws itself with a pulsing head. The twist line shoots off the top and the camera tilts up to follow. | Growth, decline, "imagine ×6" |
| **Rules list** | A B&W plate that hard-cuts with a flash on each item. Items are "01 02 03" in mono plus a headline on a yellow bar; earlier items dim to 40%. | "Fewer X. Bigger Y. Longer Z." |
| **Question** | Near-black with a faint face plate at about 15%. A typewriter line, then a headline. | The quiet before the end |
| **Split** | A horizontal split: gold plate on top, red wall below. Marker bars "THE EVENT" and "THE CASUALTY?", and the split line moves on the words. | Binary choices, winners and losers |
| **The line** | A B&W plate that turns gold. The cliché is struck through, then a gold bar slides across and the final line rides it. | The closing statement |

## 8. Motion
- **Everything is cued to words** with `wt(phrase,'word')`, usually with a 0.05 s lead so text lands as the word starts.
- **Reveal durations:** text 0.45–0.6 s (`eOutQ`), bars 0.26 s, stamps 0.25 s, prints 0.5 s with a slight overshoot (`eBack`), cut-outs 0.7 s rising 260–420 px.
- **The frame never stops:**
  - plates Ken Burns at 1.0→1.08–1.16 over the shot;
  - a global drift of ±5–7 px and ±0.003 rad;
  - cut-outs slowly push in by 4%;
  - the camera glides between items with `eIOexp`, which sits still, whips, then settles.
- **Exits:** most elements don't exit; the transition carries them out. Use `outAt` only when a frame must be cleared mid-shot.
- **Jitter:** only on threat words, about ±3 px at 24 Hz.

## 9. Transitions: continuous "loop in, loop out"
Cut about 0.1 s *before* the next line starts, so the new image is there when the voice arrives. Each transition carries movement through the cut, so the viewer never feels a hard edit.

| Transition | Feel | Use between |
|---|---|---|
| `zoom` | Push into A while B scales up from 80% with a soft blur dissolve | Same-energy beats, going deeper |
| `zoomOut` | Pull back from A while B settles from 125% | Revealing context, shifting to a darker mood |
| `whipUp` / `whipDown` | A vertical whip with motion blur; the new scene arrives from below or above | Energy up, lists, charts |
| `whipLeft` | A horizontal whip | Moving on to the next topic or exhibit |
| `flashCut` | A projector flash with a hard cut | Tension, a sudden silence before a question |

Match transitions to emotion:
- calm → calm: `zoom`;
- calm → dark: `zoomOut`;
- build → reveal: a whip;
- any → silence: `flashCut`.

## 10. Pacing
- 30–60 s total and 12–16 beats. Each beat is 1.5–4 s.
- Hold the hook number on screen for at least 1.5 s, and the closing line for at least 1.5 s before the fade.
- About every 8–10 s, change *something big*: background type (paper or dark), colour (the emotion) or scale (a giant word).
- One idea on screen at a time. If the voice says two things, use two beats.

## 11. Do / don't
| Do | Don't |
|---|---|
| Show the actual subject: real covers, real people, real places, real logos | Use generic stock (handshakes, laptops, random crowds) |
| Treat every image | Drop in a raw photo |
| Put a source under every number | Show numbers you can't back up |
| Use 3–4 type roles with big contrast in scale | Use 6 fonts, or everything the same size |
| Use tilted hard bars, tape and stamps | Use rounded boxes, cards or pills |
| Keep heads and faces whole and inside the safe zone | Crop heads at the top edge (pick another source image) |
| Change the colour when the emotion changes | Make it all rainbow, or all one colour |
| Keep the camera moving | Leave static slides between cuts |
