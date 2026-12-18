---
id: windmill
title: Windmill — scripts, flows, and agents on cloud or your own host
tags: [windmill, workflows, scripts, agents]
kind: service
status: active
updated: 2026-12-09
when_to_use: Running TypeScript, Python, or Go scripts and flows on Windmill, where each worker runs one job and Cloud Community stops at 1,000 executions, instead of an n8n canvas
---

## Summary

**Windmill** is an open-source engine for scripts, flows, and UIs in TypeScript, Python, Go, and other languages. Windmill Cloud starts without a card on the Community plan at 1,000 executions a month. The same product self-hosts, and self-hosted executions are unlimited. Each worker runs one job at a time ([`windmill-execution-cap-and-single-job`](../failure-modes/windmill-execution-cap-and-single-job.md)). n8n ([`n8n`](../practices/n8n.md)) is the visual workflow with a hosted trial. Temporal ([`temporal`](../practices/temporal.md)) is the durable workflow billed per action.

## Notes

- **Cloud.** The getting-started page points at the Cloud App for signup with GitHub, GitLab, Google, or Microsoft. No card is required for the Community plan, which includes 1,000 executions a month. Cloud is hosted in the US. A dedicated EU instance is a Cloud Enterprise offer. Opening the Cloud App loads an application shell rather than a static form. Free-tier workspaces cannot create workspace forks. A fork on a paid plan draws executions from the parent workspace's pool.
- **What you create.** The workspace home lists scripts, flows (branches, loops, approvals, retries), full-code apps, an AI agent with instructions and tools, workflow-as-code, and data pipelines marked alpha. The low-code app builder is marked legacy. The header also exposes a Hub of shared projects and a control for CLI and MCP access. This note does not repeat deploy commands.
- **Workers.** A worker runs one script at a time and uses the CPU and memory assigned to it. Sizes on the workers page are small (1 GB), standard (2 GB), and large (above 2 GB). More parallel jobs means more workers. Concurrency limits, which queue or fail a run when a key is full, are a cloud-plans and self-hosted Enterprise feature. Self-hosted Community edition does not include that limit feature, and its executions are not metered.
- **Peers.** Inngest ([`inngest`](../practices/inngest.md)) or Trigger.dev ([`trigger-dev`](../practices/trigger-dev.md)) when the workflow is application code with a hosted retry log. n8n when the authoring surface should be a node canvas.

## Sources

- [Getting started with Windmill](https://www.windmill.dev/docs/getting_started/how_to_use_windmill) — accessed 2026-12-09
- [Windmill Cloud](https://app.windmill.dev/) — accessed 2026-12-09
- [Workers and worker groups](https://www.windmill.dev/docs/core_concepts/worker_groups) — accessed 2026-12-09
- [Plans and how to upgrade](https://www.windmill.dev/docs/enterprise/plans_details) — accessed 2026-12-09
- [Concurrency limits](https://www.windmill.dev/docs/core_concepts/concurrency_limits) — accessed 2026-12-09
