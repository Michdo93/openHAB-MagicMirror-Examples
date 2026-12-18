#!/usr/bin/env bash
# MagicMirror² und alle per git installierten Module aktualisieren, dann neu starten
set -euo pipefail
cd ~/MagicMirror
echo "== MagicMirror²"
git pull --ff-only
node --run install-mm
for m in modules/*/; do
  [ -d "$m.git" ] || continue                 # eigene Module ohne Git überspringen
  echo "== $(basename "$m")"
  git -C "$m" pull --ff-only
  if [ -f "$m/package.json" ]; then
    (cd "$m" && npm install --omit=dev --no-audit --no-fund --loglevel=error)
  fi
done
node --run config:check
pm2 restart MagicMirror
