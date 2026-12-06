---
id: openai-realtime-api
title: OpenAI Realtime API — speech-to-speech sessions
kind: service
tags: [openai, realtime, voice, webrtc]
status: active
updated: 2026-12-06
when_to_use: Building a speech-to-speech session on the OpenAI Realtime API, instead of a hosted phone agent or a voice pipeline you run
---

## Summary

The **Realtime API** is OpenAI’s speech-to-speech session API. The model takes audio (and text or images), keeps conversation state, and can call tools. A browser should receive a short-lived client secret from your server, then connect with WebRTC or, on a trusted server, a WebSocket. This is not a hosted phone agent such as ElevenLabs Agents ([`elevenlabs-agents`](../practices/elevenlabs-agents.md)), not a room you join with LiveKit ([`livekit-agents`](../practices/livekit-agents.md)), and not a pipeline you assemble in Pipecat ([`pipecat`](../practices/pipecat.md)). GPT-Live is a separate full-duplex product billed by duration. The current speech-to-speech model on the getting-started guide is `gpt-realtime-2.1`.

## Notes

- **Access.** Create the API account at `links.get`. The browser must not hold the main API key. The server calls `POST /v1/realtime/client_secrets` and passes the returned secret (a value shaped like `ek_…`) to the client. The default lifetime is 600 seconds. You can set it from 10 seconds to 7200 seconds (2 hours). The secret can open more than one session until it expires. A session that already started can continue after the secret expires. The older `POST /v1/realtime/sessions` path is still documented and returns a client secret that expires after one minute. New work should use the GA interface: drop the `OpenAI-Beta: realtime=v1` header, create secrets with `client_secrets`, and use `/v1/realtime/calls` for WebRTC. The Agents SDK package surface for this is `@openai/agents/realtime` in JavaScript and `agents.realtime` in Python.
- **Session.** The server sends `session.created`. Most fields can change later with `session.update`. The output voice cannot change after the model has produced audio once in that session. A Realtime session lasts at most 60 minutes. `gpt-realtime-2.1` accepts text, audio, and image input, emits text and audio, and has a 128,000-token context with at most 32,000 output tokens. Its knowledge cutoff on the model page is 30 September 2024. It is not available on Chat Completions, Responses, or the Live sessions route. `gpt-realtime-2` is deprecated and shuts down on 1 June 2027.
- **Price (model page, per 1 million tokens).** For `gpt-realtime-2.1`, audio is $32 input and $64 output, text is $4 input and $24 output, and image input is $5. Cached input is $0.40 for text and audio and $0.50 for image. User audio is about one token per 100 ms. Assistant audio is about one token per 50 ms. There is no charge for bandwidth or for the connection itself. Each response is billed for the whole conversation so far, so later turns cost more. Prompt caching is automatic and best-effort. Changing instructions or tool definitions mid-session cuts the cache from that point. Input transcription, if you turn it on, is a separate bill. Default rate-limit row on the model page: Build 400 requests and 200,000 tokens per minute, Launch 10,000 and 4,000,000, Grow 20,000 and 15,000,000. Details: [`openai-realtime-session-and-audio-cost`](../failure-modes/openai-realtime-session-and-audio-cost.md).
- **Safety.** If the app knows the end user, send `OpenAI-Safety-Identifier` (128 characters or fewer) on the server call that creates the client secret, or on a trusted server’s connection. It does not carry over from a Responses API call. You are responsible for consent, do-not-call, and disclosure rules that apply to the call.
- **Alternatives.** ElevenLabs when the vendor should host the phone agent. LiveKit or Pipecat when the audio pipeline runs in your process. Deepgram ([`deepgram`](../practices/deepgram.md)) when the job is transcription rather than a talking model. GPT-Live when the voice leg should be billed by the second and reasoning should stay in a separate backend.

## Sources

- [OpenAI Platform sign-up](https://platform.openai.com/signup) — accessed 2026-12-06
- [Getting started with the Realtime API](https://developers.openai.com/api/docs/guides/realtime) — accessed 2026-12-06
- [Realtime conversations](https://developers.openai.com/api/docs/guides/realtime-conversations) — accessed 2026-12-06
- [Realtime cost optimization](https://developers.openai.com/api/docs/guides/voice-latency-cost?voice-api=realtime) — accessed 2026-12-06
- [Create client secret](https://developers.openai.com/api/reference/resources/realtime/subresources/client_secrets/methods/create) — accessed 2026-12-06
- [GPT-Realtime-2.1](https://developers.openai.com/api/docs/models/gpt-realtime-2.1) — accessed 2026-12-06
- [GPT-Realtime-2](https://developers.openai.com/api/docs/models/gpt-realtime-2) — accessed 2026-12-06
