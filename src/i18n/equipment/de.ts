import type { EquipmentContent } from "./types";

export const de: EquipmentContent = {
  title: "Ein System für Ihre Ausrüstung",
  description:
    "Nexus Edge für die Ausrüstung eines Unternehmens: neue Steuerung für alte Maschinen statt neuer Maschinen, Upgrades für laufende, Adapter für unpassende, ein System über verstreuten - oder eine integrierte Anlage von Grund auf.",
  eyebrow: "Ihre Ausrüstung",
  slogan: "Alte Maschinen und neue. Einfache Anlagen und komplexe. Ein Steuerungssystem.",
  lead: "Eine Presse ohne Automatik, ein Kompressor mit Zeitschaltuhr, eine Linie, in der jede Maschine ihren eigenen Controller hat und niemand das Ganze sieht. Sie zu ersetzen ist die teure Antwort. Ihnen ein Steuerungssystem zu geben, meist die bessere.",
  status: { live: "Läuft", possible: "Möglich", planned: "Geplant" },
  kinds: {
    eyebrow: "Was wir tun",
    title: "Fünf Arten von Arbeit",
    cards: [
      { tag: "01 / Modernisieren", title: "Steuerung für Maschinen, die keine haben", text: "Sensoren, Antriebe und Relais an einer Maschine, die von Hand oder per Schalter läuft - und sie kommt in ein System mit Zeitplänen, Schutzfunktionen und Historie." },
      { tag: "02 / Aufrüsten", title: "Mehr aus Maschinen, die laufen", text: "Eine Maschine mit einfachem Controller behält ihn; das System ergänzt, was fehlt - einen Zeitplan nach Preisen oder Wetter, Fernsteuerung, Alarme, Energieerfassung." },
      { tag: "03 / Anpassen", title: "Die, die nicht passt", text: "Eine andere Schnittstelle, ein geschlossenes Protokoll, ein ungewöhnliches Signal - ein Adapterknoten übersetzt es, oder die Maschine bekommt ihre eigene Steuerung auf unserem Knoten." },
      { tag: "04 / Vereinen", title: "Ein System über vielen", text: "Getrennte Controller, getrennte Apps, getrennte Systeme - an einem Ort zusammengeführt, wo sie Daten teilen und zusammen handeln." },
      { tag: "05 / Bauen", title: "Eine integrierte Anlage von Grund auf", text: "Eine neue Werkstatt, ein Gewächshaus, eine Farm oder eine Energieanlage, vom ersten Plan an als ein System entworfen." },
    ],
  },
  choice: {
    eyebrow: "Die Wahl",
    title: "Neu kaufen - oder der alten eine neue Steuerung geben",
    lead: "Eine laufende Maschine ist mechanisch oft in Ordnung; was ihr fehlt, ist die Steuerung. Und die ist der günstigere Teil.",
    head: { what: "", buy: "Neue Ausrüstung", ours: "Modernisierung mit Nexus Edge" },
    rows: [
      { what: "Investition", buy: "Die ganze Maschine", ours: "Sensoren, Knoten und die Arbeit - meist ein Bruchteil" },
      { what: "Lieferzeit", buy: "Wochen bis Monate", ours: "Tage bis Wochen, Teile ab Lager" },
      { what: "Stillstand", buy: "Abbau, Aufbau, Inbetriebnahme", ours: "Stunden pro Maschine; das System wird vorher am digitalen Zwilling getestet" },
      { what: "Was bleibt", buy: "Nichts - die alte wird verschrottet", ours: "Die Maschine, ihr Fundament, die Erfahrung der Bediener" },
      { what: "Was Sie bekommen", buy: "Eine neue Maschine mit eigenem geschlossenem Controller", ours: "Ihre Maschinen in einem System: Zeitpläne, Schutz, Historie, die KI" },
    ],
  },
  example: {
    eyebrow: "Eine Beispielrechnung",
    title: "Ein 15-kW-Schraubenkompressor",
    lead: "Eine Illustration, kein Kundenfall: die Teile, um einem alten Kompressor volle Steuerung zu geben - Druck, Temperatur, Strom, Vibration, Betriebsstunden, ein Zeitplan und Schutzfunktionen.",
    head: { part: "Teil", price: "Ca.-Preis" },
    rows: [
      { part: "Drucktransmitter 0-16 bar, 4-20 mA", price: "40-80 €" },
      { part: "Zwei Temperatursensoren (Öl, Luft)", price: "20-40 €" },
      { part: "Stromwandler für den Motor", price: "25-50 €" },
      { part: "Vibrationssensor", price: "30-120 €" },
      { part: "STM32-Knoten mit CAN, Relaisausgänge", price: "30-60 €" },
      { part: "Gehäuse, Verdrahtung, Klemmen", price: "60-120 €" },
      { part: "Server der Raspberry-Pi-Klasse (einer für die ganze Anlage)", price: "120-200 €" },
    ],
    total: { part: "Teile", price: "≈ 325-670 €" },
    compare: "Ein neuer 15-kW-Schraubenkompressor: etwa 8 000-15 000 €.",
    note: "Preise ungefähr, 2026, ohne Arbeit und Elektriker; es geht um die Größenordnung.",
  },
  machines: {
    eyebrow: "Was sich modernisieren lässt",
    title: "Ausrüstung, die mehr wert ist als ihr Controller",
    chips: ["Pressen", "Kompressoren", "Werkzeugmaschinen", "Trockner", "Pumpstationen", "Heizräume", "Wärmepumpen", "Lüftung", "Gewächshäuser", "Landtechnik", "Aquarien und Aquakultur", "Solar und Speicher"],
  },
  how: {
    eyebrow: "Wie es funktioniert",
    title: "Vom Sensor an der Maschine zu einem System",
    lead: "Die Maschine bleibt, wie sie ist. Um sie herum - was das System braucht, um sie zu sehen und zu steuern.",
    chain: [
      { title: "Sensoren und Aktoren", text: "Temperatur, Druck, Strom, Vibration, Füllstand; Antriebe, Relais, Ventile." },
      { title: "Ein Knoten", text: "Ein günstiger STM32- oder ESP32-Knoten mit unserer Firmware - oder die eigene Schnittstelle der Maschine, etwa Modbus." },
      { title: "Ein System", text: "Nexus Edge vor Ort: das Modell jeder Maschine, ihre Prozesse, ihr Bildschirm." },
    ],
    gets: [
      { status: "live", text: "Zeitpläne und Regelkreise - nach Uhrzeit, Preisen, Wetter, dem Zustand einer anderen Maschine." },
      { status: "live", text: "Schutz: Ein verbotener Zustand wird abgewiesen, bevor er die Maschine erreicht." },
      { status: "live", text: "Historie, Alarme nach Stufe und Gruppe, jeder Befehl mit seinem Urheber." },
      { status: "live", text: "Energie und Geld: was jede Maschine verbraucht hat und was es kostete." },
      { status: "live", text: "Der KI-Assistent - liest die Maschinen und schlägt Änderungen in den Rechten vor, die Sie ihm gegeben haben." },
      { status: "possible", text: "Betriebsstundenzähler und zustandsbasierte Wartung - Trends von Vibration, Temperatur und Strom." },
    ],
  },
  project: {
    eyebrow: "Wie ein Projekt läuft",
    title: "Vier Schritte, der erste vor jeder Hardware",
    steps: [
      { title: "Bestandsaufnahme", text: "Die Ausrüstung, die Prozesse, was gemessen wird und was nicht, was sich ändern soll." },
      { title: "Simulation", text: "Die Anlage wird als digitaler Zwilling gebaut - jede Maschine simuliert - und die Steuerung getestet, bevor etwas verdrahtet ist." },
      { title: "Installation", text: "Knoten und Sensoren werden Maschine für Maschine montiert, jede live von simuliert auf echt umgeschaltet." },
      { title: "Service und Ausbau", text: "Das System wird gewartet und erweitert: eine neue Maschine, ein neuer Prozess, ein neuer Bericht - als Pakete." },
    ],
    power: "Arbeiten unter Netzspannung an 230- / 400-V-Ausrüstung erfolgen zusammen mit einem zugelassenen Elektriker vor Ort; wir bringen das System, die Knoten und die Steuerung.",
  },
  proof: {
    eyebrow: "Läuft bereits",
    title: "Derselbe Kern, in der Live-Demo",
    cards: [
      { title: "Energie", text: "Sonne, Wind, Batterien und Netz nach Preisen - ein Monat, der die Hälfte kostete.", to: "/solutions/energy-costs/" },
      { title: "Heizung", text: "Wärmepumpen und Speicher für ein Haus und ein Büro, nach Wetter und Tarifen.", to: "/docs/modules/heating/" },
      { title: "Aquarien", text: "Licht nach Wh pro Tag, CO2 nach pH, Dosierung - ein Aquarium, das monatelang läuft.", to: "/solutions/aquarium/" },
      { title: "Langsame Prozesse", text: "Bienenstöcke, vertikale Farmen, Lackierlinien - wo sich das Ergebnis erst Wochen später zeigt.", to: "/solutions/slow-processes/" },
    ],
  },
  cta: { title: "Erzählen Sie uns von Ihrer Ausrüstung", lead: "Was läuft, was fehlt, was sich ändern soll - das erste Gespräch kostet nichts.", contact: "E-Mail schreiben", linkedin: "LinkedIn", author: "Über den Autor" },
  alt: "Eine alte Presse mit neuen Sensoren und einem kleinen Knoten an der Seite, ein feiner Strahl von ihm zu einem Nexus-Edge-Schrank",
};
