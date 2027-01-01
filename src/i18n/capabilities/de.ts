import type { CapabilitiesContent } from "./types";

export const de: CapabilitiesContent = {
  title: "Fähigkeiten",
  description:
    "Was Rasbora kann: jeder Bus und jede Ausrüstung, vom Knoten für ein paar Euro bis zu Industriemaschinen, Steuerung ohne Internet, Sicherheitsregeln, die nichts umgehen kann, und ein offener Kern, der mit Paketen wächst.",
  eyebrow: "Fähigkeiten",
  slogan: "Vom Relais bis zur Fertigungslinie. Vom Sensor bis zur KI. Ein Steuerungssystem.",
  lead: "Eine Plattform für physische Geräte jeder Art - einfach oder komplex, günstig oder industriell, neu oder alt. Jede Aussage unten ist markiert: was heute läuft, was die Architektur schon erlaubt, was geplant ist.",
  status: { live: "Umgesetzt", possible: "Möglich", planned: "Geplant" },
  universal: {
    eyebrow: "Jeder Bus, jede Ausrüstung",
    title: "Keine Grenzen bei Bus oder Hersteller",
    lead: "Die Arbeit mit jedem Bus war eine Anforderung seit dem ersten Commit. Die Antwort ist eine abstrakte Gateway-Schicht: heute EdgeX Foundry; passt sie eines Tages für einen Bus nicht mehr, wird die Schicht angepasst oder ersetzt - der Rest des Systems merkt es nicht.",
    items: [
      { status: "live", text: "CAN mit STM32-Knoten - der Bus des Aquarienprojekts; eigener Device-Service und eigene Firmware.", to: "/protocols/can/" },
      { status: "live", text: "MQTT mit ESP32-Netzwerkknoten - kabelgebunden oder drahtlos, im selben Modell.", to: "/protocols/mqtt/" },
      { status: "live", text: "Modbus RTU / TCP über RS-485 und Ethernet - Zähler, Wechselrichter, Steuerungen; der Netzzähler der Demo läuft darüber.", to: "/protocols/modbus/" },
      { status: "live", text: "Von außen gesehen: ein Modbus-TCP-Server, ein Sparkplug-B-Edge-Node und ein OPC-UA-Server - für ein SCADA, ein MES oder einen Unified Namespace, mit denselben Rechten und Verriegelungen wie für einen Menschen.", to: "/architectures/supervised/" },
      { status: "possible", text: "BACnet, SNMP, GPIO, REST - ein neuer Transport im Device-Service oder ein fertiger EdgeX-Service.", to: "/protocols/" },
      { status: "live", text: "Keine Herstellerbindung: ein Gerät wird durch ein Paket beschrieben - sein Modell, seine Logik, seine Oberfläche, seine Dokumentation und seine KI-Werkzeuge.", to: "/your-equipment/" },
      { status: "live", text: "Jedes Gerät ist echt oder simuliert - ein digitaler Zwilling, live umgeschaltet: Eine Anlage läuft, bevor ihre Hardware da ist.", to: "/platform/#model" },
      { status: "live", text: "Von einem Aquarium bis zu einer Energieanlage mit Solarfeldern, Windrädern und Batterien - beides in der Live-Demo.", to: "/architectures/#sizes" },
    ],
    alt: "Eine alte Presse, ein Kompressor, ein Aquarium und ein Solarwechselrichter mit Kabeln verschiedener Farben, eine Wärmepumpe und Bienenstöcke per WLAN - alles in einen Rasbora-Schrank",
  },
  scale: {
    alt: "Ein kleiner Holztisch mit Aquarium, Raspberry Pi und Knotenplatine neben einer Fabrikhalle mit Schrank, CNC-Maschine und Kompressor - ein Rasbora-Zeichen über beiden",
    eyebrow: "Preis und Größe",
    title: "Günstig, wo es geht, industriell, wo es muss",
    lead: "Derselbe Kern führt eine kleine Anlage und eine komplexe. Was sich ändert, ist die Hardware drumherum, nicht das System.",
    small: {
      tag: "Ein einfaches Projekt",
      title: "Hunderte Euro, nicht Tausende",
      points: [
        "STM32- und ESP32-Knoten - ein paar Euro pro Stück, eigene Firmware.",
        "Ein Rechner der Raspberry-Pi-Klasse als Server.",
        "Ein Sensor, ein Relais oder eine Pumpe braucht keinen eigenen Controller - der Knoten bedient ihn.",
        "Keine Lizenzgebühren: der Kern ist Open Source.",
      ],
    },
    big: {
      tag: "Eine Industrieanlage",
      title: "Derselbe Kern, mehr Kraft",
      points: [
        "Ein Server oder ein Industrie-PC - ohne Änderung der Architektur.",
        "Industrieausrüstung über ihre eigenen Schnittstellen: Modbus, potenzialfreie Kontakte, 4-20 mA über einen Knoten.",
        "Viele Prozesse und Hunderte Geräte auf einem Bus und in einer Historie.",
        "Rollen und Rechte für ein ganzes Team.",
      ],
    },
  },
  reliability: {
    eyebrow: "Zuverlässigkeit und Sicherheit",
    title: "Läuft vor Ort, unbeaufsichtigt",
    lead: "Ein Steuerungssystem wird an dem Tag beurteilt, an dem etwas schiefgeht.",
    items: [
      { status: "live", text: "Läuft ohne Internet: Regelkreise, Zeitpläne und Sicherheitsregeln laufen vor Ort; Cloud und KI helfen, sind aber keine Abhängigkeit.", to: "/architectures/standalone/#internet" },
      { status: "live", text: "Ein verbotener Zustand wird abgewiesen, bevor der Befehl die Hardware erreicht - weder ein Mensch noch eine KI kann eine Sicherheitsregel umgehen.", to: "/architectures/controller/#command" },
      { status: "live", text: "Historie und Protokolle merken sich jeden Wert, jeden Befehl und wer ihn gab.", to: "/docs/platform/logs/" },
      { status: "live", text: "Rollen und Rechte an jedem Objekt: Gast, Betrachter, Bediener, Administrator.", to: "/architectures/network-security/#rights" },
      { status: "live", text: "Alles läuft in Containern; ein Update behält die Daten, die Migrationen laufen von selbst.", to: "/architectures/standalone/#backups" },
      { status: "live", text: "System-Snapshots: die ganze Konfiguration gespeichert, heruntergeladen und wieder angewandt - mit vorheriger Kompatibilitätsprüfung.", to: "/docs/platform/configuration/service/database/" },
      { status: "live", text: "Eine Störung findet die richtige Person: per E-Mail, in Telegram oder über einen Webhook, nach Rolle und Uhrzeit; wer sich kümmert, sehen alle.", to: "/integrations/#notifications" },
      { status: "live", text: "Hilfe dort, wo die Frage entsteht: Ein „?“ auf jeder Seite erklärt sie und ihre Teile, in Ihrer Sprache und ohne Internet.", to: "/docs/platform/help/" },
    ],
    alt: "Eine Anlage, die von selbst weiterläuft: das Licht an, die Batterien laden, kein Kabel zur Außenwelt",
  },
  extend: {
    eyebrow: "Erweiterung",
    title: "Wächst mit Paketen, nicht mit Forks",
    lead: "Ein neues Gerät, ein neuer Bus oder Prozess ist ein Paket. Das Projekt einer Anlage wird auf dem Kern gebaut - der Kern bleibt derselbe und bekommt weiter Updates.",
    items: [
      { status: "live", text: "Ein Paket geht als ein Stück durch alle Schichten: das Modell, die Logik, die Oberfläche, die Dokumentation, die KI.", to: "/engineers/#package" },
      { status: "live", text: "Eine Bibliothek mit {n} Geräte- und Prozesspaketen - Energie, Heizung, Aquarien, die Knoten.", to: "/library/" },
      { status: "live", text: "Private Pakete auf dem Kern dürfen privat bleiben.", to: "/engineers/#repos" },
      { status: "live", text: "Eine ganze Anlage kann selbst Knoten eines größeren Systems sein - von außen über MCP und die API gesteuert, ihre Sicherheitsregeln vor Ort.", to: "/architectures/multisite/#agent" },
      { status: "live", text: "Der Kern ist Open Source unter der Apache-2.0-Lizenz - nutzen, ändern, verkaufen; die Hinweise behalten." },
    ],
    repo: "Der Kern auf GitHub",
    library: "Die Bibliothek",
  },
  simple: {
    eyebrow: "Komplexes, einfach",
    title: "Das Schwierige bleibt drinnen",
    lead: "Der Sinn der Plattform ist, dass eine komplexe Anlage für den Menschen, der sie führt, einfach aussieht.",
    cards: [
      { title: "Sechs Schichten, jede mit einer Aufgabe", text: "Ein neuer Bus berührt die Prozesse nicht; ein neuer Sensor berührt die Oberfläche nicht. Das hält ein komplexes System einfach.", to: "/platform/", more: "Die Plattform" },
      { title: "Eine Zahl für das Licht", text: "Wattstunden pro Tag statt neun Kanälen in Prozent - die Kurve jedes Kanals rechnet das System.", to: "/solutions/aquarium/", more: "Aquarien" },
      { title: "Ein Bildschirm für die Energie", text: "Sonne, Wind, Batterien, Netz und Preise auf einer Seite statt einem Dutzend Wechselrichter-Apps - und ein Monat, der die Hälfte kostete.", to: "/solutions/energy-costs/", more: "Energiekosten" },
    ],
  },
  cta: { title: "Sehen Sie es laufen", lead: "Die Demo ist das System selbst, mit simulierten Geräten.", demo: "Live-Demo öffnen", platform: "Wie es gebaut ist" },
};
