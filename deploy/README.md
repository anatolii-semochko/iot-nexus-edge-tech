# Production deployment - nexus-edge.tech and its demo

One server - any KVM VPS with Ubuntu 24.04, 4 vCPU, 8 GB RAM, 40+ GB disk
(chosen 2026-11-01: Contabo Cloud VPS 4, EU; iot AGENTS_TO_DO.md) runs both: the static site and the demo stack
(nexus-edge + the aquarium + the demo - the same compose files as on the
laptop) behind Caddy - HTTPS with automatic certificates, the only thing
published on the host (80 / 443). The processes run continuously; the
Ledger's journal, the learning and the AI's daily report accumulate.

| File | What |
|---|---|
| `docker-compose.prod.yml` | the production override of `demo/`'s compose: no host ports, `restart: unless-stopped`, the `caddy` service |
| `Caddyfile` | the site (`/srv/site` - the Astro build), `www` -> the site, the demo (`ui:80` - its nginx proxies `/api`, `/ws`) |
| `deploy.env.example` | the deployment's settings (repositories, branches, domains, TLS contact, search indexing, backups) -> `/opt/nexus-edge/deploy.env` |
| `scripts/server-setup.sh` | once, as root, on a fresh Ubuntu 24.04: updates, firewall, fail2ban, swap, Docker, the `nexus` user, the GitHub deploy keys (one per repository) |
| `scripts/make-env.sh` | once: `demo/.env` from `demo/.env.example` - secrets generated, the production values set (called by deploy.sh) |
| `scripts/deploy.sh` | each deployment: the repositories to their branches, the site built (its public values - the author's profiles and e-mail, the core's repository - from `.env.example`, a server's own `nexus-edge-tech/.env` over them), the stack built and started |
| `scripts/backup.sh` | nightly: the demo's database and media - every night's kept 14 days, a week's first 13 weeks, a month's first 12 months; listed in the demo's Service -> Database |

## 1. The server and the names

1. Order the VPS (Contabo: Cloud VPS 4, region European Union, image
   Ubuntu 24.04, your SSH public key under "Login & password"). Note its
   IPv4 (and IPv6 - only if `ip -6 addr` on the server shows a global
   address). The stack needs ~1 GB RAM running; the 8 GB are for the builds.
2. DNS of `nexus-edge.tech` (at the registrar - NIC.UA, ns10-12.uadns.com; or Cloudflare in "DNS only"
   mode): A records (AAAA if there is IPv6) for `@`, `www`, `demo` -> the
   server. Caddy gets the certificates once they resolve.

## 2. The repositories

The server pulls the three repositories over SSH with read-only deploy keys,
one per repository. `nexus-edge-tech` has no remote yet - create a private GitHub
repository `iot-nexus-edge-tech` and push it (`main` and `development`).
Push the branches `deploy.env` names (`CORE_BRANCH`, `AQUARIUM_BRANCH`,
`TECH_BRANCH`).

## 3. Prepare the server (once)

```sh
scp deploy/scripts/server-setup.sh root@SERVER:
ssh root@SERVER bash server-setup.sh
```

It prints three deploy keys - `core`, `aquarium`, `tech`: add each in its own
repository (Settings -> Deploy keys -> Add, read only; GitHub accepts a deploy
key in one repository only). Each sits behind an SSH host alias
(`github-core`, `github-aquarium`, `github-tech` in `~nexus/.ssh/config`) -
`deploy.env`'s `*_REPO` use them. From now on log in as `nexus@SERVER`.

## 4. Deploy

```sh
ssh nexus@SERVER
git clone git@github-tech:anatolii-semochko/iot-nexus-edge-tech.git /opt/nexus-edge/nexus-edge-tech
cp /opt/nexus-edge/nexus-edge-tech/deploy/deploy.env.example /opt/nexus-edge/deploy.env
nano /opt/nexus-edge/deploy.env          # branches, domains, e-mail
/opt/nexus-edge/nexus-edge-tech/deploy/scripts/deploy.sh
```

The first run creates `demo/.env` (secrets generated, mode 600). Then:

- `nano /opt/nexus-edge/nexus-edge-tech/demo/.env` - set `OPENAI_API_KEY`
  (and `OPENAI_MODEL`); run `deploy.sh` again (or `docker compose ... up -d
  api`).
- The admin's first password - `grep ^ADMIN_DEFAULT_PASSWORD demo/.env`;
  sign in at `https://demo.nexus-edge.tech/#/login` and change it.

The first start on a fresh server (2026-11-04, the first deployment): the
device-service registers the demo's ~1300 EdgeX devices itself and, while it
does, restarts again and again - an EdgeX SDK race (a device's "added" event
reaches it before its profile cache is ready: `profileCache.ForName` nil
pointer). Each run gets further; it settled after ~15 restarts, ~25 min. It
goes quicker with `api`, `orchestrator` and `messaging-gateway` stopped
meanwhile (`docker compose ... stop`, then `start` them). Then restart the
device-service once more, so it loads the full list.

`deploy.sh` stops at the first failed step; a network hiccup (GitHub over
SSH, the npm registry - both seen on the first day) - run it again.

Every update: push, then `deploy.sh` on the server (only what changed is
rebuilt; the migrations run at the API's start; the data stays).

Search engines: `deploy.env` `SEARCH_INDEXING=off` (the default) keeps the
site and the demo out of the indexes - Caddy sends `X-Robots-Tag: noindex,
nofollow` on every response, `robots.txt` disallows everything, every page
carries a robots meta, no sitemap link. No password - both open to
visitors. To open: `SEARCH_INDEXING=on`, then `deploy.sh`.

## 5. Your laptop's demo -> the server (optional, once)

The server starts from the migrations (the demo's seed). To carry over what
the laptop's demo holds (your manual settings, the showcase conversations,
the Ledger's journal and samples):

```sh
# on the laptop
docker exec nexus-edge-demo-postgres sh -c 'pg_dump -U "$POSTGRES_USER" -d "$POSTGRES_DB" -Fc' > demo.dump
grep ^AI_SECRETS_KEY nexus-edge-tech/demo/.env      # the stored AI keys are encrypted with it
scp demo.dump nexus@SERVER:/tmp/
# on the server (after the first deploy)
cd /opt/nexus-edge/nexus-edge-tech/demo
C="docker compose -f docker-compose.yml -f docker-compose.edgex.yml -f ../deploy/docker-compose.prod.yml"
$C stop api orchestrator
docker exec -i nexus-edge-demo-postgres sh -c 'pg_restore -U "$POSTGRES_USER" -d "$POSTGRES_DB" --clean --if-exists --no-owner' < /tmp/demo.dump
nano .env                                  # AI_SECRETS_KEY = the laptop's
$C up -d api orchestrator
```

## 6. Backups

```sh
crontab -e     # as nexus
30 2 * * * /opt/nexus-edge/nexus-edge-tech/deploy/scripts/backup.sh >> /opt/nexus-edge/backup.log 2>&1
```

Copy them off the server too (the provider's snapshot / backup option, or
`BACKUP_REMOTE` in deploy.env - an rsync destination the script mirrors the
folder to) - one disk is no backup. A week's and a month's first backups are
hard links in `weekly/` and `monthly/` (no second copy on the disk); the API
mounts the folder read only and lists it in Service -> Database.

`BACKUP_DIR` - a folder the deploy user owns (`/opt/nexus-edge/backups`;
`/var/backups` is root's - the backup could not be written there, and none
was made until 2026-11-07).

Restore (tested 2026-11-07 on a scratch container - every table's rows
back, the TimescaleDB jobs too; the role must exist first - the stack's
`POSTGRES_USER`):

```sh
D=$(ls -t /opt/nexus-edge/backups/demo-db_*.dump | head -1)
P="docker exec -i nexus-edge-demo-postgres sh -c"
$P 'psql -U "$POSTGRES_USER" -d postgres -c "DROP DATABASE $POSTGRES_DB WITH (FORCE)" -c "CREATE DATABASE $POSTGRES_DB"'
$P 'psql -U "$POSTGRES_USER" -d "$POSTGRES_DB" -c "CREATE EXTENSION timescaledb" -c "SELECT timescaledb_pre_restore()"'
$P 'pg_restore -U "$POSTGRES_USER" -d "$POSTGRES_DB"' < "$D"
$P 'psql -U "$POSTGRES_USER" -d "$POSTGRES_DB" -c "SELECT timescaledb_post_restore()"'
docker restart nexus-edge-demo-api nexus-edge-demo-orchestrator
```

The raw samples older than `SAMPLES_RETENTION_DAYS` are dropped by the
retention job right after a restore (the hourly / daily aggregates keep
them).

## 6a. Visit statistics (Umami)

The site's and the demo's visits are counted by Umami on this server (`umami`, `umami-db` in
`docker-compose.prod.yml`; no cookies, no IP address kept). Once:

1. DNS: an A / AAAA record `stats.<SITE_DOMAIN>` (or `STATS_DOMAIN` in deploy.env) -> the server, before the deploy
   (Caddy takes its certificate on the first request).
2. Deploy - `make-env.sh` generates `UMAMI_DB_PASSWORD` and `UMAMI_APP_SECRET` into `demo/.env`.
3. Open `https://stats.<SITE_DOMAIN>`, sign in as `admin` / `umami` and change the password at once.
4. Settings -> Websites: add the site (`<SITE_DOMAIN>`) and the demo (`<DEMO_DOMAIN>`); their website ids go to
   `nexus-edge-tech/.env` `PUBLIC_UMAMI_WEBSITE_ID` (the site) and `demo/.env` `UMAMI_DEMO_WEBSITE_ID` (the demo).
5. Deploy again - the site's pages and the demo's UI load the tracker (`script.js` from the stats domain).

The demo's own guest report (Logs -> Visits, the administrator only) works without Umami.

## 7. Operations

```sh
cd /opt/nexus-edge/nexus-edge-tech/demo
C="docker compose -f docker-compose.yml -f docker-compose.edgex.yml -f ../deploy/docker-compose.prod.yml"
$C ps                 # the state
$C logs -f api        # a service's log
$C restart orchestrator
docker stats --no-stream
```

The stack restarts by itself after a crash or a reboot. The visitors are the
core's guest (`demo/migrations/032_demo_guest.sql`): their conversations
are removed after a day (at `GUEST_CLEANUP_AT`, 03:00); they see the units
as if real (the guest role has no `simulation.view`).
