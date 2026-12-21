#!/usr/bin/env bash
# Encode frames + mix into the final vertical MP4 (and a small preview copy).
# Usage: scripts/encode.sh <projectDir> [name]
set -e
P=${1:-.}; NAME=${2:-reel}
ffmpeg -y -loglevel error -framerate 30 -i "$P/build/frames/f_%05d.jpg" -i "$P/build/mix.wav" \
  -c:v libx264 -preset slow -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k \
  -af loudnorm=I=-14:TP=-1.5:LRA=11 -shortest -movflags +faststart "$P/$NAME.mp4"
ffmpeg -y -loglevel error -i "$P/$NAME.mp4" -vf scale=360:640:flags=lanczos,fps=24 -c:v libx264 -preset veryslow -crf 33 \
  -pix_fmt yuv420p -c:a aac -b:a 56k -ac 1 -movflags +faststart "$P/${NAME}_preview.mp4"
# contact sheet for a quick visual check
DUR=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$P/$NAME.mp4")
FPS=$(python3 -c "print(16/float('$DUR'))")
ffmpeg -y -loglevel error -i "$P/$NAME.mp4" -vf "fps=$FPS,scale=180:320,tile=8x2" -frames:v 1 "$P/${NAME}_sheet.jpg"
ls -la "$P/$NAME.mp4" "$P/${NAME}_preview.mp4" "$P/${NAME}_sheet.jpg"
