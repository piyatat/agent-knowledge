---
id: deno-deploy
title: Deno Deploy — hosted JS and TS, sunset April 2027
tags: [deno, hosting, serverless, sunset]
kind: service
status: active
updated: 2026-12-07
when_to_use: Hosting a JavaScript or TypeScript app on Deno Deploy while the service is still up, before the April 2027 sunset
---

## Summary

**Deno Deploy** is Deno’s hosted platform for JavaScript and TypeScript, with a dashboard at console.deno.com, GitHub deploys, preview domains, cron, and an optional self-hosted `deployd`. It is still operating. The docs and the product page say it will be sunset in April 2027. The 9 October 2026 announcement says the Deno team is joining Cloudflare, Deploy keeps running for six months and then shuts down, and paying customers get migration support onto Cloudflare Workers ([`cloudflare-workers`](../practices/cloudflare-workers.md)). Do not start a new long-lived app here ([`deno-deploy-sunset`](../failure-modes/deno-deploy-sunset.md)).

## Notes

- **Account.** The docs say to open console.deno.com, create an organization, then an application, and deploy from GitHub or the dashboard. The console sign-in page says an account is created when you sign in if you do not have one yet.
- **What the product page still lists.** Isolates on V8, GitHub deployments and pull-request previews, OpenTelemetry logs and traces, tunnels that pull production env vars into local dev, cron monitored from the dashboard, and connected databases including Deno KV. The same page offers `deployd` when you want to run the control plane on your own machines.
- **Announcement, not a day.** The 9 October 2026 post says Deploy operates for six months and then shuts down, the Deno runtime gets another year of monthly bug-fix and security releases and then Deno ends its own development (the runtime stays open source), and JSR keeps operating with its infrastructure moving to Cloudflare. The docs page, last updated 12 November 2026, and the product page name the month: April 2027. Neither page gives a calendar day.
- **Not Workers.** A Worker is the place the announcement points paying customers. Deploy’s programming model is not that binding. Plan the move before the month named on the docs, rather than treating the free tier as a permanent host.

## Sources

- [About Deno Deploy](https://docs.deno.com/deploy/) — accessed 2026-12-07
- [Deno Deploy](https://deno.com/deploy) — accessed 2026-12-07
- [Deno Deploy console](https://console.deno.com/) — accessed 2026-12-07
- [Deno is joining Cloudflare](https://deno.com/blog/cloudflare) — accessed 2026-12-07
