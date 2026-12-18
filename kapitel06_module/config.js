/* Kapitel 6 – Positionen, Kopfzeilen und Klassen
 * Nach ~/MagicMirror/config/config.js kopieren.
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
    { module: "helloworld", position: "top_center", config: { text: "top_center" } },
    {
      module: "helloworld",
      position: "top_right",
      header: "Kopfzeile",
      config: { text: "top_right" }
    },
    { module: "helloworld", position: "upper_third", config: { text: "upper_third" } },
    { module: "helloworld", position: "middle_center", config: { text: "middle_center" } },
    { module: "helloworld", position: "lower_third", config: { text: "lower_third" } },
    { module: "helloworld", position: "bottom_left", config: { text: "bottom_left" } },
    {
      module: "helloworld",
      position: "bottom_right",
      classes: "abend",
      config: { text: "bottom_right (Klasse abend)" }
    },
    { module: "helloworld", position: "bottom_bar", config: { text: "bottom_bar" } }
  ]
};

if (typeof module !== "undefined") { module.exports = config; }
