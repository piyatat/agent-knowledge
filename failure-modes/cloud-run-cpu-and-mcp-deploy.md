---
id: cloud-run-cpu-and-mcp-deploy
title: Cloud Run stalled between requests, or MCP deployed a service
kind: knowledge
tags: [gcp, cloud-run, serverless, mcp, billing]
status: active
updated: 2026-12-05
when_to_use: A Cloud Run handler stopped after the response, a request returned 504 or 5xx, or an agent deployed a service
---

## Summary

On the default request-based bill, Cloud Run gives a service CPU only while a request is in progress, so work started after the response stalls. A 504 closes the client connection and leaves the container running. The product page’s free-tier table does not match the request-based rows on the pricing page. The remote MCP server can deploy a service when the token has the modify scope ([`google-cloud-run`](../practices/google-cloud-run.md)).

## Notes

- **CPU is off between requests.** Request-based billing, the default, allocates CPU only during request processing. Background threads, OpenTelemetry exporters, and framework schedulers do not run after the handler returns. Instance-based billing keeps CPU for the life of the instance and needs at least 512 MiB. The container contract says minimum instances that must run code while idle have to use instance-based billing. The pricing page still has an idle rate for a request-based minimum instance, and that idle time does not include CPU. An idle instance that is not a minimum instance is not billed, and it is not kept for more than 15 minutes.
- **504 is not a stop.** The timeout defaults to 300 seconds and can be raised to 3,600. At the limit Cloud Run returns HTTP 504 and closes the connection. The container can keep working on the aborted request and collide with the next one. Pub/Sub push and Eventarc wait at most 10 minutes. Cloud Scheduler’s HTTP target defaults to 3 minutes. Cloud Tasks defaults to 10 minutes. Those callers top out at 30 minutes even when the service timeout is an hour. A client that reconnects starts a new request and is not pinned to the same instance.
- **The free-tier numbers depend on the page.** The product page hero says two million requests free and $300 in new-customer credits. Its price table prints $0.000018 per vCPU-second, 240,000 vCPU-seconds, and 450,000 GiB-seconds, which are the instance-based figures. The pricing page’s request-based free tier is 180,000 vCPU-seconds, 360,000 GiB-seconds, and 2 million requests, then $0.000024 per active vCPU-second and $0.40 per million requests. Plan against the pricing page for the mode the service actually uses. A spend cap pauses the product: services return 5xx until the next billing cycle or until someone lifts the cap. A VPC connector is a Compute Engine VM and is outside that cap.
- **Size and concurrency.** An HTTP/1 request larger than 32 MiB fails. HTTP/2 has no request-size limit on the quotas page. A non-streamed HTTP/1 response is also 32 MiB. Concurrency defaults to 80 at 1 vCPU or more, and the CPU page forces concurrency to 1 below 1 vCPU. Setting a fractional CPU on a service that expects parallel requests serializes them.
- **MCP deploys.** `https://run.googleapis.com/mcp` lists `deploy_service_from_image`, `deploy_service_from_archive`, and `deploy_service_from_file_contents` next to the read tools. The modify scope is `https://www.googleapis.com/auth/run`. The readonly scope is `https://www.googleapis.com/auth/run.readonly`. `tools/list` itself needs no credential, so a client can show deploy tools before a call is authorized. An archive deploy skips the build: compiled binaries or installed libraries have to already be inside the `.tar.gz`, which is capped at 250 MiB. Inline source is capped at 50 MiB and is meant for Python or Node source that already contains its dependencies. A regional endpoint is Preview. Model Armor, when enforcement is on for Google MCP servers, can block a tool call, and with logging on it records the whole payload.

## Sources

- [Cloud Run](https://cloud.google.com/run) — accessed 2026-12-05
- [Cloud Run pricing](https://cloud.google.com/run/pricing) — accessed 2026-12-05
- [Billing settings](https://docs.cloud.google.com/run/docs/configuring/billing-settings) — accessed 2026-12-05
- [Container runtime contract](https://docs.cloud.google.com/run/docs/container-contract) — accessed 2026-12-05
- [Request timeout](https://docs.cloud.google.com/run/docs/configuring/request-timeout) — accessed 2026-12-05
- [Cloud Run quotas](https://docs.cloud.google.com/run/quotas) — accessed 2026-12-05
- [Configure CPU limits](https://docs.cloud.google.com/run/docs/configuring/services/cpu) — accessed 2026-12-05
- [Use the Cloud Run MCP server](https://docs.cloud.google.com/run/docs/use-cloud-run-mcp) — accessed 2026-12-05
- [Cloud Run MCP reference](https://docs.cloud.google.com/run/docs/reference/mcp) — accessed 2026-12-05
