#!/usr/bin/env bash
# Build ep01: align lyrics -> render landscape video + vertical Short -> mux audio.
#   ./build.sh            (needs python3, node + playwright, ffmpeg)
set -euo pipefail
cd "$(dirname "$0")"
TAKE=music/take-A.mp3
python3 align.py take-A >/dev/null
DUR=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$TAKE")
TMP=${TMPDIR:-/tmp}/nimbo-ep01; mkdir -p "$TMP" out
W=${WORKERS:-4}

render () { # layout seconds name
  local total=$(python3 -c "import math;print(math.ceil($2*30))") ch
  ch=$(( (total + W - 1) / W )); : > "$TMP/$3.txt"
  for i in $(seq 0 $((W-1))); do
    local a=$((i*ch)) b=$(( (i+1)*ch < total ? (i+1)*ch : total ))
    node render.js "$1" "$TMP/$3_$i.mp4" $a $b 30 &
    echo "file '$TMP/$3_$i.mp4'" >> "$TMP/$3.txt"
  done; wait
  ffmpeg -y -v error -f concat -safe 0 -i "$TMP/$3.txt" -c copy "$TMP/$3_video.mp4"
}

# 1) the full song, 16:9
render land "$DUR" land
ffmpeg -y -v error -i "$TMP/land_video.mp4" -i "$TAKE" -map 0:v -map 1:a \
  -af loudnorm=I=-14:TP=-1.0:LRA=11 -c:v copy -c:a aac -b:a 192k -ar 48000 -shortest \
  -movflags +faststart out/nimbo-ep01-drip-drop-count-with-me.mp4

# 2) the Short: intro + verse 1 + first chorus, 9:16
SHORT=36.6
render vert "$SHORT" vert
ffmpeg -y -v error -i "$TMP/vert_video.mp4" -i "$TAKE" -map 0:v -map 1:a -t $SHORT \
  -vf "fade=t=out:st=$(python3 -c "print($SHORT-0.6)"):d=0.6:color=white" \
  -af "afade=t=out:st=$(python3 -c "print($SHORT-1.2)"):d=1.2,loudnorm=I=-14:TP=-1.0:LRA=11" \
  -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k -ar 48000 \
  -movflags +faststart out/nimbo-ep01-short.mp4
ls -la out
