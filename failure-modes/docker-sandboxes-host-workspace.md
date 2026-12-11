---
id: docker-sandboxes-host-workspace
title: A Docker Sandbox wrote the host tree, or the next run reused that sandbox
tags: [docker, sandbox, workspace, isolation]
kind: knowledge
status: active
updated: 2026-12-11
when_to_use: A Docker Sandbox agent edited the host working tree, or a later run reconnected to the same sandbox and its installed packages
---

## Summary

Docker Sandboxes ([`docker-sandboxes`](../practices/docker-sandboxes.md)) isolate the agent’s filesystem, Docker daemon, and network inside a microVM. They do not, by default, isolate the project. Direct mode mounts the host directory read-write at the same path, and a later `sbx run` on that path reconnects to the sandbox that already has the agent’s packages and images.

## Notes

- **The workspace is the host.** The get-started page says the workspace is the one part of the machine the agent can see, and that a run from a project directory with no path mounts that directory read-write. Edits appear in the working tree as they are written. Review them as a normal Git diff. Removing the sandbox does not undo those files.
- **Reconnect is the same sandbox.** The usage page says sandboxes persist after the agent exits, and running the same workspace path again reconnects instead of creating another sandbox. Packages and images survive a stop. A second task on that path inherits the first task’s installed tools and any network allows already saved for that sandbox.
- **A private tree is a create-time choice.** Clone mode gives the agent its own clone. It is fixed when the sandbox is created. Switching an existing sandbox means removing it and creating it again with clone mode. A mountless sandbox has no host bind; files in the template workspace are deleted only when the sandbox is removed.
- **Network is a separate switch.** Balanced, the preset the first interactive run offers, already permits common development services. Locked Down does not. A workspace that is private does not by itself block those destinations.

## Sources

- [Get started with local Docker Sandboxes](https://docs.docker.com/ai/sandboxes/get-started/) — accessed 2026-12-11
- [Usage](https://docs.docker.com/ai/sandboxes/usage/) — accessed 2026-12-11
- [Docker Sandboxes](https://docs.docker.com/ai/sandboxes/) — accessed 2026-12-11
