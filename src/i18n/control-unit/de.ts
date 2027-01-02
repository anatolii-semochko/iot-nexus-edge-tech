import type { ControlUnitText } from "./types";

export const de: ControlUnitText = {
  eyebrow: "Hardware - die Steuereinheit",
  title: "Industrielle Zuverlässigkeit ohne Industriepreis",
  description:
    "Ein Raspberry Pi, ein 24-V-Netzteil mit Akku und eine kleine Platine, die über beide wacht: eine Steuereinheit, der Sie einen Prozess anvertrauen können - über Nächte und Wochenenden, Stromausfälle und hängende Software hinweg - für 140-325 Euro.",
  lead:
    "Ein Raspberry Pi, ein 24-V-Netzteil mit Akku und eine kleine Platine, die über beide wacht. In ein Gehäuse eingebaut, ergeben sie eine Steuereinheit, die ohne Aufsicht arbeitet: in der Nacht und am Wochenende, bei einem Stromausfall und bei einem eingefrorenen Programm, an einem Ort, an den wochenlang niemand kommt. Und das zu einem Bruchteil des Preises einer Industriesteuerung.",
  heroImage: { key: "rcb-iso", alt: "Das Raspberry Control Board mit dem Raspberry Pi 4 und dem Steuerknoten", caption: "Das Raspberry Control Board, Rev. 0.4 - der Entwurf" },

  traits: {
    title: "Was ein professionelles System ausmacht",
    intro: "Ein günstiges und ein industrielles System können dasselbe Programm ausführen. Der Unterschied zeigt sich in dem, was drumherum geschieht - wenn etwas schiefgeht.",
    cards: [
      { title: "Zuverlässigkeit", text: "Jedes Teil, das ausfallen kann, fällt irgendwann aus. Je weniger solcher Teile - bewegliche, verschleißende, billige an kritischen Stellen -, desto seltener die Störungen." },
      { title: "Unterbrechungsfreiheit", text: "Das System arbeitet so weit wie möglich selbstständig und hängt so wenig wie möglich von der Außenwelt ab: vom Stromnetz, vom Internet, von einem Menschen in der Nähe." },
      { title: "Überwachung", text: "Jedes System stürzt eines Tages ab oder bleibt hängen - in der Software oder in der Hardware. Meist hilft ein Neustart, aber jemand muss ihn auslösen. Dafür haben professionelle Systeme einen Watchdog." },
      { title: "Robustheit", text: "Industrielle Hardware arbeitet dort, wo es heiß, kalt, feucht oder staubig ist, neben Motoren und ihren Störungen." },
    ],
  },

  cost: {
    title: "Was ein Stillstand kostet, wenn niemand da ist",
    paragraphs: [
      "Ein kleines Steuersystem wirkt einfach und anspruchslos - bis es stehen bleibt. Um Mitternacht, an einem Sonntag, in den Ferien, in einem Pumpenhaus zwei Autostunden entfernt: Der Rechner hängt, und niemand ist da, um ihn neu zu starten. Bis es jemand bemerkt, kann der Schaden den Preis des Systems um ein Vielfaches übersteigen:",
    ],
    examples: [
      "ein Weingut verliert einen Tank Wein, weil die Gärung nicht mehr gekühlt wurde;",
      "Fische sterben im Aquarium oder in der Fischzucht, wenn Belüftung oder Heizung ausfallen;",
      "ein Gewächshaus verliert die Ernte - die Pumpen standen still, oder umgekehrt: ein Düngerventil blieb die ganze Nacht offen;",
      "ein Kühlhaus erwärmt sich, ein Heizraum friert ein - die Liste lässt sich fortsetzen.",
    ],
    gap: "Auch teure Industriesteuerungen bieten nicht immer genau die Funktionen, die ein bestimmter Fall braucht - am wenigsten einen automatischen Neustart des Rechners selbst, wenn die Software hängt.",
  },

  recipe: {
    title: "Zuverlässig, ohne teuer zu werden",
    steps: [
      {
        title: "1. Ein Gehäuse für die Umgebung",
        text: "Schützen Sie die Elektronik vor der Außenwelt - passend zum Einsatzort. Wählen Sie das Gehäuse:",
        chips: ["dicht", "dicht, mit Druckausgleichsventil", "natürlich belüftet", "mit Zwangsbelüftung", "geschirmt"],
      },
      { title: "2. Strom, der nicht ausfällt", text: "Geben Sie der Einheit mehr als eine Stromquelle. Das Minimum: das Netz und ein Akku, der ohne Unterbrechung übernimmt." },
      { title: "3. Ein Watchdog", text: "Ergänzen Sie einen unabhängigen Wächter, der merkt, wenn das System falsch läuft, und es ohne Menschen neu startet." },
      { title: "4. Ein bewährter Rechner", text: "Bauen Sie auf einem Mikrocomputer aus der Massenfertigung mit langer Lieferzeit auf, nicht auf einer seltenen Platine, die in zwei Jahren verschwindet." },
    ],
  },

  pi: {
    title: "Warum ein Raspberry Pi",
    paragraphs: [
      "Für die allermeisten Steuersysteme reicht ein Raspberry Pi heute mehr als aus. Ein Vierkernprozessor und bis zu 8 GB Arbeitsspeicher bewältigen mühelos den gesamten Software-Stack eines Servers: Linux und Docker, eine Datenbank, die Prozesse, eine Weboberfläche, den KI-Assistenten. Dabei braucht der Rechner nur wenige Watt, sodass ihn schon ein kleiner Akku stundenlang versorgt.",
      "Ein Bastlerboard ist er längst nicht mehr. Etwa drei Viertel der verkauften Raspberry-Pi-Rechner und -Module gehen an Industrie- und Embedded-Kunden. Der Hersteller sagt zu, den Raspberry Pi 4 mindestens bis Januar 2034 zu fertigen - die Einheit, die Sie heute bauen, lässt sich also auch in acht Jahren mit demselben Teil reparieren. Und wächst ein Projekt, zieht dieselbe Software unverändert auf ein Compute Module im Hutschienengehäuse, einen Industrie-PC oder einen Server um.",
    ],
    facts: [
      { title: "Bis 2034", text: "Der Raspberry Pi 4 wird mindestens bis Januar 2034 produziert." },
      { title: "Etwa 75 %", text: "der verkauften Raspberry-Pi-Boards und -Module gehen in Industrie und Embedded-Produkte (2025)." },
      { title: "Wenige Watt", text: "Der ganze Rechner braucht weniger als eine Glühbirne; ein Akku hält ihn stundenlang." },
      { title: "Ein Stack", text: "Linux und Docker - dieselben Images auf einem Pi und auf einem Server." },
    ],
  },

  power: {
    title: "Unterbrechungsfreie 24 V",
    paragraphs: [
      "In der Industriesteuerung gibt es mehrere Versorgungsstandards für Geräte - von 12 bis 48 Volt -, und der verbreitetste davon ist 24 V DC: Mit dieser Spannung arbeiten SPS, Sensoren und Ventile in jedem Schaltschrank. Deshalb setzt auch die Einheit auf 24 V: Ein Netzteil versorgt den Rechner und über denselben Stecker jeden Knoten am CAN-Bus.",
      "Die einfachste unterbrechungsfreie Versorgung ist ein Schaltnetzteil mit Ladefunktion. Solange das Netz da ist, versorgt es die Einheit und hält den Akku geladen; fällt das Netz aus, übernimmt der Akku. Die Platine wandelt die 24 V in die 5 V um, die der Raspberry Pi braucht, und misst beide Spannungen.",
    ],
    points: [
      "Ein 24-V-Netzteil mit USV- / Ladefunktion, 35 W für die Einheit selbst - mehr, wenn auch die Knoten am Bus daraus versorgt werden.",
      "Zwei 12-V-Bleiakkus in Reihe ergeben 24 V. Zwei Akkus mit 5 Ah halten die Einheit allein etwa 7-12 Stunden.",
      "Prüfen Sie die Umschaltung vor dem Einbau: Manche Netzteile brechen beim Netzausfall kurz ein. Die Eingangskondensatoren der Platine und ihr Weitbereichswandler (9-36 V) überbrücken einen kurzen Einbruch, aber keinen Abfall auf null.",
    ],
    images: [
      { key: "ups-supply", alt: "Schaltnetzteile mit USV- / Ladefunktion", caption: "Ein Schaltnetzteil mit Ladefunktion" },
      { key: "battery", alt: "Ein verschlossener 12-V-Bleiakku", caption: "Ein 12-V-Bleiakku - zwei in Reihe ergeben 24 V" },
    ],
    prices: [
      { item: "Netzteil mit USV-Funktion, 24 V 35 W", price: "20,50 €" },
      { item: "Bleiakku 12 V 5 Ah, zwei Stück", price: "2 × 14,00 €" },
    ],
    note: "Preise: AliExpress, November 2026.",
  },

  watchdog: {
    title: "Ein Watchdog, der auch sich selbst überwacht",
    questions: [
      {
        title: "Woran erkennt man, dass das System falsch läuft?",
        text: "Nach einer Störung kann ein System aktiv bleiben und trotzdem nicht richtig arbeiten. Linux läuft, der Rasbora-Kern antwortet, aber die Prozesse erledigen ihre Arbeit nicht. Ein gewöhnlicher Watchdog prüft nur, ob der Rechner lebt - einen solchen Ausfall sieht er nicht.",
      },
      {
        title: "Wer überwacht den Watchdog?",
        text: "Auch der Wächter kann ausfallen. Ein noch so kluger Überwachungsprozess im System bleibt zusammen mit dem System stehen - und meldet dann nichts und startet nichts neu.",
      },
    ],
    answerTitle: "Die Antwort: gegenseitige Überwachung",
    answer: [
      "Die Platine trägt einen eigenen Knoten - einen STM32-Mikrocontroller mit eigener Firmware, unabhängig vom Raspberry Pi. Der Knoten überwacht Rasbora, und Rasbora überwacht den Knoten. Jede Seite merkt, wenn die andere verstummt.",
    ],
    sides: [
      {
        title: "Der Knoten überwacht Rasbora",
        points: [
          "Ein Rasbora-Prozess schickt dem Knoten jede Sekunde einen Puls über den CAN-Bus.",
          "Bleibt der Puls aus, schaltet der Knoten die LEDs ein, dann den Summer, dann startet er den Raspberry Pi neu.",
          "All das geschieht in der Firmware des Knotens - er braucht dafür nichts vom Rechner.",
        ],
      },
      {
        title: "Rasbora überwacht den Knoten",
        points: [
          "Der Knoten sendet seinen eigenen Herzschlag - einen Zähler, der jede Sekunde wächst.",
          "Bleibt der Zähler stehen, meldet Rasbora eine Warnung, dann einen Fehler - wie bei jedem stummen Knoten am Bus.",
          "So bleibt auch ein ausgefallener Watchdog nicht unbemerkt.",
        ],
      },
    ],
    arrows: ["Puls, 1 s →", "← Herzschlag, 1 s"],
    chainTitle: "Ein Puls beweist, dass die ganze Kette arbeitet",
    chain: ["Linux", "Docker und die Container", "der Rasbora-Kern", "der Scheduler der Prozesse", "das Gateway und sein CAN-Treiber", "der CAN-Bus selbst"],
    escalationTitle: "Wenn der Puls ausbleibt",
    escalation: [
      { when: "2 s", what: "die gelbe und die rote LED blinken abwechselnd" },
      { when: "1, 2, 3 min", what: "der Summer: kurze Töne, dann lange, dann ein Dauerton in zwei Tonhöhen; Mute schaltet ihn für diesen Ausfall stumm" },
      { when: "5, 15, 30 min", what: "ein Neustart des Raspberry Pi - drei Versuche" },
      { when: "danach", what: "der Knoten gibt auf: ein Hardwarefehler, ein Mensch wird gebraucht" },
    ],
  },

  board: {
    title: "Was die Steuerplatine leistet",
    intro: "Das Raspberry Control Board trägt die ganze Einheit: den Raspberry Pi, seine CAN-Schnittstelle, die 24-V-Versorgung und den Steuerknoten. Jedes Modul steckt in einem Sockel und jedes ist optional - Firmware und Rasbora zeigen einen fehlenden Sensor als fehlend an, nicht als Null. Auf derselben Platine entsteht so eine vollständige oder eine abgespeckte Einheit.",
    features: [
      { title: "Versorgung und Verbrauch", text: "Zwei INA226-Messer: am 24-V-Eingang, der auch den Bus speist, und an den 5 V des Raspberry Pi - jeweils Spannung, Strom und Leistung." },
      { title: "Das Klima im Gehäuse", text: "Ein AHT20-Sensor misst Temperatur und Luftfeuchte im Gehäuse; Rasbora warnt, wenn einer der Werte seinen Bereich verlässt." },
      { title: "Der Rasbora-Kern", text: "Der Knoten prüft den Puls des Kerns auf dem physischen Bus - und damit Linux, den Kern, den CAN-Treiber und den Bus." },
      { title: "Gegenseitige Überwachung", text: "Der Gerätedienst von Rasbora überwacht den Heartbeat-Frame des Knotens (wie ein Heartbeat-Consumer bei CANopen), der Knoten den Puls - das Steuersystem und sein Watchdog prüfen einander." },
      { title: "Licht und Ton", text: "Grüne, gelbe und rote LEDs und ein Summer zeigen den Zustand des Systems und den Puls des Kerns; eine Mute-Taste; Schalter, die den Summer und den automatischen Neustart abschalten." },
      { title: "Aktive Kühlung", text: "Ein Rasbora-Prozess regelt den Lüfter des Raspberry Pi nach dessen Temperaturkurve (einstellbar). Geht die Steuerung verloren, dreht der Knoten den Lüfter auf die höchste Drehzahl." },
    ],
    screen: { title: "Was Sie in Rasbora sehen", text: "Der Ressourcenmonitor zeigt die Platine neben dem Computer selbst: wie warm und feucht es im Schrank ist, ob die Versorgung ihre 5 V hält, wie schnell der Lüfter dreht. Der Ring um jede Anzeige zeigt, wo eine Warnung beginnt und wo ein Fehler. Diese Grenzen legen Sie selbst fest.", alt: "Vier Anzeigen mit ihrem Tagesverlauf: Temperatur im Schrank, Luftfeuchte, 5-V-Versorgung und Lüfter", caption: "Die Werte der Kontrollplatine in der Demo; dort ist die Platine simuliert." },
    images: [
      { key: "rcb-bare-top", alt: "Die unbestückte Steuerplatine, Oberseite", caption: "Oberseite, unbestückt" },
      { key: "rcb-bare-bottom", alt: "Die unbestückte Steuerplatine, Unterseite", caption: "Unterseite, unbestückt" },
      { key: "rcb-top", alt: "Die Steuerplatine mit dem Raspberry Pi und den Modulen", caption: "Bestückt" },
    ],
    pricesTitle: "Die Bauteile der Platine",
    prices: [
      { item: "Blue Pill (STM32F103C8T6)", price: "2,00 €" },
      { item: "CAN-Transceiver WCMCU-230 (SN65HVD230), zwei Stück", price: "2 × 1,02 €" },
      { item: "Temperatur- und Feuchtesensor AHT20", price: "0,33 €" },
      { item: "Leistungsmesser INA226, zwei Stück", price: "2 × 0,46 €" },
      { item: "CAN-Controller MCP2515, DIP-18", price: "0,71 €" },
      { item: "Abwärtswandler XY-3606, 9-36 V auf 5 V 5 A", price: "3,00 €" },
      { item: "Kleinteile: Steckverbinder, Sicherungen, LEDs, Summer, Schalter", price: "etwa 5 €" },
    ],
    pricesTotal: { item: "Steuerplatine, ohne die Leiterplatte selbst", price: "etwa 15 €" },
    pricesNote: "Preise: AliExpress, November 2026. Der Raspberry Pi 4 (2 GB) - etwa 90 €.",
  },

  prototype: {
    title: "Keine Leiterplatte zur Hand? Bauen Sie auf einer Lochrasterplatine",
    paragraphs: [
      "Die Steuereinheit lässt sich auf einer Lochrasterplatine aufbauen, ohne an Funktion oder Zuverlässigkeit einzubüßen: dieselben Module in denselben Sockeln, nur sind die Verbindungen Drähte statt Kupferbahnen. So entstand die erste Einheit - der Raspberry Pi mit Kühlkörper und Lüfter, die Blue Pill, die CAN-Module, die Sensoren und die Anzeigen auf einer Platine.",
      "Sie kann alles, was die gedruckte Platine kann: Die grüne LED blinkt einmal pro Sekunde im Takt des Kern-Pulses, und derselbe Puls erscheint in der Rasbora-Oberfläche.",
    ],
    images: [
      { key: "prototype-top", alt: "Der Prototyp der Steuereinheit auf einer Lochrasterplatine, von oben" },
      { key: "prototype-iso", alt: "Der Prototyp der Steuereinheit auf einer Lochrasterplatine, von der Seite" },
    ],
    video: {
      caption: "Der Prototyp bei der Arbeit: Die grüne LED blinkt im Takt des Rasbora-Pulses, einmal pro Sekunde.",
      alt: "Die Prototyp-Platine neben einem Laptop mit der Rasbora-Oberfläche; die grüne LED blinkt",
    },
  },

  total: {
    title: "Was die ganze Einheit kostet",
    rows: [
      { item: "Raspberry Pi (je nach Modell)", price: "80-160 €" },
      { item: "Raspberry Control Board", price: "etwa 15 €" },
      { item: "Netzteil mit Akku (je nach Leistung und Kapazität)", price: "35-70 €" },
      { item: "Gehäuse (je nach Umgebung)", price: "10-80 €" },
    ],
    sum: { item: "Summe", price: "140-325 €" },
    paragraphs: [
      "Für dieses Geld bekommen Sie ein Steuersystem, auf das Sie sich verlassen können und das ohne ständige Aufsicht arbeitet: Es läuft ohne Netzstrom weiter, startet sich nach einem Hänger selbst neu, behält sein eigenes Klima und seine Versorgung im Blick und kühlt sich selbst - zum Preis eines einzigen günstigen Industriemoduls.",
    ],
  },

  files: {
    title: "Dokumentation und Dateien",
    intro: "Alles, was Sie zum Bau der Einheit brauchen, ist offen, unter der Apache-2.0-Lizenz - in der Bibliothek, beim Paket des Knotens.",
    links: [
      { label: "Dokumentation", text: "Die Platine, ihre Überwachungsfunktionen, die CAN-Belegung, die Rasbora-Geräte.", href: "/library/node-control-node/" },
      { label: "Schaltplan (PDF)", text: "Die Schaltung der Trägerplatine mit allen Modulen und Steckverbindern.", href: "/library-files/node-control-node/docs/images/rcb-schematic.pdf" },
      { label: "Verdrahtung", text: "Die Module an der Blue Pill und am Raspberry Pi, Pin für Pin.", href: "/library/node-control-node/#doc-wiring" },
      { label: "Firmware", text: "Die Firmware des Knotens: mit PlatformIO bauen und flashen.", href: "/library/node-control-node/#doc-firmware" },
      { label: "Leiterplatten-Layout", text: "Die KiCad-Projekte der Platine und der GPIO-Brücke, die Stückliste.", href: "/library/node-control-node/#doc-pcb" },
      { label: "Gerber-Dateien", text: "Die Fertigungsdaten der Platine, bereit zum Hochladen beim Leiterplattenhersteller.", href: "/library-files/node-control-node/pcb/fabrication/rcb-gerbers.zip" },
    ],
  },

  more: {
    title: "Weiterlesen",
    links: [
      { label: "Raspberry Pi", text: "Der Rechner, auf dem die Plattform läuft - und wann besser ein Server.", href: "/hardware/raspberry-pi/" },
      { label: "STM32", text: "Der Mikrocontroller des Steuerknotens und der kabelgebundenen Knoten am CAN-Bus.", href: "/hardware/stm32/" },
    ],
  },
  sourcesTitle: "Quellen",
  card: {
    title: "Die Steuereinheit",
    text: "Ein Raspberry Pi, ein 24-V-Netzteil mit Akku und eine Platine, die über beide wacht - industrielle Zuverlässigkeit für 140-325 €.",
  },
};
