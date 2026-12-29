#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
browser="${CHROMIUM:-$(command -v chromium)}"
mkdir -p out
case "${1:-rag}" in
rag) set -- render src/reel.tsx Rag out/rag.mp4 --scale=0.5 --crf=19 ;;
landscape) set -- render src/reel.tsx RagWide out/landscape.mp4 --scale=0.5 ;;
cover) set -- still src/cover.tsx Cover out/cover.png ;;
smoke) set -- still src/reel.tsx Rag out/test.png --frame=60 --scale=0.5 ;;
*) exit 2;;
esac
if [[ "$1" == render ]]; then set -- "$@" --concurrency=2; fi
node_modules/.bin/remotion "$@" --browser-executable="$browser"
