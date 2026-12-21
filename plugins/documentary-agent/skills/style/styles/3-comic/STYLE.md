# Style 3: Cute Comic (2D animated)

Everything is drawn in code: no photos, no logos.

- **Script:** a comic with a cast.
  - The narrator speaks in caption boxes; illustrative characters (friend, investor, mission control, crowd) speak in bubbles.
  - Use sound-effect words (KABOOM!, ORBIT!), a running joke, a callback and a moral.
  - Add the "Dramatized comic" tag.
  - **A real person never speaks in a synthetic voice.** Only a verified quote, read by the narrator, with a "Real quote · source, year" tag.
- **Voices** (ElevenLabs, set per line in `script.json` by role): narrator Lily, friend Jessica, investor George, control Daniel, engineers Liam.
- **Drawing kits:**
  - `toon-kit.js`: world, buildings, shop, base shapes.
  - `comic-kit.js`: `chibi()` characters with expressions (stars, shock, worried, happy), `panel()`, `narration()`, `speech()`, `thought()`, `burst()`, `speedLines()`, `sparkle()`, `comicTitle()`.
  - `comic-props.js`: rockets, money bags, coins, cars, wallet, batteries, space station, crown, plane, map helper, `narrate()` typing boxes, `talking()`/`mouthFor()` lip-flap from the voice envelope.
- **Fonts:** Bangers (titles and shouts), Comic Neue (captions and bubbles).
- **Transitions:** page-flip, circle iris, pop-in.
- **Sound:** cartoon set: boing, pop, slide whistle, marimba hits, countdown beep, cartoon explosion, rocket launch, crowd cheer, coins, fail trumpet, twinkle. Music: a playful xylophone or ukulele bed.
- **Template:** `engine/scene-template.html` (the "Rocket Four" demo). Map pages need `geo/world.js`.
- **Example:** `example/` (frames and a style frame).
