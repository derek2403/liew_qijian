#!/usr/bin/env bash
# Pull-based deploy for derek2403.win. Cron on the server runs this every minute.
#
# When origin/main has a new commit, it is built and started. A failed build leaves the running site alone,
# and a version that does not become healthy is replaced by the previous one. Each commit is tried once;
# the next push triggers the next attempt, or run this with --force.
set -euo pipefail

# The git reset below can rewrite this file while bash is still reading it, so run a private copy.
if [[ -z "${PORTFOLIO_DEPLOY_COPY:-}" ]]; then
  copy="$(mktemp /tmp/portfolio-deploy.XXXXXX)"
  cp "$0" "$copy"
  PORTFOLIO_DEPLOY_COPY=1 exec bash "$copy" "$@"
fi
trap 'rm -f "$0"' EXIT

REPO="${REPO:-/srv/projects/portfolio}"
STATE_DIR="${STATE_DIR:-/mnt/Storage1/app-data/portfolio/deploy}"
NAME="${NAME:-portfolio-app}" # container name, and image name before ":local"
TRIES="${TRIES:-30}"
LOG="$STATE_DIR/deploy.log"
STATE="$STATE_DIR/last-commit"
mkdir -p "$STATE_DIR"

log() { printf '%s %s\n' "$(date -u +%FT%TZ)" "$*" >>"$LOG"; }
healthy() {
  for _ in $(seq 1 "$TRIES"); do
    [[ "$(docker inspect -f '{{.State.Health.Status}}' "$NAME" 2>/dev/null)" == healthy ]] && return 0
    sleep 3
  done
  return 1
}

cd "$REPO"
git fetch -q origin main
target="$(git rev-parse origin/main)"
last="$(cut -d' ' -f1 "$STATE" 2>/dev/null || true)"
[[ "$target" == "$last" && "${1:-}" != "--force" ]] && exit 0

log "deploy ${target:0:7} ($(git log -1 --format=%s "$target"))"
git reset -q --hard "$target"
docker image tag "$NAME:local" "$NAME:previous" 2>/dev/null || true

if ! docker compose build >>"$LOG" 2>&1; then
  log "FAILED: build of ${target:0:7}. The running site was not touched."
  echo "$target failed" >"$STATE"
  exit 1
fi
if ! docker compose up -d >>"$LOG" 2>&1 || ! healthy; then
  log "FAILED: ${target:0:7} did not become healthy. Going back to the previous version."
  docker compose logs --tail=40 >>"$LOG" 2>&1 || true
  docker image tag "$NAME:previous" "$NAME:local"
  docker compose up -d --no-build --force-recreate >>"$LOG" 2>&1 && healthy && log "previous version is running"
  echo "$target failed" >"$STATE"
  exit 1
fi

echo "$target ok" >"$STATE"
log "ok ${target:0:7}"
# Old build layers once filled this server's disk, so keep only the most recent ones.
docker image prune -f >/dev/null 2>&1 || true
docker builder prune -f --max-used-space 10gb >/dev/null 2>&1 || true
tail -n 1000 "$LOG" >"$LOG.tmp" && mv "$LOG.tmp" "$LOG"
