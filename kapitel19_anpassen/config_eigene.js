/* Kapitel 19 – eigenes Wake Word, eigene Sprachbefehle und eigene Gesten
 * Sprache und Gesten schalten openHAB-Items direkt über MMM-openHAB-Remote
 * (Notification OPENHAB_COMMAND) – ganz ohne Regel in openHAB.
 */
let config = {
  address: "0.0.0.0",
  port: 8080,
  ipWhitelist: ["127.0.0.1", "::ffff:127.0.0.1", "::1", "192.168.0.0/24"],
  language: "de",
  locale: "de-DE",

  modules: [
    { module: "alert" },
    { module: "clock", position: "top_left" },
    {
      module: "MMM-Voice-Offline",
      position: "bottom_left",
      config: {
        wakeWords: ["Hey Spiegel", "Spiegel"],   // das erste nennt die Hilfe
        model: "base",
        commands: [
          { phrases: ["fernseher an", "fernsehen"],
            notification: "OPENHAB_COMMAND",
            payload: { item: "Wohnzimmer_Fernseher_Schalter", command: "ON" },
            answer: "Fernseher ist an" },
          { phrases: ["fernseher aus"],
            notification: "OPENHAB_COMMAND",
            payload: { item: "Wohnzimmer_Fernseher_Schalter", command: "OFF" },
            answer: "Fernseher ist aus" }
        ]
      }
    },
    {
      module: "MMM-Face-Gesture",
      position: "bottom_right",
      config: {
        camera: "picamera2",
        faceRecognition: false,
        gestureActions: {
          // am Spiegel selbst: Seiten blättern (MMM-pages)
          SWIPE_LEFT: { notification: "PAGE_DECREMENT" },
          SWIPE_RIGHT: { notification: "PAGE_INCREMENT" },
          // direkt in openHAB: Daumen hoch = Licht an, Victory = Licht aus
          THUMBS_UP: { notification: "OPENHAB_COMMAND",
            payload: { item: "Wohnzimmer_Deckenlampe_Schalter", command: "ON" } },
          VICTORY: { notification: "OPENHAB_COMMAND",
            payload: { item: "Wohnzimmer_Deckenlampe_Schalter", command: "OFF" } },
          // eine Meldung am Spiegel
          POINT: { notification: "SHOW_ALERT",
            payload: { type: "notification", message: "Hallo!", timer: 3000 } }
        }
      }
    },
    {
      module: "MMM-openHAB-Remote",
      config: {
        url: "${OPENHAB_URL}",
        token: "${SECRET_OPENHAB_TOKEN}",
        items: { gesture: "Spiegel_Geste", voice: "Spiegel_Sprache" },
        commandItems: ["Wohnzimmer_Fernseher_Schalter", "Wohnzimmer_Deckenlampe_Schalter"]
      }
    }
  ]
};

if (typeof module !== "undefined") { module.exports = config; }
