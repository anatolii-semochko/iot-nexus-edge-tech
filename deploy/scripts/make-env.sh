#!/usr/bin/env bash
# Creates the production demo/.env from demo/.env.example (once - an existing
# .env is never overwritten; a setting added to .env.example later is appended
# to it with the example's value, the existing ones never touched): every secret generated, the production values
# set (the time zone, secure cookies, the map tiles' contact), the paths to
# the checked-out repositories. The OpenAI key is the only thing left to add by hand.
#   deploy/scripts/make-env.sh /opt/rasbora/deploy.env
set -euo pipefail
DEPLOY_ENV=${1:-$(cd "$(dirname "$0")/../../.." && pwd)/deploy.env}
# shellcheck disable=SC1090
. "$DEPLOY_ENV"

TECH="$BASE_DIR/rasbora-site"
ENV_FILE="$TECH/demo/.env"
if [ -f "$ENV_FILE" ]; then
  # the settings .env.example gained since (e.g. ORCHESTRATOR_TICK_CONCURRENCY) - appended with the
  # example's value, every existing line kept; set them for this server afterwards if needed
  added=""
  while IFS= read -r line; do
    key=${line%%=*}
    if ! grep -q "^$key=" "$ENV_FILE"; then
      [ -z "$added" ] && printf '\n# added from .env.example by make-env.sh (%s)\n' "$(date +%F)" >> "$ENV_FILE"
      echo "$line" >> "$ENV_FILE"
      added="$added $key"
    fi
  done < <(grep -E '^[A-Z][A-Z0-9_]*=' "$TECH/demo/.env.example")
  if [ -n "$added" ]; then echo "$ENV_FILE: new settings added from .env.example:$added"; else echo "$ENV_FILE exists - up to date"; fi
  # the secrets added later (an empty value from .env.example) - generated once
  for key in UMAMI_DB_PASSWORD UMAMI_APP_SECRET; do
    if grep -q "^$key=$" "$ENV_FILE"; then
      sed -i "s|^$key=$|$key=$(openssl rand -base64 48 | tr -d '/+=\n' | cut -c1-40)|" "$ENV_FILE"
      echo "$ENV_FILE: $key generated"
    fi
  done
  exit 0
fi
cp "$TECH/demo/.env.example" "$ENV_FILE"
chmod 600 "$ENV_FILE"

secret() { openssl rand -base64 "${1:-32}" | tr -d '/+=\n' | cut -c1-"${2:-40}"; }
set_var() {
  # KEY=value replaced in place (or appended), never echoed
  if grep -q "^$1=" "$ENV_FILE"; then
    sed -i "s|^$1=.*|$1=$2|" "$ENV_FILE"
  else
    echo "$1=$2" >> "$ENV_FILE"
  fi
}

set_var NODE_ENV production
set_var TZ Europe/Berlin
set_var RASBORA_SOURCE_PATH "$BASE_DIR/rasbora"
set_var AQUARIUM_PATH "$BASE_DIR/rasbora-aquarium"
set_var POSTGRES_PASSWORD "$(secret)"
set_var JWT_SECRET "$(secret 48 64)"
set_var SERVICE_API_TOKEN "$(secret 48 64)"
set_var AI_SECRETS_KEY "$(openssl rand -hex 32)"
set_var ADMIN_DEFAULT_PASSWORD "$(secret 24 20)"
set_var SYSTEM_DEFAULT_PASSWORD "$(secret 24 20)"
set_var SIMULATOR_DEFAULT_PASSWORD "$(secret 24 20)"
set_var UMAMI_DB_PASSWORD "$(secret)"
set_var UMAMI_APP_SECRET "$(secret 48 40)"
set_var MAP_TILES_USER_AGENT "\"Rasbora demo (https://$SITE_DOMAIN; $ACME_EMAIL)\""

echo "Created $ENV_FILE (mode 600). Left to do by hand: OPENAI_API_KEY (and OPENAI_MODEL if needed)."
echo "The admin's first password: grep ^ADMIN_DEFAULT_PASSWORD $ENV_FILE"
