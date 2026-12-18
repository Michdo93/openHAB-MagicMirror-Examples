// Live-Test gegen openHAB mit nodejs-openhab-test-suite:
// Gibt es die Items aus der Konfiguration, haben sie den richtigen Typ,
// lässt sich das Gerät schalten?
// Aufruf: node --env-file=config.env --test test/*.test.js
const { test } = require("node:test");
const assert = require("node:assert");
const { OpenHABClient } = require("nodejs-openhab-rest-client");
const { ItemTester } = require("nodejs-openhab-test-suite");

const { OPENHAB_URL, SECRET_OPENHAB_TOKEN } = process.env;
const ohne = !OPENHAB_URL && "OPENHAB_URL fehlt – Live-Test übersprungen";
const neuerTester = () =>
  new ItemTester(new OpenHABClient(OPENHAB_URL, null, null, SECRET_OPENHAB_TOKEN, 10));

const ERWARTET = {
  Wohnzimmer_Thermostat_Ist: "Number:Temperature",
  Wohnzimmer_Raumluft_Feuchte: "Number:Dimensionless",
  Wohnzimmer_Raumluft_CO2: "Number:Dimensionless",
  Bad_Luftfeuchte: "Number:Dimensionless",
  Bad_Luftentfeuchter_Schalter: "Switch"
};

test("Items der Konfiguration gibt es mit dem richtigen Typ", { skip: ohne }, async () => {
  const tester = neuerTester();
  for (const [item, typ] of Object.entries(ERWARTET)) {
    assert.ok(await tester.doesItemExist(item), `${item} fehlt`);
    assert.ok(await tester.checkItemIsType(item, typ), `${item} ist kein ${typ}`);
  }
});

test("Das Gerät lässt sich ein- und ausschalten", { skip: ohne }, async () => {
  const tester = neuerTester();
  assert.ok(await tester.testSwitch("Bad_Luftentfeuchter_Schalter", "ON", "ON", 5));
  assert.ok(await tester.testSwitch("Bad_Luftentfeuchter_Schalter", "OFF", "OFF", 5));
});
