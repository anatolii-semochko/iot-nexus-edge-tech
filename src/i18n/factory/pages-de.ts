// The Factory section's pages - German, written as the original (2026-11-20; iot memory "Ukrainian / German texts").
import type { FactoryContent } from "./types";

export const pages: FactoryContent = {
  overview: {
    title: "Fabrik: eine Metallwerkstatt mit Eloxallinie",
    description:
      "Eine kleine Metallwerkstatt, die Nexus Edge vom Stangenmaterial bis zur Palette führt: Säge, CNC, Eloxallinie mit automatischem Transportwagen, Chemie und Abwasser, Ofen, Prüfung. Live in der Demo, mit der Wirtschaftlichkeit der Automatisierung.",
    eyebrow: "Lösungen",
    lead: "Eine kleine Werkstatt fertigt Aluminiumteile von der Stange bis zur Palette. Sie sägt die Rohlinge, bearbeitet sie auf CNC-Maschinen, eloxiert sie auf einer Linie mit automatischem Transportwagen, trocknet sie, prüft die Schicht und verpackt sie. Die Linie läuft rund um die Uhr, die CNC in zwei Schichten - über tausend Teile am Tag. Nexus Edge führt die ganze Werkstatt, und die Demo zeigt sie live.",
    toc: { route: "Die Werkstatt", live: "Live", pages: "Automatisierung und Wirtschaftlichkeit", people: "Menschen" },
    route: {
      eyebrow: "Die Werkstatt",
      title: "Sieben Bereiche und der Weg eines Teils",
      lead: "Durch die ersten fünf Bereiche läuft ein Teil genau in dieser Reihenfolge; die beiden anderen halten die Linie in Gang.",
      zones: [
        { title: "Rohlinge und Säge", text: "Das Stangenlager mit Legierung, Abmessung und verbleibenden Metern und eine Bandsäge. Sie sägt die Rohlinge für die Maschine, die sie als erste braucht." },
        { title: "CNC-Bearbeitung", text: "Zwei Bearbeitungszentren. Man sieht ihren Zustand (läuft, Rüsten, wartet, Werkzeugwechsel), die gezählten Teile, die OEE jeder Schicht und den Strom." },
        {
          title: "Eloxallinie",
          text: "Acht Bäder: Entfetten, Spülen, Beizen, Spülen, Eloxieren, Spülen, Färben, Verdichten. Der Transportwagen darüber setzt die Warenträger nach Rezept von Bad zu Bad; der Gleichrichter speist das Eloxalbad, der Kühler hält es auf 20 °C.",
        },
        { title: "Trockenofen", text: "Übernimmt die Warenträger von der Linie, trocknet sie nach Zeit und Temperatur und übergibt die Chargen an die Prüfung." },
        { title: "Prüfung und Verpackung", text: "Die Schichtdicke einer Stichprobe, gute und abgelehnte Teile, die Paletten." },
        {
          title: "Chemie und Abwasser",
          text: "Aus den Behältern der Konzentrate speisen Dosierpumpen die Bäder. Das Spülwasser durchläuft Neutralisation, Absetzbecken und Kammerfilterpresse, bevor es in die Kanalisation geht.",
        },
        { title: "Versorgung", text: "Druckluft, der Prozesskühler und das VE-Wasser für die Spülen." },
      ],
      batch: "Durch die ganze Werkstatt läuft die Charge. Vom Sägeschnitt bis zur Palette sieht man, wo sie gerade ist, was mit ihr geschieht, wann sie fertig wird und wie viel Strom sie gebraucht hat.",
      picAlt: "Die Metallwerkstatt von oben: Rohlinge und Säge, zwei CNC-Maschinen, die Eloxallinie mit Transportwagen, Chemie und Abwasser, Versorgung, Ofen, Prüfung und Verpackung",
    },
    live: {
      eyebrow: "Live",
      title: "Die Werkstatt läuft in der Demo",
      text: [
        "Die Werkstatt in der Demo ist die Simulation einer echten. Der Transportwagen hebt einen Warenträger aus dem Bad, lässt ihn abtropfen, fährt ihn weiter und senkt ihn ins nächste Bad; über jedem Warenträger zählt ein Timer seinen Schritt herunter. Die Türen der CNC-Maschinen öffnen sich zum Rüsten, hinter dem Glas arbeitet der Spindelkopf, die Säge schiebt die Stange vor und sägt, und die Pumpen der Chemie laufen an, wenn ein Bad es braucht.",
        "Ein Gast sieht die Werkstatt so wie der Schichtmeister: den Plan, das Fenster jedes Bereichs mit Zahlen und Kurven, die Chargen in Arbeit, die Warnungen.",
      ],
      demo: "Die Werkstatt in der Demo öffnen",
    },
    pages: {
      eyebrow: "Im Detail",
      title: "Was automatisiert ist - und was es wert ist",
      automation: { title: "Was automatisiert ist und wie", text: "Bereich für Bereich: was ein Mensch von Hand tat, was Nexus Edge jetzt tut und womit, was bei den Menschen bleibt." },
      economics: {
        title: "Die Wirtschaftlichkeit der Automatisierung",
        text: "Wie viele Stunden frei werden und was sie den Arbeitgeber kosten, welche Investition nötig ist und wann sie sich amortisiert - mit einem Rechner für den eigenen Betrieb.",
      },
    },
    people: {
      eyebrow: "Menschen",
      title: "Die Menschen bleiben - bei der Arbeit, für die sie gebraucht werden",
      lead: "Die Automatisierung übernimmt, was sich nach der Uhr wiederholt: umsetzen, Zeiten überwachen, aufschreiben, Kontrollgänge. Was Hände und Urteil braucht, bleibt bei den Menschen - und jetzt haben sie Zeit dafür.",
      points: [
        "Sie beladen und entladen die Warenträger",
        "Sie prüfen die Teile und messen die Schicht",
        "Sie analysieren die Bäder und entscheiden bei einer Abweichung",
        "Sie rüsten die CNC-Maschinen und starten neue Aufträge",
      ],
    },
  },
  automation: {
    title: "Fabrik: was automatisiert ist und wie",
    description: "Bereich für Bereich durch eine Metallwerkstatt mit Eloxallinie: was ein Mensch von Hand tat, was Nexus Edge jetzt tut, mit welchen Knoten und Prozessen, was bei den Menschen bleibt.",
    lead: "Für jeden Bereich steht hier, was ein Mensch von Hand tat, was Nexus Edge jetzt tut und womit, und was bei den Menschen bleibt. Die Mittel sind die der Plattform selbst: Knoten mit ihren Geräten, Prozesse, die die Modelle rechnen und die Ausgänge schalten, Warnungen, der Verlauf.",
    labels: { before: "Von Hand", now: "Mit Nexus Edge", how: "Womit", people: "Bleibt bei den Menschen" },
    zones: [
      {
        key: "line",
        title: "Eloxallinie",
        before: [
          "Ein Kranführer setzte jeden Warenträger durch acht Bäder - neun Umsetzungen - und achtete darauf, wie lange er in jedem Bad blieb und ob er abgetropft war.",
          "Den Strom am Gleichrichter stellte man von Hand auf die Fläche des Warenträgers ein; Amperestunden und die Zeit bis zur Schichtdicke rechnete man auf Papier.",
          "Zweimal pro Schicht ging jemand alle Bäder ab und trug Temperatur und Füllstand ins Protokoll ein.",
          "Das Chargenprotokoll wurde von Hand geführt: Bäder, Zeiten, Strom, Schichtdicke.",
        ],
        now: [
          "Der Prozess der Linie fährt den Transportwagen nach Rezept: heben, abtropfen, fahren, senken. Zu einem Warenträger kommt er zehn Sekunden vor dem Ende seines Schritts und wartet über dem Bad.",
          "Er stellt die Stromdichte ein, zählt die Amperestunden und die Schicht jedes Warenträgers - nach der 720er-Regel etwa 20 µm in 45 Minuten bei 1,5 A/dm².",
          "Jedes Bad hat seine Temperatur- und Füllstandsensoren und seinen Thermostat; verlässt ein Bad seinen Bereich, kommt eine Warnung.",
          "Bäder, Zeiten, Strom und Schichtdicke jedes Warenträgers gehen von selbst in den Verlauf.",
        ],
        how: [
          "Knoten: process-bath (Temperatur, Füllstand, Heizung oder Kühlung), hoist (Position, Hub), rectifier",
          "Prozess: anodizing-line - das Rezept, der Fahrplan des Transportwagens, die Modelle der Bäder",
          "Das Panel: der fahrende Transportwagen und der Schritt-Timer über jedem Warenträger",
        ],
        people: ["Warenträger be- und entladen", "Die Bäder titrieren", "Entscheiden, wenn etwas schiefgeht"],
      },
      {
        key: "chem",
        title: "Chemie und Abwasser",
        before: [
          "In jeder Schicht prüfte jemand die Konzentration der Bäder und dosierte die Konzentrate von Hand nach.",
          "Den Vorrat an Konzentraten schätzte man nach Augenmaß und bestellte, wenn ein Behälter fast leer aussah.",
          "Mehrmals am Tag wurde der pH-Wert des Abwassers gemessen, das Reagenz dosiert und das Betriebstagebuch geführt - die Abwasserverordnung (AbwV) verlangt ein Betriebstagebuch mit den Ergebnissen der Selbstüberwachung.",
        ],
        now: [
          "Jeder Warenträger schleppt aus jedem Bad, das er verlässt, etwas Lösung aus. Fällt die Konzentration aus ihrem Bereich, dosiert die Dosierpumpe Konzentrat nach.",
          "Für jeden Behälter sind Füllstand, Verbrauch pro Tag und Reichweite in Tagen bekannt. Eine Warnung erinnert an die Bestellung, eine kritische Meldung kommt, bevor die Dosierung stoppt.",
          "Die Förderpumpe leert den Sammelbehälter nach seinen Füllständen, die Pumpen für Lauge und Säure halten den pH-Wert der Neutralisation, und die Kammerfilterpresse presst den Schlamm aus dem Absetzbecken zu Filterkuchen. Das Betriebstagebuch entsteht aus den gemessenen Reihen.",
        ],
        how: [
          "Knoten: chemical-tank (Füllstand, Dosierpumpe), wastewater-treatment (Füllstände, pH, Durchfluss, Pumpen, Presse)",
          "Prozess: chem-wastewater - Behälter, Dosierung, Abwasserbehandlung",
          "Das Panel: die Ströme laufen durch die Rohre, solange ihre Pumpen arbeiten",
        ],
        people: ["Die Badanalyse und ihre Korrekturen", "Lieferungen annehmen", "Die Filterkuchen abfahren"],
      },
      {
        key: "machining",
        title: "Rohlinge und CNC-Bearbeitung",
        before: [
          "Den Zustand jeder Maschine trug man ins Schichtprotokoll ein; die OEE rechnete man am Ende von Hand.",
          "Der Säger fragte herum, was zu sägen sei; das Stangenmaterial zählte man im Lager.",
        ],
        now: [
          "Zustand und Zähler der Maschinen werden direkt gelesen, die OEE wird für jede Schicht gerechnet.",
          "Die Säge sägt für die Maschine mit den wenigsten Rohlingen. Man sieht, wie viele Meter jeder Stange übrig sind, und die Lieferung kommt, bevor sie ausgeht.",
        ],
        how: [
          "Knoten: cnc-machine (Leistung, Spindel, Zyklus), band-saw",
          "Prozess: machining - Aufträge, Säge, OEE",
          "Das Panel: die Tür öffnet sich zum Rüsten, hinter dem Glas arbeitet der Spindelkopf",
        ],
        people: ["Die Maschine rüsten und das erste Teil prüfen", "Werkzeuge wechseln"],
      },
      {
        key: "ovenQc",
        title: "Trockenofen, Prüfung und Verpackung",
        before: ["Jemand behielt die Warteschlange von der Linie und die Trockenzeit jeder Charge im Blick.", "Die Messwerte der Schichtdicke schrieb man auf; gute und abgelehnte Teile und Paletten zählte man von Hand."],
        now: ["Der Prozess des Ofens übernimmt die Warenträger von der Linie, misst ihre Zeit und übergibt sie an die Prüfung.", "Das Schichtdickenmessgerät schreibt jeden Messwert gleich in die Charge; Ausschuss und Paletten werden von selbst gezählt."],
        how: ["Knoten: drying-oven, coating-gauge", "Prozesse: drying-oven, quality-control"],
        people: ["Die Sichtprüfung der Teile und die Messung selbst"],
      },
      {
        key: "utilities",
        title: "Versorgung",
        before: ["Kontrollgänge an Kompressor, Kühler und VE-Anlage mit Notizen."],
        now: [
          "Druck, Temperaturen und die Leitfähigkeit des VE-Wassers werden laufend gemessen. Der Kompressor lädt nach seinem Druckband, während einer Regeneration übernimmt die zweite VE-Säule, Warnungen kommen rechtzeitig, und der Strom wird gezählt.",
        ],
        how: ["Knoten: air-compressor, process-chiller, di-water", "Prozess: shop-utilities"],
        people: ["Die Wartung der Anlagen"],
      },
      {
        key: "shop",
        title: "Die Werkstatt im Ganzen",
        before: ["Den Schichtbericht und den monatlichen Energiebericht stellte man von Hand zusammen."],
        now: [
          "Der Schichtbericht (gefertigt, Ausschuss, Strom) und der monatliche Energiebericht entstehen von selbst.",
          "Die Werkstatt ist ein Verbraucher des Standorts mit eigenem Zähler und Konto im Ledger; die Tagesspitze ist der höchste 15-Minuten-Mittelwert, so wie das Netz sie abrechnet. Die Bäder werden nach dem Preis geheizt: in den günstigen Stunden bis an den oberen Rand ihres Bereichs, in den teuren am unteren - nie darüber hinaus.",
          "Der KI-Assistent kennt die ganze Werkstatt: Er erstellt den Schichtbericht und sagt, was als Nächstes kommt, zeigt den Weg einer Charge und findet, was nicht stimmt und warum.",
        ],
        how: ["Prozess: metal-shop - Übersicht, Chargen, Spitze; Energy Field und Energy Ledger", "KI-Werkzeuge: metalShop.shift, metalShop.batch, metalShop.anomalies"],
        people: [],
      },
    ],
  },
  economics: {
    title: "Fabrik: die Wirtschaftlichkeit der Automatisierung",
    description: "Wie viele Stunden Handarbeit die Automatisierung einer Metallwerkstatt übernimmt, was sie den Arbeitgeber kosten, welche Investition sie braucht und wann sie sich amortisiert - mit Rechner.",
    lead: "Wie viele Stunden Handarbeit die Automatisierung übernimmt, was sie den Arbeitgeber kosten, welche Investition sie braucht und wann sie sich amortisiert. Die Zahlen stammen aus der Werkstatt der Demo; im Rechner unten setzen Sie Ihre eigenen ein.",
    method: {
      title: "So rechnen wir",
      text: [
        "Wir rechnen aus Sicht des Arbeitgebers, denn es ist seine Investition und seine Ersparnis. Für jede Tätigkeit nehmen wir die Minuten von Hand, die Minuten, die mit Nexus Edge bleiben, und wie oft sie bei den Mengen der Werkstatt im Monat vorkommt. Die Differenz sind die Stunden, die die Automatisierung übernimmt. Wir multiplizieren sie mit dem, was eine Arbeitsstunde den Arbeitgeber kostet. Dieser Ersparnis stehen die Investition (Hardware und die Arbeit des Integrators) und die laufenden Kosten gegenüber.",
        "Die Mengen der Werkstatt in der Demo: ein Warenträger alle 48 Minuten rund um die Uhr (rund 30 Warenträger und 1200 Teile am Tag), die CNC in zwei Schichten an Werktagen. Der Satz: {rate} € je Arbeitsstunde im Produzierenden Gewerbe (Destatis, 2025) - alles, was ein Arbeitgeber für eine Stunde zahlt, Bruttolohn und seine Beiträge. Zum Vergleich: Der Bruttoverdienst einer Fachkraft liegt bei {gross} € im Monat, und eine Vollzeitstelle mit 160 Stunden kostet den Arbeitgeber rund {post} €. Die Minuten je Tätigkeit sind unsere Schätzungen; im Rechner lassen sie sich ändern, ebenso die Mengen und der Satz.",
      ],
    },
    result: {
      title: "Das Ergebnis für die Werkstatt der Demo, im Monat",
      total: "Die Automatisierung übernimmt {share} der Handarbeitszeit der Werkstatt: {freed} Personenstunden im Monat, rund {people} Vollzeitstellen und {eur} € im Monat.",
      notCut: "Das ist kein Stellenabbau. Die frei gewordenen Menschen wechseln zu der Arbeit, die keine Maschine übernimmt: Sie beladen Warenträger, prüfen Teile, rüsten die CNC, analysieren die Bäder und nehmen neue Aufträge an. Dieselben Menschen schaffen mehr.",
      careful: "Die Schätzung ist vorsichtig, denn sie zählt nur die Tätigkeiten selbst. Eine handbediente Linie rund um die Uhr braucht in jeder Schicht einen Menschen am Kran, auch wenn gerade nichts umzusetzen ist; die automatische Linie läuft nachts allein.",
      peopleRow: "Bleibt bei den Menschen: beladen, prüfen, titrieren",
      totalRow: "Summe",
    },
    capex: {
      title: "Die Investition",
      lead: "Was eine Werkstatt mit handbedienter Linie braucht, in der der Kran per Hängetaster gesteuert wird und die Bäder keine Sensoren haben:",
      note: "Die Stunde des Integrators kostet {eng} € (freiberufliche Entwickler in Deutschland verlangen im Median 90 € netto, die Hälfte zwischen 80 und 100 €). Die laufenden Kosten für Support, Updates und Ersatzsensoren betragen {run} € im Monat. Die Preise sind Schätzungen auf Listenpreisniveau; der Stillstand der Linie während des Umbaus ist nicht berücksichtigt.",
    },
    payback: {
      title: "Die Amortisation",
      useful: "Nicht die ganze frei gewordene Zeit fließt in nützliche Arbeit, ein Teil geht zwischen den Aufgaben verloren. Deshalb rechnet die Amortisation nur mit dem Anteil, der nützlich wird, standardmäßig {usefulShare}: {eurAll} € × {usefulShare} = {eurUseful} € im Monat.",
      formula: "{capex} € / ({eurUseful} € - {run} €) im Monat ≈ {payback} Monate",
      why: "Die Frist ist kurz, weil der teuerste Posten, die Automatisierung des Transportwagens, auch die meisten Stunden übernimmt. Wenn es keine andere Arbeit für die Menschen gibt, ist der nützliche Anteil kleiner und die Frist länger: Bei 50 % sind es rund {payback50} Monate.",
    },
    profiles: {
      title: "Drei Betriebe",
      cols: { profile: "Betrieb", what: "Was er hat", freed: "Frei, Std. im Monat", share: "Anteil", people: "Stellen", eur: "€ im Monat (nützlich)", capex: "Investition, €", payback: "Amortisation" },
      what: {
        small: "1 Linie in 2 Schichten an Werktagen, 12 Warenträger am Tag; 1 CNC in 1 Schicht",
        medium: "1 Linie rund um die Uhr, 30 Warenträger am Tag; 2 CNC in 2 Schichten (die Demo)",
        large: "2 Linien mit je 10 Bädern rund um die Uhr, 64 Warenträger am Tag; 6 CNC in 3 Schichten",
      },
    },
    calculator: { title: "Rechnen Sie es für Ihren Betrieb aus", lead: "Wählen Sie ein Profil, um die Größenordnung zu sehen, und setzen Sie dann Ihre eigenen Mengen, Sätze und Minuten ein." },
  },
  common: { back: "Fabrik", sources: "Quellen", demo: "Die Werkstatt in der Demo öffnen", months: "Monate" },
};
