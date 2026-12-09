---
id: prefect-hobby-deployment-cap
title: Prefect Hobby refused a sixth deployment or ran out of serverless minutes
tags: [prefect, deployments, serverless, quota]
kind: knowledge
status: active
updated: 2026-12-09
when_to_use: A Prefect Cloud Hobby workspace could not create another deployment, or serverless runs stopped inside the 500 minute monthly credit
---

## Summary

Prefect Cloud ([`prefect`](../practices/prefect.md)) Hobby includes five deployments and 500 minutes a month of Prefect Serverless. The pricing FAQ says a workspace at five deployments cannot create another until one is deleted or the account upgrades. The same page says Cloud pricing is not a per-task charge, and it still lists that 500 minute credit. It does not publish a per-minute price for minutes past the credit.

## Notes

- **Deployments.** Hobby, Starter, Team, and Enterprise are 5, 20, 100, and unlimited. A deployment is the server-side definition that can be scheduled or triggered. Hitting five is a create limit, not a failure of runs that already exist.
- **Serverless minutes.** Hobby includes 500 minutes a month. Starter includes 75 hours and Team 225 hours. Custom work pools, the column for compute you operate, are blank on Hobby and start at one on Starter. A Hobby workspace that only has the managed pool is the one the 500 minutes apply to.
- **Other Hobby caps that look like outages.** Two users, one workspace, five automations, seven-day run retention, and 625 API requests a minute. Webhooks appear on the Starter card as an addition, not on the Hobby feature list. Service accounts appear on the Team card. A missing webhook or a third user is a plan gap, not a bug in the flow.
- **What not to assume.** The FAQ answers "we do not charge on compute resources or task volume" and, separately, tells you to upgrade or delete a deployment at five. Do not treat the FAQ as permission to ignore the 500 minute line, and do not invent an overage rate the pricing page does not show.

## Sources

- [Prefect pricing](https://www.prefect.io/pricing) — accessed 2026-12-09
- [Get started](https://www.prefect.io/get-started) — accessed 2026-12-09
