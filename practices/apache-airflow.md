---
id: apache-airflow
title: Apache Airflow — DAG scheduler you run
kind: tool
tags: [airflow, workflows, python, scheduling]
status: active
updated: 2026-12-19
when_to_use: Scheduling Python DAGs on Apache Airflow you run, where standalone binds the API on every interface and stores the generated admin password in a file, instead of Prefect Cloud
---

## Summary

**Apache Airflow** schedules Python DAGs: a scheduler, DAG processor, triggerer, and API server. The current docs are the **3.4.1** line. `airflow standalone` is the local all-in-one start, on SQLite, and the quick start says not to use it in production. The API server listens on **0.0.0.0** by default. The first start generates an `admin` password and writes it to a file under `AIRFLOW_HOME` ([`airflow-standalone-open-api`](../failure-modes/airflow-standalone-open-api.md)). Prefect Cloud ([`prefect`](../practices/prefect.md)) is the hosted Python control plane. Dagster+ ([`dagster-plus`](../practices/dagster-plus.md)) is the other hosted asset scheduler.

## Notes

- **Where to get it.** The installation page is `links.get`. Local development uses a virtual environment and the `apache-airflow` package with that release’s constraints file. This note does not repeat the install commands. Windows users are told to use WSL2. Production installs follow the same installation docs, not standalone.
- **Standalone.** One command starts every component. The first run creates `~/airflow` unless `AIRFLOW_HOME` is set, writes `airflow.cfg`, and prints `Password for user 'admin'`. Later starts do not reprint the password; it stays in `simple_auth_manager_passwords.json.generated`. A terminal that omits `AIRFLOW_HOME` uses a different home, database, and password. Example DAGs load paused. The UI is `http://localhost:8080`.
- **Auth.** Airflow 3 defaults to Simple auth manager, which the docs mark for development and testing. Users live in config as `username:role`. Roles are fixed: viewer, user, op, admin. `simple_auth_manager_all_admins = True` turns login off and treats every visitor as admin. Breeze predefines `admin` and `viewer` with the password equal to the username. Flask AppBuilder is the other auth manager; that path creates the admin with `airflow users create`.
- **Bind.** The quick start says the standalone warning about a production-like shape is expected, because the API server listens on `0.0.0.0`. Components can also be started separately: API server on port 8080, then scheduler, DAG processor, and triggerer.
- **Alternatives.** Prefect Cloud or Dagster+ when the control plane should be hosted. Temporal, Restate, or Cloudflare Workflows when the job is durable application code rather than a scheduled DAG estate.

## Sources

- [Airflow installation](https://airflow.apache.org/docs/apache-airflow/stable/installation/index.html) — accessed 2026-12-19
- [Airflow quick start](https://airflow.apache.org/docs/apache-airflow/stable/start.html) — accessed 2026-12-19
- [Airflow simple auth manager](https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/auth-manager/simple/index.html) — accessed 2026-12-19
- [Apache Airflow home](https://airflow.apache.org/) — accessed 2026-12-19
