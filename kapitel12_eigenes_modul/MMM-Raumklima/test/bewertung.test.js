// Unit-Tests der Bewertung – laufen ohne openHAB und ohne MagicMirror
const { test } = require("node:test");
const assert = require("node:assert");
const { zahl, bewerten, gesamt } = require("../bewertung.js");

test("Zahlen aus openHAB-Zuständen lesen", () => {
  assert.strictEqual(zahl("21.5 °C"), 21.5);
  assert.strictEqual(zahl("707 ppm"), 707);
  assert.strictEqual(zahl("63 %"), 63);
  assert.strictEqual(zahl("-3,5 °C"), -3.5);
  assert.ok(Number.isNaN(zahl("NULL")));
});

test("Temperatur", () => {
  assert.deepStrictEqual(bewerten("temperatur", "21 °C"), { stufe: "gut", hinweis: "" });
  assert.deepStrictEqual(bewerten("temperatur", "24 °C"),
    { stufe: "maessig", hinweis: "Zu warm" });
  assert.deepStrictEqual(bewerten("temperatur", "15 °C"),
    { stufe: "schlecht", hinweis: "Zu kalt" });
});

test("Luftfeuchte und CO₂", () => {
  assert.strictEqual(bewerten("feuchte", "63 %").stufe, "maessig");
  assert.strictEqual(bewerten("feuchte", "63 %").hinweis, "Lüften oder entfeuchten");
  assert.strictEqual(bewerten("co2", "707 ppm").stufe, "gut");
  assert.deepStrictEqual(bewerten("co2", "1250 ppm"),
    { stufe: "maessig", hinweis: "Lüften" });
  assert.strictEqual(bewerten("co2", "1800 ppm").stufe, "schlecht");
});

test("Unbekannte Werte und Gesamtbewertung", () => {
  assert.strictEqual(bewerten("co2", "UNDEF").stufe, "unbekannt");
  assert.strictEqual(bewerten("druck", "1013 hPa").stufe, "unbekannt");
  assert.strictEqual(gesamt(["gut", "maessig", "gut"]), "maessig");
  assert.strictEqual(gesamt(["gut", "schlecht", "maessig"]), "schlecht");
  assert.strictEqual(gesamt([]), "unbekannt");
});
