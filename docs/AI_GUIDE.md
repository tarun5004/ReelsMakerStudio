# Producing a lesson

The goal is to teach a technical idea through visible changes that follow speech. The default audience is students and early-career developers. Keep the tone conversational and precise. Use the written benchmark below. The original reference video is unavailable and the owner has replaced it with this brief. Do not request it again.

## Mandatory defaults

Read [Language and voice](LANGUAGE.md), [research](RESEARCH.md) and [workflow](WORKFLOW.md). Use Roman Hinglish unless English-only is explicitly requested. Use the [voice-only motion skill](../.agents/skills/voice-only-motion-reels/SKILL.md). Start with supplied references and search only for unresolved gaps or requested research. Listen for natural prosody. Do not present a synthetic voice as a real person.

## Before editing

1. Inspect the working tree, README, scene schema, art and existing test results. Identify the actual requested input, audience and language. State material assumptions rather than asking for an animation plan.
2. Write down the learning goal, likely misconception and a concrete example. Verify claims with primary sources and record URLs and dates. Label fictional examples. Avoid claims about hidden product internals.
3. Plan a question, a failed approach or knowledge gap, a demonstration, a limitation and one takeaway. Preserve supplied wording and technical meaning. Keep the curious friend intelligent and the technical friend approachable.
4. Preserve original recorded voices and spoken caption wording. Give English corrections and timestamped retakes separately. Do not clone voices. For synthetic scripts, establish audio first. Re-align after every audio edit.

## Visual decisions

Use warm paper, clear type, original vector illustrations and a consistent frame of reference. Show questions in blue, retrieved evidence in green and stale information in rust. Use a label or shape alongside color. Keep relevant objects in place. Draw a path as information travels and keep the endpoint attached when objects move. Use expressive characters for dialogue and full-screen diagrams for complex explanations. Avoid unrelated slides, gratuitous camera moves and branding copied from reference creators.

The example in src/reel.tsx depends on the exact order of src/scenes.json. Its museum, hours and action indices are specific to this script. For a new lesson create a new scene director, board and named composition. Reuse src/art.tsx and src/library.tsx where appropriate. Never swap in new lines while keeping unrelated animation or timestamps. Code for topic-specific visualizations still needs editorial judgment.

## Acceptance

Preview at reduced resolution. Target 1080 × 1920 or 1920 × 1080, 30 fps, H.264 and AAC for approved delivery. Check cue boundaries, safe margins, readability, moving connectors, state changes and the entire audio track. Review representative frames plus adjacent transition frames. Check for wrong diagrams, clipping, dead air and drift. Fix issues, rerender and document unresolved gaps. The included audit is specific to the RAG example. Adapt its sample times, expected text and file paths for a new lesson.

Deliver the preview, cover, transcript, timed storyboard, subtitles, technical sources, review evidence and suggested publishing copy. State any synthetic narration, missing tests or platform disclosure concerns. Wait for final render approval.
