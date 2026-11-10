// The industries block in German (the Ukrainian one - uk.ts - is the original).
import type { IndustriesContent } from "./types";

export const de: IndustriesContent = {
  capsTitle: "Was Nexus Edge in jeder Branche kann",
  capsLead: "Die Branchen unterscheiden sich, die Aufgaben der Automatisierung wiederholen sich. Das bringt die Plattform an jeden Standort - von der Werkhalle bis zum Gewächshaus.",
  caps: [
    {
      title: "Sie erweckt alte Anlagen ganz ohne Automatik zum Leben",
      text: "Nach Schätzungen der Branche hat der größte Teil der Maschinen in den Werken bis heute keine Verbindung zur digitalen Welt. Nexus Edge verlangt nicht, sie zu ersetzen: Strom-, Druck- und Temperatursensoren und ein Knoten für ein paar Euro neben der Maschine geben ihr Zustand, Protokoll, Alarme und Steuerung - eine Drehmaschine aus den 1990ern läuft in einem System mit einer neuen.",
      links: [
        { label: "Ihre Anlagen", to: "/your-equipment/" },
        { label: "STM32-Knoten", to: "/hardware/stm32/" },
      ],
    },
    {
      title: "Sie bringt Geräte verschiedener Hersteller und Standards in ein System",
      text: "Modbus, CAN, MQTT, eigene Protokolle, externe Dienste - jedes Gerät kommt über ein Gateway herein und wird Teil eines Modells des Standorts. Der Kompressor des einen Herstellers, der Wechselrichter des zweiten und die Sensoren des dritten werden von einer Stelle aus nach denselben Regeln gesteuert.",
      links: [
        { label: "Integrationen", to: "/integrations/" },
        { label: "Plattform", to: "/platform/" },
      ],
    },
    {
      title: "Sie baut Automatisierung von Grund auf",
      text: "Vom STM32- oder ESP32-Knoten für ein paar Euro bis zum Industrieserver - ein Stack von der Firmware bis zur Oberfläche. Das System lässt sich im Simulator aufbauen und prüfen, bevor der erste Sensor gekauft ist, und dann Teil für Teil auf echte Hardware umstellen.",
      links: [
        { label: "Hardware", to: "/solutions/#hardware" },
        { label: "Raspberry Pi oder Server", to: "/hardware/raspberry-pi/" },
      ],
    },
    {
      title: "Sie steuert klug, nicht nach Zeitschaltuhr",
      text: "Pläne für den nächsten Tag nach Preisen und Wetterprognose, Strategien für verschiedene Arten von Tagen, die Wahl nach den ähnlichsten Tagen der Geschichte - und das Ledger, das jeden Tag in Geld zeigt, was es gebracht hat.",
      links: [
        { label: "Wie die Kosten sinken", to: "/solutions/energy-costs/" },
        { label: "Die Energie in der Demo", to: "demo:energy" },
      ],
    },
    {
      title: "Sie nutzt KI - in den Grenzen, die Sie setzen",
      text: "Der Assistent erklärt, prüft, plant und schlägt Änderungen vor - für das ganze System oder ein einzelnes Paket. Für jeden Bereich entscheidet ein Mensch: nur lesen, jede Änderung mit Bestätigung oder eigenständig mit Protokoll. Über MCP stehen dieselben Werkzeuge Ihren eigenen Agenten offen.",
      links: [
        { label: "Fähigkeiten", to: "/capabilities/" },
        { label: "Der KI-Assistent in der Demo", to: "demo:ai" },
      ],
    },
    {
      title: "Sie trägt komplexe Systeme mit vielen Ebenen",
      text: "Gebäude - Etage - Raum - Gerät, viele Standorte in einer Oberfläche, Rollen und Rechte auf jedem Objekt. Die Sicherheit sitzt im Knoten: Ein Schwimmerschalter stoppt die Pumpe auch ohne Verbindung zum Server, und der Server sieht, was passiert ist.",
      links: [
        { label: "Der Knoten und seine Firmware", to: "/platform/#node" },
        { label: "Warum Nexus Edge", to: "/why/" },
      ],
    },
  ],
  listTitle: "Branchen - die gefragtesten zuerst",
  listLead: "Die Reihenfolge folgt der Nachfrage auf dem Markt der Edge-Automatisierung und dem, wo die Plattform am meisten Ungewöhnliches bringt.",
  problem: "Die Aufgabe",
  does: "Was Nexus Edge tut",
  imagePending: "Das Bild kommt",
  items: [
    {
      title: "Energie und Microgrids",
      problem: "Solarmodule, Windräder, Batterien und ein Netz, dessen Tarif sich stündlich ändert: Laden, „wenn die Sonne scheint“, reicht nicht mehr, und jeder Fehler kostet jeden Tag Geld. Laut Marktberichten ist Energie das am schnellsten wachsende Feld der Edge-Automatisierung.",
      does: [
        "Ein Plan für alle 15 Minuten nach den Day-Ahead-Preisen und der Wetterprognose",
        "Strategien für verschiedene Tage - geringste Kosten, Autarkie, Reserve vor einem Unwetter",
        "Inselbetrieb und sicheres Verhalten, wenn das Netz ausfällt",
        "Das Ledger: was die Energie ohne das System gekostet hätte und was wirklich bezahlt wurde",
      ],
      links: [
        { label: "Wie die Kosten sinken", to: "/solutions/energy-costs/" },
        { label: "Die Energie in der Demo", to: "demo:energy" },
      ],
      image: "Eine Microgrid-Insel im Stil der Website: Solarmodule, Windräder, eine Reihe Batterien und ein Haus, Energielinien zu einem Nexus-Edge-Schrank; daneben ein Preisdiagramm, Abendlicht.",
    },
    {
      title: "Produktion: Modernisierung der Werkhalle",
      problem: "Eine Halle läuft seit Jahren mit Maschinen ohne jede Telemetrie: Stillstände fallen spät auf, repariert wird, wenn es schon kaputt ist. Für sich steht die Druckluft: rund 10 % des Stroms eines typischen Werks, und ein vernachlässigtes System kann 20-30 % seiner Druckluft durch Leckagen verlieren.",
      does: [
        "Zustand und Stillstände jeder Maschine aus Strom- und Vibrationssensoren - ohne Eingriff in ihre eigene Steuerung",
        "Kompressoren: gestaffelte Starts, gleichmäßiger Verschleiß, Verbrauch und Leckagen in Zahlen",
        "Eine Warnung vor dem Ausfall, nach dem Trend, nicht danach",
        "Energie nach Tarif: schwere Arbeit in den günstigen Stunden",
      ],
      links: [
        { label: "Ihre Anlagen", to: "/your-equipment/" },
        { label: "Integrationen", to: "/integrations/" },
      ],
      image: "Eine Werkhalle: eine alte Drehmaschine und ein Kompressor mit kleinen leuchtenden Sensorknoten, feine Strahlen von ihnen zu einem Nexus-Edge-Schrank; ein Ingenieur mit Tablet.",
    },
    {
      title: "Gebäude und Wärme",
      problem: "Wärmepumpen, Speicher und Gebläsekonvektoren in Haus, Büro oder Werkstatt laufen oft so, „wie der Installateur sie eingestellt hat“: Sie heizen in den teuersten Stunden und wissen nicht, welcher Mieter wie viel verbraucht hat.",
      does: [
        "Wärme wird in den Speichern gesammelt, wenn Energie günstig ist oder die Sonne scheint",
        "Jeder Raum mit eigenem Sollwert, Zeitplan und Komfortspielraum",
        "Ein Zähler für jede Einheit - die Abrechnung für den Mieter ohne Streit",
        "Heizung als Teil der Energie: Ein System sieht Wärme und Strom zugleich",
      ],
      links: [
        { label: "Die Heizung in der Demo", to: "demo:heating" },
        { label: "Wie die Kosten sinken", to: "/solutions/energy-costs/" },
      ],
      image: "Ein Bürogebäude im Schnitt: Etagen mit Räumen, Wärmepumpe und Speicher im Keller, warme und kühle Ströme durch die Etagen, die Zähler der Einheiten.",
    },
    {
      title: "Kühlkette und Lebensmittel",
      problem: "Eine Kühlzelle, die sich nachts unbemerkt erwärmt hat, bedeutet abgeschriebene Ware und Ärger beim Audit. Temperaturprotokolle für HACCP werden noch oft von Hand geführt.",
      does: [
        "Die Temperatur jeder Zelle ohne Unterbrechung, ein Alarm sofort beim Verlassen der Grenzen",
        "Das Protokoll für das Audit entsteht von selbst - jeder Wert und jede Handlung mit Zeit und Urheber",
        "Die Kältekompressoren nach Tarif, mit Kältereserve vor den teuren Stunden",
        "Die KI bemerkt eine Zelle, die die Kälte schlechter hält, vor dem Ausfall",
      ],
      links: [
        { label: "Plattform", to: "/platform/" },
        { label: "Fähigkeiten", to: "/capabilities/" },
      ],
      image: "Ein Kühllager: Reihen von Zellen mit Reif an den Türen, an jeder ein leuchtender Sensor, an der Wand eine Tafel mit Temperaturbalken, eine Zelle gelb hervorgehoben.",
    },
    {
      title: "Logistik und Lager",
      problem: "Große Lager und Fahrzeugflotten bedeuten Klimazonen, Ladestationen, Tore und Beleuchtung, gesteuert von getrennten Systemen, die nichts voneinander wissen.",
      does: [
        "Klima und Licht der Zonen nach Zeitplan und Belegung",
        "Laden der Fahrzeuge in den günstigen Stunden, nie über der Anschlussleistung",
        "Tore, Sensoren und Alarmanlage in einem Bild",
        "Viele Standorte - eine Oberfläche mit Rechten für jeden",
      ],
      links: [
        { label: "Integrationen", to: "/integrations/" },
        { label: "ESP32-Knoten", to: "/hardware/esp32/" },
      ],
      image: "Ein Hallenlager: Regale mit Paletten, ein Stapler an der Ladestation, Lichtzonen unterschiedlicher Helligkeit, Solarmodule auf dem Dach.",
    },
    {
      title: "Landwirtschaft",
      problem: "Gewächshäuser, offenes Feld, Vertical Farms und Imkereien sind langsame Prozesse: Was man heute tut, zeigt sich Wochen später, wenn es zu spät zum Korrigieren ist.",
      does: [
        "Klima, Bewässerung und Licht des Gewächshauses nach Wetter, Boden und Zustand der Pflanzen",
        "Kamera und Computer Vision vergleichen das Feld jeden Tag mit seinem früheren Zustand",
        "Die KI bemerkt eine Abweichung Wochen früher als das Auge",
        "Batteriebetriebene ESP32-Knoten dort, wo kein Kabel hinreicht",
      ],
      links: [
        { label: "Langsame Prozesse", to: "/solutions/slow-processes/" },
        { label: "ESP32-Knoten", to: "/hardware/esp32/" },
      ],
      image: "Gewächshaus und Feld nebeneinander: Pflanzenreihen, eine Kameradrohne über dem Feld, Bienenstöcke am Rand, kleine Solarsensoren im Boden.",
    },
    {
      title: "Wasser und Pumpstationen",
      problem: "Eine Pumpe, die trocken oder gegen ein geschlossenes Ventil läuft, ist in Minuten hin, und eine Station fällt oft erst auf, wenn kein Wasser mehr kommt.",
      does: [
        "Füllstände, Druck und Pumpenstrom ohne Unterbrechung - Trockenlauf und Blockieren sofort sichtbar",
        "Schutz im Knoten: Die Pumpe stoppt von selbst, auch ohne Verbindung",
        "Pumpen im Wechselbetrieb, gleichmäßiger Verschleiß",
        "Energie nach Tarif: Die Behälter werden in den günstigen Stunden gefüllt",
      ],
      links: [
        { label: "Der Knoten und seine Firmware", to: "/platform/#node" },
        { label: "STM32-Knoten", to: "/hardware/stm32/" },
      ],
      image: "Eine Pumpstation: zwei Pumpen mit Rohren, ein Behälter mit Füllstandsanzeige, ein Schaltschrank, leuchtende Drucksensoren an den Rohren.",
    },
    {
      title: "Labore, Pharma und Weinbau",
      problem: "Hier zählen Präzision und Nachweis: die Gärtemperatur, die Zeit, die Reihenfolge der Schritte - und die Antwort auf „Wer hat was wann geändert?“.",
      does: [
        "Genaue Regelung von Temperaturen und Prozessen mit einem Protokoll jeder Handlung",
        "Das ganze System vor der Hardware simuliert - ein Rezept ohne Risiko für eine Charge geprüft",
        "Rollen und Rechte: Der Bediener sieht das Seine, der Technologe das Seine",
        "Die KI beobachtet die Kurven und erklärt eine Abweichung",
      ],
      links: [
        { label: "Fähigkeiten", to: "/capabilities/" },
        { label: "Plattform", to: "/platform/" },
      ],
      image: "Ein Weingut und ein Labor: Gärtanks mit Temperatursensoren, ein Labortisch mit Kolben, Gärkurven auf einem Bildschirm.",
    },
    {
      title: "Aquarien, Aquakultur und Zoos",
      problem: "Lebende Systeme verzeihen keine Ausfälle: ein paar Stunden ohne Sauerstoff oder mit einem hängenden Heizer, und der Verlust ist nicht wiedergutzumachen. Die tägliche Pflege von Hand kostet Stunden.",
      does: [
        "Licht, CO2, Dünger, Wasserwechsel, Filter und Sonden - als ein System",
        "Sicherer Ausfall: Jeder Ausgang, der schaden kann, schließt von selbst",
        "Wartung und Vorräte für Monate im Voraus aufgelistet",
        "Ein Aquarium, das ein Jahr lang von selbst laufen soll",
      ],
      links: [
        { label: "Automatisierung von Aquariensystemen", to: "/solutions/aquarium/" },
        { label: "Das Aquarium in der Demo", to: "demo:aquarium" },
      ],
      image: "Ein Pflanzenaquarium im Stil der Website: Becken mit Pflanzen und Fischen, eine Lampe darüber, CO2-Flasche und Düngerflaschen im Unterschrank, leuchtende Knoten.",
    },
  ],
  sourcesTitle: "Quellen",
};
