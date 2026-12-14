---
id: google-cloud-run
title: Google Cloud Run — scale-to-zero containers, with a remote MCP that can deploy
kind: service
tags: [gcp, cloud-run, serverless, mcp]
status: active
updated: 2026-12-05
when_to_use: Deploying a container on Cloud Run, where request-based billing supplies CPU only during a request and the timeout starts at 300 seconds
---

## Summary

**Cloud Run** runs a container, a source deploy, or a job on Google Cloud and scales it to zero. Request-based billing, the default for services, charges CPU and memory while an instance starts, handles a request, or shuts down. Instance-based billing charges the whole life of the instance and leaves CPU on between requests. The product page says new customers get $300 in credits and two million requests free a month. Sign-up is the free-trial link on that page (`links.get`). Use Cloud Run when the workload is already a container on Google Cloud. Use Lambda ([`aws-lambda`](../practices/aws-lambda.md)) for a short AWS event handler.

## Notes

- **Access.** The product page links to `links.get`. On 2026-12-05 that URL returned 302 to `accounts.cloud.google.com/signup/email` with `continueUrl` set to the same trial path and `cof=2`, and no one-time token. The form returned 200. Callers use IAM. The remote MCP guide is `links.docs`. The server does not accept API keys.
- **Two bills, and the pages disagree.** The pricing page’s request-based free tier, based on us-central1 active prices and shared across projects on one billing account, is 180,000 vCPU-seconds, 360,000 GiB-seconds, and 2 million requests a month. Active CPU is $0.000024 per vCPU-second, active memory is $0.0000025 per GiB-second, and requests are $0.40 per million. Time rounds up to 100 ms. A request that IAM rejects is not billed. Instance-based billing is $0.000018 per vCPU-second and $0.000002 per GiB-second, with a free tier of 240,000 vCPU-seconds and 450,000 GiB-seconds and no request line on that table. The product page’s price table prints those instance-based figures, while the hero text says two million requests free. Plan against the pricing page and name which billing mode the service uses. Prices vary by region. The free tier is a spend discount at tier 1 rates.
- **CPU follows the billing mode.** Request-based billing allocates CPU only while a request is in progress. Instance-based billing allocates it for the whole instance life and requires at least 512 MiB. The default is 1 vCPU and 512 MiB. Below 1 vCPU, concurrency must be 1 and billing must stay request-based. Minimum instances that should run code while idle need instance-based billing. A request-based minimum instance can still be billed at the idle rate on the pricing page ($0.0000025 per vCPU-second and per GiB-second) without receiving CPU. Idle instances that are not minimum instances are not charged. An instance that is not a minimum instance is not kept idle longer than 15 minutes.
- **Requests.** The timeout defaults to 300 seconds and can be set from 1 to 3,600. Concurrency defaults to 80 when CPU is at least 1, and to 1 when it is less. The quotas page caps a service at 1,000 concurrent requests per instance and an “Instances” resource at 80. HTTP/1 requests are 32 MiB. HTTP/2 has no request-size limit on that page. An HTTP/1 response is 32 MiB unless it is chunked or streamed. Jobs use instance-based billing. The product page says a job can run up to 24 hours.
- **MCP.** Enabling the Cloud Run Admin API enables `https://run.googleapis.com/mcp`. A regional host, `https://run.REGION.rep.googleapis.com/mcp`, is Preview. `tools/list` does not require authentication. The read scope is `https://www.googleapis.com/auth/run.readonly`. The modify scope is `https://www.googleapis.com/auth/run`. The tool list includes `get_service`, `list_services`, `deploy_service_from_image`, `deploy_service_from_archive` (archive up to 250 MiB), and `deploy_service_from_file_contents` (request up to 50 MiB). Deploying needs roles that can create a service, act as its service account, and call MCP tools. Details: [`cloud-run-cpu-and-mcp-deploy`](../failure-modes/cloud-run-cpu-and-mcp-deploy.md).
- **Spend cap.** A Cloud Billing budget spend cap covers Cloud Run in the project. At the cap, services fail with 5xx, new job tasks do not start, and in-progress tasks do not finish. The cap resets on the first day of the next billing cycle unless someone lifts it. Compute Engine bills a VPC connector, and the Cloud Run cap ignores those VMs.
- **Alternatives.** Lambda ([`aws-lambda`](../practices/aws-lambda.md)) when the handler should be an AWS function with a GB-second meter. Vercel ([`vercel`](../practices/vercel.md)) when the app is a framework deploy with preview URLs. Pub/Sub ([`google-cloud-pubsub`](../practices/google-cloud-pubsub.md)) when the work is a message fan-out rather than an HTTP service. Cloudflare Agents ([`cloudflare-agents`](../practices/cloudflare-agents.md)) when the state should live on Workers. Workers ([`cloudflare-workers`](../practices/cloudflare-workers.md)) when the workload is an edge isolate rather than a container. Azure Functions ([`azure-functions`](../practices/azure-functions.md)) when the handler should run on Azure.

## Sources

- [Cloud Run](https://cloud.google.com/run) — accessed 2026-12-05
- [Cloud Run pricing](https://cloud.google.com/run/pricing) — accessed 2026-12-05
- [Google Cloud free-trial sign-up](https://console.cloud.google.com/freetrial?redirectPath=/run) — accessed 2026-12-05
- [Use the Cloud Run MCP server](https://docs.cloud.google.com/run/docs/use-cloud-run-mcp) — accessed 2026-12-05
- [Cloud Run MCP reference](https://docs.cloud.google.com/run/docs/reference/mcp) — accessed 2026-12-05
- [Billing settings](https://docs.cloud.google.com/run/docs/configuring/billing-settings) — accessed 2026-12-05
- [Request timeout](https://docs.cloud.google.com/run/docs/configuring/request-timeout) — accessed 2026-12-05
- [Cloud Run quotas](https://docs.cloud.google.com/run/quotas) — accessed 2026-12-05
- [Container runtime contract](https://docs.cloud.google.com/run/docs/container-contract) — accessed 2026-12-05
- [Configure CPU limits](https://docs.cloud.google.com/run/docs/configuring/services/cpu) — accessed 2026-12-05
- [RevisionSpec](https://docs.cloud.google.com/run/docs/reference/rest/v1/RevisionSpec) — accessed 2026-12-05
