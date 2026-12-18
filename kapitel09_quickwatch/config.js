/* Kapitel 9 – MMM-openHAB-QuickWatch: nur, was auffällt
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
      module: "MMM-openHAB-QuickWatch",
      position: "top_right",
      header: "Bevor du gehst",
      config: {
        url: "${OPENHAB_URL}",
        token: "${SECRET_OPENHAB_TOKEN}",
        watch: [
          { item: "Wohnzimmer_Fenster_Kontakt", when: "OPEN",
            icon: "fa-window-maximize", message: "Fenster im Wohnzimmer offen" },
          { item: "Diele_Haustuer_Kontakt", when: "OPEN",
            icon: "fa-door-open", message: "Haustür offen" },
          { item: "Kueche_Backofen_Schalter", when: "ON",
            icon: "fa-fire", message: "Backofen ist an" },
          { item: "Wohnzimmer_Raumluft_CO2", when: "> 1000",
            icon: "fa-wind", message: "Lüften: CO₂ %state%" },
          { item: "Bad_Waschmaschine_Status", when: "fertig",
            icon: "fa-shirt", message: "Wäsche ist fertig" },
          { item: "Garage_Auto_Ladestand", when: "< 30",
            icon: "fa-car-battery", message: "Auto laden: %state%" }
        ]
      }
    }
  ]
};

if (typeof module !== "undefined") { module.exports = config; }
