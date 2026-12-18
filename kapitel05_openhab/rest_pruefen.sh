#!/usr/bin/env bash
# Prüft von der Spiegel-VM aus, ob openHAB erreichbar ist und der Token stimmt.
# Aufruf: ./rest_pruefen.sh   (liest OPENHAB_URL und SECRET_OPENHAB_TOKEN aus config.env)
set -euo pipefail
. ~/MagicMirror/config/config.env
H="Authorization: Bearer ${SECRET_OPENHAB_TOKEN}"
T="Content-Type: text/plain"
LAMPE="$OPENHAB_URL/rest/items/Wohnzimmer_Deckenlampe_Schalter"

echo "1) Zustand lesen"
curl -s -H "$H" "$LAMPE/state"; echo

echo "2) Befehl senden (sendCommand)"
curl -s -o /dev/null -w "HTTP %{http_code}\n" -X POST -H "$H" -H "$T" --data "ON" "$LAMPE"

echo "3) Ereignisse empfangen (SSE, 3 Sekunden)"
( sleep 1; curl -s -o /dev/null -X POST -H "$H" -H "$T" --data "OFF" "$LAMPE" ) &
curl -s -N -m 3 -H "$H" \
  "$OPENHAB_URL/rest/events?topics=openhab/items/Wohnzimmer_Deckenlampe_Schalter/*" \
  | grep '^data:' || true
