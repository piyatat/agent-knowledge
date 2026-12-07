---
id: deno-deploy-sunset
title: Deno Deploy shuts down in April 2027
kind: knowledge
tags: [deno, hosting, sunset, cloudflare]
status: active
updated: 2026-12-07
when_to_use: Starting a new app on Deno Deploy, or planning a move before the service shuts down in April 2027
---

## Summary

Deno Deploy ([`deno-deploy`](../practices/deno-deploy.md)) is still up, and the vendor has already dated the end. The docs and the product page say the service sunsets in April 2027. Existing apps keep running until then. A new project that needs a host after that month should not depend on this dashboard.

## Notes

- **Two clocks, one month.** On 9 October 2026 Deno said Deploy would operate for six months and then shut down, with migration support for paying customers moving to Cloudflare Workers ([`cloudflare-workers`](../practices/cloudflare-workers.md)). The Deploy docs (last updated 12 November 2026) and deno.com/deploy name April 2027 and do not publish a day inside that month. Treat April 2027 as the deadline the docs state, not a day you can calculate more finely than the vendor did.
- **The runtime is a different promise.** The same announcement says Deno will ship monthly bug-fix and security releases for another year and then stop developing the runtime. The runtime stays open source. That year is not the Deploy shutdown. An app can outlive the hosting product only if someone else runs it.
- **JSR is not Deploy.** The announcement says JSR continues, with its infrastructure moving to Cloudflare. A package on JSR is not evidence that the Deploy app will stay up.
- **Self-host is a different product.** The Deploy marketing page describes `deployd` for running on your own machines. That does not extend the managed service past the sunset month.

## Sources

- [About Deno Deploy](https://docs.deno.com/deploy/) — accessed 2026-12-07
- [Deno Deploy](https://deno.com/deploy) — accessed 2026-12-07
- [Deno is joining Cloudflare](https://deno.com/blog/cloudflare) — accessed 2026-12-07
