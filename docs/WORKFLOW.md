# New reel workflow

1. Read AGENTS.md, docs/LANGUAGE.md and docs/RESEARCH.md. Check the active request, repository status and installed dependencies. Do not request a missing reference video. Follow the written brief.
2. Run scripts/studio.py with the matching input. The first run writes a research request. For a recording, use its local transcript for topic discovery. Research the current topic on Instagram and Google before designing or synthesizing the reel. The assistant fills research.json and verifies primary sources.
3. For topics, write script.txt in the job directory. For scripts, review the job copy for language and pronunciation. Keep speaker turns under 29 seconds. Repeat intake. Preserve real speech. For original recordings also deliver separate English feedback, alternatives, recurring mistakes and timestamped retake suggestions.
4. Review the generated audio, Roman captions and timings. Prepare a timestamped storyboard. Include speaker, goal, source, objects, positions, trigger words and transitions. Keep shots long enough to read.
5. Build a dedicated director and composition. The existing HTTP and RAG examples are fixtures. Never merely replace the narration in their timelines. Use src/library.tsx and src/art.tsx or draw custom artwork.
6. Render a low-resolution preview. Verify caption text, technical claims, audio and sampled frames before and after all transitions. Review the entire story on mobile. Correct and rerender. Keep private job notes separate from shared instructions.
7. Present preview, transcript, SRT, storyboard, sources, cover, posting copy and review findings. Obtain final render approval before full-resolution export. Never publish or upload private material without authorization.
