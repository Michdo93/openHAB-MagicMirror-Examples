/* Kapitel 18 – Gesten: am Spiegel, direkt an ein Item und als Meldung an openHAB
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
      header: "Seite 1: Bevor du gehst",
      classes: "seite1",
      config: {
        url: "${OPENHAB_URL}",
        token: "${SECRET_OPENHAB_TOKEN}",
        watch: [
          { item: "Wohnzimmer_Fenster_Kontakt", when: "OPEN",
            icon: "fa-window-maximize", message: "Fenster im Wohnzimmer offen" },
          { item: "Kueche_Backofen_Schalter", when: "ON",
            icon: "fa-fire", message: "Backofen ist an" }
        ]
      }
    },
    {
      module: "MMM-openHAB-Floorplan",
      position: "middle_center",
      classes: "seite2",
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
      header: "Seite 3: Wohnzimmer",
      classes: "seite3",
      config: {
        url: "${OPENHAB_URL}",
        token: "${SECRET_OPENHAB_TOKEN}",
        items: ["Wohnzimmer_Deckenlampe_Schalter", "Wohnzimmer_Soundsystem_Player"]
      }
    },
    {
      module: "MMM-pages",
      config: {
        modules: [["seite1"], ["seite2"], ["seite3"]],
        fixed: ["clock", "alert", "MMM-Face-Gesture", "MMM-openHAB-Remote"]
      }
    },
    {
      module: "MMM-Face-Gesture",
      position: "bottom_right",
      config: {
        camera: "picamera2",
        faceRecognition: false,       // nur Gesten
        gestureActions: {
          SWIPE_LEFT: { notification: "PAGE_DECREMENT" },
          SWIPE_RIGHT: { notification: "PAGE_INCREMENT" },
          FIST: { notification: "PAGE_SELECT", payload: 0 },  // Faust: erste Seite
          // Weg 2: direkt ein openHAB-Item schalten (über MMM-openHAB-Remote)
          THUMBS_UP: { notification: "OPENHAB_COMMAND",
            payload: { item: "Bad_Licht", command: "ON" } },
          VICTORY: { notification: "OPENHAB_COMMAND",
            payload: { item: "Bad_Licht", command: "OFF" } }
        }
      }
    },
    {
      module: "MMM-openHAB-Remote",
      config: {
        url: "${OPENHAB_URL}",
        token: "${SECRET_OPENHAB_TOKEN}",
        items: { gesture: "Spiegel_Geste" },     // Weg 3: jede Geste an openHAB melden
        commandItems: ["Bad_Licht"]              // nur dieses Item dürfen Gesten schalten
      }
    }
  ]
};

if (typeof module !== "undefined") { module.exports = config; }
