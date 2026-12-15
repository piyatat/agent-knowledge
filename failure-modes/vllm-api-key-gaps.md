---
id: vllm-api-key-gaps
title: vLLM's API key leaves inference and control routes open
tags: [vllm, auth, security, serving]
kind: knowledge
status: active
updated: 2026-12-15
when_to_use: A vLLM server has an API key set and is still callable without that key
---

## Summary

On vLLM 0.35.0, `--api-key` and `VLLM_API_KEY` authenticate only `/v1`, `/v2`, `/inference`, and `/cohere`. The same HTTP server still serves inference and operational routes with no token. A reachable port plus an API key is not a private model ([`vllm`](../practices/vllm.md)).

## Notes

- **Same inference, no token.** `/invocations` runs the same inference functions as the `/v1` routes. `/generative_scoring`, `/pooling`, `/classify`, `/score`, and `/rerank` (the non-`/v1` paths) are also open. `/tokenize` and `/detokenize` are open. The security guide says an API key alone is not enough.
- **Control plane.** When the server supports generation, `/pause`, `/resume`, `/abort_requests`, `/scale_elastic_ep`, and `/update_weights` do not require the key. Pause and abort stop in-flight work. Weight updates change the model. With sleep mode, `/checkpoint/prepare` and `/checkpoint/restore` are also open. Fault-tolerance routes are open when that feature is on. `/metrics` is open and includes throughput, queue, and KV-cache stats. `/v1/load_lora_adapter` is on the authenticated prefix, and only when `--enable-lora` and `VLLM_ALLOW_RUNTIME_LORA_UPDATING` are both set.
- **Flags that add more.** `--enable-tokenizer-info-endpoint` exposes `/tokenizer_info`. `VLLM_SERVER_DEV_MODE=1` adds `/collective_rpc`, cache resets, and `/sleep`. Profiling flags add `/start_profile` and `/stop_profile`. An endpoint plugin whose path is outside the four prefixes is unauthenticated unless the plugin checks a credential itself.
- **What to put in front.** Put a reverse proxy in front that allowlists the routes clients need, blocks the rest, and does its own auth and rate limit. Firewall PyTorch distributed and KV-transfer ports. The security page says the TCP store for distributed init listens on every interface.
- **Separate from the key.** `n` on chat and completions defaults to a cap of **16384** sequences (`VLLM_MAX_N_SEQUENCES`). Stop strings, stop token ids, and bad-word lists have their own caps. A public server should set a much smaller `n`. Multimodal URLs can reach other hosts until `--allowed-media-domains` is set.

## Sources

- [vLLM security](https://docs.vllm.ai/en/stable/usage/security/) — accessed 2026-12-15
- [vLLM 0.35.0](https://github.com/vllm-project/vllm/releases/tag/v0.35.0) — accessed 2026-12-15
