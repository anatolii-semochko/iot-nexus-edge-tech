// The Platform page in German (the Ukrainian one - uk.ts - is the original).
import type { PlatformContent } from "./types";

export const de: PlatformContent = {
  lead: "Eine Laufzeitumgebung vom Draht bis zur Entscheidung. Der Sensor an der Maschine, der Prozess, der sie steuert, der Bildschirm des Bedieners und der KI-Assistent arbeiten mit denselben Daten, auf einem Rechner vor Ort - und jede Schicht macht nur ihre eigene Arbeit.",
  diagramTitle: "Der Weg eines Werts",
  diagramLead: "An einem Ende des Busses steht ein Rechner der Raspberry-Pi-Klasse, am anderen sitzen Knoten mit ihren Geräten (im Bild zu Aquarien gruppiert). Ein Wert durchläuft fünf Schritte, danach lesen ihn alle, die ihn brauchen, gleichzeitig. Klicken Sie auf einen Schritt, um mehr darüber zu lesen.",
  steps: [
    { title: "Geräte", text: "Sensoren und Aktoren - physisch oder simuliert", to: "#devices" },
    { title: "Knoten", text: "Steuerungen am Bus: STM32, ESP32", to: "#node" },
    { title: "Busse", text: "CAN, CANopen, Modbus RTU / TCP, MQTT", to: "#node-bus" },
    { title: "Gateway", text: "EdgeX Foundry und der Device-Service", to: "#gateway" },
    { title: "Ereignisbus", text: "Jeder Wert und jeder Befehl - live", to: "#bus" },
  ],
  consumers: {
    title: "Lesen dieselben Daten",
    text: "Niemand hält eine eigene Kopie - alle schauen auf eine Quelle",
    items: [
      { label: "Prozesse", to: "#processes" },
      { label: "Simulator", to: "#model" },
      { label: "Dashboard und Oberfläche", to: "#people" },
      { label: "KI-Assistent und MCP", to: "/integrations/#ai" },
    ],
  },
  journey: {
    title: "Ein Beispiel: 25,8 °C im Wasser eines Aquariums",
    lead: "Wie aus einer Messung in Bruchteilen einer Sekunde eine Entscheidung, eine Zeile Historie und eine Zahl auf dem Bildschirm wird.",
    picture: { name: "journey", alt: "Der Weg eines Werts: der Fühler im Aquarium, der Knoten darunter, Nachrichten über das orange CAN-Kabel zum Rasbora-Schrank; von dort der Befehl zurück an die Heizung, das Verlaufsdiagramm, der Bildschirm des Bedieners und ein Smartphone" },
    steps: [
      "Ein DS18B20 im Wasser meldet seine Temperatur über 1-Wire; der Knoten unter dem Becken liest ihn mehrmals pro Sekunde, filtert das Rauschen und sieht: Das Wasser ist 0,2 °C kühler - eine Änderung über der Schwelle.",
      "Der Knoten packt den Wert in einen CAN-Frame und schickt ihn über den Bus. Hätte sich nichts geändert, käme trotzdem sein Heartbeat - Stille auf dem Bus heißt „alles stabil“, nicht „etwas ist kaputt“.",
      "Unser Device-Service auf dem Rechner nimmt den Frame an, erkennt Knoten und Gerät und übergibt an EdgeX keine Bytes, sondern einen Wert: „Planted Aquascape, temperature, 25,8 °C, 08:14:03“.",
      "Der Wert wird zu einem Ereignis auf dem Ereignisbus. Woher er kam - CAN, MQTT oder die Simulation -, spielt keine Rolle mehr: Ab hier sehen alle denselben Eintrag.",
      "Der Prozess des Aquariums bekommt das Ereignis und schaltet den Heizer ein. Bevor der Befehl nach unten geht, prüft die Zustandsprüfung, dass Heizer und Kühler nie gleichzeitig laufen.",
      "Im selben Augenblick ändert sich die Zahl im Dashboard des Bedieners, der Wert landet in der Historie, der Befehl im Protokoll mit seinem Urheber - und der KI-Assistent sieht auf Nachfrage dasselbe wie der Mensch.",
    ],
  },
  devices: {
    eyebrow: "01 / Feld - die Geräte",
    title: "Die Geräte: was misst und was handelt",
    lead: "Ein Gerät ist eine Messung oder eine Handlung: die Wassertemperatur, der Druck im Kessel, das Relais einer Pumpe. Sensoren und Aktoren hängen an einem Knoten, Anlagen mit eigenem Controller direkt am Bus. Im System sehen alle gleich aus: Rolle, Wert, Einheit und Zeit.",
    parts: [
      {
        id: "sense",
        title: "Sensoren zeigen, was geschieht",
        text: [
          "Temperatur, Feuchte, Druck, Füllstand, Durchfluss, pH, Strom, Leistung: Jeder Sensor macht aus etwas Wirklichem eine Zahl. Auch eine Kamera ist ein Sensor: Die KI sieht sich das Bild an, und was sie erkennt, wird zu einem weiteren Messwert.",
          "Eine Zahl allein sagt wenig. Deshalb weiß das System zu jedem Sensor mehr: wo er sitzt, in welcher Einheit er misst, welche Werte für ihn normal sind und wann er zuletzt geantwortet hat. Verstummt ein Sensor oder zeigt er Unmögliches, sieht man das, und kein Prozess regelt nach einer erfundenen Zahl.",
        ],
        built: [{ label: "Der Gerätekatalog", to: "/library/#device" }, { label: "pH, Leitfähigkeit, Füllstand", to: "/solutions/aquarium/water-quality/" }, "Druck, Durchfluss, Leistung", { label: "KI-Kamera", to: "/library/#node" }],
        alt: "Auf einer Plattform: ein Manometer am Rohr, eine Sonde im Wasserglas, ein Energiezähler und eine Kamera auf dem Stativ",
      },
      {
        id: "act",
        title: "Aktoren erledigen die Arbeit",
        text: [
          "Ein Relais, eine Pumpe, ein Ventil, eine Heizung, eine Leuchte, ein Motor. Manche kennen nur Ein und Aus, andere nehmen eine Zahl an: Helligkeit, Drehzahl, Sollwert.",
          "Ein Befehl heißt noch nicht, dass etwas geschehen ist. Wo es geht, stellt das System ihm deshalb eine Messung zur Seite: den Strom der Pumpe, die Leistung eines Lichtkanals, den Durchfluss im Rohr. Ist der Befehl raus und es fließt kein Strom, erfährt es ein Mensch sofort und nicht erst am nächsten Morgen.",
        ],
        built: [{ label: "Der Gerätekatalog", to: "/library/#device" }, "Ventile, Motoren, Heizungen", { label: "Dosierpumpen", to: "/solutions/aquarium/fertilizers/" }, { label: "Licht: Kanäle und Leistung", to: "/solutions/aquarium/light/" }],
        alt: "Auf einer Plattform: eine Pumpe, ein Motorventil am Rohr, eine Dosierpumpe mit Flasche und eine Leuchte über einer Pflanze",
      },
      {
        id: "ready",
        title: "Anlagen, die schon einen Controller haben",
        text: [
          "Ein Zähler, ein Wechselrichter, ein Frequenzumrichter, eine Wärmepumpe, eine SPS. Sie bringen ihre eigene Elektronik mit, und die muss niemand austauschen: Das System nutzt ihre Schnittstelle, liest die Werte und schreibt Sollwerte, wo es erlaubt ist. Der eigene Schutz der Maschine bleibt bei ihr.",
          "Gibt es keinen Controller oder ist sein Protokoll verschlossen, kommt ein Knoten mit Sensoren und Relais daneben. So gehört auch eine alte Maschine zum System.",
        ],
        built: [{ label: "Modbus RTU / TCP", to: "/protocols/modbus/#equipment" }, { label: "CANopen", to: "/protocols/can/#canopen" }, { label: "Eine SPS unter Rasbora", to: "/protocols/opcua/#plc" }, { label: "Alte Maschinen", to: "/your-equipment/" }],
        alt: "Auf einer Plattform: ein Kompressor mit Bildschirm, ein Frequenzumrichter mit Motor, eine SPS im kleinen Schrank und eine Wärmepumpe",
      },
    ],
    twin: { text: "Jedes Gerät kann physisch oder simuliert sein.", label: "So arbeitet der Zwilling", to: "#node-twin" },
  },
  sections: [
    {
      id: "gateway",
      eyebrow: "02 / Gateway",
      title: "Jedes Gerät kommt durch eine Tür",
      text: [
        "Jeder Hersteller hat sein Protokoll, und jedes Protokoll seine Eigenheiten. Weiß die Steuerung, über welchen Draht welches Gerät spricht, wird jeder Austausch der Ausrüstung zum Neuschreiben der Logik. Darum hat Rasbora eine Tür, und was sie passiert, sieht danach immer gleich aus: ein Gerät, sein Wert, die Zeit, die Einheit.",
        "Unter dieser Tür liegt EdgeX Foundry, die offene Edge-Plattform unter dem Dach der Linux Foundation (LF Edge), an keinen Hersteller, keinen Prozessor und kein Betriebssystem gebunden. Die Busse bedient unser eigener Device-Service in Go: CAN über SocketCAN - eine gewöhnliche Netzwerkschnittstelle von Linux, Modbus RTU und TCP für Zähler, Wechselrichter und Steuerungen und MQTT für die drahtlosen Knoten. Jeder Bus hängt an einer einzigen Transportschnittstelle, also ist der nächste Bus ein weiteres Paket und kein Umbau des Kerns.",
        "Durch dieselbe Tür kommt auch die Welt um den Standort: die Börsenpreise für Strom, die Wettervorhersage, der Feiertagskalender. Für einen Prozess ist der Preis von morgen ein Wert wie die Wassertemperatur.",
      ],
      points: [
        "Geräte werden über ihre Rolle gefunden (heater, pump, meter) und im laufenden Betrieb registriert",
        "Virtuelle Geräte für alles, was noch nicht gebaut ist - mit denselben Profilen und Befehlen",
        "Externe Quellen - Preise, Wetter, Kalender - neben den eigenen Sensoren",
      ],
      visual: "devices-expanded",
      alt: "Die Seite Geräte: ein aufgeklapptes Gerät - Backend, EdgeX-Name, Wert und Einstellungen",
      picture: { name: "gateway", alt: "Eine Tür: Die Kabel der Knoten (CAN), eines Kompressors (RS-485) und eines Wechselrichters (Ethernet), das WLAN eines Funkknotens sowie Preise und Wetter von außen führen durch eine beleuchtete Tür in den Schrank" },
      links: [
        { label: "Ohne Grenzen bei Bus und Hersteller", to: "/capabilities/#universal" },
        { label: "Geräte in der Dokumentation", to: "/docs/platform/devices/devices/" },
      ],
    },
    {
      id: "model",
      eyebrow: "03 / Modell",
      title: "Der Standort lebt im System als Modell",
      text: [
        "Über dem Gateway hält das System ein Modell des ganzen Standorts: welche Knoten es gibt, welche Geräte an jedem und in welcher Rolle, welche Prozesse sie nutzen, wie alles in Gebäude, Etagen und Räume gegliedert ist. Keine Zeichnung auf Papier - damit arbeiten die Prozesse, das Dashboard und die KI.",
        "Jeder Knoten und jedes Gerät im Modell kann physisch oder simuliert sein und wechselt im laufenden Betrieb. Ein simuliertes liefert die Werte, die ein echtes liefern würde, und nimmt dieselben Befehle an. So wird ein System gebaut und geprüft, bevor der erste Sensor gekauft ist, und so ersetzt der Zwilling einen defekten Knoten für einen Tag, ohne dass der Rest des Standorts es merkt.",
        "Das Modell weiß auch, was nie geschehen darf. Zustandsregeln liegen am Knoten - etwa „Heizer und Kühler laufen nie gleichzeitig“. Ein Befehl, der zu einem verbotenen Zustand führen würde, wird abgelehnt, bevor er die Hardware erreicht, egal von wem: von einem Menschen, einem Prozess oder der KI.",
      ],
      points: [
        "Physisch / simuliert für jeden Knoten, ohne Neustart umgeschaltet",
        "Knoten- und Gerätetypen aus der Bibliothek, mit Grenzen, Fotos und Dokumentation",
        "Verbotene Zustände werden abgelehnt, bevor ein Befehl auf den Bus geht",
      ],
      visual: "simulator",
      alt: "Der Simulator: simulierte Knoten und Geräte mit ihren Werten",
      links: [
        { label: "Ein Zwilling vor der Hardware", to: "#node-twin" },
        { label: "Der Simulator in der Dokumentation", to: "/docs/platform/devices/simulator/" },
      ],
    },
    {
      id: "bus",
      eyebrow: "04 / Bus und Historie",
      title: "Alles auf den Bussen ist sofort sichtbar - und bleibt in Erinnerung",
      text: [
        "Im System ist jeder Wert, jeder Befehl und jede Zustandsänderung ein Ereignis auf einem Bus (RabbitMQ). Zuhören kann, wer will: ein Prozess seinen eigenen Geräten, das Protokoll allem, das Dashboard dem, was Ihre Rolle sieht. Niemand muss andere abfragen, und ein neuer Zuhörer bricht nichts.",
        "Zum Browser kommen die Ereignisse über einen WebSocket, also aktualisiert sich der Bildschirm selbst, ohne Neuladen - doch jede Person bekommt nur die Objekte, auf die sie Rechte hat. Was es wert ist, behalten zu werden, landet in TimescaleDB: Zeitreihen mit stündlichen und täglichen Aggregaten, die die Datenbank im Hintergrund selbst pflegt - darum öffnet sich ein Diagramm über ein Jahr so schnell wie eines über eine Stunde.",
        "Daneben leben die Protokolle: wer wann und in wessen Namen einen Befehl gab - ein Mensch, ein Prozess oder die KI - und die Meldungen der Prozesse in drei Stufen (Warnung, Fehler, Meldung) mit Gruppen, Ton und Licht am Knoten des Bedieners.",
      ],
      points: [
        "Ereignisse live - in dem Moment, in dem sie geschehen",
        "Zeitreihen mit stündlichen und täglichen Aggregaten",
        "Protokolle von Befehlen, Geräten und Meldungen - mit Urhebern",
        "Warnungen und Fehler nach Stufen und Gruppen, eine Benachrichtigungszentrale",
      ],
      visual: "live-events",
      alt: "Live-Ereignisse: Werte, Befehle und Meldungen in dem Moment, in dem sie geschehen",
      picture: { name: "bus", alt: "Der Ereignisring: Werte und Befehle laufen auf ihm um; ein Prozess, die Verlaufsdatenbank, die Protokolle und ein Bildschirm hören mit, ein Knoten am Bus speist ihn" },
      links: [
        { label: "Kommunikation", to: "/docs/platform/devices/communication/" },
        { label: "Protokolle", to: "/docs/platform/logs/logs/" },
      ],
    },
    {
      id: "processes",
      eyebrow: "05 / Prozesse",
      title: "Steuerung, die nicht auf einen Menschen wartet",
      text: [
        "Ein Prozess ist die Steuerlogik einer Art: die Heizung eines Gebäudes, ein Energiefeld, das Licht eines Aquariums, der Rundgang eines Servicetechnikers. Er läuft im Takt des Orchestrators - liest seine Geräte, entscheidet, gibt Befehle, veröffentlicht Kennzahlen und Meldungen - und tut das vor Ort, ohne Internet.",
        "Die Einstellungen eines Prozesses werden gegen das Schema seiner Art geprüft, also zeigt sich ein Fehler vor dem Speichern und nicht erst, wenn etwas kaputtgeht. Hat jemand inzwischen dieselben Einstellungen geändert, wird das Speichern abgelehnt - niemandes Arbeit wird stillschweigend überschrieben. Ein Prozess kann im Namen einer Person handeln: mit ihren Rechten und ihrem Namen in den Protokollen - so erledigt ein Wartungsprozess die Arbeit eines Technikers.",
        "Jeder Befehl nimmt denselben Weg, wer auch immer ihn gibt - ein Mensch im Dashboard, der Prozess selbst oder ein Vorschlag der KI -, und durchläuft dieselben Sicherheitsprüfungen. Der Knoten hält derweil seine eigenen Grenzen, sodass selbst ein Stillstand der Plattform keine Pumpe trocken laufen lässt.",
      ],
      points: [
        "Einstellungen mit Schema, Befehle, Gruppen, Meldungen in drei Stufen",
        "Sicherheitsregeln, die kein Befehl bricht - weder eines Menschen noch der KI",
        "Ein Prozess kann im Namen einer Person handeln - mit ihren Rechten",
        "Ein Knoten hält seine Aufgabe, auch wenn die Plattform schweigt",
      ],
      visual: "processes-expanded",
      alt: "Die Seite Prozesse: der Prozess des Energiefelds aufgeklappt - sein Panel, die Modi und die Batterien",
      links: [
        { label: "Prozesse in der Dokumentation", to: "/docs/platform/processes/" },
        { label: "Module: Energie, Heizung, Wetter", to: "/docs/modules/" },
      ],
    },
    {
      id: "people",
      eyebrow: "06 / Menschen und KI",
      title: "Alle sehen dieselben Daten - jeder seine eigenen",
      text: [
        "Menschen arbeiten über Rollen. Eine Rolle ist eine Tabelle: welche Objekte sie sieht, welche sie steuert, welche sie konfiguriert, welche Seiten sie bekommt. Der Eigentümer sieht alles, um es anzuschauen; der Heizungsbetreiber seine Gebäude; ein Mieter nur seine Einheit und ihren Zähler. Die Rechte prüft der Server, also zeigt die Oberfläche nie, was der Rolle fehlt, und lässt nie zu, was ihr nicht erlaubt ist.",
        "Das Dashboard ist ein Baum aus Ordnern, Avataren und Komponenten, für jeden Standort gleich: ein Gebäude, eine Etage, ein Raum, ein Gerät. Jede Rolle sieht ihr eigenes, in vier Sprachen, hell oder dunkel. Ein Standort kann sich auch allen ohne Anmeldung öffnen - eine Gastrolle zeigt die öffentliche Seite, die Sie für sie gewählt haben.",
        "Der KI-Assistent ist ein weiterer Beteiligter mit denselben Regeln. Er sieht, was ein Mensch in dieser Rolle sieht, erklärt, analysiert und schlägt Änderungen vor, und für jeden Bereich entscheidet ein Mensch: nur lesen, jede Änderung bestätigen oder selbst handeln mit Protokoll. Über MCP stehen dieselben Werkzeuge Ihren eigenen Agenten offen - jeder mit seinem eigenen Dienstkonto und seinen Rollen.",
      ],
      points: [
        "Rollen über Objekte und Bereiche; die aktuelle Rolle - im Kopf",
        "Ein Dashboard pro Rolle, Gastrollen für öffentliche Seiten",
        "Die KI mit Off / Confirm / Auto für jeden Bereich",
        "MCP für eigene Agenten - mit ihren Rollen und einem Protokoll der Aufrufe",
      ],
      visual: "roles",
      alt: "Die Seite Rollen: was jede Rolle sehen und ändern darf",
      links: [
        { label: "Integrationen und KI", to: "/integrations/" },
        { label: "Rollen in der Demo", to: "/docs/getting-started/roles/" },
        { label: "Der KI-Assistent in der Dokumentation", to: "/docs/ai/" },
      ],
    },
    {
      id: "operations",
      eyebrow: "Vor Ort",
      title: "Läuft unbeaufsichtigt auf bescheidener Hardware",
      text: [
        "Das ganze System ist ein Docker-Compose-Stack aus Containern auf einem Rechner - vom Raspberry Pi bis zum Industrieserver. Er steht vor Ort, neben dem Bus, und braucht keine Cloud: Zeitpläne, Regeln, Historie und Oberfläche laufen ohne Internet. Das Internet braucht es nur für das, was von außen kommt - die Preise, die Wettervorhersage, ein KI-Modell in der Cloud, falls Sie eines gewählt haben.",
        "Die Weboberfläche öffnet sich in jedem Browser im Netz des Standorts oder über einen gesicherten Zugang von außen, und die Daten bleiben vor Ort. Ein Systemabbild sichert alles - Einstellungen, Modell, Historie - und stellt es auf neuer Hardware wieder her; die Protokolle lassen sich herunterladen oder leeren, Host-Befehle aus der Oberfläche ausführen.",
      ],
      points: [
        "Ein Docker-Compose-Stack - auf einem Pi oder einem Server",
        "Kein Cloud-Konto für den Betrieb vor Ort",
        "Systemabbilder: Sicherung und Wiederherstellung",
        "REST-API und MCP für Integrationen",
      ],
      visual: "stack",
      alt: "",
      links: [
        { label: "Raspberry Pi oder ein Server", to: "/hardware/raspberry-pi/" },
        { label: "Betrieb in der Dokumentation", to: "/docs/operations/" },
      ],
    },
  ],
  stackBox: {
    title: "Ein Rechner vor Ort",
    site: "Raspberry Pi oder Server, Docker Compose",
    groups: [
      { title: "Hardware", items: ["EdgeX Foundry", "Device-Service (Go): CAN, MQTT"] },
      { title: "Kern", items: ["api: Modell, Rechte, KI", "orchestrator: Takt der Prozesse"] },
      { title: "Bus", items: ["RabbitMQ", "WebSocket-Gateway"] },
      { title: "Daten", items: ["PostgreSQL + TimescaleDB", "Redis: Live-Werte"] },
      { title: "Oberfläche", items: ["React, vier Sprachen"] },
    ],
    // the outside services and the people / agents - each to its page (2026-12-01, the user; the phone - the demo on a phone, 2026-12-02)
    outside: { label: "Von außen, nach Wunsch", items: [{ text: "Preise", to: "/integrations/#services" }, { text: "Wetter", to: "/docs/modules/weather/" }, { text: "ein KI-Modell in der Cloud", to: "/docs/ai/connections/" }] },
    people: [
      { label: "Menschen", items: [{ text: "Browser", to: "/docs/platform/dashboard/" }, { text: "Smartphone", to: "/docs/examples/phone/" }] },
      { label: "Agenten", items: [{ text: "MCP", to: "/integrations/#mcp" }] },
    ],
  },
  sourcesTitle: "Quellen",
};
