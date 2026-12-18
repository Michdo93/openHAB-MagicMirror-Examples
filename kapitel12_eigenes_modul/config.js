/* Kapitel 12 – MMM-Raumklima: das eigene openHAB-Modul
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
      module: "MMM-Raumklima",
      position: "top_right",
      config: {
        url: "${OPENHAB_URL}",
        token: "${SECRET_OPENHAB_TOKEN}",
        raum: "Wohnzimmer",
        werte: [
          { item: "Wohnzimmer_Thermostat_Ist", art: "temperatur" },
          { item: "Wohnzimmer_Raumluft_Feuchte", art: "feuchte" },
          { item: "Wohnzimmer_Raumluft_CO2", art: "co2" }
        ]
      }
    },
    {
      module: "MMM-Raumklima",
      position: "top_right",
      config: {
        url: "${OPENHAB_URL}",
        token: "${SECRET_OPENHAB_TOKEN}",
        raum: "Bad",
        werte: [{ item: "Bad_Luftfeuchte", art: "feuchte" }],
        geraet: { item: "Bad_Luftentfeuchter_Schalter", label: "Luftentfeuchter" }
      }
    }
  ]
};

if (typeof module !== "undefined") { module.exports = config; }
