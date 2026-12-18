/* Kapitel 8 – MMM-openHAB-Floorplan: Geräte mit eigenen Symbolen und Hilfsraster
 * Nach ~/MagicMirror/config/config.js kopieren.
 * Adresse und Token stehen in ~/MagicMirror/config/config.env:
 *   OPENHAB_URL=http://openhab:8080
 *   SECRET_OPENHAB_TOKEN=oh.spiegel.…
 */
let config = {
  address: "0.0.0.0",          // auf allen Netzwerkschnittstellen lauschen
  port: 8080,
  ipWhitelist: ["127.0.0.1", "::ffff:127.0.0.1", "::1", "192.168.0.0/24"],
  language: "de",
  locale: "de-DE",
  timeFormat: 24,
  units: "metric",

  modules: [
    { module: "alert" },
    { module: "clock", position: "top_left" },
    {
      module: "MMM-openHAB-Floorplan",
      position: "middle_center",
      config: {
        url: "${OPENHAB_URL}",
        token: "${SECRET_OPENHAB_TOKEN}",
        image: "images/grundriss.svg",
        width: 400,
        height: 300,
        clickable: true,
        grid: 50,                     // Raster zum Einrichten – danach wieder entfernen
        items: [
          { item: "Wohnzimmer_Deckenlampe_Schalter", type: "light", x: 100, y: 90 },
          { item: "Wohnzimmer_Fenster_Kontakt", type: "window", x: 6, y: 70, w: 8, h: 40 },
          { item: "Wohnzimmer_Thermostat_Ist", type: "value", x: 100, y: 130 },
          { item: "Schlafzimmer_Temperatur", type: "value", x: 60, y: 240 },
          { item: "Bad_Luftfeuchte", type: "value", x: 330, y: 240 },
          { item: "Kueche_Backofen_Schalter", type: "light", x: 300, y: 90 },
          { item: "Diele_Haustuer_Kontakt", type: "door", x: 180, y: 286, w: 40, h: 8 },
          // Geräte: beliebiges Font-Awesome-Symbol, Mitte bei x/y
          { item: "Wohnzimmer_Fernseher_Schalter", type: "device", icon: "tv",
            x: 160, y: 50 },
          { item: "Wohnzimmer_Soundsystem_Player", type: "device", icon: "music",
            x: 40, y: 140 },
          { item: "Wohnzimmer_Steckdose_Leistung", type: "device", icon: "plug",
            x: 160, y: 140, showValue: true, clickable: false },
          { item: "Kueche_Spuelmaschine_Start", type: "device", icon: "soap",
            x: 360, y: 50 },
          { item: "Bad_Waschmaschine_Start", type: "device", icon: "shirt",
            x: 360, y: 200 }
        ]
      }
    }
  ]
};

if (typeof module !== "undefined") { module.exports = config; }
