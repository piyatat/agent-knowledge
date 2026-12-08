---
id: lm-studio-jit-evict-and-open-bind
title: LM Studio unloaded the model, or the API is open on the network
tags: [lm-studio, models, auth, memory]
kind: knowledge
status: active
updated: 2026-12-08
when_to_use: A local LM Studio call failed after idle time, or another machine can reach the server without a token
---

## Summary

LM Studio ([`lm-studio`](../practices/lm-studio.md)) loads models just in time and unloads them again. Authentication is off until you turn it on, including when the server is no longer bound to localhost.

## Notes

- **Evict.** JIT loading defaults on. Auto-evict also defaults on and keeps at most one JIT-loaded model, so a second client's model load drops the first. Idle TTL defaults to 60 minutes of no work, then the JIT model unloads. The next request can load it again only while JIT stays on. A model loaded with `lms load` is not on that TTL unless you set one, and auto-evict does not drop it.
- **Wrong name.** OpenAI-compatible examples tell you to put LM Studio's model identifier in `model`. An OpenAI model name does not select a file on disk.
- **Open bind.** The default listen is localhost and the default is no token. "Serve on Local Network", or `lms server start --bind 0.0.0.0`, binds a non-localhost address. The docs say any bind other than `127.0.0.1` exposes the server and recommend authentication. Tokens start at app 0.4.0, are shown once, and are sent as `Authorization: Bearer`. Calling MCP servers from `mcp.json` is a separate switch that stays off until authentication is on.

## Sources

- [Idle TTL and auto-evict](https://lmstudio.ai/docs/developer/core/ttl-and-auto-evict) — accessed 2026-12-08
- [Server settings](https://lmstudio.ai/docs/developer/core/server/settings) — accessed 2026-12-08
- [Authentication](https://lmstudio.ai/docs/developer/core/authentication) — accessed 2026-12-08
- [Serve on local network](https://lmstudio.ai/docs/developer/core/server/serve-on-network) — accessed 2026-12-08
- [OpenAI compatibility](https://lmstudio.ai/docs/developer/openai-compat) — accessed 2026-12-08
