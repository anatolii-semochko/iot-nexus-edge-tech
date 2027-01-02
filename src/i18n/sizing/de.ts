import type { SizingContent } from "./types";

export const de: SizingContent = {
  seoTitle: "Wie viele Module, Windräder und Batterien? Der Rechner",
  description: "Energiesystem berechnen mit einem echten Jahr aus Preisen, Sonne und Wind: Netz, Module, Windräder, Batterien und Verbrauch. Sehen Sie, ab wann sich mehr nicht lohnt.",
  hero: {
    eyebrow: "Energiesystem auslegen",
    title: "Wie viel Sonne, Wind und Speicher brauchen Sie?",
    lead: "Die erste Batterie arbeitet jeden Tag. Die zehnte wartet auf ihre Gelegenheit. Irgendwo dazwischen liegt die Größe, ab der sich mehr nicht lohnt. Und die lässt sich vor dem Kauf ausrechnen.",
    facts: ["8.736 echte Stunden: ein Jahr Preise, Sonne und Wind", "Netz, Module, Windräder, Batterien und Verbrauch zusammen", "Rechnet in Ihrem Browser, Ihre Zahlen bleiben bei Ihnen"],
    go: "Zum Rechner",
    learn: "Wie das System lernt",
    alt: "Eine Insel bei Nacht: fünf Batterien, jede größer als die vorige, und ein Mensch, der auswählt. Darüber zwei Linien: Die Ersparnis biegt sich, der Preis läuft gerade. Wo der Abstand am größten ist, leuchtet die Batterie",
  },
  intro: {
    eyebrow: "Womit es beginnt",
    title: "Die Ersparnis entsteht schon in der Planung",
    text: [
      "Ein Energiesystem besteht aus Netzanschluss, Erzeugung, Speicher und Verbrauch. Von außen wirken jede Stunde Wetter und Preise darauf ein, und Prognosen sagen, was als Nächstes kommt. All das schlägt direkt auf die Rechnung durch.",
      "Eine zu kleine Batterie fasst die Sonne des Tages nicht, eine zu große steht herum, und ein schwacher Anschluss kann eine billige Stunde nicht nutzen. Das macht später keine Steuerung mehr gut. Rechnen Sie die Größen deshalb aus, bevor Sie etwas kaufen.",
    ],
    cards: [
      { title: "Netz", text: "Es liefert, was fehlt, und nimmt ab, was übrig ist. Die Leistung des Anschlusses bestimmt, wie schnell sich die Batterien in billigen Stunden füllen und wie viel Sonne Sie verkaufen können." },
      { title: "Erzeugung", text: "Jedes Kilowatt Module oder Windrad senkt den Bezug. Am meisten wert ist der Strom, den Sie selbst verbrauchen, verkauft bringt er deutlich weniger. Jedes weitere Kilowatt lohnt sich daher etwas weniger." },
      { title: "Speicher", text: "Er trägt Energie aus der billigen Stunde in die teure. Die Kapazität bestimmt, wie viel, die Leistung, wie schnell. Viel Kapazität mit wenig Leistung wird in der Abendspitze nicht rechtzeitig leer." },
      { title: "Verbrauch", text: "Es zählt nicht nur, wie viel, sondern auch wann. Eine Werkstatt, die tagsüber läuft, nimmt die Sonne direkt. Ein Wohnhaus wacht abends auf und braucht eine Batterie." },
      { title: "Wetter und Preise jetzt", text: "Sonne, Wind, Temperatur und Preis ändern sich stündlich. Je stärker sie schwanken, desto mehr kann eine Batterie verdienen." },
      { title: "Prognosen", text: "Wer Platz für die Sonne von morgen lassen will, muss heute von ihr wissen. In der Demo kosteten Prognosefehler etwa ein Fünftel dessen, was die Batterien hätten sparen können." },
    ],
    halves: {
      alt: "Links wird auf einer Zeichnung eine von drei Batterien gewählt. Rechts arbeitet sie: Sonne und günstige Stunden füllen sie nach der Uhr",
      title: "Das Ergebnis hat zwei Hälften",
      cards: [
        { title: "Die Auslegung", text: "Wie viel wovon aufgestellt wird. Das entscheiden Sie einmal, für Jahre, und damit steht fest, was höchstens zu sparen ist." },
        { title: "Die Nutzung", text: "Wann laden, wann abgeben, was verschieben. Das entscheidet Rasbora jede Stunde neu, um dieser Grenze möglichst nahe zu kommen." },
      ],
      note: "Der Rechner unten nimmt beide Hälften zusammen: Für jede Größe geht er ein ganzes Jahr Stunde für Stunde durch und plant die Batterien so, wie es das System tut.",
    },
  },
  calcSection: {
    title: "Rechner für Module, Windräder und Batterien",
    lead: "Beginnen Sie mit dem Beispiel, das Ihrem Standort am nächsten kommt, und tragen Sie Ihre Zahlen ein. Die Werkstatt ist der Standort aus unserer Demo.",
    note: "Etwas davon steht schon? Setzen Sie den Preis auf 0, dann zählt nur das Neue. Die Gerätepreise in den Beispielen sind Richtwerte vom deutschen Markt 2026. Für den Unterhalt kommen jährlich 2 % des Preises der Module und 3 % des Preises der Windräder dazu.",
  },
  calc: {
    presetsLabel: "Beispiel",
    presets: { workshop: "Werkstatt", office: "Büro", home: "Wohnhaus" },
    groups: { use: "Verbrauch", grid: "Netz", pv: "Module", wind: "Windräder", battery: "Batterien" },
    fields: {
      profile: "Wann Sie verbrauchen", dailyKwh: "Im Schnitt pro Tag, kWh",
      tariff: "Tarif", extraCt: "Aufschlag auf den Börsenpreis, ct/kWh", buyCt: "Bezugspreis, ct/kWh", sellCt: "Einspeisepreis, ct/kWh",
      importKw: "Höchster Bezug, kW", exportKw: "Höchste Einspeisung, kW", demandEurKw: "Leistungspreis, € pro kW und Jahr",
      pvCount: "Anzahl Module", pvW: "Leistung pro Modul, W", pvEurKwp: "Preis mit Montage, € pro kW", pvYears: "Lebensdauer, Jahre",
      windCount: "Anzahl Windräder", windKw: "Leistung pro Windrad, kW", windHubM: "Masthöhe, m", windEurKw: "Preis mit Montage, € pro kW", windYears: "Lebensdauer, Jahre",
      batteryCount: "Anzahl Batterien", batteryKwh: "Kapazität pro Batterie, kWh", batteryKw: "Leistung pro Batterie, kW", batteryEurKwh: "Preis mit Montage, € pro kWh", batteryYears: "Lebensdauer, Jahre",
    },
    profiles: { workshop: "Werkstatt, 7-19 Uhr, am Wochenende weniger", office: "Büro, werktags 8-18 Uhr", shop: "Laden, 8-20 Uhr außer sonntags", constant: "Gleichmäßig rund um die Uhr", home: "Wohnhaus: morgens und abends" },
    tariffs: { market: "Börsenpreis, stündlich", fixed: "Fester Preis" },
    units: { pv: "kW", wind: "kW", battery: "kWh" },
    total: "Zusammen",
    noLimit: "ohne Grenze",
    never: "nie",
    failed: "Die Jahresdaten wurden nicht geladen. Bitte laden Sie die Seite neu.",
    tiles: { before: "Monatsrechnung nur mit Netz", after: "Monatsrechnung mit dem System", invest: "Kosten der Anlagen", payback: "Jahre bis zur Amortisation", own: "Verbrauch selbst gedeckt" },
    over: "Der Anschluss ist zu klein: An {h} Stunden im Jahr reicht die Netzleistung nicht.",
    chart: {
      title: "Wie viel aufstellen?", axis: "Was sich ändert", saving: "Spart pro Monat", cost: "Kostet pro Monat", net: "Differenz",
      best: "am besten", now: "bei Ihnen", perMonth: "€ pro Monat", table: "Dieselben Zahlen als Tabelle",
    },
    verdict: {
      best: "Am besten sind etwa {size} {unit}: Das bringt {net} € im Monat über die eigenen Kosten hinaus.",
      even: "Es kommt gerade auf null heraus: Die Ersparnis deckt kaum die Kosten. Mehr als etwa {size} {unit} sind nicht sinnvoll.",
      more: "Selbst {size} {unit} lohnen sich. Die Grenze setzen hier Dach, Grundstück oder Budget, nicht der Ertrag.",
      none: "Zu diesem Preis lohnt es sich nicht. Ab weniger als {price} € pro {unit} würde es sich rechnen.",
    },
  },
  read: {
    title: "So lesen Sie das Diagramm",
    lead: "Das Diagramm ändert die Größe eines Elements. Alles andere bleibt so, wie Sie es eingetragen haben.",
    cards: [
      { title: "Die türkise Kurve zeigt die Ersparnis", text: "Anfangs steigt sie schnell, dann immer langsamer. Die ersten Kilowattstunden einer Batterie arbeiten fast täglich, die letzten ein paar Mal im Jahr." },
      { title: "Die orange Linie zeigt die Kosten", text: "Der Kaufpreis, verteilt auf die Lebensdauer, dazu der Unterhalt. Doppelt so viel Technik kostet doppelt so viel." },
      { title: "Am besten ist der größte Abstand", text: "Nicht der Schnittpunkt: Dort kommen Sie gerade auf null heraus. Und liegt die orange Linie überall höher, kaufen Sie besser nicht." },
    ],
  },
  decides: {
    eyebrow: "Was entscheidet",
    title: "Warum beim Nachbarn etwas anderes herauskommt",
    lead: "Vier Dinge verschieben das Ergebnis am stärksten. Jedes können Sie im Rechner ausprobieren.",
    cards: [
      { title: "Überschüssige Sonne", text: "Eine Batterie verdient, wenn es tagsüber etwas zu speichern gibt und abends jemand den Strom braucht. Nehmen Sie der Werkstatt Module und Windräder weg, und die Batterien lohnen sich nicht mehr.", alt: "Tagsüber füllen die Module die Batterie, abends versorgt sie das Haus" },
      { title: "Schwankende Preise", text: "Beim Börsenpreis kauft die Batterie in billigen Stunden und liefert in teuren. Beim festen Preis lebt sie allein vom eigenen Überschuss, und in der Werkstatt lohnt sie sich dann nicht mehr.", alt: "Der Preis springt, und die Batterie verdient. Bei gleichbleibendem Preis steht sie still" },
      { title: "Die Höhe des Mastes", text: "In Kassel weht wenig Wind, und auf 37 Metern lohnen sich die Windräder der Werkstatt nicht. Probieren Sie 100 Meter: Dann liefern sie doppelt so viel.", alt: "Ein niedriges Windrad zwischen Bäumen liefert einen Blitz, ein hohes darüber zwei" },
      { title: "Anschluss und Leistungspreis", text: "Viele Betriebe zahlen auch für die höchste Leistung des Jahres. Dann kappt die Batterie diese Spitze, und eine größere lohnt sich. Ihren Satz finden Sie im Preisblatt des Netzbetreibers.", alt: "Die höchsten Balken des Verbrauchs sind an einer Linie gekappt: Die Spitze liefert die Batterie" },
    ],
  },
  own: {
    title: "So wird die Antwort genauer",
    lead: "Der Rechner zeigt die Richtung. Für eine Kaufentscheidung brauchen Sie eigene Daten.",
    steps: [
      { title: "Aufzeichnen, was da ist", text: "Beginnen Sie mit Zähler und Protokoll. Auch ohne Module und Batterien hält Rasbora jede Viertelstunde Verbrauch und Preise fest." },
      { title: "Mehr als eine Jahreszeit abwarten", text: "Nach 55 Wintertagen der Demo hätten sich die Batterien erst in 17 Jahren bezahlt gemacht. Nach einem ganzen Jahr gerechnet sind es neuneinhalb. Im Winter gibt es kaum etwas zu speichern." },
      { title: "Mit eigenen Tagen rechnen", text: "Dieselben Tage laufen mit verschiedenen Größen durch den Plan. Vergleichen Sie diese, nicht den Monat vor dem Kauf mit dem Monat danach." },
      { title: "Nach dem Einbau prüfen", text: "Die tägliche Auswertung zeigt, was das System wirklich gespart hat und wie viel Prognosefehler gekostet haben." },
    ],
  },
  honest: {
    eyebrow: "Ehrlich gesagt",
    title: "Was der Rechner nicht weiß",
    cards: [
      { title: "Ihr Wetter", text: "Sonne und Wind stammen aus Kassel, die Module zeigen mit 30° Neigung nach Süden. Weiter südlich gibt es mehr Sonne, an der Küste mehr Wind." },
      { title: "Künftige Preise", text: "Das ist das Jahr 2026. Das nächste wird anders, und eine Batterie hält fünfzehn." },
      { title: "Ihre kurzen Spitzen", text: "Innerhalb einer Stunde ist der Verbrauch hier gleichmäßig. Eine echte Maschine springt in Sekunden. Das Kappen der Spitzen kann also mehr bringen oder weniger." },
      { title: "Steuern, Kredit und Förderung", text: "Sie fehlen hier, ebenso die Kosten der Steuerung selbst. Die Ersparnis der Batterien ist bereits um ein Fünftel gekürzt: So viel kosteten in der Demo die Prognosefehler." },
    ],
  },
  sources: "Quellen",
};
