---
id: tailscale-reusable-auth-key
title: A Tailscale auth key added another device, or revoking it left nodes online
tags: [tailscale, auth-key, expiry, tailnet]
kind: knowledge
status: active
updated: 2026-12-10
when_to_use: A reusable Tailscale auth key was stolen or reused, or revoking it did not disconnect devices already on the tailnet
---

## Summary

A Tailscale ([`tailscale`](../practices/tailscale.md)) auth key is a login for new devices. A reusable key keeps working until it expires or is revoked. Revoking it does not remove devices that already used it. Tagged devices also skip the usual 180-day node-key expiry unless someone turns expiry on.

## Notes

- **Reusable keys.** The auth-keys page says a reusable key can connect multiple devices and is dangerous if stolen. A one-off key works once and is revoked after that use. Expiry is chosen at creation, from 1 to 90 days, and defaults to 90 when omitted. Only an Owner, Admin, IT admin, or Network admin can generate or revoke a key, and they can revoke only their own keys.
- **Revoke is not disconnect.** Revoking a key, or waiting until it expires, stops new registrations. The page says devices already authorized stay authorized until their node key expires. Deleting the device on the Machines page is what removes it. The default node-key lifetime is 180 days, changed under Key expiry on the Device management page. A change there applies to devices that log in after the change, not to devices already logged in.
- **Tagged devices.** Key expiry for tagged devices is off by default. Editing tags in the admin console, the CLI, or the API does not change expiry until the device authenticates again. After that re-authentication, key expiry is disabled. An ephemeral auth key is the setting that removes a device when it goes offline, which is what short-lived containers need so a restart does not leave the old node behind.

## Sources

- [Auth keys](https://tailscale.com/docs/features/access-control/auth-keys) — accessed 2026-12-10
