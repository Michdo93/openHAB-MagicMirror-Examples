/* Kapitel 4 – der erste Spiegel in der VM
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
    {
      module: "compliments",
      position: "lower_third",
      config: {
        compliments: {
          morning: ["Guten Morgen!", "Schön, dass du wach bist."],
          afternoon: ["Hallo!", "Weiter so!"],
          evening: ["Guten Abend!", "Feierabend!"]
        }
      }
    },
    {
      module: "helloworld",
      position: "top_right",
      config: { text: "Hallo aus der VM!" }
    }
  ]
};

if (typeof module !== "undefined") { module.exports = config; }
