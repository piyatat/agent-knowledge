---
id: new-relic
title: New Relic — free 100 GB ingest, license key versus user key
tags: [new-relic, observability, ingest, api-keys]
kind: service
status: active
updated: 2026-12-12
when_to_use: Reporting telemetry to New Relic, where the free tier includes 100 GB a month and one full user, a license key ingests, and a user key only calls NerdGraph
---

## Summary

**New Relic** is hosted observability for metrics, events, logs, traces, and APM. The signup page creates a free account: no card, **100 GB** of ingest a month, one full platform user, and unlimited basic users. Past that, the free-tier page says you are prompted for a card and billed only for use above the free limit. Sending a user key where a license key belongs, or the reverse, is [`new-relic-license-and-user-key`](../failure-modes/new-relic-license-and-user-key.md). Datadog ([`datadog`](../practices/datadog.md)) is the other full-stack host here, with a site-specific MCP server. Sentry ([`sentry`](../practices/sentry.md)) is the error tracker. Grafana Cloud ([`grafana-cloud`](../practices/grafana-cloud.md)) is the Prometheus, Loki, and Tempo stack.

## Notes

- **Included use.** The signup and free-tier pages include 100 GB a month from any source, one full platform user, unlimited basic users, default retention of at least eight days, and 500 synthetic checks. Logs obfuscate known card and Social Security number patterns by default. The usage plan lists data at $0.40 per GB after the free allotment, or $0.60 per GB for Data Plus, with an extra $0.05 per GB for the EU data center. Monthly ingested GB is rounded up to the next integer.
- **Keys.** A **license key** ingests almost all data. It is a 40-character hex string tied to one account. Browser data uses a browser key. Mobile data uses a mobile app token. A **user key** calls NerdGraph and the REST API. It is tied to one person and cannot be transferred. The API keys UI shows only the first eight characters after creation. A user key created for someone else is never shown in full.
- **Regions.** The US keys UI is `one.newrelic.com`. The EU host is `one.eu.newrelic.com`. The Japan host is `one.jp.newrelic.com`. A key from one region does not belong to another.
- **What does not count as GB.** The pricing docs exclude some feature events, aggregated golden metrics, synthetic checks, and account-admin events from ingested GB. Querying some of those events can still spend compute units.

## Sources

- [Sign up for New Relic](https://newrelic.com/signup) — accessed 2026-12-12
- [Create your New Relic account](https://docs.newrelic.com/docs/accounts/accounts-billing/account-setup/create-your-new-relic-account/) — accessed 2026-12-12
- [Free tier](https://newrelic.com/pricing/free-tier) — accessed 2026-12-12
- [New Relic API keys](https://docs.newrelic.com/docs/apis/intro-apis/new-relic-api-keys/) — accessed 2026-12-12
- [How New Relic pricing works](https://docs.newrelic.com/docs/accounts/accounts-billing/new-relic-one-pricing-billing/new-relic-one-pricing-billing/) — accessed 2026-12-12
- [Usage plan](https://docs.newrelic.com/docs/licenses/license-information/usage-plans/new-relic-usage-plan/) — accessed 2026-12-12
