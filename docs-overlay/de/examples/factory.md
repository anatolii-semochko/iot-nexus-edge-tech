---
title: "Fabrik"
description: "Die Metallbearbeitung der Demo: Aluminiumteile vom Stangenmaterial bis zur Palette - Säge, CNC, Eloxallinie mit Kran, Ofen, Qualitätsprüfung - mit den Menschen, der Chemie und der Energie in einem Plan."
---

![Der Plan der Metallbearbeitung: Lager, Säge, CNC, Eloxallinie mit Kran, Ofen, Verpackung, Versorgung und Chemie](screen:factory-shop)

**Wozu.** Ein kleiner Betrieb verliert seine Stunden zwischen den Maschinen,
nicht in ihnen: Teile warten auf ein Bad, der Ofen wird umsonst geöffnet, das
Konzentrat einen Tag zu spät bestellt, Menschen laufen einer Zahl hinterher.
Hier ist die Halle ein Plan mit allen Zahlen darauf, die Automatik wartet dort
auf die Menschen, wo sie handeln müssen, und jede Charge lässt sich bis zum Bad
und zur Minute zurückverfolgen.

## Wie es aufgebaut ist

Der Betrieb fertigt Aluminiumteile vom Stangenmaterial bis zur Palette: Die
Rohteile werden gesägt, auf zwei CNC-Maschinen bearbeitet, auf einer Linie mit
acht Bädern und automatischem Kran eloxiert, im Ofen getrocknet, geprüft und
verpackt. Seine Prozesse, jeder ein Paket der Plattform mit eigenen
Einstellungen:

| Prozess | Was er führt |
|---|---|
| Machining (`machining`) | die Säge, die zwei CNC-Maschinen, die Aufträge und ihre Programme, das Stangenlager |
| Anodizing line (`anodizing-line`) | die acht Bäder nach Rezept, den Kran, den Gleichrichter |
| Drying oven (`drying-oven`) | die Temperatur der Kammer, ihre Tür, die Beladungen |
| QC and packing (`quality-control`) | die Prüfung der Schicht, den Gutanteil, die Packstücke |
| Chemistry and wastewater (`chem-wastewater`) | die Konzentrate, das Dosieren der Bäder, die Abwasserbehandlung |
| Shop utilities (`shop-utilities`) | den Kompressor, den Kühler, das VE-Wasser |
| Metal shop (`metal-shop`) | den Betrieb als Ganzes: seinen Strom zum Netzpreis, die Chargen in Arbeit, die OEE |

Drei Menschen arbeiten darin - der CNC-Bediener, der Linienwerker mit seinem
Transportwagen und der Packer. Die Automatik wartet auf sie: Der Kran nimmt
einen Warenträger erst, wenn seine Teile hängen, ein CNC-Zyklus startet erst,
wenn das Rohteil gespannt ist, der Ofen öffnet nur zum Be- oder Entladen.
Jeder Schritt wird mit dem grünen Knopf am Bedienpult der Einheit
abgeschlossen; der rote hält sie an.

## Was es zeigt

**Factory -> Metal shop** ist die Halle selbst: acht Räume in der Reihenfolge,
in der die Teile laufen, die wichtigsten Zahlen jeder Zone als Anzeigen auf dem
Boden - die Rohteile an der CNC, die Temperaturen der Bäder und des Ofens, die
Druckluft, das Stangenlager, die Chemie und das Abwasser. Die Bilder bewegen
sich mit dem Betrieb: Der Kran trägt die Warenträger, die Säge schneidet, die
Ofentür öffnet sich, wenn der Werker kommt. Eine Zone öffnet ihr Fenster:

![Das Fenster der Eloxallinie: die Temperatur jedes Bads und der Warenträger darin mit seinem Timer, der Gleichrichter, die Schicht, Warenträger, Teile und kWh des Tages](screen:factory-line)

- **die Eloxallinie** - die acht Bäder (Entfetten, Spülen, Beizen, Spülen,
  Eloxieren, Spülen, Färben, Verdichten) mit ihren Temperaturen und dem
  Warenträger in jedem mit dem Timer seines Schritts; Strom, Spannung und
  Dichte des Gleichrichters, die aus den Amperestunden berechnete Schicht;

![Das Fenster der CNC-Bearbeitung: Zustand, Programm, Auftrag und Zyklus jeder Maschine, die Standzeit des Werkzeugs, die OEE](screen:factory-cnc)

- **die CNC-Bearbeitung** - der Zustand jeder Maschine (läuft, Rüsten, wartet,
  Werkzeugwechsel), ihr Programm und Auftrag, der Zyklus und die verbleibende
  Standzeit des Werkzeugs, die OEE des Tages; die Säge schneidet für die
  Maschine mit den wenigsten Rohteilen;

![Das Fenster von Chemie und Abwasser: die Füllstände der Konzentrate und ihre Resttage, das Dosieren, die Abwasserbehandlung](screen:factory-chem)

- **Chemie und Abwasser** - der Füllstand jedes Konzentrats, seine Liter pro
  Tag und die Tage, die es reicht; das Dosieren der Bäder zurück in ihr Band;
  der Überlauf der Spülen, der pH der Neutralisation, die Kammerfilterpresse,
  die Einleitung.

Die Zusammenfassung über dem Plan öffnet die **Analyse** des Betriebs: die
Aufträge und ihr Terminrisiko, die OEE aufgeschlüsselt nach jeder Maschine,
der Linie und dem Ofen, der Tag jeder Einheit und jedes Menschen (arbeitet,
läuft, wartet), die fällige Wartung, der Verbrauch in kWh und Euro, das
Ereignisprotokoll und die **Rückverfolgbarkeit** - der ganze Weg einer Charge
vom Material bis zur Palette.

Der Betrieb ist einer der Verbraucher des Standorts: Sein Zähler geht in die
Energiebilanz ein, das Panel zeigt die 15-Minuten-Spitze des Tages so, wie
das Netz sie abrechnet, und die Linie heizt ihre Bäder in den günstigen
Stunden an die Oberkante ihres Bands und fährt in den teuren an der
Unterkante.

Auf einem quer gehaltenen Smartphone passt der Plan auf den Bildschirm - siehe
[Die Demo auf dem Smartphone](../phone/).

## Was man ändert

Aufträge, Materialien und Schicht - in den Einstellungen von **Machining**;
das Rezept (das Bad und die Minuten jedes Schritts) und die Geschwindigkeiten
der Linie - in denen der **Anodizing line**; die Konzentrate, die Dosierbänder
und der pH des Abwassers - in denen von **Chemistry and wastewater** (Prozesse
-> der Prozess -> die Schaltfläche Prozesseinstellungen). Der KI-Assistent kennt
den ganzen Betrieb - fragen Sie ihn nach dem Schichtbericht, dem Weg einer
Charge oder dem Grund einer Warnung. Die Demo lässt den Betrieb rund um die
Uhr und beschleunigt laufen (CNC-Zyklen von 15 bis 40 s, Bäder von 35 s,
Spülen von 15 s), damit Besucher die Bewegung sehen; die eigenen
Standardwerte der Prozesse sind die Zeiten eines echten Betriebs.

Warum ein Betrieb so automatisiert wird und was es wert ist - der Bereich
[Fabrik](/de/solutions/factory/); das Modul im Handbuch -
[Fabrik](/de/docs/modules/factory/).

**[Die Demo öffnen - die Metallbearbeitung](demo:?account=owner#/dashboard?at=Factory)**
