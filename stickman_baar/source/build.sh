#!/bin/bash
# frames + sound -> mp4.  usage: ./build.sh [tmpdir]
set -e; cd "$(dirname "$0")"; T=${1:-$(mktemp -d)}
node render.js $T/probe 0   # refreshes events.json for the sound mix
node render.js $T/frames & A=$!; python3 audio.py $T/mix.wav & B=$!; wait $A; wait $B
ffmpeg -v error -y -framerate 30 -i $T/frames/%04d.jpg -i $T/mix.wav -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -af loudnorm=I=-15:TP=-1.5:LRA=11 -ar 48000 -c:v libx264 -preset medium -crf 18 -maxrate 16M -bufsize 24M -color_primaries bt709 -color_trc bt709 -colorspace bt709 -c:a aac -b:a 256k -movflags +faststart ../baar_1080x1920.mp4
