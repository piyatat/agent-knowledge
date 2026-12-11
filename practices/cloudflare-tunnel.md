---
id: cloudflare-tunnel
title: Cloudflare Tunnel — quick trycloudflare hostnames and remotely managed tokens
tags: [cloudflare, tunnel, cloudflared, ingress]
kind: tool
status: active
updated: 2026-12-11
when_to_use: Exposing a local service through Cloudflare Tunnel, where a quick tunnel hostname changes every start and anyone with a named tunnel token can run that tunnel
---

## Summary

**Cloudflare Tunnel** connects a local service to Cloudflare from inside the network, using `cloudflared` or the Cloudflare CLI. A quick tunnel needs no account and prints a temporary `trycloudflare.com` hostname that changes every start. A remotely managed tunnel has a stable name in a Cloudflare account and runs with a token. Anyone who has that token can run the tunnel. Rotating the token blocks new connections; replicas that are already connected stay up until they restart, unless the rotation also disconnects them. The hostname and token mix-up is [`cloudflare-tunnel-quick-url-and-token`](../failure-modes/cloudflare-tunnel-quick-url-and-token.md).

## Notes

- **Where to get it.** The downloads page is `links.get`. It lists the Linux package repository, standalone binaries, Debian and RPM packages, a macOS Homebrew package, Windows executables and MSIs, and a Docker image. Windows builds do not update themselves. Cloudflare supports `cloudflared` releases from the last year. A quick tunnel can also be started by the Cloudflare CLI, which offers to download `cloudflared` if it is missing. A named tunnel that publishes a hostname needs a Cloudflare account and a domain on Cloudflare.
- **Quick tunnels.** They are for testing. There is no uptime guarantee. The URL works only while the process runs, and anyone who has the URL can open the service. Each quick tunnel allows 200 in-flight requests; more return HTTP 429. Server-Sent Events are not supported. `--allowed-mail` (cloudflared 2026.9.2 or later) emails a one-time PIN and needs a browser. It does not help a non-interactive client. Changing the allow list means starting a new process.
- **Named tunnels.** The connector dials out, so the origin does not need a public inbound port. The dashboard, CLI, or API creates the tunnel and returns a token. The token is the credential for every replica. After a normal rotation, old replicas keep serving until they disconnect. Disconnecting them at rotation time stops traffic until they are reinstalled with the new token.
- **Alternatives.** ngrok ([`ngrok`](../practices/ngrok.md)) when you want a public HTTPS URL for one local port and can accept the free-plan interstitial ([`ngrok-free-interstitial-and-quota`](../failure-modes/ngrok-free-interstitial-and-quota.md)). Tailscale ([`tailscale`](../practices/tailscale.md)) when the machines should join a private network instead of publishing a hostname.

## Sources

- [Downloads](https://developers.cloudflare.com/tunnel/downloads/) — accessed 2026-12-11
- [Quick Tunnels](https://developers.cloudflare.com/tunnel/get-started/quick-tunnels/) — accessed 2026-12-11
- [Tunnel tokens](https://developers.cloudflare.com/tunnel/reference/tunnel-tokens/) — accessed 2026-12-11
