---
id: chrome-devtools-mcp
title: Chrome DevTools MCP — live Chrome for coding agents
kind: tool
tags: [chrome, mcp, browser, debugging]
status: active
updated: 2026-12-14
when_to_use: Letting a coding agent inspect a live Chrome page, record a performance trace, or read the console
---

## Summary

**Chrome DevTools for agents** (`chrome-devtools-mcp`, Apache-2.0, Google) is an MCP server and a `chrome-devtools` CLI that drive Chrome through Puppeteer and DevTools. The agent can snapshot, trace, and debug a live page. It is not Playwright MCP ([`playwright-mcp`](../practices/playwright-mcp.md)), not Cursor Browser ([`cursor-browser`](../practices/cursor-browser.md)), and not a containment boundary ([`chrome-devtools-mcp-profile`](../failure-modes/chrome-devtools-mcp-profile.md)).

## Notes

- **Install.** Node.js LTS, current stable Chrome, and npm. The npm package is `chrome-devtools-mcp`. The browser starts on the first tool that needs it, not when the server merely connects. Gemini CLI installs the `ChromeDevTools/chrome-devtools-mcp` extension. Claude Code uses that marketplace and the plugin `chrome-devtools-mcp@chrome-devtools-plugins`. Antigravity 2.0 bundles the browser sub-agent. The same package also provides the `chrome-devtools` command. The get-started page is in Sources.
- **What you get.** Performance traces (CrUX field data is on unless `--performanceCrux` is false), network, console with source maps, screenshots, and input. `--slim` keeps three tools: navigation, script, screenshot. Page-scoped tools require a page id unless `--no-page-id-routing` is set. DevTools comments tools are on by default as of **1.16.0** (2026-12-09). That release also adds element-scoped accessibility snapshots, and a CLI `--rpc-timeout`; a tool `--timeout` no longer extends the CLI wait. Skills ship in the package (`chrome-devtools`, `a11y-debugging`, `debug-optimize-lcp`, and others). Update skills when you update the server; they describe one version’s tools. Network header redaction is off unless `--redactNetworkHeaders` is set. An idle timeout is off unless `--idleTimeout` is set; when it is set, a launched browser closes and an attached browser is only disconnected.
- **Auth and profile.** There is no product login. The default user-data directory is `$HOME/.cache/chrome-devtools-mcp/chrome-profile`, with a channel suffix when the channel is not stable, and it **persists**. `--isolated` uses a temp profile that is deleted when the browser closes. `--autoConnect` attaches to a local Chrome 144+ that already has remote debugging (default channel `stable`). `--browserUrl` / `--wsEndpoint` attach to a DevTools port you already opened. The get-started page also names a separate Developer Knowledge MCP server for official Chrome docs. That server does not drive the browser.
- **Limits.** Official support is Google Chrome and Chrome for Testing, plus fixes for the latest Extended Stable. Other Chromium browsers are unsupported. Headless is off unless `--headless`. Usage statistics are on unless `--no-usage-statistics`, `CHROME_DEVTOOLS_MCP_NO_USAGE_STATISTICS`, or `CI`. `--no-javascript-evaluation` disables the server’s evaluate tools and `javascript:` navigations; page scripts and clicks still run, and `--experimentalDevtools` can still drive the DevTools console.
- **Alternatives.** Playwright MCP when the agent should use the accessibility tree and you already pin `@playwright/mcp`. Stagehand or browser-use when the loop is `act` / Python CDP. A hosted browser ([`browserbase`](../practices/browserbase.md)) when the agent must not touch this machine’s Chrome.
- **Caveats.** Connecting to a signed-in Chrome, or reusing the persistent profile after a login, lets the agent read that session ([`chrome-devtools-mcp-profile`](../failure-modes/chrome-devtools-mcp-profile.md)). `@latest` in a shared config floats. A config file the agent can write (`~/.config/cd4a/config.json`, or `--config`) can change `executablePath`, `chromeArg`, and URL patterns.

## Sources

- [Get started with Chrome DevTools for agents](https://developer.chrome.com/docs/devtools/agents/get-started) — accessed 2026-12-14
- [chrome-devtools-mcp README](https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/README.md) — accessed 2026-11-16
- [Configuration](https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/docs/configuration.md) — accessed 2026-12-14
- [Changelog](https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/CHANGELOG.md) — accessed 2026-12-14
- [Release 1.16.0](https://github.com/ChromeDevTools/chrome-devtools-mcp/releases/tag/chrome-devtools-mcp-v1.16.0) — accessed 2026-12-14
