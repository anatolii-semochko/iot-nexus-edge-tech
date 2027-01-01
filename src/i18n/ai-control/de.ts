import type { AiControlContent } from "./index";

export const de: AiControlContent = {
  seoTitle: "Befugnisse der KI und Schutz vor Fehlern",
  description: "Die KI schlägt vor, das System prüft, ein Mensch entscheidet. Sieben Ebenen zwischen Assistent und Ventil: Rollen, Off / Confirm / Auto, Vorschläge mit Ablaufzeit, Wertgrenzen, Handbetrieb, sicherer Knoten, Protokoll.",
  hero: {
    eyebrow: "Befugnisse der KI und Schutz vor Fehlern",
    title: "Die KI schlägt vor. Das System prüft. Sie entscheiden",
    lead: "Ein Sprachmodell kann sich irren, und es klingt dabei überzeugend. Darum verlässt sich Rasbora nicht darauf, dass die KI sich gut benimmt. Zwischen ihrem Rat und einem Ventil liegen sieben Ebenen, und jede kann Nein sagen.",
    facts: [
      "Die KI hat kein Werkzeug, um einen Wert direkt in ein Gerät zu schreiben",
      "Wie viel sie darf, legen Sie fest - für jeden Bereich einzeln",
      "Einen riskanten Ausgang schaltet der Knoten an der Maschine ab, auch wenn der Server verstummt ist",
    ],
    docs: "Dokumentation",
    demo: "Live-Demo",
    alt: "Eine Insel bei Nacht in 3D: Die Anfrage der KI fliegt durch drei Lichttore zum Aquarium, eine wird vor dem zweiten Tor gestoppt",
  },
  more: "So funktioniert es",
  principles: {
    title: "Drei Regeln, auf denen alles beruht",
    lead: "OWASP nennt drei Gründe, warum eine KI zu viel Macht bekommt: zu viele Funktionen, zu viele Rechte, zu viel Eigenständigkeit. Gegen jeden hat Rasbora eine Regel.",
    cards: [
      { title: "Weniger Funktionen", text: "Die KI arbeitet mit Prozessen, nicht mit Ausgängen: Sie schlägt eine Einstellung oder einen Befehl vor. Relais, Ventile und Pumpen schaltet der Prozess selbst, nach seinen eigenen Regeln." },
      { title: "Weniger Rechte", text: "Die KI hat ein eigenes Konto und eigene Rollen. Sie liest und ändert nur, was diese erlauben, und die Administratorrolle kann sie nicht bekommen." },
      { title: "Weniger Eigenständigkeit", text: "Standardmäßig wartet jede Änderung auf einen Menschen. Allein handelt die KI nur dort, wo Sie es eingeschaltet haben." },
    ],
    note: "Die Grenzen stecken im Code des Servers und der Knoten, nicht im Text an das Modell. Überreden lassen sie sich nicht.",
  },
  layers: {
    eyebrow: "Sieben Ebenen",
    title: "Was zwischen der KI und einem Ventil steht",
    lead: "Eine Anfrage durchläuft die Ebenen nacheinander. Die ersten vier stellen Sie ein, um den Rest kümmert sich das System.",
    items: [
      {
        id: "sees",
        title: "Was die KI sieht",
        text: ["Der Assistent arbeitet mit einem eigenen Konto. Seine Rollen bestimmen, welche Teile der Anlage er überhaupt sieht. Was nicht in der Rolle steht, kommt auch in seinen Antworten nicht vor."],
        points: [
          "Der Assistent eines Aquariums ändert kein anderes",
          "Ein externer Agent über MCP hat ein eigenes Konto, ein eigenes Token und eigene Stufen",
          "Was die KI liest, sind Daten und keine Befehle: So ist sie angewiesen, und vergisst sie es, halten die übrigen Ebenen",
        ],
        alt: "Die Anfrage der KI geht zu einer Prüfstelle mit Schild und erst von dort zu Kompressor und Aquarium; die Linie zum Heizkessel unter der dunklen Kuppel mit Schloss ist gesperrt",
        more: "Rechte für Menschen und Programme",
      },
      {
        id: "levels",
        title: "Was sie darf",
        text: ["Einstellungen, Steuerung und Installation haben je einen eigenen Schalter. Sie stellen ihn für das ganze System und für jeden Prozess getrennt ein."],
        points: [
          "Off - die KI liest und erklärt nur, ein Werkzeug zum Ändern hat sie nicht",
          "Confirm - sie bereitet die Änderung vor, ein Mensch wendet sie an",
          "Auto - sie handelt selbst und unter eigenem Namen; die übrigen Prüfungen bleiben",
          "Rechte von Personen ändert sie nie von sich aus: Darüber entscheidet immer ein Mensch, der die Benutzer verwaltet",
        ],
        alt: "Drei Drehschalter: Off, Confirm und Auto",
        more: "Off, Confirm, Auto",
      },
      {
        id: "person",
        title: "Die Entscheidung eines Menschen, solange sie noch Sinn hat",
        text: [
          "Ein Vorschlag kommt als Karte: was sich ändert, von welchem Wert auf welchen und warum. Ein Klick nimmt ihn an, ein Klick lehnt ihn ab.",
          "Aber Vorschläge altern. Eine Stunde später ist das Wasser vielleicht längst abgekühlt, und \"Heizung aus\" wäre ein Fehler. Deshalb hat die Karte eine Ablaufzeit, und vor dem Anwenden liest das System selbst noch einmal die Messwerte, auf denen sie beruht.",
        ],
        points: [
          "Ein Befehl wartet 15 Minuten, eine Einstellung einen Tag; danach verfällt der Vorschlag, und nichts geschieht",
          "Haben sich die Messwerte geändert oder gibt es einen neuen Alarm, zeigt die Karte, was - und fragt noch einmal",
          "Hat inzwischen jemand dieselbe Einstellung geändert, wird das nicht überschrieben",
        ],
        alt: "Ein Mensch überlegt vor einer Vorschlagskarte: 20 auf 22, Knöpfe zum Annehmen und Ablehnen, daneben eine Uhr",
        more: "Gespräche und Vorschläge",
      },
      {
        id: "range",
        title: "Die Grenzen einer Änderung",
        text: [
          "Es gibt zwei. Die ersten stehen im Paket des Prozesses und gelten für alle: Eine Heizschwelle von 250 °C statt 25 wird in jedem Modus abgelehnt. Sie sind weit und halten Unsinn ab.",
          "Die zweiten setzen Sie selbst, und nur für die KI: von, bis, der größte Schritt pro Änderung oder \"nicht für die KI\". Für Diskusfische etwa: Heizung zwischen 24 und 30 °C, höchstens 1 °C auf einmal, und Finger weg von der pH-Schwelle.",
        ],
        points: [
          "Die Grenzen des Aquarium-Pakets: täglicher Wasserwechsel - höchstens 50 %",
          "Schaltschwelle der Heizung - 0 bis 40 °C",
          "pH-Wert, bei dem CO2 abgeschaltet wird - 4 bis 9",
          "Dosis eines Düngers - höchstens 1000 ml am Tag",
        ],
        alt: "Eine Schiene mit grünem Abschnitt zwischen zwei Anschlägen: Die KI zieht den Schieber weiter, aber er steht am MAX an",
        more: "Die Sicherheitsmatrix des Aquariums",
      },
      {
        id: "manual",
        title: "Der Prozess und die Hand des Menschen",
        text: [
          "Eine angenommene Änderung geht an den Prozess, nicht an die Anlage. Der gleicht sie alle zwei Sekunden mit den Sensoren und seinen eigenen Sicherheitsregeln ab: Ist der pH-Wert schon zu niedrig, bleibt CO2 zu, egal wer es verlangt.",
          "Und der Handbetrieb steht über allen. Haben Sie ein Gerät auf MANUAL gestellt, bewegen es weder der Prozess noch die KI, bis Sie es selbst an AUTO zurückgeben.",
        ],
        points: [
          "Verbotene Zustände werden vor jedem Schreiben geprüft: Zwei Relais, die nicht zusammen an sein dürfen, gehen auch nicht zusammen an",
          "Ein neu gestarteter Knoten bekommt sofort den gültigen Wert, nicht den alten",
        ],
        alt: "Ein Mensch hält den Hebel an einem Schaltschrank mit der Aufschrift MANUAL, die KI wartet hinter einer Schranke",
        more: "Der Weg eines Befehls, Schritt für Schritt",
      },
      {
        id: "valve",
        title: "Das letzte Wort hat der Knoten",
        text: [
          "Das Wichtigste entscheidet sich an der Maschine, in einem kleinen Controller ganz ohne KI. Das CO2-Ventil öffnet nicht, \"bis jemand es schließt\", sondern für 60 Sekunden. Der Prozess muss diese Frist immer wieder verlängern.",
          "Verbindung weg, Server hängt, Modell irrt - niemand verlängert, und das Ventil schließt von selbst.",
        ],
        points: [
          "Auch eine Düngerdosis ist ein Zeitfenster in Millisekunden, das der Knoten selbst beendet",
          "Der Wechsel vom Handbetrieb zurück auf AUTO wiederholt die letzte Dosis nicht",
        ],
        alt: "Ein CO2-Ventil zwischen Flasche und Aquarium, darüber ein Timer mit 60 Sekunden, darunter der Knoten, der sie zählt",
        more: "Der Knoten und seine Firmware",
      },
      {
        id: "log",
        title: "Die Spur, die bleibt",
        text: ["Jeder Vorschlag wird festgehalten: von wem er kam, warum, was sich ändern sollte, wer wann entschieden hat. Wurde er trotz geänderter Messwerte angenommen, steht auch das da."],
        points: [
          "Im Befehlsprotokoll steht die KI als Quelle, auch wenn ein Mensch die Änderung angewendet hat",
          "Gespräche und jeder Werkzeugaufruf lassen sich nachlesen",
          "Ein Tageslimit für Tokens verhindert, dass der Assistent endlos weiterläuft",
        ],
        alt: "Ein langer Papierstreifen mit Markierungen: KI, Mensch, angenommen, abgelehnt",
        more: "Was protokolliert wird",
      },
    ],
  },
  example: {
    eyebrow: "Ein Beispiel",
    title: "Ein Rat und alle Stellen, an denen er gestoppt werden kann",
    lead: "Die Pflanzen wachsen langsam, und der Assistent rät, den CO2-Zielwert von 20 auf 25 mg/l anzuheben.",
    head: ["Wo", "Was geprüft wird", "Wann Schluss ist"],
    rows: [
      ["Rollen", "Darf die KI dieses Aquarium einstellen", "Das Aquarium steht nicht in ihrer Rolle"],
      ["Stufe", "Off, Confirm oder Auto für Einstellungen", "Off: Sie kann es nur in Worten erklären"],
      ["Grenzen", "Ihre Grenzen für die KI - etwa bis 30 mg/l", "35 statt 25: Der Server lehnt ab"],
      ["Mensch", "Die Karte \"20 → 25\" und die Begründung", "Sie haben abgelehnt, oder ein Tag ist vorbei"],
      ["Zweite Prüfung", "pH-Wert und Alarme jetzt", "Der pH-Wert ist gefallen: Die Karte fragt noch einmal"],
      ["Prozess", "pH-Wert, CO2-Zeitfenster, Sicherheitsregeln", "pH-Wert unter der Schwelle: Das Ventil bleibt zu"],
      ["Knoten", "Die Frist von 60 Sekunden", "Niemand hat verlängert: Das Ventil hat selbst geschlossen"],
    ],
    note: "Auch ein angenommener Rat ändert nur den Zielwert. Wann das Ventil öffnet, entscheidet der Prozess.",
  },
  start: {
    title: "So fangen Sie an",
    lead: "Vertrauen in eine KI sollte wachsen wie bei einem neuen Kollegen: Schritt für Schritt und nach Ergebnissen.",
    steps: [
      { title: "Lesen lassen", text: "Off für alle Änderungen. Fragen Sie nach Verlauf und Alarmen, und prüfen Sie, ob die Antworten zu dem passen, was Sie wissen." },
      { title: "Vorschlagen lassen", text: "Confirm. Nach ein paar Wochen zeigt das Protokoll, wie viele Vorschläge Sie angenommen und wie viele Sie abgelehnt haben." },
      { title: "Einen Bereich übergeben", text: "Auto dort, wo ein Fehler billig ist und sich zurücknehmen lässt - etwa beim Tagesplan für die Energie. Die Sicherheitseinstellungen bleiben besser auf Confirm." },
    ],
  },
  honest: {
    eyebrow: "Ehrlich gesagt",
    title: "Was das nicht garantiert",
    cards: [
      { title: "Die KI kann sich innerhalb der Grenzen irren", text: "Ob 25 mg/l zu Ihren Fischen passen, entscheiden Sie. Je enger die Grenzen, die Sie ihr geben, desto billiger ihr Fehler." },
      { title: "Enge Grenzen setzen sich nicht von selbst", text: "Solange Sie keine setzen, gelten für die KI nur die weiten des Pakets. Setzen Sie sie, bevor Sie Auto einschalten. Sie gelten für Einstellungen, nicht für einzelne Befehle." },
      { title: "\"Annehmen\" ist schnell ungelesen geklickt", text: "Menschen neigen dazu, einer Maschine zuzustimmen. Die Karte zeigt Begründung und Unterschied, lesen müssen Sie selbst." },
      { title: "Das ist kein System der funktionalen Sicherheit", text: "Not-Halt, Sicherheitsventile und der Schutz von Personen müssen getrennt sein und ohne Rasbora funktionieren." },
    ],
  },
  sources: "Quellen",
};
