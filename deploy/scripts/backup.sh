#!/usr/bin/env bash
# The nightly backup on the server (cron, as the deploy user - README):
# the demo's database (pg_dump, compressed - the journal, the plans, the
# configuration, the AI conversations) and its media / avatars volumes.
# Kept: every night's BACKUP_KEEP_DAYS days (the folder itself); a week's
# first one BACKUP_KEEP_WEEKS weeks (weekly/), a month's first one
# BACKUP_KEEP_MONTHS months (monthly/) - hard links, no second copy on the
# disk. EdgeX's own database is not kept - the stack provisions it again
# from extra-res. BACKUP_REMOTE set - the folder mirrored off the server
# (one disk is no backup). The demo's Service -> Database lists them.
set -euo pipefail
# the settings - deploy.env in the base folder, three above this script
DEPLOY_ENV=${DEPLOY_ENV:-$(cd "$(dirname "$0")/../../.." && pwd)/deploy.env}
# shellcheck disable=SC1090
. "$DEPLOY_ENV"
KEEP_DAYS=${BACKUP_KEEP_DAYS:-14}
KEEP_WEEKS=${BACKUP_KEEP_WEEKS:-13}
KEEP_MONTHS=${BACKUP_KEEP_MONTHS:-12}

STAMP=$(date +%Y-%m-%d_%H%M)
mkdir -p "$BACKUP_DIR/weekly" "$BACKUP_DIR/monthly"
docker exec rasbora-demo-postgres sh -c 'pg_dump -U "$POSTGRES_USER" -d "$POSTGRES_DB" -Fc' > "$BACKUP_DIR/demo-db_$STAMP.dump"
# the visit statistics (Umami, 2026-12-01) - its own database, when it runs
if docker ps --format '{{.Names}}' | grep -qx rasbora-umami-db; then
  docker exec rasbora-umami-db sh -c 'pg_dump -U "$POSTGRES_USER" -d "$POSTGRES_DB" -Fc' > "$BACKUP_DIR/demo-umami_$STAMP.dump"
fi
for volume in api-media api-avatars api-system-stamps; do
  docker run --rm -v "rasbora-demo_$volume:/v:ro" -v "$BACKUP_DIR:/b" alpine \
    tar czf "/b/demo-${volume}_$STAMP.tgz" -C /v . 2>/dev/null || echo "volume $volume not found - skipped"
done

# tonight's set also a week's / a month's when that kind has none newer than its span
keep_as() { # folder days
  if [ -z "$(find "$BACKUP_DIR/$1" -name 'demo-db_*.dump' -mtime "-$2" | head -1)" ]; then
    ln -f "$BACKUP_DIR"/demo-*_"$STAMP".* "$BACKUP_DIR/$1/"
    echo "kept as $1: $STAMP"
  fi
}
keep_as weekly 7
keep_as monthly 28

find "$BACKUP_DIR" -maxdepth 1 -type f -mtime "+$KEEP_DAYS" -delete
find "$BACKUP_DIR/weekly" -type f -mtime "+$((KEEP_WEEKS * 7))" -delete
find "$BACKUP_DIR/monthly" -type f -mtime "+$((KEEP_MONTHS * 31))" -delete

if [ -n "${BACKUP_REMOTE:-}" ]; then
  rsync -a --delete "$BACKUP_DIR/" "$BACKUP_REMOTE/" && echo "mirrored to $BACKUP_REMOTE"
fi
ls -lh "$BACKUP_DIR" | tail -n 5
