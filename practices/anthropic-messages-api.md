---
id: anthropic-messages-api
title: Claude Messages API — console, keys, and prompt caching
kind: service
tags: [anthropic, claude, models, caching]
status: active
updated: 2026-12-06
when_to_use: Calling Claude from an agent through the Messages API, including prompt caching, instead of the Claude Code harness
---

## Summary

The **Claude Messages API** is Anthropic’s hosted inference API at `https://api.anthropic.com/v1/messages`. The quickstart creates a Claude Console account, then calls the API with the `ant` CLI, an API key, or an SDK. This is not Claude Code ([`claude-agent-sdk`](../practices/claude-agent-sdk.md)) and not a coding-agent subscription by itself. Other hosts that speak an Anthropic-shaped API are a different bill ([`deepseek-api`](../practices/deepseek-api.md)).

## Notes

- **Access.** Sign in or create the Console account from the platform login (`links.get`). Local development can use `ant auth login`. CI and servers can use Workload Identity Federation or an API key. If `ANTHROPIC_API_KEY` is set, it wins over the CLI sign-in. The quickstart’s example header is `anthropic-version: 2026-10-21`. An API key is sent as `x-api-key`. A CLI access token is `Authorization: Bearer`. The Python package is `anthropic`. The JavaScript package is `@anthropic-ai/sdk`.
- **Call shape.** `max_tokens` is required. The quickstart example model is `claude-opus-5-5`. The response is a list of content blocks. `stop_reason` `end_turn` means the model finished; `max_tokens` means the budget cut the reply. Usage reports `input_tokens` and `output_tokens`, plus cache fields when caching is on.
- **Caching.** Opt in with top-level `cache_control` (automatic: the breakpoint sits on the last cacheable block and moves forward) or with `cache_control` on individual blocks. The only type is `ephemeral`. The default TTL is 5 minutes. `ttl: "1h"` costs 2 times base input for the write; a 5-minute write costs 1.25 times. Cache reads cost less than uncached input. The prefix order is `tools`, then `system`, then `messages`. A change at one level drops that level and everything after it. Automatic caching uses one of four breakpoint slots. Prompts under the model minimum are not cached and do not error. See [`anthropic-messages-cache-and-budget`](../failure-modes/anthropic-messages-cache-and-budget.md).
- **Minimum cached length (Claude API and the listed partner platforms, caching page 2026-12-06).** 512 tokens for Fable 5.2, Mythos 5.2, Fable 5.1, Mythos 5.1, Opus 5.5, Opus 5, Sonnet 5.5, Fable 5, Mythos 5, and Haiku 5.5. 1,024 for Opus 4.8, Sonnet 5, Sonnet 4.6, and the retired Opus 4.1 / Opus 4 / Sonnet 4 where those still exist. 2,048 for Mythos Preview and Opus 4.7. 4,096 for Opus 4.6, Opus 4.5, and Haiku 4.5. Bedrock (`bedrock-mantle`) uses AWS’s own minimums.
- **Alternatives.** The Claude Agent SDK when the job is a coding-agent loop rather than one Messages call. OpenRouter ([`openrouter`](../practices/openrouter.md)) or DeepSeek when the Anthropic-shaped request should hit a different account. xAI ([`xai-api`](../practices/xai-api.md)) or the Gemini API ([`google-gemini-api`](../practices/google-gemini-api.md)) for a different vendor. Amazon Bedrock ([`amazon-bedrock`](../practices/amazon-bedrock.md)) when Claude should be called with AWS credentials instead of an Anthropic key.

## Sources

- [Claude Platform get started](https://platform.claude.com/docs/en/get-started) — accessed 2026-12-06
- [Claude Platform sign-in](https://platform.claude.com/login) — accessed 2026-12-06
- [Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) — accessed 2026-12-06
