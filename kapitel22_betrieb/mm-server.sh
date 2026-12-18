#!/usr/bin/env bash
# Startskript für pm2 ohne Bildschirm (VM, Test, Spiegel mit Kiosk-Browser)
cd ~/MagicMirror
exec node --run server
