---
title: "Energie"
description: "Die Energie der Demo: 336 kWp PV, neun Windräder, 268 kWh Batterien und das Netz nach den Day-Ahead-Preisen - der Ledger rechnet es in Geld."
---

![Das Energiefeld](screen:dashboard-energy)

**Wozu?** Ein Standort mit eigener Erzeugung zahlt am wenigsten, wenn er seine
Sonne und seinen Wind selbst verbraucht, die Batterien lädt, wenn Strom billig
ist, und verkauft, wenn er teuer ist - jede Viertelstunde, nach Preisen, die
sich stündlich ändern. Von Hand geschieht das nicht; per Zeitschaltuhr ist es an
der Hälfte der Tage falsch.

## Wie es aufgebaut ist

Vier Prozesse, jeder ein Paket der Plattform (Bibliothek -> Prozesse), in ihren
Einstellungen verknüpft:

- **Grid Connection** (`energy-grid`) - der Netzzähler (Leistung, Spannung der
  drei Phasen, Frequenz, die Zähler für Bezug und Einspeisung); die **Preise**:
  der Day-Ahead-Markt der Gebotszone DE-LU, stündlich gelesen, dazu ein Aufschlag
  beim Kauf (17,5 ct/kWh) und ein Abzug beim Verkauf; die Grenzen des Anschlusses
  (Bezug 250 kW, Einspeisung 450 kW).
- **Energy Field** (`energy-field`) - die Einheiten in **Gruppen**: Field 1 (14
  PV-Blöcke, 168 kWp, drei Windräder mit 95 kW), Field 2 (8 Blöcke, 96 kWp, ein
  Windrad), Workshop roof (6 Blöcke, 72 kWp) und Small wind (fünf Windräder mit
  3,7 kW); zusammen 28 PV-Blöcke, 336 kWp; vier Batterieschränke mit je 67 kWh.
  Jede Einheit hat ihren eigenen **Ertragsfaktor** (Verschmutzung oder Schatten
  eines Blocks, der Standort eines Windrads), sodass keine zwei gleich
  erzeugen. Das Feld entscheidet bei jedem Takt, was die Batterien tun, was ins
  Netz geht, was abgeregelt wird - nach seiner **Strategie** (Reserve für einen
  Ausfall 20 %, Ladefenster 10-95 %, Einspeisung und Laden aus dem Netz erlaubt)
  und dem Plan.
- **Energy Ledger** (`energy-ledger`) - das Geld: was die Energie ohne das System
  gekostet hätte und was sie wirklich gekostet hat, nach Tagen und Konten (die
  Gebäude, die zwölf Mieter); der **Tagesplan** (die Viertelstunden des nächsten
  Tages nach Preisen und Wettervorhersage), der Kalender (die Feiertage Hessens -
  ein Feiertag zählt wie ein Wochenende), die Spitzenlastgrenze (170 kW).
- **Weather Node** - Einstrahlung, Wind und Temperatur, nach denen Feld und Plan
  arbeiten.

Die Heizungen machen mit: Ihre Wärmepumpen sind die größten Verbraucher, und
ihr Planer verschiebt die Wärme in die billigen Stunden (Heizung).

## Was es zeigt

![Die ganze Energie auf einem Bildschirm: Netz, Erzeugung, Batterien, Verbrauch und das Geld des Tages](screen:energy-overview)

**Energy -> Overview** bringt die ganze Energie auf einen Bildschirm: die
Erzeugung (Sonne und Wind gerade), das Netz mit dem Bezugs- und
Verkaufspreis dieser Viertelstunde, die Ladung der Batterien und was sie tun,
den Verbrauch des Standorts. In der Mitte der Modus (Auto, Manual, Island),
der Plan in Worten („hält die Batterien“) und die Preise der nächsten 24
Stunden als Balken, gefärbt nach dem, was der Plan in ihnen tut (günstig -
laden, teuer - verkaufen); darunter der Tag bisher: bezogen, verkauft, die
Bilanz in Geld, erzeugt und verbraucht, die Reserve für einen Netzausfall.

