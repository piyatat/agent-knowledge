---
id: cursor-xcode
title: Grok Build and Xcode — MCP bridge (xcrun mcpbridge)
tags: [cursor, mcp, cli, interoperability]
status: active
updated: 2026-12-11
when_to_use: Letting the Grok Build agent build, test, or preview an open Xcode 26.3 project through Apple's mcpbridge
---

## Summary

Xcode 26.3 and later ship a built-in MCP server. Apple’s download page (`links.get`), read 2026-12-11, lists the current Xcode on the App Store and a separate link for beta versions. The Grok Build page still requires 26.3 or later. `xcrun mcpbridge` translates MCP into Xcode's XPC layer so the Agents Window can use 20 tools (files, build and test, diagnostics, SwiftUI preview, docs search) without leaving the editor. A paid Grok Build plan is required. Xcode must be running with a project open. This is stdio MCP ([`cursor-mcp-json`](../practices/cursor-mcp-json.md)), separate from the JetBrains ACP connection ([`cursor-jetbrains-acp`](../practices/cursor-jetbrains-acp.md)).

## Notes

- **Enable in Xcode.** Settings, Intelligence, Model Context Protocol, turn on Xcode Tools. The bridge-not-found recovery on the same page also says to enable Allow external agents after pointing the developer directory at the full Xcode app.
- **Enable in Grok Build.** Customize, MCPs, add a stdio server named `xcode-tools` whose command is `xcrun mcpbridge`. The same entry in `~/.cursor/mcp.json` uses command `xcrun` and argument `mcpbridge`. The Grok Build TUI registers it with `grok mcp add`, which writes `~/.grok/config.toml`. That TUI also reads `~/.cursor/mcp.json`, so a server added in the Agents Window already shows up there. Headless `grok -p` uses the same tools.
- **Tools.** Files: `XcodeRead` (600 lines per call, with an offset), Write, Update, Grep, Glob, LS, MakeDir, RM, MV. Build and test: `BuildProject`, `GetBuildLog`, `RunAllTests`, `RunSomeTests`, `GetTestList`. Diagnostics: `XcodeListNavigatorIssues`, `XcodeRefreshCodeIssuesInFile`. Intelligence: `RenderPreview`, `DocumentationSearch`, `ExecuteSnippet`. Workspace: `XcodeListWindows`.
- **Loop.** Open the project in both apps. The agent reads and edits through the Xcode tools, builds, reads the log, runs targeted tests, and can capture a SwiftUI preview. You stay in the Agents Window.
- **Troubleshoot.** Missing server: Xcode is not running or no project is open. `tabIdentifier` errors: an empty Xcode window. Timeouts: the build is still running in Xcode. Missing MCP toggle: Xcode older than 26.3. `mcpbridge` not found: the active developer directory is Command Line Tools. Point it at the full Xcode app, run Xcode's first-launch step, and confirm `mcpbridge` is on the path. The vendor page has the exact commands. Treat these tools as a privileged IDE surface ([`mcp-server-trust-failures`](../failure-modes/mcp-server-trust-failures.md)).

## Sources

- [Download - Apple Developer](https://developer.apple.com/download/) — accessed 2026-12-11
- [Xcode (Grok Build docs)](https://docs.grok.com/build/agents-window/integrations/xcode) — accessed 2026-12-11
