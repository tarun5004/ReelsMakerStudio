#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
for tool in node npm chromium ffmpeg ffprobe python3; do
 command -v "$tool" >/dev/null || { echo "Install $tool first"; exit 1; }
done
node -e 'if (+process.versions.node.split(".")[0]<22) throw Error("Use Node 24")'
npm ci --ignore-scripts
npm test
