---
title: "Simulation und Service"
description: "Wie die Demo ohne Hardware läuft - die simulierten Knoten und die Physik - und die Besuche des Servicetechnikers, die sie spielt."
---

![Der Simulator](screen:simulator)

**Wozu?** Ein System wird gebaut und geprüft, bevor der erste Sensor gekauft
ist; ein Standort wird Knoten für Knoten auf die echte Hardware umgestellt; eine
Demo läuft für jeden, ohne dass etwas verdrahtet ist. All das ist dieselbe
Simulation.

## Wie es aufgebaut ist

- **Simulierte Knoten und Geräte.** Jeder Knoten der Demo ist **virtuell**: Seine
  Geräte werden gelesen und geschrieben wie echte (dieselben EdgeX-Profile,
  dieselben Befehle, dieselben Sicherheitsregeln), nur antwortet eine
  Simulation. Der Umschalter **physisch / simuliert** auf der Seite Knoten würde
  einen Knoten im laufenden Betrieb auf echte Hardware umstellen.
- **Simulationsprozesse** spielen die langsame Physik: ein Speicher, der sich
  erwärmt und abkühlt, eine Batterie, die lädt, die Wärme einer Wärmepumpe, die
  PV nach der Einstrahlung, ein Windrad nach dem Wind, das Wasser eines
  Aquariums, das sich verändert - jeweils ein Prozess seines Pakets (z. B.
  Planted Aquascape Simulation), im selben Takt wie die Steuerung.
- **Das Wetter folgt der Vorhersage**, also ist der Tag der echte Tag in der Mitte Deutschlands.
- **Historie.** Die Vergangenheit der Demo (Monate an Reihen, die Tage des
  Ledgers) ist einmal aus denselben Modellen erzeugt, sodass Diagramme und KI vom
  ersten Besuch an eine Historie haben.
- **Die Kennzeichen.** Wer die Simulation sehen darf (der Ingenieur, der
  Administrator), sieht den blauen Ton simulierter Zeilen und das Kennzeichen
  Simulation im Kopf; Eigentümer, Bediener und Servicetechniker sehen die Geräte
  wie echte.

![Die aufgeklappte Simulation des Planted Aquascape: die Werte des Modells, zuschaltbare Fehler, die Handgriffe eines Menschen](screen:simulator-tank)

## Die Servicebesuche

Ein eigener Prozess der Demo, **Service visits** (`demo-maintenance`), spielt den
Servicetechniker: Montags und donnerstags ab 09:00 besucht er jedes Aquarium -
die fälligen Wassertests, die Kalibrierung der Sonden, die UV-Lampe, die
Kartuschen, die CO2-Flasche und die Flaschen, die vor dem nächsten Besuch leer
wären. Er **handelt als** der Techniker (Prozesse -> seine Einstellungen ->
Handelt als): dessen Rechte, dessen Name an jedem Test und Befehl, den er
aufzeichnet - genau wie ein Mensch, der diese Arbeit macht. Manche Besuche kommen
einen Tag zu spät, manche Punkte warten auf den nächsten - wie im Leben.

**[Demo als Ingenieur öffnen - der Simulator](demo:?account=engineer#/simulator)**

![Was an einem Becken fällig ist: die Liste des Technikers](screen:aq-maintenance-list)
