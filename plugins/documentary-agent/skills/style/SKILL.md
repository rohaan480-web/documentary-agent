---
name: style
description: Documentary Agent by Rohaan. Makes vertical (9:16) documentary reels on any topic in 4 styles, invoked as "/style <1-4> <topic>". 1 Archive Print (paper, black and white, halftone, film grain); 2 Explainer (maps, charts, article cards, presenter UGC; needs the user's talking-head footage); 3 Cute Comic (fully 2D-animated chibi comic with a voice cast); 4 Vox-style explainer (paper collage, highlighter, marker notes, 12 fps motion). Use whenever the user types /style (with or without arguments), mentions the Documentary Agent or Rohaan's agent, has just installed this skill and asks what it does or how to start, or asks for a documentary reel in one of these styles. Always begins by showing the welcome message (WELCOME.md). Requires an ElevenLabs connection.
---

# Documentary Agent (by Rohaan)

## Step 0: Welcome (always first)
- If the marker file `~/.documentary-agent/welcomed` does not exist, **or** the user typed `/style` with no arguments, **or** they asked for help:
  1. Output the full contents of `WELCOME.md` (next to this file) **verbatim, as your first message**, before anything else.
  2. Then run `mkdir -p ~/.documentary-agent && touch ~/.documentary-agent/welcomed`.
- On claude.ai, where files don't persist, show the welcome at the first `/style` of each conversation.
- If `/style` had no arguments, stop after the welcome and the connection check (Step 1).

## Step 0.5: Setup
Run `bash <this folder>/shared/scripts/setup.sh`. It installs any missing Python or Node packages and warns if ffmpeg is missing. Say only one line about it unless something fails.

## Step 1: ElevenLabs connection (required, a hard gate)
Run: `python <this folder>/shared/scripts/tts_elevenlabs.py --check`
- **✅ connected:** tell the user in one line ("✅ ElevenLabs connected, N characters left") and continue.
- **❌ not connected:** do **not** research, write, render or create files.
  - Show the "Step 1: Connect your ElevenLabs account" section from `WELCOME.md`.
  - In Claude Code on the web, call the `request_credential` tool (host `api.elevenlabs.io`, header `xi-api-key`, display name "ElevenLabs API key") so the user can paste the key securely. Then re-run the check.
  - Locally, ask them to `export ELEVENLABS_API_KEY=...` and restart.
  - Never accept the key pasted into chat. Never fall back to another voice engine.

## Step 2: Parse the command
`/style <N> <topic>`. N is 1–4; anything after it is the topic.
- No topic: ask for one and suggest three that suit that style.
- **Style 2:** before anything else, tell the user it needs their raw UGC talking-head footage. Ask them to upload it now, or to type `placeholder` to preview with "YOUR UGC WILL COME HERE" slots.

## Step 3: Make the video (common pipeline)
1. **Scaffold:** `bash <this folder>/shared/scripts/new_project.sh <N> ~/reels/<slug>`
2. **Research:** facts with sources (web search). Every number on screen gets a source line. Flag anything "reported" or "estimated". Never invent quotes. Real people never speak in a synthetic voice; only verified quotes, read by the narrator and labelled with their source.
3. **Script:** write it in the style's own structure (see the style's `STYLE.md`), then **show it to the user and wait for approval**.
4. **Voice:** write `script.json` (`[text, pause, speed, voice_or_role, role]` per line, plus `"style": N`), then run `python tts_elevenlabs.py script.json build/` and `python envelope.py build/vo_raw.wav build/env.js`.
5. **Visuals:** gather or draw the images per the style. Write the shots in `scene.html`, timed to words with `wt(i,'word')`. Use the template scene as a pattern, not as content.
6. **Check frames first:** `node render.js . build/timings.json /tmp/check <frame,list>`, tile them into a contact sheet, look at it and fix problems. The QA rules are in `styles/1-archive-print/references/qa-checklist.md` and apply to every style.
7. **Full render:** `node render.js . build/timings.json build/frames all` (run it in the background).
8. **Sound:** the user's licensed music and SFX go in `music/` and `sfx/`. `cues.json` places them on words. **Each sound effect is used once, and kept quiet** (gain 0.12–0.25). The voice is always on top. Then run `python audio.py build/vo_raw.wav build/timings.json build/mix.wav cues.json`.
9. **Encode:** `bash encode.sh . <name>` gives the MP4, a ~1 MB preview and a contact sheet. Show the preview (an artifact player page if available) and send the MP4.
10. **Revisions:** apply them, re-render only what changed, and send again.

## The styles: read the style's STYLE.md before starting
| N | Folder | Look | Voice (ElevenLabs default) |
|---|---|---|---|
| 1 | `styles/1-archive-print` | Paper archive, B&W/halftone, emotion colours, film grain | Alice (British female) |
| 2 | `styles/2-explainer` | Maps, bar races, article cards, flow diagrams, captions, UGC presenter | Brian (deep male), no echo |
| 3 | `styles/3-comic` | 2D chibi comic, panels, bubbles, bursts, cast | Lily narrator + cast (Jessica, George, Daniel, Liam) |
| 4 | `styles/4-vox` | Paper collage, stickers, highlighter, marker notes, 12 fps | Matilda (calm, curious) |

**Rule:** the four styles never share fonts, music, sound effects, transitions or voices. Keep them distinct.
