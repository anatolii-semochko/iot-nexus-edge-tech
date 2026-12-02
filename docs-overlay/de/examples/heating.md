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
| Office building | 6 | 2 (Technikraum) | 16 - Etage 1 und die zwölf Einheiten |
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

## Ein Gebäude, vom Netz bis zum Raum

![Die Heizung des Bürogebäudes: der Netzstrom für die Wärmepumpen, die Außenluft, die sechs Wärmepumpen mit Wärme, Strom und COP](screen:ex-heating-office)

Die Szene des Bürogebäudes liest sich von oben nach unten, so wie die Wärme
fließt. Die **Versorgungszeile**: der Strom, den Wärmepumpen und Ventilatoren
aus dem Netz ziehen - der vergangene Tag und der Plan voraus - und die
Außenluft, aus der die Wärme kommt. Die **Wärmepumpen**: sechs
Luft-Wasser-Geräte mit je 12 kW, ihre Wärme, ihr Strom und ihr COP zusammen
und die eigenen Anzeigen jedes Geräts - Vorlauftemperatur und Leistung; der
Modus (Auto, Heizen, Kühlen, Aus) und was die Anlage gerade tut: „Heizen -
Auto, nach Plan, lädt die Speicher“. Die Zeile darunter zählt den Tag: die an
die Räume gelieferte Wärme, ihre Kosten und die Ersparnis gegenüber Heizen
ohne das System.

Darunter die beiden 800-l-**Pufferspeicher** - ihre Ladung in kWh und Prozent,
die Temperaturen der Schichten - und die **Räume**: sechzehn Gebläsekonvektoren
mit je 9 kW, jeder mit Temperatur und Feuchte seines Raums, Ventilator und
Ventil. Ein Block öffnet sein Fenster: seine Werte, das Diagramm des Tages,
das Modell und den Platz auf der Karte.

## Ein Raum

![Die Heizkarte eines Raums: der Gebläsekonvektor an, Temperatur und Feuchte, der Sollwert mit seinen Knöpfen, die Leistung und der Wärmezähler des Tages](screen:ex-heating-room)

Jeder Raum ist auch eine eigene Karte im Baum des Gebäudes: **Premises ->
Office building -> Floor 1 -> Reception -> Heating**. Sie zeigt den
Gebläsekonvektor (an oder aus), Temperatur und Feuchte des Raums, seinen
**Sollwert** mit den Knöpfen - / +, die Leistung gerade, den **Wärmezähler des
Tages** - den Anteil des Mieters - und den Modus. Wer steuern darf, ändert
hier den Sollwert; alle anderen sehen ihn nur.

![Der Raum Reception: seine Heizung, das Cichlid Tank und das Licht nebeneinander](screen:ex-heating-reception)

Die Seite des Raums versammelt, was in ihm ist - hier Heizung, das Cichlid
Tank und das Licht. Dieselbe Karte dient jedem Raum jedes Gebäudes, sodass die
Rolle eines Mieters nur seine eigenen Einheiten öffnet.

Ein Raum, der kälter als sein Sollwert ist, wird zuerst zurückgeholt: Der
Planer nimmt die gemessenen Raumtemperaturen, deckt ein kleines Defizit aus
der Komfortreserve der Räume und plant den Rest als zusätzliche Wärme für die
nächsten zwei Stunden - danach hält er den Sollwert wieder so günstig wie
möglich.

## Der Plan

![Der Heizplan: die Erklärung der KI zur heutigen Strategie, der Strom des Plans gegenüber der Bandregelung, die vier Strategien über dieselben Stunden](screen:ex-heating-plan)

**Heating -> Plan** zeigt die Arbeit des Planers für alle vier Gebäude oder
eines: den Strom des Plans für die nächsten zwei Tage gegenüber der einfachen
Bandregelung, die Ersparnis, die Wärme jetzt und die genutzte Reserve der
Räume. Die vier Strategien werden über dieselben Stunden nebeneinander
gerechnet - ihre Kosten, ihre Ersparnis, die Starts der Wärmepumpen, wie lange
die Räume unter dem Sollwert bleiben, die gespeicherten kWh der Sonne - und das
Diagramm darunter zeigt Preise, Wärme des Plans und Ladung der Speicher Schritt
für Schritt. Oben erklärt der KI-Assistent die Wahl des Tages in wenigen
Sätzen: das Wetter, die Preise, warum diese Strategie.

## Was man ändert

![Die Einstellungen eines Heizsystems](screen:config-heating)

Sollwert und Zeitplan eines Raums, die Priorität einer Wärmepumpe, das Band der
Speicher, der Modus - in den **Einstellungen** des Prozesses des Gebäudes
(Prozesse -> seine Heizung -> die Schaltfläche Prozesseinstellungen); die
Strategie - beim Planer oder mit der Wahl Fixed / Cheapest / Balanced auf
der Seite des Plans. Eine Tagesnotiz "Raum geschlossen" senkt einen Raum für
den Tag ab. Die KI kann den Heizplan des Tages nach Zeitplan erstellen (KI -> der
Kalender).

Mehr zum Modul - [Heizung](/de/docs/modules/heating/).

**[Demo als Heizungsbetreiber öffnen](demo:?account=heating#/dashboard?at=Heating)**
