---
title: "Heizung"
description: "Die Heizung der Demo: Wärmepumpen und Pufferspeicher in vier Gebäuden, jeder Raum mit seinem Sollwert, ein Planer verschiebt die Wärme in die billigen Stunden."
---

![Die Übersicht der Heizung](screen:heating-overview)

**Wozu?** Wärmepumpen sind die größten Verbraucher eines Standorts. "So, wie der
Installateur sie eingestellt hat", heizen sie in den teuersten Stunden und
starten alle auf einmal; nach Preisen, Wetter und Speichern gefahren, kosten sie
einen Teil davon - und die Räume merken nichts.

## Wie es aufgebaut ist

Ein Prozess **Heating control** (`heating-control`) pro Gebäude, jeder mit
denselben Blöcken - seinen Gruppen:

| Gebäude | Wärmepumpen | Pufferspeicher | Räume / Heizgeräte |
|---|---|---|---|
| Owner's house | 1 | 1 (Hauswirtschaftsraum) | 7 - Erd- und Obergeschoss |
| Office building | 4 | 2 (Technikraum) | 16 - Etage 1 und die zwölf Einheiten |
| Workshop | 5 | 3 (Technikraum) | 6 Infrarotstrahler in der Halle |
| Hangar | 3 | 2 (Technikraum) | 4 Wandheizer in der Halle |

- **Die Anlage** - die Wärmepumpen, eine nach der anderen gestartet, die mit den
  wenigsten Betriebsstunden zuerst;
- **der Speicher** - die Behälter mit niedrigster und höchster Temperatur und
  Volumen: die Wärme, von der ein Gebäude zehren kann;
- **die Verbraucher** - Gebläsekonvektor oder Heizgerät jedes Raums mit
  Nennleistung, Sollwert und Zeitplan; der eigene Zähler einer Einheit für die
  Rechnung des Mieters.

Jeder ist verknüpft mit **Grid Connection** (die Preise), **Weather Node** (die
Außenluft - Heizen, Kühlen oder automatisch danach), **Energy Ledger** (sein
Signal: teuer - die Speicher tragen die Räume; billig oder ein Sonnenüberschuss -
mehr speichern) und dem **Heating Planner** (`heating-planner`) - einer für alle
vier Gebäude: der Plan der nächsten Stunden Schritt für Schritt nach seiner
Strategie (geringste Kosten, schonend, Komfort, die Sonne - oder jedes Mal die
billigste davon).

## Was es zeigt

- **Heating -> House / Office building / Workshop / Hangar** - die Szene: die
  Außenluft, die Wärmepumpen, die Speicher, die Räume und die Wärmeflüsse; ein
  Block öffnet seine Details und Diagramme.
- **Heating -> Plan** - der Plan des Planers und was er gegenüber der einfachen
  Bandregelung spart.
- **Premises -> ein Gebäude -> Heating** - dasselbe System von der Seite des
  Gebäudes, neben seinen Räumen.

## Was man ändert

Sollwert und Zeitplan eines Raums, die Priorität einer Wärmepumpe, das Band der
Speicher, der Modus - in den **Einstellungen** des Prozesses des Gebäudes
(Prozesse -> seine Heizung -> die Schaltfläche Prozesseinstellungen); die
Strategie - beim Planer. Eine Tagesnotiz "Raum geschlossen" senkt einen Raum für
den Tag ab. Die KI kann den Heizplan des Tages nach Zeitplan erstellen (KI -> der
Kalender).

Mehr zum Modul - [Heizung](/de/docs/modules/heating/).

**[Demo als Heizungsbetreiber öffnen](demo:?account=heating#/dashboard?at=Heating)**
