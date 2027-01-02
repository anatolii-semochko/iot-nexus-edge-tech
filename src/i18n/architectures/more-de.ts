// The Architectures section's second stage (2026-12-19): the gateway and the network of sites.
import type { ArchMore } from "./types";
import { SOURCES } from "./sources";

const status = { live: "Umgesetzt", possible: "Möglich", planned: "Geplant" } as const;

export const moreDe: ArchMore = {
  gateway: {
    title: "Ein Gateway zwischen Protokollen",
    description:
      "Rasbora als Gateway: Was über Modbus, CAN, CANopen oder MQTT hereinkommt, geht über OPC UA, Sparkplug B, Modbus TCP oder CANopen hinaus - durch ein Gerätemodell, mit den Namen, Einheiten und Rechten der Anlage; ein Unified Namespace, den die Edge speist; wie schnell und wie weit.",
    eyebrow: "Architekturen / Gateway",
    h1: "Rein über ein Protokoll, raus über ein anderes",
    lead: "Der Zähler spricht Modbus, der Kompressor CANopen, die Sensoren senden über WLAN. Das SCADA versteht OPC UA, und die Datenplattform wartet auf MQTT. Rasbora steht dazwischen: liest alle und antwortet jedem in seiner Sprache.",
    pictureAlt: "Links Geräte verschiedener Busse - ein Energiezähler am Pfosten, ein Kompressor, ein kleiner Funkknoten - mit dünnen roten Linien am Logo des Rasbora-Schranks; rechts führt ein bernsteinfarbener Bogen mit Nachrichten hinauf zu einem MQTT-Broker unter einem goldenen Ring und ein grüner zu einem SCADA-Bildschirm",
    back: "Architekturen",
    status,
    contents: "Auf dieser Seite",
    sections: [
      {
        id: "bridge",
        eyebrow: "Ein Modell in der Mitte",
        title: "Erst verstehen, dann weitergeben",
        paragraphs: [
          "Ein einfacher Umsetzer kopiert die Zahl aus Register 40001 weiter. Was sie bedeutet, muss jeder wissen, der sie bekommt. Rasbora klärt das zuerst: Das ist eine Temperatur in Grad, das eine Leistung in Kilowatt, das ein Relais mit seinen Grenzen. Hinaus geht ein Wert, den man versteht.",
        ],
        points: [
          "Ein einmal gelesener Wert geht auf allen Wegen hinaus: OPC UA, Sparkplug B, Modbus TCP und CANopen.",
          "Den Zähler gegen einen anderen Hersteller getauscht? Für Rasbora bleibt es dasselbe Gerät, und das SCADA merkt nichts.",
        ],
        figure: "bridge",
        alt: "Links die Eingänge: Modbus RTU / TCP, CAN-Knoten, CANopen, MQTT-Knoten; in der Mitte das Gerätemodell von Rasbora (ein Wert mit Einheit, Zeit, Rechten); rechts die Ausgänge: OPC-UA-Server, Sparkplug-B-Knoten, Modbus-TCP-Server, CANopen-Knoten",
        see: [{ label: "Die Eingänge: Busse und Protokolle", to: "/protocols/" }],
      },
      {
        id: "uns",
        eyebrow: "Unified Namespace",
        title: "Ein Ort, an dem man das ganze Werk sieht",
        paragraphs: [
          "Ist jedes System mit jedem verbunden, vervielfachen sich Leitungen und Einstellungen. Ein Unified Namespace macht es anders: Alle veröffentlichen ihren aktuellen Zustand an einem Ort, meist einem MQTT-Broker, und holen sich dort den der anderen.",
          "Die Regeln dafür gibt Sparkplug B. Wer neu dazukommt, erfährt sofort den ganzen Zustand, und wenn jemand verschwindet, wissen es alle. Rasbora ist darin ein Sparkplug-B-Knoten.",
        ],
        points: [
          "Es sendet nur, was sich geändert hat. Auf Anfrage wiederholt es den vollständigen Zustand.",
          "Befehle nimmt es nur dort an, wo sie erlaubt sind, und im Namen des gewählten Benutzers.",
          "Die Adresse der Daten: spBv1.0 / <Gruppe> / NDATA | DDATA ... / <Knoten> / [<Gerät>]. Gruppe und Knoten benennen Sie.",
        ],
        picture: "uns",
        alt: "In der Mitte ein Broker unter einem goldenen Ring; links geben der Rasbora-Schrank und ein Ofen ihren Zustand an ihn, rechts holen ihn sich ein Bildschirm und ein Telefon; untereinander sind sie nicht verbunden",
        see: [{ label: "MQTT und Sparkplug B", to: "/protocols/mqtt/#sparkplug" }],
      },
      {
        id: "maps",
        eyebrow: "Was eine Zuordnung entscheidet",
        title: "Jeder sieht nur seinen Teil",
        paragraphs: [
          "Ein Gateway, das alles öffnet, ist ein Loch. Deshalb hat jeder Ausgang von Rasbora seine eigene Zuordnung: was gezeigt wird und was sich ändern lässt.",
        ],
        points: [
          "Welche Geräte zu sehen sind, unter welchen Namen (OPC UA, Sparkplug) oder Adressen (Modbus, CANopen).",
          "Die Skalierung, wenn ein Protokoll nur ganze Zahlen überträgt.",
          "Schreiben, für jeden Wert einzeln. Zunächst ist es ausgeschaltet.",
          "Sie bearbeiten die Zuordnung in den Einstellungen, und Rasbora prüft sie vor dem Speichern.",
        ],
        picture: "maps",
        alt: "Vor dem Rasbora-Schrank vier farbige Würfel, die Werte der Anlage; der linke Bildschirm zeigt drei davon, der rechte einen, und den roten Würfel unter dem Schloss sieht niemand",
        see: [
          { label: "Schreiben von oben", to: "/architectures/supervised/#writes" },
          { label: "Ports und für wen", to: "/architectures/network-security/#ports" },
        ],
      },
      {
        id: "timing",
        eyebrow: "Wie schnell",
        title: "Sekunden, nicht Millisekunden",
        paragraphs: [
          "Der Weg eines Werts hat zwei Schritte. Zuerst liest Rasbora das Gerät über seinen Bus, dann aktualisiert es die Werte an den Ausgängen: normalerweise einmal pro Sekunde, und das lässt sich ändern.",
        ],
        points: [
          "Für Leitstand, Berichte, Energie und Datenplattform reicht das.",
          "Eine Maschine in Millisekunden zu stoppen ist Sache eines Drahts oder einer SPS. Ein solches Signal geht nie durch ein Gateway.",
        ],
        picture: "timing",
        alt: "Hinten schickt der Rasbora-Schrank Daten an einen Bildschirm, über der Leitung eine Uhr; vorn ist ein Not-Halt-Taster über ein eigenes rotes Kabel mit dem Kompressor verbunden, am Gateway vorbei",
        see: [{ label: "Wohin ein Regelkreis gehört", to: "/architectures/controller/#levels" }],
      },
    ],
    figures: {
      bridge: {
        inTitle: "Eingänge",
        outTitle: "Ausgänge",
        modbus: "Modbus RTU / TCP",
        can: "CAN-Knoten",
        canopen: "CANopen-Geräte",
        mqtt: "MQTT-Knoten",
        model: "Gerätemodell",
        modelSub1: "Wert + Einheit + Zeit",
        modelSub2: "Name - Eigentümer - Rechte",
        opcua: "OPC-UA-Server",
        sparkplug: "Sparkplug-B-Knoten",
        modbusOut: "Modbus-TCP-Server",
        canopenOut: "CANopen-Knoten (EDS)",
      },
    },
    nexus: {
      eyebrow: "In Rasbora",
      title: "Was schon läuft und was noch kommt",
      lead: "In der Demo gehen der Netzzähler (Modbus), der Kompressor (CANopen) und die SPS des Ofens gleichzeitig über alle vier Schnittstellen hinaus.",
      items: [
        { status: "live", text: "Vier Eingänge (Modbus RTU / TCP, CAN, CANopen, MQTT) und vier Ausgänge (OPC UA, Sparkplug B, Modbus TCP, CANopen)." },
        { status: "live", text: "Ein Wert wird einmal gelesen, und alle Ausgänge zeigen dasselbe." },
        { status: "live", text: "Eine Zuordnung für jeden Ausgang: Namen, Adressen, Skalierung, Schreiberlaubnis." },
        { status: "live", text: "Ein Sparkplug-B-Knoten für einen Unified Namespace: am Anfang der vollständige Zustand, dann nur Änderungen, eine Meldung, wenn er weg ist." },
        { status: "live", text: "Die Seite Kommunikation -> Schnittstellen: wer mit welchem Ausgang verbunden war, was angefragt und geschrieben und was abgelehnt wurde." },
        { status: "possible", text: "Weitere Eingänge wie BACnet oder M-Bus: Dafür braucht der Gerätedienst jeweils einen neuen Transport." },
        { status: "planned", text: "Verschlüsselte Ausgänge: OPC UA mit Zertifikaten, MQTT mit TLS." },
      ],
      links: [
        { label: "Die Live-Demo", to: "/demo/" },
        { label: "OPC UA", to: "/protocols/opcua/" },
        { label: "Was über welchen Kanal geht", to: "/engineers/data-flow/#channels" },
      ],
    },
    sourcesTitle: "Quellen",
    sources: [SOURCES.uns, SOURCES.sparkplug, SOURCES.mqtt5, SOURCES.opcuaPart3, SOURCES.modbusTcp, SOURCES.ciaCanopen],
  },

  multisite: {
    title: "Ein Netz von Anlagen",
    description:
      "Mehrere Anlagen mit je eigenem Rasbora: wie man sie alle sieht - auf dem Bildschirm Ihres Rasbora, an einem gemeinsamen Broker (Unified Namespace), in einem SCADA oder über einen KI-Agenten. Was jede Anlage selbst entscheidet und was es noch nicht gibt.",
    eyebrow: "Architekturen / Viele Anlagen",
    h1: "Viele Anlagen, jede ihr eigener Herr",
    lead: "Drei Werkstätten, ein Haus und ein Ferienhaus, Dutzende Heizräume eines Servicebetriebs. Jede Anlage arbeitet für sich, aber jemand muss alle sehen. Hier stehen vier Wege dafür, und auch ganz offen, was es noch nicht gibt.",
    pictureAlt: "Vorne drei kleine Flächen, jede mit ihrem Rasbora-Schrank und ihrer Maschine - Kompressor, Ofen, Aquarium; vom Logo jedes Schranks führt ein bernsteinfarbener Bogen mit einer Nachricht hinauf zu einem MQTT-Broker auf einer hohen Säule dahinter, unter einem goldenen Ring",
    back: "Architekturen",
    status,
    contents: "Auf dieser Seite",
    sections: [
      {
        id: "each",
        eyebrow: "Jede Anlage",
        title: "Jede Anlage arbeitet für sich",
        paragraphs: [
          "Auf jeder Anlage läuft ein eigenes Rasbora mit eigenen Geräten, Prozessen, Sicherheitsregeln, eigenem Verlauf und eigenen Benutzern. Reißt die Verbindung zur Zentrale ab, sieht man die Anlage nur von oben nicht mehr. Vor Ort läuft die Steuerung weiter. Diese Regel gilt für alle vier Wege, um die es hier geht.",
        ],
        alt: "Unten drei Anlagen, jede mit eigenem Rasbora; ein geschützter Kanal (VPN oder HTTPS) führt von ihnen nach oben an drei Stellen: zum gemeinsamen Broker mit SCADA oder Datenplattform, zu Ihrem Rasbora und zu einem KI-Agenten",
        figure: "sites",
        see: [{ label: "Segmente einer Anlage", to: "/architectures/reliability/#segments" }, { label: "Autarke Anlage", to: "/architectures/standalone/" }],
      },
      {
        id: "link",
        eyebrow: "Ein Rasbora für die anderen",
        title: "Entfernte Anlagen auf Ihrem Bildschirm",
        paragraphs: [
          "Ein Rasbora an einem anderen Ort schickt Ihrem seine Berichte: Messwerte, Störungen, anstehende Arbeiten. Auch ein Controller eines anderen Herstellers kann das. Als Erste nutzen es die Aquarien: Nahe und ferne stehen in einer Liste und öffnen sich gleich.",
        ],
        points: [
          "Die Verbindung baut immer die entfernte Seite auf, über HTTPS und mit eigenem Schlüssel. Dort wird kein Port geöffnet und kein VPN gebraucht.",
          "Ihre Änderungen nimmt sie mit der Antwort mit.",
          "Keine Verbindung? Sie sehen den letzten Zustand, und Ihre Änderung wartet.",
          "Was inzwischen vor Ort geändert wurde, überschreibt Ihre Änderung nicht.",
        ],
        note: "Geprüft haben wir das mit zwei Rechnern: Ein Raspberry Pi 4 schickte seine Berichte an einen Laptop. Seine zehn Aquarien reihten sich im Park neben die örtlichen ein. Wir haben die Verbindung zwei Minuten lang getrennt und die Einstellungen zweier Aquarien geändert. Danach war die eine Änderung nach etwa einer halben Minute übernommen. Die andere lehnte der Raspberry Pi ab, weil dieselbe Einstellung inzwischen vor Ort geändert worden war. Geprüft wurde im Heimnetz, ohne HTTPS.",
        picture: "link",
        alt: "Ein Mensch an einem Bildschirm mit drei farbigen Kacheln; zwei entfernte Anlagen - ein Aquarium mit Rasbora-Schrank und ein Ofen mit einem anderen Controller - schicken ihre Berichte an diesen Bildschirm",
        see: [
          { label: "Der Aquarienpark", to: "/solutions/aquarium/#park" },
          { label: "So wird es eingerichtet", to: "/docs/modules/aquarium/park/" },
          { label: "Die Zentrale wünscht, das Segment entscheidet: die Prüfung", to: "/architectures/reliability/#checked" },
        ],
      },
      {
        id: "broker",
        eyebrow: "Ein gemeinsamer Broker",
        title: "Alle Anlagen am Broker der Firma",
        paragraphs: [
          "Jedes Rasbora veröffentlicht seine Daten als Sparkplug-B-Knoten am Broker der Firma: Die Gruppe ist gemeinsam, der Name des Knotens eigen. Ein SCADA oder eine Datenplattform sieht alle Anlagen in einem Baum.",
        ],
        points: [
          "Eine Anlage ist ausgefallen: Der Broker meldet es.",
          "Eine Anlage ist zurück: Sie schickt ihren vollständigen Zustand.",
          "Verschlüsseln kann Rasbora diese Verbindung noch nicht, über das Internet geht sie also nur durch ein VPN.",
        ],
        picture: "broker",
        alt: "Drei Rasbora-Schränke; zwei schicken Nachrichten an den Broker der Firma, die Leitung des dritten ist unterbrochen, und seine Kachel auf dem Bildschirm daneben ist rot",
        see: [
          { label: "Der Unified Namespace", to: "/architectures/gateway/#uns" },
          { label: "Fernzugriff", to: "/architectures/network-security/#remote" },
        ],
      },
      {
        id: "scada",
        eyebrow: "Ein SCADA",
        title: "Ein SCADA liest jede Anlage",
        paragraphs: [
          "Auf jeder Anlage läuft ein eigener OPC-UA-Server; das SCADA verbindet sich mit allen und zeigt sie nebeneinander. Was gezeigt wird und was sich ändern lässt, entscheidet jede Anlage selbst.",
        ],
        points: [
          "Der OPC-UA-Server arbeitet noch ohne Verschlüsselung. Solche Verbindungen gehören in das VPN der Firma, nicht ins offene Internet.",
        ],
        picture: "scada",
        alt: "Eine Person aus der Leitstelle an einem großen Bildschirm; vom Schrank jeder der drei Anlagen führt eine eigene geschützte Leitung mit Schloss dorthin",
        see: [{ label: "Unter SCADA", to: "/architectures/supervised/" }],
      },
      {
        id: "agent",
        eyebrow: "Ein KI-Agent",
        title: "Nach allen Anlagen auf einmal fragen",
        paragraphs: [
          "Jedes Rasbora hat seinen eigenen MCP-Server. Ein KI-Agent, zum Beispiel Claude Code, kann sich mit mehreren gleichzeitig verbinden. Für jede Anlage hat er einen eigenen Schlüssel und die Befugnisse, die sie ihm gegeben hat.",
        ],
        points: [
          "Vergleichen, wie viel Energie die Anlagen brauchen.",
          "Die finden, deren Heizung sich anders verhält.",
          "Jeder dieselbe Änderung vorschlagen. Auf der Stufe „Bestätigen“ nimmt sie ein Mensch auf seiner Anlage an oder lehnt sie ab.",
        ],
        picture: "agent",
        alt: "Die KI über drei Anlagen; zu jedem Schrank führt eine eigene Leitung, und an jeder hängt ein Schlüssel in einer anderen Farbe",
        see: [{ label: "Rechte und Rollen", to: "/architectures/network-security/#rights" }, { label: "Befugnisse der KI und Schutz vor Fehlern", to: "/ai-control/" }],
      },
      {
        id: "limits",
        eyebrow: "Noch nicht",
        title: "Was es noch nicht gibt",
        paragraphs: [
          "Einen Teil der Arbeit muss man bei vielen Anlagen noch auf jeder einzeln erledigen.",
        ],
        points: [
          "Auf einem Bildschirm kommen nur die Aquarien zusammen, Energie und Heizung noch nicht. Dafür gibt es SCADA, Datenplattform oder KI-Agent.",
          "Gemeinsame Benutzer gibt es nicht: Menschen und Rollen legt man auf jeder Anlage an.",
          "Einstellungen kopieren sich nicht von selbst. Man überträgt sie von Hand: eine Momentaufnahme des Systems speichern und auf der neuen Anlage laden.",
        ],
      },
    ],
    figures: {
      sites: {
        above: "Wo man alle sieht",
        scada: "SCADA / Datenplattform",
        main: "Ihr Rasbora",
        agent: "KI-Agent",
        channel: "Geschützter Kanal: VPN oder HTTPS",
        toScada: "Sparkplug B / OPC UA",
        toMain: "Berichte",
        mcp: "MCP",
        site: "Anlage",
        ne: "Rasbora",
        buses: "eigene Busse und Geräte",
      },
    },
    nexus: {
      eyebrow: "In Rasbora",
      title: "Was schon läuft und was noch kommt",
      lead: "Jede Anlage hat ein vollständiges Rasbora. Das Verbinden fügt nur den Blick von oben hinzu.",
      items: [
        { status: "live", text: "Jede Anlage arbeitet für sich: eigene Steuerung, Sicherheitsregeln, eigener Verlauf und eigene Benutzer." },
        { status: "live", text: "Entfernte Aquarien auf Ihrem Bildschirm: Zustand, Arbeiten, Störungen und Einstellungen. Über HTTPS, ohne offene Ports auf deren Seite." },
        { status: "live", text: "Anlagen an einem gemeinsamen Broker, jede unter eigenem Namen; auf jeder ein OPC-UA-Server für ein SCADA." },
        { status: "live", text: "Ein KI-Agent für mehrere Anlagen, mit eigenem Schlüssel und eigener Zugriffsstufe für jede." },
        { status: "live", text: "Eine Momentaufnahme des Systems überträgt die Einstellungen einer Anlage auf einen neuen Rechner." },
        { status: "possible", text: "Anlagen über das Internet verbinden: ein VPN zum Broker oder zum SCADA." },
        { status: "planned", text: "TLS auf den Sparkplug- und OPC-UA-Verbindungen; eine öffentliche, versionierte API für Systeme über vielen Anlagen." },
      ],
      links: [
        { label: "Integrationen und KI", to: "/integrations/" },
        { label: "Verbindungen und MCP", to: "/docs/ai/connections/" },
        { label: "Netzwerk und Sicherheit", to: "/architectures/network-security/" },
      ],
    },
    sourcesTitle: "Quellen",
    sources: [SOURCES.uns, SOURCES.sparkplug, SOURCES.opcuaPart1, SOURCES.mcp, SOURCES.wireguard, SOURCES.iec62443],
  },
};
