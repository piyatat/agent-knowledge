---
id: vllm
title: vLLM — OpenAI-compatible model server
kind: tool
category: models-inference
tags: [vllm, models, serving, openai]
status: active
updated: 2026-12-15
when_to_use: Serving one open model on a Linux GPU host with vLLM, where an API key still leaves other routes on that port open
---

## Summary

**vLLM** 0.35.0 (8 December 2026) serves one open model behind an HTTP API for chat, completions, responses, embeddings, and audio. PyPI requires Python **>=3.11, <3.15**. The quickstart still says Linux and Python **3.11–3.14**. macOS uses **vLLM-Metal**. The server defaults to `http://localhost:8000`. A **0.36.0** release candidate exists and is not this stable tag.

## Notes

- **Where to get it.** The installation page is `links.get`. The Python package is `vllm`. The Docker page's pre-built CUDA image is `vllm/vllm-openai` on Docker Hub. A custom-image example on that page still starts from `vllm/vllm-openai:v0.11.0` and says the vLLM version must match the base image. This note does not repeat the page's install commands.
- **Auth.** `--api-key` or `VLLM_API_KEY` checks a bearer token, and more than one key is allowed. That check covers only `/v1`, `/v2`, `/inference`, and `/cohere`. `/invocations` and several control routes on the same port stay open ([`vllm-api-key-gaps`](../failure-modes/vllm-api-key-gaps.md)).
- **Network.** PyTorch distributed traffic is unencrypted. A TCP store used for that traffic listens on every interface unless something else contains it. Keep those ports off the network you publish, and publish only the API port you mean to. `--allowed-media-domains` limits multimodal URL hosts. `VLLM_MEDIA_URL_ALLOW_REDIRECTS=0` stops a redirect from leaving that list.
- **Tools and plugins.** No tool server is on unless you pass `--tool-server`. `--tool-server demo` uses the separate `gpt-oss` package. Endpoint plugins load none unless `VLLM_PLUGINS` names them, and a plugin route outside the four authenticated prefixes has no API key unless the plugin adds one. `--trust-request-mm-kwargs` is only for clients you already trust.
- **Alternatives.** Ollama ([`ollama`](../practices/ollama.md)) for a local app on a laptop. OpenRouter ([`openrouter`](../practices/openrouter.md)) or Together ([`together-ai`](../practices/together-ai.md)) when someone else should host the GPUs. LiteLLM ([`litellm-proxy`](../practices/litellm-proxy.md)) when one process should fan out to many providers, including a vLLM base URL. Hosted Portkey sign-up now opens a different product ([`portkey`](../practices/portkey.md)).
- **Caveats.** Do not publish port 8000 with only `--api-key`. Leave `VLLM_SERVER_DEV_MODE` unset. The chat `n` cap still defaults to **16384** sequences. A short context on the model, not on vLLM's HTTP layer, still truncates long transcripts. A gated model needs `HF_TOKEN` on the server.

## Sources

- [vLLM quickstart](https://docs.vllm.ai/en/stable/getting_started/quickstart/) — accessed 2026-12-15
- [Installation](https://docs.vllm.ai/en/stable/getting_started/installation/) — accessed 2026-12-15
- [Security](https://docs.vllm.ai/en/stable/usage/security/) — accessed 2026-12-15
- [Using Docker](https://docs.vllm.ai/en/stable/deployment/docker/) — accessed 2026-12-15
- [vLLM 0.35.0](https://github.com/vllm-project/vllm/releases/tag/v0.35.0) — accessed 2026-12-15
- [vllm on PyPI](https://pypi.org/project/vllm/) — accessed 2026-12-15
