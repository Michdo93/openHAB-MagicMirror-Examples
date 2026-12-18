/* MMM-Hallo – der Teil im Server (Node.js): darf, was ein Browser nicht darf */
const NodeHelper = require("node_helper");
const Log = require("logger");
const os = require("node:os");

module.exports = NodeHelper.create({
  start () {
    Log.info(`${this.name}: node_helper gestartet`);
  },

  socketNotificationReceived (notification, payload) {
    if (notification === "HALLO_START" && !this.timer) {
      this.melden();
      this.timer = setInterval(() => this.melden(), payload.intervall * 1000);
    }
  },

  melden () {
    const minuten = Math.floor(os.uptime() / 60);
    const laufzeit = minuten < 60 ? `${minuten} min`
      : `${Math.floor(minuten / 60)} h ${minuten % 60} min`;
    this.sendSocketNotification("HALLO_RECHNER", { name: os.hostname(), laufzeit });
  },

  stop () {
    clearInterval(this.timer);
  }
});
