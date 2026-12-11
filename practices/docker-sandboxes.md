---
id: docker-sandboxes
title: Docker Sandboxes — sbx microVMs for coding agents
tags: [docker, sandbox, agents, isolation]
kind: tool
status: active
updated: 2026-12-11
when_to_use: Running a coding agent in a local or cloud Docker microVM, where the project directory is mounted read-write unless clone mode is on
---

## Summary

**Docker Sandboxes** run a coding agent in a microVM, locally or on Docker-managed cloud compute, through the `sbx` CLI. The CLI and local compute are free, including commercial use. Cloud compute is pay-as-you-go. Model-provider charges are separate. An organization policy for network, filesystem, and MCP on local sandboxes is a separate paid subscription. `sbx` does not need Docker Desktop or Docker Engine. That gateway for catalog MCP servers is Docker MCP Toolkit ([`docker-mcp-toolkit`](../practices/docker-mcp-toolkit.md)). A hosted VM you pause from an SDK is E2B ([`e2b-sandboxes`](../practices/e2b-sandboxes.md)). The default workspace is the host directory, mounted read-write ([`docker-sandboxes-host-workspace`](../failure-modes/docker-sandboxes-host-workspace.md)).

## Notes

- **Where to get it.** The install page is `links.get`. It names packages for macOS, Windows, and Ubuntu, and a convenience script for Ubuntu. This note does not repeat those commands. Local sandboxes need a hypervisor: macOS Sonoma 14 or later on Apple silicon, Windows 11 with Windows Hypervisor Platform, or Ubuntu 24.04 or later with KVM and the user in the `kvm` group. A local sandbox inside a VM needs nested virtualization. Cloud sandboxes do not. The guides’ cloud workflows need `sbx` 0.45.0 or later. Sign-in opens a browser for Docker OAuth. A headless runner uses a personal access token, documented on the same site.
- **What a run shares.** `sbx run` from a project directory, with no workspace path, mounts that directory read-write. The host path is the same absolute path inside the sandbox. Direct mode is the default: edits show up in the host working tree immediately. Clone mode, chosen when the sandbox is created, gives the agent a private clone instead. An extra workspace can be mounted read-only. A mountless sandbox has no host bind; Docker’s templates start in `/home/agent/workspace`, and those files disappear when the sandbox is removed.
- **What stays inside.** The agent gets its own filesystem, Docker daemon, and network. Packages, images, and containers it creates stay in the sandbox. Stopping keeps them. Removing the sandbox deletes them and does not revert files already written to a direct-mode workspace. The same workspace path reconnects to the existing sandbox rather than creating another one. Local and cloud sandboxes have separate credentials, network policies, and lifecycle controls.
- **Network.** If no policy is set, an interactive first run asks for a preset. Balanced permits common development services and blocks other destinations until you approve them. Locked Down needs an allow rule from you or a kit. Built-in agent kits can add rules for their model providers.
- **Agent login.** The local get-started walkthrough launches Claude. A Claude subscription on Max, Team, or Enterprise can sign in inside the sandbox; that page says the session token stays on the host and is not stored in the sandbox. An API key is stored with the secret command on the same page. The agents guide lists the other supported agents.

## Sources

- [Docker Sandboxes](https://docs.docker.com/ai/sandboxes/) — accessed 2026-12-11
- [Install Docker Sandboxes](https://docs.docker.com/ai/sandboxes/install) — accessed 2026-12-11
- [Get started with local Docker Sandboxes](https://docs.docker.com/ai/sandboxes/get-started/) — accessed 2026-12-11
- [Usage](https://docs.docker.com/ai/sandboxes/usage/) — accessed 2026-12-11
- [Get Docker](https://docs.docker.com/get-docker/) — accessed 2026-12-11
