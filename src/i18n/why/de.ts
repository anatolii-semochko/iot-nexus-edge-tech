import type { WhyContent } from "./types";

export const de: WhyContent = {
  title: "Warum Nexus Edge",
  description:
    "Warum es Nexus Edge gibt: das Problem eines Zoos isolierter Controller, die Anforderungen, was es gab und warum es nicht passte, die Entscheidungen hinter der Plattform und was sie gebracht haben.",
  eyebrow: "Warum Nexus Edge",
  lead: "Eine technische Antwort auf ein praktisches Problem: das Problem, die Anforderungen, die vorhandenen Optionen, die getroffenen Entscheidungen - und was sie gebracht haben.",
  toc: { problem: "Das Problem", requirements: "Anforderungen", options: "Was es gab", decisions: "Entscheidungen", results: "Was es brachte", next: "Wie es weitergeht" },
  problem: {
    eyebrow: "Wie es begann",
    title: "Ich brauchte einen neunten Lichtkanal",
    paragraphs: [
      "Ich plante ein neues Aquariensystem auf dem üblichen Weg: ein Lichtcontroller, ein Temperaturregler, CO2- und Düngerdosierung, Nachfüllung nach Wasserstand, Überwachung von Durchfluss und Wasserwerten. Der beste Lichtcontroller auf dem Markt hatte acht Kanäle. Ich brauchte neun. Programmieren ließ er sich nur über USB, und die Helligkeit reichte von 1 bis 100 % - ohne jede Vorstellung davon, wie viel Licht das Becken am Tag bekam.",
      "Dann, beim Durchsehen der Zeichnungen, wurde mir klar: Das Problem war nicht der neunte Kanal. Das Problem war der Ansatz selbst - von Aquarianern jahrelang erprobt und von Grund auf falsch: ein Zoo von Controllern, voneinander isoliert. Keiner deckt den ganzen Bedarf, sie können sich nicht abstimmen, jeder wird einzeln eingerichtet. Mein Haus hatte denselben Zoo: die Stromversorgung, die Batterien, die Heizung, das Licht innen und außen, die Alarmanlage und die Zutrittskontrolle. Alle hängen vom selben Wetter ab - und keiner weiß von den anderen.",
      "Jeder Controller muss eingerichtet, überwacht, gewartet und nachjustiert werden. Isolierte Zeitschaltuhren laufen auseinander, und das System gerät aus dem Takt. Sie sitzen in verschiedenen Ecken des Gebäudes, und jeder verlangt seine eigene Zeit und Geduld. Früher oder später bleibt die Wartung liegen, und das Ende ist bekannt: Das Becken verwahrlost, Pflanzen und Fische sterben, und es wird abgebaut oder wird zum toten Teich.",
    ],
    needsTitle: "Ich brauchte etwas anderes:",
    needs: [
      "keinen Zoo isolierter Controller;",
      "keine Doppelungen - Wetter, Strom, Wasserversorgung einmal, für alle Systeme;",
      "Steuerung und Daten an einem Ort.",
    ],
    closing: [
      "Die Systeme auf dem Markt boten das nicht. Die Hausautomation konnte kein komplexes System aus Industriegeräten führen; die übrigen waren in ihren Funktionen begrenzt, in ihrer Architektur geschlossen oder durch sie beschränkt. Also beschloss ich, eine eigene Plattform zu bauen - flexibel und offen für Erweiterungen.",
      "Alle Endgeräte brachte ich in ein Netz aus günstigen STM32- und ESP32-Knoten. Alle Steuerpunkte führte ich an einem Ort zusammen und schloss dort auch die externen Dienste an: Preise, Wetter, Kalender. Darauf baute ich ein System, das all das bedienen kann - für den Menschen, die Oberfläche, den Simulator, die Steuerprozesse und die KI. So entstand Nexus Edge.",
    ],
    signature: "Anatolii Semochko, Autor von Nexus Edge",
    alt: "Ein aufgeschnittenes Haus: für jedes System ein eigener Controller, dazwischen verhedderte Kabel, der Besitzer kratzt sich am Kopf",
  },
  requirements: {
    eyebrow: "Anforderungen",
    title: "Was das System leisten musste",
    lead: "Aus dieser Geschichte kamen sechs Anforderungen. Jede Entscheidung unten beantwortet eine davon.",
    cards: [
      { title: "Ein Zentrum für Steuerung und Daten", text: "Jedes Gerät, jeder Wert und jeder Befehl an einem Ort - für den Menschen, den Bildschirm, den Kalender, den Simulator, die Steuerprozesse und die KI." },
      { title: "Keine Doppelungen", text: "Wetter, Strom, Wasserversorgung und Preise werden einmal gelesen und dienen jedem System." },
      { title: "Läuft ohne Internet", text: "Die Steuerung läuft vor Ort. Cloud und KI helfen, sind aber keine Abhängigkeit: Fällt die Leitung aus, läuft der Zeitplan trotzdem." },
      { title: "Sicher durch die Bauweise", text: "Ein physikalisch verbotener Zustand wird abgewiesen, bevor der Befehl die Hardware erreicht." },
      { title: "Erweiterbar ohne Fork", text: "Ein neues Gerät, ein neuer Bus oder Prozess ist ein Paket, keine Änderung am Kern." },
      { title: "Günstige Hardware", text: "Ein einfacher Sensor, ein Relais oder eine Pumpe braucht keinen eigenen Controller - ein günstiger STM32- oder ESP32-Knoten bedient ihn." },
    ],
  },
  options: {
    eyebrow: "Was es gab",
    title: "Die Optionen - und warum sie nicht passten",
    lead: "Bevor etwas gebaut wurde: die naheliegenden Kandidaten. Jeder ist gut in dem, wofür er gemacht wurde.",
    head: { name: "Option", good: "Stark in", short: "Warum nicht hier" },
    rows: [
      {
        name: "Controller der Hersteller",
        good: "Zuverlässig, für eine Aufgabe gebaut.",
        short: "Geschlossen und isoliert: ein Gerät, eine App, eigene Daten. Keine Abstimmung mit den anderen, und die Grenzen setzt der Hersteller - acht Kanäle, nicht neun.",
      },
      {
        name: "Hausautomation (Home Assistant und Ähnliches)",
        good: "Eine riesige Community, tausende Integrationen.",
        short: "Für ein Zuhause gemacht, nicht für Industriegeräte und lang laufende Prozesse: kein Domänenmodell, keine sicheren Zustände, keine Feldbusse wie CAN.",
      },
      {
        name: "SPS und SCADA",
        good: "Der Industriestandard, in Werken bewährt.",
        short: "Teuer, geschlossen und schwer zu ändern; keine Simulation der ganzen Anlage, keine KI, die in festgelegten Grenzen arbeitet.",
      },
      {
        name: "Node-RED und eigene Skripte",
        good: "Schneller Start, flexibel.",
        short: "Flows, kein Modell: keine Historie, keine Rechte, kein digitaler Zwilling - und es wächst zu einem System, das niemand mehr pflegen kann.",
      },
    ],
    note: "Keine davon wurde für eine ganze Anlage aus einfachen Geräten mit einem Gehirn vor Ort gemacht. Also musste die Plattform gebaut werden.",
  },
  decisions: {
    eyebrow: "Entscheidungen",
    title: "Wie es gebaut ist - und warum",
    lead: "Sechs Entscheidungen, jede an die Anforderungen oben gebunden.",
    cards: [
      { title: "Edge-first", text: "Das ganze System läuft auf einem Rechner der Raspberry-Pi-Klasse vor Ort, in Containern, unbeaufsichtigt. Nichts Wichtiges wartet auf die Cloud." },
      { title: "Günstige Knoten auf echten Bussen", text: "STM32-Knoten am CAN und ESP32-Knoten über MQTT mit eigener Firmware; als Gateway EdgeX Foundry mit einem eigenen CAN-Device-Service." },
      { title: "Ein digitaler Zwilling für jedes Gerät", text: "Jeder Knoten und jedes Gerät ist echt oder simuliert und wird live umgeschaltet - eine Anlage lässt sich aufbauen und testen, bevor die Hardware da ist." },
      { title: "Pakete (DNP)", text: "Ein Gerät, ein Knoten oder ein Prozess ist ein Paket, das durch alle Schichten geht: das Modell, die Logik, die Oberfläche, die Dokumentation, die KI." },
      { title: "KI in Grenzen", text: "Der Assistent liest das System und schlägt Änderungen vor; er wendet sie nur mit der Zugriffsstufe an, die Sie ihm gegeben haben - Off, Confirm oder Auto. Dieselben Werkzeuge stehen jedem Agenten über MCP offen." },
      { title: "Offen", text: "Der Kern ist Open Source. Das Projekt einer Anlage wird darauf gebaut, nicht in einem Fork." },
    ],
    alt: "Sechs Schichten als Stufen: die Knoten und Geräte, das Gateway, das Modell, der Bus und die Historie, die Prozesse, die Menschen und die KI",
  },
  results: {
    eyebrow: "Was es brachte",
    title: "Der Beweis läuft",
    cards: [
      { title: "Eine Live-Demo", text: "Eine Energieanlage, die Heizung eines Hauses und eines Büros, drei Aquarien - alles auf der Plattform, jetzt.", to: "demo" },
      { title: "22 636 € → 11 609 €", text: "Ein Monat der Energieanlage in der Demo: was die Energie ohne das System gekostet hätte und was bezahlt wurde.", to: "/solutions/energy-costs/#proof" },
      { title: "Ein Aquarium, das monatelang läuft", text: "Licht nach Wh pro Tag, CO2 nach pH, Dosierung und Wasserwechsel - das Aquarium pflegt das System, nicht das Gedächtnis.", to: "/solutions/aquarium/" },
      { title: "Dokumentiert", text: "Ein Benutzerhandbuch in vier Sprachen, eine Bibliothek von Paketen und ein MCP-Server für KI-Agenten.", to: "/docs/" },
    ],
  },
  next: {
    eyebrow: "Wie es weitergeht",
    title: "Derselbe Kern, weiter",
    text: "Prozesse, deren Ergebnis sich erst Wochen später zeigt, sind der Ort, an dem ein System mit Kamera, Historie und KI sich am meisten lohnt.",
    chips: ["Bienenstöcke", "Vertikale Farmen", "Lackierlinien", "Aquarien"],
    more: "Langsame Prozesse",
  },
  cta: { title: "Sehen Sie es laufen", lead: "Die Demo ist das System selbst, mit simulierten Geräten.", demo: "Live-Demo öffnen", author: "Über den Autor" },
};
