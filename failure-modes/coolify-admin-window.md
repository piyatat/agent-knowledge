---
id: coolify-admin-window
title: A Coolify registration page was still open, or the dashboard stayed on port 8000
kind: knowledge
tags: [coolify, hosting, auth, firewall]
status: active
updated: 2026-12-18
when_to_use: A stranger created the first Coolify admin, or the dashboard on port 8000 was still reachable after a domain was set
---

## Summary

Self-hosted Coolify ([`coolify`](../practices/coolify.md)) starts with no accounts. The install page says anyone who reaches the registration page first can become the instance admin and gain root access to the server. That registration window lasts 10 minutes after startup. The dashboard itself is published on port 8000 until you put it behind the proxy and close that port.

## Notes

- **The first registrant is the admin.** Create the admin account as soon as installation finishes. The 10-minute window starts after Coolify starts. If the page says the setup window closed and no account exists, the install page says to restart the Coolify container and reload.
- **Pre-create the root user.** The advanced install can set the root username, email, and password before the first start. While those values are set, Coolify creates the root account only from them, and registration in the browser stays closed. A later installer run replaces those values.
- **Port 8000 is the direct dashboard.** The firewall page lists 8000 for the dashboard, 6001 for real-time updates, and 6002 for the web terminal when you use direct IP access. After the dashboard works through a domain on ports 80 and 443, those three ports can be closed to the public.
- **Secrets live in the install env file.** The install page says to back up `/data/coolify/source/.env`. That file holds installation secrets, including `APP_KEY`, which encrypts Coolify database values. A restore needs that file.

## Sources

- [Start with self-hosted Coolify](https://coolify.io/docs/get-started/installation) — accessed 2026-12-18
- [Coolify firewall](https://coolify.io/docs/core/infrastructure/servers/firewall) — accessed 2026-12-18
