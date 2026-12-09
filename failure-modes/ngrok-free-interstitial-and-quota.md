---
id: ngrok-free-interstitial-and-quota
title: A free ngrok URL showed a warning page or hit a monthly quota
tags: [ngrok, tunnel, quota]
kind: knowledge
status: active
updated: 2026-12-09
when_to_use: A browser or fetch to a free ngrok URL returned an ngrok warning page, or the endpoint died after the monthly quota
---

## Summary

On the free plan, ngrok ([`ngrok`](../practices/ngrok.md)) puts an interstitial in front of browser GET requests, and monthly quotas are separate from the rate limits.

## Notes

- **Interstitial.** `ERR_NGROK_6024` is the warning that the site is served through ngrok. It applies to `GET` requests that send a browser `User-Agent`, including `fetch` from browser JavaScript. Webhooks, non-browser clients, and WebSocket connections do not see it, including a WebSocket a browser opens. The error page says visitors see the warning once. The free-plan page says a cookie hides it for that domain for 7 days after the visitor continues. Any paid plan removes it. A request can also skip it by sending `ngrok-skip-browser-warning` set to any value, or by using a non-browser `User-Agent`. A cross-origin browser call that sends the skip header still fails unless the app lists that header in `Access-Control-Allow-Headers`.
- **Quotas versus rate.** Monthly caps include 1 GB transferred out and 20,000 HTTP requests. Those reset on the billing cycle. A separate rate limit is 4,000 HTTP requests per minute. Hitting a monthly quota is not the same failure as the per-minute rate. The dev domain itself stays assigned across agent restarts; the quota is what stops traffic.
- **Account gate.** Email-and-password sign-up cannot start endpoints until the admin address is verified. The users page names `ERR_NGROK_123` and `ERR_NGROK_382` for that block.

## Sources

- [Free plan limits](https://ngrok.com/docs/pricing-limits/free-plan-limits) — accessed 2026-12-09
- [ERR_NGROK_6024](https://ngrok.com/docs/errors/err_ngrok_6024) — accessed 2026-12-09
- [Users in ngrok accounts](https://ngrok.com/docs/iam/users) — accessed 2026-12-09