![Die Erzeugung des Energiefelds: jeder PV-Block und jede Turbine der vier Gruppen, live](screen:hero-energy)

**Energy -> Energy** ist das Feld selbst: die vier Gruppen mit jedem PV-Block
und jeder Turbine, jeder mit seinem eigenen Ertrag (Verschmutzung, Schatten
und Standort machen zwei gleich große Blöcke verschieden), die Batterieschränke
mit ihrer Ladung, der Fluss des Netzes und die Verbraucher. Eine Einheit, eine
Gruppe oder das Netz öffnet ihr Fenster.

![Das Fenster des Netzanschlusses: Leistung, Phasen, Frequenz, Preise und das Diagramm des Tages mit den Grenzen des Anschlusses](screen:common-unit-popup)

Das Fenster des **Netzanschlusses** zeigt, was der Zähler sieht - Leistung,
die drei Phasen, die Frequenz - mit dem Bezugs- und Verkaufspreis dieser
Viertelstunde und dem Diagramm des Tages gegenüber den Grenzen des Anschlusses
(Bezug, Einspeisung, die Spitzengrenze, unter der der Ledger bleibt).

## Das Geld

![Der Energy Ledger: die Rechnung des Tages, der Plan voraus, die Strategie und ihre Ersparnis](screen:energy-ledger)

**Energy -> Energy Ledger** rechnet alles in Geld, so wie die Rechnung. Sein
**Journal** führt einen Tag, einen Monat oder ein Jahr Schritt für Schritt von
dem, was die Energie ohne das System gekostet hätte - die Verschiebung der
Wärmepumpen, die Speicher, die eigene Erzeugung, der Verkauf - zu dem, was
wirklich bezahlt wurde. Der Reiter **Tenants** gibt den zwölf Mietern des
Bürogebäudes und den Gebäuden eigene Konten aus ihren eigenen Zählern; die
Rechnung eines Mieters ist so ein Bericht, keine Tabelle. Darüber beschreibt
der KI-Assistent den Betrieb des Tages in wenigen Sätzen: die Strategie,
warum, das Wetter und die Preise.

Der **Tagesplan** entsteht im Voraus in Viertelstunden nach den
Day-Ahead-Preisen und der Wettervorhersage - mit einer der Strategien
(geringste Kosten, Autarkie, Reserve, Spitzenkappung, Verkauf), fest gewählt
oder jeden Morgen von den ähnlichsten aufgezeichneten Tagen übernommen (Wetter,
Preise, Art des Tages, Jahreszeit). Machen neue Preise eine andere Strategie
günstiger, schlägt der Ledger sie vor - sofort angewandt oder bis ein Mensch
Accept drückt. Der Reiter **Plan** zeigt die Viertelstunden voraus.

## Was man ändert

Die Strategie - im Panel des Felds (Auto / Manuell / Insel, die Reserve, die
Einspeisung); die Gruppen, die Ladebereiche der Batterien und die kritischen
Zustände - in den **Einstellungen** des Felds (Prozesse -> Energy Field -> die
Schaltfläche Prozesseinstellungen); ein neuer Block oder ein neues Windrad und
der Ertragsfaktor einer Einheit - in der Konfiguration des Felds, z. B. über
einen Konfigurationsvorschlag der KI; Gebotszone, Aufschläge und Grenzen des
Netzes sowie Konten, Kalender und Spitzenlastgrenze des Ledgers - in den
Einstellungen ihrer Prozesse. Der KI-Assistent liest das alles - fragen Sie ihn,
warum die Batterien heute Morgen stillstanden.

Mehr zum Modul - [Energie](/de/docs/modules/energy/).

**[Demo als Energiebetreiber öffnen](demo:?account=energy#/dashboard?at=Energy)**
