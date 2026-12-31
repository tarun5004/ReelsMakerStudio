# ReelsMakerStudio

**Default language:** Roman Hinglish. English-only requires an explicit request. See [language rules](docs/LANGUAGE.md), [pre-production research](docs/RESEARCH.md) and the [complete workflow](docs/WORKFLOW.md).

The existing English demo is a two-person explanation of retrieval-augmented generation in 52 seconds. A fictional museum changes its closing time. Watch what happens when a model retrieves the old guide.

<img src="rag/poster.png" width="216" alt="Why does ChatGPT need RAG? A model faces an unseen guide.">

## Start a new reel

Start new reel jobs with [the voice-only motion skill](.agents/skills/voice-only-motion-reels/SKILL.md). It contains the default shot-list format, production rules and release checks. Give the assistant this repository and a topic, script or voice recording. For uploaded clips, the default is original speech with newly created visuals. The existing demo below illustrates a separate supported format.

## Render the included example

Use Linux with Node 24, npm, Python 3.12, Chromium on PATH, FFmpeg and ffprobe. From a fresh checkout run

```sh
bash scripts/setup.sh
npm run smoke
npm run rag
python3 scripts/audit_reel.py out/rag.mp4
```

The smoke test writes a single frame to `out/test.png`. The portrait preview is `out/rag.mp4`. The audit checks media metadata, captions, timing and black frames, then produces review sheets in `rag/`. Check the sheets and listen to the video before accepting it. Move previous outputs aside before repeating commands. Use `npm run landscape` for a wide draft and `npm run cover` for the cover.

The included synthetic narration makes preview rendering independent of AI APIs and model downloads. No account or credentials are needed. Check [Remotion’s license](https://www.remotion.dev/license) before commercial use. This repository grants no separate open-source license.

## Where to start

| Path | Purpose |
|---|---|
| [AGENTS.md](AGENTS.md) | Instructions for Codex and other assistants |
| [CLAUDE.md](CLAUDE.md) | Claude Code entry point |
| [Production guide](docs/AI_GUIDE.md) | Decisions, boundaries and review procedure |
| [Scene format](docs/SCENE_SCHEMA.md) | Timeline fields and timing |
| [Visual system](docs/DESIGN_SYSTEM.md) | Color, layout and type |
| [Storyboard](rag/storyboard.md) | Timed explanation |
| [Dialogue](rag/script.txt) and [captions](rag/captions.srt) | Narration and subtitle text |
| `src/` | React compositions, shared SVG artwork and timeline |
| `scripts/` | Setup, rendering and checks |
| `public/` | Assets served to the renderer |

For assistants without automatic instruction loading, paste this request.

> Read AGENTS.md and docs/AI_GUIDE.md first. Inspect the current implementation, follow the setup checks and produce a reviewed preview for my input. Keep my original media private and report limitations.


## Produce a new lesson

This public repository includes intake, local Whisper transcription, Kokoro narration, word alignment, audio processing, Remotion compositions and review tools. The AI assistant performs research, pronunciation review and the creative work of designing a director for a new topic. The CLI cannot browse Instagram or verify that research was actually done.

Start with the Node setup above. Install Python 3.12 with venv, curl and sha256sum on Linux. Model setup downloads public weights, verifies checksums and leaves them outside Git.

```sh
bash scripts/setup-speech.sh
.venv/bin/python scripts/studio.py topic "RAG kaise kaam karta hai?"
.venv/bin/python scripts/studio.py script examples/hinglish.txt
.venv/bin/python scripts/studio.py voice public/sample.wav
# Replace this with your own file
.venv/bin/python scripts/studio.py camera /path/to/talk.mp4
```

Pick one mode. First intake intentionally stops with “Research pending” and prints the ignored job directory. The assistant reviews the transcript or topic, searches Instagram and Google and fills research.json. See [research procedure](docs/RESEARCH.md). For topics, write script.txt there. For supplied scripts, edit only the job copy if adapting to Hinglish. Use A: and B: lines under 29 seconds. Repeat the same command after research. Use the optional --english switch only on explicit instruction. Generated jobs include transcript.txt, voice.wav, turns.json, aligned.json and captions.srt. For real recordings the original audio and raw transcript stay local, with a Roman display transcript and word timings. Review spellings and check naturalness by ear.

## Repository map

- [Handoff](docs/HANDOFF.md) and [production checklist](docs/QUALITY_CHECKLIST.md)
- [Reusable animations](docs/ANIMATION_LIBRARY.md), [voice options](docs/VOICE_PROVIDERS.md), [public research](docs/TREND_RESEARCH.md), [measurement template](docs/analytics.csv)
- scripts/audio.sh optionally denoises, trims pauses and ducks a licensed audio bed. Realign after edits. Do not cut camera audio separately.
- scripts/board.py and scripts/audit_reel.py are specific to the RAG fixture. Copy and adapt them per lesson. The earlier HTTP example uses npm run preview and npm run wide.
- [Remotion agent skills](https://github.com/remotion-dev/skills) are optional. Run npx remotion skills add to install the official collection if needed. Project skills live under .agents/skills.
- [RAG QA](rag/QA.md) documents the historical preview. Rerun tests for any new revision. Python tests use python3 -m unittest discover tests.

Never commit private media, environment files or generated user transcripts. Use the ignored private directory. Review all staged files. Production jobs are separate from the public example fixtures.
