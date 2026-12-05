---
id: azure-functions-timeout-and-grant
title: An Azure Function stopped near 230 seconds, or the free grant was the Flex one
tags: [azure, functions, billing, mcp, timeout]
kind: knowledge
status: active
updated: 2026-12-05
when_to_use: An HTTP function died near 230 seconds, a move to Flex cut the free grant, or the MCP webhook no longer requires a key
---

## Summary

Raising `functionTimeout` does not extend an HTTP response past **230 seconds**. Moving off Linux Consumption before September 2028 also swaps the **1 million** execution grant for Flex’s **250,000**. A function app that is itself an MCP server returns 401 without its system key, unless someone set the webhook to Anonymous.

## Notes

- Consumption timeout defaults to 5 minutes and cannot exceed 10. Flex defaults to 30 minutes and does not document a maximum execution timeout, but the scale-in grace is 60 minutes. The HTTP limit is 230 seconds on every plan, including Flex and Premium, because of the Azure load balancer idle timeout. Longer work has to return first and finish elsewhere. The language worker has 60 seconds to start. Flex host startup has 30 seconds. Neither is configurable.
- Consumption’s monthly grant is 1 million executions and 400,000 GB-seconds per subscription. Flex on-demand is 250,000 executions and 100,000 GB-seconds. The pricing footnotes limit those grants to paid consumption subscriptions. Always Ready baseline and execution on Flex are not in the grant. The default storage account is billed on its own. The product page’s “up to 1,000,000 executions” line does not describe Flex.
- A new Azure free account includes $200 for 30 days and then disables services unless it moves to pay-as-you-go. That is a different meter from the Functions grant. The pricing example’s $17.6 for 1.1 million GB-seconds is the only dollar total the pricing page printed; the rate cells were placeholders.
- Linux Consumption retires in September 2028. The product page says to migrate to Flex Consumption.
- The MCP extension’s hosted endpoint requires the `mcp_extension` system key. `Anonymous` in `extensions.mcp.system.webhookAuthorizationLevel` removes it. The SSE route still exists and needs queue permissions on the host storage account. Streamable HTTP does not use that queue. Turning off `encryptClientState` is documented for debugging and is not recommended for production.

## Sources

- [Azure Functions scale and hosting](https://learn.microsoft.com/en-us/azure/azure-functions/functions-scale) — accessed 2026-12-05
- [Azure Functions pricing](https://azure.microsoft.com/en-us/pricing/details/functions/) — accessed 2026-12-05
- [Flex Consumption plan](https://learn.microsoft.com/en-us/azure/azure-functions/flex-consumption-plan) — accessed 2026-12-05
- [Azure Functions](https://azure.microsoft.com/en-us/products/functions) — accessed 2026-12-05
- [Create your Azure account](https://azure.microsoft.com/en-us/pricing/purchase-options/azure-account) — accessed 2026-12-05
- [MCP bindings for Azure Functions](https://learn.microsoft.com/en-us/azure/azure-functions/functions-bindings-mcp) — accessed 2026-12-05
