# 🎬 Thank you for buying the Documentary Agent
**Made by Rohaan**

You now have a documentary video agent that turns any topic into a finished vertical reel (9:16, about 30–75 seconds). It researches and writes the script, voices it, gathers or draws the visuals, animates everything to the voice and mixes the sound.

---

## ⚠️ Step 1: Connect your ElevenLabs account (required)
This agent uses **ElevenLabs** for natural, human-quality narration and character voices. **It will not create any video until ElevenLabs is connected.**

**How to connect (2 minutes):**
1. Create or sign in to your account at **elevenlabs.io**. A paid plan is recommended for commercial use and longer videos.
2. Go to **Profile → API Keys** and create a key. Give it **Text to Speech** access.
3. Add the key:
   - **Claude Code on the web (cloud):** when the agent asks, paste the key into the secure **"ElevenLabs API key"** form. It is stored as a secret for `api.elevenlabs.io`, and the agent never sees it.
   - **Claude Code on your computer:** set it before starting Claude: `export ELEVENLABS_API_KEY=your_key_here`
4. Type `/style` to check the connection. You'll see **"✅ ElevenLabs connected"**.

**Costs:** voices use your ElevenLabs character credits. A typical 60-second video uses about 1,000–1,500 characters.

---

## How to use it
Type a style command, then your topic:
```
/style 1 The rise of Nvidia
```
The agent shows you the script first. After you approve it, it renders the video and gives you a preview and a download. Type `/style` on its own to see this message again.

## The 4 styles

**/style 1: Archive Print**
Documentary evidence on paper. Black-and-white and halftone photos, torn-paper prints with tape, cut-outs with dotted outlines, marker-bar headlines, stamps and strike-throughs, film grain. Each part of the story gets its own colour for its emotion: green for money, red for threat, gold for the win.
*Best for: records, rivalries, "how X changed Y", history, true stories.*

**/style 2: Explainer** 🎥 *Needs your UGC footage*
A storytelling explainer: cold-open story, a question hook, animated world maps, bar-chart races, highlighted article cards, flow diagrams, red callouts, punchy label boxes and word-by-word captions.
**⚠️ This style needs your own raw UGC footage:** a talking-head clip of you or your presenter speaking to camera, ideally filmed vertically on a plain or green-screen background. Your clip goes wherever the preview shows **"YOUR UGC WILL COME HERE"**. No clip yet? Type `placeholder` to make a preview first.
*Best for: explainers, business breakdowns, news and current affairs, "how is this possible?" topics.*

**/style 3: Cute Comic (2D animated)**
A fully animated comic: cute chibi characters, comic panels, speech bubbles, "KABOOM!" bursts, a narrator and a small voice cast, cartoon sound effects. Everything is drawn in code, so there are **no photos and no copyright worries**.
*Best for: biographies, success stories, history, kids and family topics, light-hearted explainers.*

**/style 4: Vox-style Explainer**
Calm, curious and clever. One big question answered step by step: clean paper collage, colour photo stickers, yellow highlighter on documents, hand-drawn marker arrows and circles, kinetic type and 12 fps "hand-made" motion.
*Best for: "why does…?" questions, business and culture deep-dives, policy, money and media stories.*

## Tips
- Give a clear topic plus an angle, e.g. `/style 4 Why are airplane seats getting smaller?`
- After the preview you can ask for changes: "faster voice", "different music", "fix the image at 17s".
- Music and sound effects aren't included because of their licences. The agent lists exactly what to download (Epidemic Sound, Artlist, Pixabay or Freesound), or uses what you provide.

## ⚠️ Disclaimer
- **Facts:** the agent researches and shows a source line under every number, but you are responsible for checking all figures before you publish. Numbers marked "reported" or "estimated" are not official.
- **Images and copyright:** videos may use logos, posters, thumbnails and photos owned by others, for commentary and news. That is not a licence. Platforms may still claim, mute or remove content, and you publish at your own risk.
- **No affiliation:** this agent and its videos are not affiliated with, endorsed by, or sponsored by any person, brand or company shown in them.
- **AI voice:** voiceovers are AI-generated. Don't use the agent to impersonate real people or make false claims about them. Real people never "speak" in a synthetic voice; only verified quotes are shown, read by the narrator.
- **Results vary:** video quality depends on the topic, the images available, your ElevenLabs voices and the requirements below. The agent is provided as is, without guarantees.
- **Requirements:** Claude Code (web or desktop) with Node, Python 3 and ffmpeg. The cloud version has these already.

© 2026 Rohaan. For personal use by the buyer. Do not resell or redistribute.

---

# Installation (read this first)

**Important:** sending this zip as a chat attachment does not install it. Claude will only inspect the file. Install it as a skill:
- **claude.ai:** Settings → Capabilities → Skills → **Upload skill** → choose this zip. Then type `/style` in any chat.
- **Claude Code:** put the `style` folder in `~/.claude/skills/`, then type `/style`.

After installing, type `/style`: this welcome message appears as the agent's first reply.

---


## Install
- **Claude Code (desktop, CLI or web):** unzip and put the `style` folder in `~/.claude/skills/` (for all projects) or `<your-project>/.claude/skills/` (for one project). Then type `/style`.
- **claude.ai (Claude app):** Settings → Capabilities → Skills → **Upload skill** → choose this zip. Then ask: "/style 1 The rise of Nvidia".
  - Rendering needs code execution with Node, Python and ffmpeg. Claude Code is the recommended place to run it.

## Requirements
- **ElevenLabs account and API key** (required; see `WELCOME.md`).
- Node 18+ with Playwright (Chromium), Python 3 with numpy, scipy, pillow and soundfile, and ffmpeg. Optional: `rembg[cpu]` for cut-outs.

## What's inside
| Path | What |
|---|---|
| `SKILL.md` | The agent's instructions: welcome → ElevenLabs gate → `/style N topic` pipeline |
| `WELCOME.md` | Thank-you message, ElevenLabs setup, how to use, the 4 styles, disclaimer |
| `shared/` | Render engine (`doc-kit.js`), renderer, audio mixer, encoder, ElevenLabs voice script, project scaffolder, preview player |
| `styles/1-archive-print/` | Style 1 guide, template, fonts, paper textures, full reference docs, example |
| `styles/2-explainer/` | Style 2 guide, explainer kit, map data, template, fonts, example |
| `styles/3-comic/` | Style 3 guide, toon, comic and props kits, template, fonts, example |
| `styles/4-vox/` | Style 4 guide, template, fonts, example |
| `extras/claude-code-welcome-hook/` | Optional: show the welcome every time Claude Code starts |
| `CREDITS.md` | Fonts, licences, what isn't included |
