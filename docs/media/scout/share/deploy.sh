#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")"
cp ../K.svg ../DepartureMono-Regular.woff2 ../DepartureMono-LICENSE.txt public/
cp ../Scout.mp4 public/Scout.mp4
ffmpeg -v error -y -ss 6.6 -i ../Scout.mp4 -frames:v 1 -q:v 2 public/poster-mono.jpg
cp public/poster-mono.jpg public/poster.jpg
ffmpeg -v error -y -i ../captions.srt public/captions.vtt
npx --yes wrangler@4.177.0 deploy
