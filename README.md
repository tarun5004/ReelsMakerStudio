# ReelsMakerStudio

A two-person explanation of retrieval-augmented generation in 52 seconds. A fictional museum changes its closing time. Watch what happens when a model retrieves the old guide.

<img src="rag/poster.png" width="216" alt="Why does ChatGPT need RAG? A model faces an unseen guide.">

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

## Scope
This public edition contains the illustrative RAG lesson, reusable components and preview tooling. Keep private jobs, real recordings, internal briefs and credentials outside this repository. Use your own separate working copy for new media.
