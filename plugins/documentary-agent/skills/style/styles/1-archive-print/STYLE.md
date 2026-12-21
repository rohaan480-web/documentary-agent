# Style 1: Archive Print

**Look:** documentary evidence on paper. Read `references/style-guide.md` (full rules), `color-psychology.md`, `story-structure.md`, `sound-design.md`, `sourcing-and-licensing.md` and `qa-checklist.md`.

- **Script:** punchy one-liners. Hook number, then name it, scale, comparison with the real record-holders, a one-word punch, the twist, consequences, a question and a quotable closing line (`references/story-structure.md`).
- **Visuals:** nothing raw. Every photo is treated with `prep.py` (`treatments.json`):
  - `doc`: black-and-white documentary grade;
  - `duo`: duotone with halftone dots, coloured by the beat's emotion;
  - `prints`: torn-paper prints;
  - `cutouts`: B&W subject with a halftone-dot outline (rembg; for people use the `birefnet-portrait` model);
  - `walls`: grids of covers or faces.
- **Type:** Anton (punch words), Instrument Serif italic (connectors), IBM Plex Mono (facts and sources).
- **Graphic language:** hard-edged tilted marker bars, stamps, strike-throughs, tape bars. **No rounded boxes.**
- **Motion:** word-synced, motion blur. Transitions: zoom, zoomOut, whips, flashCut.
- **Sound:** a voice with a light room echo (`"echo": 0.10`), a generated synthwave bed or the user's music, and SFX from the list in `references/sound-design.md`.
- **Voice:** ElevenLabs Alice (documentary British female).
- **Template:** `engine/scene-template.html` (demo shots: hook counter, comparison page, threat, question, split, closing line).
- **Example:** `example/` (GTA 6 beat sheet and frames: reference only, copyrighted art at low resolution).
