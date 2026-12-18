#!/usr/bin/env bash
# Die vier openHAB-Module installieren (Kapitel 6–10)
set -euo pipefail
cd ~/MagicMirror/modules
for modul in MMM-openHAB-Items MMM-openHAB-Floorplan \
             MMM-openHAB-QuickWatch MMM-openHAB-Remote; do
  if [ -d "$modul" ]; then
    git -C "$modul" pull --ff-only          # schon da: aktualisieren
  else
    git clone "https://github.com/Michdo93/$modul.git"
  fi
  (cd "$modul" && npm install --omit=dev --no-audit --no-fund)
done
ls -d MMM-*
