---
id: cloudflare-workflows
title: Cloudflare Workflows — durable steps on Workers
kind: service
tags: [cloudflare, durability, orchestration, workflows]
status: active
updated: 2026-12-19
when_to_use: Checkpointing Worker steps on Cloudflare Workflows, where Free CPU is 10 ms per step and a wait timeout fails the instance, instead of Vercel Workflows
---

## Summary

**Cloudflare Workflows** runs a `WorkflowEntrypoint` on Workers. Each `step.do` persists its result and retries on failure. `step.sleep`, `step.sleepUntil`, and `step.waitForEvent` pause without holding a request open. This is the Workers primitive, separate from Cloudflare Agents ([`cloudflare-agents`](../practices/cloudflare-agents.md)) and from AI Gateway ([`cloudflare-ai-gateway`](../practices/cloudflare-ai-gateway.md)). Vercel documents a migration from this API onto Vercel Workflows ([`vercel-workflows`](../practices/vercel-workflows.md)). Workflows cannot be deployed to Workers for Platforms namespaces.

## Notes

- **Access.** Included on Workers Free and Workers Paid. The getting-started guide linked from the docs is the setup page. New projects can use the Cloudflare CLI (`cf`); an existing project keeps Wrangler. You declare a Workflow class and start instances from a Worker, Wrangler, `cf`, or the HTTP API. Instances can be paused, resumed, and terminated. A Workflow `schedules` cron creates a new instance on each match; the event then carries `event.schedule`.
- **Auth.** The binding uses the Worker’s own credentials. The HTTP API uses the account’s Cloudflare API token. Event delivery is `instance.sendEvent` or the Events HTTP endpoint. `waitForEvent` matches on `type` (up to 100 characters; letters, digits, `-`, and `_`). A `.` in the type is rejected as `workflow.invalid_event_type`. An event sent before the matching wait is buffered until that step runs.
- **Pricing (pricing page, 2026-12-19).** CPU time and requests follow Workers. Steps and storage are extra. The page still says step and storage billing starts **2026-08-10**, and that Cloudflare will not bill those two before the date in the billing changelog. Free: 100,000 requests/day shared with Workers, 10 ms CPU per invocation, 1 GB-month storage, 3,000 steps/day. Paid: 10 million requests included then $0.30 per extra million; 30 million CPU-ms included then $0.02 per extra million; 1 GB-month included then $0.20 per GB-month; 500,000 steps included then $0.80 per extra 100,000. Sleep, idle I/O, and waiting do not consume CPU. Retries and rollback handlers are not counted as steps. Storage includes running, errored, sleeping, and completed instances. Free plan storage that hits the cap throws on the next persist.
- **Limits (limits page).** Free CPU is 10 ms per step, which is too small for a model call. Paid default is 30 seconds of CPU, configurable to 5 minutes via `limits.cpu_ms` (or `worker.limits.cpuMs` in `cloudflare.config.ts`). Wall clock per step is unlimited. Non-stream step results and event payloads cap at 1 MiB. A JavaScript step can return a `ReadableStream<Uint8Array>`; streamed output still counts toward instance storage. Persisted state: 100 MB (Free) or 1 GB (Paid). Steps per instance: 1,024 (Free) or 10,000 (Paid), configurable to 25,000. `step.sleep` and `step.sleepUntil` do not count toward that step cap. Sleep can last up to 365 days. Concurrency: 100 (Free) or 50,000 (Paid) per account. Instances in `waiting` or `paused` do not hold a concurrency slot. A short wait can stay `running` and keep the slot. Creation rate: 100/s (Free); on Paid, 300/s per account and 100/s per workflow. Queued instances: 100,000 (Free) or 2,000,000 (Paid). Completed state is kept 3 days (Free) or 7 days (Paid), configurable up to 30 days on Paid. Some Paid workflows created before the default changed still default to 30 days. Retries per step cap at 10,000. On Paid, a cron-created instance can run up to one hour per firing without using a concurrency slot.
- **Alternatives.** Vercel Workflows when the app already deploys on Vercel. Cloudflare Agents when you want the Agents SDK’s SQLite session rather than a step class. Temporal or Restate when the workers are yours ([`durable-agent-workflows`](../practices/durable-agent-workflows.md)). Apache Airflow ([`apache-airflow`](../practices/apache-airflow.md)) when the scheduler should live on machines you run.
- **Caveats.** A `waitForEvent` timeout fails the instance unless you catch it ([`cloudflare-workflow-event-timeout`](../failure-modes/cloudflare-workflow-event-timeout.md)). A 1 MiB step result will not hold a large model trace. Free-plan CPU will not finish an inference call inside `step.do`. A per-workflow concurrency limit queues extra instances; deploying without that setting removes the limit.

## Sources

- [Cloudflare Workflows](https://developers.cloudflare.com/workflows/) — accessed 2026-12-19
- [Getting started](https://developers.cloudflare.com/workflows/get-started/guide/) — accessed 2026-12-19
- [Workers API](https://developers.cloudflare.com/workflows/build/workers-api/) — accessed 2026-12-19
- [Events and parameters](https://developers.cloudflare.com/workflows/build/events-and-parameters/) — accessed 2026-12-19
- [Limits](https://developers.cloudflare.com/workflows/reference/limits/) — accessed 2026-12-19
- [Pricing](https://developers.cloudflare.com/workflows/reference/pricing/) — accessed 2026-12-19
- [Concurrency limits](https://developers.cloudflare.com/workflows/build/concurrency-limits/) — accessed 2026-12-19
- [Cloudflare sign up](https://dash.cloudflare.com/sign-up) — accessed 2026-12-19
