// The industries block in German (the Ukrainian one - uk.ts - is the original).
import type { IndustriesContent } from "./types";

export const de: IndustriesContent = {
  capsTitle: "Was Rasbora in jeder Branche kann",
  capsLead: "Die Branchen unterscheiden sich, die Aufgaben der Automatisierung wiederholen sich. Das bringt die Plattform an jeden Standort - von der Werkhalle bis zum Gewächshaus.",
  caps: [
    {
      title: "Sie erweckt alte Anlagen ganz ohne Automatik zum Leben",
      text: "Nach Schätzungen der Branche hat der größte Teil der Maschinen in den Werken bis heute keine Verbindung zur digitalen Welt. Rasbora verlangt nicht, sie zu ersetzen: Strom-, Druck- und Temperatursensoren und ein Knoten für ein paar Euro neben der Maschine geben ihr Zustand, Protokoll, Alarme und Steuerung - eine Drehmaschine aus den 1990ern läuft in einem System mit einer neuen.",
      links: [
        { label: "Ihre Anlagen", to: "/your-equipment/" },
        { label: "Beispiel: ein Kompressor mit 15 kW", to: "/your-equipment/#example" },
      ],
    },
    {
      title: "Sie bringt Geräte verschiedener Hersteller und Standards in ein System",
      text: "Modbus, CAN, MQTT, eigene Protokolle, externe Dienste - jedes Gerät kommt über ein Gateway herein und wird Teil eines Modells des Standorts. Der Kompressor des einen Herstellers, der Wechselrichter des zweiten und die Sensoren des dritten werden von einer Stelle aus nach denselben Regeln gesteuert.",
      links: [
        { label: "Busse und Protokolle", to: "/protocols/" },
        { label: "Alle Busse in einem Modell", to: "/architectures/controller/#star" },
      ],
    },
    {
      title: "Sie baut Automatisierung von Grund auf",
      text: "Vom STM32- oder ESP32-Knoten für ein paar Euro bis zum Industrieserver - ein Stack von der Firmware bis zur Oberfläche. Das System lässt sich im Simulator aufbauen und prüfen, bevor der erste Sensor gekauft ist, und dann Teil für Teil auf echte Hardware umstellen.",
      links: [
        { label: "Die Steuereinheit", to: "/hardware/control-unit/" },
        { label: "Wo Ingenieure anfangen", to: "/engineers/#start" },
      ],
    },
    {
      title: "Sie steuert klug, nicht nach Zeitschaltuhr",
      text: "Pläne für den nächsten Tag nach Preisen und Wetterprognose, Strategien für verschiedene Arten von Tagen, die Wahl nach den ähnlichsten Tagen der Geschichte - und das Ledger, das jeden Tag in Geld zeigt, was es gebracht hat.",
      links: [
        { label: "Wie die Kosten sinken", to: "/solutions/energy-costs/" },
        { label: "Lernt aus eigenen Daten", to: "/learning-from-data/" },
        { label: "Die Energie in der Demo", to: "demo:energy" },
      ],
    },
    {
      title: "Sie nutzt KI - in den Grenzen, die Sie setzen",
      text: "Der Assistent erklärt, prüft, plant und schlägt Änderungen vor - für das ganze System oder ein einzelnes Paket. Für jeden Bereich entscheidet ein Mensch: nur lesen, jede Änderung mit Bestätigung oder eigenständig mit Protokoll. Über MCP stehen dieselben Werkzeuge Ihren eigenen Agenten offen.",
      links: [
        { label: "KI unter Kontrolle", to: "/ai-control/" },
        { label: "Der KI-Assistent in der Demo", to: "demo:ai" },
      ],
    },
    {
      title: "Sie trägt komplexe Systeme mit vielen Ebenen",
      text: "Gebäude - Etage - Raum - Gerät, viele Standorte in einer Oberfläche, Rollen und Rechte auf jedem Objekt. Die Sicherheit sitzt im Knoten: Ein Schwimmerschalter stoppt die Pumpe auch ohne Verbindung zum Server, und der Server sieht, was passiert ist.",
      links: [
        { label: "Der Knoten und seine Firmware", to: "/platform/#node" },
        { label: "Rechte für Menschen und Programme", to: "/architectures/network-security/#rights" },
      ],
    },
  ],
  listTitle: "Branchen - die gefragtesten zuerst",
  listLead: "Die Reihenfolge folgt der Nachfrage auf dem Markt der Edge-Automatisierung und dem, wo die Plattform am meisten Ungewöhnliches bringt.",
  problem: "Die Aufgabe",
  does: "Was Rasbora tut",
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
        { label: "Rechner: Module und Batterien", to: "/energy-sizing/#calculator" },
        { label: "Die Energie in der Demo", to: "demo:energy" },
      ],
      image: "Ein Diorama: zwei Windräder, Solarmodule, ein Haus und drei Batterien, ein Preisdiagramm auf einer Tafel; von jedem ein feiner Strahl zum Rasbora-Schrank.",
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
        { label: "Die Werkstatt in der Demo", to: "/solutions/factory/" },
        { label: "Amortisation berechnen", to: "/solutions/factory/economics/#calculator" },
        { label: "Ihre Anlagen", to: "/your-equipment/" },
      ],
      image: "Eine Werkhalle: eine alte Drehmaschine und ein Kompressor, jeweils mit einem kleinen Knoten, Strahlen zum Rasbora-Schrank; ein Bediener mit Helm.",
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
        { label: "Heizungsrechner", to: "/heating-planning/#calculator" },
        { label: "Die Heizung in der Demo", to: "demo:heating" },
      ],
      image: "Ein Gebäude im Schnitt: zwei Etagen mit je einem Heizkörper und einem Zähler, unten ein Pufferspeicher, warme und kalte Rohre an der Wand, draußen eine Wärmepumpe, Strahlen zum Rasbora-Schrank.",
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
        { label: "Der Weg eines Alarms", to: "/engineers/data-flow/#alarm" },
        { label: "Läuft ohne Internet", to: "/architectures/standalone/#internet" },
      ],
      image: "Ein Kühllager: vier Kühlräume mit Reif an den Türen, eine Tür gelb beleuchtet, zwei Verflüssiger, ein Temperaturdiagramm auf einer Tafel; ein Bediener.",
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
        { label: "Alle Busse in einem Modell", to: "/architectures/controller/#star" },
        { label: "Mehrere Anlagen zusammen", to: "/architectures/multisite/" },
      ],
      image: "Ein Lager: Palettenregale, ein Gabelstapler an der Ladestation, eine helle und eine gedimmte Leuchte, PV-Module an der Rückwand über einem Rolltor, Strahlen zum Rasbora-Schrank.",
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
        { label: "Lernt aus eigenen Daten", to: "/learning-from-data/" },
      ],
      image: "Ein Gewächshaus neben einem Feld in Reihen, darüber eine Kameradrohne, drei Bienenstöcke, kleine solarbetriebene Bodensensoren, Strahlen zum Rasbora-Schrank.",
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
        { label: "Was bei Knoten und SPS bleibt", to: "/architectures/controller/#levels" },
      ],
      image: "Eine Pumpstation: ein Behälter mit Füllstandsanzeige, zwei Pumpen mit Rohren, Manometer an den Ausgängen, Strahlen zum Rasbora-Schrank.",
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
        { label: "Der Weg eines Befehls, Schritt für Schritt", to: "/engineers/data-flow/#command" },
        { label: "Rechte für Menschen und Programme", to: "/architectures/network-security/#rights" },
      ],
      image: "Drei Gärtanks aus Edelstahl, ein Labortisch mit Kolben und einem Bildschirm mit Kurven, ein Bediener; Strahlen zum Rasbora-Schrank.",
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
        { label: "Ein Aquarium, das ein Jahr allein läuft", to: "/solutions/aquarium/autonomy/" },
        { label: "Das Aquarium in der Demo", to: "demo:aquarium" },
      ],
      image: "Ein bepflanztes Aquarium mit Fischen und Leuchte, daneben eine CO2-Flasche und Düngerflaschen, Strahlen zum Rasbora-Schrank.",
    },
  ],
  sourcesTitle: "Quellen",
};
