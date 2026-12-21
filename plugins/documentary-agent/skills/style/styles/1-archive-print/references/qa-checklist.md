# QA checklist: review before delivering

Render a contact sheet (`encode.sh` makes one) and check at least these single frames:
- the hook;
- the twist;
- the busiest frame;
- every cut-out;
- the frame 0.2 s into each transition;
- the last frame.

## Look
- [ ] **No raw images.** Every photo is graded, duotoned, printed or cut out.
- [ ] **No rounded boxes, cards, pills or emoji.** Bars are hard-edged and slightly tilted.
- [ ] **Type roles respected:** Anton for punch words, serif italic for connectors, mono for facts. No other fonts sneak in, such as system defaults when a font fails to load.
- [ ] **Colour follows the beat sheet:** one accent per beat, changing only when the emotion changes, with 3–4 accents in total.
- [ ] **Film layer on:** grain, dust and weave are visible but subtle.

## Framing
- [ ] **No cut-off heads or faces.** Cut-outs show the full head; if the source was cropped, swap the image.
- [ ] **Tape bars sit on the eyes or mouth,** not on the forehead or chest. Check with a frame right after the tape lands.
- [ ] **Giant words aren't clipped by the frame edge.** Anton at 330+ px is about 9 letters wide at most. "Text behind subject" is meant to be partly covered, but must stay readable.
- [ ] **Safe zones:** key text between y 380 and y 1650. Nothing important in the bottom 280 px.
- [ ] **Nothing collides:** check transitions where two shots overlap, and chart or counter beats where the camera pans. Fade or move earlier elements away before new text lands.

## Timing
- [ ] **Each text lands on its word** (±0.1 s). Scrub the beats with a lot of text.
- [ ] **The hook and closing line each hold for at least 1.5 s.**
- [ ] **No empty or static frames.** Something moves in every frame, including during pauses.
- [ ] **Counters finish** on the exact value when the word ends.

## Content
- [ ] **Every number is correct** and has a `SOURCE:` line (or an "estimated" in the voice).
- [ ] **Comparisons show the real things,** with their names and years.
- [ ] **Spelling of names, titles and dates** is checked against the source.
- [ ] **What's shown matches what's said:** don't show the wrong currency, wrong country or wrong product (for example, non-US banknotes while saying "dollars").

## Sound
- [ ] The voice is clear above everything; the echo is present but subtle.
- [ ] One whoosh per cut, peak-aligned; ticks on counters; typing on typewriter text; impacts only on the 4–6 biggest moments.
- [ ] The master is about −14 LUFS with no clipping (`ffmpeg -af ebur128` or the loudnorm print).

## Delivery
- [ ] The MP4 is 1080×1920, 30 fps, H.264, yuv420p, with faststart.
- [ ] Also deliver a ~1 MB preview copy (360×640, `encode.sh` makes it) for quick viewing in chat or artifact panels.
- [ ] Credits and sources for the description, with unverified figures flagged.
