#!/usr/bin/env bash
# The metal shop's fast mode on the LOCAL demo (iot AGENTS_TO_DO.md 2026-11-24 - the panel's visualization work):
# every factory process gets short times (the user's test profile, 2026-11-26: a CNC cycle 2 s, setups and tool changes 30 s, a saw cut 4 s,
# each bath 2 s, the hoist's lift / drip shorter, a bar of 5 parts (the CNC tray's) at most every minute, drying 5 s (the chamber's heat 20x faster), QC 30 s) and steps every second,
# so the panel's animations run all the time. `on` saves the current configs first (demo/.factory-fast-backup.json),
# `off` writes them back, `status` shows the mode. Config edits made while the mode is on are lost by `off`.
# Never on the server - the demo's own database here only.
set -euo pipefail
cd "$(dirname "$0")"
BACKUP=.factory-fast-backup.json
DB_USER=$(grep -E '^POSTGRES_USER=' .env | cut -d= -f2)
DB_NAME=$(grep -E '^POSTGRES_DB=' .env | cut -d= -f2)
psql_() { docker exec -i nexus-edge-demo-postgres psql -U "$DB_USER" -d "$DB_NAME" -At -v ON_ERROR_STOP=1 "$@"; }
# the shift round the clock, every day (the user's test profile, 2026-11-26) - the stock delivered every 10 min instead
DAY='{"fromH": 0, "toH": 24, "days": [0, 1, 2, 3, 4, 5, 6, 7]}'
TYPES="'machining','anodizing-line','drying-oven','quality-control','metal-shop','shop-utilities','chem-wastewater'"

# the fast config of a process by its type (jq)
fast() {
  case "$1" in
    machining) echo '.jobs |= map(.cycleS = 2 | .setupMin = 0.5) | .shift = $day | .deliveryEveryMin = 10
      | .spec = ((.spec // {}) + {cutS: 4, toolChangeMin: 0.5}) | .simulation.intervalSeconds = 1' ;;
    anodizing-line) echo '.recipe |= map(.minutes = (2 / 60)) | .line += {liftS: 6, dripS: 3, loadEveryMin: 1, partsPerBar: 5}
      | .simulation.intervalSeconds = 1' ;;
    # the chamber's heat 20 times faster too (2026-11-27: else its reheat after a load, ~17 min, held the line and its movers)
    drying-oven) echo '.oven.dryMin = (5 / 60) | .oven.capacityKwhK = 0.006 | .oven.doorLossKwh = 0.03 | .oven.partsKwh = 0.06
      | .simulation.intervalSeconds = 1' ;;
    quality-control) echo '.qc.inspectMin = 0.5 | .qc.partsPerBar = 5 | .simulation.intervalSeconds = 1' ;;
    shop-utilities|chem-wastewater) echo '.shift = $day | .simulation.intervalSeconds = 2' ;;
    *) echo '.simulation.intervalSeconds = 2' ;;
  esac
}

write() { # id, config (JSON)
  psql_ -v id="$1" -v cfg="$2" <<<"update processes set config = :'cfg'::jsonb, updated_at = now() where id = :id;" >/dev/null
}

case "${1:-status}" in
  on)
    if [[ -f $BACKUP ]]; then echo "already on (the backup $BACKUP exists)"; exit 0; fi
    psql_ -c "select coalesce(json_agg(json_build_object('id', id, 'type', kind, 'config', config) order by id), '[]') from processes where kind in ($TYPES)" >"$BACKUP"
    n=$(jq length "$BACKUP")
    for k in $(seq 0 $((n - 1))); do
      id=$(jq -r ".[$k].id" "$BACKUP"); type=$(jq -r ".[$k].type" "$BACKUP")
      write "$id" "$(jq -c --argjson day "$DAY" ".[$k].config | $(fast "$type")" "$BACKUP")"
      echo "fast: $id $type"
    done
    ;;
  off)
    if [[ ! -f $BACKUP ]]; then echo "not on (no backup)"; exit 0; fi
    n=$(jq length "$BACKUP")
    for k in $(seq 0 $((n - 1))); do
      id=$(jq -r ".[$k].id" "$BACKUP")
      write "$id" "$(jq -c ".[$k].config" "$BACKUP")"
      echo "restored: $id $(jq -r ".[$k].type" "$BACKUP")"
    done
    rm "$BACKUP"
    ;;
  status)
    [[ -f $BACKUP ]] && echo "fast mode: on" || echo "fast mode: off"
    ;;
  *) echo "usage: $0 on|off|status"; exit 1 ;;
esac
