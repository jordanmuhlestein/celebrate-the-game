#!/usr/bin/env bash
# Locally authorized synthetic-only dev Storage + genuine offline ClamAV smoke.
# Bash on Linux or WSL2 with Docker Desktop. NEVER pass a key in CLI args.
set -euo pipefail
cd "$(dirname "$0")/.."
if ! command -v docker >/dev/null 2>&1; then
  echo "Docker Desktop or Docker Engine is not available. Nothing was changed." >&2
  exit 2
fi
docker compose version >/dev/null
mkdir -p .private
chmod 700 .private
secret_file=".private/photo-smoke-dev-key.txt"
if [ -e "$secret_file" ]; then
  echo "A previous key file exists. Remove it securely before a new test." >&2
  exit 2
fi
umask 077
cleanup(){
  docker compose -f infra/photo-scanner/compose.smoke.yml \
    -f infra/photo-scanner/compose.storage-smoke.yml \
    down --remove-orphans >/dev/null 2>&1 || true
  rm -f "$secret_file"
}
trap cleanup EXIT
trap 'exit 130' INT
trap 'exit 143' TERM
echo "CTG development test only. Public photo intake and founder review stay closed."
echo "The next input is hidden and will NOT go into GitHub, logs, or shell history."
echo "Paste ONLY the service-role key for wkgyajmdxygnbfwxdgrz (not production)."
read -r -s -p "Development Supabase key: " dev_key
printf '\n'
if [ "${#dev_key}" -lt 30 ]; then
  unset dev_key
  echo "Key incomplete. Nothing uploaded." >&2
  exit 2
fi
printf '%s' "$dev_key" > "$secret_file"
unset dev_key
chmod 600 "$secret_file"

compose=(docker compose -f infra/photo-scanner/compose.smoke.yml \
  -f infra/photo-scanner/compose.storage-smoke.yml)
# This shows configuration metadata only, never the secret contents.
"${compose[@]}" config --quiet
echo "Refreshing ClamAV definitions in an isolated updater..."
"${compose[@]}" run --rm --pull always signature-refresh
echo "Running real ClamAV (offline) and the generated-PNG private Storage probe..."
"${compose[@]}" run --rm --build storage-probe
echo "Storage readback, actual ClamAV verdict, and private cleanup verified."
echo "Public photo intake remains paused. The local key file will now be deleted."
