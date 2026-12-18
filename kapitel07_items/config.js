/* Kapitel 7 – MMM-openHAB-Items: Wohnzimmer bedienen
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
      module: "MMM-openHAB-Items",
      position: "top_right",
      header: "Wohnzimmer",
      config: {
        url: "${OPENHAB_URL}",
        token: "${SECRET_OPENHAB_TOKEN}",
        items: [
          "Wohnzimmer_Deckenlampe_Schalter",
          { item: "Wohnzimmer_Deckenlampe_Helligkeit", label: "Helligkeit", step: 20 },
          { item: "Wohnzimmer_Farblampe_Farbe", label: "Farblampe" },
          { item: "Wohnzimmer_Rollladen_Position", label: "Rollladen" },
          { item: "Wohnzimmer_Thermostat_Ist", label: "Temperatur" },
          { item: "Wohnzimmer_Raumluft_CO2", label: "CO₂", icon: "fa-wind" },
          { item: "Wohnzimmer_Soundsystem_Player", label: "Musik" },
          { item: "Wohnzimmer_Fenster_Kontakt", label: "Fenster" }
        ]
      }
    },
    {
      module: "MMM-openHAB-Items",
      position: "bottom_left",
      header: "Energie",
      config: {
        url: "${OPENHAB_URL}",
        token: "${SECRET_OPENHAB_TOKEN}",
        controls: false,
        items: ["Technik_PV_Leistung", "Technik_Smartmeter_Netz", "Garage_Auto_Ladestand"]
      }
    }
  ]
};

if (typeof module !== "undefined") { module.exports = config; }
