---
id: airflow-standalone-open-api
title: Airflow standalone listened on every interface and left the admin password in a file
kind: knowledge
tags: [airflow, auth, bind, workflows]
status: active
updated: 2026-12-19
when_to_use: An Airflow UI on port 8080 was reachable off localhost, or the generated admin password was sitting in AIRFLOW_HOME
---

## Summary

Apache Airflow ([`apache-airflow`](../practices/apache-airflow.md)) standalone starts the API server on port 8080. The quick start says that server listens on `0.0.0.0` by default. The first start generates an `admin` password, prints it once, and stores it in `simple_auth_manager_passwords.json.generated` under `AIRFLOW_HOME`. Simple auth manager can also be switched to treat every visitor as admin.

## Notes

- **The bind is not loopback.** The 3.4.1 quick start says the production-shape warning is expected on a local standalone run because the API server listens on `0.0.0.0`. Anyone who can reach port 8080 gets the login page.
- **The password is generated, then kept on disk.** Standalone prints `Password for user 'admin'` on the first run only. Later runs point at the generated JSON file. That file maps each user to a password. A second terminal without the same `AIRFLOW_HOME` creates a different home and a different password.
- **Simple auth is a development manager.** The auth-manager page says it is for development and testing. Roles cannot be edited. `simple_auth_manager_all_admins` disables authentication and logs every visitor in as admin.
- **Breeze is a different default.** The same page says Breeze predefines `admin` and `viewer` with the password equal to the username. That pair is not the standalone generated password.
- **Standalone is not production.** The quick start says standalone is for trying Airflow and developing DAGs locally. SQLite and the simple auth manager are part of that shape.

## Sources

- [Airflow quick start](https://airflow.apache.org/docs/apache-airflow/stable/start.html) — accessed 2026-12-19
- [Airflow simple auth manager](https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/auth-manager/simple/index.html) — accessed 2026-12-19
- [Airflow installation](https://airflow.apache.org/docs/apache-airflow/stable/installation/index.html) — accessed 2026-12-19
