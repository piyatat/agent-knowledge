---
id: llama-cpp-no-key-and-cors
title: A llama.cpp server answered with no API key, or CORS allowed every origin
kind: knowledge
tags: [llama-cpp, models, auth, cors]
status: active
updated: 2026-12-19
when_to_use: A local llama.cpp port accepted a chat request with no key, or a browser origin reached the model after the bind moved off localhost
---

## Summary

llama.cpp ([`llama-cpp`](../practices/llama-cpp.md)) starts `llama-server` on `127.0.0.1:9931` with no API key. CORS defaults to every origin. Moving the bind to `0.0.0.0` without a key leaves the model API open on the network. The health route stays public even after a key is set.

## Notes

- **No key is the default.** The server README lists `--api-key` as none unless you set it or `LLAMA_API_KEY`. A client can send a placeholder bearer string. That string is not checked while no key is configured.
- **Localhost is the only default fence.** The documented default host is `127.0.0.1`. The Docker example on the same README sets `--host 0.0.0.0` and publishes the container port. After that change, any host that can reach the port can call the API if no key is set.
- **CORS is wide until you narrow it.** `--cors-origins` defaults to `*`. Credentials stay enabled, so the server echoes the request Origin. The README’s public-deployment row is: set an API key and put the server behind a reverse proxy. Same-machine use can set `--cors-origins localhost`.
- **Tools change the risk.** Built-in tools, agent mode, and the MCP proxy are off by default. The README says not to enable them in untrusted environments. `--allow-unauthenticated-tools` can expose those routes on a non-loopback address without a key; the flag is off unless you set it.
- **Health stays open.** `GET /health` and `/v1/health` skip the API-key check. That is useful for a probe. It also means a locked API still advertises that the process is up.

## Sources

- [llama.cpp server README](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md) — accessed 2026-12-19
- [Running a llama.cpp server](https://llama.app/docs/serve) — accessed 2026-12-19
- [llama.app](https://llama.app/) — accessed 2026-12-19
