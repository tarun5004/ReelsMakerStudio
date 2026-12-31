# ReelsMakerStudio

![ReelsMakerStudio. Turn a voice note into an animated reel. The workflow goes from input to storyboard to reel.](docs/readme/studio-banner.png)

Make short animated explainers with Codex or Claude Code. Open this repo in your coding assistant, give it a voice note, video, script or topic, and paste the prompt below. The assistant uses the studio instructions to plan the shots, make original visuals, render the reel and check the result.

**[Make your first reel](#make-your-first-reel)** · **[See example reels](#see-example-reels)** · **[Run it locally](#run-it-locally)**

## Make your first reel

1. **Open this repo** in Codex or Claude Code. Give the assistant access to a workspace where it can run commands and save files.
2. **Add your input.** Attach one voice note or video, or paste your script or topic. A reference clip is optional. If you attach one, tell the assistant which file is the narration source and which is the style reference.
3. **Paste this prompt.** Add any preferences for duration, language, captions or branding.

~~~text
Read AGENTS.md and the voice-only motion skill it links to.
Make a 9:16 reel from my input. Follow my reference for pacing, lighting and
camera movement. Create original objects and animate them on the spoken cues.

If I attach a production video or voice note, use its original spoken voice.
Keep the source visuals out of the reel. If I give you a script or topic,
prepare the narration and use the repo's language defaults unless I specify it.

Set up the tools available in this workspace. Preview the opening and the
hardest transition first. Check the reel on mute for clarity, then with sound
for timing. Render the final MP4, make a matching cover and give me private
download links. Report any blocked step or rendering fallback.
~~~

| What you give it | What the assistant builds |
| --- | --- |
| Voice note or video | A visual explanation timed to your original voice |
| Script or topic | Narration and a scene plan, then an animated reel |
| Optional style reference | Original visuals informed by its motion, lighting and pacing |

For example, when the narration says **“open the floor plan,”** the file should open and the camera should move toward the wall being discussed. The viewer should be able to follow the action on mute.

> [!TIP]
> Try **“30 seconds · plain English · captions off · dark studio lighting”** at the end of the prompt. The repo defaults to Roman Hinglish for new writing and keeps the source language of uploaded speech.

## See example reels

These two clips come from the runnable demos in this repo. They show 2D diagrams and timed reveals. The studio guide also covers how to plan original 3D shots.

| Retrieval-augmented generation | How a web request works |
| --- | --- |
| <a href="docs/readme/rag-demo.mp4"><img src="docs/readme/rag-cover.jpg" width="216" alt="RAG explainer preview"></a> | <a href="docs/readme/http-demo.mp4"><img src="docs/readme/http-cover.jpg" width="216" alt="HTTP explainer preview"></a> |
| 52-second explainer. Watch what happens when the model retrieves an outdated museum guide. | 7-second preview. Follow a request from the browser and a response from the server. |
| [Open or download the RAG reel](docs/readme/rag-demo.mp4) | [Open or download the HTTP reel](docs/readme/http-demo.mp4) |

## Run it locally

The included demos run on Linux with Node.js 24, npm, Python 3.12, Chromium, FFmpeg and ffprobe. They use bundled demo narration.

~~~sh
git clone https://github.com/tarun5004/ReelsMakerStudio.git
cd ReelsMakerStudio
bash scripts/setup.sh
npm run smoke
npm run rag
~~~

Open **`out/rag.mp4`**. For the HTTP demo, run **`npm run preview`** and open **`preview.mp4`**. The smoke test writes **`out/test.png`**.

<details>
<summary><strong>Import your own voice note, video, script or topic</strong></summary>

Set up the speech tools on Linux. This needs Python with venv, curl and sha256sum, and downloads model weights.

~~~sh
bash scripts/setup-speech.sh
~~~

Choose one input command and replace the sample path or topic.

~~~sh
.venv/bin/python scripts/studio.py voice /path/to/note.wav
.venv/bin/python scripts/studio.py camera /path/to/source.mp4
.venv/bin/python scripts/studio.py script examples/hinglish.txt
.venv/bin/python scripts/studio.py topic "How does a browser load a page?"
~~~

First intake can stop at **Research pending** and print a private job folder. Ask your assistant to finish the checks there and rerun the command. The pipeline prepares the audio and timing files. The assistant creates the storyboard and animation for your specific input.

</details>

<details>
<summary><strong>Choose a rendering method and check your output</strong></summary>

- **Remotion** is included for diagrams, interface states, typography and timing.
- **Blender** is optional for original 3D objects, exploded views and camera moves. Install it if the reel needs those shots. The assistant can use 2.5D when Blender is unavailable.
- **Review** the opening, subject changes and the ending. For the RAG fixture, run `python3 scripts/audit_reel.py out/rag.mp4`. For other reels, use the [production checklist](docs/QUALITY_CHECKLIST.md).

</details>

## How the assistant knows what to do

| File | What it tells the assistant |
| --- | --- |
| [AGENTS.md](AGENTS.md) and [CLAUDE.md](CLAUDE.md) | Where to start and which project rules to follow |
| [Voice-only motion skill](.agents/skills/voice-only-motion-reels/SKILL.md) | How to turn spoken cues into original, visible actions and review the result |
| [Production workflow](docs/WORKFLOW.md) | How to go from intake to a checked export |
| [Research](docs/RESEARCH.md) and [language rules](docs/LANGUAGE.md) | When to look things up and how to handle English and Hinglish |
| [Scene format](docs/SCENE_SCHEMA.md) and [animation library](docs/ANIMATION_LIBRARY.md) | How to build timelines and reuse motion techniques |

Keep personal recordings, private references and unpublished renders out of Git. The repo currently has no separate open-source license. Check the [Remotion license](https://www.remotion.dev/license) before commercial use.
