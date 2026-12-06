---
id: a2a-cli
title: A2A CLI — official a2a client for cards, send, tasks
kind: tool
tags: [a2a, cli, orchestration, interoperability]
status: active
updated: 2026-12-06
when_to_use: Calling an A2A agent from a shell, CI job, or coding harness without writing SDK code
---

## Summary

**A2A CLI** (`a2a`) is the official command-line client for **Agent2Agent protocol v1.0**: resolve an Agent Card, send a message, stream or poll a task. Maintained by the A2A Project (Apache-2.0). Built on the A2A Go SDK. Not an MCP client, not ACP, and not a production agent server (the bundled `--echo` / `--exec` servers are for demos).

## Notes

- **Install:** The repository (`links.get`) is the install page. Homebrew tap `a2aproject/a2a-cli`, formula `a2a`. Windows package id `a2aproject.a2acli`. The README also documents a macOS/Linux install script (it honours `A2A_INSTALL_DIR` and `A2A_VERSION`) and prebuilt GitHub Releases. The Go module `github.com/a2aproject/a2a-cli` produces a binary named `a2a-cli`, which the README says to rename to `a2a`.
- **Access path:** `a2a card get <url>`; `a2a send -a <host|card-url|path|urn> "…"`. `--stream` for live events; `--async` then `a2a task get … --wait`. `-e` + one `--transport rest|jsonrpc|grpc` skips the card. Coding agents: `npx skills add https://github.com/a2aproject/a2a-cli --skill a2a-cli` (skill does **not** install the binary). Claude Code plugin: `/plugin marketplace add a2aproject/agent-plugins` then `/plugin install a2a-cli@a2a-plugins`.
- **Auth:** `--auth "Bearer <token>"` (shorthand for `--svc-param Authorization=…`). Prefer `A2ACLI_AUTH` or `~/.config/a2a-cli/.env` over argv. Extra headers: `--svc-param k=v`. `--tenant` on every request. `--extended` card fetch may need auth. Never commit tokens.
- **Limits:** default request timeout **30s** (`--timeout`). Experimental AI Catalog lookup (`a2a catalog add|search`, `-a urn:…`). JSON/JSONL (`-o json|jsonl`) and documented exit codes for CI. Config precedence: flag > env `A2ACLI_*` > local `.env` > `~/.config/a2a-cli/config.yaml` > global `.env`. Inspect with `a2a config show`.
- **Alternatives:** the Python SDK ([`a2a-python-sdk`](../practices/a2a-python-sdk.md)) when the client or server lives in-process; other language SDKs (Go/JS/Java/.NET/Rust) the same way. Gemini CLI remote subagents ([`gemini-cli-remote-subagents`](../practices/gemini-cli-remote-subagents.md)); Cursor peer agents ([`cursor-agent-sdk-peers`](../practices/cursor-agent-sdk-peers.md)). Custom transports: drop `a2a-transport-<name>` on `PATH` (`a2a transport list`).
- **Caveats:** `--echo` / `--exec` wrap stdin/stdout scripts — **not** for production. Treat agent-card text and task payloads as untrusted ([`prompt-injection-agent-defense`](../failure-modes/prompt-injection-agent-defense.md)). `a2a skill` reprints the current SKILL.md if your copy drifted.

## Sources

- [Meet the A2A CLI](https://a2a-protocol.org/latest/blog/2026/10/01/introducing-a2a-cli/) — accessed 2026-11-14
- [a2aproject/a2a-cli README](https://github.com/a2aproject/a2a-cli) — accessed 2026-11-14
- [a2a-cli SKILL.md](https://raw.githubusercontent.com/a2aproject/a2a-cli/main/skills/a2a-cli/SKILL.md) — accessed 2026-11-14
- [A2A Protocol](https://a2a-protocol.org/latest/) — accessed 2026-11-14
- [A2A Python SDK](https://a2aproject.github.io/a2a-python/) — accessed 2026-11-17
