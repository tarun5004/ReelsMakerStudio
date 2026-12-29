# Narration decision · 29 December 2026
Only Kokoro was run. Timings below are local observations, not provider benchmarks. Check model, voice and plan terms before commercial distribution.

| Engine | Delivery and hardware | Language and rights |
|---|---|---|
|[Kokoro](https://huggingface.co/hexgrad/Kokoro-82M) via [ONNX](https://github.com/thewh1teagle/kokoro-onnx)|CPU INT8, cached by voice, speed and pronunciation text. Puck asks short questions, Heart explains. 52 s of local English. Name expansion and compound separation help maintain intelligibility. No usage fee.|Apache 2.0 model. Keep model notices when redistributing. No verified natural Hinglish.|
|[Chatterbox](https://github.com/resemble-ai/chatterbox)|More expressive controls. Larger PyTorch footprint and GPU preferred. Not timed here.|MIT project, multilingual model includes Hindi. Code switching not established. Do not clone a voice.|
|[ElevenLabs](https://elevenlabs.io/pricing)|Hosted, expressive voices, network latency and metered use. Not tested.|Commercial use depends on plan and voice rights. Hindi capability is model specific.|
|[OpenAI TTS](https://platform.openai.com/docs/guides/text-to-speech)|Hosted, delivery instructions and streaming. Metered, latency not tested.|Follow service terms and disclose AI speech. English-optimized voices. Hindi language support alone cannot establish Hinglish quality.|

No paid providers called or integrated. No private media transferred. Test a bilingual script with a fluent listener before choosing a mixed-language voice. Listen specifically for acronym boundaries, pauses, prosody and stress. Automated transcription is only a cross-check.

Mixed-language smoke test: hf_alpha with hi produced 4.25 s for “अगर model को answer नहीं पता, तो हम क्या करें?” in speech/mixed.wav. The phonemizer switched to English for model and answer. Naturalness and the handling of language markers still need fluent listening review.

## Current defaults
New generated jobs use hm_omega and hf_alpha in Hindi mode. The legacy English example uses am_puck and af_heart. See docs/LANGUAGE.md for language selection. Correct a pronunciation in the job copy, then regenerate and realign. Never assume a successful render proves naturalness.
