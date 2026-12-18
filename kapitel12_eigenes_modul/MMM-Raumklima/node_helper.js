/* MMM-Raumklima – node_helper: Verbindung zu openHAB mit nodejs-openhab-rest-client
 *  - beim Start: alle Items einmal lesen
 *  - danach: Ereignisstrom (SSE) offen halten und jede Änderung weitergeben
 *  - Klick auf das Gerät: sendCommand
 */
const NodeHelper = require("node_helper");
const Log = require("logger");
const {
  OpenHABClient, Items, Events, iterSSEEvents
} = require("nodejs-openhab-rest-client");

module.exports = NodeHelper.create({
  start () {
    this.raeume = {};                      // je Modulinstanz: Client, Items, Strom
  },

  async socketNotificationReceived (notification, p) {
    if (notification === "RK_START") await this.verbinden(p.id, p.config);
    if (notification === "RK_SCHALTEN") {
      const raum = this.raeume[p.id];
      if (raum) await raum.items.sendCommand(p.item, p.befehl);
    }
  },

  async verbinden (id, k) {
    if (this.raeume[id]) {                 // Seite neu geladen: nur den Zustand neu senden
      await this.allesLesen(id);
      return;
    }
    const client = new OpenHABClient(k.url, null, null, k.token, 10);
    const raum = { client, items: new Items(client), namen: this.itemNamen(k) };
    raum.aktiv = true;
    this.raeume[id] = raum;
    await this.allesLesen(id);
    this.beobachten(id);
  },

  itemNamen (k) {
    const namen = k.werte.map((w) => w.item);
    if (k.geraet) namen.push(k.geraet.item);
    return namen;
  },

  async allesLesen (id) {
    const raum = this.raeume[id];
    for (const name of raum.namen) {
      const item = await raum.items.getItem(name);
      if (item.error) {
        Log.warn(`${this.name}: ${name}: ${item.error}`);
        continue;
      }
      this.sendSocketNotification("RK_WERT", { id, item: name, zustand: item.state });
    }
  },

  // Ereignisstrom offen halten; bricht er ab, nach einer Pause neu verbinden
  async beobachten (id) {
    const raum = this.raeume[id];
    const themen = raum.namen.map((n) => `openhab/items/${n}/statechanged`).join(",");
    let pause = 1000;
    while (raum.aktiv) {
      const strom = await new Events(raum.client).getEvents(themen);
      if (strom.error) {
        this.sendSocketNotification("RK_VERBINDUNG", { id, ok: false, text: strom.error });
      } else {
        this.sendSocketNotification("RK_VERBINDUNG", { id, ok: true });
        pause = 1000;
        try {
          for await (const e of iterSSEEvents(strom)) {
            const name = e.topic.split("/")[2];
            const zustand = e.payload.value;
            this.sendSocketNotification("RK_WERT", { id, item: name, zustand });
          }
        } catch (fehler) {
          const text = fehler.message;
          this.sendSocketNotification("RK_VERBINDUNG", { id, ok: false, text });
        }
      }
      await new Promise((ok) => setTimeout(ok, pause));
      pause = Math.min(pause * 2, 30000);
      if (raum.aktiv) await this.allesLesen(id);   // verpasste Änderungen nachholen
    }
  },

  stop () {
    for (const raum of Object.values(this.raeume)) raum.aktiv = false;
  }
});
