/* MMM-Raumklima – Raumklima mit Ampel und einem Gerät zum Schalten (Kapitel 12)
 * Eigenes Modul zum Buch „openHAB & MagicMirror²“
 */
/* global Module, Raumklima */
Module.register("MMM-Raumklima", {
  defaults: {
    url: "http://localhost:8080",
    token: "",
    raum: "Raum",
    werte: [],                 // [{ item, art: "temperatur" | "feuchte" | "co2", label }]
    geraet: null               // { item, label } – ein Switch zum Umschalten per Antippen
  },
  EINHEIT: { temperatur: [1, "°C"], feuchte: [0, "%"], co2: [0, "ppm"] },

  getScripts () {
    return [this.file("bewertung.js")];
  },

  getStyles () {
    return ["font-awesome.css", "MMM-Raumklima.css"];
  },

  getTranslations () {
    return { de: "translations/de.json", en: "translations/en.json" };
  },

  getHeader () {
    return this.data.header || this.config.raum;
  },

  start () {
    this.zustaende = {};       // item → Zustand aus openHAB
    this.verbunden = true;
    this.sendSocketNotification("RK_START", { id: this.identifier, config: this.config });
  },

  socketNotificationReceived (notification, p) {
    if (p.id !== this.identifier) return;          // Nachricht für eine andere Instanz
    if (notification === "RK_WERT") this.zustaende[p.item] = p.zustand;
    if (notification === "RK_VERBINDUNG") this.verbunden = p.ok;
    this.updateDom(200);
  },

  formatieren (art, zustand) {
    const zahl = Raumklima.zahl(zustand);
    if (Number.isNaN(zahl)) return "–";
    const [stellen, einheit] = this.EINHEIT[art] || [1, ""];
    return `${zahl.toFixed(stellen).replace(".", ",")} ${einheit}`;
  },

  getDom () {
    const wrapper = document.createElement("div");
    wrapper.className = "raumklima small";
    if (!this.verbunden) {
      wrapper.innerHTML = `<span class="dimmed">${this.translate("OFFLINE")}</span>`;
      return wrapper;
    }
    const stufen = [];
    const hinweise = [];
    for (const w of this.config.werte) {
      const zustand = this.zustaende[w.item];
      const b = Raumklima.bewerten(w.art, zustand);
      stufen.push(b.stufe);
      if (b.hinweis) hinweise.push(this.translate(b.hinweis));
      const zeile = document.createElement("div");
      zeile.className = `wert ${b.stufe}`;
      zeile.innerHTML = `<span class="punkt"></span>` +
        `<span class="label">${w.label || this.translate(w.art.toUpperCase())}</span>` +
        `<span class="bright">${this.formatieren(w.art, zustand)}</span>`;
      wrapper.appendChild(zeile);
    }
    if (hinweise.length) {
      const h = document.createElement("div");
      h.className = `hinweis ${Raumklima.gesamt(stufen)}`;
      h.textContent = [...new Set(hinweise)].join(" · ");
      wrapper.appendChild(h);
    }
    if (this.config.geraet) wrapper.appendChild(this.geraetDom());
    return wrapper;
  },

  geraetDom () {
    const g = this.config.geraet;
    const an = this.zustaende[g.item] === "ON";
    const knopf = document.createElement("div");
    knopf.className = `geraet ${an ? "an bright" : "dimmed"}`;
    knopf.innerHTML = `<i class="fa fa-power-off"></i> ${g.label}: ` +
      `${this.translate(an ? "AN" : "AUS")}`;
    knopf.addEventListener("click", () => {
      this.sendSocketNotification("RK_SCHALTEN",
        { id: this.identifier, item: g.item, befehl: an ? "OFF" : "ON" });
    });
    return knopf;
  }
});
