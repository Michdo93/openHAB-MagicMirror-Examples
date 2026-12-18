#!/usr/bin/env bash
# MagicMirror² in einer Debian- oder Ubuntu-VM installieren
# (als normaler Benutzer ausführen, nicht als root)
set -euo pipefail

# 1. Werkzeuge und Node.js 22 (MagicMirror² 2.38 braucht Node.js 22.22.2 oder neuer)
sudo apt-get update
sudo apt-get install -y git curl ca-certificates
if ! node --version 2>/dev/null | grep -qE '^v(2[2-9]|[3-9][0-9])\.'; then
  curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
  sudo apt-get install -y nodejs
fi
node --version

# 2. MagicMirror² holen und installieren
if [ ! -d ~/MagicMirror ]; then
  git clone https://github.com/MagicMirrorOrg/MagicMirror ~/MagicMirror
fi
cd ~/MagicMirror
node --run install-mm

# 3. Erste Konfiguration
[ -f config/config.js ] || cp config/config.js.sample config/config.js
[ -f config/custom.css ] || cp config/custom.css.sample config/custom.css
node --run config:check
echo "Fertig. Start ohne Bildschirm:  cd ~/MagicMirror && node --run server"
