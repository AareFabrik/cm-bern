#!/usr/bin/env bash
# Pull and (re)start the stack with a given web image tag.
#   ./deploy.sh <tag>   e.g. ./deploy.sh 3f2c1ab...  (rollback = run with an older sha)
#   ./deploy.sh         re-deploys the last tag
set -euo pipefail
cd "$(dirname "$0")"

if [[ $# -ge 1 ]]; then
  : "${IMAGE_REPO:?IMAGE_REPO must be set, e.g. ghcr.io/owner/repo/web}"
  echo "WEB_IMAGE=${IMAGE_REPO}:$1" > image.env
fi
[[ -f image.env ]] || { echo "No image.env yet; pass a tag." >&2; exit 1; }

compose() { docker compose --env-file .env --env-file image.env "$@"; }
compose pull
compose up -d --remove-orphans

# Apply the data model from the repo (directus/schema.yaml). Retries until Directus is up.
echo "Applying Directus schema..."
for i in $(seq 1 30); do
  if compose exec -T directus npx directus schema apply --yes /directus/schema.yaml; then
    break
  fi
  [[ $i -eq 30 ]] && { echo "Directus schema apply failed" >&2; exit 1; }
  sleep 5
done

# Replace the flows (automations) with directus/flows.json, then restart Directus
# so scheduled flows pick up the change.
echo "Applying Directus flows..."
compose exec -T -e FLOWS="$(cat flows.json)" DB \
  sh -c 'psql -v ON_ERROR_STOP=1 -U "$POSTGRES_USER" -d "$POSTGRES_DB" -v flows="$FLOWS"' < apply-flows.sql
compose restart directus

docker image prune -f
compose ps
