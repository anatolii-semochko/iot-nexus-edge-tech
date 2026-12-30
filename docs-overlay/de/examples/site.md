---
title: "Der Standort"
description: "Der Standort der Demo als Baum - Zonen, Gebäude, Etagen, Räume - und wie Dashboard und Navigator ihn zeigen."
---

![Der Navigator über dem Dashboard](screen:demo-navigator)

Ein echter Standort ist ein Ort, keine Liste von Geräten: ein Haus, ein Büro,
eine Werkstatt, jedes mit Etagen und Räumen und der Ausrüstung darin. Rasbora
hält diesen Ort als **Baum der Dashboard-Karten** - und genau diesen Baum
durchsucht ein Mensch, nach ihm schneidet eine Rolle zu, ihn liest die KI.

## Der Baum

Die oberste Ebene der Demo - nach dem, was der Standort tut:

- **Energy** - das Feld, der Ledger, die Übersicht;
- **Heating** - die Heizung der vier Gebäude, der Plan des Planers, die
  Übersicht;
- **Aquariums** - drei Becken;
- **Premises** - nach dem, wo etwas steht: **Residential Building** (Erd- und
  Obergeschoss, Heizung und Strom), **Office building** (Etagen 1-3, zwölf
  vermietete Einheiten in den Etagen 2-3), **Workshop**, **Hangar**, **Energy
  Field** mit dem Wetter;
- **System** - Ressourcenmonitor, Knoten, Prozesse, Protokolle;
- **Weather** - der Avatar der Station auf der obersten Ebene.

Ein Gerät kann in zwei Zweigen stehen: Der Heizkörper eines Raums ist unter
Heating (das System, das ihn steuert) und unter Premises (der Raum, den er
wärmt). Genau darum geht es: Der Energiebetreiber schaut nach Systemen, der
Facility-Manager nach Orten, der Eigentümer nach beidem.

So ist es gebaut: eine **Ordner**-Karte pro Ebene, ein **Avatar** pro lebendem
Gerät (sein kleines Bild öffnet seine Komponente), eine **Komponente** über die
ganze Breite einer Ebene (z. B. die Energieübersicht). Service -> Konfiguration
-> Dashboard ordnet das; das eigene Bild eines Ordners (die Inseln, die Gebäude)
wird dort hochgeladen.

## Der Navigator

![Der Navigator - die Zonen als Streifen](screen:demo-navigator-zones)

Unter der obersten Ebene fügt die Demo eine eigene **Komponente** hinzu - einen
Navigator über denselben Baum, für einen Standort mit vielen Orten:

- **die Registerkarten der Gebäude** (Residential Building, Office building, Workshop,
  Hangar): die Etagen als 3D-Blöcke nebeneinander; ein Raum oder ein Aquarium im
  Bild öffnet seine Karte, der Name der Etage die der Etage; der Zustand jedes
  Raums in seiner Mitte (grün - alles gut, gelb - eine Warnung, rot - ein
  Fehler);
- **Baum** - der ganze Baum mit einer Suche nach einem Wortteil; geöffnete
  Ordner bleiben offen;
- **Zonen** - die Ebenen als Streifen von Kacheln; eine Kachel öffnet die
  nächste Ebene, die Kette bleibt, wie Sie sie verlassen haben.

Er ist ein Paket der Demo, nicht des Kerns (`demo/plugins/demo-navigator`) - so
fügt das Projekt eines Kunden seine eigene Ansicht hinzu: seine Karten (welches
Bild, welche Hotspots - die Umrisse der Räume), seine Texte in vier Sprachen.

## Wer was sieht

Eine Rolle schneidet denselben Baum zu: Der Mieter von Unit 2.01 sieht nur seine
Einheit und ihren Zähler, der Heizungsbetreiber Heating und die Räume, die sie
wärmt, der Eigentümer alles zum Anschauen und nichts zum Ändern. Eine Karte
erscheint nur, wo die Rolle ihr Objekt sieht; ein Ordner nur, wenn etwas darin
ist. Die Rollen mit ihren Links in die Demo -
[Rollen](/de/docs/getting-started/roles/).

**[Demo öffnen - Premises](demo:?account=owner#/dashboard?at=Premises)**
