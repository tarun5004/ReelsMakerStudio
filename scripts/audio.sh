#!/bin/bash
# Apply before transcription. Work on a fresh output path.
set -eu
filter=anull
if [ "${DENOISE:-0}" = 1 ]; then filter="$filter,afftdn=nr=7:nf=-45"; fi
if [ "${CUT:-0}" = 1 ]; then filter="$filter,silenceremove=stop_periods=-1:stop_duration=1.3:stop_threshold=-50dB:stop_silence=0.45"; fi
if [ "$#" = 3 ]; then
 ffmpeg -n -i "$1" -stream_loop -1 -i "$3" -filter_complex "[0:a]$filter,asplit=2[s][key];[1:a]volume=0.1[bed];[bed][key]sidechaincompress=threshold=0.025:ratio=8:release=350[low];[s][low]amix=duration=first,loudnorm=I=-16:TP=-2:LRA=9" -ar 48000 "$2"
else
 ffmpeg -n -i "$1" -vn -af "$filter,loudnorm=I=-16:TP=-2:LRA=9" -ar 48000 "$2"
fi
