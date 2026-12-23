# EarnEdits — Reel Editing Style Breakdown

**What was analysed:** the 5 most recent Shorts on EarnEdits' official YouTube channel (@earnedits-com, linked from earnedits.com). They are the same short-form edits the brand posts on Instagram (@earn.edits). Instagram itself could not be accessed from this session without a login. These may therefore not be the very latest Instagram reels, so check the newest Instagram posts against this list.

**Method:** each video was downloaded at 1080×1920, cut points were detected automatically (ffmpeg scene detection), and frames were pulled at 0 / 0.5 / 1 / 1.5 / 2 s (the hook), then every 2.5 s, plus 8–12 fps strips of the fast sections and the last 3 s. The audio was transcribed (Whisper) and its loudness measured. Frame sheets are in `frames/`.

| # | YouTube ID | Posted | Length | Topic | Category it matches |
|---|---|---|---|---|---|
| 1 | 4x5BFpBgGic | 17 Sep 2026 | 33 s | "Create an entire ad without filming": Higgsfield AI | SaaS & UI / Ai + Ae |
| 2 | 56se0m1LryY | 16 Sep 2026 | 39 s | James Dyson failed 5,126 times | Storytelling (+ VOX touches) |
| 3 | tNvy22M3gZU | 16 Sep 2026 | 29 s | Why being the Joker is better than being Batman | VOX / Retro collage |
| 4 | MwuD1TldQrI | 26 Jun 2026 | 49 s | NVIDIA RTX Spark "replaced the PC" (Computex 2026) | Retro + Mo-graph (+ SaaS UI) |
| 5 | eVriDLyWfZY | 25 Jun 2026 | 16 s | IShowSpeed "Champions": World Cup music edit | Viral / Hard Edit |

---

## 1. Higgsfield AI ad: "What if you could create an entire ad without filming anything?" (33 s)

**Format: process reveal.** The whole Short is a screen recording of After Effects. The top half is the composition viewer with all the layer handles, 3D axis gizmos and motion paths visible. The bottom half is the AE timeline, with its keyframes and coloured layer bars scrolling. The viewer never shows a clean render. This "watch the project file play" layout *is* the product demo.

