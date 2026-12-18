# openHAB & MagicMirror² – Beispiele zum Buch

Alle Konfigurationen, Skripte und Module aus dem Buch
**„openHAB & MagicMirror² – Den eigenen Smart Mirror entwickeln – mit Modulen, Profilen,
Sprachsteuerung, Gesichtserkennung und Gesten“** von Michael Christian Dörflinger.

Die Beispiele verbinden [MagicMirror²](https://magicmirror.builders) (getestet mit 2.38)
mit [openHAB 5](https://www.openhab.org) über die REST API und Server-Sent Events.

## Voraussetzungen

- Node.js 22 oder neuer
- MagicMirror² 2.38 (Installation: `kapitel04_testumgebung/installieren.sh`)
- openHAB 5 mit einem API-Token für den Spiegel
- als Smart Home das virtuelle Haus aus
  [openHAB-Virtual-Smart-Home](https://github.com/Michdo93/openHAB-Virtual-Smart-Home)
  plus die Items aus `openhab-conf/`

## Installation

```bash
git clone https://github.com/Michdo93/openHAB-MagicMirror-Examples.git
cd openHAB-MagicMirror-Examples
npm install
cp config.env.example config.env        # Adresse und Token eintragen
npm run verbindung                      # Verbindung zu openHAB prüfen
```

Für MagicMirror² kommt `config.env` nach `~/MagicMirror/config/config.env`.
Variablen mit `SECRET_` am Anfang gibt MagicMirror² nicht an den Browser weiter.
Die Dateien in `openhab-conf/` gehören in die gleichnamigen Ordner von openHAB
(`$OPENHAB_CONF/items`, `rules`, `sitemaps`).

## Inhalt

| Kapitel | Ordner | Inhalt |
|---|---|---|
| 4 | `kapitel04_testumgebung` | MagicMirror² installieren und starten, erste `config.js` |
| 5 | `kapitel05_openhab` | REST API prüfen (curl), Verbindung mit dem nodejs-openhab-rest-client |
| 6 | `kapitel06_module` | die vier openHAB-Module installieren, Positionen, Hochformat per CSS |
| 7 | `kapitel07_items` | MMM-openHAB-Items: Items anzeigen und schalten |
| 8 | `kapitel08_grundriss` | MMM-openHAB-Floorplan mit eigenem Grundriss (SVG), Geräte und Hilfsraster |
| 9 | `kapitel09_quickwatch` | MMM-openHAB-QuickWatch: Warnungen auf einen Blick |
| 10 | `kapitel10_remote` | MMM-openHAB-Remote: openHAB steuert den Spiegel |
| 11 | `kapitel11_modulaufbau` | MMM-Hallo – Aufbau eines Moduls |
| 12 | `kapitel12_eigenes_modul` | MMM-Raumklima – eigenes openHAB-Modul mit Tests |
| 13 | `kapitel13_testen` | End-to-End-Test im Browser (Playwright) |
| 14 | `kapitel14_profile` | Profile mit MMM-ProfileSwitcher und MMM-ProfileControl |
| 15 | `kapitel15_profile_openhab` | Profile in openHAB: Licht und Musik |
| 16 | `kapitel16_sprache` | Sprachsteuerung mit MMM-Voice-Offline |
| 17 | `kapitel17_gesichter` | Gesichtserkennung mit MMM-Face-Gesture |
| 18 | `kapitel18_gesten` | Gesten und MMM-pages, Gesten schalten openHAB-Items |
| 19 | `kapitel19_anpassen` | Wetter, Nachrichten, Kalender; Items auf zwei Seiten; eigenes Wake Word, Sprachbefehle, Gesten |
| 22 | `kapitel22_betrieb` | pm2-Autostart, Bildschirm drehen und schalten, Updates, Sicherung, fertige Konfiguration |
| – | `openhab-conf` | Items, Regeln und Sitemap für den Spiegel |

## Verwendete Module

- [MMM-openHAB-Items](https://github.com/Michdo93/MMM-openHAB-Items)
- [MMM-openHAB-Floorplan](https://github.com/Michdo93/MMM-openHAB-Floorplan)
- [MMM-openHAB-QuickWatch](https://github.com/Michdo93/MMM-openHAB-QuickWatch)
- [MMM-openHAB-Remote](https://github.com/Michdo93/MMM-openHAB-Remote)
- [MMM-Voice-Offline](https://github.com/Michdo93/MMM-Voice-Offline)
- [MMM-Face-Gesture](https://github.com/Michdo93/MMM-Face-Gesture)
- [MMM-ProfileSwitcher](https://github.com/tosti007/MMM-ProfileSwitcher),
  [MMM-ProfileControl](https://github.com/Tom-Hirschberger/MMM-ProfileControl),
  [MMM-pages](https://github.com/edward-shen/MMM-pages)
- Bibliotheken: [nodejs-openhab-rest-client](https://github.com/Michdo93/nodejs-openhab-rest-client),
  [nodejs-openhab-test-suite](https://github.com/Michdo93/nodejs-openhab-test-suite)

## Unterstützen

Wenn dir die Beispiele helfen, freue ich mich über einen Kaffee:
[buymeacoffee.com/Michdo93](https://buymeacoffee.com/Michdo93)

## Lizenz

MIT – siehe [LICENSE](LICENSE).
