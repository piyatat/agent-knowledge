---
id: dbt-model-cap-and-queued-runs
title: A dbt run was canceled after the model cap, or it waited behind another job
tags: [dbt, billing, scheduler, models]
kind: knowledge
status: active
updated: 2026-12-11
when_to_use: A dbt platform job was canceled after the monthly model allowance, or a deployment run sat in queue while CI kept starting
---

## Summary

On the dbt platform ([`dbt-platform`](../practices/dbt-platform.md)), Developer accounts stop running jobs after 3,000 successful models in a calendar month. Models that built before a job failed still count, and CI counts too. Developer and Starter deployment runs also wait for a free run slot and will not overlap another run of the same job.

## Notes

- **The cap.** Developer includes 3,000 successful models a month and then cancels later runs until the month resets or the account upgrades. Starter includes 15,000 and bills the extra on the next invoice instead of canceling. Unused models do not roll over. Studio IDE builds, tests, seeds, ephemeral models, and snapshots are outside the count. A job that fails after some models succeed still consumes those successes. A green IDE session can hide that the deployment cap is already spent.
- **The queue.** A deployment run starts only when a run slot is free and that same job is not already running. CI jobs do not take a slot and do not block production, so CI can look healthy while production jobs pile up. Merge jobs do take a slot, and extra queued merge runs of the same job are canceled in favor of the newest. A cron schedule shorter than the job's runtime is over-scheduled: older queued runs of that job are canceled, except API-triggered ones.
- **Deactivated jobs.** One hundred failed runs in a row deactivates a deploy or CI job. Scheduled triggers stop until the job is saved after a fix or someone clicks Run now. An account with no activity for 90 days is warned; seven more days deactivates its jobs until someone signs in again and waits, or edits and saves the job.

## Sources

- [Plans and billing](https://docs.getdbt.com/docs/platform/billing/plans-and-billing) — accessed 2026-12-11
- [How does dbt pricing work?](https://docs.getdbt.com/docs/platform/billing/how-pricing-works) — accessed 2026-12-11
- [Job scheduler](https://docs.getdbt.com/docs/deploy/job-scheduler) — accessed 2026-12-11
- [dbt pricing](https://www.getdbt.com/pricing) — accessed 2026-12-11