- **Hook (0–2 s):** the opening question is spoken and typed word by word at the same time ("What if you could create…"). A lime-green blob background morphs behind it. At 1.5 s a 3D-tilted card flies in from the right, carrying a cascading collage of product and AI images. By 2 s, "An entire ad" is on screen. The curiosity comes from a question plus visible complexity: lots of moving handles.
- **Cuts:** only 4 hard cuts in 33 s, at 5.7, 6.9, 7.3 and 32.4 s. Scene changes happen *inside* the comp through animated transitions, not edits. Scenes change roughly every 2.5–3 s, synced to each VO sentence.
- **Transitions:** 3D card flips and fly-ins, scale-through zooms (a giant word "Anythi…" fills the frame and pushes through), a dark "Higgsfield" logo scene with glowing square particles, UI panels sliding in, and a photo-grid explosion ("Images").
- **Text:** a clean grotesk sans (Inter / Helvetica Now feel), black on white. The keyword in each line is coloured lime green: "Anything", "Grab the…". Text reveals word by word, timed to the VO. There's also a mini "Visual Styles" list card (Retro / Cyberpunk / Brutalist / Anime / Hyper-realism).
- **Palette:** white plus acid lime (#A6CE1F-ish) as the brand accent, with a dark-UI scene for contrast.
- **Motion:** 3D camera with parallax cards, soft blurred-gradient blobs, scale punch-ins, and UI mock-ups (an app window with a soda-can product shot, a generated character).
- **Footage vs graphics:** about 90% graphics and UI mock-ups, plus AI-generated stills of products and people. No live footage.
- **Sound:** calm, informative AI-style male VO with no gaps. A music/SFX bed runs under it throughout (no silence longer than 0.3 s). Loudness is about −16 LUFS.
- **Ending/CTA (27–33 s):** the VO says "Editors! Grab the After Effects project file on earnedits.com". A blue folder icon animates in, then the end card is a plain white frame with "Earnedits.com" in small type.

## 2. James Dyson: "He failed 5,126 times before becoming a billionaire" (39 s)

**Format: process reveal, version 2.** The finished 9:16 render sits as a rounded card in the upper-centre, over a blurred, darkened copy of itself. Below it is the AE 3D viewer, crowded with camera and motion-path gizmos, and a short timeline strip. The editors are showing off the craft.

- **Hook (0–2 s):** at 0.0 s, a blue sky with a light aircraft towing a "he failed" banner. Kinetic type says "he" in serif italic, then a black label reads "he failed". At about 1.0 s it hard-cuts to a B&W portrait of a dejected older man, with "5,126 times" in small white italic serif. The number is the hook.
- **Cuts:** only 3 detected hard cuts. Shots change through *camera moves inside 3D photo layouts* about every 2.5 s, one shot per VO clause.
- **Transitions:** 3D camera push-ins and orbits around cut-out photos (parallax), a paper-texture wipe at 20 s, and a newspaper front page ("James Dyson changes the way we clean forever") that spins in.
- **Text:** a small italic serif (Instrument Serif / Playfair Italic feel), white, centred low on the subject. It is understated, with one line per beat: "losing suction", "it failed", "but he didn't stop", "5,127". One bold black-box label appears in the opener.
- **Colour grade:** black-and-white for the "struggle" act (0–20 s). A single colour object is kept: the yellow vacuum cleaner and yellow prototype (colour isolation). It switches to warm full colour for the "success" act (a billionaire in front of a house, stage shots), then goes cool and grey for the desk end card. *The grade tells the story.*
- **Motion:** 3D parallax on cut-out stills, a slow push-in on every shot, and a gentle hand-held drift. Hands sketching prototypes are layered on paper.
- **Footage vs graphics:** mostly photorealistic, likely AI-generated stills animated in 3D, plus a newspaper graphic. Very little motion graphics.
- **Sound:** documentary-style male VO with no gaps, over a continuous emotional music bed. Loudness is about −16 LUFS.
- **Ending/CTA (34–39 s):** a top-down desk with a laptop, keyboard and phone. "EDITORS" appears in a bold italic serif, then a black tag reads "grab the project file on earnedits.com".

## 3. "Why being the Joker is better than being Batman" (29 s)

**Format: process reveal, version 3.** A small final-render window sits over a theatrical background (red velvet curtain plus a Renaissance-style Pierrot painting). Below it are a tiny preview and a dense AE timeline with dozens of colour-coded layers. There are no cuts at all (0 detected). It is one continuous camera move through a collage world.

- **Hook (0–2 s):** a vintage engraved sun on a spiral-ray background, then a Joker playing card drops in on clouds, then at 1.5 s a 3D flip into a red-and-black harlequin diamond pattern. A rhetorical-question title is read in VO: "Why being the Joker is better than being Batman."
- **Rhythm:** one new "page" every 2–3 s, driven by VO lines: "Batman has money, power, and respect." "But he's trapped by his past." "He follows rules."
- **Transitions:** card flips, frames-within-frames (ornate gold frames, a tarot-card Batman on a throne labelled "MONEY" and "POWER"), chain-wrapped mirrors, a cut-paper globe over cut-paper waves, a hand holding a Joker card over newspaper headlines, and a cityscape with a Batman silhouette in clouds.
- **Text:** a vintage engraved / tarot aesthetic. The labels look like tarot captions in a small serif, and a few bold white sans words appear ("BY HIS P…"). The end has a card-style "EDITORS" plus chunky "AEP" file icons.
- **Palette:** deep reds, black and white diamonds, gold and sepia. The CTA is a jarring flat neon yellow.
- **Motion:** 2.5D paper-cut parallax, depth layers, and continuous drift and rotation. Everything floats, so nothing is static.
- **Footage vs graphics:** all collage. Public-domain-style engravings, paintings, paper textures, comic-style Batman art and a Joaquin-era Joker still. There is no real video footage.
- **Sound:** a dramatic, deliberate VO with short pauses between lines, over a constant cinematic music bed. Loudness is about −16 LUFS.
- **Ending/CTA:** a grid-paper desk with tarot cards and a calculator, then "EDITORS" with AEP file icons, then a neon-yellow card with "EARNEDITS.COM" animating on. There is no spoken CTA in this one; the text carries it.

## 4. NVIDIA RTX Spark: "For 40 years the PC has been the same" (49 s)

**Format: clean full-screen render** (no AE UI). This is their most "finished reel" look, a news explainer in a retro-collage style.

- **Hook (0–2 s):** a beige 1984-style Macintosh floats in a sky with film grain. The camera tilts up into the clouds (0.5–1 s, motion-blurred), then tilts back down. "PC HAS BEEN THE SAME" stacks in heavy red type with a drop shadow, as the Mac lands on a floating grass island with a cloud puff and an orange sparkle sticker. The VO starts at 0.0: "For 40 years the PC has been the same…"
- **Cuts:** 15 hard cuts in 49 s, one every 3.1 s on average. A rapid burst of 4 cuts in 0.25 s (13.75–14.0 s) works as a glitch accent. The other scene changes are whip-pans or tilt-pans with heavy motion blur, landing on the new "table".
- **Transitions:** vertical whip-pans between textured surfaces (sky, then a red felt card table, then a blueprint grid, then a navy desk with crumpled paper, then a green cutting mat, then a desk with a CRT monitor). There are also slam-ins of bold title cards, a phone sliding up into frame (0.25–0.9 s burst) and stamp-style cards laid down one by one (Dell, ASUS, MSI, HP, Lenovo laptop "postage stamps").
- **Text:** ultra-heavy display sans (Druk / Anton / Impact-like weight), all caps, white and yellow on black ("NVIDIA JUST CHANGED THAT") or red with a black extruded shadow ("AT COMPUTEX 2026"). It has 3D extruded number tiles ("2 0 2 6"), a handwritten script signature ("Jensen Hua…"), and a UI-style rounded sans for the phone and chat screens ("What can I help with?"). Headlines are 2–4 words, centred and huge, filling about 80% of the frame width.
- **Palette:** saturated and tactile. Sky blue, felt red, crimson, a green cutting mat and orange paper, each scene with its own colour field. Film grain and paper texture sit over everything.
- **Motion:** scale-pop slam-ins with overshoot, whip-pan motion blur, 3D-tilted phone and tablet mock-ups, the Windows XP "Bliss" wallpaper on a monitor with a fake "AI agents become the new interface" dialog, and a typing animation in an AI chat box.
- **Footage vs graphics:** 100% graphics and mock-ups (props, devices, UI). No live action.
- **Sound:** a fast, punchy, almost unbroken male VO (about 52 s of speech in 49 s) over a constant beat. Loudness is about −16 LUFS.
- **Ending/CTA (43–49 s):** "AND THEN REPLACED IT" in heavy orange type on black. Then the earnedits.com homepage is shown on a phone lying on a checkered picnic cloth over green and red felt. The VO says "Editors, project file on earnedits.com, visit now and download it".

## 5. IShowSpeed "Champions": World Cup music edit (16 s)

**Format: pure hard edit** to a song. No VO, no AE UI. This is the "Viral / Hard Edit" category in its purest form.

- **Hook (0–0.25 s):** frame 1 is a B&W crowd photo, then it instantly floods with dozens of red rounded "AH" stickers (one per beat or vocal "ah"). Within 0.25 s the screen is full of pattern. At 0.5 s, kinetic lyrics start: "WE GOTTA RISE TO THE TOP".
- **Cuts:** 126 detected changes in 15.8 s, one every **0.12 s** on average (about 8 per second). Practically every frame or every other frame changes on the beat.
- **Transitions:** white organic splat or ink wipes (1.375 s), radial speed-line impact flashes ("END" punching through at 1.5 s), a smoke/grunge texture reveal, RGB-split and glitch frames, 3D extruded block text that a sword or object slashes through ("UNO-1 / DOS-2"), and a big extruded number "4" slam.
- **Text:** condensed heavy sans in caps (Bebas / Anton-like), white with some words in grey for rhythm. Lyrics are stacked and offset ("WE GOTTA / RISE / TO THE / WE RISE"). There is one chunky retro serif word in yellow ("EVERY**BODY**", Cooper Black feel) and red starburst stickers ("GIR", "NDO"). Text is huge, often cropped off the frame edges.
- **Palette:** strict red, black and white, with halftone and B&W photo treatment, red duotone, white outline strokes around cut-out subjects, and small yellow star accents.
- **Motion:** camera shake on hits, quick scale punches, flicker, a rotating Polaroid collage (pinned photos of Speed around a pile of footballs), and chromatic glitches.
- **Footage vs graphics:** a mix of real footage and photos of the athlete (cut-outs with stroke and halftone treatment), an Instagram-post UI screenshot ("10M likes") and dense graphics.
- **Sound:** the track itself, a hype, chant-driven pop/anthem, the IShowSpeed "Champions" song. No VO; every visual change is beat-matched. This is the loudest of the five, at about −15 LUFS.
- **Ending:** a sudden stop on the beat with an extruded "4" and a speed-line slash. There is **no CTA** in the video; the CTA lives in the caption and title ("edited on After Effects #earnedits").

---

## Overall signature style

1. **"Show the timeline" content.** 3 of the 5 Shorts are screen recordings of After Effects playing the edit, with gizmos, motion paths and the timeline visible. Because they sell AE project files, the complexity *is* the selling point: viewers see the final look and the effort behind it at the same time.
2. **One scene per sentence.** In the VO-led pieces, each spoken clause gets its own visual beat, about every 2.5–3 s. Words appear on screen as they are spoken, but only 1–4 words at a time, never full subtitles.
3. **Collage-world 3D camera.** Instead of cutting, the camera moves through a 2.5D world of cut-out photos, paper, props, devices and textured "tables". Changes happen through whip-pans, 3D card flips, push-throughs and parallax. Hard cuts are rare (0–4 per reel) except in hard edits.
4. **Tactile retro texture.** Film grain, paper, felt, grid mats and halftone, plus objects: vintage computers, playing cards, newspapers, stamps, Polaroids, picnic cloths. Real-world surfaces are shot top-down.
5. **Story structure.** A provocative number or question hook in the first second, then a tension or contrast act, a turn ("but he didn't stop" / "and then replaced it"), and a one-line moral.
6. **Grade as narrative.** Each act or scene gets a distinct colour field (B&W struggle, then warm success; sky, then felt, then grid). The palette is saturated, with one or two accent colours: lime, red, yellow or orange.
7. **Typography:** three recurring voices.
   - an ultra-heavy all-caps display sans (headlines, hype),
   - a small elegant italic serif (storytelling captions),
   - a clean grotesk or UI sans (tech and SaaS),

   each with one accent colour on the keyword.
8. **AI voiceover over a constant music bed.** Calm, documentary or explainer delivery with no dead air (no silence longer than 0.3 s in any reel), mixed loud for mobile (−15 to −16 LUFS integrated).
9. **Length:** 16 s for a music hard edit, about 30–50 s for VO stories.
10. **Ending:** a fixed CTA formula, a spoken *"Editors, grab the After Effects project file on earnedits.com"*, over a desk or device end scene. The site is shown on a phone or as a tag on a desk, and a flat-colour EARNEDITS.COM card sometimes closes it.

## How the reels map to the earnedits.com categories

| Site category | Site's own description | What the reels actually show |
|---|---|---|
| **VOX Edits** | "maps, annotations and layered documentary visuals" | Present as *layered documentary collage*: Joker/Batman frames-within-frames, the Dyson newspaper. **No maps or arrow annotations** appear in these 5. VOX here means collage depth, not the classic Vox map-and-highlighter look. |
| **Retro Edits** | "film grain, vintage colour, archive cuts" | Strong in NVIDIA (grain, 1984 Mac, Windows XP Bliss, playing cards) and Joker (engravings, tarot). Retro is their **dominant aesthetic across categories**, not just one product line. |
| **SaaS & UI** | "interfaces → animated walkthroughs" | Higgsfield (app windows, product-to-ad flow) and NVIDIA (phone newsroom, AI chat box, earnedits.com on a phone). The UI is always **placed inside a physical/retro scene** (phone on felt, tablet on a desk), not a flat SaaS gradient. |
| **Mo-graph Edits** | "type, shapes, graphic elements with rhythm" | NVIDIA's slam-in titles, extruded "2026" tiles and stamp cards; Higgsfield's kinetic type. Mo-graph is the **connective layer** in every reel, not a standalone style. |
| **Storytelling Edits** | "hook, turning point, final frame that lands" | Dyson is the clearest example: number hook, "but he didn't stop" turn, moral close. Joker and NVIDIA use the same arc. **Every VO reel follows this structure.** |
| **Viral / Hard Edit** | "punchy hooks, bold captions, fast cuts" | Only the IShowSpeed edit (about 8 cuts/s, beat-synced lyrics, splats, shake). It is **very different** from the other reels: much faster and with no VO. |
| **Ai + Ae Workflow** | "AI-generated visuals into AE" | Implied throughout: photoreal Dyson stills, Higgsfield product and character shots. The Higgsfield reel is literally about an AI-to-ad workflow. |

**Takeaway:** the site splits styles into tidy categories, but the reels mostly **blend** them. A typical EarnEdits reel is *Storytelling structure + Retro texture + Mo-graph titles + UI mock-ups*, built as a 3D collage world. Viral / Hard Edit is the one style that stays separate (music-driven, no VO). VOX in their sense means layered documentary collage, not maps.

---

## Checklist: make an original reel in this style

Use your own topic, script, images and music. Borrow the *techniques*, not their scenes, characters or layouts.

**Pre-production**
- [ ] Pick a topic with a **number or contrast hook** ("tried 400 times", "X is better than Y", "for 40 years nothing changed").
- [ ] Write a 70–110 word script (about 30–45 s): **Hook → 3–5 fact beats → turning point ("but…" / "and then…") → one-line moral → CTA.**
- [ ] Split the script into beats of 1 clause each, about 2.5–3 s per beat. One beat = one scene.
- [ ] Choose **one texture world**: grain + paper, felt table, grid cutting mat, or vintage engravings. Choose **one accent colour** for keywords.
- [ ] Choose **2 typefaces max**: a heavy display sans for slams, plus either an italic serif (story tone) or a grotesk/UI sans (tech tone). Use your own licensed fonts.

**Assets**
- [ ] Gather or generate cut-out stills: subjects, props, devices, newspapers, cards. Remove backgrounds. AI images are fine if they're yours.
- [ ] Build UI mock-ups yourself (phone, chat box, browser) if the topic is tech.
- [ ] Record or generate a **clear VO**: confident, explainer pace, no long pauses. Pick a royalty-free music bed, or a licensed track for a hard edit.

**Build in After Effects**
- [ ] 1080×1920, 30 fps (24 for a filmic story). Add a grain and paper overlay on top of everything.
- [ ] **Hook in 0–1 s:** the first word of the VO lands on frame 1. Show a bold image plus a 1–3 word typed or slammed title. Add a camera move (tilt, push or 3D flip) by 0.5 s so the first second is never static.
- [ ] Set each beat on a **2.5D layered "page"** (3D layers, a 3D camera, depth spacing), with a slow push-in and parallax.
- [ ] Move between beats with **whip-pans with motion blur, 3D card flips, scale-throughs or paper wipes** instead of plain cuts. Aim for 0–5 hard cuts per 30 s, plus one 3–4 frame glitch burst as an accent.
- [ ] Text reveals **word by word in sync with the VO**, 1–4 words on screen, keyword in the accent colour. Headlines slam in with overshoot; story captions fade or type on small and centred.
- [ ] Use the **grade to mark acts** (e.g. desaturated problem, then warm or colour resolution). Keep one colour-isolated object as a motif if it fits.
- [ ] Sprinkle mo-graph details: sparkle stickers, starbursts, stamps, extruded numbers, a signature scribble.
- [ ] Optional "process" version: export a second cut that screen-records your AE comp with the gizmos visible and the render floating above it, to show the craft.

**Sound & finish**
- [ ] VO continuous, music bed ducked under it, whooshes on every whip-pan, impacts on every slam-in. No silence over 0.3 s.
- [ ] Mix to about −14 to −16 LUFS integrated, peaks under −1 dBTP.
- [ ] Length: 30–45 s for a story, 12–18 s for a hard edit.
- [ ] **Ending:** a moral line, then a clean end scene (desk, device or flat colour card) with *your* CTA, spoken and shown as a short tag. Keep it under 5 s.

**Hard-edit variant (music-led)**
- [ ] 12–18 s, no VO. Change visuals on every beat (about 4–8 changes/s at peaks).
- [ ] Stick to a 2–3 colour palette (e.g. red / black / white), halftone and duotone cut-outs with white outlines.
- [ ] Lyric typography in a condensed heavy sans, stacked and cropped off the frame, alternating white and grey.
- [ ] Ink/splat wipes, speed-line impact flashes, camera shake on hits, RGB-split frames. End hard on the final beat.
