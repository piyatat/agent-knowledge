---
id: cloudflare-sandboxes
title: Cloudflare Sandboxes — Linux containers from a Worker
tags: [cloudflare, sandbox, containers, isolation]
kind: service
status: active
updated: 2026-12-09
when_to_use: Running agent or user code in a Cloudflare container, where work inside the instance does not keep it alive and an idle instance is still billed
---

## Summary

**Cloudflare Sandboxes** run untrusted or generated code in a Linux container that a Worker starts from a Durable Object. The current surface is a container you start yourself. `@cloudflare/sandbox` 0.x is a different library for existing apps; new work follows the Sandboxes docs, not the 0.x getting-started page. The product is on the Workers Paid plan. A command that is still running inside the instance does not count as activity, so the instance can stop underneath it ([`cloudflare-sandboxes-inactivity-stop`](../failure-modes/cloudflare-sandboxes-inactivity-stop.md)). E2B ([`e2b-sandboxes`](../practices/e2b-sandboxes.md)), Modal ([`modal-sandboxes`](../practices/modal-sandboxes.md)), and Vercel Sandbox ([`vercel-sandbox`](../practices/vercel-sandbox.md)) are other isolated compute hosts.

## Notes

- **Account.** The sign-up page is the Cloudflare dashboard. Sandboxes are listed as available on Workers Paid. Containers pricing includes that plan at $5 per month, with 25 GiB-hours of memory, 375 vCPU-minutes, and 200 GB-hours of disk, then per-second rates. There is no Free column for container memory, CPU, or disk.
- **What runs.** A Durable Object reached by name starts a container instance: its own kernel, processes, and disk. The same name reaches the same Durable Object. The object's storage outlives the instance. The next start creates a new instance. The stock Debian image's default command exits immediately, so the examples keep a process in the foreground or run a server as the main process. Outbound internet is a start option; the Linux getting-started example turns it off.
- **Bill.** Memory and disk are billed from the instance type you provision (lite through standard-4), whether or not the CPU is busy. CPU is billed on active use. Charges start when a request reaches the container or it is started, and stop when the instance sleeps. Egress to R2 is billed at the container egress rates. Each container has a Durable Object, and Worker requests are billed as well.
- **Files after a stop.** A snapshot, in public beta with no general-availability price yet, saves the writable root filesystem. It does not save memory, processes, `/run`, or mounted filesystems. A restored instance runs its entrypoint again. Snapshots expire 30 days after creation or last restore. An R2 mount outlives every instance and is not part of the snapshot.

## Sources

- [Cloudflare sign-up](https://dash.cloudflare.com/sign-up) — accessed 2026-12-09
- [Sandboxes](https://developers.cloudflare.com/sandbox/) — accessed 2026-12-09
- [Sandbox lifetime](https://developers.cloudflare.com/sandbox/concepts/lifetime/) — accessed 2026-12-09
- [Containers pricing](https://developers.cloudflare.com/containers/platform/pricing/) — accessed 2026-12-09
