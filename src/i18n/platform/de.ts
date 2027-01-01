// The Platform page in German (the Ukrainian one - uk.ts - is the original).
import type { PlatformContent } from "./types";

export const de: PlatformContent = {
  title: "Vom Sensor bis zur Entscheidung - auf einem Rechner",
  lead: "Der Sensor an der Maschine, der Prozess, der sie steuert, und der KI-Assistent arbeiten mit denselben Daten, auf einem Rechner direkt vor Ort. Der Bildschirm öffnet sich in jedem Browser: an der Maschine, im Büro oder unterwegs auf dem Smartphone, über einen gesicherten Fernzugriff.",
  diagramTitle: "Der Weg eines Werts",
  diagramLead: "Die Plattform hat sechs Schichten, und jeder Wert durchläuft sie der Reihe nach. Klicken Sie auf eine Schicht, um mehr darüber zu lesen.",
  steps: [
    { title: "Feld", text: "Sensoren, Pumpen, STM32- und ESP32-Knoten an CAN, Modbus und MQTT", to: "#devices" },
    { title: "Gateway", text: "EdgeX Foundry und Device-Service: ein Eingang für alle Protokolle", to: "#gateway" },
    { title: "Modell", text: "Knoten, Geräte, Rollen, Räume - physisch oder simuliert", to: "#model" },
    { title: "Bus und Historie", text: "Jeder Wert und Befehl live, Diagramme, Protokolle", to: "#bus" },
    { title: "Prozesse", text: "Steuern selbstständig, vor Ort und ohne Internet", to: "#processes" },
    { title: "Menschen und KI", text: "Dashboard, Rollen, Assistent, MCP: alle sehen dieselben Daten", to: "#people" },
  ],
  journey: {
    title: "Ein Beispiel: 25,8 °C im Wasser eines Aquariums",
    lead: "Wie aus einer Messung in Bruchteilen einer Sekunde eine Entscheidung, eine Zeile Historie und eine Zahl auf dem Bildschirm wird.",
    picture: { name: "journey", alt: "Der Weg eines Werts: der Fühler im Aquarium, der Knoten darunter, Nachrichten über das orange CAN-Kabel zum Rasbora-Schrank; von dort der Befehl zurück an die Heizung, das Verlaufsdiagramm, der Bildschirm des Bedieners und ein Smartphone" },
    steps: [
      "Ein DS18B20 meldet die Temperatur über 1-Wire. Der Knoten unter dem Aquarium liest ihn mehrmals pro Sekunde, filtert das Rauschen heraus und sieht: Das Wasser ist um 0,2 °C kälter. Das liegt über der Schwelle, also schickt er den Wert über den CAN-Bus. Ohne Änderung käme nur sein Heartbeat - daran sieht man, dass der Knoten lebt.",
      "Der Device-Service auf dem Rechner nimmt den CAN-Frame an, erkennt Knoten und Gerät und gibt keine Bytes weiter, sondern einen Wert: „Planted Aquascape, temperature, 25,8 °C, 08:14:03“.",
      "Das Modell weiß, dass dies der Wassersensor genau dieses Aquariums ist und welche Rolle er hat. Ein simulierter Sensor nähme denselben Weg.",
      "Der Wert wird zum Ereignis auf dem Bus und wandert in die Historie. Ob er von CAN, MQTT oder aus der Simulation kam, spielt keine Rolle mehr: Alle sehen denselben Eintrag.",
      "Der Prozess des Aquariums erhält das Ereignis und beschließt, die Heizung einzuschalten. Bevor der Befehl nach unten geht, stellt die Zustandsprüfung sicher, dass Heizung und Kühler nie zusammen laufen.",
      "Im selben Moment ändert sich die Zahl auf dem Dashboard des Bedieners, und der Befehl steht mit seinem Urheber im Protokoll. Fragt man den KI-Assistenten, sieht er dasselbe wie der Mensch.",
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
        text: "Temperatur, Druck, Füllstand, pH, Strom, Leistung. Auch eine Kamera ist ein Sensor: Die KI betrachtet das Bild, und ihr Befund wird zu einem weiteren Messwert. Das System weiß, wo jeder Sensor sitzt, welche Werte für ihn normal sind und wann er zuletzt geantwortet hat. Verstummt er oder zeigt Unmögliches, ist das zu sehen, und kein Prozess steuert nach einer erfundenen Zahl.",
        built: [{ label: "Der Gerätekatalog", to: "/library/#device" }, { label: "pH, Leitfähigkeit, Füllstand", to: "/solutions/aquarium/water-quality/" }, "Druck, Durchfluss, Leistung", { label: "KI-Kamera", to: "/library/#node" }],
        alt: "Auf einer Plattform: ein Manometer am Rohr, eine Sonde im Wasserglas, ein Energiezähler und eine Kamera auf dem Stativ",
      },
      {
        id: "act",
        title: "Aktoren erledigen die Arbeit",
        text: "Relais, Pumpe, Ventil, Heizung, Leuchte, Motor. Manchen genügt „ein“ und „aus“, anderen gibt man Helligkeit, Drehzahl oder Temperatur vor. Neben dem Befehl führt das System nach Möglichkeit eine Messung. Ist die Pumpe eingeschaltet und es fließt kein Strom, erfährt es ein Mensch sofort und nicht erst am nächsten Morgen.",
        built: [{ label: "Der Gerätekatalog", to: "/library/#device" }, "Ventile, Motoren, Heizungen", { label: "Dosierpumpen", to: "/solutions/aquarium/fertilizers/" }, { label: "Licht: Kanäle und Leistung", to: "/solutions/aquarium/light/" }],
        alt: "Auf einer Plattform: eine Pumpe, ein Motorventil am Rohr, eine Dosierpumpe mit Flasche und eine Leuchte über einer Pflanze",
      },
      {
        id: "ready",
        title: "Anlagen, die schon einen Controller haben",
        text: "Zähler, Wechselrichter, Frequenzumrichter, Wärmepumpe, SPS. Sie müssen nicht ersetzt werden: Das System liest die Werte über ihre Schnittstelle und schreibt, wo erlaubt, Sollwerte. Ihren eigenen Schutz behält die Maschine. Fehlt eine Steuerung oder ist ihr Protokoll geschlossen, kommt ein Knoten mit Sensoren und Relais daneben.",
        built: [{ label: "Modbus RTU / TCP", to: "/protocols/modbus/#equipment" }, { label: "CANopen", to: "/protocols/can/#canopen" }, { label: "Eine SPS unter Rasbora", to: "/protocols/opcua/#plc" }, { label: "Alte Maschinen", to: "/your-equipment/" }],
        alt: "Auf einer Plattform: ein Kompressor mit Bildschirm, ein Frequenzumrichter mit Motor, eine SPS im kleinen Schrank und eine Wärmepumpe",
      },
    ],
    twin: { text: "Jedes Gerät kann physisch oder simuliert sein.", label: "So arbeitet der Zwilling", to: "#model" },
  },
  node: {
    lead: "Kleine Controller direkt an den Maschinen lesen die Sensoren, führen Befehle aus und halten alles sicher, wenn der Rechner über ihnen verstummt.",
    parts: [
      "Liest seine Sensoren viele Male pro Sekunde, filtert das Rauschen heraus und sendet, was sich geändert hat. Ein Heartbeat pro Sekunde zeigt, dass der Knoten lebt.",
      "Misst die Dosis einer Pumpe selbst ab und fährt einen sanften Sonnenaufgang, auf die Millisekunde genau. Und er misst, was wirklich passiert ist.",
      "Ein Schwimmer stoppt die Pumpe, Überhitzung schaltet die Heizung ab - sofort, ohne Befehl von oben. Reißt die Verbindung ab, hält der Knoten seinen letzten Plan in sicheren Grenzen.",
      "Verdrahtete Knoten teilen sich einen CAN-Bus, drahtlose sprechen MQTT. Fertige Technik wird über Modbus oder CANopen angeschlossen.",
    ],
    more: "So ist ein Knoten gebaut: Sensoren, Firmware, Zwilling",
  },
  more: "Mehr dazu",
  sections: [
    {
      id: "gateway",
      eyebrow: "02 / Gateway",
      title: "Jedes Gerät kommt durch eine Tür",
      text: "Jeder Hersteller hat sein eigenes Protokoll. Damit ein Gerätetausch nicht bedeutet, die Logik umzuschreiben, kommt alles durch ein Gateway herein und sieht danach gleich aus: ein Gerät, sein Wert, die Zeit, die Einheit.",
      details: [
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
      text: "Das System kennt die ganze Anlage: welche Knoten und Geräte es gibt, welche Rolle jedes hat, welche Prozesse sie nutzen und in welchem Gebäude, auf welcher Etage und in welchem Raum sie stehen. Mit diesem Modell arbeiten die Prozesse, das Dashboard und die KI.",
      details: [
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
        { label: "Ein Zwilling vor der Hardware", to: "/hardware/#node-twin" },
        { label: "Der Simulator in der Dokumentation", to: "/docs/platform/devices/simulator/" },
      ],
    },
    {
      id: "bus",
      eyebrow: "04 / Bus und Historie",
      title: "Alles auf den Bussen ist sofort sichtbar - und bleibt in Erinnerung",
      text: "Jeder Wert, jeder Befehl und jede Zustandsänderung ist ein Ereignis auf einem Bus. Ein Prozess hört auf seine Geräte, das Protokoll auf alles, das Dashboard auf das, was Ihre Rolle sieht. Ein neuer Zuhörer macht nichts kaputt.",
      details: [
        "Zum Browser kommen die Ereignisse über einen WebSocket, also aktualisiert sich der Bildschirm selbst, ohne Neuladen - doch jede Person bekommt nur die Objekte, auf die sie Rechte hat. Was es wert ist, behalten zu werden, landet in TimescaleDB: Zeitreihen mit stündlichen und täglichen Aggregaten, die die Datenbank im Hintergrund selbst pflegt - darum öffnet sich ein Diagramm über ein Jahr so schnell wie eines über eine Stunde.",
        "Daneben leben die Protokolle: wer wann und in wessen Namen einen Befehl gab - ein Mensch, ein Prozess oder die KI - und die Meldungen der Prozesse in drei Stufen (Warnung, Fehler, Meldung) mit Gruppen, Ton und Licht am Knoten des Bedieners.",
      ],
      points: [
        "Zeitreihen mit stündlichen und täglichen Aggregaten",
        "Protokolle von Befehlen, Geräten und Meldungen - mit Urhebern",
        "Warnungen und Fehler nach Stufen und Gruppen, eine Benachrichtigungszentrale, Nachrichten per E-Mail, Telegram und Webhook",
      ],
      visual: "live-events",
      alt: "Live-Ereignisse: Werte, Befehle und Meldungen in dem Moment, in dem sie geschehen",
      picture: { name: "bus", alt: "Der Ereignisring: Werte und Befehle laufen auf ihm um; ein Prozess, die Verlaufsdatenbank, die Protokolle und ein Bildschirm hören mit, ein Knoten am Bus speist ihn" },
      links: [
        { label: "Was über welchen Kanal geht", to: "/engineers/data-flow/#channels" },
        { label: "Protokolle", to: "/docs/platform/logs/logs/" },
      ],
    },
    {
      id: "processes",
      eyebrow: "05 / Prozesse",
      title: "Steuerung, die nicht auf einen Menschen wartet",
      text: "Ein Prozess ist die Steuerlogik für eine Aufgabe: die Heizung eines Gebäudes, ein Energiefeld, das Licht eines Aquariums, den Rundgang eines Servicetechnikers. Er liest seine Geräte, entscheidet, gibt Befehle und meldet sich beim Menschen. Alles vor Ort, ohne Internet.",
      details: [
        "Die Einstellungen eines Prozesses werden gegen das Schema seiner Art geprüft, also zeigt sich ein Fehler vor dem Speichern und nicht erst, wenn etwas kaputtgeht. Hat jemand inzwischen dieselben Einstellungen geändert, wird das Speichern abgelehnt - niemandes Arbeit wird stillschweigend überschrieben. Ein Prozess kann im Namen einer Person handeln: mit ihren Rechten und ihrem Namen in den Protokollen - so erledigt ein Wartungsprozess die Arbeit eines Technikers.",
        "Jeder Befehl nimmt denselben Weg, wer auch immer ihn gibt - ein Mensch im Dashboard, der Prozess selbst oder ein Vorschlag der KI -, und durchläuft dieselben Sicherheitsprüfungen. Der Knoten hält derweil seine eigenen Grenzen, sodass selbst ein Stillstand der Plattform keine Pumpe trocken laufen lässt.",
      ],
      points: [
        "Einstellungen mit Schema, Befehle, Gruppen, Meldungen in drei Stufen",
        "Sicherheitsregeln, die kein Befehl bricht - weder eines Menschen noch der KI",
        "Ein Knoten hält seine Aufgabe, auch wenn die Plattform schweigt",
      ],
      visual: "processes-expanded",
      alt: "Die Seite Prozesse: der Prozess des Energiefelds aufgeklappt - sein Panel, die Modi und die Batterien",
      links: [
        { label: "Wie die Prozesse arbeiten", to: "/processes/" },
        { label: "Module: Energie, Heizung, Wetter", to: "/docs/modules/" },
      ],
    },
    {
      id: "people",
      eyebrow: "06 / Menschen und KI",
      title: "Alle sehen dieselben Daten - jeder seine eigenen",
      text: "Die Rolle legt fest, was jemand sieht, steuert und einstellt. Der Eigentümer sieht alles, wer die Heizung bedient, die eigenen Gebäude, ein Mieter nur seine Einheit und ihren Zähler. Für den KI-Assistenten gelten dieselben Regeln.",
      details: [
        "Die Rechte prüft der Server: Die Oberfläche zeigt nie, was der Rolle fehlt, und lässt sie nichts tun, was ihr nicht erlaubt ist. Eine Rolle umfasst Objekte, Bereiche und Seiten; welche gerade gilt, steht in der Kopfzeile.",
        "Das Dashboard ist ein Baum aus Ordnern, Avataren und Komponenten, für jeden Standort gleich: ein Gebäude, eine Etage, ein Raum, ein Gerät. Jede Rolle sieht ihr eigenes, in vier Sprachen, hell oder dunkel. Ein Standort kann sich auch allen ohne Anmeldung öffnen - eine Gastrolle zeigt die öffentliche Seite, die Sie für sie gewählt haben.",
        "Der KI-Assistent ist ein weiterer Beteiligter mit denselben Regeln. Er sieht, was ein Mensch in dieser Rolle sieht, erklärt, analysiert und schlägt Änderungen vor, und für jeden Bereich entscheidet ein Mensch: nur lesen, jede Änderung bestätigen oder selbst handeln mit Protokoll. Über MCP stehen dieselben Werkzeuge Ihren eigenen Agenten offen - jeder mit seinem eigenen Dienstkonto und seinen Rollen.",
      ],
      points: [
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
      text: "Das ganze System besteht aus Docker-Compose-Containern auf einem Rechner, vom Raspberry Pi bis zum Industrieserver. Zeitpläne, Regeln, Historie und Oberfläche laufen ohne Internet. Gebraucht wird es nur für Preise, Wetterprognose und ein KI-Modell in der Cloud, falls Sie eines gewählt haben.",
      details: [
        "Die Weboberfläche öffnet sich in jedem Browser im Netz des Standorts oder über einen gesicherten Zugang von außen, und die Daten bleiben vor Ort. Ein Systemabbild sichert alles - Einstellungen, Modell, Historie - und stellt es auf neuer Hardware wieder her; die Protokolle lassen sich herunterladen oder leeren, Host-Befehle aus der Oberfläche ausführen.",
      ],
      points: [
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
      { title: "Hardware", items: ["EdgeX Foundry", "Device-Service (Go): CAN, Modbus, MQTT"] },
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
