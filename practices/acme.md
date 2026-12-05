---
id: acme
title: ACME — automated TLS certificate issuance
kind: protocol
tags: [acme, tls, certificates, lets-encrypt]
status: active
updated: 2026-12-04
when_to_use: Issuing or renewing a TLS certificate for a public hostname without a manual CA dashboard
---

## Summary

**ACME** (RFC 8555) is the protocol a client uses to prove it controls a hostname or IP address and to receive a TLS certificate. Let’s Encrypt is the public CA most agents will call. Its production directory is `https://acme-v02.api.letsencrypt.org/directory`. Staging is a different directory and a different account, and its certificates are not publicly trusted. Renew through ACME Renewal Information when the client supports it. Rate limits and the move away from 90-day certificates are in [`acme-letsencrypt-rate-limit`](../failure-modes/acme-letsencrypt-rate-limit.md).

## Notes

- **What the exchange is.** The client registers an account key, creates an order for one or more identifiers, completes a challenge, finalizes the order, and downloads the certificate. Common challenges are `http-01` (a file under `/.well-known/acme-challenge/` on port 80), `dns-01` (a TXT record), and `tls-alpn-01`. Let’s Encrypt does not publish the IP ranges of its ACME service or of its validators, and both change. The client needs outbound port 443. `http-01` needs inbound port 80. Authoritative DNS needs inbound port 53 on TCP and UDP.
- **Let’s Encrypt specifics.** Getting started is `links.home`. The spec is `links.docs`. Production and staging accounts are not interchangeable. Staging’s directory is `https://acme-staging-v02.api.letsencrypt.org/directory`. Staging roots are untrusted; do not install them in a trust store used for ordinary browsing. A certificate can hold up to 100 identifiers, depending on the profile. Account keys and certificate keys may be RSA 2048, 3072, or 4096, or ECDSA P-256 or P-384, and the same key cannot be both. Do not pin an intermediate: follow the ACME `Link: rel="up"` header, because intermediates change. The subscriber is whoever holds the certificate private key. A hosting provider issuing for names it controls does not need each customer to accept the subscriber agreement.
- **Renewal.** Check ACME Renewal Information at least twice a day and renew when it says so. As a backstop, the integration guide says to renew when one third of the lifetime is left (halfway, if the certificate is shorter than 10 days). That guide, last updated 23 June 2025, still describes Let’s Encrypt certificates as 90 days, which means renewing about 30 days before expiry. A 24 February 2026 post says the default lifetime will move from 90 days to 64 and then to 45 over the following two years. Clients that honor renewal info follow that schedule without a rate-limit change. Store the certificate and key and reuse them. Issuing again on every container start is how a fleet hits the duplicate-identifier limit ([`acme-letsencrypt-rate-limit`](../failure-modes/acme-letsencrypt-rate-limit.md)).
- **Alternatives.** A cloud load balancer’s managed certificate when you do not want to run a client. A commercial CA when the certificate must come from a different trust program. Pebble, Let’s Encrypt’s small local ACME server, when tests must not call the public staging API. Staging itself cannot fake a successful DNS or HTTP challenge.

## Sources

- [RFC 8555](https://datatracker.ietf.org/doc/html/rfc8555) — accessed 2026-12-04
- [Let’s Encrypt getting started](https://letsencrypt.org/getting-started/) — accessed 2026-12-04
- [Staging environment](https://letsencrypt.org/docs/staging-environment/) — accessed 2026-12-04
- [Integration guide](https://letsencrypt.org/docs/integration-guide/) — accessed 2026-12-04
- [Shorter certificate lifetimes and rate limits](https://letsencrypt.org/2026/02/24/rate-limits-45-day-certs) — accessed 2026-12-04
- [Rate limits](https://letsencrypt.org/docs/rate-limits/) — accessed 2026-12-04
