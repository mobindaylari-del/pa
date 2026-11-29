#!/usr/bin/env bash
# Rebuild the video: timeline -> audio mix -> frames -> mp4
set -euo pipefail
cd "$(dirname "$0")"
python3 el_build.py   # split ElevenLabs takes into lines (vo_el/)
python3 timeline.py
python3 mix.py
python3 make_srt.py
FR=${FRAMES_DIR:-frames}; mkdir -p "$FR"
TOTAL=$(python3 -c "import json,math;print(math.ceil(json.load(open('timeline.json'))['total']*30))")
W=${WORKERS:-3}; CH=$(( (TOTAL + W - 1) / W ))
for i in $(seq 0 $((W-1))); do node render.js "$FR" $((i*CH)) $(( (i+1)*CH < TOTAL ? (i+1)*CH : TOTAL )) 30 & done; wait
ffmpeg -y -framerate 30 -i "$FR/f_%05d.jpg" -i mix.wav -af loudnorm=I=-14:TP=-1.0:LRA=11 \
  -c:v libx264 -preset slow -crf 17 -pix_fmt yuv420p -profile:v high -movflags +faststart \
  -c:a aac -b:a 192k -ar 48000 -shortest out.mp4
