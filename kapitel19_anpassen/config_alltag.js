/* Kapitel 19 – Alltagsmodule, die MagicMirror² mitbringt: Wetter, Nachrichten, Kalender
 * Wetter von Open-Meteo braucht keinen API-Schlüssel. Breite/Länge auf den eigenen Ort
 * setzen (z. B. aus OpenStreetMap: Rechtsklick → "Adresse anzeigen").
 */
let config = {
  address: "0.0.0.0",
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
      module: "weather",                   // aktuelles Wetter
      position: "top_right",
      config: { weatherProvider: "openmeteo", type: "current", lat: 48.78, lon: 9.18 }
    },
    {
      module: "weather",                   // Vorhersage für die nächsten Tage
      position: "top_right",
      header: "Vorhersage",
      config: { weatherProvider: "openmeteo", type: "forecast", lat: 48.78, lon: 9.18,
        maxNumberOfDays: 4 }
    },
    {
      module: "calendar",
      position: "top_left",
      header: "Termine",
      config: {
        calendars: [
          { symbol: "calendar",
            url: "https://example.org/dein-kalender.ics" }   // ICS-Adresse deines Kalenders
        ]
      }
    },
    {
      module: "newsfeed",
      position: "bottom_bar",
      config: {
        feeds: [{ title: "tagesschau", url: "https://www.tagesschau.de/xml/rss2/" }],
        showSourceTitle: true,
        showPublishDate: true
      }
    },
    {
      module: "compliments",
      position: "lower_third",
      config: {
        compliments: {
          morning: ["Guten Morgen!", "Schön, dass du wach bist."],
          afternoon: ["Schönen Nachmittag!"],
          evening: ["Feierabend!", "Gleich ist Zeit zum Entspannen."]
        }
      }
    }
  ]
};

if (typeof module !== "undefined") { module.exports = config; }
