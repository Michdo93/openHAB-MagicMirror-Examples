/* MMM-Hallo – das kleinste Modul mit node_helper (Kapitel 11)
 * Zeigt, was der node_helper über den Rechner meldet, und reagiert auf Notifications.
 */
Module.register("MMM-Hallo", {
  defaults: {
    gruss: "Hallo",
    intervall: 10                // Sekunden zwischen zwei Meldungen des node_helper
  },

  getStyles () {
    return ["MMM-Hallo.css"];
  },

  start () {
    this.rechner = null;         // kommt vom node_helper
    this.text = this.config.gruss;
    this.sendSocketNotification("HALLO_START", { intervall: this.config.intervall });
  },

  // Nachrichten vom eigenen node_helper
  socketNotificationReceived (notification, payload) {
    if (notification === "HALLO_RECHNER") {
      this.rechner = payload;
      this.updateDom(300);       // Anzeige neu aufbauen, 300 ms überblenden
    }
  },

  // Nachrichten von anderen Modulen (und vom System)
  notificationReceived (notification, payload, sender) {
    if (notification === "HALLO_TEXT") {
      this.text = payload;
      this.updateDom(300);
    }
  },

  getDom () {
    const wrapper = document.createElement("div");
    wrapper.className = "hallo";
    const gruss = document.createElement("div");
    gruss.className = "bright medium";
    gruss.textContent = this.text;
    wrapper.appendChild(gruss);
    if (this.rechner) {
      const info = document.createElement("div");
      info.className = "dimmed small";
      info.textContent = `${this.rechner.name} läuft seit ${this.rechner.laufzeit}`;
      wrapper.appendChild(info);
    }
    // Antippen schickt eine Notification an alle anderen Module
    wrapper.addEventListener("click", () => {
      this.sendNotification("HALLO_ANGETIPPT", this.text);
    });
    return wrapper;
  }
});
