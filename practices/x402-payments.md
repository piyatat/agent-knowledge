---
id: x402-payments
title: x402 — HTTP 402 payments for agents
kind: protocol
tags: [x402, payments, http, mcp]
status: active
updated: 2026-12-13
when_to_use: Letting an agent pay for an HTTP, MCP, or A2A resource with x402 v2, where a browser cannot read the 402 unless the server exposes the payment headers
---

## Summary

**x402** (protocol **version 2**) is an open payment flow for clients, including agents. A resource server answers an unpaid request with a payment-required signal; the client retries with a signed payload; a **facilitator** verifies and settles. The core messages are independent of transport. HTTP, MCP, and A2A are transport mappings, not different protocols. The canonical spec is in the x402 Foundation repository. Coinbase's copy says it is a development fork. It does not replace API keys for private APIs that are not for sale, and it is not A2A task delegation ([`agent-to-agent-a2a-protocol`](../practices/agent-to-agent-a2a-protocol.md)).

## Notes

- **HTTP shape.** An unpaid response is **HTTP 402** with a base64 `PaymentRequired` object in the **`PAYMENT-REQUIRED`** header (`x402Version` **must be 2**). The retry sends **`PAYMENT-SIGNATURE`**. A successful response can include **`PAYMENT-RESPONSE`** with settlement details. v1 names were `X-PAYMENT` and `X-PAYMENT-RESPONSE`. Network ids are CAIP-2 (`eip155:84532`), not the v1 strings such as `base-sepolia`. The same objects are what an MCP or A2A binding has to carry; only the envelope changes.
- **Browser clients.** None of the three v2 headers is CORS-safelisted. The HTTP transport says a cross-origin page cannot read `PAYMENT-REQUIRED` or `PAYMENT-RESPONSE` unless the 402 lists them in `Access-Control-Expose-Headers`, and cannot send `PAYMENT-SIGNATURE` unless the preflight allows it. A `*` value does not cover them on a credentialed request. The preflight itself must not require payment. A client that reports an empty challenge, or a network error with no status, can be this CORS gap; an unpaid `curl` still succeeds.
- **Roles.** The resource server prices the work, the client signs, and the facilitator exposes **`/verify`** (read-only) and **`/settle`** (commits payment state). `/settle` may run more than once for one payment when the scheme escrows and then charges. `upfront` and `escrow` omit `/verify`.
- **Schemes and flow.** Documented schemes include `exact`, `upto`, `batch-settlement`, and `auth-capture`. **`authorization`** verifies, runs the resource, then settles. **`upfront`** and **`escrow`** commit funds before the handler. If a resource offers both, clients **SHOULD prefer `authorization`**. Clients **MUST NOT** build a payment for a `paymentFlow` they do not recognize. The exact EVM payload includes a **32-byte nonce** so a captured signature is not replayed as a second payment.
- **Where to read the spec.** Use `specs/x402-specification-v2.md` and `specs/transports-v2/http.md` in `x402-foundation/x402`. The neutral docs site is `docs.x402.org`. Confirm which tree an SDK vendor tracks before pinning a commit.
- **Alternatives.** A normal API key or OAuth token when the service bills on an account instead of per request. An agent wallet product when you need budgets and allowlists the spec leaves as implementation-specific.
- **Caveats.** The spec does not cap spend. An agent that auto-signs every 402 will pay whatever `accepts[]` asked. Facilitator trust matters: a verify that your code skips, or a facilitator you do not mean to use, settles value you cannot pull back from the ledger. Do not log `PAYMENT-SIGNATURE`. Match `invalidReason` or `errorReason` codes, not the free-form message text.

## Sources

- [x402 protocol specification v2](https://github.com/x402-foundation/x402/blob/main/specs/x402-specification-v2.md) — accessed 2026-12-13
- [HTTP transport v2](https://github.com/x402-foundation/x402/blob/main/specs/transports-v2/http.md) — accessed 2026-12-13
- [x402 Foundation repository](https://github.com/x402-foundation/x402/) — accessed 2026-12-13
- [Welcome to x402](https://docs.x402.org/) — accessed 2026-12-13
- [Migration guide v1 to v2](https://docs.x402.org/guides/migration-v1-to-v2) — accessed 2026-12-13
