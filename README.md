# Documentary Agent by Rohaan (Claude Code plugin)

## Install (2 commands in Claude Code)
```
/plugin marketplace add rohaan480-web/documentary-agent
/plugin install documentary-agent@rohaan
```
Then **start a new session**. The welcome message appears as Claude's first reply, once.
After that, type `/style` to see it again, or `/style 1 <topic>` to make a video.

## Requirements
ElevenLabs API key (required), Node 18+, Python 3, ffmpeg. Missing Python and Node packages are installed automatically.

## Contents
- `.claude-plugin/marketplace.json`: the marketplace "rohaan"
- `plugins/documentary-agent/`: the plugin
  - `hooks/`: the start-up welcome
  - `skills/style/`: the agent (4 styles)
