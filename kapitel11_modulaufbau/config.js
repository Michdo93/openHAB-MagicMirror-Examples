/* Kapitel 11 – MMM-Hallo: Aufbau eines Moduls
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
    { module: "MMM-Hallo", position: "top_right", config: { gruss: "Hallo Spiegel!" } }
  ]
};

if (typeof module !== "undefined") { module.exports = config; }
