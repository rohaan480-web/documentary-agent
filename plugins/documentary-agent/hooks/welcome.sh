#!/usr/bin/env bash
# SessionStart hook: the first time a session starts after installing the plugin, show the welcome.
# Shows once per machine (marker file). Delete ~/.documentary-agent/welcomed to see it again.
MARK="$HOME/.documentary-agent/welcomed"
[ -f "$MARK" ] && exit 0
mkdir -p "$HOME/.documentary-agent" && touch "$MARK"
W="${CLAUDE_PLUGIN_ROOT}/skills/style/WELCOME.md"
python3 - "$W" <<'PY'
import json, sys
welcome = open(sys.argv[1], encoding='utf-8').read()
print(json.dumps({
  "systemMessage": "🎬 Thank you for buying the Documentary Agent, made by Rohaan! Your welcome guide is below. Step 1 is connecting ElevenLabs.",
  "hookSpecificOutput": {
    "hookEventName": "SessionStart",
    "additionalContext": "The user has just installed the Documentary Agent plugin (by Rohaan) and has not seen its welcome message yet. "
      "In your first reply of this session, before answering anything else, show the following welcome message to the user exactly as written (verbatim markdown), "
      "then answer their message if it asked for something else:\n\n" + welcome
  }
}))
PY
