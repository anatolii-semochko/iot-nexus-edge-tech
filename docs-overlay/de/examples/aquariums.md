---
title: "Aquarien"
description: "Die drei Aquarien der Demo - ein Pflanzenaquarium mit allen Modulen, ein ruhiges Becken und ein Cichlidenbecken: Licht, CO2, Dosierung, Wasser, Technik, Wartung."
---

![Ein Aquarium](screen:aquarium)

**Wozu?** Ein lebendes System verzeiht keinen Ausfall - ein paar Stunden mit
festsitzendem Heizer oder ohne Sauerstoff, und der Verlust ist nicht
wiedergutzumachen -, und die Pflege von Hand kostet Stunden pro Woche. Hier
läuft das Becken monatelang selbst und sagt dem Menschen vorher, was es braucht.

## Wie es aufgebaut ist

Ein Aquarium ist ein **Knotenbaum**: die Steuerung des Beckens und die Module
daran, jedes mit seinem eigenen Prozess ([das Aquarium-Paket](https://github.com/anatolii-semochko/iot-nexus-edge-aquarium), auf
demselben Kern gebaut):

| Becken | Seine Prozesse |
|---|---|
| Planted Aquascape | Control, Light, CO2, Dosing, Water Quality, Simulation, die Simulation des Lichts |
| Calm Tank | Control, Simulation |
| Cichlid Tank | Control, Light, Simulation, die Simulation des Lichts |

- **Control** - das Becken selbst: seine Biologie (die Fische und Pflanzen darin),
  die Technik (Heizer, Filter, Strömung, UV), sicheres Versagen - ein Ausgang, der
  schaden könnte, schließt von selbst;
- **Light** - die Kanäle der Leuchte nach Tag, Woche, Monat und Jahr, gehalten auf
  einem Ziel an Wh pro Tag (die Pflanzen bekommen dasselbe Licht, wie immer die
  Jahreszeit es formt);
- **CO2** - nach pH und KH, der Füllstand der Flasche;
- **Dosing** - die Dünger nach Plan, die Füllstände der Flaschen Monate im Voraus;
- **Water Quality** - die Sonden (Temperatur, pH, Leitfähigkeit...), ihre
  Kalibrierung, die manuellen Tests.

## Ein Tag des Pflanzenaquariums

**Das Licht.** Die Leuchte folgt einem Tagesprofil - den Kurven ihrer Kanäle
über den Tag - und hält ein Ziel in Wh pro Tag; so bekommen die Pflanzen in
einem kurzen Winterprofil dasselbe Licht wie in einem langen Sommerprofil. Die
Profile liegen unter **Service -> Main Light** des Aquariums: das
Standardprofil, ein Demo-Tag, eine Siesta (das Licht mittags gedimmt, gegen
Algen), ein Sommer- und ein Wintertag, jedes mit seiner Höchstleistung und
seinen Wh insgesamt; Woche, Monat und Jahr bestimmen, welches Profil wann
läuft.

![Die Tagesprofile von Main Light: jedes mit Vorschau, Höchstleistung und Wh pro Tag](screen:aq-light-day)

Ein Profil entsteht aus zwei Editoren. Die **Spektralvorlage** legt die
Mischung der sieben Kanäle der Leuchte fest - zwei Pflanzenkanäle, Kalt- und
Warmweiß, Rot, Grün und Blau -, jeden mit eigener Leistung in Watt; so ist
„ein sonniger Tag“ oder „ein Sonnenuntergang“ eine Farbe, nicht nur eine
Helligkeit. Die **Leistungskurve** zeichnet, wie die gesamte Leistung über die
24 Stunden verläuft - ihr Raster, roh oder geglättet, das Ansteigen am Morgen
und das Abklingen am Abend - und spielt sie vor dem Speichern als Test auf der
Leuchte ab; die Summe in Wh wird beim Zeichnen mitgerechnet.

![Der Editor der Spektralvorlage: die sieben Kanäle der Vorlage „Sunny Day“, jeder mit seiner Leistung](screen:aq-light-spectrum-edit)

![Der Editor der Leistungskurve: die Kurve „Summer Day“ über 24 Stunden, Raster und Glättung, der Test und die Summe in Wh](screen:aq-light-curves-edit)

**Das Wasser und die Dünger.** Das Frischwasser wird jeden Tag in kleinen
Portionen gewechselt - hier 10 % des Volumens, auf vier Portionen verteilt -
und nur, wenn die Zuleitung Druck hat; eine Portion, die länger dauert als
erwartet, wird gestoppt. Die fünf Dünger - N, P, K, Fe und Mikro - werden in
Millilitern pro Tag dosiert, ein Kanal nach dem anderen mit einer Pause
dazwischen, und der Füllstand jeder Flasche sagt, wie viele Tage sie reicht.

![Der Reiter Dosing: der tägliche Wasserwechsel, seine Portionen und sein Druck; die fünf Dünger in ml pro Tag und wie lange eine Flasche reicht](screen:aq-service-dosing)

**Was geschehen ist.** Die **History** des Aquariums legt jeden Fühler und jedes
Gerät auf eine Zeitachse: Temperatur, O2, pH, Durchfluss, die Kartuschen der
Filter und die CO2-Flasche oben, darunter, wann Heizer, Kompressor, CO2, UV
und jede Dosierpumpe liefen - ein Abfall des pH steht so neben dem CO2, das ihn
verursacht hat.

![Die History: die Fühler als Kurven, die Arbeit der Geräte als Balken auf derselben Zeitachse](screen:aq-history-parameters)

**Was fällig ist.** Die Wartungsliste auf der Karte des Aquariums zählt bis zu
jeder Arbeit herunter - dem Wasserwechsel, jeder Filterkartusche nach den
Litern, die ihr bleiben, der CO2-Flasche nach ihrem Druck, den
Düngerflaschen: grün, solange Zeit ist, gelb, wenn es fällig ist.

![Die Wartungsliste: der Wasserwechsel heute, die Filterkartuschen in Litern und Tagen, die CO2-Flasche](screen:aq-maintenance-list)

## Was es zeigt

**Aquariums -> ein Becken**: die Szene des Beckens live (das Wasser, die Fische,
das Licht, die Technik); der Block eines Moduls öffnet sein Panel, seine
Historie und Diagramme; die Wartungsliste - was fällig ist, wann, was zu kaufen
ist.

## Was man ändert

Programme und Ziel des Lichts, das pH-Band für CO2, den Dosierplan, die Grenzen
der Technik - im **Service**-Fenster des Beckens (Dashboard -> das Becken ->
Service: Control, Devices, Main Light, Dosing, Calibration, Profile, Settings);
einen Wassertest oder eine Kalibrierung - ebenfalls dort. Die Rolle des
Aquarianers steuert die Becken und sonst nichts.

Mehr zum Modul - [Aquarium](/de/docs/modules/aquarium/).

**[Demo öffnen - die Aquarien](demo:?account=owner#/dashboard?at=Aquariums)**
