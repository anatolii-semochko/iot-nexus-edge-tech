import type { WhyContent } from "./types";

export const de: WhyContent = {
  title: "Warum Rasbora",
  description:
    "Woher Rasbora kommt: Es fehlte ein Lichtkanal, doch das eigentliche Problem war ein Zoo von Reglern. Sechs Anforderungen, was es schon gab, wie das System gebaut ist und was daraus wurde.",
  eyebrow: "Warum Rasbora",
  slogan: "Ein Gehirn statt eines Zoos von Reglern",
  lead: "Jede Anlage im Haus hat ihren eigenen Regler, und keiner weiß von den anderen. Hier lesen Sie, wie aus diesem Ärgernis eine Plattform wurde: was fehlte, was es schon gab und wie wir uns entschieden haben.",
  alt: "Kompressor, Wärmepumpe und eine Platine sind an einen Schrank angeschlossen, von dem eine Verbindung zu einem Haus führt",
  toc: { problem: "Der Anfang", requirements: "Anforderungen", options: "Was es gab", decisions: "Entscheidungen", results: "Was daraus wurde", next: "Wie es weitergeht" },
  problem: {
    eyebrow: "Wie es begann",
    title: "Alles begann mit einem Aquarium",
    parts: [
      {
        title: "Ich brauchte einen neunten Lichtkanal",
        text: [
          "Ich plante ein neues Aquarium, wie es alle tun: ein Regler für das Licht, einer für die Temperatur, dazu CO2, Dünger, Nachfüllung, Strömung und Wasserwerte.",
          "Der beste Lichtregler auf dem Markt hatte acht Kanäle. Ich brauchte neun. Einstellen ließ er sich nur über USB, die Helligkeit kannte er in Prozent, und wie viel Licht das Becken am Tag bekam, wusste er gar nicht.",
        ],
        alt: "Ein Regler mit acht Buchsen: Acht Lampen leuchten, die neunte ist dunkel, ihr Stecker liegt am Boden",
      },
      {
        title: "Am Kanal lag es nicht",
        text: [
          "Beim Blick auf die Zeichnungen wurde mir klar: Der ganze Ansatz ist falsch. Das ist ein Zoo von Reglern. Jeder kann eine Sache, jeder wird einzeln eingestellt, und absprechen können sie sich nicht.",
          "In meinem Haus stand derselbe Zoo: Strom, Batterien, Heizung, Licht, Alarmanlage. Alle hängen vom selben Wetter ab, und keiner weiß von den anderen.",
        ],
        alt: "Ein aufgeschnittenes Haus: für jede Anlage ein eigener Regler, dazwischen verknotete Kabel, und jemand kratzt sich am Kopf",
      },
      {
        title: "Wie das endet",
        text: [
          "Die Zeitschaltuhren laufen auseinander, die Regler hängen in verschiedenen Ecken, und jeder will Zeit und Geduld. Früher oder später schiebt man die Pflege auf.",
          "Der Rest ist bekannt: Pflanzen und Fische sterben, das Aquarium wird abgebaut oder zum toten Teich.",
        ],
        alt: "Ein verwahrlostes Aquarium voller Algen, daneben jemand mit ausgebreiteten Händen",
      },
    ],
    needsTitle: "Ich wollte etwas anderes:",
    needs: ["keinen Zoo einzelner Regler;", "Wetter, Strom und Wasser einmal für alle Anlagen;", "Steuerung und Daten an einem Ort."],
    closing:
      "So etwas gab es nicht zu kaufen, also baute ich es selbst. Alle Geräte hängte ich mit günstigen STM32- und ESP32-Platinen an ein Netz und holte Preise, Wetter und Kalender dazu. Darüber kam ein System für Menschen, Prozesse, Simulator und KI. So entstand Rasbora.",
    signature: "Anatolii Semochko, Autor von Rasbora",
  },
  requirements: {
    eyebrow: "Anforderungen",
    title: "Was das System können musste",
    lead: "Aus dieser Geschichte ergaben sich sechs Anforderungen.",
    cards: [
      { title: "Eine Zentrale", text: "Jedes Gerät, jeder Wert und jeder Befehl an einem Ort: für Menschen, Prozesse, Kalender, Simulator und KI.", alt: "Der Rasbora-Schrank in der Mitte, daran Maschinen, ein Kompressor und ein Aquarium" },
      { title: "Nichts doppelt", text: "Wetter, Preise, Strom und Wasser werden einmal gelesen und dienen allen Anlagen.", alt: "Ein Schrank auf einer Insel versorgt alles ringsum mit Wetter, Preisen, Anzeigen und Rechnungen" },
      { title: "Läuft ohne Internet", text: "Entschieden wird vor Ort. Cloud und KI helfen, doch wenn die Verbindung ausfällt, läuft der Zeitplan weiter.", alt: "Eine Anlage unter einer Kuppel arbeitet weiter, obwohl das Kabel zur Cloud durchtrennt ist" },
      { title: "Gefährliches kommt nicht durch", text: "Einen Befehl, der gegen eine Sicherheitsregel verstößt, lehnt das System ab, bevor er die Hardware erreicht.", alt: "Ein Befehl vom Bildschirm geht durch ein Tor mit Schild und erst dann zum Kompressor" },
      { title: "Wächst ohne Umbau", text: "Ein neues Gerät, ein Bus oder ein Prozess ist ein Paket. Der Kern bleibt, wie er ist.", alt: "Vier Kisten als Pakete: Gerät, Messgerät, Prozess und Knoten" },
      { title: "Einfache Hardware", text: "Sensor, Relais oder Pumpe brauchen keinen eigenen Regler: Ein günstiger Knoten mit STM32 oder ESP32 genügt.", alt: "Platine, Manometer und Pumpe auf gleichen Sockeln eines Busses, daneben ein freier Platz" },
    ],
  },
  options: {
    eyebrow: "Was es gab",
    title: "Warum nichts Fertiges nehmen",
    lead: "Zuerst sahen wir uns an, was es schon gab. Jede Lösung ist gut in ihrem Fach.",
    head: { name: "Lösung", good: "Was sie gut kann", short: "Warum sie nicht passte" },
    rows: [
      { name: "Regler der Hersteller", good: "Zuverlässig, für eine Aufgabe gemacht.", short: "Geschlossen: eigene App, eigene Daten. Mit anderen sprechen sie nicht, und die Grenze setzt der Hersteller: acht Kanäle, nicht neun." },
      { name: "Hausautomation (Home Assistant und andere)", good: "Eine riesige Community, Tausende Integrationen.", short: "Für das Zuhause gemacht. Industriegeräte, CAN-Bus, sichere Zustände und wochenlange Prozesse sind nicht ihr Fach." },
      { name: "SPS und SCADA", good: "Industriestandard, in Fabriken bewährt.", short: "Teuer, geschlossen, schwer zu ändern. Die ganze Anlage lässt sich nicht simulieren, und eine KI mit klaren Befugnissen fehlt." },
      { name: "Node-RED und eigene Skripte", good: "Schneller Start, volle Freiheit.", short: "Es gibt Abläufe, aber keinen Verlauf, keine Rechte, keinen digitalen Zwilling. Nach ein, zwei Jahren findet sich niemand mehr zurecht." },
    ],
    note: "Keine davon ist für eine ganze Anlage gemacht, in der einfache Geräte vor Ort ein gemeinsames Gehirn haben. Deshalb haben wir die Plattform gebaut.",
  },
  decisions: {
    eyebrow: "Entscheidungen",
    title: "Wie es gebaut ist",
    lead: "Sechs Entscheidungen antworten auf die sechs Anforderungen.",
    cards: [
      { title: "Alles vor Ort", text: "Das System läuft auf einem Computer der Raspberry-Pi-Klasse direkt in der Anlage, ohne Aufsicht. Nichts Wichtiges wartet auf die Cloud." },
      { title: "Günstige Knoten an echten Bussen", text: "STM32 am CAN und ESP32 über MQTT, mit eigener Firmware. Zwischen ihnen und dem System steht das Gateway EdgeX Foundry." },
      { title: "Ein Zwilling für jedes Gerät", text: "Jeder Knoten lässt sich im laufenden Betrieb durch eine Simulation ersetzen und wieder zurück. So prüfen Sie die Anlage, bevor die Hardware kommt." },
      { title: "Pakete (DNP)", text: "Gerät, Knoten oder Prozess kommt als ein Paket: Modell, Logik, Ansicht, Hilfe und das Wissen für die KI." },
      { title: "KI mit klaren Befugnissen", text: "Der Assistent liest das System und schlägt Änderungen vor. Die Stufe bestimmen Sie: Off - aus, Confirm - nur mit Ihrer Zustimmung, Auto - selbstständig. Über MCP arbeitet jeder andere Agent genauso." },
      { title: "Offener Quellcode", text: "Der Kern ist offen. Ihr Projekt entsteht darauf und nicht in einer eigenen Kopie." },
    ],
    alt: "Sechs Schichten als Stufen: Knoten und Geräte, Gateway, Modell, Bus und Verlauf, Prozesse, Menschen und KI",
  },
  results: {
    eyebrow: "Was daraus wurde",
    title: "Es läuft bereits",
    cards: [
      { title: "Live-Demo", text: "Energie, Heizung, Metallwerkstatt und Aquarien auf einer Plattform. Sie können sofort hineinschauen.", to: "demo", alt: "Die Energieansicht der Demo: Leistung, Ladestand, Preis, Strategie" },
      { title: "42.649 € → 20.771 €", text: "Ein Monat der Energieanlage in der Demo: was die Energie ohne das System gekostet hätte und was sie mit ihm gekostet hat.", to: "/solutions/energy-costs/#proof", alt: "Ein Gebäude mit Modulen und Windrädern, davor jemand mit zufriedenem Gesicht" },
      { title: "Ein Aquarium, um das sich das System kümmert", text: "Licht, CO2, Dünger und Wasserwechsel: An die Pflege denkt das System, nicht der Mensch.", to: "/solutions/aquarium/", alt: "Ein Aquarium mit Filtern, Behältern und CO2-Flasche an einer Leitung" },
      { title: "Alles beschrieben", text: "Ein Handbuch in vier Sprachen, eine Bibliothek von Paketen und eine Dokumentation, die auch die KI liest.", to: "/docs/", alt: "Die Seite der Bibliothek: eine Liste von Geräten mit Beschreibungen" },
    ],
  },
  next: {
    eyebrow: "Wie es weitergeht",
    title: "Am spannendsten ist es dort, wo Ergebnisse Wochen brauchen",
    text: "Ein Bienenstock, eine Farm oder eine Lackierlinie zeigt einen Fehler nicht sofort. Genau dort helfen Kamera, Verlauf und KI in einem System am meisten.",
    chips: ["Bienenstöcke", "Vertikale Farmen", "Lackierlinien", "Aquarien"],
    more: "Langsame Prozesse",
    alt: "Vier kleine Inseln in einer Reihe: Aquarium, Bienenstöcke, vertikale Farm und Lackierlinie, an jeder eine Kamera",
  },
  cta: { title: "Sehen Sie selbst, wie es läuft", lead: "Die Demo ist dasselbe System, nur die Geräte sind simuliert.", demo: "Live-Demo öffnen", author: "Über den Autor" },
};
