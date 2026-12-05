---
id: langsmith-trace-tier-and-cap
title: LangSmith traces vanished after two weeks, or ingest returned 429
tags: [langsmith, tracing, billing, retention]
kind: knowledge
status: active
updated: 2026-12-05
when_to_use: A LangSmith trace disappeared after 14 days, feedback made the bill jump, or ingest returned 429 at 5,000 traces
---

## Summary

On LangSmith Cloud a **base** trace is deleted after **14 days**. Extended retention is 180 days and costs more. A Developer organization with **no card** gets HTTP **429** at 5,000 traces in the calendar month. Adding feedback or an online evaluator can upgrade a base trace to extended without a separate confirm.

## Notes

- The usage page’s monthly unique-trace cap applies only to Developer with no payment method: 5,000 traces per calendar month (UTC). With a card, that monthly cap is not listed; excess traces are billed, and the hourly caps rise (250,000 events and 2.5 GB per hour, versus 50,000 events and 500 MB with no card). Plus is 500,000 events and 5 GB per hour. The billing page’s “rate limited to 5,000” is this no-card cap.
- Hourly event limits count a create and a later update as two events. Data limits add the size sent on each of those calls. Both windows start at the top of the UTC hour. A trace is also capped at 25,000 runs; further runs for that trace are rejected.
- Retention is chosen per environment. New environments inherit the workspace default. Changing the default does not rewrite traces already stored. An auto-upgrade can still move one trace to extended.
- Auto-upgrade raises both retention and price. API or SDK feedback extends retention only when the call sets `extend_trace_retention` (TypeScript `extendTraceRetention`). Feedback and notes sent from the LangSmith UI do not. New online evaluators and automation rules extend retention by default. A rule that matches one run upgrades the **whole** trace. A thread-level rule upgrades **every** trace in the thread. Experiments are created at extended retention. Turning the setting off does not downgrade traces already upgraded. Disabling extended retention for the workspace blocks new upgrades; feedback and evals can continue without extending.
- Hitting the extended-trace usage limit blocks new extending rules and evaluators. UI feedback, annotation queues, and rules with extension off still work. Workspace usage limits drop new traces until the next UTC month. Enforcement can let a few traces through, and a changed limit can take a minute or two to apply.
- A tracing key cannot read the run back, so a 429 or a missing trace is not visible through that key. Query v1 without a `start_time` is treated as a large window (3 requests per 10 seconds, or stricter for search). The SDK batches up to 100 runs from one session into one call, which is how it stays under the 5,000 `POST /runs*` per minute limit.

## Sources

- [Usage and billing](https://docs.langchain.com/langsmith/usage-and-billing) — accessed 2026-12-05
- [Manage billing](https://docs.langchain.com/langsmith/billing) — accessed 2026-12-05
- [LangSmith plans and pricing](https://www.langchain.com/pricing) — accessed 2026-12-05
