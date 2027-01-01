// The industries block in German (the Ukrainian one - uk.ts - is the original).
import type { IndustriesContent } from "./types";

export const de: IndustriesContent = {
  problem: "Die Aufgabe",
  does: "Was Rasbora tut",
  items: [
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
      title: "Wasser und Pumpstationen",
      problem: "Eine Pumpe, die trocken oder gegen ein geschlossenes Ventil läuft, ist in Minuten hin, und eine Station fällt oft erst auf, wenn kein Wasser mehr kommt.",
      does: [
        "Füllstände, Druck und Pumpenstrom ohne Unterbrechung - Trockenlauf und Blockieren sofort sichtbar",
        "Schutz im Knoten: Die Pumpe stoppt von selbst, auch ohne Verbindung",
        "Pumpen im Wechselbetrieb, gleichmäßiger Verschleiß",
        "Energie nach Tarif: Die Behälter werden in den günstigen Stunden gefüllt",
      ],
      links: [
        { label: "Der Knoten und seine Firmware", to: "/hardware/#node" },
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
  ],
  sourcesTitle: "Quellen",
};
