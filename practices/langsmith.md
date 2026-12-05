---
id: langsmith
title: LangSmith — traces, retention, and evals
tags: [langsmith, observability, tracing, evals]
kind: service
status: active
updated: 2026-12-05
when_to_use: Tracing LangSmith runs, where a Developer org with no card returns 429 after 5,000 traces in a month
---

## Summary

**LangSmith** is LangChain’s tracing and eval product. Sign-up is the LangSmith app at `https://smith.langchain.com/` (no card). It is not LangSmith Agent Server ([`langsmith-agent-server`](../practices/langsmith-agent-server.md)), which hosts the agent, and not Langfuse ([`langfuse`](../practices/langfuse.md)). Base traces on Cloud are kept **14 days**. A Developer organization with no payment method is refused at **5,000 traces** in the calendar month ([`langsmith-trace-tier-and-cap`](../failure-modes/langsmith-trace-tier-and-cap.md)).

## Notes

- **Plans.** Developer is $0 and one seat, with 5,000 base traces a month included, then pay-as-you-go once a card is on file. Plus is $39 per seat per month, unlimited seats, and 10,000 base traces included. Enterprise is custom (self-hosted and hybrid). Seats bill on the 1st, or prorated when added mid-month, with no credit when a seat is removed. Traces bill monthly in arrears. One LangChain Standard Unit is $1. The plan cards do not print a single dollar rate per trace; the calculator is an estimate. The pricing FAQ says LangSmith does not train on traces.
- **Retention.** Cloud: base 14 days, extended 180 days (Enterprise can choose shorter extended periods down to 30). BYOC defaults are 14 and 400 days; a workspace extended choice overrides the data-plane default. Self-hosted Helm defaults are the same 14 and 400. The tier is set per agent environment, not per agent. Changing it affects new traces only. Cloud traces ingested before 14 September 2026 keep the retention they had. After the period, inputs and outputs are deleted; some metadata can be kept for analytics and billing. Monitoring graphs can still use metadata after a base trace is gone. A dataset copy of inputs and outputs is kept indefinitely.
- **Keys.** Personal access tokens inherit the user. Service keys are workspace or organization scoped. Tracing keys (`lsv2_tr_`) may only submit traces (`runs:create`, `projects:create`); they cannot read traces. The secret is shown once. Deactivating a personal token can take up to a minute because auth is cached. Default API host is `https://api.smith.langchain.com` (GCP US). EU, APAC, AWS US, and Azure US have their own hosts. A key that spans workspaces needs `LANGSMITH_WORKSPACE_ID`.
- **What else shares the org.** Agent Server, Fleet, Engine, and Sandboxes are separate meters on the same pricing page. Fleet on Developer includes 7 LSUs and then pauses new Fleet runs. That pause is not the trace cap. SDK package names are `langsmith` (Python and TypeScript); the create-account page is the install reference.

## Sources

- [LangSmith plans and pricing](https://www.langchain.com/pricing) — accessed 2026-12-05
- [Usage and billing](https://docs.langchain.com/langsmith/usage-and-billing) — accessed 2026-12-05
- [Manage billing](https://docs.langchain.com/langsmith/billing) — accessed 2026-12-05
- [Create an account and API key](https://docs.langchain.com/langsmith/create-account-api-key) — accessed 2026-12-05
- [Account](https://docs.langchain.com/langsmith/admin) — accessed 2026-12-05
- [LangSmith sign-up](https://smith.langchain.com/) — accessed 2026-12-05
