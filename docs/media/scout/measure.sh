#!/bin/bash
# Reproduce the file map in an isolated directory, without modifying either checkout.
set -euo pipefail
cd "$(dirname "$0")"
kujo_repo=${1:-../../../../kujo}
tmp=$(mktemp -d)
trap 'find "$tmp" -depth -delete' EXIT
mkdir "$tmp/kujo" "$tmp/scout"
git -C "$kujo_repo" archive 82c79a67849d8b8c1ddf6998df3a64dea2c7aadc src tests | tar -x -C "$tmp/kujo"
git -C ../../.. archive 7031fecf51959226c2fcada90e7e0bc4be506780 scout.kujo lib config.json kennel.toml | tar -x -C "$tmp/scout"
node -e 'const f=process.argv[1],c=require(f); c.scan.max_file_size=1000000; require("node:fs").writeFileSync(f,JSON.stringify(c))' "$tmp/scout/config.json"
(cd "$tmp/scout"; kujo run scout.kujo -- "$tmp/kujo" --skip-security --skip-routes --skip-deps --output "$tmp/complete" >&2)
node evidence.mjs "$tmp"
