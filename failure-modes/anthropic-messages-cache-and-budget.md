---
id: anthropic-messages-cache-and-budget
title: A Claude prompt cache misses silently, or max_tokens cuts the reply
kind: knowledge
tags: [anthropic, claude, caching, billing]
status: active
updated: 2026-12-06
when_to_use: A Claude Messages call shows no cache read, the bill is a cache write every turn, or the reply stops at max_tokens
---

## Summary

The Messages API ([`anthropic-messages-api`](../practices/anthropic-messages-api.md)) does not error when a prompt is too short to cache. A cache write can cost more than an uncached call, and a low `max_tokens` ends the turn early.

## Notes

- **Silent miss.** Below the model minimum, `cache_control` is ignored. Both `cache_creation_input_tokens` and `cache_read_input_tokens` stay 0. Minimums on the Claude API and the caching page’s listed partner platforms: 512 tokens (Fable 5.2, Mythos 5.2, Fable 5.1, Mythos 5.1, Opus 5.5, Opus 5, Sonnet 5.5, Fable 5, Mythos 5, Haiku 5.5), 1,024 (Opus 4.8, Sonnet 5, Sonnet 4.6, and retired Opus 4.1 / Opus 4 / Sonnet 4 where still offered), 2,048 (Mythos Preview, Opus 4.7), 4,096 (Opus 4.6, Opus 4.5, Haiku 4.5). Amazon Bedrock uses a different table.
- **Writes cost extra.** A 5-minute cache write is 1.25 times base input. A 1-hour write (`ttl: "1h"`) is 2 times. The default TTL is 5 minutes. Those multipliers stack with batch, long-context, and data-residency pricing. Cache reads and writes also count toward prompt length on models priced by length.
- **Order and parallel calls.** The cache prefix is `tools`, then `system`, then `messages`. Editing tools invalidates the system prompt and the messages even when that text did not change. A cache entry exists only after the first response starts, so a burst of identical parallel calls can all miss. Automatic caching moves the breakpoint to the last cacheable block and consumes one of four slots. A growing chat can also miss if the breakpoint moves more than 20 blocks past the last write.
- **What does not cache.** Thinking blocks cannot carry `cache_control` themselves. They can ride along inside an earlier assistant turn and then count as input when read. Empty text blocks and citation sub-blocks cannot be cache points. Cache the top-level document instead.
- **Budget and credentials.** `max_tokens` is required. `stop_reason` `max_tokens` means the reply was cut. If `ANTHROPIC_API_KEY` is set, the SDK and CLI use that key instead of `ant auth login`. The quickstart’s version header is `anthropic-version: 2026-10-21`.

## Sources

- [Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) — accessed 2026-12-06
- [Claude Platform get started](https://platform.claude.com/docs/en/get-started) — accessed 2026-12-06
