#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
python3.12 -m venv .venv
.venv/bin/python -m pip install --only-binary=:all: -r requirements.txt
.venv/bin/python -m pip check
mkdir -p model speech
fetch(){
 if test ! -f "$2"; then
   curl --retry 3 -fsSL "$1" -o "$2.part"
   mv "$2.part" "$2"
 fi
}
for f in model.bin config.json tokenizer.json vocabulary.txt; do
 fetch "https://huggingface.co/Systran/faster-whisper-tiny/resolve/main/$f" "model/$f"
done
for f in kokoro-v1.0.int8.onnx voices-v1.0.bin; do
 fetch "https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/$f" "speech/$f"
done
sha256sum -c model.sha256
sha256sum -c speech.sha256
