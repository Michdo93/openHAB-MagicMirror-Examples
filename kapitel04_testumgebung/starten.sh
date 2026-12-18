#!/usr/bin/env bash
# MagicMirror² starten: mit Bildschirm (Electron) oder nur als Server für den Browser
cd ~/MagicMirror
case "${1:-server}" in
  server)  node --run server ;;          # Aufruf im Browser: http://<adresse-der-vm>:8080
  wayland) node --run start:wayland ;;   # Raspberry Pi OS ab Bookworm, Ubuntu (Wayland)
  x11)     node --run start:x11 ;;       # ältere Systeme mit X11
  *) echo "Aufruf: $0 [server|wayland|x11]"; exit 1 ;;
esac
