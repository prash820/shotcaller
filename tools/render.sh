#!/bin/bash
# Captures every frame in parallel, then encodes the film with its sound.
# Usage:  tools/render.sh <page.html> <seconds> <audio.wav> <out.mp4> [jobs]
set -euo pipefail
HTML=$1; DUR=$2; AUDIO=$3; OUT=$4; JOBS=${5:-3}; FPS=${FPS:-30}
HERE="$(cd "$(dirname "$0")" && pwd)"
FR="$(dirname "$HTML")/frames"
N=$(python3 -c "print(round($FPS*$DUR))")
rm -rf "$FR"; mkdir -p "$FR" "$(dirname "$OUT")"
KEEP=""; command -v caffeinate >/dev/null && KEEP="caffeinate -i"   # stops a Mac sleeping mid-render
pids=()
for j in $(seq 0 $((JOBS-1))); do
  A=$((N*j/JOBS)); B=$((N*(j+1)/JOBS))
  FROM=$A TO=$B DUR=$DUR FPS=$FPS $KEEP node "$HERE/shoot.mjs" "$HTML" "$FR" > "$FR/../render-$j.log" 2>&1 &
  pids+=($!)
done
for p in "${pids[@]}"; do wait "$p"; done
GOT=$(ls "$FR" | wc -l | tr -d ' ')
if [ "$GOT" != "$N" ]; then echo "Expected $N frames, got $GOT. See render-*.log beside the page."; exit 1; fi
ffmpeg -v error -y -framerate "$FPS" -i "$FR/o_%05d.png" -i "$AUDIO" -c:v libx264 -preset slow -crf 15 -pix_fmt yuv420p \
  -c:a aac -b:a 256k -shortest -movflags +faststart "$OUT"
echo "Wrote $OUT ($N frames). Run: python3 tools/check.py $OUT"
