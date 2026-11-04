#!/usr/bin/env bash
# The nightly backup on the server (cron, as the deploy user - README):
# the demo's database (pg_dump, compressed - the journal, the plans, the
# configuration, the AI conversations) and its media / avatars volumes;
# kept BACKUP_KEEP_DAYS days. EdgeX's own database is not kept - the stack
# provisions it again from extra-res. Copy the backups off the server too
# (the provider's snapshots or a storage off the server) - one disk is no backup.
set -euo pipefail
DEPLOY_ENV=${DEPLOY_ENV:-/opt/nexus-edge/deploy.env}
# shellcheck disable=SC1090
. "$DEPLOY_ENV"

STAMP=$(date +%Y-%m-%d_%H%M)
mkdir -p "$BACKUP_DIR"
docker exec nexus-edge-demo-postgres sh -c 'pg_dump -U "$POSTGRES_USER" -d "$POSTGRES_DB" -Fc' > "$BACKUP_DIR/demo-db_$STAMP.dump"
for volume in api-media api-avatars; do
  docker run --rm -v "nexus-edge-demo_$volume:/v:ro" -v "$BACKUP_DIR:/b" alpine \
    tar czf "/b/demo-${volume}_$STAMP.tgz" -C /v . 2>/dev/null || echo "volume $volume not found - skipped"
done
find "$BACKUP_DIR" -type f -mtime "+$BACKUP_KEEP_DAYS" -delete
ls -lh "$BACKUP_DIR" | tail -n 5
