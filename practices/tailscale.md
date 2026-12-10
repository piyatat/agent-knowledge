---
id: tailscale
title: Tailscale — private tailnet, auth keys, and node expiry
tags: [tailscale, vpn, network, auth]
kind: tool
status: active
updated: 2026-12-10
when_to_use: Joining machines on a private Tailscale network, where a reusable auth key can add more devices and revoking it leaves those nodes online
---

## Summary

**Tailscale** is a client that joins a machine to a private network (a tailnet) without publishing it on the public internet. The download page is the install entry; the install index also lists app stores and a packages site with stable, release-candidate, and unstable tracks. An auth key registers a device without a browser login. A reusable key can register many devices and is dangerous if it leaks. Revoking the key, or letting it expire, does not remove devices that already joined. ngrok ([`ngrok`](../practices/ngrok.md)) is the opposite shape: a public HTTPS endpoint for one local port, with a free-plan browser warning ([`ngrok-free-interstitial-and-quota`](../failure-modes/ngrok-free-interstitial-and-quota.md)). The key and expiry mix-up is [`tailscale-reusable-auth-key`](../failure-modes/tailscale-reusable-auth-key.md).

## Notes

- **Where to get it.** Install from the download page, from the App Store, Google Play, or Amazon Appstore on the platforms those stores cover, or from the packages site. The install index points new accounts at the Tailscale quickstart for the account, the client, and common features. `tailscale update` updates an installed CLI on Linux, Windows, and macOS where that command exists.
- **Auth keys.** Available on every plan. An Owner, Admin, IT admin, or Network admin generates one on the Keys page. A one-off key registers a single device and is revoked after use. A reusable key registers many devices. Keys are case-sensitive. Expiry is 1 to 90 days; if you do not choose, it is 90 days. Ephemeral, on the generate form, removes the device after it goes offline, which is the setting for containers and functions that should not linger. A tag on the key makes the device assume that tag's identity after it first logs in as the user who created the key. Pre-approved skips device approval when that policy is on.
- **What expiry does not do.** An expired or revoked auth key cannot register a new device. Devices it already authorized stay until their node key expires, or until someone deletes them on the Machines page. Node keys expire every 180 days by default. Tagged devices have key expiry off by default. Changing a device's tags does not change that expiry until the device authenticates again, and after that re-authentication expiry is disabled.
- **Alternatives.** ngrok when a webhook sender on the public internet must reach a port on a laptop. A normal deploy when the process should not depend on either a tailnet or a tunnel.

## Sources

- [Download](https://tailscale.com/download) — accessed 2026-12-10
- [Install Tailscale on any device](https://tailscale.com/docs/install) — accessed 2026-12-10
- [Auth keys](https://tailscale.com/docs/features/access-control/auth-keys) — accessed 2026-12-10
