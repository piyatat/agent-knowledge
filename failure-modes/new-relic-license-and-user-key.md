---
id: new-relic-license-and-user-key
title: New Relic rejected a user key for ingest, or a license key stopped reporting
tags: [new-relic, api-keys, ingest, billing]
kind: knowledge
status: active
updated: 2026-12-12
when_to_use: New Relic ingest failed because a user key was sent, or reporting stopped after a license key was deactivated or the original account key was rotated
---

## Summary

New Relic ([`new-relic`](../practices/new-relic.md)) uses a license key to ingest and a user key to query. The original account license key cannot be deleted or deactivated. Deactivating any later license key stops ingest until it is turned back on. Removing the user, or deleting the account the user key was created from, disables that key.

## Notes

- **Wrong key.** A user key is for NerdGraph and the REST API. It does not ingest APM, logs, or infrastructure data. A license key does not replace a user key on those APIs. Browser and mobile agents do not use the license key either. They use a browser key and a mobile app token.
- **Original key.** Every account starts with one license key and one browser key that the API keys UI will not delete or deactivate. Replacing that original license key means asking New Relic support to regenerate it. Extra license keys can be created, deactivated, and deleted. Deactivating a license key stops data ingestion until it is activated again.
- **User keys die with the person or the source account.** Deleting the New Relic user deactivates their user keys. A user key is also bound to the account it was created from, even though it can query every account that person can access. Deleting that source account makes the key stop working. REST calls stay limited to that source account.
- **Free allotment.** The free tier includes 100 GB a month. The free-tier page says use past that prompts for a card and bills only the amount above the free limit. That is a bill, not a second key. An agent that keeps a high-cardinality log stream running will cross 100 GB without a failed request first.

## Sources

- [New Relic API keys](https://docs.newrelic.com/docs/apis/intro-apis/new-relic-api-keys/) — accessed 2026-12-12
- [Free tier](https://newrelic.com/pricing/free-tier) — accessed 2026-12-12
- [How New Relic pricing works](https://docs.newrelic.com/docs/accounts/accounts-billing/new-relic-one-pricing-billing/new-relic-one-pricing-billing/) — accessed 2026-12-12
