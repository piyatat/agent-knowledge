---
id: gemini-platform-express-and-endpoint
title: A Gemini platform call used the wrong host, or express mode already ended
kind: knowledge
tags: [gemini, google-cloud, billing, quota]
status: active
updated: 2026-12-08
when_to_use: A Gemini call on Google Cloud was rejected, express mode stopped being free, or the model was missing from the express list
---

## Summary

An AI Studio key talks to `generativelanguage.googleapis.com`. The Gemini platform talks to `aiplatform.googleapis.com`, and the path changes when you leave express mode. Express mode is a 90-day preview for a new Gmail account, not the Cloud Free Program. Read Gemini platform ([`gemini-platform-models`](../practices/gemini-platform-models.md)) before an agent copies a sample URL.

## Notes

- **The host is the product.** The migration table lists `generativelanguage.googleapis.com` for the Developer API and `aiplatform.googleapis.com` for the platform. A key minted in AI Studio does not authenticate the platform host. Platform auth for a full project is a service account. Express mode is the exception that still uses an API key, and only on the global platform host with no project id in the path.
- **Express mode ends.** New Cloud users on `@gmail.com` get up to 90 days without a card, inside the express quotas. An account that already has Cloud, or that turns billing on, loses that window and pays for use. The path is pre-GA and is not part of the Cloud Free Program. Upgrading replaces the key-only URL with `LOCATION-aiplatform.googleapis.com` plus a project and location. A client that keeps the express URL after that upgrade is calling the old shape.
- **The sample model is not the table.** The express availability table caps the Gemini 2.5 rows at 10 requests per minute and marks the listed Gemini 3 rows Dynamic. The same page’s code sample asks for `gemini-3.8-flash`, which the table does not list. Live model ids on that page are explicitly unsupported in express mode. Treat the table as the allowlist.
- **A region in the hostname is not residency.** The locations page says endpoints do not guarantee data residency or in-region processing. Multi-region `us` and `eu` hosts are a separate hostname (`aiplatform.us.rep.googleapis.com`, `aiplatform.eu.rep.googleapis.com`). Pick those from the residency docs, not by assuming a regional model host stays in that region.

## Sources

- [Gemini API versus the Gemini platform](https://docs.cloud.google.com/gemini/platform/models/migrate/migrate-google-ai) — accessed 2026-12-08
- [Express mode overview](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/start/express-mode/overview) — accessed 2026-12-08
- [Locations](https://docs.cloud.google.com/gemini-enterprise-agent-platform/resources/locations) — accessed 2026-12-08
