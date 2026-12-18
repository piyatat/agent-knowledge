---
id: signoz-first-admin-and-otlp
title: The first visitor created the SigNoz admin, or OTLP accepted telemetry with no key
kind: knowledge
tags: [signoz, observability, auth, otlp]
status: active
updated: 2026-12-18
when_to_use: A stranger created the first SigNoz admin, or a self-hosted collector accepted OTLP with no ingestion key
---

## Summary

Self-hosted SigNoz ([`signoz`](../practices/signoz.md)) asks the first visitor to create the admin account. Until that account exists, whoever opens the UI first can become the admin. Community self-host also accepts OTLP with no ingestion key. The Docker example publishes the UI on 8080 and the collector on 4317 and 4318 on every interface.

## Notes

- **First visit creates the admin.** The Argo CD install guide says that opening the UI asks you to create an admin account on the first visit. Create that account before the UI is reachable from an untrusted network.
- **Root user closes the gap.** From v0.112.0, root-user environment variables create the admin at startup. The root user cannot be deleted, edited, or have its password changed from the UI. Changing those credentials means updating the environment and restarting.
- **OTLP has no ingestion key on Community.** The self-hosted ingestion page says Community Edition does not use ingestion keys. You control the pipeline. Self-Hosted Enterprise uses ingestion keys when the SigNoz gateway is deployed. An open collector port can accept telemetry from anyone who can reach it.
- **Retention and MCP.** Default retention on the Docker install page is 7 days for logs and traces and 30 days for metrics. The MCP server stays off until enabled. When it is on, it listens on port 8000 and expects a service-account API key.

## Sources

- [Deploying SigNoz with Argo CD](https://signoz.io/docs/install/argocd/) — accessed 2026-12-18
- [SigNoz root user](https://signoz.io/docs/manage/administrator-guide/configuration/root-user/) — accessed 2026-12-18
- [Install SigNoz on Docker](https://signoz.io/docs/install/docker/) — accessed 2026-12-18
- [Self-hosted ingestion](https://signoz.io/docs/ingestion/self-hosted/overview/) — accessed 2026-12-18
