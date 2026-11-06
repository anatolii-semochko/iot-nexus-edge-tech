---
title: "Rollen - jede in der Demo ausprobieren"
description: "Gast, Eigentümer, Bediener, Ingenieur, Servicetechniker, Administrator: was jede Rolle sieht und tut, mit einem Link in die Demo in dieser Rolle."
---

Eine Person arbeitet in Nexus Edge über eine Rolle. Eine Rolle ist eine
Tabelle: welche Objekte (ein Energiefeld, eine Heizung, ein Aquarium) sie
ansehen, steuern oder konfigurieren darf, welche Bereiche und Seiten sie hat
([Rollen](/de/docs/platform/configuration/users/roles/)). Unten - ein
üblicher Satz; jede Installation legt ihren eigenen an.

Jeder Link öffnet die öffentliche Demo in dieser Rolle, ohne Anmeldung. Die
Demo ist geteilt, daher ist jede Rolle dort **nur zum Ansehen**: Sie sehen
die Seiten, Panels und Schaltflächen der Rolle, nichts ändert sich.

## Gast - eine öffentliche Seite des Systems

Das System kann für alle offen sein, ohne Konto: ein Besucher bekommt eine
eigene Seite - z. B. ein öffentliches Aquarium, eine Wetterstation, die
Energie eines Showrooms. Der Administrator schaltet den Gast ein und wählt
seine Rolle ([Gast](/de/docs/platform/configuration/users/guest/)) - was er
sieht, welche Seiten, wie viele KI-Tokens am Tag für alle Besucher. Jeder
Browser hat seine eigene Gastsitzung; die Wahl des Besuchers (Sprache, Thema)
bleibt in seinem Browser; der Gast ändert nichts.

Der Besucher der Demo sieht das Wetter und die Aquarien - nur das Dashboard,
ohne Menü.

**[Demo als Gast öffnen](demo:?account=visitor)**

## Eigentümer - die Informationspanels

Der Eigentümer eines Hauses, eines Standorts oder eines Betriebs schaut, er
bedient nicht: das Dashboard mit allen Panels, der KI-Assistent für Fragen
zum Zustand, die Bibliothek, die Dokumentation, die Nachrichten. Keine
technischen Seiten, keine Simulationsmarken, keine Einstellungen.

**[Demo als Eigentümer öffnen](demo:?account=owner)**

## Bediener - die Steuerpanels

Ein Bediener führt seinen Bereich - dieselben Panels, mit der Steuerung:
Modi, Sollwerte, Strategien, das Licht, Anlagen starten und stoppen; der
KI-Assistent, der innerhalb der Rolle handeln darf; Protokolle und
Nachrichten. Die Demo hat den Energie-Bediener, den Heizungs-Bediener und den
Aquarienpfleger.

**[Demo als Energie-Bediener öffnen](demo:?account=energy)** -
**[als Heizungs-Bediener](demo:?account=heating)**

## Ingenieur - Zugang zu allem Technischen

Der Ingenieur konfiguriert das System: Knoten und Geräte, Prozesse und ihre
Einstellungen, den Simulator, Live-Ereignisse und Protokolle, die Bibliothek,
den Service (Dashboard-Karten, Befehle, Datenbank). Jedes Objekt auf jeder
Stufe - ansehen, steuern, konfigurieren.

**[Demo als Ingenieur öffnen](demo:?account=engineer)**

## Servicetechniker - die Wartung

Der Servicetechniker hält die Anlagen in Betrieb: Tests, Kalibrierungen,
Reinigung und Austausch an jeder Anlage - ansehen, steuern, konfigurieren.
Die Anlagen erscheinen wie echte: kein Simulator, keine
Simulationsmarkierungen, kein Systemservice (Backups, Datenbank).

**[Demo als Servicetechniker öffnen](demo:?account=service)**

## Administrator - das ganze System

Der Administrator (eingebaut) kann alles, was der Ingenieur kann, und
verwaltet die Menschen: Benutzer, ihre Rollen und KI-Tokens, den Gast, die
Rollentabellen, die KI-Verbindungen, die Sicherungen.

**[Demo als Administrator öffnen](demo:?account=admin)**
