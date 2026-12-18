---
id: crawl4ai-token-loopback
title: A Crawl4AI Docker port reset because the server had no API token
kind: knowledge
tags: [crawl4ai, docker, auth, token]
status: active
updated: 2026-12-18
when_to_use: A Crawl4AI container looked healthy but the published port reset the connection, or a crawl request omitted the bearer token
---

## Summary

The Crawl4AI Docker server ([`crawl4ai`](../practices/crawl4ai.md)) binds loopback inside the container when `CRAWL4AI_API_TOKEN` is unset. The published host port then answers with a connection reset, while the container can still report healthy. The same reset can also happen during the short startup window. After the server is up, every endpoint except `GET /health` needs the bearer token.

## Notes

- **No token means loopback.** Since 0.9.0 the server is secure by default. Without a token it listens only inside the container. The self-hosting guide says the log line for that state mentions binding loopback only. The `127.0.0.1` in that line is the container loopback, which the port mapping cannot reach.
- **An empty token is the same failure.** Passing the variable with no value, from a shell where it is unset, starts the server in loopback mode with no host-side warning. The token has to be present in the container environment.
- **Health is the exception.** `GET /health` needs no auth. Other endpoints, including MCP, need `Authorization: Bearer` with the token. A missing token on a reachable server is an auth failure, not the loopback reset.
- **Startup looks similar.** During the roughly 10-second startup window the published port can also reset. The guide says to check the logs if resets continue after about 20 seconds.

## Sources

- [Crawl4AI self-hosting](https://docs.crawl4ai.com/core/self-hosting/) — accessed 2026-12-18
- [Crawl4AI installation](https://docs.crawl4ai.com/core/installation/) — accessed 2026-12-18
