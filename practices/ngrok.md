---
id: ngrok
title: ngrok — public HTTPS endpoints for a local port
kind: tool
tags: [ngrok, tunnel, webhooks, ingress]
status: active
updated: 2026-12-09
when_to_use: Exposing a local port as a public HTTPS endpoint for webhooks or a dev server, on a free ngrok dev domain rather than a deployed host
---

## Summary

**ngrok** runs a local agent that publishes a port as an HTTPS endpoint. The download page opened on 2026-12-09 is the install entry for the agent. A free account gets one stable dev domain (it does not change when the agent restarts) and up to three online endpoints on it. The download page also offers a prompt for coding agents; this note does not repeat that prompt. It is not Hookdeck ([`hookdeck`](../practices/hookdeck.md)) or Svix ([`svix`](../practices/svix.md)), which receive and route webhooks you already host. A browser that stops on an ngrok warning, or a month that ends the endpoint, is [`ngrok-free-interstitial-and-quota`](../failure-modes/ngrok-free-interstitial-and-quota.md).

## Notes

- **Free quotas** reset each billing cycle: 1 GB data transfer out, 20,000 HTTP requests, 5,000 TCP connections, 10,000 logs and events, 500 webhook verifications, and 3 traffic-identity monthly active users (OAuth or OIDC). Sustained rates are 4,000 HTTP requests per minute and 100 TCP connections per minute. Always-on caps: 3 online endpoints, 3 agents, 1 user, 1 dev domain, 15 traffic-policy rules per policy. Raw TLS endpoints that you terminate yourself are not on Free. HTTPS with ngrok's certificate is included. Free endpoints have no idle timeout.
- **Domains.** The free dev domain looks like `your-assigned-name.ngrok-free.app`. Paid plans add a chosen `ngrok.app` name, reserved domains, your own domain, and wildcards.
- **Account.** A person creates the account and the authtoken or API key in the dashboard. The users page says an email-and-password sign-up must verify email before the account can start agents or endpoints (`ERR_NGROK_123` and `ERR_NGROK_382`). GitHub, Google, and SSO skip that verification. The signup URLs tried on 2026-12-09 rendered a login form, so the get link here is the download page.
- **Peers.** Hookdeck or Svix when the webhook should hit a hosted URL you control and then fan out. A normal deploy ([`cloudflare-workers`](../practices/cloudflare-workers.md) or similar) when the process should not depend on a laptop staying online.

## Sources

- [Download ngrok](https://ngrok.com/download) — accessed 2026-12-09
- [Free plan limits](https://ngrok.com/docs/pricing-limits/free-plan-limits) — accessed 2026-12-09
- [Users in ngrok accounts](https://ngrok.com/docs/iam/users) — accessed 2026-12-09
