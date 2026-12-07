---
id: jetbrains-junie-cli
title: Junie CLI — terminal agent, headless CI, ACP
tags: [jetbrains, cli, ci, acp]
status: active
updated: 2026-12-07
when_to_use: Running Junie in a terminal or CI, where a headless run skips project config until that repo is trusted for this process
---

## Summary

**Junie CLI** is JetBrains’ coding agent in a terminal (Linux, macOS, and Windows). The quickstart is where it is installed; there is a stable channel and separate Early Access, nightly, and experimental channels. It is the same agent as Junie in Air ([`jetbrains-junie`](../practices/jetbrains-junie.md)), reached over ACP ([`agent-client-protocol-acp`](../glossary/agent-client-protocol-acp.md)) with `junie --acp true`. It is not [`cursor-cli-headless`](../practices/cursor-cli-headless.md) and not [`kiro-cli`](../practices/kiro-cli.md).

## Notes

- **Auth.** The welcome screen offers a JetBrains account, a Junie API key from junie.jetbrains.com/cli, your own provider key, or a custom endpoint (LiteLLM, Ollama, LM Studio). Bring-your-own-key providers named on the quickstart are OpenAI, Anthropic, Google, xAI, Meta, OpenRouter, and GitHub Copilot. A Junie API key does not include Junie Lite. Headless organization runs can use a JetBrains Console service account that has AI access; those credentials stay in memory for that process.
- **Trust is not implied.** Interactive, one-shot, piped, ACP, and Gateway launches all check project trust before loading `.junie` (MCP, hooks, extensions, agents, commands, skills, guidelines). A valid marker under the CLI trust directory, or a verified linked Git worktree, loads that config. Otherwise Junie isolates `.junie` in a temporary directory and, in a headless run, prints a notice. `CI=true` does not grant trust, because fork pull requests set it too. `--trust-project` (or `JUNIE_TRUST_PROJECT=true`) trusts the current process only, writes no marker, and still refuses the user home directory. Delete the marker to revoke trust. Treat a trusted repo’s skills and MCP text as untrusted input ([`malicious-skills-supply-chain`](../failure-modes/malicious-skills-supply-chain.md), [`prompt-injection-agent-defense`](../failure-modes/prompt-injection-agent-defense.md)).
- **Modes.** Plan mode is `Shift+Tab` or `/plan`, and `--plan` can start there. Debug mode needs a connected JetBrains IDE. `/review` reviews a git diff locally and needs a repository. `/ide` shows the IDE connection. Sandbox mode is off unless you pass `--sandbox` or toggle `/sandbox`; it is macOS and Linux only, and a failed activation leaves it off.
- **CI.** A headless prompt is `junie` plus the task. Without `--trust-project` or an existing marker, the run still edits the workspace but does not load project Junie config. Pair a CI job with a scoped token, not a personal IDE login.

## Sources

- [Junie CLI quickstart](https://junie.jetbrains.com/docs/junie-cli.html) — accessed 2026-12-07
- [Junie headless mode](https://junie.jetbrains.com/docs/junie-headless.html) — accessed 2026-12-07
- [Junie CLI configuration](https://junie.jetbrains.com/docs/junie-cli-configuration.html) — accessed 2026-12-07
- [Junie for ACP clients](https://junie.jetbrains.com/docs/junie-cli-acp.html) — accessed 2026-12-07
- [Junie](https://junie.jetbrains.com/) — accessed 2026-12-07
