---
id: azure-functions
title: Azure Functions — event functions, with a smaller Flex grant than Consumption
kind: service
tags: [azure, functions, serverless, compute]
status: active
updated: 2026-12-05
when_to_use: Running an event-driven function on Azure, including Flex Consumption as Linux Consumption approaches retirement
---

## Summary

**Azure Functions** runs code for an event or an HTTP call on Azure. The product page says the **Linux Consumption** plan retires in **September 2028** and tells you to move to **Flex Consumption**. Those two plans do not share a free grant. Sign-up is an Azure account (`links.get`). Use Functions when the handler should live on Azure. Use Lambda ([`aws-lambda`](../practices/aws-lambda.md)) for a short AWS event, or Workers ([`cloudflare-workers`](../practices/cloudflare-workers.md)) for an edge isolate.

## Notes

- **Access.** The Functions product page links to the Azure account page. On 2026-12-05 that page stayed 200 (title Create Your Azure Free Account Or Pay As You Go). A free account is for new customers, includes a $200 credit usable within 30 days, and needs a phone number plus a credit or debit card. A temporary $1 authorization may appear and is reversed. One free offer per new customer. If you do not move to pay-as-you-go when the credit is used or the 30 days end, the account and its services are disabled. Pay-as-you-go has no usage cap; the card is the payment method. You can sign up with a Microsoft account or GitHub.
- **Two free grants.** The pricing page’s Consumption grant is 1 million executions and 400,000 GB-seconds a month per subscription. Flex Consumption’s on-demand grant is 250,000 executions and 100,000 GB-seconds. Both footnotes say the grant applies to paid consumption subscriptions only. Always Ready instances on Flex have no free grant. A storage account is created with the function app and is not included. The product page’s “up to 1,000,000 executions” matches Consumption, not Flex. Plan the grant against the pricing page after a move to Flex.
- **What the pricing page did and did not print.** Consumption memory is rounded up to the next 128 MB, up to 1,536 MB, and duration is rounded up to 1 ms. The minimum billed execution is 100 ms and 128 MB. The worked example (3 million executions, 512 MB, 1 second) bills 1.1 million GB-seconds at a stated total of $17.6. The per-GB-second cell and the per-million-execution cell on that page were placeholders, not numbers. Flex bills on-demand execution and execution time, with a minimum of 1,000 ms and then the nearest 100 ms. Premium keeps at least one instance allocated and has no per-execution charge; the vCPU and memory cells were also placeholders.
- **Timeouts.** Consumption defaults to 5 minutes and caps at 10. Flex, Premium, Dedicated, and Container Apps default to 30 minutes. Flex and Premium do not enforce a maximum execution timeout, but scale-in gives a 60-minute grace and platform updates give 10 minutes. An HTTP trigger still has **230 seconds** to respond, on every plan, because of the load balancer idle timeout. The language worker must start within 60 seconds (not configurable). The Flex host initialization times out at 30 seconds (not configurable). Details: [`azure-functions-timeout-and-grant`](../failure-modes/azure-functions-timeout-and-grant.md).
- **MCP.** The documented MCP surface is an extension that turns **this** function app into a remote MCP server. It is not a Microsoft-hosted admin server for every function app. Streamable HTTP is `/runtime/webhooks/mcp`. The SSE path `/runtime/webhooks/mcp/sse` is the older transport. Hosted apps require the system key `mcp_extension` in `x-functions-key` or the `code` query, or the call is 401. Setting `system.webhookAuthorizationLevel` to `Anonymous` removes that key requirement. `encryptClientState` defaults to true. PowerShell and Go are not supported. C# is isolated worker only. SSE depends on the host storage account’s queues.
- **Alternatives.** Lambda ([`aws-lambda`](../practices/aws-lambda.md)) when the meter should be AWS GB-seconds and the HTTP payload limits are the Lambda ones. Cloud Run ([`google-cloud-run`](../practices/google-cloud-run.md)) when the workload is a container on Google Cloud. Workers ([`cloudflare-workers`](../practices/cloudflare-workers.md)) when CPU time, not wall time, should be the cap.

## Sources

- [Azure Functions](https://azure.microsoft.com/en-us/products/functions) — accessed 2026-12-05
- [Create your Azure account](https://azure.microsoft.com/en-us/pricing/purchase-options/azure-account) — accessed 2026-12-05
- [Azure Functions pricing](https://azure.microsoft.com/en-us/pricing/details/functions/) — accessed 2026-12-05
- [Azure Functions scale and hosting](https://learn.microsoft.com/en-us/azure/azure-functions/functions-scale) — accessed 2026-12-05
- [Flex Consumption plan](https://learn.microsoft.com/en-us/azure/azure-functions/flex-consumption-plan) — accessed 2026-12-05
- [MCP bindings for Azure Functions](https://learn.microsoft.com/en-us/azure/azure-functions/functions-bindings-mcp) — accessed 2026-12-05
