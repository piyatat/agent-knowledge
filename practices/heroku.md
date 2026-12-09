---
id: heroku
title: Heroku — dynos for apps, with Eco sleep and a shared hour pool
kind: service
tags: [heroku, hosting, dynos, paas]
status: active
updated: 2026-12-09
when_to_use: Deploying an app on Heroku dynos, including Eco apps that sleep when idle, instead of Railway, Render, or Fly
---

## Summary

**Heroku** is a hosted platform that runs apps in dynos. The sign-up page opened on 2026-12-09 is titled Sign up, and registration is processed by Salesforce. Deploys include Git, GitHub, Docker, and Terraform. The homepage also describes Managed Inference and Agents, hosting for MCP servers, and pgvector on Heroku Postgres. Eco is the cheap personal-app tier and is the one that sleeps. It is not Railway ([`railway`](../practices/railway.md)), Render ([`render`](../practices/render.md)), or Fly ([`fly-io`](../practices/fly-io.md)). An Eco app that goes quiet, or a whole account of Eco dynos that sleep after the hour pool is gone, is [`heroku-eco-sleep-and-hour-pool`](../failure-modes/heroku-eco-sleep-and-hour-pool.md).

## Notes

- **Eco plan.** $5 per month for 1000 dyno hours, shared by every Eco dyno on the account, including review apps, Heroku CI, and other pipeline dynos. The plan renews on the first day of the month. Subscribing after the first day still costs the full $5 and grants 1000 hours for the current month. Only personal apps can use Eco. Apps in a Heroku Team or Enterprise Team cannot. Hours do not move with an app when it is transferred; usage stays on the old account until the monthly reset. A collaborator scales the owner's pool, not their own.
- **What consumes hours.** An Eco web dyno that is awake, an Eco worker that is running, and a one-off Eco dyno (CLI or Heroku Scheduler). Sleeping web dynos do not consume hours. The billing page refreshes the remaining-hours figure daily. At 80% of the pool, Heroku emails a warning. At 100%, every Eco dyno on the account is forced to sleep for the rest of the month. Extra Eco hours cannot be purchased. The documented step up is a Basic dyno at $0.01 per hour.
- **Sleep.** An Eco web dyno with no web traffic for 30 minutes sleeps, and an Eco worker on that app sleeps with it. Traffic wakes it after a short delay if hours remain. An app that has only an Eco worker does not sleep, because nothing is there to see web requests, so it can run all month and empty the pool. Uptime monitors can keep a web dyno awake. Unsubscribing keeps the remaining hours until month end; the next month scales Eco dynos to zero unless the plan is renewed. Resubscribing in the same month keeps the previous usage and does not charge again until the next month.
- **Peers.** Railway when the agent should also drive deploys through that platform's MCP. Render when the workspace is a Render service plus its MCP. Vercel ([`vercel`](../practices/vercel.md)) when the app is already a Vercel project, including one published from v0 ([`v0-app`](../practices/v0-app.md)).

## Sources

- [Heroku](https://www.heroku.com/) — accessed 2026-12-09
- [Sign up for Heroku](https://signup.heroku.com/) — accessed 2026-12-09
- [Eco dyno hours](https://devcenter.heroku.com/articles/eco-dyno-hours) — accessed 2026-12-09
