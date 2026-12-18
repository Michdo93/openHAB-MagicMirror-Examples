/* MMM-Raumklima – Messwerte bewerten (gut / mäßig / schlecht)
 * Reine Logik ohne MagicMirror: läuft im Browser und in den Tests.
 */
(function (global) {
  // Grenzen: [gut von, gut bis, mäßig von, mäßig bis]
  const GRENZEN = {
    temperatur: [19, 23, 17, 25],     // °C
    feuchte: [40, 60, 30, 70],        // % relative Luftfeuchte
    co2: [0, 1000, 0, 1400]           // ppm
  };
  const HINWEISE = {
    temperatur: { hoch: "Zu warm", tief: "Zu kalt" },
    feuchte: { hoch: "Lüften oder entfeuchten", tief: "Zu trocken" },
    co2: { hoch: "Lüften", tief: "" }
  };

  // "21.5 °C" → 21.5, "707 ppm" → 707, "NULL" → NaN
  function zahl (zustand) {
    const treffer = /-?\d+(?:[.,]\d+)?/.exec(String(zustand));
    return treffer ? parseFloat(treffer[0].replace(",", ".")) : NaN;
  }

  function bewerten (art, zustand) {
    const wert = zahl(zustand);
    const g = GRENZEN[art];
    if (!g || Number.isNaN(wert)) return { stufe: "unbekannt", hinweis: "" };
    if (wert >= g[0] && wert <= g[1]) return { stufe: "gut", hinweis: "" };
    const richtung = wert > g[1] ? "hoch" : "tief";
    const stufe = wert >= g[2] && wert <= g[3] ? "maessig" : "schlecht";
    return { stufe, hinweis: HINWEISE[art][richtung] };
  }

  // Die schlechteste Stufe aller Werte bestimmt die Ampel des Raums
  function gesamt (stufen) {
    for (const s of ["schlecht", "maessig", "gut"]) if (stufen.includes(s)) return s;
    return "unbekannt";
  }

  const api = { zahl, bewerten, gesamt, GRENZEN };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else global.Raumklima = api;
})(this);
