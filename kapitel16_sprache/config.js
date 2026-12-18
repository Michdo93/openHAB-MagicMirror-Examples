/* Kapitel 16 – Sprachsteuerung mit MMM-Voice-Offline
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
    { module: "clock", position: "top_left", classes: "everyone" },
    {
      module: "compliments",
      position: "lower_third",
      classes: "default",
      config: {
        compliments: { anytime: ["Schön, dass du da bist."], morning: ["Guten Morgen!"] }
      }
    },
    {
      module: "MMM-openHAB-Items",
      position: "top_right",
      header: "Für Anna",
      classes: "anna",
      config: {
        url: "${OPENHAB_URL}",
        token: "${SECRET_OPENHAB_TOKEN}",
        items: [
          { item: "Bad_Licht_Szene", label: "Badlicht" },
          { item: "Wohnzimmer_Soundsystem_Sender", label: "Playlist", readOnly: true },
          { item: "Wohnzimmer_Soundsystem_Player", label: "Musik" },
          { item: "Schlafzimmer_Temperatur", label: "Schlafzimmer" }
        ]
      }
    },
    {
      module: "MMM-openHAB-Items",
      position: "top_right",
      header: "Für Ben",
      classes: "ben",
      config: {
        url: "${OPENHAB_URL}",
        token: "${SECRET_OPENHAB_TOKEN}",
        items: [
          { item: "Bad_Licht_Szene", label: "Badlicht" },
          { item: "Wohnzimmer_Soundsystem_Sender", label: "Playlist", readOnly: true },
          { item: "Garage_Auto_Ladestand", label: "Auto" },
          { item: "Garten_Temperatur", label: "Draußen" }
        ]
      }
    },
    {
      module: "MMM-ProfileSwitcher",
      config: {
        defaultClass: "default",
        everyoneClass: "everyone",
        includeEveryoneToDefault: true,   // Uhr auch ohne Profil zeigen
        ignoreModules: ["alert", "MMM-ProfileControl", "MMM-openHAB-Remote",
          "MMM-Voice-Offline", "MMM-Face-Gesture"],
        enterMessages: { anna: "Hallo Anna!", ben: "Hallo Ben!" },
        leaveMessages: { anna: "Bis bald, Anna!", ben: "Bis bald, Ben!" }
      }
    },
    {
      module: "MMM-ProfileControl",
      position: "bottom_bar",
      config: { profiles: [["default", "anna", "ben"]] }
    },
    {
      module: "MMM-openHAB-Remote",
      config: {
        url: "${OPENHAB_URL}",
        token: "${SECRET_OPENHAB_TOKEN}",
        items: {
          online: "Spiegel_Online",
          message: "Spiegel_Meldung",
          profile: "Spiegel_Profil",
          person: "Spiegel_Person",
          gesture: "Spiegel_Geste",
          voice: "Spiegel_Sprache"
        },
        voiceInterpreter: true
      }
    },
    {
      module: "MMM-Voice-Offline",
      position: "bottom_left",
      config: {
        language: "de",
        model: "base",
        wakeWords: ["Hallo Spiegel", "Spiegel", "Magic Mirror"],
        profiles: ["anna", "ben"],
        commands: [
          { phrases: ["gute nacht", "ich gehe schlafen"],
            notification: "CURRENT_PROFILE", payload: "default", answer: "Gute Nacht!" }
        ]
      }
    }
  ]
};

if (typeof module !== "undefined") { module.exports = config; }
