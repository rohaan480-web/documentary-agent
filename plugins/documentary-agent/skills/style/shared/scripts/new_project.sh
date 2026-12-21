#!/usr/bin/env bash
# Create a project for one style.  Usage: new_project.sh <style 1-4> <project-dir>
set -e
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"; N="$1"; P="$2"
[ -z "$P" ] && { echo "usage: $0 <1|2|3|4> <project-dir>"; exit 1; }
SD=$(ls -d "$ROOT"/styles/"$N"-* | head -1); [ -d "$SD" ] || { echo "no style $N"; exit 1; }
mkdir -p "$P"/{img,tx,cut,build,sfx,music,preview}
cp "$ROOT"/shared/engine/doc-kit.js "$ROOT"/shared/scripts/{render.js,audio.py,encode.sh,prep.py,tts_elevenlabs.py,envelope.py} "$P"/
cp "$ROOT"/shared/scripts/preview_player.html "$P"/preview/index.html
cp -r "$SD"/fonts "$P"/; [ -d "$SD"/geo ] && cp -r "$SD"/geo "$P"/
[ -d "$SD"/textures ] && cp "$SD"/textures/* "$P"/tx/
[ -d "$SD"/demo-images ] && cp "$SD"/demo-images/* "$P"/img/
cp "$SD"/engine/*.js "$P"/ 2>/dev/null || true
cp "$SD"/engine/scene-template.html "$P"/scene.html
cp "$SD"/engine/script.example.json "$P"/script.json; cp "$SD"/engine/cues.example.json "$P"/cues.json
[ -f "$SD"/engine/treatments.example.json ] && cp "$SD"/engine/treatments.example.json "$P"/treatments.json
echo "Style $N project ready at $P — follow $SD/STYLE.md"
