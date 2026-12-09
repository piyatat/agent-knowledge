---
id: heroku-eco-sleep-and-hour-pool
title: Heroku Eco dyno slept or the shared hour pool ran out
tags: [heroku, dynos, billing, hosting]
kind: knowledge
status: active
updated: 2026-12-09
when_to_use: An Eco Heroku app slept after idle time, or every Eco dyno slept because the shared hour pool ran out
---

## Summary

Heroku ([`heroku`](../practices/heroku.md)) Eco dynos sleep after 30 minutes without web traffic, and a worker-only Eco app does not sleep at all. The 1000-hour pool is shared, and hitting the cap sleeps every Eco dyno on the account until the next month.

## Notes

- **Idle sleep.** An Eco web dyno with no web traffic for 30 minutes sleeps, and an Eco worker on the same app sleeps with it. Sleeping web dynos do not spend hours. A later request wakes the web dyno after a short delay, if hours remain. An uptime check can count as traffic and keep the dyno awake, which spends hours the app looked idle enough to save.
- **Worker-only apps.** An app that runs only an Eco worker has no web requests to go quiet, so it does not sleep. It can run continuously and draw the shared pool down by itself. One-off Eco dynos, review apps, Heroku CI, and other pipeline dynos on personal apps the account owns draw the same pool.
- **Empty pool.** The plan is $5 for 1000 hours, renewing on the first of the month. Subscribing mid-month still costs $5 and still starts from 1000 hours. At 80%, Heroku sends an email. At 100%, every Eco dyno on the account is forced to sleep for the rest of the month, and additional Eco hours cannot be bought. The documented upgrade is a Basic dyno at $0.01 per hour. Remaining hours on the billing page refresh daily, so the dashboard can lag the CLI.
- **Transfer and cancel.** Hours do not follow an app to a new owner. Cancelling Eco keeps leftover hours until month end, then scales those dynos to zero. Resubscribing in the same month keeps the usage already recorded and does not charge a second $5. Eco is only for personal apps, not a Heroku Team or Enterprise Team.

## Sources

- [Eco dyno hours](https://devcenter.heroku.com/articles/eco-dyno-hours) — accessed 2026-12-09
