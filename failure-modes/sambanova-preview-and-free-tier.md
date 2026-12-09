---
id: sambanova-preview-and-free-tier
title: SambaCloud rate-limited a preview model or hid its cap
tags: [sambanova, rate-limits, preview]
kind: knowledge
status: active
updated: 2026-12-09
when_to_use: A SambaCloud call failed after a few requests, or a model on the dashboard is missing from the published rate table
---

## Summary

SambaCloud ([`sambanova-cloud`](../practices/sambanova-cloud.md)) treats its hosted models as preview, and the free tier's daily request cap is small enough to stop an agent loop the same day.

## Notes

- **Preview.** The rate-limits page says every SambaCloud model is for evaluation only, not production, and may be removed at short notice. The tier tables on that page name `gpt-oss-120b` and `gemma-4-31B-it` only. The portal the same day also lists `GLM-5.3` and `MiniMax-M3.1-Flash` and does not print those two models' caps. Do not copy the table's numbers onto a model the table does not name.
- **Free tier.** With no payment method, each tabulated model allows 20 requests per minute, 20 requests per day, and 200,000 tokens per day. Twenty requests a day is the whole agent, not a per-tool budget. Linking a payment method moves the account to the Developer tier (60 per minute and 12,000 per day on those two models) and adds a 20 million token daily cap across all models.
- **How you see it.** Every response carries the remaining minute and day request counters (`x-ratelimit-remaining-requests` and `x-ratelimit-remaining-requests-day`). A limit returns an error body rather than a queued retry. SambaStack limits, if any, are set by that deployment's administrator and are not these cloud tiers. An accepted AWS Marketplace private offer still does not mint the key.

## Sources

- [SambaNova model rate limits](https://docs.sambanova.ai/docs/en/models/rate-limits) — accessed 2026-12-09
- [SambaCloud](https://cloud.sambanova.ai/) — accessed 2026-12-09
- [AWS Marketplace integration](https://docs.sambanova.ai/docs/en/integrations/aws-marketplace) — accessed 2026-12-09
