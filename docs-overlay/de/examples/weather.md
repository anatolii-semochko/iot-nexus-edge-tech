---
title: "Wetter"
description: "Die Wetterstation der Demo - ihre Sensoren, die Vorhersage für ihren Ort und die Systeme, die sie lesen."
---

![Die Wetterstation](screen:weather)

**Wozu?** Sonne, Wind und Kälte entscheiden, was das Energiefeld liefert und was
die Heizung braucht. Eine Station, die alle Systeme lesen, statt eines Sensors
pro System.

## Wie es aufgebaut ist

Der Prozess **Weather Node** (`weather-control`) auf seinem Knoten mit acht
Geräten - Temperatur, Luftfeuchte, Luftdruck, Windgeschwindigkeit, Regen,
Helligkeit, Einstrahlung, ein Heartbeat. Die **Vorhersage** - drei Tage für
Schilda, den Ort aus dem alten Buch, mit dem echten Wetter aus der Mitte
Deutschlands (51,31 N, 9,48 E), stündlich aktualisiert; die **Zonen** des Lichts
(dunkel, Dämmerung, bedeckt, mittel, sonnig, sehr sonnig - jede mit Schwelle und
Farbe). In der Demo sind die Sensoren simuliert und **folgen der Vorhersage**
alle fünf Minuten, sodass der Tag des Standorts wie der echte Tag in der Mitte Deutschlands
aussieht.

Wer sie liest: das **Energy Field** (Einstrahlung und Wind - die Erzeugung), der
**Energy Ledger** (die Vorhersage - der Tagesplan), jedes **Heating control**
(die Außenluft - Heizen oder Kühlen) und der Planer, die KI (ihr
Wetterwerkzeug).

## Was es zeigt

Der Avatar **Weather** auf der obersten Ebene des Dashboards und **Premises ->
Energy Field -> Weather**: jetzt, die nächsten Stunden, die drei Tage, das
Anemometer, das sich mit dem Wind dreht.

![Die nächsten 24 Stunden und die kommenden Tage](screen:weather-forecast)

## Was man ändert

Die **Einstellungen** des Prozesses (Prozesse -> Weather Node -> die Schaltfläche
Prozesseinstellungen): Ort und Koordinaten, die Tage, die Aktualisierung, die
Zonen des Lichts; an einem echten Standort - seine Geräte statt der Simulation.

Mehr zum Modul - [Wetter](/de/docs/modules/weather/).

**[Demo öffnen - das Wetter](demo:?account=owner#/dashboard?at=Weather)**

![Die Einstellungen: Ort, Prognose, Lichtzonen](screen:config-weather)
