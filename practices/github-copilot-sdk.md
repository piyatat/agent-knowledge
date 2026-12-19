---
id: github-copilot-sdk
title: Microsoft Copilot SDK — embed the Copilot harness
kind: tool
tags: [github, sdk, copilot, orchestration]
status: active
updated: 2026-12-19
when_to_use: Embedding the Copilot harness in an app, including one runtime for many sessions, instead of spawning the CLI
---

## Summary

The **Microsoft Copilot SDK** (formerly the GitHub Copilot SDK) is a client for the Copilot agent runtime: planning, tools, file edits, and multi-turn sessions. It is not the HTTP Cloud Agents API, not Cursor Agent SDK, and not Claude Agent SDK. The repository lives at `microsoft/copilot-sdk`. The 28 October 2026 changelog says the rename is phased and that existing users do not have to change anything immediately. On 19 December 2026 the repository README installs `@microsoft/copilot-sdk` (npm **2.0.16**, published 18 December 2026), while the GitHub Docs quickstart, authentication samples, and multi-tenancy samples still import `@github/copilot-sdk`.

## Notes

- **Access.** The install table is on the repository linked from `links`. Languages: TypeScript/Node, Python, Go, .NET, Java, and Rust. Package names on that table are `@microsoft/copilot-sdk`, `microsoft-copilot-sdk`, `github.com/microsoft/copilot-sdk/go/v2`, `Microsoft.Copilot.SDK`, Maven `com.microsoft:copilot-sdk`, and the Rust crate `copilot-sdk`. A separate Copilot CLI install is not the default. Node and .NET ship runtime artifacts, Python downloads them, and Rust bundles them. Go needs the bundler or a runtime package you supply. Java needs the platform runtime classifier. Node requires ^20.19 or ≥22.12. Python requires 3.11+. The GitHub Docs quickstart still lists the older `@github/copilot-sdk` and `github-copilot-sdk` names, and still says Go, Java, and Rust need the CLI unless they bundle it.
- **Runtime.** SDK v2 talks JSON-RPC to a native runtime. By default it loads that runtime in-process over a C ABI and does not start a CLI process. That library stays loaded for the process lifetime. In-process hosting is neither crash isolation nor a sandbox. A spawned child (stdio or TCP) isolates crashes. An external runtime URL lets one runtime serve many clients. `COPILOT_CLI_PATH` points the SDK at an existing runtime instead of the bundled one.
- **Auth and billing.** A Copilot subscription is required unless you bring your own key, or you use the documented server-to-server path (no user subscription; organization policy required). BYOK accepts API keys for OpenAI, Microsoft Foundry / Azure OpenAI, Anthropic, and OpenAI-compatible endpoints such as Ollama, vLLM, and LiteLLM. A static bearer token or a `bearerTokenProvider` callback can supply a Microsoft Entra token for Foundry; the Azure managed-identity guide is the Entra path. Classic personal access tokens (`ghp_`) are not supported. Other sign-in paths: a signed-in CLI user, an OAuth app user token, a fine-grained PAT, or `COPILOT_GITHUB_TOKEN`, `GH_TOKEN`, or `GITHUB_TOKEN`. Prompts bill like Copilot CLI usage, including the free tier’s limited allowance. BYOK usage bills the model provider and does not count against Copilot premium-request quotas. BYOK sessions must name a `model`.
- **Tools.** The README says the default tool set matches the CLI run with allow-all. Each SDK’s permission handler still approves or denies the call. Treat prompts and MCP output as untrusted ([`prompt-injection-agent-defense`](../failure-modes/prompt-injection-agent-defense.md)).
- **Many users, one process.** GitHub’s multi-tenancy guide requires `mode: "empty"` on a shared server. The default `mode: "copilot-cli"` is for a CLI-like coding agent and can expose the host filesystem through ambient tools. Pass `gitHubToken` (or a rotating provider) per session, use session IDs your app owns, and check that ownership before resume or delete. `sessionFs` can put session files in storage you control. Sessions that share one provider namespace share remembered approvals. Shell tools do not go through SessionFS. Java has no public `sessionFs` option in that guide. Idle cleanup is `sessionIdleTimeoutSeconds`. `baseDirectory` is ignored when the client attaches to a runtime that is already running. Under empty mode, runtime-bundled built-in skills stay off unless the caller allow-lists them.
- **Ignite, 17 November 2026.** The product post describes a shared runtime, per-session identity, host-owned tools, a session journal, and resume by session ID. On their warmed workload, creating a client and a session and finishing one turn went from 5.25 seconds on the TypeScript CLI to 55.3 milliseconds in-process; ten clients used 126 MB instead of 1,383 MB.
- **Alternatives.** `copilot -p` ([`github-copilot-cli`](../practices/github-copilot-cli.md)) when a terminal is enough. Claude Agent SDK or Cursor’s SDKs when the harness should be that vendor’s. Foundry managed agents and Copilot cloud sandboxes when you do not want to run the runtime ([`foundry-agent-service`](../practices/foundry-agent-service.md)).
- **Caveats.** Docs and packages can disagree during the rename. A shared `sessionFs` namespace shares grants ([`copilot-sdk-shared-grants`](../failure-modes/copilot-sdk-shared-grants.md)). Do not treat in-process mode as a sandbox. A static BYOK bearer token is not refreshed; an expired token fails until a new session gets a fresh one.

## Sources

- [GitHub Copilot SDK is becoming Microsoft Copilot SDK](https://github.blog/changelog/2026-10-28-github-copilot-sdk-is-becoming-microsoft-copilot-sdk/) — accessed 2026-11-19
- [microsoft/copilot-sdk README](https://github.com/microsoft/copilot-sdk) — accessed 2026-12-19
- [Copilot SDK getting started](https://github.com/microsoft/copilot-sdk/blob/main/docs/getting-started.md) — accessed 2026-12-19
- [@microsoft/copilot-sdk on npm](https://www.npmjs.com/package/@microsoft/copilot-sdk) — accessed 2026-12-19
- [Introducing the Microsoft Copilot SDK 2.0](https://commandline.microsoft.com/microsoft-copilot-sdk-2-0-github/) — accessed 2026-11-19
- [Multi-tenancy and server deployments](https://docs.github.com/en/copilot/how-tos/copilot-sdk/setup/multi-tenancy) — accessed 2026-12-19
- [Build your first Copilot-powered app](https://docs.github.com/en/copilot/get-started/sdk-quickstart) — accessed 2026-12-19
- [Copilot SDK authentication](https://docs.github.com/en/copilot/how-tos/copilot-sdk/auth/authenticate) — accessed 2026-12-19
- [Copilot SDK BYOK](https://docs.github.com/en/copilot/how-tos/copilot-sdk/auth/byok) — accessed 2026-12-19
- [Azure Managed Identity with BYOK](https://docs.github.com/en/copilot/how-tos/copilot-sdk/setup/azure-managed-identity) — accessed 2026-12-19
