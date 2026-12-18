/* Kapitel 8 – MMM-openHAB-Floorplan: das Haus im Überblick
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
        items: [
          { item: "Wohnzimmer_Deckenlampe_Schalter", type: "light", x: 100, y: 90 },
          { item: "Wohnzimmer_Fenster_Kontakt", type: "window", x: 6, y: 70, w: 8, h: 40 },
          { item: "Wohnzimmer_Thermostat_Ist", type: "value", x: 100, y: 130 },
          { item: "Schlafzimmer_Temperatur", type: "value", x: 60, y: 240 },
          { item: "Bad_Luftfeuchte", type: "value", x: 330, y: 240 },
          { item: "Kueche_Backofen_Schalter", type: "light", x: 300, y: 90 },
          { item: "Diele_Haustuer_Kontakt", type: "door", x: 180, y: 286, w: 40, h: 8 }
        ]
      }
    }
  ]
};

if (typeof module !== "undefined") { module.exports = config; }
