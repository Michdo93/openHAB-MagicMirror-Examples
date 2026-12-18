// Dieselbe Verbindung, die die MMM-openHAB-Module im node_helper nutzen:
// nodejs-openhab-rest-client – Zustand lesen, Befehl senden, Ereignisse empfangen.
// Aufruf im Repo-Ordner: node --env-file=config.env kapitel05_openhab/verbindung_testen.mjs
import { OpenHABClient, Items, Events, iterSSEEvents } from "nodejs-openhab-rest-client";

const { OPENHAB_URL, SECRET_OPENHAB_TOKEN } = process.env;
const client = new OpenHABClient(OPENHAB_URL, null, null, SECRET_OPENHAB_TOKEN, 10);
await client.ready;
const items = new Items(client);
const lampe = "Wohnzimmer_Deckenlampe_Schalter";

const vorher = await items.getItemState(lampe);
console.log("Zustand:", vorher);
const anders = vorher === "ON" ? "OFF" : "ON";

const strom = await new Events(client).getEvents(`openhab/items/${lampe}/statechanged`);
setTimeout(() => items.sendCommand(lampe, anders), 500);    // nach 0,5 s umschalten …
setTimeout(() => items.sendCommand(lampe, vorher), 1500);   // … und nach 1,5 s zurück

let anzahl = 0;
for await (const ereignis of iterSSEEvents(strom)) {
  const { value, oldValue } = ereignis.payload;
  console.log(`Ereignis: ${ereignis.topic}  ${oldValue} → ${value}`);
  if (++anzahl === 2) break;
}
strom.abort();
