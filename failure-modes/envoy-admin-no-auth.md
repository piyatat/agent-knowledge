---
id: envoy-admin-no-auth
title: Envoy admin answered with no login after an address was set
tags: [envoy, admin, auth, proxy]
kind: knowledge
status: active
updated: 2026-12-15
when_to_use: An Envoy admin port accepted a request with no login, or a GET that looked like a shutdown did not change the process
---

## Summary

Envoy ([`envoy`](../practices/envoy.md)) does not start an admin server until the bootstrap sets `admin.address`. The listener that then starts has no authenticator. Leaving `allow_paths` empty exposes every admin path, including one that shuts the process down.

## Notes

- **Unset means off.** The 1.40.2 bootstrap says that if the admin address is not specified, Envoy will not start an administration server. A config copied from the operations example binds **127.0.0.1:9901**. Binding any other address publishes the same unauthenticated port.
- **No login, and GET is not the mutation.** The operations page says the interface can shut the server down and can expose stats, cluster names, and certificate information. It tells you to keep the listener on localhost because of that, and because a browser on another host can be steered into calling it. Mutations must be POST. The same mutation as GET returns **400** and does not apply. A client that only tries GET will think the admin port refused the change when the path is still open to POST.
- **allow_paths is the path filter.** Unset, every admin endpoint is accessible. Set, any other path returns **403**. A prefix match is what the bootstrap recommends for paths that take query parameters, such as `/stats`.

## Sources

- [Administration interface (1.40.2)](https://www.envoyproxy.io/docs/envoy/v1.40.2/operations/admin) — accessed 2026-12-15
- [Bootstrap admin address (1.40.2)](https://www.envoyproxy.io/docs/envoy/v1.40.2/api-v3/config/bootstrap/v3/bootstrap.proto.html) — accessed 2026-12-15
