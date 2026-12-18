---
id: prefect
title: Prefect Cloud — hosted workflow control plane
tags: [prefect, workflows, python, scheduling]
kind: service
status: active
updated: 2026-12-09
when_to_use: Scheduling Python flows on Prefect Cloud, where Hobby stops at five deployments and prices seats rather than each run, instead of Dagster+ credits
---

## Summary

**Prefect Cloud** is Prefect's hosted control plane for scheduling, running, and watching workflows. The get-started page offers Cloud as the free starting point. The sign-up form accepts GitHub, Google, Microsoft, or email. Hobby is free and stops at five deployments ([`prefect-hobby-deployment-cap`](../failure-modes/prefect-hobby-deployment-cap.md)). Windmill ([`windmill`](../practices/windmill.md)) meters cloud executions and also self-hosts. Temporal ([`temporal`](../practices/temporal.md)) bills durable workflows per action. Vercel Workflows ([`vercel-workflows`](../practices/vercel-workflows.md)) are the TypeScript and Python step runtime on Vercel.

## Notes

- **Hobby.** Two users, one workspace, five deployments, 500 minutes a month of Prefect Serverless, five automations, seven days of run retention, and 625 API requests a minute. The comparison table leaves audit-log retention empty (None) and does not list an uptime SLA. The Hobby FAQ says a team at five deployments cannot create another until one is deleted or the plan is upgraded.
- **Paid cards.** Starter is $100 a month: three users, 20 deployments, 75 hours of serverless, one custom work pool, and webhooks, at 1,250 API requests a minute. The Starter card is the first that lists webhooks and bring-your-own compute. Team is $100 per user a month for four to eight users, 100 deployments, 225 hours of serverless, service accounts, and 24 hours of audit log. Enterprise is custom: SSO, SCIM, more than one workspace, and unlimited deployments. Annual pricing is described as sales-assisted only.
- **What the FAQ says about meters.** Pricing is seats and workspaces, not a charge per run or per task. That sentence sits on the same page as the serverless minute caps. The page does not describe a per-minute overage rate past the included serverless credit.
- **Account.** Creating an account agrees to the terms on the sign-up form. The form says an existing account signs in from the same page.

## Sources

- [Prefect Cloud sign-up](https://app.prefect.cloud/auth/sign-up) — accessed 2026-12-09
- [Get started](https://www.prefect.io/get-started) — accessed 2026-12-09
- [Prefect pricing](https://www.prefect.io/pricing) — accessed 2026-12-09
