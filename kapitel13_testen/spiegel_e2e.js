// Ende-zu-Ende-Test: echter Spiegel im Browser, echtes openHAB (Kapitel 13)
// Vorbereitung: npm install --no-save playwright && npx playwright install chromium
// Aufruf:       node --env-file=config.env kapitel13_testen/spiegel_e2e.js \
//                 http://spiegel:8080
const { chromium } = require("playwright");
const { OpenHABClient, Items } = require("nodejs-openhab-rest-client");
const { ItemTester } = require("nodejs-openhab-test-suite");

const spiegel = process.argv[2] || "http://localhost:8080";
const client = new OpenHABClient(process.env.OPENHAB_URL, null, null,
  process.env.SECRET_OPENHAB_TOKEN, 10);
const items = new Items(client);
const tester = new ItemTester(client);
let fehler = 0;
const pruefen = (ok, text) => {
  console.log(`${ok ? "✔" : "✘"} ${text}`);
  if (!ok) fehler++;
};

(async () => {
  const browser = await chromium.launch();
  const seite = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  await seite.goto(spiegel);
  const wohnzimmer = seite.locator(".MMM-Raumklima", { hasText: "Wohnzimmer" });
  const bad = seite.locator(".MMM-Raumklima", { hasText: "Bad" });

  // 1. Die Werte aus openHAB erscheinen
  await wohnzimmer.locator(".wert").first().waitFor();
  const co2 = await items.getItemState("Wohnzimmer_Raumluft_CO2");
  await seite.waitForTimeout(1000);
  const text = await wohnzimmer.innerText();
  pruefen(text.includes(String(parseInt(co2, 10))),
    `CO₂ aus openHAB (${co2}) steht am Spiegel`);

  // 2. Eine Änderung in openHAB kommt sofort an (SSE)
  await items.postUpdate("Wohnzimmer_Raumluft_CO2", "1250 ppm");
  await seite.waitForTimeout(1000);
  pruefen((await wohnzimmer.innerText()).includes("Lüften"),
    "CO₂ 1250 ppm → Hinweis „Lüften“");

  // 3. Antippen schaltet das Gerät in openHAB
  await items.sendCommand("Bad_Luftentfeuchter_Schalter", "OFF");
  await seite.waitForTimeout(800);
  await bad.locator(".geraet").click();
  await seite.waitForTimeout(1000);
  pruefen(await tester.checkItemHasState("Bad_Luftentfeuchter_Schalter", "ON"),
    "Antippen → Bad_Luftentfeuchter_Schalter ist ON");
  pruefen((await bad.locator(".geraet").innerText()).includes("an"),
    "Der Knopf zeigt „an“");

  await seite.screenshot({ path: "raumklima.png" });
  await items.postUpdate("Wohnzimmer_Raumluft_CO2", co2);         // aufräumen
  await items.sendCommand("Bad_Luftentfeuchter_Schalter", "OFF");
  await browser.close();
  console.log(fehler ? `${fehler} Prüfung(en) fehlgeschlagen`
    : "Alle Prüfungen bestanden");
  process.exit(fehler ? 1 : 0);
})();
