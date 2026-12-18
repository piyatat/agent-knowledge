---
id: coolify
title: Coolify — a PaaS you run on servers you own
kind: tool
tags: [coolify, hosting, paas, self-hosted]
status: active
updated: 2026-12-18
when_to_use: Deploying apps on Coolify you run, where the first visitor can claim admin within a 10-minute window and the dashboard starts on port 8000, instead of Railway or Render
---

## Summary

**Coolify** is a platform you run for deploying applications, databases, and services onto servers you control. Self-hosted Coolify puts the dashboard on the server itself. Coolify Cloud hosts that control plane and still needs servers you bring. On a fresh self-hosted instance with no accounts, the first person who reaches the registration page can become the admin, and that window lasts 10 minutes after startup ([`coolify-admin-window`](../failure-modes/coolify-admin-window.md)). Railway ([`railway`](../practices/railway.md)) and Render ([`render`](../practices/render.md)) host the workload as well as the control plane.

## Notes

- **Where to get it.** The self-hosted install page is `links.get`. The docs ask for 2 CPU cores, 2 GB RAM, and 10 GB of disk, on amd64 or arm64 Linux. The automated path is a vendor install script on a root shell; this note does not repeat it. A manual path exists for an existing Docker install. After install, the dashboard is `http://<server-ip>:8000`.
- **First admin.** On an instance with no accounts, Coolify opens a 10-minute window for creating the first administrator. Anyone who reaches the registration page first can become that admin and gain root access to the server. If the setup window closed and no account exists, the install page says to restart the Coolify container and reload. The advanced install can pre-create the root account from environment values so browser registration stays closed. The install page also says to back up `/data/coolify/source/.env`, which holds secrets such as `APP_KEY`.
- **Ports.** Direct dashboard access uses TCP 8000. Real-time dashboard updates use 6001, and the web terminal uses 6002, when the dashboard is reached by IP. SSH is 22 unless you changed it. The proxy uses 80 and 443. After the dashboard works through a domain on the proxy, the firewall page says public access to 8000, 6001, and 6002 can be closed.
- **Cloud.** Coolify Cloud is a separate signup. The control plane runs on Hetzner in Falkenstein, Germany. You still bring the workload servers. Pricing on the Cloud start page starts at $5/month and includes 2 server slots; each extra slot is $3/month. Cloud connects to your servers over SSH from documented addresses. Workload data stays on the servers you connect.
- **Alternatives.** Railway or Render when the host should also run the app. A plain container host is enough when you do not need the Coolify dashboard.

## Sources

- [Start with self-hosted Coolify](https://coolify.io/docs/get-started/installation) — accessed 2026-12-18
- [Start with Coolify Cloud](https://coolify.io/docs/get-started/cloud) — accessed 2026-12-18
- [Coolify firewall](https://coolify.io/docs/core/infrastructure/servers/firewall) — accessed 2026-12-18
- [Coolify docs](https://coolify.io/docs) — accessed 2026-12-18
- [Coolify Cloud register](https://app.coolify.io/register) — accessed 2026-12-18
