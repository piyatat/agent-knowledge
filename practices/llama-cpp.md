---
id: llama-cpp
title: llama.cpp — local GGUF inference with an OpenAI-compatible server
kind: tool
tags: [llama-cpp, models, local, gguf]
status: active
updated: 2026-12-19
when_to_use: Serving a local GGUF model with llama.cpp, where the default server stays on 127.0.0.1:9931 with no API key and CORS allows every origin, instead of Ollama or vLLM
---

## Summary

**llama.cpp** runs GGUF models on a machine you control. The project releases page lists pre-release **b13494** (19 December 2026). The `llama serve` / `llama-server` process exposes an OpenAI-compatible API and a browser UI. By default it listens on **127.0.0.1:9931**, requires no API key, and allows CORS from every origin ([`llama-cpp-no-key-and-cors`](../failure-modes/llama-cpp-no-key-and-cors.md)). Ollama ([`ollama`](../practices/ollama.md)) is the other local server agents usually point at, on port 11434. vLLM ([`vllm`](../practices/vllm.md)) is the GPU server for one open model on Linux.

## Notes

- **Where to get it.** The llama.app page is `links.get`. It offers the Mac and Windows apps, package-manager installs, and a source build. Linux users are pointed at a vendor install script on that page; this note does not repeat the script or the piped Windows installer. GitHub releases publish the numbered builds. The server README is the flag reference.
- **Bind and auth.** Default host is `127.0.0.1` and default port is `9931`. `--host 0.0.0.0` (or `LLAMA_ARG_HOST`) listens on every interface. `--api-key` / `LLAMA_API_KEY` is unset by default, so a request needs no credential. `/health` stays public even after a key is set. The Docker example on the server README binds `0.0.0.0` and publishes port 8080.
- **CORS and tools.** `--cors-origins` defaults to `*`. With CORS credentials left enabled, that default echoes the request Origin and allows credentials. `--tools`, `--agent`, and the MCP proxy flags are off by default. The README says not to enable them in untrusted environments. Turning them on also tightens CORS to localhost unless you override it. `--allow-unauthenticated-tools` is off; the flag text says it is only for trusted networks.
- **What the server can do.** Chat, completions, embeddings, and rerank share the same process. Router mode, started with no model, loads and unloads cached models on demand. Prompt caching is on by default. Parallel slots share one context window.
- **Alternatives.** Ollama when the agent already expects port 11434 or Ollama cloud. vLLM when the host is a Linux GPU box serving one model. A hosted inference API when the weights should not live on the agent machine.

## Sources

- [llama.app](https://llama.app/) — accessed 2026-12-19
- [Running a llama.cpp server](https://llama.app/docs/serve) — accessed 2026-12-19
- [llama.cpp server README](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md) — accessed 2026-12-19
- [llama.cpp releases](https://github.com/ggml-org/llama.cpp/releases) — accessed 2026-12-19
- [ggml-org/llama.cpp](https://github.com/ggml-org/llama.cpp) — accessed 2026-12-19
