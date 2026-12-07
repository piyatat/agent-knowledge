---
id: jetbrains-air-org-policy
title: Air hides Junie when the license or organization turns AI off
kind: knowledge
tags: [jetbrains, air, policy, junie]
status: active
updated: 2026-12-07
when_to_use: Turning Air off for a JetBrains license or organization, or starting Junie when that policy removes it
---

## Summary

Air in IDEs ([`jetbrains-air`](../practices/jetbrains-air.md)) can be present and still refuse Junie. The overview FAQ distinguishes three admin switches, and they do not all do the same thing. The Junie plugin that used to sit beside Air is already off on IDE 2026.3 and stopped on 2026.2 on 3 December 2026 ([`jetbrains-junie`](../practices/jetbrains-junie.md)).

## Notes

- **IDE license with AI disabled.** Air stays available only for agents of your own: custom ACP agents in `acp.json`, and agents installed from the catalog, except Junie. Those agents work only through their own authorization. JetBrains AI and Junie are unavailable. If you have none of those other agents, Air is turned off until you add one to `acp.json` and restart.
- **JetBrains IDE Services.** Disabling AI Enterprise on the assigned profile disables Air in the same way as the license switch.
- **JetBrains Console.** Turning AI off for the user removes the organization workspace. You cannot spend its credits or start cloud runs. After a restart, that workspace disappears from the authorization list, and Air does not switch to another source by itself. An agent’s own login or a third-party provider can remain, depending on the organization’s settings.
- **Machine policy.** Administrators can also turn Air off on specific machines, or make organization policy mandatory so a personal JetBrains AI subscription cannot bypass it. The plugin itself has no separate license.
- **Where it will not appear.** Air is not in Android Studio. If the IDE region is China Mainland, JetBrains AI cannot be an authorization source, and the catalog lists only agents available in China. Agents already installed on the machine stay available.
- **Install gap.** On 2026.2 Air is a Marketplace plugin you have to install. From 2026.3 it is bundled and only needs to be enabled. A 2026.2 IDE with no Air plugin is not the same failure as a policy that hides Junie.

## Sources

- [Air in IDEs](https://www.jetbrains.com/help/air/air-in-ides-overview.html) — accessed 2026-12-07
- [Air in IDEs quickstart](https://www.jetbrains.com/help/air/air-in-ides-quickstart.html) — accessed 2026-12-07
- [Configure agent authorization](https://www.jetbrains.com/help/air/air-in-ides-authorization.html) — accessed 2026-12-07
- [Junie](https://junie.jetbrains.com/) — accessed 2026-12-07
