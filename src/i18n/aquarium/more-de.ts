import type { AqMore } from "./types";
import { articlesDe, articlesMetaDe } from "./articles-de";
import { EQUIPMENT } from "./equipment";
import { SYSTEM } from "./system";
import { AUTONOMY } from "./autonomy";

// The calibration pages, the light setup guide and the processes with the demo's popups
// (the user, 2026-11-01). Facts from nexus-edge-aquarium (the wizards, the light control).
export const moreDe: AqMore = {
  calibration: {
    eyebrow: "Kalibrierung",
    title: "Jeder Sensor, auf dem die Regelung beruht - kalibriert und geprüft",
    lead: "Ein Steuerungssystem ist nur so gut wie seine Zahlen. Jede Kalibrierung ist ein geführtes Verfahren im Service-Fenster des Aquariums: Jeder Schritt sagt, was die Hände tun sollen, das System wartet auf einen stabilen Messwert, speichert das Ergebnis und erinnert, wenn die nächste Kalibrierung fällig ist.",
  },
  guides: {
    eyebrow: "Einrichtungsanleitung",
    title: "Anleitungen",
    lead: "",
  },
  articles: articlesMetaDe,
  groups: { guide: "Anleitungen", service: "Dienste", calibration: "Kalibrierung", article: "Artikel" },
  equipment: EQUIPMENT.de,
  stubLabel: "Rechner - folgt",
  systemLabel: "Aufbau des Systems",

  pages: [
    SYSTEM.de,
    AUTONOMY.de,
    ...articlesDe,
    {
      slug: "light-setup",
      group: "guide",
      title: "Das Licht einrichten: von der Leuchte bis zu Wh pro Tag",
      seoTitle: "Licht einrichten: von der Leuchte zu Wh pro Tag",
      short: "Die LED-Leuchte und ihre Kanäle wählen, die Grenzen der Kanäle, Spektrumprofile, Tageskurven, Tages- / Wochen- / Monats- / Jahresprofile, das tägliche Wh-Ziel.",
      lead: "Der ganze Weg des Lichts - von den LEDs über dem Becken bis zu der einen Zahl, die der Besitzer festlegt: der Lichtenergie pro Tag. Jede Ebene hat ihren eigenen Editor, jede zeigt, was sie leisten kann.",
      sections: [
        {
          title: "1. Die Leuchte und ihre Kanäle",
          text: [
            "Der Lichtknoten steuert bis zu acht Hauptkanäle und vier externe. Ein Hauptkanal ist eine unabhängig angesteuerte Gruppe von LEDs - eine Farbe, ein Pflanzenspektrum, ein Weiß - mit eigenem Leistungstreiber und eigenem Leistungssensor. Der Knoten hält die Watt des Kanals mit Rückführung (konstante Leistung), deshalb funktioniert jeder LED-Strang: Die Zahl, die das System vorgibt, ist die Leistung, die die LEDs wirklich aufnehmen, unabhängig von ihrer Spannung und Alterung.",
          ],
          points: [
            "Eine Leuchte mit unabhängigen Kanälen wählen: Die Spektrumsteuerung braucht sie - eine Leuchte mit einem Dimmer liefert nur eine Kurve, kein Spektrum",
            "Die Maximalleistung jedes Kanals kennen: Sie ist die Obergrenze des Kanals in jeder Berechnung",
            "Reserve lassen: Der Max Total der Vorlagen (unten) muss über dem Tagesziel bleiben - bei einer zu schwachen Leuchte verschiebt sich das Spektrum in der Spitze, und das System sagt es",
            "Markieren, welche Kanäle die Pflanzen versorgen (Plant) - Pflanzenlicht wird getrennt von der Summe gezählt",
            "Die externen Kanäle (0 - 100 %, sofort angewendet) nehmen eine Zusatzleuchte, ein Mondlicht oder das Raumlicht auf",
          ],
        },
        {
          title: "2. Die Kanäle im System",
          points: [
            "Je Hauptkanal: Name, Farbe, Maximalleistung (W), Plant, aktiviert",
            "Je externem Kanal: Name, Farbe",
            "Leistungsprüfung: Toleranz in %, Karenzzeit des Fehlers, Prüfintervall - die gemessenen Watt gegen die vorgegebenen",
            "Meldungen: auf welche Meldegruppe das Lichtbedienteil mit seinen Warnungen und Fehlern reagiert",
          ],
        },
        {
          title: "3. Spektrumprofile",
          text: [
            "Ein Spektrumprofil (eine Vorlage) ist der Anteil jedes Kanals plus die Leistung, mit der es gefahren wird - Sonniger Tag, Bedeckt, Sonnenaufgang, Mondlicht, Tropensonne... Die Tabelle zeigt für jedes Profil die Leistung (gesamt / Pflanzen), die Energie pro Tag und den Max Total - die größte Tagesenergie, auf die es skaliert werden kann, bevor ein Kanal an seine Grenze stößt und sich das Spektrum verschieben würde.",
          ],
          shot: { name: "aq-light-spectrum", caption: "Main Light - Spectrum Profiles: der Editor „Partly Cloudy“ geöffnet - Anteil und Leistung jedes Kanals" },
        },
        {
          title: "4. Tageskurven",
          text: [
            "Eine Tageskurve ist die Form des Tages: die Leistung in jedem Schritt (30 oder 60 Minuten) von der Dämmerung bis zur Nacht - ein langer Sommertag, ein kurzer Wintertag, ein Wachstumstag, ein natürlicher Tag mit Mittagsspitze. Smooth macht aus den Stufen eine glatte Linie, Step lässt sie, wie sie sind. Jede Kurve zeigt ihre Spitze, ihre Energie und ihren Max Total.",
          ],
          shot: { name: "aq-light-curves", caption: "Main Light - Day Curves: der Editor „High Light“ geöffnet - die Leistung bei jedem Schritt des Tages" },
        },
        {
          title: "5. Tagesprofile - und die Jahreszeiten",
          text: [
            "Ein Tagesprofil verbindet beides: die Abschnitte des Tages, jeder mit seinem Spektrumprofil und seiner Kurve - ein Sonnenaufgang in warmem Licht, ein Tag im vollen Spektrum, ein Abend, eine Mondnacht. Wochenprofile legen fest, welches Tagesprofil jeder Wochentag bekommt, Monatsprofile welche Woche, Jahresprofile welcher Monat - so folgen die Jahreszeiten, ohne dass jemand die Einstellungen anfasst. Jede Leuchte führt ihre eigene Bibliothek.",
          ],
          shot: { name: "aq-light-day", caption: "Main Light - Day: der Editor „Summer Day“ geöffnet - die Tagesabschnitte, das Spektrum und die Kurve" },
        },
        {
          title: "6. Das Ziel: Wh pro Tag",
          text: [
            "Die Tagesenergie wird einmal festgelegt, als Zahl, unter Service -> Settings -> Parameters. Welche Vorlage auch aktiv ist - eine Kurve, ein Profil, eine Woche, ein Jahr - ihre Form und ihr Spektrum werden auf diese Zahl skaliert: Die Tabelle der Watt jedes Kanals für jede Minute des Tages (DMCTW) wird daraus neu berechnet. Ändern Sie die Kurve oder die Jahreszeit - die Dosis bleibt. Ändern Sie die Dosis - erst dann bekommt das Becken mehr oder weniger Licht.",
          ],
          points: [
            "Mit dem beginnen, was das Becken heute bekommt: Der Total der aktuellen Vorlage ist seine jetzige Tagesenergie",
            "Die Dosis schrittweise ändern, wie eine Düngerdosis - und die Dünger mitziehen",
            "Wenn eine Vorlage das Ziel nicht erreicht, ohne dass ein Kanal an seine Grenze stößt, sagt das System es - eine andere Vorlage wählen oder das Ziel senken",
          ],
          shot: { name: "aq-settings-parameters", caption: "Service - Settings - Parameters: die Wh des Lichts pro Tag neben den Düngerflaschen, den Kartuschen, der CO2-Flasche und der Temperatur" },
        },
        {
          title: "7. Der Steuerbildschirm",
          steps: [
            "Die aktive Vorlage wählen: ihre Art (Tageskurve, Spektrum, Tages-, Wochen-, Monats- oder Jahresprofil) und den Eintrag",
            "Smooth oder Step - wie die Tabelle berechnet wird",
            "Der Bildschirm zeigt AUTO / MANUAL, das Ziel Wh/D, die heutige Spitze (Pflanzen / gesamt), die Leistung jetzt (Pflanzen / gesamt) und das Tagesdiagramm mit dem jetzigen Moment",
            "Der Schnelltest spielt den ganzen Tag in 10 Sekunden oder mehr auf dem echten Licht ab - um eine neue Kurve zu sehen, bevor sie einen Tag läuft",
            "Am Lichtbedienteil: die Auto-Taste und die manuelle - ein kurzer Druck schaltet durch die Vorlagen, ein langer wechselt die Liste",
          ],
          shot: { name: "aq-light-control", caption: "Main Light - Control: die aktive Vorlage, das Tagesziel, Spitze und Leistung jetzt, das Tagesdiagramm" },
        },
        {
          title: "8. Was die Zahlen bedeuten",
          points: [
            "Max - die Spitzenleistung (W), die eine Vorlage jemals verlangen kann",
            "Plant / Total - die Energie (Wh) pro Tag aus den Pflanzenkanälen / aus allen Kanälen, jeder Kanal auf seine eigene Grenze begrenzt",
            "Max Total - die größte Tagesenergie, die die Vorlage durch gleichmäßige Skalierung aufnimmt, ohne ihr Spektrum zu ändern",
            "Für eine Woche, einen Monat, ein Jahr zählt der knappste Tag, nicht der Durchschnitt - das Ziel muss für jeden Tag sicher sein",
          ],
        },
      ],
      docs: "/docs/modules/aquarium/light/",
    },
    {
      slug: "calibration",
      group: "calibration",
      title: "Kalibrierung - Überblick",
      short: "Ein Tab für jede Kalibrierung, die die Geräte des Beckens brauchen, mit ihrem Zustand, dem letzten Datum und wer sie gemacht hat.",
      lead: "Service -> Calibration zeigt eine Karte für jede Kalibrierung, die die Knoten des Aquariums anmelden: die Sonden, die Durchflusskurve des Kreislaufs, die Füllstände der Düngerflaschen, die Dosierpumpen. Eine Karte zeigt ihren Zustand - nie, fällig, teilweise, kalibriert, läuft -, das letzte Datum und bei einer Sonde, wer sie kalibriert hat.",
      sections: [
        {
          title: "Was kalibriert wird",
          points: [
            "Sonden: pH, Leitfähigkeit (EC), Nitrat NO3, Ammonium NH4, gelöster O2 - mit Referenzlösungen",
            "Die Durchflusskurve: die Kreislaufpumpe gegen den Durchflussmesser, für jeden Filterweg",
            "Füllstände der Flaschen: die Füllstandssensoren der Düngerflaschen, in ml",
            "Dosierpumpen: die echte Förderrate jeder Schlauchpumpe, ml/s",
            "Abgleich mit externen Instrumenten: Versorgungsdruck, Wasserzähler, Temperaturen, CO2-Leitung, die Leistungssensoren des Lichts",
          ],
          shot: { name: "aq-service-calibration", caption: "Service - Calibration: eine Karte je Kalibrierung mit Zustand und letztem Datum" },
        },
        {
          title: "Wie das System sie aktuell hält",
          points: [
            "Erinnerungen nach Intervall - \"Kalibrierung der Sonde fällig\", \"manuelle Tests fällig\" - in der Wartungsliste",
            "Ein manueller Test, der seiner Sonde widerspricht, verlangt eine Kalibrierung mit beiden Zahlen",
            "Fehlende Kalibrierungen erscheinen als Warnungen und stehen in der Wartungsliste oben",
            "Während einer Kalibrierung nutzen die Prozesse nicht, was gerade kalibriert wird: keine Fehlalarme, keine Regelung auf eine Sonde im Puffer",
            "An einem simulierten Knoten übernimmt der Assistent auch den Teil des Menschen im Modell - das ganze Verfahren lässt sich in der Demo ausprobieren",
          ],
        },
      ],
    },
    {
      slug: "calibration-probes",
      group: "calibration",
      title: "Sonden: pH, EC, NO3, NH4, O2",
      short: "Ein Assistent Schritt für Schritt mit Referenzlösungen; ein Messwert wird übernommen, wenn er stabil ist; Offset und Steigung.",
      lead: "Jede Sonde hat ihr eigenes Verfahren - die Referenzpunkte, die Toleranz, was zwischen ihnen mit der Sonde zu tun ist. Der Assistent führt hindurch und entscheidet selbst, wann ein Messwert stabil ist.",
      sections: [
        {
          title: "Die Verfahren",
          points: [
            "pH - Glaselektrode, zwei Punkte: mit destilliertem Wasser spülen, Puffer pH 7,00 (der Offset), spülen, Puffer pH 4,01 (die Steigung); stabil innerhalb 0,02 pH",
            "EC - Leitfähigkeitszelle, ein Punkt: Standard 1413 µS/cm bei etwa 25 °C; keine Luftblasen an der Zelle; innerhalb 5 µS/cm",
            "NO3 - ionenselektive Elektrode, zwei Punkte: 10, dann 100 mg/l, zuerst im niedrigen Standard konditioniert; innerhalb 0,6 mg/l",
            "NH4 - ionenselektive Elektrode, zwei Punkte: 1, dann 10 mg/l; die Membran nicht berühren; innerhalb 0,02 mg/l",
            "O2 - ein Punkt an Luft: eine trockene Membran in wassergesättigter Luft = 100 %; innerhalb 1 %",
          ],
        },
        {
          title: "Der Assistent Schritt für Schritt",
          steps: [
            "Service -> Calibration öffnen und auf der Karte der Sonde Calibrate drücken - die Einführung nennt die Punkte und was der Prozess währenddessen tut",
            "Die Sonde aus dem Becken nehmen und spülen - Begin",
            "In die erste Lösung stellen - der Live-Wert wird alle 2 Sekunden abgefragt",
            "Bleiben fünf Werte nacheinander in der Toleranz, ist der Messwert stabil - Record",
            "Die nächste Lösung, genauso",
            "Die Zusammenfassung: der Offset und mit zwei Punkten die Steigung - Save speichert sie mit Datum und Autor",
          ],
          shot: { name: "aq-cal-ph", caption: "Der pH-Assistent: zwei Referenzpunkte; der Prozess ignoriert die Sonde und hält CO2 währenddessen zu" },
        },
        {
          title: "Währenddessen im System",
          points: [
            "Der Prozess, dem die Sonde gehört, ignoriert sie für die Sitzung (bis zu 30 Minuten)",
            "pH: Das CO2-Ventil bleibt zu, mit dem Grund \"Kalibrierung der pH-Sonde\"",
            "Die Wasserqualität veröffentlicht keinen Wert - keine Zonenalarme",
            "Abbrechen oder Speichern bringt die Sonde zurück in die Regelung",
            "Die Korrektur wird gespeichert, damit die Firmware des Knotens sie an der Quelle anwendet",
          ],
        },
        {
          title: "Manuelle Tests als Kontrolle",
          text: ["Ein Tropfentest (KH, pH, NO3, NH4 und andere) wird mit Datum und Autor erfasst. Weicht ein Test, jünger als 6 Stunden, über eine Toleranz hinaus von seiner Sonde ab, verlangt das System eine Kalibrierung mit beiden Zahlen - \"pH zeigt 6,8, Test 7,1\"."],
        },
      ],
    },
    {
      slug: "calibration-flow",
      group: "calibration",
      title: "Die Durchflusskurve",
      short: "Die Kreislaufpumpe von 0 bis 100 % gegen den Durchflussmesser gefahren; eine Kurve je Filterweg; die Grundlage der Durchflussregelung und der Verschmutzung.",
      lead: "Die Durchflusskurve sagt, wie viele Liter pro Stunde der Kreislauf bei jedem Prozent Pumpenleistung mit sauberen Filtern liefert. Die Durchflussregelung geht von ihr aus, und die Verschmutzung des Biofilters wird an ihr gemessen.",
      sections: [
        {
          title: "Einstellungen",
          points: [
            "Sweep length - wie lange der Durchgang 0 - 100 % dauert (standardmäßig 3 Minuten)",
            "Flow meter lag - die Rampe der Pumpe plus das Aktualisierungsintervall des Sensors (standardmäßig 4 s): Die Messwerte werden darum verschoben",
            "Der Filterweg: nur der Biofilter oder mit dem optionalen Paket im Kreis - je eine Kurve",
          ],
          shot: { name: "aq-cal-flow", caption: "Calibration - Flow curve: die Dauer des Durchgangs, die Verzögerung des Zählers, eine Kurve je Filterweg" },
        },
        {
          title: "Das Verfahren",
          steps: [
            "Die Filter reinigen - die Kurve ist die saubere Referenz",
            "Das Bypassventil für den zu kalibrierenden Weg stellen",
            "Start - die Pumpe steht, bis sich der Durchfluss beruhigt",
            "Die Pumpe fährt von 0 auf 100 %; der Fortschritt wird angezeigt, der Lauf lässt sich abbrechen",
            "Die Kurve wird gespeichert: l/h für jedes Prozent Leistung",
            "Für den zweiten Weg - das Bypassventil drehen, das Paket als im Kreis markieren, neu starten",
          ],
        },
        {
          title: "Was es bringt",
          points: [
            "Der Durchflussregelkreis: Vorsteuerung aus der Kurve, dann eine langsame Korrektur - kein Pendeln",
            "Verschmutzung = 1 - Durchfluss / Kurve(Leistung) - eine Zahl pro Tag und ein Verlauf bis zur nächsten Reinigung",
            "Das echte Maximum der Pumpe - die Skala der Durchflussanzeige",
            "Eine durch einen Neustart unterbrochene Kalibrierung wird abgebrochen - eine halbe Kurve wird nie gespeichert",
          ],
        },
      ],
    },
    {
      slug: "calibration-bottles",
      group: "calibration",
      title: "Füllstände der Düngerflaschen",
      short: "Leere Flaschen, dann eine feste Portion Schritt für Schritt eingefüllt - eine nichtlineare Tabelle je Flasche, in ml.",
      lead: "Ein Füllstandssensor liefert eine Rohzahl, und eine Flasche ist selten ein perfekter Zylinder. Die Kalibrierung macht aus der Rohzahl Milliliter für jede Flasche, Punkt für Punkt.",
      sections: [
        {
          title: "Das Verfahren",
          steps: [
            "Die zu kalibrierenden Kanäle wählen - mehrere Flaschen gehen in einem Durchgang",
            "Die Portion festlegen (standardmäßig 50 ml)",
            "Die gewählten Flaschen leeren - \"Flaschen sind leer - Start\": Der Leerpunkt wird gespeichert",
            "In jede Flasche eine Portion gießen und erfassen - immer wieder, bis sie voll ist",
            "Fertig - jede Flasche hat ihre eigene Tabelle, zwischen den Punkten interpoliert",
          ],
          shot: { name: "aq-cal-levels", caption: "Calibration - Bottle levels: Kanäle, die Portion, zuerst der Leerpunkt" },
        },
        {
          title: "Was es bringt",
          points: [
            "Der Inhalt jeder Flasche in ml; die verbleibenden Tage nach der Tagesmenge; eine Reservewarnung",
            "Die tägliche Prüfung: der Abfall des Füllstands seit der letzten Nachfüllung gegen die dosierten ml - über 5 % eine Warnung, über 10 % ein Fehler",
            "Eine Nachfüllung wird von selbst erkannt - der Füllstand springt nach oben",
            "In der Simulation geprüft: Eine Tabelle mit 5 Punkten las 1996 ml in einer 2000-ml-Flasche",
          ],
        },
      ],
    },
    {
      slug: "calibration-pumps",
      group: "calibration",
      title: "Dosierpumpen",
      short: "Volle Flaschen in Impulsen leergepumpt - die echte Förderrate jeder Pumpe, ml/s.",
      lead: "Die Förderrate einer Schlauchpumpe hängt von ihrem Schlauch, ihrem Alter und ihrer Spannung ab. Das System misst sie mit dem Füllstandssensor der Flasche selbst - kein Messzylinder nötig.",
      sections: [
        {
          title: "Das Verfahren",
          steps: [
            "Zuerst die Füllstände der Flaschen kalibrieren - die Kalibrierung der Pumpe liest sie",
            "Die Kanäle wählen; den Impuls (30 s) und die Pause (10 s) festlegen",
            "Die gewählten Flaschen auf 100 % füllen - mit Wasser: Es wird ins Becken gepumpt",
            "\"Flaschen sind voll - Start\": Die Pumpen laufen in Impulsen, bis der Sensor jede Flasche als leer zeigt",
            "Die Förderrate = das Flaschenvolumen / die effektive Pumpzeit; je Pumpe gespeichert",
          ],
          shot: { name: "aq-cal-pumps", caption: "Calibration - Dosing pumps: Impulse und Pausen, bis jede Flasche leer ist; vorher die Füllstände kalibrieren" },
        },
        {
          title: "Was es bringt",
          points: [
            "Jede Dosis ist ein zeitbegrenztes Fenster: die ml der Tagesmenge geteilt durch die echte Förderrate der Pumpe",
            "In der Simulation auf 1 % genau gemessen, an fünf Kanälen gleichzeitig",
            "Kalibrierpumpen zählt nie als dosiert",
          ],
        },
      ],
    },
    {
      slug: "calibration-cross-checks",
      group: "calibration",
      title: "Abgleich mit externen Instrumenten",
      short: "Versorgungsdruck, Wasserzähler, Temperaturen, CO2-Leitung, die Leistungssensoren des Lichts - gegen ein vertrauenswürdiges Instrument.",
      lead: "Manche Sensoren haben keine Referenzlösung - aber meist steht ein vertrauenswürdiges Instrument daneben. Ein Abgleich vergleicht den Sensor damit und speichert eine Korrektur, genauso wie eine Sondenkalibrierung.",
      sections: [
        {
          title: "Was abgeglichen wird",
          points: [
            "Versorgungsdruck - gegen das Manometer der Hauswasserversorgung oder das des Filters: ein Offset",
            "Der Frischwasserzähler - gegen den Wasserzähler des Gebäudes oder ein über ihn gefülltes Messgefäß: ein Faktor",
            "Wasser- und Raumtemperatur - gegen ein Referenzthermometer: ein Offset",
            "Der Druck der CO2-Flasche - gegen das Hochdruckmanometer des Druckminderers",
            "Der Blasenzähler - gegen eine Minute mit dem Auge gezählter Blasen",
            "Die Leistungssensoren des Lichts - gegen ein Wattmeter am Kanal",
            "Die Füllstandsschalter - den Schwimmer anheben: der Alarmweg vom Sensor bis zum Stopp geprüft",
          ],
        },
        {
          title: "Das Verfahren",
          steps: [
            "Das vertrauenswürdige Instrument und den Sensor im selben Moment ablesen - das System zeigt den Live-Wert des Sensors",
            "Den Wert des Instruments eintragen - für einen Zähler: das Volumen des Gefäßes oder die Differenz des Zählers",
            "Die Korrektur wird mit Datum und Autor gespeichert; die Erinnerungen folgen ihrem Intervall",
          ],
        },
      ],
    },
  ],

  extra: {
    circulation: [
      {
        title: "In der Oberfläche",
        text: ["Die Karte Filtration unter Service -> Control zeigt den Live-Durchfluss und was den Dienst zurückhält - \"Durchfluss nicht kalibriert - Durchflusskalibrierung starten\", solange die Kurve fehlt."],
        shot: { name: "aq-service-control", caption: "Service - Control: eine Karte je Dienst mit Wert, Zustand und Schaltern" },
      },
    ],
    filtration: [
      {
        title: "In der Oberfläche",
        text: ["Die Filter werden unter Service -> Profile beschrieben: ihre Zahl, Art, Medienvolumen, Wirkung, fest oder optional - Simulation, Durchflusskurven und Szene folgen dem."],
        shot: { name: "aq-service-profile", caption: "Service - Profile: das Aquarium, das Becken, Fische und Pflanzen, die Filter" },
      },
    ],
    heating: [
      {
        title: "Einrichten",
        steps: [
          "Service -> Settings -> Parameters: die Solltemperatur und ihre Toleranz, die Skala der Anzeige, die Warn- und Fehlerzonen",
          "Service -> Settings -> Schedules: wann geheizt werden darf (standardmäßig den ganzen Tag)",
          "Service -> System: was den Heizer anhält - kein Durchfluss, niedriger Wasserstand, Überhitzung, ein ausgefallener Sensor",
        ],
        shot: { name: "aq-settings-parameters", caption: "Service - Settings - Parameters: Ziel, Skala und Zonen der Temperatur" },
      },
    ],
    aeration: [
      {
        title: "Einrichten",
        steps: [
          "Service -> Settings -> Schedules: die Belüftungsfenster (standardmäßig nachts)",
          "Service -> Control: AUTO auf der Karte Aeration schaltet in den O2-Modus, wenn eine Sauerstoffsonde da ist",
          "Service -> System: die O2-Notschwelle, die die Belüftung einschaltet",
        ],
        shot: { name: "aq-settings-schedules", caption: "Service - Settings - Schedules: der Zeitplan jedes Dienstes in einer Tabelle" },
      },
    ],
    "water-change": [
      {
        title: "Einrichten",
        steps: [
          "Service -> Dosing -> Water exchange: der tägliche Wechsel in % des Volumens (z. B. 10 % von 800 l - 4 Portionen zu 20 l)",
          "Der Mindestversorgungsdruck - darunter wird eine Portion übersprungen",
          "Der erwartete Durchfluss in l/min - er setzt die Zeitgrenze der Portion (das Doppelte der erwarteten Zeit)",
          "Service -> Settings -> Schedules: die Zeiten der Portionen",
          "Service -> Settings -> Parameters: die Warn- und Fehlerschwellen der Kartuschen",
        ],
        shot: { name: "aq-service-dosing", caption: "Service - Dosing: der Wasserwechsel und die Tagesmengen der Dünger" },
      },
    ],
    co2: [
      {
        title: "Einrichten",
        steps: [
          "Service -> Control: AUTO auf der Karte CO2 - nach pH; aus - nach Zeitplan",
          "Service -> Settings -> Schedules: das Fenster - z. B. von 60 Minuten, bevor das Licht angeht, bis 60 Minuten, bevor es ausgeht",
          "Service -> Settings -> Parameters: die Warn- und Fehlerdrücke der Flasche, die pH-Zonen",
          "Service -> System: die Schwellen für die Sicherheit der Fische - O2 zu niedrig für CO2, pH zu niedrig",
        ],
        shot: { name: "aq-service-devices", caption: "Service - Devices: jedes Gerät der Module des Aquariums, einzeln ein- und ausgeschaltet" },
      },
    ],
    fertilizers: [
      {
        title: "Einrichten",
        steps: [
          "Service -> Dosing: die Tagesmenge jedes Kanals in ml - daneben, wie viele Tage eine volle Flasche reicht",
          "Die Pause zwischen den Kanälen - damit sich etwa Fe und P nie gleichzeitig mischen",
          "Service -> Settings -> Schedules: eine Uhrzeit oder Minuten, bevor das Licht angeht",
          "Service -> Settings -> Parameters: die Reserveschwellen der Flaschen",
          "Service -> Calibration: zuerst die Füllstände der Flaschen, dann die Pumpen",
        ],
        shot: { name: "aq-service-dosing", caption: "Service - Dosing: die Tagesmengen der Dünger und die Pause zwischen den Kanälen" },
      },
    ],
    "water-quality": [
      {
        title: "In der Oberfläche",
        text: ["Jede Sonde, die die Knoten des Aquariums anmelden, hat ihre Kalibrierkarte; die manuellen Tests und ihre Intervalle stehen unter Service -> Settings -> Parameters."],
        shot: { name: "aq-service-calibration", caption: "Service - Calibration: die Sonden, die Durchflusskurve, die Flaschen und die Pumpen" },
      },
    ],
    uv: [
      {
        title: "Einrichten",
        text: ["Das Fenster des UV ist eine Zeile unter Service -> Settings -> Schedules; die Lebensdauer der Lampe wird beim Wechsel aus der Wartungsliste eingetragen."],
        shot: { name: "aq-settings-schedules", caption: "Service - Settings - Schedules: die UV-Klärung zwischen den anderen Diensten" },
      },
    ],
    light: [
      {
        title: "In der Oberfläche",
        text: ["Die ganze Einrichtung - von den Kanälen der Leuchte bis zu den Wh pro Tag - beschreibt die Anleitung zur Lichteinrichtung."],
        shot: { name: "aq-light-control", caption: "Main Light - Control: AUTO, die Wh des Tages, Spitze und Leistung jetzt, das Tagesdiagramm" },
      },
    ],
    safety: [
      {
        title: "In der Oberfläche",
        text: ["Service -> System ist die Matrix: eine Zeile je Bedingung mit ihrer Schwelle, eine Spalte je Dienst, eine Zelle - Stop, Force on oder Error. Service -> Settings -> Messages legt die Warn- und Fehlerstufe jedes Werts und jeder Regel fest."],
        shot: { name: "aq-service-system", caption: "Service - System - Safety: Bedingungen mit Schwellen gegen jeden Dienst" },
      },
      {
        title: "Meldestufen",
        text: [],
        shot: { name: "aq-settings-messages", caption: "Service - Settings - Messages: die Warn- und Fehlerstufe jedes Werts und jeder Sicherheitsregel" },
      },
    ],
    maintenance: [
      {
        title: "In der Oberfläche",
        text: ["Die Karte Maintenance eröffnet Service -> Control: den Normalzustand speichern, die Dauer wählen, Start. Der Tab Devices schaltet jedes Gerät für die Arbeit physisch ab."],
        shot: { name: "aq-service-control", caption: "Service - Control: zuerst die Karte Maintenance, dann jeder Dienst" },
      },
    ],
  },
};
