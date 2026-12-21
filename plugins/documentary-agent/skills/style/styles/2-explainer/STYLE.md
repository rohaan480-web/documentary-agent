# Style 2: Explainer (needs UGC)

**Before starting:** tell the user this style needs their raw UGC talking-head clip. Ask them to upload it, or type `placeholder`.

- **Script structure (9 parts):**
  1. Cold open: a date, a place and a character.
  2. Question hook: a puzzle.
  3. Background, with a "Let's look at the numbers" chapter card.
  4. Data, with sources.
  5. Contrast: "But…"
  6. Analogy: "Think about it like…"
  7. Summary in one line.
  8. Both sides: "Genius? Maybe. But…"
  9. Ask the audience: "Tell me in the comments."
- **Voice:** ElevenLabs Brian (confident male), **no echo** (`"echo": 0`).
- **Visuals** (all in `engine/explainer-kit.js`):
  - `presenter()`: the UGC slot. With real footage, replace it by drawing the user's clip (green-screen keyed or a cut-out video) at the same spot.
  - `worldMap()`, `pin()`, `arc()`: maps, pins and routes.
  - `raceBar()`: bar-chart races.
  - `articleCard()`: paraphrased article with a highlighter sweep. No fake mastheads; credit the source.
  - `node()`: flow diagrams.
  - `labelBox()`: red and yellow label boxes.
  - `bigNum()`: counters.
  - `circleCallout()` and `arrowDraw()`: red callouts.
  - `card()`: screenshot cards.
  - word-by-word captions, drawn automatically.
- **Fonts:** Archivo only (heavy weights).
- **Transitions:** punch, push, glitch, spin, stripes. No zooms, whips or flashes.
- **Sound:** tech swooshes, UI ping, camera shutter, marker highlight, data glitch, a rolling counter (`"type": "roll"`), a deep boom, a bubble pop, a paper slide and a reverse riser. Each is used once and kept quiet. Music: a curious or investigative pulse (`"music_file"` in `cues.json`).
- **Template:** `engine/scene-template.html` (the "How Dubai got rich" demo).
- **Example:** `example/` frames.
