/* Kapitel 10 – MMM-openHAB-Remote: openHAB steuert den Spiegel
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
    { module: "clock", position: "top_left", classes: "morgen abend" },
    {
      module: "compliments",
      position: "lower_third",
      classes: "morgen",
      config: {
        compliments: {
          morning: ["Guten Morgen!"], afternoon: ["Hallo!"], evening: ["Guten Abend!"]
        }
      }
    },
    {
      module: "MMM-openHAB-QuickWatch",
      position: "top_right",
      header: "Bevor du gehst",
      classes: "morgen",
      config: {
        url: "${OPENHAB_URL}",
        token: "${SECRET_OPENHAB_TOKEN}",
        watch: [
          {
            item: "Wohnzimmer_Fenster_Kontakt",
            when: "OPEN",
            icon: "fa-window-maximize",
            message: "Fenster im Wohnzimmer offen"
          },
          {
            item: "Kueche_Backofen_Schalter",
            when: "ON",
            icon: "fa-fire",
            message: "Backofen ist an"
          }
        ]
      }
    },
    {
      module: "MMM-openHAB-Floorplan",
      position: "middle_center",
      classes: "haus",
      config: {
        url: "${OPENHAB_URL}",
        token: "${SECRET_OPENHAB_TOKEN}",
        items: [
          { item: "Wohnzimmer_Deckenlampe_Schalter", type: "light", x: 100, y: 90 },
          { item: "Wohnzimmer_Fenster_Kontakt", type: "window", x: 6, y: 70, w: 8, h: 40 },
          { item: "Diele_Haustuer_Kontakt", type: "door", x: 180, y: 286, w: 40, h: 8 }
        ]
      }
    },
    {
      module: "MMM-openHAB-Items",
      position: "top_right",
      header: "Abends",
      classes: "abend",
      config: {
        url: "${OPENHAB_URL}",
        token: "${SECRET_OPENHAB_TOKEN}",
        items: [
          "Wohnzimmer_Deckenlampe_Schalter",
          "Wohnzimmer_Rollladen_Position",
          "Wohnzimmer_Fernseher_Schalter"
        ]
      }
    },
    {
      module: "MMM-openHAB-Remote",
      config: {
        url: "${OPENHAB_URL}",
        token: "${SECRET_OPENHAB_TOKEN}",
        items: {
          display: "Spiegel_Anzeige",
          page: "Spiegel_Seite",
          message: "Spiegel_Meldung",
          brightness: "Spiegel_Helligkeit",
          reload: "Spiegel_Neuladen",
          online: "Spiegel_Online",
          touch: "Spiegel_Beruehrung"
        },
        pages: {
          morgen: ["morgen"],
          haus: ["haus"],
          abend: ["abend"]
        }
      }
    }
  ]
};

if (typeof module !== "undefined") { module.exports = config; }
