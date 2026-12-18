#!/usr/bin/env bash
# Bildschirm ein- oder ausschalten (Wayland/labwc), z. B. für MMM-openHAB-Remote:
#   displayOnCommand: "/home/spiegel/bildschirm.sh an"
#   displayOffCommand: "/home/spiegel/bildschirm.sh aus"
export WAYLAND_DISPLAY="${WAYLAND_DISPLAY:-wayland-0}"
export XDG_RUNTIME_DIR="${XDG_RUNTIME_DIR:-/run/user/$(id -u)}"
AUSGANG="${AUSGANG:-HDMI-A-1}"
case "${1:-}" in
  an)  wlr-randr --output "$AUSGANG" --on --transform 90 ;;
  aus) wlr-randr --output "$AUSGANG" --off ;;
  *)   echo "Aufruf: $0 an|aus"; exit 1 ;;
esac
