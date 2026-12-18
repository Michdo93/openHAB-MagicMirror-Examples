#!/usr/bin/env bash
# Startskript für pm2: MagicMirror² mit Bildschirm (Wayland/labwc auf Raspberry Pi OS)
cd ~/MagicMirror
export WAYLAND_DISPLAY="${WAYLAND_DISPLAY:-wayland-0}"
export XDG_RUNTIME_DIR="${XDG_RUNTIME_DIR:-/run/user/$(id -u)}"
exec node --run start:wayland
