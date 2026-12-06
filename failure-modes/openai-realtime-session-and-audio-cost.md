---
id: openai-realtime-session-and-audio-cost
title: A Realtime session overruns its clock, its audio bill, or leaks the API key
kind: knowledge
tags: [openai, realtime, voice, billing]
status: active
updated: 2026-12-06
when_to_use: A Realtime session runs long, audio tokens dominate the bill, or a browser client is holding the main API key
---

## Summary

OpenAI Realtime ([`openai-realtime-api`](../practices/openai-realtime-api.md)) bills every turn for the conversation so far, prices audio far above text, and ends the session at 60 minutes. A browser that uses the main API key, or the retired one-minute session secret, will fail open or fail closed in the wrong place.

## Notes

- **Key placement.** Create `POST /v1/realtime/client_secrets` on the server. The default secret lasts 600 seconds (allowed range 10 to 7200). It can mint more than one session until it expires, and a session already underway can continue after that. The older `POST /v1/realtime/sessions` secret expires after one minute. GA clients should not send `OpenAI-Beta: realtime=v1`.
- **Clock and voice.** A session lasts at most 60 minutes. After the model has emitted audio once, `session.update` cannot change the output voice. Plan a new session for a different voice or for a call that must run longer.
- **Why later turns cost more.** Each response input includes instructions, prior user audio, and prior assistant audio. User audio is about one token per 100 ms. Assistant audio is about one token per 50 ms. On `gpt-realtime-2.1`, audio is $32 per million input tokens and $64 per million output tokens, against $4 and $24 for text. Cached input is $0.40 per million for text and audio. Caching is best-effort. Editing instructions, tools, or earlier items busts the cache up to the edit. Voice activity detection skips empty audio; audio you commit yourself is billed. Input transcription is an extra meter. Read token counts from `response.done`, not from a guess based on wall-clock time. There is no separate charge for the socket.
- **Retired model.** `gpt-realtime-2` is deprecated and shuts down on 1 June 2027. The getting-started model is `gpt-realtime-2.1`. Higher reasoning effort spends more output tokens and adds latency.
- **Truncation.** The server can drop the oldest items when the context fills. A retention ratio of 1.0 trims only what it must, which can bust the cache every turn. A lower ratio, such as 0.8, drops extra items so the next turns can cache again. Disabling truncation makes an over-long conversation fail instead of silently forgetting. The mini Realtime models are cheaper and weaker at instructions and tool calls.

## Sources

- [Getting started with the Realtime API](https://developers.openai.com/api/docs/guides/realtime) — accessed 2026-12-06
- [Realtime conversations](https://developers.openai.com/api/docs/guides/realtime-conversations) — accessed 2026-12-06
- [Realtime cost optimization](https://developers.openai.com/api/docs/guides/voice-latency-cost?voice-api=realtime) — accessed 2026-12-06
- [Create client secret](https://developers.openai.com/api/reference/resources/realtime/subresources/client_secrets/methods/create) — accessed 2026-12-06
- [GPT-Realtime-2.1](https://developers.openai.com/api/docs/models/gpt-realtime-2.1) — accessed 2026-12-06
- [GPT-Realtime-2](https://developers.openai.com/api/docs/models/gpt-realtime-2) — accessed 2026-12-06
