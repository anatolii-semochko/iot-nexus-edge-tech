import type { IntegrationsContent } from "./types";

export const de: IntegrationsContent = {
  title: "Integrationen und KI",
  description:
    "Wie Nexus Edge eine Anlage mit der Welt ringsum verbindet: Wetter und Energiepreise, die eigenen Systeme des Betriebs, ein Dashboard für jede Rolle, ein KI-Assistent von der Installation bis zur Wartung und MCP für jeden KI-Agenten.",
  eyebrow: "Integrationen und KI",
  slogan: "Die Anlage, die Welt ringsum und die KI. Ein Steuerungssystem.",
  lead: "Eine Anlage läuft nicht im luftleeren Raum: Wetter, Preise, Konten, Menschen und ihre Rollen entscheiden, was die Ausrüstung tun soll. Nexus Edge holt sie in dasselbe System, in dem die Geräte sind. Jede Aussage unten ist markiert: umgesetzt, möglich oder geplant.",
  status: { live: "Umgesetzt", possible: "Möglich", planned: "Geplant" },
  services: {
    eyebrow: "Externe Dienste",
    title: "Die Welt um die Anlage, einmal gelesen für jedes System",
    lead: "Eine externe Quelle kommt über dasselbe Gateway wie ein Gerät: einmal gelesen, in der Historie gespeichert, für jeden Prozess, jeden Bildschirm und die KI da.",
    items: [
      { status: "live", text: "Wettervorhersage (Open-Meteo) - für die Heizung, den Energieplan, das Licht und die KI." },
      { status: "live", text: "Energiepreise: der Day-Ahead-Markt (Energy-Charts, aWATTar als Ausweich), Tarifzonen nach Uhrzeit, ein fester oder Marktpreis für den Verkauf." },
      { status: "live", text: "Die Wetterstation draußen - Lichtzonen, Temperatur, Wind - geteilt von den Aquarien, dem Energiefeld und der Heizung." },
      { status: "possible", text: "Wechselkurse, Preise und Tarife für Waren und Dienste, externe Kalender - jede HTTP- / REST-Quelle als Paket." },
    ],
    alt: "Ein Nexus-Edge-Schrank in der Mitte, ringsum Wetter, Preise, ein Bildschirm, ein Telefon und die Konten, darüber das KI-Zeichen - und dahinter ein größeres System, das ihn von außen steuert",
  },
  systems: {
    eyebrow: "Ihre anderen Systeme",
    title: "Spricht mit dem Betrieb, nicht nur mit der Ausrüstung",
    lead: "Energie und Geld, Alarme und Berichte - die Daten einer Anlage nützen weit über ihre Leitwarte hinaus.",
    items: [
      { status: "live", text: "Das Energie- und Geldjournal: ein Eintrag pro Tag, die Ersparnis für einen Tag, einen Monat, ein Jahr und die Kosten nach Konto - privat, geschäftlich, was an Mieter weiterberechnet wird." },
      { status: "live", text: "Alarme und Meldungen nach Stufe und Gruppe - wer was bekommt, mit Ton und den LEDs am Knoten eines Bedieners." },
      { status: "live", text: "Die REST-API hinter der Oberfläche - jede Aktion mit denselben Rechten wie ein Mensch." },
      { status: "possible", text: "Export in Buchhaltungs- und Berichtssysteme - als Dateien oder geplant." },
      { status: "planned", text: "Eine öffentliche, dokumentierte API und Webhooks, um die Anlage von außen zu steuern; Meldungen per E-Mail und Messenger." },
    ],
  },
  external: {
    eyebrow: "Von außen gesteuert",
    title: "Eine ganze Anlage als ein intelligenter Knoten",
    lead: "Nexus Edge muss nicht die Spitze des Systems sein. Eine Anlage mit eigener Steuerung, Sicherheit und Historie kann selbst Knoten eines größeren Systems sein - einer Gruppe von Anlagen, des SCADA oder ERP eines Unternehmens, eines KI-Agenten -, nimmt Befehle von oben an und hält dabei ihre eigenen Regeln.",
    items: [
      { status: "live", text: "MCP: Ein externer KI-Agent liest die Anlage und schlägt Änderungen vor oder wendet sie an - Konfiguration, Befehle, Installation - mit der Zugriffsstufe, die die Anlage ihm gegeben hat." },
      { status: "live", text: "Die REST-API: dieselben Aktionen wie die Oberfläche, mit den Rechten eines Benutzers." },
      { status: "live", text: "Die Sicherheitsregeln bleiben lokal: ein externer Befehl, der eine verletzen würde, wird vor Ort abgewiesen - egal, wer ihn sendet." },
      { status: "live", text: "Werte nach oben an ein SCADA, ein MES oder einen Unified Namespace - als Modbus-TCP-Server, Sparkplug-B-Edge-Node und OPC-UA-Server; ein Schreibzugriff von außen ist der Befehl einer Person." },
      { status: "planned", text: "Eine öffentliche, versionierte API für Systeme über vielen Anlagen." },
    ],
  },
  people: {
    eyebrow: "Menschen",
    title: "Ein System, eine eigene Sicht für jede Rolle",
    lead: "Besitzer, Bediener, Techniker und Gast sehen dieselben Daten - jeder sieht und ändert nur, was seine Rolle erlaubt.",
    items: [
      { status: "live", text: "Ein Dashboard pro Rolle - Paneele, Karten, die Bildschirme jedes Pakets." },
      { status: "live", text: "Rechte an jedem Objekt: Gast, Betrachter, Bediener, Administrator - und die Gruppen." },
      { status: "live", text: "Vier Oberflächensprachen; die Historie merkt sich, wer was getan hat." },
      { status: "live", text: "Die Benachrichtigungszentrale: neue Meldungen, aktive Warnungen und Fehler - und das Objekt, um das es geht." },
    ],
    more: "Rollen im Handbuch",
  },
  ai: {
    eyebrow: "Der KI-Assistent",
    title: "Von der Installation bis zur täglichen Wartung",
    lead: "Der Assistent liest dasselbe System, das der Bediener sieht, und arbeitet mit denselben Werkzeugen - so lässt sich jeder Schritt prüfen, annehmen oder ablehnen.",
    stages: [
      { tag: "01 / Installieren", title: "Baut die Anlage auf", text: "Schlägt Knoten, Geräte und Prozesse aus der Bibliothek zur Installation vor - der Mensch nimmt an." },
      { tag: "02 / Einrichten", title: "Stellt sie ein", text: "Liest die Einstellungen eines Pakets und seine Dokumentation, schlägt Änderungen mit Begründung vor - den Lichtplan, den Heizplan, die Grenzen." },
      { tag: "03 / Steuern", title: "Führt sie", text: "Schlägt Befehle vor - einen Modus, einen Sollwert, einen Wassertest - innerhalb von Sicherheitsregeln, die nichts umgehen kann." },
      { tag: "04 / Warten", title: "Pflegt sie", text: "Tagesnotizen, Anomalien bei Energie und Geld, die Protokolle rund um ein Ereignis, ähnliche Tage - und geplante Arbeiten aus seinem eigenen Kalender mit Bericht." },
    ],
    limits: [
      { status: "live", text: "Zugriffsstufen pro Assistenten-Instanz - Off, Confirm oder Auto - für Lesen, Einrichten, Steuern und Installieren." },
      { status: "live", text: "Modelle: OpenAI, Anthropic oder ein lokaler OpenAI-kompatibler Server (Ollama, LM Studio, vLLM) - dann bleiben die Daten vor Ort." },
      { status: "live", text: "Token-Grenzen pro Verbindung und pro Person und Tag; der Schlüssel wird verschlüsselt gespeichert und nie angezeigt." },
      { status: "live", text: "Bildanalyse: eine Kamera sendet ein Bild, die KI beschreibt es und findet die Zielobjekte - das Ergebnis geht an ein Gerät zurück." },
    ],
    more: "Der KI-Assistent im Handbuch",
    alt: "Das KI-Zeichen über einem Nexus-Edge-Schrank, feine Strahlen von jedem Gerät dorthin",
  },
  mcp: {
    eyebrow: "MCP",
    title: "Jeder KI-Agent, dieselben Grenzen",
    text: "Die Werkzeuge des Assistenten stehen jedem MCP-Client offen - Claude Code und anderen Agenten - über Streamable HTTP. Ein externer Agent arbeitet als eine der Assistenten-Instanzen der Anlage: dieselben Zugriffsstufen, dieselben Vorschläge, dieselbe Historie.",
    points: [
      "Ein Bearer-Token, in der Oberfläche erstellt, einmal angezeigt, als Hash gespeichert.",
      "Vorschläge warten auf das Annehmen eines Menschen - oder werden sofort angewandt, wo die Stufe Auto ist.",
      "Dieselben Werkzeuge wie der eingebaute Assistent: die Übersicht, die Historie, die Pläne, die Dokumentation.",
    ],
    more: "Verbindungen und MCP",
  },
  cta: { title: "Sehen Sie es laufen", lead: "Die Demo ist das System selbst, mit simulierten Geräten - samt KI-Assistent.", demo: "Live-Demo öffnen", capabilities: "Fähigkeiten" },
};
