---
id: cloudflare-sandboxes-inactivity-stop
title: A Cloudflare sandbox stopped while its command was still running
tags: [cloudflare, sandbox, timeout, billing]
kind: knowledge
status: active
updated: 2026-12-09
when_to_use: A Cloudflare sandbox lost its files or dev server while a build was still running, or an idle instance kept a memory and disk bill
---

## Summary

Cloudflare Sandboxes ([`cloudflare-sandboxes`](../practices/cloudflare-sandboxes.md)) keep an instance alive from the Durable Object, not from processes inside the container. After the object goes inactive, the instance runs only for `setInactivityTimeout()`, at most 6 hours. With no timeout, Cloudflare stops it shortly after. A build, test, or agent task inside the instance does not reset that clock. While the instance is up, provisioned memory and disk are billed even if the CPU is idle.

## Notes

- **What counts.** The Durable Object is active while it handles a request, runs an alarm, streams a response, or holds a WebSocket it accepted. A browser terminal does that. Code inside the Linux instance does not. An alarm that checks the work more often than the timeout is the documented way to keep a long command alive.
- **The timeout is easy to lose.** A Durable Object that restarts, including after a deploy, comes back without an inactivity timeout, so the instance stops shortly after the object goes inactive again. The lifetime page says to set the timeout after start and again in the constructor when an instance is already running. A deploy does not cancel a busy instance, and it does not apply a new image until the instance is destroyed and started again.
- **How it stops.** When the timeout ends, processes get SIGTERM and the instance stops shortly after, whether or not they exit. `destroy()` stops it at once. The main process exiting also stops the instance, and every command started in it ends too. Cloudflare does not promise that an instance runs for a fixed time, and it does not wake the Durable Object to report the stop.
- **What the bill is.** Memory and disk follow the instance type for the whole time the instance runs. A timeout long enough to cover an hour of waiting pays for that hour. After the instance stops, that container bill stops. Files you still need have to be in a snapshot or an R2 bucket before the stop. A snapshot does not keep the running dev server.

## Sources

- [Sandbox lifetime](https://developers.cloudflare.com/sandbox/concepts/lifetime/) — accessed 2026-12-09
- [Containers pricing](https://developers.cloudflare.com/containers/platform/pricing/) — accessed 2026-12-09
- [Sandboxes](https://developers.cloudflare.com/sandbox/) — accessed 2026-12-09
