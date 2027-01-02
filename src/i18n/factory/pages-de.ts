// The Factory section's pages - German, written as the original (2026-11-20; iot memory "Ukrainian / German texts").
import type { FactoryContent } from "./types";

export const pages: FactoryContent = {
  overview: {
    title: "Fabrik: eine Metallwerkstatt mit Eloxallinie",
    description:
      "Eine kleine Metallwerkstatt, die Rasbora vom Stangenmaterial bis zur Palette führt: Säge, CNC, Eloxallinie mit automatischem Transportwagen, Chemie und Abwasser, Ofen, Prüfung. Live in der Demo, mit der Wirtschaftlichkeit der Automatisierung.",
    eyebrow: "Lösungen",
    lead: "Eine kleine Werkstatt fertigt Aluminiumteile von der Stange bis zur Palette. Sie sägt die Rohlinge, bearbeitet sie auf CNC-Maschinen, eloxiert sie auf einer Linie mit automatischem Transportwagen, trocknet sie, prüft die Schicht und verpackt sie. Die Linie läuft rund um die Uhr, die CNC in zwei Schichten - über tausend Teile am Tag. Rasbora führt die ganze Werkstatt, und die Demo zeigt sie live.",
    toc: { route: "Die Werkstatt", live: "Live", pages: "Automatisierung und Wirtschaftlichkeit" },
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
      automation: { title: "Was automatisiert ist und wie", text: "Bereich für Bereich: was ein Mensch von Hand tat, was Rasbora jetzt tut und womit, was bei den Menschen bleibt." },
      economics: {
        title: "Die Wirtschaftlichkeit der Automatisierung",
        text: "Wie viele Stunden frei werden und was sie den Arbeitgeber kosten, welche Investition nötig ist und wann sie sich amortisiert - mit einem Rechner für den eigenen Betrieb.",
      },
    },
  },
  automation: {
    title: "Fabrik: was automatisiert ist und wie",
    description: "Ein Leitfaden zur Automatisierung einer Metallwerkstatt mit Eloxallinie: wie man anfängt, wie Mensch und Automatik als eine Linie arbeiten, was sich in jedem Bereich ändert und wie die Einführung abläuft - mit Rasbora.",
    lead: "Ein Leitfaden für den Weg einer Werkstatt von der Handarbeit zur Automatisierung: wie man anfängt, wie Mensch und Automatik als eine Linie arbeiten, was sich in jedem Bereich ändert und wie die Einführung abläuft. Alles hier ist aus den Bausteinen der Plattform gebaut: Knoten mit ihren Geräten, Prozesse, die die Modelle rechnen und die Ausgänge schalten, Bedienpanels mit Tastern, Warnungen, der Verlauf.",
    labels: { before: "Von Hand", now: "Mit Rasbora", how: "Womit", handover: "Wo Mensch und Automatik sich treffen", people: "Bleibt bei den Menschen" },
    toc: { approach: "Wie anfangen", together: "Mensch und Automatik", zones: "Bereich für Bereich", rollout: "Einführung", faq: "Fragen" },
    approach: {
      title: "Wie man Automatisierung angeht",
      lead: "Nicht mit der Hardware. Eine Werkstatt wird gut automatisiert, wenn zuerst klar ist, woraus die Arbeit besteht, welchen Teil eine Maschine besser kann und wo Maschine und Mensch einander die Arbeit übergeben.",
      steps: [
        { title: "1. Den Prozess beschreiben", text: "Ihn mit denen durchgehen, die ihn machen: jede Tätigkeit, ihre Dauer, wer sie tut, wie oft und was worauf wartet. So wurde auch die Werkstatt der Demo geplant - sieben Bereiche entlang des Wegs eines Teils, von der Stange bis zur Palette." },
        { title: "2. Die Arbeit aufteilen", text: "Der Automatik, was sich nach der Uhr wiederholt und sich messen lässt: die Warenträger nach Rezept von Bad zu Bad umsetzen, Temperatur und Chemie der Bäder halten, aufschreiben. Den Menschen, was Hände und Urteil braucht: Teile aus der Kiste auf den Warenträger zu stecken ist zu vielfältig, um es zu vernünftigen Kosten zu automatisieren - das bleibt beim Menschen, ebenso die Titration, das erste Teil und die Entscheidung bei einer Abweichung." },
        { title: "3. Die Übergabe planen", text: "Wo Mensch und Maschine sich treffen, festlegen, wer auf wen wartet und wie jeder dem anderen meldet, dass sein Schritt fertig ist. Sonst steht die Automatik und wartet, oder ein Mensch steht für alle Fälle daneben." },
        { title: "4. Messen und verbessern", text: "Die Zeit in jedem Zustand zählen, für Maschinen und Menschen: arbeitet, wartet, ist unterwegs. Den Engpass und seine Verluste finden. Rasbora zählt das vom ersten Tag an - die Popups für Effizienz und Auslastung der Werkstatt zeigen es." },
      ],
    },
    together: {
      title: "Mensch und Automatik - eine Linie",
      lead: "Automatik und Menschen werden nur dann eine Linie, wenn jeder weiß, wann der andere fertig ist. Vier einfache Regeln tragen das:",
      rules: [
        { title: "Die Maschine wartet auf den Menschen", text: "Der Kran holt keinen Warenträger aus der Beladestation, bevor die Teile aufgesteckt sind, und senkt nie einen Warenträger in eine Station, die noch belegt ist." },
        { title: "Der Mensch sagt „fertig“", text: "Ein grüner Taster an jedem Posten: Warenträger bestückt, Teile abgenommen, Ofentür zu, Rohling gespannt. Erst dann macht die Automatik weiter." },
        { title: "Die Maschine ruft den Menschen", text: "Eine Leuchte am Gerät blinkt gelb, wenn ein Schritt auf einen Menschen wartet, und rot, wenn etwas nicht stimmt. Der Mensch kommt, wenn er gebraucht wird, nicht nach Plan." },
        { title: "Jeder kann anhalten", text: "Ein roter Taster stoppt das Gerät sofort. Die Warnung bleibt, bis ein Mensch sie mit dem grünen Taster aufhebt." },
      ],
      named: "Neu ist daran nichts. Toyota nennt es Jidoka - „Automatisierung mit menschlicher Note“: Eine Maschine hält bei einer Abweichung an, statt Ausschuss zu machen, und die Menschen reagieren auf Abweichungen, statt Maschinen zu bewachen. Die Leuchte, die ruft, ist der Andon. Die Station, die keinen zweiten Warenträger annimmt, ist ein Poka-Yoke - ein Schutz vor Fehlern. Rasbora gibt dafür die Bausteine der Plattform: die Taster und Leuchten der Bedienpanels, die Prozesse, die auf sie warten, die Warnungen und den Verlauf jedes Tastendrucks.",
      result: "Was es bringt: Niemand steht für alle Fälle an der Linie, niemand läuft zu jedem Schritt. Die automatische Linie ruft ihren Mitarbeiter zweimal je Warenträger - zum Bestücken und zum Abnehmen - statt neunmal.",
    },
    zonesTitle: "Bereich für Bereich",
    rollout: {
      title: "Wie die Einführung abläuft",
      lead: "Schrittweise, und jeder Schritt lohnt sich für sich - die Werkstatt steht nie für eine große Umstellung still.",
      steps: [
        { title: "Analyse - ein bis zwei Wochen", text: "Der Prozess begangen und gemessen, die Bereiche und ihre Tätigkeiten erfasst, die Wirtschaftlichkeit mit den eigenen Zahlen gerechnet (der Rechner auf der Seite zur Wirtschaftlichkeit)." },
        { title: "Erst messen", text: "Sensoren und Zähler an Rasbora - Verlauf und Warnungen, noch keine Steuerung. Die Werkstatt sieht, wohin Zeit und Energie gehen, und die Menschen gewöhnen sich an das Panel." },
        { title: "Ein Pilotbereich", text: "Der Bereich mit den meisten Handstunden - hier die Linie: Kran, Bäder, Taster und Leuchten. Ihr Handbetrieb bleibt als Weg zurück." },
        { title: "Die übrigen Bereiche", text: "Einer nach dem anderen. Jeder weitere ist günstiger: Server, Plattform und Panel sind schon da." },
        { title: "Auswerten und nachstellen", text: "Effizienz, Auslastung, der verschobene Engpass. Rezepte, Zeiten und Rundgänge werden nach Daten eingestellt, nicht nach Gefühl." },
      ],
      risksTitle: "Worauf achten",
      risks: [
        "Die Grenze: automatisieren, was sich wiederholt, nicht das Seltene - ein Schritt, der zweimal im Monat anfällt, ist von Hand billiger.",
        "Die Menschen: ab der Analyse einbeziehen, sie wissen, wohin die Zeit geht. Die Schulung dauert Tage, nicht Wochen - das Panel zeigt, was die Linie tut.",
        "Ein Weg zurück: Handbetrieb und roter Taster bleiben. Die Linie muss auch ohne Automatik laufen, wenn auch langsamer.",
        "Der Stillstand für den Umbau: in Feiertage oder ein Wochenende legen - der Rechner zählt ihn nicht.",
      ],
    },
    faq: {
      title: "Was eine Werkstatt fragt",
      items: [
        { q: "Ersetzt das Menschen?", a: "Nein. Die Automatik übernimmt das Umsetzen, das Zeitnehmen und das Aufschreiben; die Menschen wechseln zu der Arbeit, die keine Maschine macht. Die Werkstatt schafft mit denselben Leuten mehr - die Seite zur Wirtschaftlichkeit rechnet es vor." },
        { q: "Kann die alte Linie bleiben?", a: "Meistens ja. Die Bäder bleiben und bekommen Temperatur- und Füllstandssensoren, der Kran einen Antrieb und einen Positionsgeber, der Gleichrichter eine Schnittstelle. Das ist eine Nachrüstung, keine neue Linie." },
        { q: "Was, wenn Netz oder Server ausfallen?", a: "Rasbora läuft vor Ort, nicht in einer Cloud - die Werkstatt hängt nicht am Internet. Ein Knoten geht in einen sicheren Zustand, wenn sein Server schweigt: Der Steuerknoten etwa lässt seinen Lüfter mit voller Drehzahl laufen und ruft mit dem Summer. Rote Taster und Handbetrieb funktionieren ohne Server, und der Verlauf zeigt danach, was passiert ist." },
        { q: "Wie lange steht die Linie für den Umbau?", a: "Die Sensoren brauchen ein bis zwei Tage je Linie. Am längsten dauert die Automatisierung des Krans - rund eine Woche einplanen, am besten in einem geplanten Stillstand." },
        { q: "Womit anfangen?", a: "Mit dem Messen: der Bereich mit den meisten Handstunden und einige Wochen Daten vor jeder Entscheidung. Der Rechner zeigt die Größenordnung." },
        { q: "Warum nicht auch das Bestücken automatisieren?", a: "Roboter zum Bestücken gibt es, aber bei kleinen Losen verschiedener Teile amortisieren sie sich erst in 10-15 Jahren (Products Finishing). Die Linie amortisiert sich jetzt; das Bestücken dann, wenn die Lose wachsen." },
      ],
    },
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
        handover: ["Der Mitarbeiter steckt die Teile in der Beladestation auf den Warenträger und drückt den grünen Taster daneben - erst dann holt der Kran den Warenträger.", "Ein fertiger Warenträger wartet in der Entladestation; die Leuchte der Linie blinkt gelb, bis der Mitarbeiter die Teile abnimmt und den grünen Taster drückt.", "Am Ofen öffnet sich die Tür, wenn der Mitarbeiter mit dem Wagen kommt, und schließt sich hinter den Teilen; die Trocknung zählt ab seinem Tastendruck.", "Der rote Taster stoppt den Kran; nur der grüne Taster eines Menschen hebt den Stopp auf."],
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
        handover: ["Die Warnung zum Nachbestellen kommt Tage vorher; die Lieferung nimmt ein Mensch an.", "Die Wartungsliste sagt, was jetzt, bald und nach Plan fällig ist: die Konzentrate, das Filtertuch, das Nachfüllen der Bäder."],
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
        handover: ["Der Bediener spannt den Rohling und drückt den grünen Taster - erst dann startet der Zyklus; seine Wartezeit und die der Maschine werden getrennt gezählt.", "Die Leuchte der Säge blinkt gelb, wenn einer Maschine die Rohlinge ausgehen."],
        people: ["Die Maschine rüsten und das erste Teil prüfen", "Werkzeuge wechseln"],
      },
      {
        key: "ovenQc",
        title: "Trockenofen, Prüfung und Verpackung",
        before: ["Jemand behielt die Warteschlange von der Linie und die Trockenzeit jeder Charge im Blick.", "Die Messwerte der Schichtdicke schrieb man auf; gute und abgelehnte Teile und Paletten zählte man von Hand."],
        now: ["Der Prozess des Ofens übernimmt die Warenträger von der Linie, misst ihre Zeit und übergibt sie an die Prüfung.", "Das Schichtdickenmessgerät schreibt jeden Messwert gleich in die Charge; Ausschuss und Paletten werden von selbst gezählt."],
        how: ["Knoten: drying-oven, coating-gauge", "Prozesse: drying-oven, quality-control"],
        handover: ["Die Leuchte des Ofens ruft den Packer, wenn eine getrocknete Charge wartet; die Tür öffnet sich nur für ihn und schließt sich wieder - die Kammer hält ihre Wärme."],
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
        handover: ["Warnungen und Wartungsliste rufen einen Menschen; dazwischen laufen die Anlagen allein."],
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
        handover: ["Der Meister sieht die ganze Werkstatt auf einem Plan: die Leuchten, die Warnungen und die Popups für Effizienz, Auslastung, Wartung, Verbrauch, Ereignisse, Rückverfolgung und Aufträge."],
        people: [],
      },
    ],
  },
  economics: {
    title: "Fabrik: die Wirtschaftlichkeit der Automatisierung",
    description: "Wie viele Stunden Handarbeit die Automatisierung einer Metallwerkstatt übernimmt, was sie den Arbeitgeber kosten, welche Investition sie braucht und wann sie sich amortisiert - mit Rechner.",
    lead: "Wir haben es an der Werkstatt unserer Demo durchgerechnet: wie viel Handarbeit die Automatik übernimmt, was sie kostet und nach wie vielen Monaten das Geld zurück ist. Im Rechner setzen Sie Ihre eigenen Zahlen ein.",
    heroAlt: "Eine Insel bei Nacht: eine CNC-Maschine, ein Arbeiter und Münzstapel, die Monat für Monat wachsen; die Kurve der Ersparnis kreuzt die Linie der Investition",
    go: "Eigene Werkstatt durchrechnen",
    what: "Was automatisiert wird",
    figures: {
      freed: "Stunden Handarbeit im Monat übernimmt die Automatik",
      people: "volle Stellen: so viel Zeit wird für andere Arbeit frei",
      capex: "kosten Geräte und die Arbeit des Integrators",
      payback: "und die Investition ist zurück",
    },
    time: {
      title: "Eine handbediente Linie ruft {interrDay}-mal am Tag",
      text: [
        "Einen Warenträger mit dem Kran umzusetzen dauert anderthalb Minuten. Vorher aber lässt man die eigene Arbeit liegen und geht zur Linie, danach geht man zurück und überlegt, wo man war. Je schwieriger die Arbeit und je länger die Pause, desto länger braucht man, um wieder hineinzufinden.",
      ],
      points: [
        "Eine handbediente Linie ruft {visitsManual}-mal je Warenträger: bei jedem Umsetzen.",
        "Eine automatische ruft zweimal: zum Aufhängen und zum Abnehmen der Teile. Das sind {interrDayLeft} Rufe am Tag, und eine Leuchte zeigt, wann die Station wartet. Auf eine Pause, die man kommen sieht, kann man sich einstellen.",
        "Wir rechnen vorsichtig: {walk} min Weg und {resume} min, um wieder in die Arbeit zu finden. Allein diese Pausen kosten {intH} Stunden im Monat.",
      ],
      alt: "Ein Arbeiter geht von der Werkbank zur Bäderlinie, Pfeile am Boden führen hin und zurück; über ihm neun gelbe Lichter - neun Rufe für einen Warenträger",
    },
    walking: {
      title: "Stellen Sie die Plätze an den Weg des Teils",
      text: [
        "Zeichnen Sie in den Hallenplan ein, wo jemand an einem Tag gelaufen ist, und Sie sehen ein Knäuel. Lean nennt es genau so: Spaghetti-Diagramm.",
      ],
      points: [
        "In der Werkstatt der Demo folgen die Plätze dem Teil: Lager und Säge, CNC, Linie, Ofen, Packplatz. So bleibt jeder Weg kurz.",
        "Die Demo teilt den Tag jedes Menschen in Arbeit, Weg und Warten. Das Fenster zur Auslastung zeigt es.",
        "Die Demo läuft beschleunigt, ihre Anteile sind also nicht die einer echten Werkstatt. Die Methode ist dieselbe.",
      ],
      alt: "Zwei Hallenpläne: Links stehen die Maschinen durcheinander, und die Wege eines Menschen bilden ein rotes Knäuel; rechts stehen die Plätze in einer Reihe, und der Weg ist ein kurzer grüner Pfeil",
    },
    method: {
      title: "Auf der einen Schale Stunden, auf der anderen die Investition",
      text: [
        "Für jede Tätigkeit nehmen wir drei Zahlen: wie viele Minuten sie von Hand dauert, wie viele mit Rasbora bleiben und wie oft sie im Monat vorkommt. Die Differenz sind die Stunden, die die Automatik übernimmt. Wir multiplizieren sie mit dem Preis einer Arbeitsstunde und vergleichen das mit dem, was der Arbeitgeber für Geräte, Integrator und monatlichen Support zahlt.",
      ],
      points: [
        "Mengen: alle 48 Minuten ein Warenträger, rund um die Uhr, also rund 30 Warenträger und 1200 Teile am Tag. Die CNC-Maschinen laufen werktags in zwei Schichten.",
        "Eine Arbeitsstunde kostet den Arbeitgeber {rate} €, seine Beiträge eingerechnet (Destatis, 2025). Zum Vergleich: Eine Fachkraft verdient {gross} € brutto im Monat, eine volle Stelle mit 160 Stunden kostet rund {post} €.",
        "Die Minuten je Tätigkeit haben wir geschätzt. Im Rechner können Sie sie ändern, ebenso Mengen und Stundensatz.",
        "Hier stehen die Zahlen einer echten Werkstatt. Die Demo zeigt dieselben Prozesse beschleunigt, aus Minuten werden Sekunden.",
      ],
      alt: "Eine Waage: Die Schale mit Münzen und Uhr wiegt schwerer als die Schale mit Schaltschrank und Pumpe",
    },
    result: {
      title: "Die Automatik übernimmt {share} der Handarbeit",
      total: "{freed} Personenstunden im Monat. Das sind rund {people} volle Stellen und {eur} € im Monat.",
      peopleRow: "Bleibt bei den Menschen: beladen, prüfen, titrieren",
      totalRow: "Summe",
    },
    people: {
      title: "Es fällt keine Stelle weg",
      text: [
        "Die Menschen wechseln zu der Arbeit, die keine Maschine übernimmt: Sie beladen Warenträger, prüfen Teile, rüsten die CNC, analysieren die Bäder und nehmen neue Aufträge an. Dieselben Leute schaffen mehr.",
      ],
      points: [
        "Die Schätzung ist vorsichtig: Sie zählt nur die Tätigkeiten und die Pausen für die Linie.",
        "An einer handbedienten Linie steht oft in jeder Schicht ein eigener Kranführer, auch wenn nichts umzusetzen ist. Die automatische braucht einen Menschen nur zum Aufhängen und Abnehmen, zwischen anderen Aufgaben.",
      ],
      alt: "Links Kran und Uhr: Was sich wiederholt, macht die Linie; rechts ein Arbeiter an der Werkbank mit einem Teil: Was Hände und Erfahrung braucht",
    },
    capex: {
      title: "Was man kauft: {capex} €",
      text: [
        "Wir beginnen mit einer Werkstatt, in der der Kran am Hängetaster gefahren wird und die Bäder keinen einzigen Sensor haben.",
      ],
      points: [
        "Die Stunde des Integrators kostet {eng} €. Freiberufliche Entwickler in Deutschland verlangen im Median 90 € netto, die Hälfte zwischen 80 und 100 €.",
        "Support, Updates und Ersatzsensoren kosten {run} € im Monat.",
        "Die Preise sind auf Listenpreisniveau geschätzt. Der Stillstand der Linie beim Umbau ist nicht eingerechnet.",
      ],
      alt: "Was man kauft: ein Schaltschrank, der Antrieb des Krans über den Bädern, Fühler in den Bädern, eine Dosierpumpe, Füllstandsensoren, ein Industrierechner und ein Bildschirm",
    },
    payback: {
      title: "Wann das Geld zurück ist",
      useful: "Nicht die ganze freie Zeit wird zu Arbeit, ein Teil geht zwischen den Aufgaben verloren. Deshalb zählen wir nur {usefulShare}: {eurAll} € × {usefulShare} = {eurUseful} € im Monat.",
      formula: "{capex} € / ({eurUseful} € - {run} €) im Monat ≈ {payback} Monate",
      why: "Es geht schnell, weil der teuerste Kauf, die Automatik des Krans, auch die meisten Stunden freimacht. Gibt es für die Leute keine andere Arbeit, dauert es länger: Wird nur die Hälfte der Zeit genutzt, sind es rund {payback50} Monate.",
      chart: {
        alt: "Diagramm: die Ersparnis, Monat für Monat addiert. Werden {usefulShare} der freien Zeit genutzt, erreicht sie die Investition von {capex} € nach {payback} Monaten, bei 50 % nach rund {payback50}",
        capex: "Investition {capex} €",
        line: "{share} genutzt",
        months: "Monate",
        unit: "Tsd. €",
      },
    },
    bottleneck: {
      title: "Suchen Sie vor dem Kauf den Engpass",
      text: [
        "Automatisierung beseitigt den Engpass nicht, sie verschiebt ihn. Den Ausstoß der Werkstatt bestimmt das eine schwächste Glied. Alles andere schneller zu machen nützt nichts: So sagt es die Engpasstheorie.",
      ],
      points: [
        "Wir sind selbst darauf gestoßen. Mit längeren Bädern kann die Linie der Demo zwei Warenträger zugleich führen. Ihr Modell wurde Stunden vorausgespielt, und der Ausstoß stieg kaum: Der Kran gibt das Tempo vor, und es gibt nur einen.",
        "Früher, bei höherem Tempo, warteten die Maschinen die meiste Zeit auf ihren Bediener. Es fehlte ein Mensch, keine Maschine.",
        "Der Prozess der Linie spielt seinen Ablauf schon heute voraus, bevor er einen neuen Warenträger annimmt. Dieselben Modelle können eine veränderte Werkstatt durchspielen: zweiter Kran, weitere Maschine, dritte Schicht. Sie sehen den Engpass, bevor das Geld ausgegeben ist.",
      ],
      alt: "Vor einem einzigen Kran stauen sich Kisten mit Teilen, darüber eine rote Uhr; die zwei Maschinen dahinter stehen und warten",
    },
    beyond: {
      title: "Was in den Stunden nicht steht",
      text: [
        "Ein Teil des Nutzens lässt sich nicht in Stunden messen, spüren wird ihn die Werkstatt trotzdem.",
      ],
      points: [
        { title: "Gleichmäßige Qualität", text: "Jeder Warenträger bekommt genau seine Zeit in jedem Bad und seine Amperestunden. Die Schicht wird gleichmäßiger, der Ausschuss kleiner." },
        { title: "Der Weg jeder Charge", text: "Bäder, Zeiten, Strom, Schichtdicke und Palette sind aufgezeichnet. Daraus entstehen das Zertifikat für den Kunden und die Eigenkontrolle, die ein Gütezeichen verlangt." },
        { title: "Sicherheit", text: "Weniger Menschen an offenen Bädern mit Säure und Lauge." },
        { title: "Günstigere Energie", text: "Die Bäder heizen in den billigen Stunden. Rasbora achtet auch auf die 15-Minuten-Spitze, die der Netzbetreiber abrechnet." },
        { title: "Das Abwasser-Betriebstagebuch", text: "Es schreibt sich aus den Messdaten selbst, so wie die Verordnung es verlangt." },
        { title: "Weniger Personalsuche", text: "Fachkräfte in der Metallbearbeitung fehlen in Deutschland fast so sehr wie in den schlimmsten Jahren (KOFA, 2025). Braucht ein Warenträger weniger Hände, wächst die Werkstatt auch ohne neue Leute." },
      ],
      alt: "Das Zertifikat einer Charge mit grünem Haken und Teilen, ein Schild über den Bädern, eine Uhr über Preisbalken: Die billigen Stunden sind grün",
    },
    profiles: {
      title: "Drei Werkstätten im Vergleich",
      cols: {
        profile: "Werkstatt",
        what: "Was sie hat",
        freed: "Frei, Std. im Monat",
        share: "Anteil der Handarbeit",
        people: "Volle Stellen",
        eur: "Genutzt, € im Monat",
        capex: "Investition, €",
        payback: "Amortisation",
      },
      what: {
        small: "1 Linie werktags in 2 Schichten, 12 Warenträger am Tag; 1 CNC-Maschine in 1 Schicht",
        medium: "1 Linie rund um die Uhr, 30 Warenträger am Tag; 2 CNC-Maschinen in 2 Schichten",
        large: "2 Linien mit je 10 Bädern rund um die Uhr, 64 Warenträger am Tag; 6 CNC-Maschinen in 3 Schichten",
      },
      alt: "Drei Werkstätten auf drei Plattformen: eine Linie mit einer Maschine, eine Linie mit zweien, zwei Linien mit sechs",
    },
    calculator: { title: "Amortisationsrechner für die Automatisierung", lead: "Wählen Sie ein Profil, um die Größenordnung zu sehen, und setzen Sie dann Ihre eigenen Mengen, Sätze und Minuten ein." },
  },
  common: { back: "Fabrik", sources: "Quellen", demo: "Die Werkstatt in der Demo öffnen", months: "Monate" },
};
