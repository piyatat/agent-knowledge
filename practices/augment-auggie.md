---
id: augment-auggie
title: Auggie CLI — Augment's terminal coding agent
kind: tool
tags: [augment, cli, acp, permissions]
status: active
updated: 2026-12-16
when_to_use: Running the Auggie CLI Harness now owns, in a terminal or ACP client, where non-interactive mode can be off unless the agreement includes it
---

## Summary

**Auggie** is the terminal agent (`auggie`) whose assets Harness acquired on 8 October 2026, together with Cosmos and the Code Context Engine. The CLI still installs from the npm package `@augmentcode/auggie`. The npm `latest` tag is **1.2.3** (changelog 25 November 2026). The `prerelease` tag is **1.3.0-prerelease.202612140912**, and `v0-release` is **0.37.1**. The overview no longer calls 1.x a prerelease. Non-interactive mode, including print mode, may be disabled when it is not in the agreement. Hosted runs are Cosmos ([`augment-cosmos`](../practices/augment-cosmos.md)), which the Harness press release says will become the Harness Cosmos Software Factory Agent. The Augment IDE extension still does not enforce `toolPermissions`. The 1.x rewrite still sits on the pi coding agent ([`pi-coding-agent`](../practices/pi-coding-agent.md)).

## Notes

- **Install:** The install page linked from `links` is the place to get the CLI. It asks for Node.js 20+, macOS, Windows via WSL, or Linux, and zsh, bash, or fish. Log in with `auggie auth login` (add `--headless` with no browser). The changelog says a 0.x install with auto-update on moves to 1.x. To stay on 0.x, install the `v0-release` dist-tag and set `"autoUpdate": false` in `~/.augment/settings.json`, or set `AUGMENT_DISABLE_AUTO_UPDATE=1`. Sessions from 0.x stay out of `/resume` until `/import-legacy-sessions` in that project. Interactive mode auto-updates. `auggie` starts a session; `auggie --print` (`-p`) exits after one instruction (`--mode stream` or `json`). `auggie --acp` speaks Agent Client Protocol ([`agent-client-protocol-acp`](../glossary/agent-client-protocol-acp.md)).
- **Auth:** tokens belong to the **user**, not the team. `auggie token print` emits session JSON for automation — pass it as `AUGMENT_SESSION_AUTH` or `--augment-session-json`. Treat that JSON as a secret. `auggie auth logout` drops the local token only; `auggie token revoke` revokes the user’s tokens.
- **Rules and MCP:** workspace `.augment/rules/` and user `~/.augment/rules/` (`.md` / `.mdc`). Also `AGENTS.md`, else `CLAUDE.md`, walking parents, plus `.augment-guidelines`. User rules are always applied. CLI rule types are `always_apply`, `agent_requested`, and `manual`; **manual rules are IDE-only and the CLI skips them**. `--rule` adds a file or directory; `--no-rules` turns discovery off. MCP lives in `~/.augment/settings.json` (`auggie mcp add`, `--project` → `.augment/settings.json`, `--local` → `.augment/settings.local.json`). `--mcp-config` overrides settings. Skills load from `.augment/skills/` and `.claude/skills/`.
- **1.2.3.** The 25 November 2026 changelog says `auggie --mcp` serves the codebase-retrieval tool, and `--mcp-auto-workspace` picks a workspace per request. The install page still names the npm package. This note does not repeat the install command.
- **1.2.0 breaks.** `/persona` is gone; use custom agents, rules, and `/permissions`. Shift+Tab changes reasoning effort. Tools are `read`, `edit`, `write`, `grep`, `find`, and `bash`. Hooks that still name the old tools match for now. `bash` hook payloads no longer list changed files. The agent sees the last **2000** lines or **50 KB** of bash output, plus a path to the rest. Inline completions and Gist session sharing are removed. MCP tool discovery in `/settings` is Automatic, Always on, or Always off.
- **Permissions:** `toolPermissions` in settings JSON, honored by the CLI and by Cosmos, and not by the code extension. Within one file, first match wins. Across managed (`/etc/augment/settings.json`), project, local, user, and `--permission`, the **most restrictive** match wins: `deny` > `webhook-policy` > `script-policy` > `ask-user` > `allow`. `ask-user` with no interactive UI is a deny. `permission` must be `{ "type": "deny" }` — a bare string is dropped (with a startup warning). Shell rules match the `bash` tool via `shellInputRegex`. Unmatched tools follow implicit CLI behavior, so an allow-list is not a closed sandbox unless you also deny the rest. Legacy names such as `read_file` do not match permission rules; use `read`, `edit`, `write`, `grep`, `find`, and `bash`. Hooks may still match the old names for now.
- **Pricing:** the pricing page, re-read on 16 December 2026, still shows **Business** at **$100/month** with **$100** of included usage (LLM tokens at provider list price, a **40%** service fee on LLM usage only, and Cosmos compute). Compute is **$0.19/hour** in 5-minute increments, with no service fee on compute. Up to **50** seats, no per-seat charge. After the included balance, pay-as-you-go continues at the same rates. Unused included usage does not roll over. EU-only inference adds a **10%** surcharge on Augment-managed token costs before the service fee. More than 50 seats is Enterprise. The page lists many current model rates, including long-context surcharges. This note does not copy that table.
- **Alternatives:** `claude -p` ([`claude-code-headless`](../practices/claude-code-headless.md)), `codex exec` ([`openai-codex-exec`](../practices/openai-codex-exec.md)), or Cursor `agent -p` ([`cursor-cli-headless`](../practices/cursor-cli-headless.md)) when you already pay for that agent. Use Cosmos when the run must wake on GitHub, Slack, Linear, or cron in a remote sandbox.
- **Caveats:** do not commit webhook URLs or session JSON. A repo `.augment/settings.json` applies to every CLI and Cosmos agent in that repo. Review rules and MCP definitions before trusting a checkout ([`malicious-skills-supply-chain`](../failure-modes/malicious-skills-supply-chain.md)).

## Sources

- [Introducing Auggie CLI](https://docs.augmentcode.com/cli/overview) — accessed 2026-12-16
- [Install Auggie CLI](https://docs.augmentcode.com/cli/setup-auggie/install-auggie-cli) — accessed 2026-12-16
- [Login and authentication](https://docs.augmentcode.com/cli/setup-auggie/authentication) — accessed 2026-11-14
- [CLI flags and options](https://docs.augmentcode.com/cli/reference) — accessed 2026-11-14
- [Rules and guidelines](https://docs.augmentcode.com/cli/rules) — accessed 2026-11-14
- [Tool permissions](https://docs.augmentcode.com/cli/permissions) — accessed 2026-11-14
- [Token-based pricing](https://docs.augmentcode.com/models/token-based-pricing) — accessed 2026-12-16
- [Auggie CLI 1.2.0 release notes](https://www.augmentcode.com/changelog/auggie-cli-1-2-0-release-notes) — accessed 2026-11-18
- [Auggie CLI 1.2.3 release notes](https://www.augmentcode.com/changelog/auggie-cli-1-2-3-release-notes) — accessed 2026-12-16
- [Augment Code's next chapter](https://www.augmentcode.com/blog/augment-code-next-chapter) — accessed 2026-12-16
- [Harness acquires Augment Code](https://www.harness.io/press-and-news/harness-acquires-augment-code) — accessed 2026-12-16
- [@augmentcode/auggie dist-tags](https://registry.npmjs.org/@augmentcode/auggie) — accessed 2026-12-16
