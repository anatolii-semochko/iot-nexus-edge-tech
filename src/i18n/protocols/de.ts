import type { ProtocolsContent } from "./types";
import { SOURCES } from "./sources";

export const de: ProtocolsContent = {
  hub: {
    title: "Busse und Protokolle",
    description:
      "Wie Geräte mit Nexus Edge sprechen: die physischen Busse (RS-485, CAN, Ethernet) und die Protokolle darüber - Modbus, CAN, MQTT. Was heute läuft und was als Nächstes kommt.",
    eyebrow: "Busse und Protokolle",
    slogan: "Die Leitung, die Sprache - und was Nexus Edge davon spricht.",
    lead: "Ein Zähler, ein Wechselrichter oder eine Steuerung nützt erst, wenn das System mit ihm sprechen kann. Dafür braucht es zweierlei: eine physische Verbindung - ein Adernpaar, ein Kabel, Funk - und ein Protokoll, also die Sprache, die darüber gesprochen wird. Hier erklären wir beides und zeigen, was Nexus Edge heute kann und was geplant ist. Jede Aussage ist markiert: aktiv, möglich oder geplant.",
    status: { live: "Aktiv", possible: "Möglich", planned: "Geplant" },
    layers: {
      eyebrow: "Zwei Ebenen",
      title: "Der Bus ist die Straße, das Protokoll die Sprache",
      lead: "Man nennt beide oft in einem Atemzug - \"Modbus RTU über RS-485\" -, doch es sind zwei getrennte Entscheidungen. Ein Fehler ist schneller gefunden, wenn man weiß, auf welcher Ebene man suchen muss.",
      items: [
        { name: "Physische Ebene", text: "RS-485 (ein verdrilltes Paar, bis zu einem Kilometer, Dutzende Geräte), CAN (ein verdrilltes Paar mit Arbitrierung - Autos, Maschinen, Yachten), Ethernet, Funk. Hier sitzen falsche Verdrahtung, ein fehlender Abschluss und Störungen." },
        { name: "Protokoll", text: "Modbus, CANopen, NMEA 2000, MQTT, OPC UA - wer fragt, wer antwortet, wie ein Wert adressiert und kodiert wird. Hier sitzen eine falsche Adresse, eine vertauschte Wortreihenfolge und die Skalierung." },
        { name: "In Nexus Edge", text: "Jedes Protokoll ist ein Transport des Gerätedienstes hinter einer gemeinsamen Schnittstelle: Ein Gerät nennt seinen Transport und seinen Platz darauf, und alles darüber - Prozesse, Verlauf, KI - sieht dasselbe Modell, gleich welcher Bus." },
      ],
    },
    list: {
      eyebrow: "Was Nexus Edge spricht",
      title: "Heute und als Nächstes",
      lead: "Zu den Geräten (Nexus Edge fragt) und als Nächstes von außen (ein fremdes SCADA oder eine SPS fragt Nexus Edge).",
      more: "Mehr dazu",
      items: [
        { name: "Modbus RTU / TCP", status: "live", text: "Zähler, Wechselrichter, Umrichter und Steuerungen - Nexus Edge als Client über RS-485 und Ethernet. Der Netzzähler der Demo läuft darüber.", to: "/protocols/modbus/" },
        { name: "CAN (Nexus-Edge-Knoten)", status: "live", text: "Die eigenen Knoten der Plattform (STM32) an einem CAN-Bus - Lichttreiber, die Steuerplatine, Sensoren." },
        { name: "MQTT", status: "live", text: "Netzwerkknoten über WLAN oder Ethernet - eine Kamera, eine Wetterstation - über den Gerätebroker der Plattform." },
        { name: "Modbus-TCP-Server", status: "planned", text: "Nexus Edge als Gerät für ein fremdes SCADA oder eine SPS: seine Werte und Befehle als Register." },
        { name: "MQTT Sparkplug B, OPC UA", status: "planned", text: "Das Modell der Anlage wird in einen Unified Namespace oder ein SCADA veröffentlicht - und Werte werden aus SPSen gelesen." },
        { name: "CANopen, NMEA 2000", status: "planned", text: "Nexus Edge als Standardknoten am CAN-Bus einer Maschine oder einer Yacht." },
        { name: "BACnet, KNX, M-Bus", status: "possible", text: "Gebäude und Wärmezähler - ein Transport derselben Art wie Modbus." },
      ],
    },
    sourcesTitle: "Quellen",
    sources: [SOURCES.modbusSpecs, SOURCES.tiRs485, SOURCES.cia, SOURCES.nmea, SOURCES.mqtt, SOURCES.sparkplug, SOURCES.opcua],
  },
  modbus: {
    title: "Modbus RTU und TCP",
    description:
      "Modbus für die Praxis: die vier Datentabellen, die RTU- und TCP-Frames, RS-485-Verdrahtung mit Abschluss und Vorspannung, die üblichen Fehler - und wie Nexus Edge Modbus-Geräte liest.",
    eyebrow: "Busse und Protokolle / Modbus",
    h1: "Modbus: eine Frage, eine Antwort",
    lead: "Modbus ist die verbreitetste Sprache industrieller Geräte: Energiezähler, Solarwechselrichter, Umrichter, Wärmepumpen, Steuerungen. Modicon hat es 1979 veröffentlicht, heute pflegt es die Modbus Organization. Die Idee ist einfach: Ein Client fragt, ein Server antwortet. An den Details - Adressen, Wortreihenfolge, Verdrahtung - verlieren Projekte Tage.",
    back: "Busse und Protokolle",
    status: { live: "Aktiv", possible: "Möglich", planned: "Geplant" },
    sections: [
      {
        id: "model",
        eyebrow: "Datenmodell",
        title: "Vier Tabellen, gelesen und geschrieben per Funktionscode",
        paragraphs: [
          "Ein Modbus-Gerät zeigt seine Daten als vier Tabellen. Die Leistung eines Zählers, ein Sollwert oder der Zustand eines Relais ist ein Platz in einer davon - welcher, sagt die Registerkarte des Herstellers.",
          "Das Protokoll zählt Adressen ab 0. Dokumentationen schreiben für das erste Holding-Register aber oft \"40001\" - eine Referenznummer, nicht die gesendete Adresse. Wer beides verwechselt, liest das Nachbarregister.",
        ],
        points: [
          "Coils - 1 Bit, lesen und schreiben (ein Relais, eine Freigabe). Funktionen 01 lesen, 05 / 15 schreiben.",
          "Discrete Inputs - 1 Bit, nur lesen (ein Kontakt). Funktion 02.",
          "Input Register - 16 Bit, nur lesen (ein Messwert). Funktion 04.",
          "Holding Register - 16 Bit, lesen und schreiben (Einstellungen, oft auch Messwerte). Funktionen 03 lesen, 06 / 16 schreiben.",
          "Ein Register wird mit dem höherwertigen Byte zuerst übertragen (Big Endian). Ein 32-Bit-Wert (Float, Energiezähler) belegt zwei Register, und welches zuerst kommt, legt die Spezifikation nicht fest: Hersteller machen es unterschiedlich, also muss es die Registerkarte sagen.",
        ],
      },
      {
        id: "frames",
        eyebrow: "Frames",
        title: "RTU auf der seriellen Leitung, TCP über Ethernet",
        paragraphs: [
          "Anfrage und Antwort tragen denselben Kern - den Funktionscode und seine Daten (höchstens 253 Bytes). RTU ergänzt die Geräteadresse und eine CRC und trennt Frames durch Pausen; TCP ergänzt einen Header von 7 Bytes und überlässt die Fehlerprüfung TCP selbst. Der registrierte Port ist 502.",
          "Kann ein Gerät eine Anfrage nicht ausführen, antwortet es mit dem Funktionscode plus 0x80 und einem Ausnahmecode: 01 unzulässige Funktion, 02 unzulässige Adresse, 03 unzulässiger Wert, 04 Gerätefehler, 06 beschäftigt. Eine Ausnahme heißt: Die Verbindung steht, die Anfrage ist falsch. Eine Zeitüberschreitung heißt: Es kam gar nichts zurück.",
        ],
        figure: "frames",
        alt: "Zwei Frames: Modbus RTU - Adresse, Funktion, Daten und CRC zwischen Pausen von 3,5 Zeichen, höchstens 256 Bytes; Modbus TCP - ein MBAP-Header von 7 Bytes, Funktion und Daten, höchstens 260 Bytes",
      },
      {
        id: "rs485",
        eyebrow: "RS-485-Verdrahtung",
        title: "Ein Paar, eine Linie, zwei abgeschlossene Enden",
        paragraphs: [
          "Modbus RTU läuft meist über RS-485: Ein verdrilltes Paar überträgt das Signal als Spannungsdifferenz und übersteht deshalb Störungen und Entfernung. Die Regeln, von denen das abhängt, sind wenige - und fast jeder Fehler vor Ort verletzt eine davon.",
        ],
        points: [
          "Eine Linie, kein Stern: Das Paar läuft von Gerät zu Gerät, Stichleitungen bleiben kurz.",
          "Ein Abschlusswiderstand an jedem Ende der Linie - die Modbus-Spezifikation für die serielle Leitung nennt 150 Ohm oder 120 Ohm in Reihe mit 1 nF, wenn die Leitung vorgespannt ist.",
          "Vorspannung (Polarisierung der Leitung) nur an einer Stelle, meist am Master: ein Widerstandspaar von 450-650 Ohm, das die ruhende Leitung in einem definierten Zustand hält.",
          "Ein gemeinsamer Bezug - die 0-V-Ader - zwischen allen Geräten.",
          "Bis zu 32 Geräte ohne Repeater, Adressen 1-247 (0 - ein Broadcast-Schreibbefehl); bis zu 1000 m bei 9600 Bit/s mit AWG26 oder dicker.",
          "Überall dieselbe Baudrate, Parität und Stoppbits. Die Spezifikation verlangt 9600 und 19200 Bit/s, als Vorgabe gerade Parität und ohne Parität zwei Stoppbits - viele Geräte kommen mit 8N1, also jedes prüfen.",
          "Eine Anfrage nach der anderen: Die Leitung ist halbduplex, das nächste Gerät wird erst gefragt, wenn das vorige geantwortet hat oder die Zeit abgelaufen ist.",
        ],
        figure: "bus",
        alt: "Eine RS-485-Linie: links der Master mit den Vorspannwiderständen, drei Geräte an einem verdrillten Paar mit gemeinsamer Masse, an jedem Ende ein Abschlusswiderstand",
      },
      {
        id: "mistakes",
        eyebrow: "In der Praxis",
        title: "Wo Modbus-Projekte Zeit verlieren",
        paragraphs: [
          "Die meisten Störungen liegen nicht im Protokoll, sondern in der Abmachung darüber: in der Registerkarte und in den Einstellungen der Leitung.",
        ],
        points: [
          "Werte sehen zufällig aus - die Wörter eines 32-Bit-Werts sind vertauscht.",
          "Das Nachbarregister wird gelesen - Referenznummern wurden für Adressen gehalten (um eins verschoben).",
          "Die Zahl stimmt, die Größe nicht - eine Skalierung: ein Register in 0,1 kWh oder das eigene Skalierungsregister eines Wechselrichters (SunSpec).",
          "Zeitüberschreitungen bei allen Geräten - Baudrate, Parität oder Stoppbits weichen ab, oder A und B sind vertauscht.",
          "Zeitüberschreitungen bei einigen Geräten, Fehler, die kommen und gehen - ein fehlender Abschluss, eine Sternverdrahtung, keine gemeinsame Masse.",
          "Ausnahme 02 - die Adresse fehlt in der Karte dieses Modells, oder die Tabelle ist falsch (Input statt Holding).",
        ],
      },
    ],
    frames: {
      rtu: "Modbus RTU",
      tcp: "Modbus TCP",
      address: "Adresse",
      fn: "Funktion",
      data: "Daten",
      crc: "CRC",
      mbap: "MBAP-Header",
      silence: "Pause 3,5 Zeichen",
      bytes: "Bytes",
      max: "max.",
    },
    bus: {
      master: "Master (Nexus Edge)",
      device: "Gerät",
      terminator: "Abschluss",
      bias: "Vorspannung",
      pair: "Verdrilltes Paar A / B",
      ground: "Gemeinsame 0 V",
    },
    nexus: {
      eyebrow: "In Nexus Edge",
      title: "Modbus als weitere Straße ins selbe Modell",
      lead: "Modbus ist ein Transport des Gerätedienstes neben CAN und MQTT. Ein Modbus-Zähler wird zu Geräten derselben Arten wie jedes andere - Leistung, Energie, Spannung - mit demselben Verlauf, denselben Alarmen und derselben KI.",
      items: [
        { status: "live", text: "Client über TCP und RTU (RS-485): die vier Tabellen, Ganzzahlen von 16 bis 64 Bit und Floats, beide Wortreihenfolgen, Skalierung und Offset, SunSpec-Skalierungsfaktoren." },
        { status: "live", text: "Der Platz eines Werts gehört zum Gerät: eine gemeinsame Geräteart, viele Zähler mit eigenen Registerkarten (die Bibliothek führt sie je Knotentyp, mit Quellen)." },
        { status: "live", text: "Eine Verbindung je Leitung, eine Anfrage nach der anderen; eine verlorene Verbindung wird auf einer neuen wiederholt, eine Ausnahme des Geräts nicht." },
        { status: "live", text: "Der Verkehr jeder Leitung auf der Seite Kommunikation: Anfragen, Antworten, Zeitüberschreitungen, Ausnahmen, die Geräte daran." },
        { status: "live", text: "Der Netzzähler der Demo läuft über echtes Modbus TCP gegen einen Simulator: Die Simulation schreibt die Register des Zählers, Nexus Edge liest sie zurück." },
        { status: "planned", text: "Ein Modbus-TCP-Server: Nexus Edge als Gerät für ein SCADA oder eine SPS - seine Werte und Befehle als Register, mit denselben Rechten und Verriegelungen wie für einen Menschen." },
      ],
      links: [
        { label: "Die Seite Kommunikation im Handbuch", to: "/docs/platform/devices/communication/" },
        { label: "Alle Busse und Protokolle", to: "/protocols/" },
      ],
    },
    sourcesTitle: "Quellen",
    sources: [SOURCES.modbusSpecs, SOURCES.modbusApp, SOURCES.modbusSerial, SOURCES.modbusTcp, SOURCES.tiRs485, SOURCES.modbusLib],
  },
};
