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

- **Energy -> Energy** - das Feld: jede Gruppe und Einheit live, die Ladung der
  Batterien, der Netzfluss, die Entscheidung in Worten.
- **Energy -> Energy Ledger** - die Tage in Geld, der Plan, die ähnlichen Tage,
  nach denen er gewählt wurde, die Auffälligkeiten, die Rechnungen der Mieter.
- **Energy -> Overview** - die ganze Energie auf einem Bildschirm.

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
