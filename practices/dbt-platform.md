---
id: dbt-platform
title: dbt platform — hosted model runs, seat plans, and a monthly model cap
tags: [dbt, warehouse, orchestration, billing]
kind: service
status: active
updated: 2026-12-11
when_to_use: Scheduling warehouse models on the dbt platform, where the free Developer plan cancels runs after 3,000 successful models a month and a busy deployment job waits for a run slot
---

## Summary

The **dbt platform** (dbt Cloud) schedules dbt jobs against a warehouse you already run. Developer is free: one Developer seat, one project, and 3,000 successful models a month. Past that cap, later runs are canceled until the next calendar month or an upgrade. Starter is $100 per user each month: five Developer seats, one project, 15,000 successful models, and 5,000 queried metrics. Developer and Starter do not add projects or run slots; the scheduler page points that at Enterprise. A successful model counts even when the job later fails. Builds in the Studio IDE do not count. The cap and the queue are [`dbt-model-cap-and-queued-runs`](../failure-modes/dbt-model-cap-and-queued-runs.md).

## Notes

- **Where to get it.** Sign up at `links.get`. The signup page says solo accounts stay free, and a new team account includes a 14-day Starter trial for up to five collaborators. The pricing page is `links.home`. Included model counts can differ from the public page if the account's original terms say so.
- **What a successful model is.** A model that builds successfully in a deployment environment through the scheduler, a pull-request CI job, or the API. If a 100-model job fails after 51 models build, those 51 count. Tests, seeds, ephemeral models, and snapshots do not. A dynamic table counts when it is created, then not again unless dbt's configuration for it changes. With dbt State on, a reused or cloned model does not count as a successful model; it is billed separately as a daily active target table. Studio IDE builds do not count, so a green local run is not evidence the monthly cap is untouched.
- **Plans.** Developer overage cancels runs; the rest of the account stays usable and work is not deleted. Starter seats are billed up front. Seats added mid-month are prorated. Seats removed mid-month are not refunded. Starter usage over 15,000 models is billed on the next invoice at the pricing-page rates, and unused included models do not roll over. Enterprise is annual, with usage beyond the commit billed in arrears. Accounts on the old seat plan from before 11 August 2023 keep unlimited models subject to reasonable use.
- **Scheduler.** A deployment run waits when every run slot is busy, or when that same job is already running. CI runs do not take a run slot and can run in parallel with each other. A merge job does take a slot; if several are queued, dbt keeps the newest and cancels the others. A cron job that runs longer than its interval is over-scheduled: the scheduler cancels older queued runs of that job so only one waits. API-triggered jobs are not canceled that way. One hundred consecutive failing runs deactivates a deploy or CI job until someone saves a fix or clicks Run now. Ninety days without account activity warns the owner; seven days later, jobs deactivate until someone signs in again or edits the job.
- **Alternatives.** Dagster+ ([`dagster-plus`](../practices/dagster-plus.md)) when the schedule is Python assets rather than dbt models. Snowflake ([`snowflake`](../practices/snowflake.md)), BigQuery ([`google-bigquery`](../practices/google-bigquery.md)), or Databricks ([`databricks`](../practices/databricks.md)) are the warehouses the jobs land in, not the scheduler. DuckDB ([`duckdb`](../practices/duckdb.md)) when the transform should run in-process instead of on a hosted job.

## Sources

- [Sign up for dbt](https://www.getdbt.com/signup) — accessed 2026-12-11
- [dbt pricing](https://www.getdbt.com/pricing) — accessed 2026-12-11
- [Plans and billing](https://docs.getdbt.com/docs/platform/billing/plans-and-billing) — accessed 2026-12-11
- [How does dbt pricing work?](https://docs.getdbt.com/docs/platform/billing/how-pricing-works) — accessed 2026-12-11
- [Job scheduler](https://docs.getdbt.com/docs/deploy/job-scheduler) — accessed 2026-12-11
