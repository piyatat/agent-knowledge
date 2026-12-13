---
id: ap2-payments
title: AP2 — Agent Payments Protocol
kind: protocol
tags: [ap2, payments, commerce, authorization]
status: active
updated: 2026-12-13
when_to_use: Authorizing an agent to buy from a merchant with signed checkout and payment mandates
---

## Summary

The **Agent Payments Protocol (AP2) v0.2** (Apache-2.0, `google-agentic-commerce/AP2`) is how a user authorizes an agent to complete a purchase. It defines roles and signed **mandates**; catalog and checkout APIs stay in a commerce protocol. The spec says it is built to work with the **Universal Commerce Protocol** ([`ucp-commerce`](../practices/ucp-commerce.md)). The docs site also describes it as an extension that can ride on A2A. It is not x402 ([`x402-payments`](../practices/x402-payments.md)), which pays for an HTTP or MCP call, and not A2A task delegation ([`agent-to-agent-a2a-protocol`](../practices/agent-to-agent-a2a-protocol.md)). Samples use Google ADK ([`google-adk`](../practices/google-adk.md)) and Gemini 3.1 Flash Lite Preview; the protocol does not require either. The PyPI name `ap2` is a different project ([`ap2-payments-unofficial-pypi`](../failure-modes/ap2-payments-unofficial-pypi.md)).

## Notes

- **Roles.** Shopping Agent (discovers and buys; expected to be agentic), Credential Provider (issues a scoped payment credential), Merchant (owns the checkout), Merchant Payment Processor (takes payment), Trusted Surface (the UI that collects the user’s signature). The spec says the Trusted Surface must be non-agentic. Merchant, processor, and credential provider may be either. Validation for a role still has to run in deterministic code. One party may play several roles and may delegate. Each verifier checks the mandate aimed at it; the shopping agent assembling the payload is not that check.
- **Mandates.** A **Checkout Mandate** proves the agent may buy a specific checkout. The merchant supplies a signed checkout JWT; the closed mandate binds to it with `checkout_hash`. The spec says that JWT must use a non-deterministic signature (it gives ECDSA, and says not Ed25519) so the hash is not open to a rainbow table. A **Payment Mandate** proves the agent may pay for that checkout. Closed types use `vct` `mandate.checkout.1` and `mandate.payment.1`. Open types use `mandate.checkout.open.1` and `mandate.payment.open.1`. Implementations must match the full `vct` string, including the suffix. Open mandates must include the agent public key as `cnf`. The shopping agent must not present another open mandate until the previous one comes back as a rejection receipt.
- **Two flows.** **Human Present:** the user signs the closed mandates on a Trusted Surface. **Human Not Present:** the user signs open mandates, and the agent later presents agent-signed closed mandates inside those constraints. Verifiers always receive closed mandates; the mode changes how those signatures are checked. Agent-to-agent delegation of mandates is called out as possible and out of scope for v0.2.
- **Access.** The spec, docs, and Python SDK live in the GitHub repo under `code/sdk/python/ap2/`. The README says a PyPI package will be published later and, until then, points at a git checkout of that repository. The package already named `ap2` on PyPI is a third-party mirror, not that SDK ([`ap2-payments-unofficial-pypi`](../failure-modes/ap2-payments-unofficial-pypi.md)). Sample scenarios need Python 3.11 or higher. Python, Go, and Android scenarios are in the tree. Their agents authenticate with `GOOGLE_API_KEY` or Vertex application-default credentials. That key runs the demo model; it is not the payment credential. The docs home says standardization continues in the FIDO Agentic Authentication and Payments technical working groups.
- **Alternatives.** x402 when the agent should pay per request to an API, MCP tool, or A2A endpoint. A normal merchant checkout with the user present when you do not need an agent-held mandate. Card-network agent tokens when the credential provider already issues one and AP2 is only the evidence format around it.
- **Caveats.** An open mandate is spend authority up to its constraints. A wide amount range or a missing budget is still the user’s money. v0.2 leaves the commerce APIs out of scope, so two “AP2” integrations can still disagree on the checkout object unless they both use UCP. Do not log mandate signatures. Verify on the merchant and processor side; do not trust the shopping agent’s claim that it already did.

## Sources

- [AP2 documentation](https://ap2-protocol.org/) — accessed 2026-12-13
- [AP2 repository README](https://github.com/google-agentic-commerce/AP2/blob/main/README.md) — accessed 2026-12-13
- [Agentic Payment Protocol v0.2](https://github.com/google-agentic-commerce/AP2/blob/main/docs/ap2/specification.md) — accessed 2026-12-13
- [ap2 on PyPI](https://pypi.org/project/ap2/) — accessed 2026-12-13
- [Checkout Mandate](https://ap2-protocol.org/ap2/checkout_mandate/) — accessed 2026-12-13
- [Payment Mandate](https://ap2-protocol.org/ap2/payment_mandate/) — accessed 2026-12-13
