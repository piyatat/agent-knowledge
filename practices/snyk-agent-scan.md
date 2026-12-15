---
id: snyk-agent-scan
title: Snyk Agent Scan — inventory MCP servers, agents, and skills
kind: tool
tags: [snyk, security, mcp, skills]
status: active
updated: 2026-12-15
when_to_use: Inventorying local coding-agent MCP servers and skills for prompt injection before trusting them
---

## Summary

**Snyk Agent Scan** (`snyk-agent-scan`, formerly mcp-scan) discovers agent configs, MCP servers, and skills on a machine and sends them for analysis. PyPI lists **0.7.4** (10 December 2026), Python **>=3.10**, Apache-2.0. **v0.6 and later** report scored risks via the **2026-07-10** API. **v0.5.x** still emits issue codes via the **2025-09-02** API and is planned for deprecation. It is a scanner, not the IDE hooks in Snyk Studio ([`snyk-studio`](../practices/snyk-studio.md)).

## Notes

- **Access.** There is no npm package. Use the Python package `snyk-agent-scan` or a standalone binary from GitHub releases (`links.get`). Releases include an SBOM and signed checksums. The README's minimum platforms for those binaries are Ubuntu 22.04, Debian 12, Amazon Linux 2023, Fedora 40, Windows 10, and macOS 15. The project does not take external contributions.
- **Auth.** Scans need `SNYK_TOKEN` from the Snyk account API-token page. Free-tier tokens hit a daily cap and then the message "Daily usage limit reached". The numeric cap is not published on the README. Enterprise fleet scans are Snyk Evo background mode, arranged with Snyk.
- **What it checks.** v0.6 and later report prompt injection, untrusted content, private data, destructive capabilities, and malicious skills. The 0.7.4 matrix discovers Claude, Cursor, Copilot, Windsurf, Gemini CLI, Amp, Amazon Q, Kiro, OpenCode, Antigravity, and Codex on macOS and Linux. Codex is not listed for Windows. OpenClaw skills are discovered; OpenClaw MCP servers are not. Gaps that remain: Gemini CLI project skills and servers, Amp project skills, Claude Code system skills, and Claude Desktop user skills. `inspect` lists components without analysis. `--ci` exits non-zero when findings or operational failures remain.
- **What leaves the machine.** Analysis sends agent details, MCP config and signatures, tool names and descriptions, and skill content. Secrets in config and text are redacted first. Tool-call arguments and results are not logged. Large-scale use of the standard analysis API is treated as abuse. Terms are in the repo `TERMS.md`.
- **Alternatives.** Snyk Studio when a coding agent should scan the code it just wrote ([`snyk-studio`](../practices/snyk-studio.md)). Semgrep Guardian for SAST findings in the editor ([`semgrep-guardian`](../practices/semgrep-guardian.md)).
- **Caveats.** A foreground scan asks before it starts a stdio server or calls a remote MCP URL. A background or push-key scan still calls remote servers and starts stdio servers only with an explicit flag ([`snyk-agent-scan-executes`](../failure-modes/snyk-agent-scan-executes.md)). CLI field names, risk names, and JSON shape are experimental; do not pin a production parser to them. v0.5 and v0.6 output are different schemas. State lives in `~/.mcp-scan` by default.

## Sources

- [snyk-agent-scan on PyPI](https://pypi.org/project/snyk-agent-scan/) — accessed 2026-12-15
- [Agent Scan v0.7.4](https://github.com/snyk/agent-scan/releases/latest) — accessed 2026-12-15
- [snyk/agent-scan README](https://github.com/snyk/agent-scan/blob/main/README.md) — accessed 2026-12-15
