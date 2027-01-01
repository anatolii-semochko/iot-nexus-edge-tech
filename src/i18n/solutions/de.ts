import type { SolutionsContent } from "./types";

export const de: SolutionsContent = {
  seoTitle: "Lösungen: Energie, Werkstatt, Altmaschinen, Aquarien",
  title: "Lösungen für Gebäude, Werkstatt, Gewächshaus und Aquarium",
  lead: "Sie sehen jeweils, was das System tut und was es bringt. Gebäude, Werkstatt und Aquarium laufen schon in der Demo mit simulierter Technik und lassen sich sofort öffnen.",
  tiles: [
    "Energie und Wärme im Gebäude",
    "Metallwerkstatt",
    "Alte Maschinen",
    "Gewächshaus und Feld",
    "Aquarien",
  ],
  energy: {
    eyebrow: "Energie und Wärme im Gebäude",
    title: "Heizung, Sonne und Batterien nach einem Plan",
    text: "Alle 15 Minuten prüft das System Preis, Wetter und Bedarf und entscheidet: Energie kaufen, aus der Batterie nehmen oder als Wärme im Speicher ablegen.",
    points: [
      "Wie das System die Strategie für den Tag wählt",
      "Wovon die Ersparnis abhängt",
      "Was ohne Netz oder Internet weiterläuft",
    ],
    more: "So sinken die Kosten",
    cards: [
      {
        title: "Heizung, einen Tag im Voraus geplant",
        text: "Die Wärmepumpen laden die Speicher in günstigen Stunden, und jeder Raum hält seine Temperatur nach Zeitplan. Ein Zähler je Einheit zeigt, welcher Mieter wie viel verbraucht hat.",
      },
      { title: "Ein Plan, der jeden Tag genauer wird", text: "Abends vergleicht das System die Prognose mit dem, was geschehen ist, und sieht, welche Strategie die beste gewesen wäre. Der Plan für morgen berücksichtigt das." },
    ],
  },
  factory: { eyebrow: "Fertigung" },
  equipment: {
    eyebrow: "Alte Maschinen",
    title: "Die Maschine läuft noch. Ihr fehlt die Steuerung",
    text: [
      "Eine Presse ohne Automatik oder einen Kompressor mit Zeitschaltuhr müssen Sie nicht ersetzen. Sensoren und ein kleiner Knoten geben der Maschine Bildschirm, Verlauf, Warnungen und Zeitplan. Ihre eigene Steuerung und ihre Schutzkreise bleiben, wie sie sind.",
      "Druckluft ist ein guter Anfang. Sie braucht rund 10 % des Stroms eines typischen Werks, und durch Lecks gehen bis zu 20-30 % der Luft verloren.",
    ],
    figure: "325-700 € statt 3 300-14 000 €",
    figureNote: "Ungefährer Preis der Teile für einen 15-kW-Schraubenkompressor gegenüber einem neuen. Ohne Arbeit und MwSt.",
    cards: [
      { title: "Beispiele mit Preisen", text: "Kompressor, Spritzgießmaschine, Heizhaus: die Liste der Teile und was jedes kostet." },
      { title: "Neu kaufen oder nachrüsten", text: "Investition, Lieferzeit, Stillstand und Risiken nebeneinander in einer Tabelle." },
      { title: "Für alle, die zum Verkauf aufarbeiten", text: "Der Käufer sieht die Kurven des Probelaufs und muss sich nicht auf Versprechen verlassen." },
    ],
    more: "Ein System für Ihre Maschinen",
  },
  farm: {
    eyebrow: "Gewächshaus, Feld und Bienenstand",
    title: "Ein Betrieb, in den Sie jeden Tag hineinsehen",
    text: "Bodensensoren, Gewächshaus, Drohne und Bienenstöcke liefern ihre Daten an ein System. Es bewässert, lüftet und belichtet nach Wetter und Zustand der Pflanzen und meldet eine Veränderung, solange sie sich noch leicht beheben lässt.",
    cards: [
      { title: "Gewächshaus", text: "Klima, Bewässerung und Licht richten sich nach Wetter und Wachstumsphase. Eine Kamera auf einer Schiene entlang der Beete misst Blätter, Beeren und den Gelbanteil." },
      { title: "Feld", text: "Feuchtesensoren laufen mit Batterie und Solarmodul, ganz ohne Kabel. Die Drohne fliegt immer dieselbe Route und zeigt, wo genau behandelt werden muss." },
      { title: "Vertikale Farm", text: "Nährlösung und Licht jeder Etage werden nach Blattfarbe und verbrannten Blattspitzen angepasst." },
      { title: "Bienenstand", text: "Die Aktivität am Flugloch wird die ganze Saison aufgezeichnet. Ein schwaches Volk fällt früh auf, ohne den Stock unnötig zu öffnen." },
    ],
    note: "Bildanalyse, Dosierung und Lichtprogramme bringt die Plattform schon mit. Sensoren und Antriebe Ihres Betriebs kommen im Projekt hinzu.",
    more: "Wie aus einem Foto Zahlen werden",
    slow: "Warum man hier nicht eilen darf",
  },
  aquarium: {
    eyebrow: "Aquarien, Aquakultur, Zoos",
    title: "Ein Aquarium, das sich ein Jahr lang selbst versorgt",
    text: "Licht, CO2, Dünger, Wasserwechsel und Filter arbeiten als ein System. Ein paar Stunden ohne Sauerstoff oder mit hängendem Heizer kosten die Fische das Leben. Deshalb schließt der Knoten jeden gefährlichen Ausgang selbst, auch ohne Verbindung zum Server.",
    cards: [
      { title: "Wie das System aufgebaut ist", text: "Planung und Bau der Automatik, die ein Aquarium versorgt: Ansätze, typische Probleme und ihre Lösungen." },
      { title: "Ein Jahr ohne Routine", text: "Wie viel Wasser, Dünger und CO2 der Vorrat fassen muss, damit das Becken ein Jahr ohne Sie auskommt." },
      { title: "Licht als Dosis", text: "Für Pflanzen zählt die Energie pro Tag, nicht der Prozentwert am Dimmer." },
      { title: "Station zur CO2-Erzeugung", text: "Gas für ein Jahr, ohne Flaschen zu füllen: Schema, Sicherheit und Auslegung." },
    ],
    links: [
      "Alle Dienste des Aquariums",
      "Sonden und Pumpen kalibrieren",
      "Warum ein Ausfall sicher ist",
    ],
    makers: "Für Hersteller",
  },
  calcs: {
    eyebrow: "Rechner",
    title: "Rechnen Sie es für Ihre Anlage durch",
    lead: "Ohne Anmeldung. Tragen Sie Ihre Zahlen ein und sehen Sie, was es ungefähr kostet und spart.",
    co2: { title: "CO2-Station", text: "Wie viele Flaschen, Chemikalien und Euro ein Jahr Gas braucht" },
  },
  industries: {
    eyebrow: "Weitere Branchen",
    title: "Wo es noch gebraucht wird",
    lead: "Fertige Pakete für diese Branchen gibt es in der Bibliothek noch nicht. Steuerung, Verlauf, Alarme und Simulation bringt die Plattform mit; Geräte und Logik Ihrer Anlage kommen im Projekt hinzu.",
    own: {
      title: "Ihre Branche fehlt?",
      text: "Wenn es in der Anlage Sensoren, Antriebe und Regeln gibt, nach denen ein Mensch sie bedient, lassen sich diese Regeln ins System übertragen.",
      points: [
        "Wir beginnen mit einer Maschine oder einem Bereich",
        "Die Logik wird zuerst am Simulator geprüft",
        "Dann wird die echte Technik Teil für Teil angeschlossen",
      ],
      link: "Womit anfangen",
    },
  },
  base: {
    eyebrow: "Unter der Haube",
    title: "Worauf all diese Lösungen stehen",
    lead: "In jedem Beispiel läuft dieselbe Plattform. Nur die Pakete mit Geräten und Logik unterscheiden sich.",
    aiTitle: "Was der KI-Assistent tut",
    note: "In der Demo ist die Technik simuliert. Treiber für Ihre Wechselrichter, Batterien und Pumpen kommen im Projekt hinzu.",
  },
};
