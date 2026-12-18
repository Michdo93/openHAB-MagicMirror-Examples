/* Kapitel 19 – openHAB-Items auf zwei Seiten verteilen
 * Zwei Instanzen von MMM-openHAB-Items, jede mit eigener Klasse; MMM-pages zeigt
 * je Seite eine Klasse. Die Uhr steht auf allen Seiten.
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
      module: "MMM-pages",
      config: {
        modules: [["seite1"], ["seite2"]],   // Seite 1 zeigt Klasse seite1, Seite 2 seite2
        fixed: ["clock", "alert", "MMM-page-indicator"]
      }
    },
    { module: "MMM-page-indicator", position: "bottom_bar" },
    {
      module: "MMM-openHAB-Items",
      position: "top_right",
      header: "Licht",
      classes: "seite1",                     // gehört zu Seite 1
      config: {
        url: "${OPENHAB_URL}",
        token: "${SECRET_OPENHAB_TOKEN}",
        items: [
          { item: "Wohnzimmer_Deckenlampe_Schalter", label: "Wohnzimmer" },
          { item: "Bad_Licht", label: "Bad" },
          { item: "Wohnzimmer_Farblampe_Farbe", label: "Farblampe" }
        ]
      }
    },
    {
      module: "MMM-openHAB-Items",
      position: "top_right",
      header: "Klima und Energie",
      classes: "seite2",                     // gehört zu Seite 2
      config: {
        url: "${OPENHAB_URL}",
        token: "${SECRET_OPENHAB_TOKEN}",
        controls: false,
        items: [
          { item: "Wohnzimmer_Thermostat_Ist", label: "Wohnzimmer" },
          { item: "Bad_Luftfeuchte", label: "Bad Luftfeuchte" },
          "Technik_PV_Leistung"
        ]
      }
    }
  ]
};

if (typeof module !== "undefined") { module.exports = config; }
