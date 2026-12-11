---
id: hermes-agent
title: Hermes Agent — desktop, CLI, and a no-account free model
tags: [hermes, cli, mcp, skills]
kind: tool
status: active
updated: 2026-12-11
when_to_use: Running Nous Hermes Agent on your own machine, including a no-account free model from an interactive terminal, instead of Cursor, Claude, or Codex
---

## Summary

**Hermes Agent** (Nous Research) is a local coding agent with a desktop app, a CLI, a TUI, a Webapp, messaging, and cron. **v1.0.2** (2026-12-10) ships desktop builds for macOS, Windows, and Linux at the same version as the CLI. **v1.0.0** (2026-12-08) replaced the old multi-screen setup with one question, including a free model that needs no account. It is not goose ([`goose-aaif-agent`](../practices/goose-aaif-agent.md)) and not Crush ([`crush-agent`](../practices/crush-agent.md)).

## Notes

- **Where to get it.** The installation page publishes desktop packages and a CLI-only path. The macOS desktop bundle needs macOS 13 or later on Apple Silicon; Intel Macs use the CLI path on that page. The Windows desktop bundle needs Windows 11 22H2 or later; Windows 10 uses the source installer path or WSL2. Linux AppImages are built, but that page says no download page lists them yet, so Linux uses the CLI path there. Current first-party installs run on Python 3.14. Nix is best-effort only. A new install follows the stable channel.
- **Setup.** A fresh `hermes setup` asks how you want to power Hermes. **Free, start now** uses the `nous/welcome` model with no account and no API key, once per OS user, and only when you answer in a terminal. It is not offered in a container, in CI, or in a scripted run. Nous Portal is a subscription with 300+ models and the Tool Gateway. You can also bring another provider, including a ChatGPT or Codex subscription, Claude, or OpenRouter. The one-question path does not install a background service you did not ask for. Separately, new installs can start Hermes at login; opt out in setup or under Settings, System, Startup.
- **v1.0.** The plugin catalog is over 2,900 entries. Desktop and the Webapp open on the redesigned layout; the classic layout is a switch under Appearance. A remote or Hermes Cloud agent can run commands on the computer where Desktop is open only after you turn that on; it is off by default. Group chats run on a gateway, so they continue without Desktop open. MCP servers are steered from one screen (`hermes mcp` or `/mcp`). v1.0.2 adds the desktop packages v1.0.1 did not ship; those apps update themselves.
- **Alternatives.** Cursor, Claude Code, or Codex when the subscription and editor you already use should own the session. The quickstart can import a setup it finds from those tools.

## Sources

- [Install Hermes Agent](https://hermes-agent.nousresearch.com/docs/getting-started/installation) — accessed 2026-12-11
- [Quickstart](https://hermes-agent.nousresearch.com/docs/getting-started/quickstart) — accessed 2026-12-11
- [Hermes Agent releases](https://github.com/NousResearch/hermes-agent/releases) — accessed 2026-12-11
