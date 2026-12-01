#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────────
#  Web-optimised video for the NOSIRROT site.
#
#  Usage:
#    bash scripts/compress-video.sh <input> <name> [hero|clip]
#
#  Examples:
#    bash scripts/compress-video.sh ~/footage/set.mov hero hero
#    bash scripts/compress-video.sh ~/footage/warehouse.mov clip-01 clip
#
#  hero → silent loop, trimmed (default 12 s), mobile + desktop sizes,
#         MP4 (H.264) + WebM (VP9), plus a poster JPG.
#  clip → full-length with audio, 1080p max, MP4 + poster.
#
#  Output goes to public/media/. Paste the printed paths into site.ts.
#  Env overrides: START=00:00:05 DURATION=12 PRESET=slow
#  (PRESET=slow / slower gives smaller files but takes longer.)
#
#  Requires ffmpeg (brew install ffmpeg / apt install ffmpeg).
# ─────────────────────────────────────────────────────────────
set -euo pipefail

IN="${1:?input file required}"
NAME="${2:?output name required}"
MODE="${3:-hero}"
OUT="public/media"
START="${START:-0}"
DURATION="${DURATION:-12}"
PRESET="${PRESET:-veryfast}"
mkdir -p "$OUT"

command -v ffmpeg >/dev/null || { echo "ffmpeg not found"; exit 1; }

poster() { # $1 = width
  ffmpeg -y -loglevel error -ss "$START" -i "$IN" -frames:v 1 \
    -vf "scale=$1:-2" -q:v 4 "$OUT/$NAME-poster.jpg"
}

if [[ "$MODE" == "hero" ]]; then
  TRIM=(-ss "$START" -t "$DURATION")
  # Mobile: 720 wide, ~1-2 MB. Desktop: 1920 wide, ~3-5 MB. No audio (muted autoplay).
  for variant in "mobile:720:26:1.2M" "desktop:1920:24:3M"; do
    IFS=: read -r tag w crf vp9rate <<<"$variant"
    VF="scale='min($w,iw)':-2:flags=lanczos,fps=30,format=yuv420p"

    ffmpeg -y -loglevel error "${TRIM[@]}" -i "$IN" -an -vf "$VF" \
      -c:v libx264 -preset "$PRESET" -crf "$crf" -profile:v high -movflags +faststart \
      "$OUT/$NAME-$tag.mp4"

    ffmpeg -y -loglevel error "${TRIM[@]}" -i "$IN" -an -vf "$VF" \
      -c:v libvpx-vp9 -b:v "$vp9rate" -crf $((crf + 8)) -row-mt 1 -deadline good -cpu-used 4 \
      "$OUT/$NAME-$tag.webm"
  done
  poster 1600

  echo
  echo "Done. In src/config/site.ts → hero:"
  echo "  poster: '/media/$NAME-poster.jpg',"
  echo "  mobile:  { webm: '/media/$NAME-mobile.webm',  mp4: '/media/$NAME-mobile.mp4' },"
  echo "  desktop: { webm: '/media/$NAME-desktop.webm', mp4: '/media/$NAME-desktop.mp4' },"
else
  VF="scale='min(1920,iw)':-2:flags=lanczos,format=yuv420p"
  ffmpeg -y -loglevel error -i "$IN" -vf "$VF" \
    -c:v libx264 -preset "$PRESET" -crf 23 -profile:v high -movflags +faststart \
    -c:a aac -b:a 160k -ac 2 \
    "$OUT/$NAME.mp4"
  poster 1280

  echo
  echo "Done. In src/config/site.ts → clips, add:"
  echo "  { title: '…', context: '…', type: 'file', id: '', src: '/media/$NAME.mp4', poster: '/media/$NAME-poster.jpg' },"
  echo "Tip: for long sets, YouTube/Vimeo hosting is lighter on your bandwidth than self-hosting."
fi

echo
ls -lh "$OUT" | grep "$NAME" || true
