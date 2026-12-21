# Style 4: Vox-style Explainer

- **Script:** **one driving question**, answered step by step.
  - The narration is written first and the visuals are cut to it, one idea per paragraph.
  - Order: the question, the key concept defined, context in short beats, evidence (documents, maps, data), the twist, the answer.
  - Calm, curious, never hype. Show sources on screen.
- **Voice:** ElevenLabs Matilda (calm, curious).
- **Visuals:**
  - cream paper with a faint grid;
  - full-colour photo **stickers** (cut-out with a white border; for people use rembg `birefnet-portrait`, then add the border and shadow);
  - document cards with a **yellow highlighter** (`highlight`, `hlWord`);
  - **hand-drawn marker** circles and arrows that draw themselves (`markerCircle`, `markerArrow`, `compBox`);
  - Caveat handwriting notes (`hand`);
  - kinetic type (`kin`, `typed`).
- **Motion:** graphics move on **12 fps steps** (`S()`, `st()`), with slow pushes. Transitions are a camera-blur cut (`blurcut`) and a stepped slide (`slide4`).
- **Fonts:** Libre Franklin and Caveat.
- **Sound:** soft paper slide, card place, marker lines, marker circle, pen scribble, pen click, tape peel, paper fold, lock and unlock, vinyl needle. **Each is used once**, quiet (0.13–0.2). Music: a mellow synth sequence, quiet.
- **Performance:** never use live `shadowBlur` on big images; bake shadows into the PNG. Cache paper textures (as the template does).
- **Template:** `engine/scene-template.html` (the "Why did Taylor Swift record the same albums twice?" demo).
- **Example:** `example/` frames.
