# Resume a production session

Start with AGENTS.md and README.md. Read docs/LANGUAGE.md, RESEARCH.md and WORKFLOW.md before making a reel. Claude can read CLAUDE.md and assistants without auto-discovery can follow the same files directly. Three local skills under .agents/skills cover research, voice and visual review.

## Current state

The English RAG and HTTP fixtures predate the Roman Hinglish default. Keep them reproducible. The production scripts, compositions, tests, reusable library and operating guides share this repository. Individual jobs live under ignored private paths. Never commit personal media, raw prompted conversations, tokens or job-local transcripts.

Check git status and dependencies. Run npm test and npm run smoke. For speech jobs verify sha256sum -c model.sha256 and sha256sum -c speech.sha256. If weights are missing, run bash scripts/setup-speech.sh. If a checksum fails, investigate the official release before trusting a new manifest. Do not change a manifest just to pass verification.

For a new job, record source, language, research date, primary evidence, script revision, timing origin, animation decisions, preview location, unresolved issues and approval status in private notes. Preserve the original input. Reopen those notes when resuming. Make a new timeline and director for new explanations. Never repurpose a fixture by changing only the audio.

## Known limits

- Trend research is assistant-led. The validator checks dated fields and sources, not truth or view counts.
- The Roman Hindi lexicon and language checks are heuristics. Inspect ambiguous words and code switching manually. Do not infer voice quality from a successful synthesis.
- The renderer and audit examples are lesson-specific. Scripts provide intake and alignment, not unsupervised semantic storyboarding. Real presenter framing requires review.
- Use the audio filters only after checking the input. Review captured speech, timing, mobile safety and caption accuracy. Obtain approval for paid tools, private uploads, destructive edits and final renders.
