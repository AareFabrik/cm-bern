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
docker image prune -f
compose ps
