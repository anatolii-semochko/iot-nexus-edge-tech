// The Architectures section's second stage (2026-12-19): the gateway and the network of sites.
import type { ArchMore } from "./types";
import { SOURCES } from "./sources";

const status = { live: "Umgesetzt", possible: "Möglich", planned: "Geplant" } as const;

export const moreDe: ArchMore = {
  gateway: {
    title: "Ein Gateway zwischen Protokollen",
    description:
      "Nexus Edge als Gateway: Was über Modbus, CAN, CANopen oder MQTT hereinkommt, geht über OPC UA, Sparkplug B, Modbus TCP oder CANopen hinaus - durch ein Gerätemodell, mit den Namen, Einheiten und Rechten der Anlage; ein Unified Namespace, den die Edge speist; wie schnell und wie weit.",
    eyebrow: "Architekturen / Gateway",
    h1: "Rein über ein Protokoll, raus über ein anderes",
    lead: "Ein Werk hat Zähler am RS-485, eine Maschine am CANopen, Sensoren im WLAN - und ein SCADA, das OPC UA spricht, eine Datenplattform, die MQTT liest. Dazwischen steht ein Gateway. Nexus Edge übersetzt dabei keine Telegramme, sondern schickt jeden Wert durch sein eigenes Modell der Anlage: Ein Wert bekommt einmal seinen Namen, seine Einheit und seinen Eigentümer, und jede Schnittstelle zeigt dasselbe.",
    pictureAlt: "Links Geräte verschiedener Busse - ein Energiezähler am Pfosten, ein Kompressor, ein kleiner Funkknoten - mit dünnen roten Linien am Logo des Nexus-Edge-Schranks; rechts führt ein bernsteinfarbener Bogen mit Nachrichten hinauf zu einem MQTT-Broker unter einem goldenen Ring und ein grüner zu einem SCADA-Bildschirm",
    back: "Architekturen",
    status,
    contents: "Auf dieser Seite",
    sections: [
      {
        id: "bridge",
        eyebrow: "Ein Modell in der Mitte",
        title: "Kein Telegrammübersetzer, sondern ein Modell",
        paragraphs: [
          "Ein einfacher Protokollumsetzer kopiert Register 40001 in ein Topic oder einen Knoten, und jeder Abnehmer muss wissen, was diese Zahl bedeutet. Nexus Edge liest ein Gerät über seinen eigenen Bus in das Gerätemodell - eine Temperatur in Grad, eine Leistung in Kilowatt, ein Relais mit seinen Grenzen -, und die Schnittstellen exportieren dieses Modell. Wird ein Zähler durch den eines anderen Herstellers ersetzt, bleibt das Gerät dasselbe, und das SCADA merkt nichts.",
          "Jeder Eingang speist jeden Ausgang: Ein über Modbus RTU gelesener Wert kann zugleich OPC-UA-Variable, Sparkplug-B-Metrik und CANopen-Objekt sein - aus derselben Messung.",
        ],
        figure: "bridge",
        alt: "Links die Eingänge: Modbus RTU / TCP, CAN-Knoten, CANopen, MQTT-Knoten; in der Mitte das Gerätemodell von Nexus Edge (ein Wert mit Einheit, Zeit, Rechten); rechts die Ausgänge: OPC-UA-Server, Sparkplug-B-Knoten, Modbus-TCP-Server, CANopen-Knoten",
        see: [{ label: "Die Eingänge: Busse und Protokolle", to: "/protocols/" }],
      },
      {
        id: "uns",
        eyebrow: "Unified Namespace",
        title: "Die Edge speist einen gemeinsamen Namensraum",
        paragraphs: [
          "Ein Unified Namespace ist ein Ort - meist ein MQTT-Broker -, an dem jedes System seinen aktuellen Zustand unter einer nach dem Unternehmen benannten Hierarchie veröffentlicht und von dem jedes andere System ihn abonniert, statt Punkt-zu-Punkt-Verbindungen zwischen jedem Paar. Sparkplug B gibt diesem Namensraum eine Form: Gruppen, Edge-Knoten, Geräte, Metriken mit ihren Typen, Births, die einem Neuankömmling den ganzen Zustand mitteilen, und Deaths, die allen sagen, was weg ist.",
          "Nexus Edge tritt ihm als Sparkplug-B-Knoten bei: Die Zuordnung nennt die Gruppe und den Edge-Knoten, die Metriken und welche davon ein Host steuern darf. Die Werte einer Anlage erscheinen im Namensraum bei Änderung - nur was sich geändert hat -, und die Rebirth-Anforderung eines Hosts bringt den vollständigen Zustand zurück.",
        ],
        points: [
          "Topic: spBv1.0 / <Gruppe> / NDATA | DDATA ... / <Edge-Knoten> / [<Gerät>] - Gruppe und Edge-Knoten aus der Zuordnung.",
          "Births mit Namen, Aliasen und Typen; Daten bei Änderung nur mit Aliasen; der Tod des Knotens als Will des Brokers.",
          "Befehle eines Hosts (NCMD / DCMD) nur, wo Zuordnung und Metrik sie erlauben - ausgeführt als handelnder Benutzer.",
        ],
        see: [{ label: "MQTT und Sparkplug B", to: "/protocols/mqtt/#sparkplug" }],
      },
      {
        id: "maps",
        eyebrow: "Was eine Zuordnung entscheidet",
        title: "Jeder Ausgang zeigt nur, was er bekommt",
        paragraphs: [
          "Ein Gateway, das alles freigibt, ist ein Loch, kein Gateway. Jede Schnittstelle von Nexus Edge hat ihre eigene Zuordnung: welche Geräte sie zeigt, deren Namen (ein OPC-UA-Browsename, eine Sparkplug-Metrik) oder Adressen (ein Modbus-Register, ein CANopen-Index), die Skalierung, wo ein Protokoll ganze Zahlen braucht, und pro Tag ein Schreibflag, das aus ist, bis jemand es einschaltet. Die Zuordnungen werden in den Einstellungen des Prozesses bearbeitet und von demselben Schema geprüft, das die API nutzt.",
        ],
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
          "Zwei Uhren bestimmen den Weg eines Werts: wie oft sein Gerät am eigenen Bus gelesen wird und wie oft die Schnittstellen die exportierten Werte auffrischen - standardmäßig einmal pro Sekunde, eine Einstellung des Dienstes. Das passt für Überwachung, eine Datenplattform, Energie und Berichte; für eine Verriegelung zwischen zwei Maschinen ist es keine Verbindung. Ein Signal, das eine Maschine in Millisekunden stoppen muss, bleibt verdrahtet oder in einer SPS - nie über ein Gateway.",
        ],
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
      eyebrow: "In Nexus Edge",
      title: "Was das Gateway hat",
      lead: "In der Demo gehen der Netzzähler (Modbus), der Kompressor (CANopen) und die SPS des Ofens gleichzeitig über alle vier Schnittstellen hinaus.",
      items: [
        { status: "live", text: "Vier Eingänge (Modbus RTU / TCP, CAN, CANopen, MQTT) und vier Ausgänge (OPC UA, Sparkplug B, Modbus TCP, CANopen) über ein Gerätemodell." },
        { status: "live", text: "Eine Messung speist jede Schnittstelle - derselbe Wert, derselbe Moment." },
        { status: "live", text: "Zuordnungen der Schnittstellen: Namen, Adressen, Skalierung, Schreiben pro Tag, standardmäßig aus; in den Einstellungen bearbeitet, vom Schema geprüft." },
        { status: "live", text: "Sparkplug-B-Knoten für einen Unified Namespace: Births, Daten bei Änderung, Rebirth, der Tod als Will." },
        { status: "live", text: "Kommunikation -> Schnittstellen: Clients, Anfragen, Schreibzugriffe und Ablehnungen jedes Ausgangs." },
        { status: "possible", text: "Weitere Eingänge derselben Art - BACnet, M-Bus - als Transporte des Gerätedienstes." },
        { status: "planned", text: "Verschlüsselte Ausgänge: OPC UA mit Zertifikaten, MQTT mit TLS." },
      ],
      links: [
        { label: "Die Live-Demo", to: "/demo/" },
        { label: "OPC UA", to: "/protocols/opcua/" },
        { label: "Kommunikation im Handbuch", to: "/docs/platform/devices/communication/" },
      ],
    },
    sourcesTitle: "Quellen",
    sources: [SOURCES.uns, SOURCES.sparkplug, SOURCES.mqtt5, SOURCES.opcuaPart3, SOURCES.modbusTcp, SOURCES.ciaCanopen],
  },

  multisite: {
    title: "Ein Netz von Anlagen",
    description:
      "Mehrere Anlagen mit je eigenem Nexus Edge: wie sie sich oben treffen - an einem gemeinsamen Broker (Unified Namespace), in einem SCADA, über einen KI-Agenten -, was jede Anlage für sich behält und was es noch nicht gibt.",
    eyebrow: "Architekturen / Viele Anlagen",
    h1: "Viele Anlagen, jede ihr eigener Herr",
    lead: "Ein Unternehmen mit drei Werkstätten, ein Eigentümer mit Haus und Ferienhaus, ein Servicebetrieb mit Dutzenden Heizräumen - jede Anlage braucht ihre eigene Steuerung, und jemand muss sie alle sehen. Die Antwort von Nexus Edge: Jede Anlage bleibt autark, und sie treffen sich oben - an einem gemeinsamen Broker, in einem SCADA, über einen KI-Agenten. Was es noch nicht kann, ist, selbst das zentrale System über den Anlagen zu sein; wo diese Grenze verläuft, sagt diese Seite offen.",
    pictureAlt: "Vorne drei kleine Flächen, jede mit ihrem Nexus-Edge-Schrank und ihrer Maschine - Kompressor, Ofen, Aquarium; vom Logo jedes Schranks führt ein bernsteinfarbener Bogen mit einer Nachricht hinauf zu einem MQTT-Broker auf einer hohen Säule dahinter, unter einem goldenen Ring",
    back: "Architekturen",
    status,
    contents: "Auf dieser Seite",
    sections: [
      {
        id: "each",
        eyebrow: "Jede Anlage",
        title: "Die Anlage bleibt ganz",
        paragraphs: [
          "Jede Anlage betreibt ihr eigenes Nexus Edge mit eigenen Geräten, Prozessen, Sicherheitsregeln, eigenem Verlauf und eigenen Benutzern - genau wie eine autarke Anlage. Eine verlorene Verbindung zur Zentrale nimmt den Blick von oben, nicht die Steuerung vor Ort. An diese Regel hält sich jede der Verbindungsarten unten.",
        ],
        figure: "sites",
        alt: "Unten drei Anlagen, jede ein Nexus Edge mit ihren Bussen; darüber ein gemeinsamer Broker (Unified Namespace), an den die Anlagen veröffentlichen, und darüber ein SCADA und ein KI-Agent; die Verbindungen nach oben gehen über den eigenen geschützten Kanal jeder Anlage",
        see: [{ label: "Autarke Anlage", to: "/architectures/standalone/" }],
      },
      {
        id: "broker",
        eyebrow: "Ein gemeinsamer Broker",
        title: "Treffpunkt in einem Namensraum",
        paragraphs: [
          "Das Nexus Edge jeder Anlage veröffentlicht als Sparkplug-B-Knoten an den Broker des Unternehmens - dieselbe Gruppe, ein eigener Knotenname. Ein Sparkplug-Host (ein SCADA, eine Datenplattform) sieht dann alle Anlagen in einem Baum, erfährt aus der Death-Nachricht von einer Anlage, die weggefallen ist, und bekommt bei ihrer Rückkehr den vollständigen Zustand aus den Births.",
          "Über das Internet braucht diese Verbindung Verschlüsselung, und der Sparkplug-Client von Nexus Edge konfiguriert noch kein TLS - bis dahin erreichen die Anlagen den Broker über ein VPN.",
        ],
        see: [
          { label: "Der Unified Namespace", to: "/architectures/gateway/#uns" },
          { label: "Fernzugriff", to: "/architectures/network-security/#remote" },
        ],
      },
      {
        id: "scada",
        eyebrow: "Ein SCADA",
        title: "Ein Server pro Anlage, ein Client für alle",
        paragraphs: [
          "Ein SCADA, das OPC UA spricht, kann eine Verbindung zum OPC-UA-Server jeder Anlage halten und sie nebeneinander zeigen. Jede Anlage entscheidet selbst, was ihr Server zeigt und welche Schreibzugriffe er erlaubt. Weil der Server heute ohne Verschlüsselung läuft, gehören diese Verbindungen ins VPN des Unternehmens, nie ins offene Internet.",
        ],
        see: [{ label: "Unter SCADA", to: "/architectures/supervised/" }],
      },
      {
        id: "agent",
        eyebrow: "Ein KI-Agent",
        title: "Mehrere Anlagen in einem Gespräch",
        paragraphs: [
          "Jedes Nexus Edge hat seinen eigenen MCP-Server. Ein MCP-Client - Claude Code oder ein anderer Agent - kann sich mit mehreren gleichzeitig verbinden, mit jedem über ein eigenes Token und auf der Zugriffsstufe, die ihm diese Anlage gegeben hat. Der Agent kann dann den Energieverbrauch der Anlagen vergleichen, die finden, deren Heizung sich anders verhält, oder jeder dieselbe Änderung vorschlagen; jeder Vorschlag wird trotzdem auf seiner eigenen Anlage angenommen oder abgelehnt.",
        ],
        see: [{ label: "Rechte und Rollen", to: "/architectures/network-security/#rights" }],
      },
      {
        id: "limits",
        eyebrow: "Noch nicht",
        title: "Was es nicht gibt",
        paragraphs: [
          "Eine zentrale Nexus-Edge-Instanz über anderen Instanzen gibt es heute nicht: keine gemeinsamen Benutzer für mehrere Anlagen, keine Konfiguration, die von einer Anlage auf die andere kopiert wird, kein Dashboard, das mehrere Anlagen zeigt. Diesen Teil übernehmen der gemeinsame Broker, das SCADA und der KI-Agent darüber. Ein Systemstand kann die Konfiguration einer Anlage von Hand auf eine neue übertragen.",
        ],
        points: [
          "Benutzer und Rollen - pro Anlage.",
          "Konfiguration - pro Anlage; ein Systemstand überträgt sie von Hand.",
          "Ein Überblick über viele Anlagen - das SCADA oder die Datenplattform darüber, oder der KI-Agent.",
        ],
      },
    ],
    figures: {
      sites: {
        above: "Darüber",
        scada: "SCADA / Datenplattform",
        agent: "KI-Agent (MCP)",
        broker: "Gemeinsamer Broker - Unified Namespace",
        site: "Anlage",
        ne: "Nexus Edge",
        buses: "Busse - Geräte",
        sparkplug: "Sparkplug B",
        mcp: "MCP",
        vpn: "VPN",
      },
    },
    nexus: {
      eyebrow: "In Nexus Edge",
      title: "Was es für viele Anlagen gibt",
      lead: "Jede Anlage ist ein vollständiges Nexus Edge; die Verbindung geschieht darüber.",
      items: [
        { status: "live", text: "Jede Anlage autark: eigene Steuerung, Sicherheitsregeln, eigener Verlauf und eigene Benutzer." },
        { status: "live", text: "Jede Anlage ein Sparkplug-B-Knoten mit eigenem Namen an einem gemeinsamen Broker; jede ein OPC-UA-Server für ein SCADA." },
        { status: "live", text: "Ein KI-Agent über mehrere Anlagen: ein MCP-Server pro Anlage, ein Token und eine Zugriffsstufe pro Anlage." },
        { status: "live", text: "Ein Systemstand überträgt die Konfiguration einer Anlage auf einen neuen Rechner." },
        { status: "possible", text: "Über das Internet verbundene Anlagen - über ein VPN zum Broker oder zum SCADA." },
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
