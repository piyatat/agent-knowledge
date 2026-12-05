---
id: acme-letsencrypt-rate-limit
title: Let’s Encrypt refused a new certificate, or a renewal was not exempt
kind: knowledge
tags: [acme, tls, lets-encrypt, rate-limit]
status: active
updated: 2026-12-04
when_to_use: An ACME order failed with a rate-limit error, a duplicate hostname set was refused, or staging certificates were trusted by mistake
---

## Summary

Let’s Encrypt limits new ACME orders with a token bucket. Revoking a certificate does not refill the bucket. Renewals that use ACME Renewal Information skip every issuance limit. A renewal that only repeats the same names still counts against the five-certificate exact-set limit. Test against staging, and do not put staging roots in a normal trust store ([`acme`](../practices/acme.md)).

## Notes

- **New issuance.** Up to 300 new orders per account every 3 hours (one order refills every 36 seconds). Up to 50 certificates per registered domain, IPv4 address, or IPv6 /64 every 7 days, counted across every account (one certificate refills every 202 minutes). Up to 5 certificates for the exact same set of identifiers every 7 days, also global, with no override (one refill every 34 hours). Up to 10 new accounts per IPv4 address every 3 hours, and 500 per IPv6 /48, with no override. Five failed authorizations per identifier per account per hour block new orders for that identifier until the bucket refills (one every 12 minutes). A separate consecutive-failure counter can pause issuance for that identifier; a successful authorization resets it, and the error links to a self-service unpause. Overall per-IP caps return HTTP 503 with `Retry-After`. A rate-limit error names the limit that resets furthest ahead and includes `Retry-After`. There is no manual reset. Adding a name changes the exact set, so it is a new issuance and counts against the account and registered-domain limits.
- **Renewals are not all exempt.** An order that uses renewal info, includes at least one identifier from the certificate it replaces, and replaces a certificate that has not already been replaced that way, skips every rate limit. An older client that only repeats the same names (ignoring case and order) skips the per-account and per-registered-domain limits and still counts against the exact-set limit and against authorization failures. Reinstalling a client, or issuing inside each new container with no stored certificate, is the usual way to spend the five-certificate set. One account for many names is what Let’s Encrypt can raise later; many accounts cannot be adjusted as a group. Overrides, when they exist, take weeks and are not a way to clear a limit you just hit.
- **Staging is not production and not a CI fake.** Staging uses higher issuance numbers (1,500 orders per account per 3 hours, 30,000 certificates per registered domain per second, 30,000 per exact set per week, 200 authorization failures per identifier per hour) but a tighter `/acme/new-order` cap of 20 requests per second. Accounts do not carry over from production. Staging certificates chain to untrusted roots. Let’s Encrypt says not to add those roots to a trust store used for browsing. Staging also cannot pretend a challenge succeeded, so CI that needs a fake CA should use a local server rather than the public staging directory.

## Sources

- [Rate limits](https://letsencrypt.org/docs/rate-limits/) — accessed 2026-12-04
- [Staging environment](https://letsencrypt.org/docs/staging-environment/) — accessed 2026-12-04
- [Integration guide](https://letsencrypt.org/docs/integration-guide/) — accessed 2026-12-04
- [Shorter certificate lifetimes and rate limits](https://letsencrypt.org/2026/02/24/rate-limits-45-day-certs) — accessed 2026-12-04
