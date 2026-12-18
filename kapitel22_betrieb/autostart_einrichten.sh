#!/usr/bin/env bash
# MagicMirror² beim Booten mit pm2 starten (einmal als normaler Benutzer ausführen)
set -euo pipefail
sudo npm install -g pm2
cp "$(dirname "$0")/mm.sh" ~/mm.sh && chmod +x ~/mm.sh
pm2 start ~/mm.sh --name MagicMirror
pm2 save
# Den Befehl, den "pm2 startup" ausgibt, mit sudo ausführen – er richtet den Dienst ein
pm2 startup systemd -u "$USER" --hp "$HOME"
