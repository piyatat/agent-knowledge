---
id: ollama
title: Ollama — local model server and cloud API
kind: tool
tags: [ollama, models, cli, local]
status: active
updated: 2026-12-14
when_to_use: Running a local model server for Codex --oss, Copilot BYOK, or an agent SDK, or calling Ollama cloud without a local install
---

## Summary

**Ollama** serves open models on your machine and can also call **Ollama cloud** models. The local server defaults to `http://127.0.0.1:11434` with **no authentication**. The same process speaks the Ollama API (`/api`) and an OpenAI-compatible API (`/v1`). An Anthropic client uses the host with no `/v1` suffix, because the client appends `/v1/messages`: cloud is `https://ollama.com`, local is `http://localhost:11434`. It is the runtime behind Codex `--oss` ([`openai-codex-exec`](../practices/openai-codex-exec.md), [`openai-codex-model-providers`](../practices/openai-codex-model-providers.md)), not a coding agent and not OpenRouter ([`openrouter`](../practices/openrouter.md)).

## Notes

- **Install.** The download page is where the desktop apps are offered. macOS and Windows apps update themselves (menubar or taskbar → Restart to update). Linux upgrades re-run the install script documented on that page. The same page also shows a prompt written for coding agents. This note does not repeat the script or that prompt. The Docker image is `ollama/ollama`. GPU passthrough in Docker works on Linux and Windows WSL2 with the NVIDIA container toolkit; Docker Desktop on macOS has no GPU passthrough.
- **Auth.** The local API does not require a key. Cloud inference at `https://ollama.com/api` and `https://ollama.com/v1` requires `Authorization: Bearer` with `OLLAMA_API_KEY` (keys do not expire; revoke them in settings). On the hosted Anthropic-compatible Messages API, `x-api-key` is also accepted. A valid `Authorization` credential wins. If that header is missing, empty, or invalid, Ollama tries `x-api-key`. `ollama signin` lets the local server run cloud model names (the docs use `gpt-oss:120b-cloud`) without putting the key on each request. Creating or deleting models still needs a local server.
- **Bind and cloud off-switch.** Default bind is **127.0.0.1:11434**. `OLLAMA_HOST=0.0.0.0:11434` (set via `launchctl` on the macOS app, a systemd drop-in on Linux, or the user environment on Windows, then restart) exposes an unauthenticated model API. `OLLAMA_ORIGINS` adds browser origins; the server already allows `127.0.0.1` and `0.0.0.0`. Set `OLLAMA_NO_CLOUD=1` or `"disable_ollama_cloud": true` in `~/.ollama/server.json` to drop cloud models and web search. Logs should then show `Ollama cloud disabled: true`.
- **Context and queue.** The default context is **4096** tokens (`OLLAMA_CONTEXT_LENGTH`, `/set parameter num_ctx`, or API `options.num_ctx`). A coding-agent transcript that assumes a large window will be truncated here. Models stay loaded **5 minutes** (`OLLAMA_KEEP_ALIVE`, or per-request `keep_alive`; `0` unloads, negative keeps). A full queue returns **503**; `OLLAMA_MAX_QUEUE` defaults to **512**. Parallel requests multiply context memory. `OLLAMA_NUM_PARALLEL` left unset or set to zero lets MLX on Metal pick a conservative default from available memory. Other backends default to 1. On MLX, conversation state is also cached on disk: unused conversations expire after 24 hours, and the cache may use up to 10 percent of the filesystem. `OLLAMA_KV_CACHE_DISK_SIZE` set to `0` disables that disk cache. Set it before the server starts.
- **Privacy and proxies.** The FAQ says local prompts and answers are not sent to ollama.com. Cloud models are processed to serve the request and are not stored, logged, or used for training. Pulls use HTTPS: set `HTTPS_PROXY`, not `HTTP_PROXY` (the FAQ says `HTTP_PROXY` can interrupt client connections to the server). Model files live under `~/.ollama/models` (macOS), `/usr/share/ollama/.ollama/models` (Linux), or `%USERPROFILE%\.ollama\models` (Windows); move them with `OLLAMA_MODELS`.
- **Alternatives.** LM Studio when Codex `oss_provider` should be `lmstudio`. A host provider key (OpenAI, Anthropic, Google) when you do not want weights on disk. OpenRouter ([`openrouter`](../practices/openrouter.md)) when one key should fan out across many hosted providers.
- **Caveats.** Do not publish port 11434. Do not put `OLLAMA_API_KEY` in a repo. A 4096 default context will silently drop earlier agent turns. Cloud model names still need a sign-in or API key even when the request hits localhost. An MLX disk cache keeps conversation checkpoints on the machine until they expire or the size limit drops them.

## Sources

- [Ollama local FAQ](https://docs.ollama.com/faq) — accessed 2026-12-14
- [Ollama authentication](https://docs.ollama.com/api/authentication) — accessed 2026-12-14
- [Ollama API introduction](https://docs.ollama.com/api/introduction) — accessed 2026-12-14
- [Download Ollama](https://ollama.com/download) — accessed 2026-12-14
