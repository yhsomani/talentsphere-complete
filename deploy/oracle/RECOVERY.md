# Backup, restore and disaster recovery

Policy (ADR-025): a nightly `pg_dump`, kept 14 days, plus a weekly copy kept 4 weeks (ADR-056), stored encrypted in the ADR-020 object store; a restore drill every month. Targets: **RPO 24 hours** (one nightly dump) and **RTO 4 hours** (new VM, restore, smoke test). Record each drill below.

## Nightly backup (`backup.sh`)

`bash deploy/oracle/backup.sh` streams `pg_dump` through [`age`](https://age-encryption.org) to a public key, so no plaintext dump touches the disk, then copies the file to `daily/` (and on Sundays `weekly/`) under `BACKUP_S3_URI`, keeps the last three files locally, and pings `BACKUP_HEALTHCHECK_URL` (healthchecks.io, ADR-030) on start, success and failure.

One-time setup on the staging host (owner):

1. Install `age` and the AWS CLI.
2. Create an age key pair **on another machine**: `age-keygen -o talentsphere-backup.key`. Put only the public key (`age1...`) in `deploy/oracle/.env` as `BACKUP_AGE_RECIPIENT`. Keep the private key offline and in a second safe place; without it no backup can be read.
3. Create a bucket in the ADR-020 object store with two lifecycle rules: delete `daily/` objects after 14 days and `weekly/` objects after 28 days. Give the host a key that can only put objects into that bucket. Set `BACKUP_S3_URI` and `BACKUP_S3_ENDPOINT`.
4. Create a healthchecks.io check with a 1-day period and 2-hour grace; set `BACKUP_HEALTHCHECK_URL`.
5. Install the timer: copy `deploy/oracle/systemd/talentsphere-backup.{service,timer}` to `/etc/systemd/system/`, adjust the checkout path, then `systemctl daemon-reload && systemctl enable --now talentsphere-backup.timer`. Run `systemctl start talentsphere-backup.service` once and check the bucket and the healthcheck.

`BACKUP_LOCAL_ONLY=1` skips the upload (for a drill); the file is still encrypted.

**Uploaded files (GAP-209).** With `FILE_STORAGE=local` (the default) the same run archives the `files_data` volume from the `api` container (`tar`, streamed through `age`) as `talentsphere-files-<stamp>.tar.age`, after the dump, and uploads it beside it. With `FILE_STORAGE=s3` the files already live in the object store and are not copied: turn on object versioning (or cross-region replication) on that bucket, or a deleted or overwritten object cannot be recovered. Add a lifecycle rule that removes old versions after 28 days, or the files of an erased person stay for good.

## Monthly restore drill (`verify-restore.sh`)

On a machine that holds the private key, download a recent `daily/` dump and the files archive of the same night, and run `BACKUP_AGE_IDENTITY=/path/to/talentsphere-backup.key bash deploy/oracle/verify-restore.sh talentsphere-<stamp>.dump.age talentsphere-files-<stamp>.tar.age`. It restores into a temporary database, checks the migration ledger, checks that every `files` row has its object in the archive, and drops the database; the live `talentsphere` database is not replaced. Ensure adequate disk space, then verify application data and workflows on the restored copy.

If it says that file rows have no uploaded file, look at those rows first: a person can delete a file between the dump and the archive, and then the row is in the dump and the file is not.

After a real restore into a new database, run `app-role.sql` again (see the README, "Database roles"): the dump is restored without grants. The first run, on the empty database, also creates the roles `authenticated` and `anon`, without which the restore loses security policies. If `pg_restore` still says `role "authenticated" does not exist`, run `app-role.sql` and restore again.

## Full recovery after losing the host (RTO 4 hours)

Run this as the first drill on a spare VM, timing each step, and then once a quarter. Record the times in the table below.

1. **New host (about 1 hour).** Follow the README "Host preparation" and "Initial deployment" up to `up -d db`, with the same `.env` values from the password manager (not from the lost host). Do not start `api` or `worker` yet.
2. **Database (about 1 hour).** Download the newest `daily/` dump. On the machine with the private key: `age -d -i talentsphere-backup.key talentsphere-<stamp>.dump.age > restore.dump`, copy it to the host over SSH, then `docker compose ... exec -T db pg_restore --clean --if-exists --no-owner --no-acl -U talentsphere -d talentsphere < restore.dump`. Delete `restore.dump` from both machines afterwards. Run `app-role.sql` again (README, "Database roles").
3. **Uploaded files (FILE_STORAGE=local).** `docker compose ... up -d --no-deps api`, then decrypt the files archive of the same night and stream it in: `age -d -i talentsphere-backup.key talentsphere-files-<stamp>.tar.age | ssh <host> 'cd <checkout> && docker compose --env-file deploy/oracle/.env -f deploy/oracle/compose.yaml exec -T api tar -C /var/lib/talentsphere/files -xf -'`. Then run `docker compose ... restart api`, so that it reads the records of erased accounts in the archive.
4. **Migrations.** Run `scripts/migrate.mjs` as in the README. It applies only migrations newer than the dump; a restored ledger means nothing else runs.
5. **Start and check.** `docker compose ... up -d`, then `bash deploy/oracle/smoke.sh`. Every line must say PASS (the backup lines pass after the next nightly run).
6. **DNS.** Point `SITE_DOMAIN` at the new IP; Caddy fetches a new certificate.
7. **Tell people.** Anything written after the dump (up to 24 hours, the RPO) is lost; post that in the status channel.

What a restore brings back: accounts, the career loop, every durable store, the queue and uploaded files. What it does not: in-memory modules (parked when deployed, ADR-042) and sessions revoked after the dump. An account erased after the dump comes back with its data, and the API erases it again when it starts, from the records in file storage (ADR-024). Before you reopen a restored system to people:

- Check that the API log has no `record of erased accounts not read` and no `restored account not erased again`. `erased accounts were erased again after a restore` gives the number that came back.
- With `FILE_STORAGE=local`, the records live in the `files_data` volume. Do not empty that volume when you restore only the database. After the loss of the host, the files archive holds the records up to that night only: an account erased later stays restored, and nothing can report it. `FILE_STORAGE=s3` avoids this.

No step compares the restored data with other systems. Before Stripe billing is ever switched on, add one that compares subscriptions with Stripe; after a restore today, only Brevo can hold newer facts (mails already sent).

Practise changing the secrets twice a year as well (`TOKEN_SECRET`, database passwords, provider keys, the backup key). Changing `TOKEN_SECRET` signs everyone out.

| Date       | Backup file | Time to restore | Result | By  |
| ---------- | ----------- | --------------- | ------ | --- |
| (none yet) |             |                 |        |     |

**These scripts are not yet executed in Oracle.** Protect backup files and the private key as sensitive personal information. Never commit or upload plaintext dumps.
