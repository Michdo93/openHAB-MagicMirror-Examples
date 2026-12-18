#!/usr/bin/env bash
# Konfiguration und Modulliste sichern – alles, was man zum Neuaufsetzen braucht
set -euo pipefail
ZIEL="${1:-$HOME/spiegel-sicherung-$(date +%Y-%m-%d).tar.gz}"
cd ~/MagicMirror
# Für jedes Modul: Ordnername und Git-Adresse (zum Neu-Klonen)
for m in modules/*/; do
  url=$(git -C "$m" remote get-url origin 2>/dev/null || echo "-")
  echo "$(basename "$m") $url"
done > config/module.txt
# Angelernte Gesichter mitsichern, wenn es sie gibt
GESICHTER=$(ls -d modules/MMM-Face-Gesture/dataset modules/MMM-Face-Gesture/model/*.npz \
  2>/dev/null || true)
tar czf "$ZIEL" config/ $GESICHTER
echo "Gesichert: $ZIEL"
