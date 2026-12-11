---
id: cloudflare-tunnel-quick-url-and-token
title: A Cloudflare quick tunnel URL died, or a rotated token left replicas connected
tags: [cloudflare, tunnel, token, trycloudflare]
kind: knowledge
status: active
updated: 2026-12-11
when_to_use: A trycloudflare.com URL changed or started returning 429, or rotating a Cloudflare Tunnel token did not disconnect replicas already running
---

## Summary

A Cloudflare Tunnel ([`cloudflare-tunnel`](../practices/cloudflare-tunnel.md)) quick hostname exists only for that process and is a different name next time. A remotely managed tunnel token is enough to run the tunnel. Rotating it does not drop replicas that are already connected unless the rotation also disconnects them.

## Notes

- **Quick tunnels.** No Cloudflare account is required. The printed `trycloudflare.com` name stops working when `cloudflared` or the CLI process stops, and the next start gets a new name. There is no uptime guarantee. Anyone with the URL can reach the local service. Past 200 in-flight requests the tunnel returns HTTP 429. Server-Sent Events do not work. An email PIN allow list needs cloudflared 2026.9.2 or later and an interactive browser, so a webhook caller cannot complete it.
- **Tokens.** The token page says anyone with the token can run the tunnel. A rotation stops new connections that present the old token. Replicas already connected stay active until they restart or are disconnected. To cut a leaked token off immediately, rotate and disconnect every replica together, then install the new token. Traffic stops until those replicas come back. Disconnecting replicas without rotating leaves the old token valid.

## Sources

- [Quick Tunnels](https://developers.cloudflare.com/tunnel/get-started/quick-tunnels/) — accessed 2026-12-11
- [Tunnel tokens](https://developers.cloudflare.com/tunnel/reference/tunnel-tokens/) — accessed 2026-12-11
- [Downloads](https://developers.cloudflare.com/tunnel/downloads/) — accessed 2026-12-11
