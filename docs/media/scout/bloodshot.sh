#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")"
: "${BLOODSHOT:?Set BLOODSHOT to a configured Bloodshot checkout}"
cp scout.blood "$BLOODSHOT/src/examples/flagship/"
(cd "$BLOODSHOT" && ./scripts/bloodshot verify scout && ./scripts/bloodshot render scout target/scout.mp4 --no-audio)
cp "$BLOODSHOT/target/scout.mp4" compass.mp4
ffmpeg -v error -y -i "$BLOODSHOT/target/scout.wav" -c:a flac compass.flac
