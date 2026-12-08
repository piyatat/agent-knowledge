---
id: lm-studio
title: LM Studio — local OpenAI-compatible model server
kind: tool
tags: [lm-studio, models, local, openai]
status: active
updated: 2026-12-08
when_to_use: Serving a local open model through an OpenAI-compatible API on your own machine, instead of Ollama's CLI or a GPU vLLM host
---

## Summary

**LM Studio** is a desktop app that chats with local models and can serve them on an HTTP API. The download page also documents a separate headless daemon, **llmster**, for servers and CI. This note does not repeat that installer. The OpenAI-compatible base URL in the docs is `http://localhost:1234/v1`. It is not Ollama ([`ollama`](../practices/ollama.md)) and not vLLM ([`vllm`](../practices/vllm.md)). A model that was evicted, or a server bound past localhost with authentication off, is [`lm-studio-jit-evict-and-open-bind`](../failure-modes/lm-studio-jit-evict-and-open-bind.md).

## Notes

- **App.** The download page (2026-12-08) offers the desktop app and shows a Windows build **0.4.30**. The page's structured data lists the price as 0. Beta builds are on a separate beta-releases path. The server stays off until you start it from the Developer tab or with `lms server start`.
- **OpenAI-compatible routes.** Documented methods: `GET /v1/models`, `POST /v1/responses`, `POST /v1/decisions`, `POST /v1/chat/completions`, `POST /v1/embeddings`, and `POST /v1/completions`. Examples assume port **1234**. The model field is the identifier LM Studio has, not an OpenAI model name. Codex is supported because `POST /v1/responses` exists. There is also a native REST API, plus Anthropic-compatible and Jev-compatible routes.
- **JIT and memory.** Just-in-time loading defaults **on**, so the first request can load a model. Idle TTL for those JIT loads defaults to **60 minutes** and resets when the model gets work. A request can set `ttl` in seconds (the docs' example of 300 is five minutes). Models loaded with `lms load` have **no** TTL unless you pass one. Auto-evict defaults **on**: at most one JIT-loaded model stays in memory, and a new JIT load unloads the previous one. Models you loaded yourself are not evicted by that switch.
- **Network and tokens.** Authentication is **off** by default. Tokens exist on **0.4.0+**, are created in Server Settings, and are shown once. When the switch is on, REST and the Python and TypeScript SDKs need `Authorization: Bearer`. "Serve on Local Network" binds somewhere other than localhost. The docs say any bind other than `127.0.0.1` exposes the server and recommend authentication. The CLI form on that page is `lms server start --bind 0.0.0.0`. Letting clients call servers from `mcp.json` requires authentication to be on, and the settings page calls that a risk when those servers can see the filesystem. Per-request MCP servers are remote only and last for that request.
- **Peers.** Ollama when you want a CLI daemon and its own cloud API. vLLM when the server is a GPU host you operate and an API key is not a full lock.

## Sources

- [Download LM Studio](https://lmstudio.ai/download) — accessed 2026-12-08
- [LM Studio API server](https://lmstudio.ai/docs/developer/core/server) — accessed 2026-12-08
- [OpenAI compatibility](https://lmstudio.ai/docs/developer/openai-compat) — accessed 2026-12-08
- [Server settings](https://lmstudio.ai/docs/developer/core/server/settings) — accessed 2026-12-08
- [Authentication](https://lmstudio.ai/docs/developer/core/authentication) — accessed 2026-12-08
- [Idle TTL and auto-evict](https://lmstudio.ai/docs/developer/core/ttl-and-auto-evict) — accessed 2026-12-08
- [Serve on local network](https://lmstudio.ai/docs/developer/core/server/serve-on-network) — accessed 2026-12-08
