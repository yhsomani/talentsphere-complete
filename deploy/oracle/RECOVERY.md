# PostgreSQL backup and restore checks

Policy (ADR-025): a nightly `pg_dump`, kept 14 days, plus a weekly copy kept 8 weeks, stored encrypted in the ADR-020 object store; a restore drill every month. Targets: **RPO 24 hours** (one nightly dump) and **RTO 4 hours** (new VM, restore, smoke test). Record each drill below.

## Nightly backup (`backup.sh`)

`bash deploy/oracle/backup.sh` streams `pg_dump` through [`age`](https://age-encryption.org) to a public key, so no plaintext dump touches the disk, then copies the file to `daily/` (and on Sundays `weekly/`) under `BACKUP_S3_URI`, keeps the last three files locally, and pings `BACKUP_HEALTHCHECK_URL` (healthchecks.io, ADR-030) on start, success and failure.

One-time setup on the staging host (owner):

1. Install `age` and the AWS CLI.
2. Create an age key pair **on another machine**: `age-keygen -o talentsphere-backup.key`. Put only the public key (`age1...`) in `deploy/oracle/.env` as `BACKUP_AGE_RECIPIENT`. Keep the private key offline and in a second safe place; without it no backup can be read.
3. Create a bucket in the ADR-020 object store with two lifecycle rules: delete `daily/` objects after 14 days and `weekly/` objects after 56 days. Give the host a key that can only put objects into that bucket. Set `BACKUP_S3_URI` and `BACKUP_S3_ENDPOINT`.
4. Create a healthchecks.io check with a 1-day period and 2-hour grace; set `BACKUP_HEALTHCHECK_URL`.
5. Install the timer: copy `deploy/oracle/systemd/talentsphere-backup.{service,timer}` to `/etc/systemd/system/`, adjust the checkout path, then `systemctl daemon-reload && systemctl enable --now talentsphere-backup.timer`. Run `systemctl start talentsphere-backup.service` once and check the bucket and the healthcheck.

`BACKUP_LOCAL_ONLY=1` skips the upload (for a drill); the file is still encrypted.

## Monthly restore drill (`verify-restore.sh`)

On a machine that holds the private key, download a recent `daily/` file and run `BACKUP_AGE_IDENTITY=/path/to/talentsphere-backup.key bash deploy/oracle/verify-restore.sh talentsphere-....dump.age`. It restores into a temporary database, checks the migration ledger and drops the database; the live `talentsphere` database is not replaced. Ensure adequate disk space, then verify application data and workflows on the restored copy.

After a real restore into a new database, run `app-role.sql` again (see the README, "Database roles"): the dump is restored without grants.

| Date       | Backup file | Time to restore | Result | By  |
| ---------- | ----------- | --------------- | ------ | --- |
| (none yet) |             |                 |        |     |

**These scripts are not yet executed in Oracle.** Protect backup files and the private key as sensitive personal information. Never commit or upload plaintext dumps.
