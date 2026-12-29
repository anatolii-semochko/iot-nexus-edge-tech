import type { LearningContent } from "./index";

export const de: LearningContent = {
  seoTitle: "Ein System, das aus eigenen Daten lernt: So nutzt Rasbora seine Protokolle",
  description: "Rasbora hält fest, was erwartet wurde und was geschah, wertet den Tag am Ende aus und schaut am Morgen auf ähnliche Tage. Ein Kreislauf in sieben Schritten, drei echte Tage aus der Demo und die ehrlichen Grenzen.",
  hero: {
    eyebrow: "Lernt aus eigenen Daten",
    title: "Jeder Tag macht den nächsten Plan genauer",
    lead: "Die meisten Systeme sammeln Daten, um ein Diagramm zu zeichnen. Rasbora kehrt zu ihnen zurück: Es vergleicht die Prognose mit dem, was wirklich geschah, prüft die Entscheidungen von gestern und nutzt das Ergebnis morgen.",
    facts: [
      "Einfache Statistik, die sich auf dem Papier nachrechnen lässt",
      "Läuft auf Ihrem eigenen Server und braucht keine KI",
      "Bei zu wenig Daten rät das System nicht, sondern lässt alles, wie es ist",
    ],
    docs: "Dokumentation",
    demo: "Live-Demo",
    alt: "Eine Insel bei Nacht in 3D: Darüber hängen im Bogen die Karten vergangener Tage, drei ähnliche leuchten und geben ihr Licht an die Karte von heute weiter",
  },
  more: "Wie das System lernt",
  principles: {
    title: "Was wir unter Lernen verstehen",
    lead: "Hier verändert kein neuronales Netz unbemerkt das Verhalten Ihrer Anlage. Es gibt drei einfache Regeln.",
    cards: [
      { title: "Jede Zahl ist nachvollziehbar", text: "Mittelwerte, Verhältnisse, ähnlichste Tage. Bei jeder Entscheidung steht, worauf sie beruht: welche Tage, welcher Unterschied, wie viel Geld." },
      { title: "Die Daten bleiben bei Ihnen", text: "Die Historie liegt in einer Datenbank auf Ihrem Server, und dort wird auch gerechnet. Von außen kommen nur die Wettervorhersage und die Strompreise." },
      { title: "Vorsicht ist eingebaut", text: "Eine Korrektur der Solar- oder Windprognose kann höchstens 50 % betragen. Gibt es wenige ähnliche Tage oder widersprechen sie sich, bleibt die Strategie, wie sie ist." },
    ],
    note: "Es ändern sich die Zahlen in der Prognose und die Wahl der Strategie. Seine Sicherheitsregeln schreibt das System niemals um.",
  },
  layers: {
    eyebrow: "Ein Kreislauf",
    title: "Sieben Schritte vom Messwert zur Entscheidung",
    lead: "Am vollständigsten läuft dieser Kreislauf im Energy Ledger, dem Prozess, der die Energie eines Standorts plant. An ihm zeigen wir, wie es geht.",
    items: [
      {
        id: "record",
        title: "Festhalten, was erwartet wurde und was geschah",
        text: [
          "Alle 15 Minuten legt das System zwei Zahlen nebeneinander: Prognose und Ergebnis. Das gilt für Sonne, Wind und Verbrauch; dazu kommen der Preis und der Ladestand der Batterien.",
          "Befehle haben ihr eigenes Protokoll: was geändert wurde, wann und von wem - von einem Menschen, einem Prozess oder der KI. Wenn Sie von Hand den Verkauf ins Netz stoppen oder die Batteriereserve ändern, fragt das System nach dem Grund. Antworten müssen Sie nicht, aber einen Monat später erklärt genau diese Antwort eine merkwürdige Kurve.",
        ],
        points: [
          "Wer die Prognose nicht aufzeichnet, erfährt nie, wie falsch sie war",
          "Für lange Zeiträume gibt es fertige Stunden- und Tageswerte, darum öffnet sich auch ein Jahresdiagramm schnell",
        ],
        alt: "Ein Zähler mit der Aufschrift 15 min und eine Reihe Balken: gläserne für die Prognose, farbige für das Ergebnis, zwei orange liegen daneben",
        more: "Welche Protokolle das System führt",
      },
      {
        id: "forecast",
        title: "Die Prognose an Ihren Standort anpassen",
        text: [
          "Eine Wettervorhersage weiß nicht, dass nachmittags ein Baum Ihre Module verschattet. Das System aber sieht: Diesen Monat liefern sie zum Beispiel 12 % weniger, als sie müssten. Also rechnet es auch morgen mit 12 % weniger.",
          "Genauso findet es heraus, was Ihre Windräder wirklich bringen und dass die Werkstatt dienstags um acht 38 kW mehr zieht als berechnet.",
        ],
        points: [
          "Die Korrekturen stammen aus den letzten vier Wochen",
          "Die Sonne wird nach Monaten korrigiert, der Verbrauch nach Wochentag und Stunde",
          "Verglichen wird mit der Prognose vor der Korrektur - sonst würde das System das Gelernte selbst wieder löschen",
        ],
        alt: "Solarmodule im Schatten eines Baums, ein Windrad und ein Haus, darüber je ein Schild mit der Korrektur: -12 %, +7 %, +38 kW",
        more: "Was das Ledger lernt",
      },
      {
        id: "review",
        title: "Den Tag auswerten, wenn er vorbei ist",
        text: [
          "Ist der Tag zu Ende, sind Wetter, Preise und Verbrauch genau bekannt. Das System plant ihn mit jeder seiner Strategien noch einmal und sieht, was er hätte kosten können.",
          "Den Unterschied teilt es in zwei Teile: was der Fehler der Prognose gekostet hat und was die Wahl der Strategie. Daraus wird klar, wo etwas zu verbessern ist.",
        ],
        points: [
          "Gerechnet wird in Geld, samt Batterieverschleiß und der Energie, die über Nacht in den Batterien bleibt",
          "Einen Rat gibt es nur, wenn er sich lohnt - ab Werk ab einem Euro am Tag",
          "Bei einem riskanten Rat steht es dabei: Eine kleinere Reserve lohnt sich \"nur, wenn das Ausfallrisiko es zulässt\"",
        ],
        alt: "Eine Waage mit Münzen: links der Tag, wie er lief, rechts der bestmögliche, die Schalen fast im Gleichgewicht",
        more: "Der Tagesrückblick im Ledger",
      },
      {
        id: "notes",
        title: "Ergänzen, was nicht in den Zahlen steht",
        text: [
          "Ein Sensor weiß nicht, dass morgen Feiertag ist, dass der Netzbetreiber eine Abschaltung angekündigt hat oder dass ein Wechselrichter in Reparatur ist. Dafür gibt es die Tagesnotizen.",
          "Eine Notiz ändert den Plan sofort: Vor einer Abschaltung werden die Batterien rechtzeitig geladen, an einem freien Tag gilt das Verbrauchsprofil für freie Tage. Und später wird ein freier Tag zuerst mit anderen freien Tagen verglichen.",
        ],
        points: [
          "Gesetzliche Feiertage trägt das System selbst ein, nach dem Kalender Ihres Landes",
          "Alles andere ergänzen Sie; auch die KI kann eine Notiz vorschlagen",
          "Energie und Heizung haben eigene Notizen - zum Beispiel, dass ein Raum eine Woche lang geschlossen ist",
        ],
        alt: "Ein Wandkalender mit drei Markierungen - Stern für Feiertag, Blitz für Abschaltung, Schraubenschlüssel für Wartung - und daneben ein nachdenklicher Mensch",
        more: "Tagesnotizen im Bereich Energie",
      },
      {
        id: "similar",
        title: "Ähnliche Tage finden",
        text: [
          "Am Morgen beschreibt das System den kommenden Tag: wie viel Sonne, welcher Wind, welche Temperatur, wie hoch die Preise sind und wie stark sie schwanken, Arbeitstag oder nicht, welche Jahreszeit. Dann sucht es im letzten Jahr die fünf ähnlichsten Tage.",
          "Dabei zählt nicht die Strategie, die damals lief, sondern die, die sich in der Auswertung als beste erwies. Deshalb nützt auch ein Tag, der schlecht gelaufen ist.",
        ],
        points: [
          "Je ähnlicher ein Tag, desto mehr Gewicht hat er",
          "Nötig sind mindestens drei ähnliche Tage, und mindestens das halbe Gewicht muss für eine Strategie sprechen",
          "Sind sie sich nicht einig, bleibt die bisherige Strategie, und der Plan nennt den Grund",
        ],
        alt: "Eine Reihe Karten vergangener Tage: drei sonnige sind angehoben und leuchten, Linien führen von ihnen zur Karte von heute",
        more: "Die Strategien und ihre Auswahl",
      },
      {
        id: "plan",
        title: "Aus Erfahrung einen Plan machen",
        text: [
          "Eine Strategie ist noch keine Handlung. Aus ihr, den korrigierten Prognosen und den Preisen erstellt das System den Fahrplan der Batterien: wann laden, wann warten, wann abgeben. Es rechnet ihn jede Stunde neu und auch dann, wenn neue Preise oder eine neue Notiz eintreffen.",
          "Wer die Strategie wählt, bestimmen Sie: Sie kann fest sein, das System kann eine vorschlagen, oder sie ergibt sich jeden Morgen aus den ähnlichen Tagen.",
        ],
        points: [
          "Fünf Strategien: geringste Kosten, Autarkie, Reserve, Lastspitzenkappung, Verkauf",
          "Ladegrenzen, Reserve und das Limit des Netzanschlusses gelten bei jeder von ihnen",
        ],
        alt: "Eine Batterie und ein Tagesfahrplan: grüne Balken fürs Laden, orange fürs Abgeben, oben und unten rote Grenzen und ein Schloss",
        more: "Wie der Plan entsteht",
      },
      {
        id: "reads",
        title: "Die KI das Protokoll lesen lassen",
        text: [
          "Alles bis hierher funktioniert ohne KI. Sie ergänzt, was Statistik nicht kann: Sie liest die Aufzeichnungen im Zusammenhang und erklärt sie in Worten. Warum war gestern teurer? Was geschah in der halben Stunde vor dem Alarm? Warum bleibt ein Modulfeld hinter seinen Nachbarn zurück?",
          "Ihre Antworten stützen sich auf dieselben Protokolle, Auswertungen und ähnlichen Tage, die auch Sie sehen. Und wenn sie eine Änderung empfiehlt, durchläuft der Vorschlag alle Prüfungen, wie jeder andere.",
        ],
        points: [
          "Morgens ein Plan für den Tag und ein Bericht über den Vortag, nach Zeitplan",
          "Sie kann eine Strategie, eine Reserve oder eine Tagesnotiz vorschlagen",
          "Wie viel sie darf, legen Sie fest: Off, Confirm oder Auto",
        ],
        alt: "Die KI über einem aufgeschlagenen Protokollbuch, eine Linie führt zur Karte eines Vorschlags mit Knöpfen, daneben ein Mensch",
        more: "KI unter Kontrolle: sieben Ebenen",
      },
    ],
  },
  also: {
    title: "Dieselbe Idee außerhalb der Energie",
    lead: "Einen vollen Kreislauf mit täglicher Auswertung gibt es hier noch nicht. Aber schon die eigene Historie ersetzt das Raten.",
    cards: [
      { title: "Wann der Filter gereinigt werden muss", text: "Das Aquarium verfolgt, wie schnell sich der Filter seit der letzten Reinigung zusetzt, und berechnet, wie viele Tage noch bleiben. Nicht \"einmal im Monat\", sondern dann, wenn es wirklich so weit ist." },
      { title: "Wann das CO2 zu Ende geht", text: "Der Druckabfall oder der Blasenzähler der letzten Tage zeigt, wie viel verbraucht wird. So lässt sich die nächste Flasche rechtzeitig bestellen." },
      { title: "Was Kälte kostet", text: "Die letzten 14 Tage zeigen, wie viel Strom das Heizen mit jedem Grad Abkühlung zusätzlich braucht. Wo es keinen Heizungsplaner gibt, stützt sich die Verbrauchsprognose darauf." },
      { title: "Wer hinter den Nachbarn zurückbleibt", text: "Modulfelder werden unter demselben Himmel miteinander verglichen. Liefert eines deutlich weniger, ist es verschmutzt, verschattet oder defekt, und die KI weist darauf hin." },
    ],
  },
  example: {
    eyebrow: "Ein Beispiel",
    title: "Drei echte Tage aus der Demo",
    lead: "Wetter und Preise der Demo sind echt, die Anlagen simuliert. Der Strom des Standorts kostete an diesen Tagen zwischen 790 und 1.430 Euro.",
    head: ["Tag", "Was geschah", "Was die Auswertung zeigte"],
    rows: [
      ["22. Dezember", "Der Verbrauch lag 4 % über der Erwartung", "Der Prognosefehler kostete 4,65 €. Die Strategie war richtig gewählt"],
      ["25. Dezember", "Der Kalender erwartete einen freien Tag, aber die Werkstatt lief: 3.902 kWh statt 2.448", "Die falsche Prognose kostete nichts. Die Strategie Reserve wäre aber um 3,29 € günstiger gewesen"],
      ["28. Dezember", "Der Verbrauch lag 6 % über der Erwartung", "Ein Unterschied von 1,12 €. Nichts zu verbessern"],
    ],
    note: "Am meisten hat uns Weihnachten gelehrt: Ein Fehler von 59 % bei den Kilowattstunden kann fast nichts kosten, einer von 4 % an einem anderen Tag fast fünf Euro. Darum rechnet die Auswertung in Geld und nicht in Prozent.",
  },
  check: {
    eyebrow: "Noch eine Antwort aus dem Protokoll",
    title: "Lohnen sich mehr Batterien?",
    lead: "Mit aufgezeichneten Tagen lässt sich das vor dem Kauf prüfen. Wir haben 55 Tage der Demo genommen, November bis Dezember, und sie mit größeren Batterien durch denselben Plan geschickt.",
    head: ["Batterien", "Ersparnis pro Monat", "Amortisation nach 55 Wintertagen", "Amortisation nach einem ganzen Jahr"],
    rows: [["268 kWh, wie jetzt", "560 €", "17 Jahre", "9,5 Jahre"], ["536 kWh", "1.000 €", "19 Jahre", "11 Jahre"], ["1.072 kWh", "1.590 €", "24 Jahre", "15 Jahre"]],
    note: "Das Winterprotokoll allein hätte vom Kauf abgeraten. Ein Jahr mit Sommersonne sagt etwas anderes: Doppelt so große Batterien würden sich lohnen. Lassen Sie das Protokoll vor einer großen Anschaffung also alle Jahreszeiten sehen.",
    more: "Zum Rechner: wie viele Module, Windräder und Batterien Sie brauchen",
    to: "/energy-sizing/",
  },
  start: {
    title: "So fangen Sie an",
    lead: "Sie müssen nicht alles auf einmal einschalten. Lassen Sie zuerst etwas Historie entstehen.",
    steps: [
      { title: "Die ersten Wochen: sammeln", text: "Bleiben Sie bei einer festen Strategie. Nach einer Woche hat die Verbrauchsprognose schon Korrekturen für jeden Wochentag." },
      { title: "Danach: Auswertungen lesen", text: "Sehen Sie nach, wohin das Geld geht: an die Prognose oder an die Strategie. Markieren Sie ungewöhnliche Tage mit Notizen." },
      { title: "Später: die Wahl überlassen", text: "Wenn der Rat einige Wochen lang zu Ihrer eigenen Einschätzung passt, schalten Sie die Wahl nach ähnlichen Tagen ein. Zur festen Strategie können Sie jederzeit zurück." },
    ],
  },
  honest: {
    eyebrow: "Ehrlich gesagt",
    title: "Was Sie nicht erwarten sollten",
    cards: [
      { title: "Ein neues System weiß noch nichts", text: "Am ersten Tag gibt es nichts zu vergleichen. Und um alle Jahreszeiten gesehen zu haben, braucht es ein Jahr." },
      { title: "Ein ungewöhnlicher Tag verfälscht den Mittelwert", text: "Hat die Werkstatt ausnahmsweise am Feiertag gearbeitet, wirkt dieser Tag noch vier Wochen in den Korrekturen nach. Eine Notiz hilft dem Plan, nimmt den Tag aber nicht aus dem Mittelwert." },
      { title: "Ähnlich heißt nicht gleich", text: "Eine neue Maschine oder ein neuer Tarif verändert den Standort, und die alten Tage wissen davon nichts. Kehren Sie nach einer großen Änderung für einige Wochen zur festen Strategie zurück." },
      { title: "Wunder auf der Rechnung gibt es nicht", text: "Im Winter sparen die Batterien der Demo rund 560 Euro im Monat, eine bessere Wahl der Strategie bringt nur ein paar Euro am Tag dazu. Was Sie gewinnen, hängt von Ihren Batterien, Ihren Preisen und davon ab, wie viel Verbrauch sich verschieben lässt." },
    ],
  },
  sources: "Quellen",
};
