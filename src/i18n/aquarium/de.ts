import type { AqContent } from "./types";

// Facts from nexus-edge-aquarium AGENTS.md (the modules, their settings, calibrations and guards).
export const de: Omit<AqContent, "calibration" | "guides" | "groups"> = {
  title: "Automatisierung von Aquariensystemen",
  description:
    "Rasbora für Aquarien: jeder Dienst eines Pflanzenaquariums unter Kontrolle - Strömung, Filterung, Heizung, Belüftung, Wasserwechsel, CO2, Dünger, Sonden, das Licht nach Wh pro Tag - mit KI, Kalibrierassistenten, Sicherheitsregeln und einem Jahr Autonomie.",
  eyebrow: "Lösungen - Aquarien",
  lead: "Ein vollständiges Steuerungssystem für ein Aquarium - oder eine ganze Flotte: jedes Gerät gemessen, angesteuert und abgesichert, jeder Dienst mit seinen Einstellungen, Kalibrierungen und seiner Wartung, darüber ein KI-Assistent. Gebaut um das Pflanzenaquarium, den anspruchsvollsten Fall, und offen für jedes Gerät, das ein Hersteller mitbringt.",
  toc: {
    automation: "Automatisierung und KI",
    light: "Das Licht",
    autonomy: "Ein Jahr Autonomie",
    directions: "Die Dienste im Detail",
    partners: "Für Gerätehersteller",
  },

  automation: {
    eyebrow: "Maximale Automatisierung",
    title: "Jeder Dienst des Beckens - ein System",
    lead: "Das Aquarium ist in Dienste aufgeteilt - Filterung, Heizung, Belüftung, Wasserwechsel, UV, CO2, Düngung, Licht. Jeder läuft nach seinem Zeitplan oder seiner Sonde, kennt die Dienste, von denen er abhängt, und hält von selbst an, wenn das Wasser es verlangt. Der Mensch setzt die Ziele; das System hält sie und meldet, wo Hände gebraucht werden.",
    modules: [
      { title: "Aquarium Control - die Basis", text: "Heizung, die Kreislaufpumpe mit geschlossenem Durchflussregelkreis, Belüftung, der tägliche Wasserwechsel, UV, der Wasserstand, die Raumtemperatur, Innen- und Außenfilter, die Kartuschen des Frischwasserfilters." },
      { title: "CO2 Control", text: "pH und seine Temperatur, der Flaschendruck, der Blasenzähler, das CO2-Ventil; Gas- oder Flüssig-CO2; vier Regelmodi, nie im Dunkeln." },
      { title: "Water Quality", text: "Gelöster Sauerstoff (% und mg/l), Leitfähigkeit mit TDS, NO3, NH4 - jede Sonde optional, jede mit ihren Zonen, ihrer Kalibrierung und manuellen Gegenproben." },
      { title: "Nutrient Dosing", text: "Fünf Kanäle mit Schlauchpumpen und Füllstandssensoren der Flaschen; eine Tagesdosis vor der Photosynthese, die dosierte Menge gegen die Flaschen geprüft." },
      { title: "Light Control", text: "Acht Hauptkanäle mit gemessener Leistung, vier externe Dimmerkanäle, ein Bedienteil mit Display, Tasten und Summer; das Licht nach Wh pro Tag." },
      { title: "KI-Kamera", text: "Ein Kameraknoten für die Bildanalyse: Fotos des Beckens nach Zeitplan, von einem KI-Modell gelesen - Pflanzen, Algen, Fische, der Dauertest." },
    ],
    functionsTitle: "Was das System tut",
    functions: [
      "Hält die Temperatur per Thermostat mit Verriegelungen - kein Heizen ohne Durchfluss, bei niedrigem Wasserstand oder ausgefallenem Sensor",
      "Regelt die Kreislaufpumpe stufenlos auf einen Solldurchfluss in l/h; misst die Verschmutzung des Filters an einer kalibrierten Kurve",
      "Belüftet nach Zeitplan oder nach gelöstem Sauerstoff; schaltet bei Sauerstoffnot ein, was immer der Zeitplan sagt",
      "Wechselt jeden Tag Wasser in gemessenen Portionen über einen Zähler, abgesichert gegen fehlenden Versorgungsdruck, fehlenden Fortschritt, Überlauf und ein undichtes Ventil",
      "Dosiert CO2 nach dem pH-Abfall von der Morgenbasis, nach einem pH-Ziel, nach mg/l über die KH oder nach Zeitplan - nur in der Lichtphase",
      "Dosiert fünf Dünger, bevor das Licht angeht; führt die Füllstände der Flaschen in ml und die Tage, die sie reichen",
      "Betreibt UV nach Zeitplan und zählt die Lampenstunden; Innenfilter als Dienste mit eigenen Zeitplänen",
      "Überwacht pH, O2, Leitfähigkeit, NO3, NH4 und Temperaturen in grünen / gelben / roten Zonen; warnt, wenn ein Wert neben dem Ziel bleibt",
      "Wendet eine einzige Matrix von Sicherheitsregeln an - eine Bedingung (niedriger Wasserstand, Überlauf, kein Durchfluss, wenig O2, niedriger pH, Überhitzung, ein ausgefallener Sensor) gegen jeden Dienst: anhalten, zwangsweise einschalten oder Alarm",
      "Führt die Wartungsliste - Reinigungen, Wechsel, Kalibrierungen, manuelle Tests, Nachfüllungen - mit den verbleibenden Tagen jedes Verbrauchsmaterials",
      "Signalisiert nach Gruppen: LEDs und Summer an den Knoten, Meldestufen, Ruhezeiten, eine Wartungsphase, die das Erwartbare stummschaltet",
      "Speichert die Geschichte jedes Werts, Statistiken mit dem Energieverbrauch, Fotos und Sicherungen der ganzen Konfiguration",
    ],
    aiTitle: "KI im Betrieb des Beckens",
    aiLead: "Der Assistent arbeitet mit dem ganzen Aquarium - seinem Basismodul und jedem angeschlossenen Modul - über dieselben Werkzeuge, die ein Mensch nutzt, und mit den Rechten, die der Besitzer ihm gibt.",
    ai: [
      { title: "Experte auf Abruf", text: "Erklärt eine Kurve, eine Meldung oder eine Einstellung; durchsucht die Dokumentation; antwortet in der Sprache des Menschen." },
      { title: "Geplante Prüfungen", text: "Zustandsanalyse und Tank-Health-Berichte nach Zeitplan; eine Prüfung des Pflanzenwachstums; das Ergebnis wartet bei den Berichten." },
      { title: "Zugriffsstufen", text: "Aus, Bestätigen (er schlägt vor, ein Mensch nimmt an) oder Auto (er handelt im Rahmen seiner Rechte) - je Assistent und je Aktion." },
      { title: "Bildanalyse", text: "Fotos vom Kameraknoten oder aus der Galerie, von einem Vision-Modell gelesen: Pflanzen, Algen, Fische, die Farbe des Dauertests als CO2-Kontrolle." },
      { title: "Jedes Modell", text: "OpenAI, Anthropic oder ein lokales Modell; dieselben Werkzeuge stehen externen Agenten über einen MCP-Server offen." },
      { title: "Installiert Geräte", text: "Kann ein Aquarium oder ein Modul aus der Bibliothek nach seiner Beschreibung anlegen - zuerst virtuell, physisch mit einem Schalter." },
    ],
    archTitle: "Wie es gebaut ist",
    arch: [
      "Jedes Modul ist ein Knoten - ein STM32-Controller an einem CAN-Bus; einen Sensor an RS-485 (einen Durchflussmesser) fragt sein Knoten über Modbus RTU ab",
      "Ein Rechner der Raspberry-Pi-Klasse bedient eine Flotte: ein Gebäude mit mehreren Aquarien verschiedener Ausstattung an einem Bus",
      "Jeder Knoten und jedes Gerät ist physisch oder simuliert, im laufenden Betrieb umschaltbar - das ganze System läuft und wird abgestimmt, bevor die Hardware gebaut ist",
      "Ausgänge, die Schaden anrichten können - das Frischwasserventil, das CO2-Ventil, die Dosierpumpen - sind zeitlich begrenzte Freigaben: Eine ausgefallene Steuerung kann sie nie offen lassen",
      "Ein ausgefallener Sensor meldet einen unmöglichen Wert; jeder Messwert wird auf seinen Bereich geprüft und sein Alter überwacht - ein veralteter übergibt die Regelung an die Rückfallebene",
      "Geräte werden über ihre Rolle gefunden, nicht über den Namen - ein Modul eines anderen Herstellers steckt sich unter denselben Rollen ein",
    ],
  },

  light: {
    theses: [
      { title: "Energie statt Prozent", text: "Das Ziel ist eine Zahl - Wh pro Tag. Kurve, Spektrum und Jahreszeit verteilen diese Dosis nur über den Tag; ändern Sie eines davon, bekommen die Pflanzen trotzdem dasselbe Licht.", links: ["Die Tagesdosis: Wh statt Prozent", "Die Jahreszeit ändert die Form des Tages, nicht die Dosis"] },
      { title: "Unabhängig von der Leuchte", text: "Die Leistung jedes Kanals wird gemessen und im geschlossenen Regelkreis gehalten: keine LED-Kennlinien, keine Treibertabellen, keine Kalibrierung - das System braucht nur die Höchstleistung des Kanals.", links: ["Was dieses Licht anders macht", "Die Leuchte und ihre Kanäle"] },
      { title: "Das Licht führt den Rest", text: "CO2 öffnet, bevor das Licht kommt, Dünger wird vor der Photosynthese dosiert - nach dem echten Lichttag, nicht nach einer getrennt gestellten Uhr.", links: ["CO2: ein Fenster rund ums Licht", "Dünger: eine Dosis, bevor das Licht angeht"] },
    ],
    storyShort: "Seit fünfzig Jahren zählen Aquarianer das Falsche. Die Wende: das Tageslicht als Dosis festlegen und alles andere davon ableiten.",
    articlesMore: "Alle Artikel zum Licht",
    eyebrow: "Innovation beim Licht",
    title: "Das Licht, richtig gezählt",
    lead: "Das Licht ist die wichtigste Zufuhr eines Pflanzenaquariums - und die, die niemand gemessen hat. Rasbora legt die Lichtenergie des Tages als Zahl fest und hält sie genau, was immer die Kurve, das Spektrum oder die Jahreszeit ist.",
    moreTitle: "Das Lichtmodul im System",
    more: [
      "Acht Hauptkanäle, jeder ein Paar - die vorgegebene Leistung und die am Kanal gemessene - das Licht wird geprüft, nicht angenommen",
      "Spektrumvorlagen, Tageskurven, Wochen- / Monats- / Jahresprofile und Programme - jede Leuchte hat ihre eigene Bibliothek",
      "Sanfte Übergänge bei jeder Änderung; der Schnelltest spielt einen ganzen Tag in Minuten ab",
      "Ein Lichtbedienteil mit Display und Tasten: Automatik, manuell, ein kurzer und ein langer Druck",
      "CO2 und Dünger folgen dem echten Lichttag: CO2 öffnet vorher, die Dosis kommt vor der Photosynthese",
      "Vier externe Dimmerkanäle für eine Zusatzleuchte oder das Raumlicht",
    ],
  },

  autonomy: {
    eyebrow: "Ein Jahr Autonomie",
    title: "Ein Becken, das ein Jahr lang allein läuft",
    lead: "Das Ziel ist ein technisch hochgerüstetes Pflanzenaquarium, bei dem der Besitzer nur schneidet und manchmal füttert - alles andere ist für ein Jahr automatisiert. Dafür braucht es drei Dinge: die Automatisierung selbst, Vorräte für ein Jahr und ein System, das weiß, wie viel von jedem Vorrat übrig ist.",
    items: [
      { title: "Wasser", text: "Der tägliche Wasserwechsel in kleinen Portionen - die Wasserchemie bleibt gleichmäßig; die Kartuschen des Frischwasserfilters in Litern gezählt, jede mit ihren verbleibenden Tagen." },
      { title: "Dünger", text: "Flaschen für Monate, der Füllstand jeder in ml gelesen; die Tagesdosis gegen den Abfall des Füllstands geprüft - eine blockierte Pumpe oder ein verstopfter Schlauch zeigt sich innerhalb eines Tages." },
      { title: "CO2", text: "Der Flaschendruck und sein Verlauf - oder bei Flüssig-CO2 das verbrauchte Gas aus den Blasen gezählt; die verbleibenden Tage, eine Nachfüllung von selbst erkannt." },
      { title: "Licht", text: "Dieselbe Tagesdosis das ganze Jahr, Jahreszeiten eingeschlossen; die Kanäle der Leuchte gegen ihre gemessene Leistung geprüft." },
      { title: "Sonden", text: "Erinnerungen an die Kalibrierung, manuelle Tests gegen die Sonden verglichen, eine Drift erkannt, bevor sie die Regelung täuscht." },
      { title: "Augen aus der Ferne", text: "Die Kamera, die geplanten Prüfungen der KI, die Meldungen und die Wartungsliste - der Besitzer kennt den Zustand des Beckens von überall." },
      { title: "Futter", text: "Ein Futterautomat mit Vorrat für ein Jahr - ein Konzept, das in dieselben Dienste, Zeitpläne und Vorräte passt." },
      { title: "Ausfallsicher", text: "Jeder Ausgang, der schaden kann, schließt von selbst; ein Neustart bringt alles in einen sicheren Zustand - eine laufende Dosis wird nie blind fortgesetzt." },
    ],
    ownerTitle: "Was dem Besitzer bleibt",
    owner: [
      "Die Pflanzen schneiden",
      "Manchmal die Fische füttern - oder den Futterautomaten nachfüllen",
      "Die Arbeit, die die Wartungsliste verlangt, wenn sie sie verlangt: eine Reinigung, eine Kartusche, eine Nachfüllung, eine Kalibrierung",
    ],
  },

  directions: {
    eyebrow: "Die Dienste im Detail",
    title: "Jede Richtung der Beckenpflege",
    lead: "Jeder Dienst - was er tut, die Geräte und wie sie eingebaut und angeschlossen werden, seine Konfiguration und Einstellungen, Kalibrierung, Wartung und Schutz.",
    back: "Automatisierung von Aquariensystemen",
    others: "Andere Dienste",
    guide: "Im Benutzerhandbuch",
    prev: "Zurück",
    next: "Weiter",
  },

  list: [
    {
      slug: "circulation",
      title: "Strömung",
      short: "Eine stufenlose Pumpe, geregelt auf einen Solldurchfluss in l/h; die Verschmutzung des Filters an einer kalibrierten Kurve gemessen.",
      lead: "Die Kreislaufpumpe bewegt das Beckenwasser durch den Außenfilter und den Heizer. Das System schaltet sie nicht einfach ein: Es hält den Durchfluss, den das Becken braucht, und liest den Zustand des Filters daraus, wie viel Leistung dieser Durchfluss kostet.",
      sections: [
        {
          title: "Was er tut",
          points: [
            "Hält einen Solldurchfluss in l/h - eine stufenlose PWM-Pumpe, die der Knoten sanft hoch- und herunterfährt",
            "Vorsteuerung aus der Kalibrierkurve, dann eine langsame Integralkorrektur - der Durchfluss pendelt sich ohne Überschwingen ein",
            "Verschmutzung = 1 - Durchfluss / kalibrierter Durchfluss bei derselben Leistung, für den aktuellen Filterweg",
            "Unterscheidet eine blockierte Pumpe oder einen verstopften Kreis (kein Durchfluss bei echter Leistung) von langsamer Verschmutzung",
            "Ein plötzlicher Sprung der Verschmutzung wird als geänderter Wasserweg gelesen (ein gedrehtes Ventil), nicht als Schmutz",
            "Der kalibrierte Durchfluss bei 100 % wird zur Verstärkung des Regelkreises und zur Skala der Durchflussanzeige",
          ],
        },
        {
          title: "Geräte und Einbau",
          points: [
            "Eine PWM-gesteuerte Kreislaufpumpe im Außenkreislauf",
            "Ein Durchflussmesser an RS-485 (Modbus RTU) im Kreislauf, vom Aquarium-Control-Knoten abgefragt",
            "Der Versorgungsdrucksensor am Eingang des Filterkopfs",
            "Ein Becken ohne Pumpe ist ein gültiges Profil: Pumpe und Zähler fehlen dann überall, und nichts meldet sie als ausgefallen",
          ],
        },
        {
          title: "Konfiguration",
          points: [
            "Die Leistung der Pumpe bei 100 % und ihr Nenndurchfluss (bis eine Kalibrierung ihn ersetzt)",
            "Der Solldurchfluss; die Schwelle für \"kein Durchfluss\", von der die anderen Dienste abhängen",
            "Ein Zeitplan - standardmäßig den ganzen Tag; die Dienste, die vom Durchfluss abhängen: Heizung, UV, Düngung, CO2",
          ],
        },
        {
          title: "Kalibrierung",
          text: [
            "Die Durchflusskurve wird über das Bedienfeld kalibriert: Die Pumpe steht, bis sich der Durchfluss beruhigt, fährt dann in einer festgelegten Zeit (standardmäßig 3 Minuten) von 0 auf 100 % und speichert l/h für jedes Prozent Leistung. Die Messwerte werden um die Rampe der Pumpe und das Aktualisierungsintervall des Sensors verschoben. Für jeden Filterweg wird eine Kurve gespeichert - nur der Biofilter und mit dem optionalen Filterpaket im Kreis. Eine durch einen Neustart unterbrochene Kalibrierung wird mit einer Meldung abgebrochen: Ihr Ergebnis wäre falsch.",
          ],
        },
        {
          title: "Wartung und Schutz",
          points: [
            "Der Verlauf der Verschmutzung über 30 Tage sagt voraus, wann der Filter gereinigt werden muss - das kommt in die Wartungsliste",
            "Kein Durchfluss hält Heizer und CO2 an; ein niedriger Wasserstand kann die Pumpe anhalten",
            "Meldungen: Durchfluss nicht erreichbar, nicht kalibriert, kein Durchfluss bei X % Leistung",
          ],
        },
      ],
    },
    {
      slug: "filtration",
      title: "Filterung",
      short: "Innenfilter als Dienste, ein Außenkreislauf mit Biofilter und einem optionalen Paket, das zu- und abgeschaltet wird.",
      lead: "Ein Becken kann gar keinen Filter haben, Innenfilter mit eigenen Pumpen, einen Außenkreislauf - oder alles zusammen. Das System kennt jeden Filter, sein Medienvolumen und seine Wirkung, und die Simulation rechnet seine biologische Arbeit mit.",
      sections: [
        {
          title: "Was er tut",
          points: [
            "Bis zu vier Filter im Profil: innen (im Becken, eigene Pumpe) oder außen (im Kreislauf)",
            "Ein fester äußerer Biofilter und beliebige optionale Filter - ein Paket, das gemeinsam in den Kreis geschaltet und herausgenommen wird",
            "Jeder Innenfilter ist ein Dienst: ein / aus, eigener Zeitplan, eigene Eltern, eine Relaisleitung am Knoten",
            "Der Biofilter arbeitet mit dem Durchfluss durch ihn - eine stehende Pumpe stoppt die Nitrifikation, und das System weiß das",
          ],
        },
        {
          title: "Geräte und Einbau",
          points: [
            "Innenfilter an den Relaisleitungen des Knotens (fünf am Aquarium-Control-Knoten)",
            "Ein Außentopffilter im Kreislauf; ein optionaler Filter (z. B. Aktivkohle oder Feinfilter) hinter einem Bypassventil",
            "Der Mensch dreht das Bypassventil und markiert das Paket als \"im Kreis\" - ab dann gilt die Durchflusskurve dieses Wegs",
          ],
        },
        {
          title: "Konfiguration",
          points: [
            "Für jeden Filter: die Art, der Name, das Medienvolumen, die Wirkung (niedrig / mittel / hoch), fest oder optional, innen oder außen",
            "Die Zeitpläne der Innenfilter (standardmäßig den ganzen Tag) und ob ein niedriger Wasserstand sie anhält",
          ],
        },
        {
          title: "Wie die Verschmutzung gemessen wird",
          figure: {
            pic: "aq-filter-clogging",
            alt: "Gleiche Pumpenleistung, 60 %: Der saubere Filter lässt 1400 l/h durch, der verschmutzte 980 l/h; auf dem Bildschirm dazwischen die Pumpenkurve und ein Punkt 30 % darunter",
            caption: "Gleiche Leistung, 60 %. Der saubere Filter lässt 1400 l/h durch, der verschmutzte 980: 30 % unter der Kurve",
            layout: "full",
          },
          text: [
            "Ein eigener Verschmutzungssensor ist nicht nötig, ein Durchflussmesser genügt. Das System kennt die Kurve der Pumpe: wie viele Liter pro Stunde sie bei jedem Prozent Leistung liefert, wenn der Filter sauber ist. Schmutz bremst das Wasser, und bei gleicher Leistung fließt weniger. Um wie viel Prozent der Durchfluss unter der Kurve liegt, so stark ist der Filter verschmutzt.",
          ],
          parts: [
            {
              title: "Woher die Kurve kommt",
              points: [
                "Die Kalibrierung startet man am Panel bei sauberem Filter. Die Pumpe fährt gleichmäßig von 0 auf 100 %, standardmäßig in 3 Minuten, und das System zeichnet den Durchfluss auf.",
                "Jeder Wasserweg hat seine eigene Kurve: nur der Biofilter oder der Biofilter zusammen mit den optionalen Filtern.",
                "Danach arbeitet die Pumpe wie immer: Sie hält den Zieldurchfluss und legt etwas Leistung zu, wenn der Filter sich zusetzt. Die Verschmutzung wird laufend berechnet, angehalten werden muss nichts.",
              ],
              link: { label: "Durchfluss kalibrieren", page: "calibration-flow" },
            },
            {
              title: "Was nicht als Verschmutzung gilt",
              points: [
                "Die Pumpe läuft, aber es fließt fast kein Wasser - sie ist blockiert oder der Kreislauf ist geschlossen. Das ist ein Fehler, keine Verschmutzung von 100 %.",
                "Der Wert ändert sich in wenigen Minuten um 15 % oder mehr - jemand hat ein Ventil gedreht, und das Wasser nimmt einen anderen Weg. So schnell sammelt sich kein Schmutz.",
              ],
            },
            {
              title: "Wann reinigen",
              points: [
                "Aus den letzten 30 Tagen seit der vorigen Reinigung sieht das System, wie schnell die Verschmutzung wächst, und die Wartungsliste zeigt die verbleibenden Tage.",
                "Wird der Zieldurchfluss selbst bei voller Leistung nicht erreicht, erscheint eine Warnung.",
              ],
              link: { label: "Die Wartungsliste", page: "maintenance#the-maintenance-list" },
            },
            {
              title: "Ein Biofilter in der richtigen Größe",
              text: [
                "Ein Biofilter mit genügend Volumen pendelt sich nach einiger Zeit ein: Die Bakterien bauen Organisches so schnell ab, wie es ankommt, und er setzt sich dann kaum noch zu. Im Diagramm ist das eine flache Linie. Wächst die Verschmutzung Monat für Monat weiter, ist der Filter höchstwahrscheinlich zu klein für das Becken, oder grober Schmutz gelangt hinein.",
              ],
              link: { label: "Der Biofilter-Rechner", page: "filtration#the-biological-filter" },
            },
          ],
        },
        {
          title: "Wartung",
          points: [
            "\"Filter gereinigt\" wird mit Datum erfasst; danach kann die Durchflusskurve neu kalibriert werden",
            "Der Verlauf der Verschmutzung sagt, wann die nächste Reinigung fällig ist",
            "Die Filter erscheinen in der Szene des Beckens - die Rotoren der Innenfilter drehen sich, solange sie laufen",
          ],
        },
      ],
    },
    {
      slug: "heating",
      title: "Heizung",
      short: "Ein Thermostat mit Verriegelungen: nie ohne Durchfluss, bei niedrigem Wasserstand oder ausgefallenem Sensor.",
      lead: "Der Heizer ist das Gerät, das im Becken den größten Schaden anrichten kann. Das System hält die Temperatur in ihrem Band und lässt den Heizer aus, wann immer Heizen nicht sicher wäre.",
      sections: [
        {
          title: "Was er tut",
          points: [
            "Ein Thermostat zwischen \"ein unter\" und \"aus über\" - das Band in °C",
            "Zwangsweise aus bei ausgefallenem oder veraltetem Wassertemperatursensor",
            "Wahlweise aus ohne Durchfluss (das Wasser trägt die Wärme nicht weg) und bei niedrigem Wasserstand (der Heizer könnte aus dem Wasser ragen)",
            "Überhitzung - die Temperatur einen festgelegten Abstand über dem Band - schaltet den Heizer ab und löst Alarm aus",
            "Ein Heizer ohne Temperatursensor bleibt mit einer Warnung aus - nie blind heizen",
            "Die Raumtemperatur wird ebenfalls gemessen und geht in den Verlauf und die Statistik ein",
          ],
        },
        {
          title: "Geräte und Einbau",
          points: [
            "Ein Heizer an einem Relais des Aquarium-Control-Knotens; ein Wassertemperaturfühler; ein Raumtemperatursensor",
            "Im Außenkreislauf sitzt der Heizer hinter dem Filter - daher die Verriegelung mit dem Durchfluss",
          ],
        },
        {
          title: "Konfiguration und Einstellungen",
          points: [
            "Das Band; die Leistung des Heizers (sie geht in die Energiestatistik ein)",
            "Sein Zeitplan (standardmäßig den ganzen Tag) und sein Elternteil - die Filterung",
            "Die Sicherheitszellen: Halt ohne Durchfluss, bei niedrigem Wasserstand, der Überhitzungsabstand",
          ],
        },
        {
          title: "Schutz",
          points: [
            "Die Sicherheitsmatrix entscheidet, was immer der Zeitplan sagt",
            "Eine Warnung, wenn die Temperatur länger als eingestellt außerhalb ihres Bands bleibt",
          ],
        },
      ],
    },
    {
      slug: "aeration",
      title: "Belüftung und Sauerstoff",
      short: "Nach Zeitplan oder nach gelöstem O2; bei Sauerstoffnot zwangsweise ein, was immer eingestellt ist.",
      lead: "Ein Pflanzenaquarium mit CO2 braucht tagsüber wenig Belüftung und nachts mehr. Das System belüftet nach Zeitplan - oder nach dem tatsächlich im Wasser gelösten Sauerstoff, wenn eine Sonde da ist.",
      sections: [
        {
          title: "Was er tut",
          points: [
            "Zeitplanmodus - Fenster über den Tag",
            "AUTO - nach gelöstem O2 in %, mit der Sonde eines Water-Quality-Moduls",
            "Eine ausgefallene oder veraltete O2-Sonde fällt von selbst auf den Zeitplan zurück",
            "O2 unter der Notschwelle (standardmäßig 70 %) schaltet die Belüftung in jedem Modus ein, auch wenn sie ausgeschaltet ist",
            "Zu wenig O2 für CO2 schließt das CO2-Ventil - die Sicherheit der Fische zuerst",
          ],
        },
        {
          title: "Geräte",
          points: [
            "Eine Luftpumpe an einem Relais des Basisknotens; ihre Leistung für die Statistik",
            "Eine Sauerstoffsonde (optional) am Water-Quality-Knoten",
          ],
        },
        {
          title: "Zonen",
          text: ["Sauerstoffzonen, wie für ein Pflanzenaquarium vereinbart: rot unter 50 %, gelb 50 - 70 %, grün 70 - 110 %, gelb 110 - 130 %, rot über 130 %."],
        },
      ],
    },
    {
      slug: "water-change",
      title: "Wasserwechsel",
      short: "Das Frischwasser des Tages in gemessenen Portionen, abgesichert gegen fehlende Versorgung, ein hängendes Ventil und Überlauf; die Kartuschen gezählt.",
      lead: "Kleine tägliche Wasserwechsel halten die Chemie gleichmäßig - das Gegenteil eines großen wöchentlichen Wechsels. Das System gibt dem Becken jeden Tag seinen Anteil Frischwasser in gleichen Portionen und misst jeden Liter.",
      sections: [
        {
          title: "Was er tut",
          points: [
            "Ein täglicher Prozentsatz des Beckenvolumens in gleichen Portionen zu festen Zeiten",
            "Eine Portion ist eine zeitlich begrenzte Freigabe des Frischwasserventils, vom Zähler gemessen und geschlossen, wenn sie voll ist",
            "Schutz: kein Versorgungsdruck, kein Fortschritt am Zähler, eine Zeitüberschreitung, Überlauf, ein undichtes Ventil (der Zähler läuft bei geschlossenem Ventil)",
            "Nach einem Neustart wird eine laufende Portion geschlossen und vom Zähler abgerechnet - nie blind fortgesetzt",
            "Zeitumstellungen werden berücksichtigt: Eine übersprungene Stunde verschiebt die Portion, eine doppelte führt sie einmal aus",
          ],
        },
        {
          title: "Geräte und Einbau",
          points: [
            "Ein Frischwasserventil (zeitbegrenzter Ausgang), ein Volumenzähler, ein Versorgungsdrucksensor",
            "Ein Überlauf- und ein Niedrigstandschalter; der Überlauf stoppt das Frischwasser sofort",
            "Ein Frischwasserfilter mit bis zu drei Kartuschen",
          ],
        },
        {
          title: "Konfiguration",
          points: [
            "Das Beckenvolumen, der tägliche Prozentsatz, die Zeiten der Portionen",
            "Die Werte des Schutzes: die Zeit ohne Fortschritt, das Leckvolumen und sein Zeitfenster",
            "Die Kartuschen: Namen und ihre Kapazität in Litern, beim Wechsel eingegeben",
          ],
        },
        {
          title: "Wartung",
          points: [
            "Jede Kartusche: die Liter seit dem Wechsel, der verbleibende Anteil, die verbleibenden Tage beim täglichen Wechsel",
            "Warn- und Fehlerschwellen je Kartusche; \"Kartusche gewechselt\" setzt eine zurück",
            "Der Plan für heute und was erledigt ist - auf der Karte des Dienstes",
          ],
        },
      ],
      docs: "/docs/modules/aquarium/water/",
    },
    {
      slug: "co2",
      title: "CO2",
      short: "Nach dem pH-Abfall von der Morgenbasis - nur in der Lichtphase; Flasche und Blasen überwacht.",
      lead: "CO2 lässt ein Pflanzenaquarium wachsen - und zu viel davon tötet Fische. Das System dosiert es nach dem, was das Wasser zeigt, nur solange die Pflanzen es nutzen können, und überwacht die ganze CO2-Leitung.",
      sections: [
        {
          title: "Regelmodi",
          points: [
            "pH-Abfall (Standard) - das Ziel ist die Morgenbasis minus 1,0; die Basis ist der mittlere pH der letzten 10 Minuten vor dem Fenster, einmal am Tag",
            "pH-Ziel - mit zwei Hysteresefeldern",
            "CO2 in mg/l - ein pH-Ziel, berechnet über den letzten KH-Test",
            "Zeitplan - das ganze Fenster",
          ],
        },
        {
          title: "Das Fenster",
          text: [
            "Nie im Dunkeln: Das Fenster ist die Lichtphase aus dem echten Plan der verbundenen Leuchte, mit Abständen davor und danach - CO2 beginnt vor dem Licht, damit es da ist, wenn die Photosynthese anfängt. Ohne Leuchte - ein Zeitplan.",
          ],
        },
        {
          title: "Geräte und Einbau",
          points: [
            "Ein CO2-Control-Knoten: eine pH-Sonde mit ihrer Temperatur, ein Manometer, ein Blasenzähler, ein CO2-Ventil",
            "Gasflaschen (der Druck fällt mit dem Rest) oder Flüssig-CO2 (der Dampfdruck hält, bis die Flüssigkeit verbraucht ist - das verbrauchte Gas wird aus den Blasen gezählt)",
          ],
          cards: [
            {
              label: "Die Sondenkammer",
              text: "Alle Sonden in einer Kammer an der Hauptleitung: Das Wasser um sie ist ruhig, und keine muss im Becken hängen",
              page: "water-quality#the-probe-chamber",
              pic: "aq-probe-chamber",
            },
            {
              label: "Das CO2-System",
              text: "Ein Reaktor, der das Gas löst, Fremdgase selbst ableitet und bei der Wartung nichts verliert",
              page: "co2-system#the-co2-system-of-rasbora",
              pic: "co2-circulating-mode",
            },
            {
              label: "Die CO2-Generatorstation",
              text: "In den Flaschen ist Gas, keine Flüssigkeit: Der Druck fällt gleichmäßig mit jedem Gramm, das Manometer zeigt also immer, wie viel übrig ist",
              page: "co2-generator-station#the-storage",
              pic: "co2-station-scheme",
            },
          ],
        },
        {
          title: "Die Leitung im Blick",
          points: [
            "Ventil offen und eingeschwungen: Blasen außerhalb ihres Bands - \"Druckminderer nachstellen\"",
            "Ventil geschlossen: jede Blase - das Ventil ist undicht",
            "Der Verlauf des Drucks - die verbleibenden Tage; eine Nachfüllung am Drucksprung erkannt",
            "Tagesdruck und Blasen 60 Tage lang gespeichert",
          ],
        },
        {
          title: "Schutz",
          points: [
            "pH unter seinem Minimum oder O2 unter seinem Minimum schließt das Ventil - ein Fehler",
            "Wahlweise: kein Durchfluss, niedriger Wasserstand",
            "Eine ausgefallene pH-Sonde - der Zeitplan; noch keine Basis - der Zeitplan bis zum nächsten Fenster",
            "Das Ventil ist eine 60-Sekunden-Freigabe, solange nötig erneuert - eine ausgefallene Steuerung schließt es",
            "Während die pH-Sonde kalibriert wird, bleibt das Ventil zu",
          ],
        },
      ],
    },
    {
      slug: "fertilizers",
      title: "Dünger",
      short: "Fünf Kanäle vor der Photosynthese dosiert; Flaschen in ml, die Dosis gegen den Füllstand geprüft, zwei Kalibrierassistenten.",
      lead: "Dünger wirkt, wenn er im Wasser ist, sobald das Licht angeht. Das System dosiert jeden Kanal einmal am Tag vor dem Licht, weiß, wie viel in jeder Flasche ist, und belegt jede Dosis am Füllstand.",
      sections: [
        {
          title: "Was er tut",
          points: [
            "Fünf Kanäle, vom Nutzer benannt (N, P, K, Fe, Micro), jeder mit seiner Tagesmenge in ml",
            "Eine Dosis pro Kanal und Tag: zu einer festen Zeit oder eine feste Zahl von Minuten, bevor das Licht angeht",
            "Die Kanäle laufen nacheinander mit einer Pause; eine verpasste Zeit wird innerhalb von 2 Stunden nachgeholt",
            "Jede Dosis ist ein zeitbegrenztes Fenster der Pumpe - der Knoten beendet es selbst",
            "Der Strom der Pumpe muss im Lauf in seinem Band bleiben - Trockenlauf oder Blockade zeigen sich sofort",
          ],
        },
        {
          title: "Flaschen und die tägliche Prüfung",
          points: [
            "Die Füllstände der Flaschen in ml über die Kalibriertabelle jeder Flasche gelesen; eine Reservewarnung; die verbleibenden Tage nach der Tagesmenge",
            "Einmal am Tag, vor der Dosis, wird der Abfall des Füllstands seit der letzten Nachfüllung mit den abgegebenen ml verglichen",
            "Über 5 % - eine Warnung, über 10 % - ein Fehler: Ein verstopfter Schlauch oder eine undichte Leitung wird innerhalb eines Tages gefunden",
            "Eine Nachfüllung wird am Sprung des Füllstands nach oben erkannt",
          ],
        },
        {
          title: "Kalibrierung",
          figure: {
            pic: "aq-fert-calibration",
            alt: "Kalibrierung in vier Schritten: eine leere Flasche, Wasser in abgemessenen Portionen, die Pumpe saugt das Wasser ab, eine Flasche mit Dünger",
            caption: "Leere Flasche - Wasser in abgemessenen Portionen - die Pumpe saugt sie bis zum Boden leer - der Dünger ist drin, das System arbeitet",
            layout: "full",
          },
          text: [
            "Um genau zu dosieren, muss das System zwei Dinge wissen: wie viel Flüssigkeit in jeder Flasche ist und wie viel jede Pumpe pro Sekunde fördert. Beides misst es selbst, mit gewöhnlichem Wasser.",
          ],
          parts: [
            {
              title: "Was Sie nicht brauchen",
              points: [
                "Zusätzliche Geräte: Ein Messbecher genügt",
                "Eingriffe in die Mechanik: Pumpen, Schläuche und Sensoren bleiben, wo sie sind, nichts wird abgeklemmt",
                "Einen Stillstand des Aquariums: Strömung, Filterung und die übrigen Dienste laufen weiter, nur das Dosieren wartet",
                "Fachwissen: Die Oberfläche führt durch jeden Schritt, und Fragen beantwortet der KI-Assistent",
              ],
            },
            {
              title: "So läuft es ab",
              steps: [
                "Leeren Sie eine Flasche - eine, mehrere oder alle auf einmal - und starten Sie die Kalibrierung. Das System merkt sich den leeren Stand.",
                "Gießen Sie eine abgemessene Portion gewöhnliches Wasser ein und drücken Sie den Knopf. Das System wartet, bis sich der Pegel beruhigt, und speichert den Punkt.",
                "Wiederholen Sie das, bis die Flasche voll ist, und schließen Sie ab: Der Füllstandssensor ist kalibriert.",
                "Starten Sie die Kalibrierung der Pumpe. Die Flasche ist schon voll, vorzubereiten ist nichts.",
                "Die Pumpe saugt das Wasser in Portionen ab, bis der Sensor eine leere Flasche meldet. Das Volumen geteilt durch die Laufzeit der Pumpe ist ihre Förderrate.",
                "Füllen Sie den Dünger ein - das System kehrt zum normalen Betrieb zurück.",
              ],
            },
            {
              title: "Welche Portion passt",
              text: [
                "Wie oft Sie nachgießen, ergibt sich aus dem Flaschenvolumen geteilt durch die Portion. Bei 2 l und einer Portion von 100-200 ml sind es 10-20 Mal, und das reicht meistens. Je mehr Punkte, desto genauer kennt das System die Form der Flasche.",
              ],
              points: [
                "Die Portion sollte ohne Rest in das Volumen der Flasche passen",
                "Eine zu kleine Portion hilft nicht: Der Sensor muss merken, dass der Pegel gestiegen ist",
                "Das Wasser aus den Flaschen landet im Becken: Fünf Flaschen mit 2 l sind 10 l. Nehmen Sie Wasser, das sich für einen Wasserwechsel eignet",
              ],
            },
          ],
          links: [{ label: "Füllstände der Flaschen: die Kalibrierung in der Oberfläche", page: "calibration-bottles" }],
        },
        {
          title: "Geräte",
          points: [
            "Ein Nutrient-Dosing-Knoten: fünf Schlauchpumpen mit Strommessung, fünf Füllstandssensoren der Flaschen",
            "Ein niedriger Wasserstand im Becken kann das Dosieren anhalten",
          ],
        },
      ],
    },
    {
      slug: "water-quality",
      title: "Sonden und Wasserqualität",
      short: "pH, O2, Leitfähigkeit/TDS, NO3, NH4 in Zonen; Kalibrierung Schritt für Schritt mit Referenzlösungen; manuelle Tests gegen die Sonden verglichen.",
      lead: "Jede Entscheidung des Systems beruht auf seinen Sonden - deshalb werden die Sonden so sorgfältig geprüft wie das Wasser. Die Kalibrierung ist ein geführtes Verfahren, und jeder manuelle Test wird mit der Sonde verglichen, die er prüft.",
      sections: [
        {
          title: "Was gemessen wird",
          points: [
            "pH (mit seiner Temperatur), gelöster O2 in % und mg/l, Leitfähigkeit mit TDS (Leitfähigkeit x 0,64), NO3, NH4, Wasser- und Raumtemperatur",
            "Jede Sonde optional; jeder Wert mit seinen grünen / gelben / roten Zonen, ein Ziel dort, wo er geregelt wird",
            "Eine ausgefallene Sonde ist ein Fehler; ein veralteter Messwert wird verworfen, und die Regelung fällt zurück",
          ],
        },
        {
          title: "Kalibrierung der Sonden",
          text: [
            "Ein Assistent Schritt für Schritt: jede Referenzlösung der Reihe nach - pH 7,00 / 4,01, Leitfähigkeit 1413 µS/cm, NO3 10 / 100 mg/l, NH4 1 / 10 mg/l, O2 100 % an Luft. Der Live-Wert wird alle 2 Sekunden abgefragt und gilt als \"stabil\", wenn fünf Werte in der Toleranz bleiben; der Mensch speichert den Punkt. Die Zusammenfassung zeigt den Offset und mit zwei Punkten die Steigung.",
            "Solange eine Sonde in einer Lösung steckt, nutzen die Prozesse sie nicht: CO2 hält sein Ventil zu, die Wasserqualität veröffentlicht keinen Wert, es gibt keine Zonenalarme. Abbrechen oder Speichern bringt die Sonde zurück.",
          ],
        },
        {
          title: "Manuelle Tests",
          points: [
            "KH, pH, NO3, NH4 und andere mit Datum und Autor erfasst",
            "Ein Test, jünger als 6 Stunden, der über eine Toleranz hinaus von der Sonde abweicht - \"Kalibrieren: pH zeigt X, Test Y\"",
            "Erinnerungen: manuelle Tests fällig, Kalibrierung der Sonde fällig, nach ihren Intervallen",
            "Die KH aus dem letzten Test macht aus einem CO2-Ziel in mg/l ein pH-Ziel",
          ],
        },
        {
          title: "In den Händen der KI",
          text: ["Der Dauertest auf dem Kamerafoto ist eine unabhängige CO2-Messung - das Konzept: Die KI prüft daran die Kalibrierung der pH-Sonde."],
        },
      ],
      docs: "/docs/modules/aquarium/water/",
    },
    {
      slug: "uv",
      title: "UV-Klärer",
      short: "Nach Zeitplan, Lampenstunden gezählt, an den Wechsel erinnert; aus ohne Durchfluss.",
      lead: "Ein UV-Klärer befreit das Wasser von Algensporen und freien Bakterien - wenn seine Lampe noch arbeitet. Das System betreibt ihn nach Zeitplan und zählt jede Stunde der Lampe.",
      sections: [
        {
          title: "Was er tut",
          points: [
            "Läuft nach seinem Zeitplan; sein Elternteil ist die Filterung - kein Durchfluss, kein UV",
            "Zählt die Stunden der Lampe; eine Erinnerung an den Wechsel nach ihrer Lebensdauer",
            "Eine im System nie gewechselte Lampe ist \"nicht eingerichtet\" - die Wartungsliste bittet, ihre Lebensdauer einzutragen",
            "Eine Behandlung ist ein manueller Eingriff eines Fachmanns - erfasst, nicht geplant",
          ],
        },
        {
          title: "Geräte",
          points: ["Ein UV-Klärer an einem Relais des Basisknotens, im Kreislauf; seine Leistung für die Statistik"],
        },
      ],
    },
    {
      slug: "light",
      title: "Licht",
      short: "Das Licht des Tages in Wh festgelegt und genau gehalten - Spektrum, Kurven, Jahreszeiten, Programme, die Leistung jedes Kanals gemessen.",
      lead: "Das Lichtmodul macht das Licht von einer Nebenwirkung der Einstellungen zu einer geregelten Zufuhr: Die Tagesenergie ist das Ziel, alles andere wird daraus berechnet.",
      sections: [
        {
          title: "Was er tut",
          points: [
            "Das Ziel ist Wh pro Tag; eine Tabelle je Minute und Kanal hält das Spektrum und die Form der Kurve und trifft die Wh des Tages genau",
            "Wenn die Leuchte das Ziel nicht schafft, zeigt das Bedienfeld die Differenz, statt sie zu verstecken",
            "Sanfte Übergänge bei jeder Änderung; der Schnelltest spielt den Tag in Minuten ab",
          ],
        },
        {
          title: "Einstellungen",
          points: [
            "Spektrumvorlagen - der Anteil jedes Kanals",
            "Tageskurven - die Form des Tages",
            "Wochen-, Monats- und Jahresprofile und Programme - die Jahreszeiten",
            "Jede Leuchte führt ihre eigene Bibliothek - ein Aquarium ist ein abgeschlossenes System",
          ],
        },
        {
          title: "Geräte und Anschluss",
          gallery: { caption: "Prototyp", pics: [{ pic: "light-node-prototype-1", alt: "Der Prototyp des Lichtknotens (1)" }, { pic: "light-node-prototype-2", alt: "Der Prototyp des Lichtknotens (2)" }, { pic: "light-node-prototype-3", alt: "Der Prototyp des Lichtknotens (3)" }] },
          points: [
            "Ein Light-Control-Knoten: acht Hauptkanäle, jeder mit Leistungstreiber und Leistungssensor (die vorgegebenen und die gemessenen Watt), vier externe Dimmerkanäle",
            "Ein Bedienteil-Knoten: ein Display, drei Tasten (Automatik, ein kurzer und ein langer manueller Druck), ein Summer",
            "Der Knoten ist dafür ausgelegt, die Watt jedes Kanals unabhängig von den LEDs zu halten (konstante Leistung mit Rückführung) - die Zahl ist physikalisch, keine Schätzung",
          ],
        },
        {
          title: "Schutz",
          text: [
            "Das Licht ist auf vier Ebenen geschützt. Die ersten beiden arbeiten im Knoten selbst und hängen weder vom Server noch vom Netzwerk ab.",
          ],
          parts: [
            {
              title: "1. Die Leistungsgrenze des Kanals",
              text: [
                "Die Höchstleistung jedes Kanals stellt man in der Oberfläche ein, gespeichert ist sie im Knoten, auch ohne Strom. Welcher Befehl auch kommt, der Knoten überschreitet die Grenze nicht und meldet, dass der Kanal begrenzt ist. Ein Kanal ohne Grenze schaltet sich nicht ein.",
              ],
              link: { label: "Wo man die Grenze des Kanals einstellt", page: "light-setup#2-the-channels-in-the-system" },
            },
            {
              title: "2. Ständige Kontrolle im Knoten",
              text: [
                "Dieselbe Rückführung, die die Sollwatt hält, achtet auch auf Fehler. Den Strom jedes Kanals misst der Knoten mehr als zehnmal pro Sekunde.",
              ],
              points: [
                "Die Leistung liegt über der Grenze - der Knoten senkt sie sofort und schaltet den Kanal ab, wenn das nicht hilft",
                "Ein LED-Strang ist unterbrochen oder der Sensor schweigt - der Kanal wird abgeschaltet",
                "Der Kanal ist aus, aber es fließt Strom - der Knoten meldet einen defekten Treiber",
                "Ein wegen eines Fehlers abgeschalteter Kanal kommt erst zurück, wenn der Fehler quittiert oder der Knoten neu gestartet ist",
              ],
              link: { label: "Der Knoten, die Treiber und die Leistungssensoren", page: "light#equipment-and-connection" },
            },
            {
              title: "3. Die Verbindung des Knotens zum System",
              text: [
                "Jede Sekunde bestätigt der Knoten, dass er arbeitet. Schweigt er einige Sekunden, meldet das System, dass der Knoten nicht antwortet. Hängt das Programm des Knotens selbst, startet ein Watchdog es neu; während des Neustarts ist das Licht aus.",
                "Ist das System weg, der Knoten aber in Betrieb, hält er die zuletzt eingestellte Leistung, und die ersten beiden Schutzebenen wirken weiter.",
              ],
              link: { label: "Wie das System einen Fehler meldet", page: "safety#signaling" },
            },
            {
              title: "4. Die Prüfung im System",
              text: [
                "Der Lichtprozess vergleicht die gemessenen Watt mit den vorgegebenen. Fehlt einem Kanal mehr als die Toleranz und länger als die eingestellte Zeit, erscheint ein Fehler mit beiden Zahlen. So zeigen sich ein ausgefallener LED-Strang, ein defekter Treiber oder ein schlechter Kontakt.",
              ],
              link: { label: "Stufen der Meldungen", page: "safety#message-levels" },
            },
          ],
        },
      ],
      docs: "/docs/modules/aquarium/light/",
    },
    {
      slug: "safety",
      title: "Sicherheit und Signalisierung",
      short: "Eine Matrix von Regeln - jede Bedingung gegen jeden Dienst; LEDs und Summer, Meldestufen, Ruhezeiten.",
      lead: "Die Sicherheit ist nicht über die Module verstreut: Eine einzige Auswertung entscheidet, was jede gemessene Bedingung mit jedem Dienst macht - und jedes Modul folgt ihrem Urteil, was immer sein Zeitplan sagt.",
      sections: [
        {
          title: "Die Sicherheitsmatrix",
          points: [
            "Bedingungen: niedriger Wasserstand, Überlauf, kein Durchfluss, O2 kritisch niedrig, O2 zu niedrig für CO2, pH zu niedrig, Überhitzung, ein ausgefallener Temperatursensor",
            "Gegen jeden vorhandenen Dienst: anhalten, zwangsweise einschalten oder Alarm - eine Zelle je Paar",
            "Zeilen nur für Bedingungen, die die Geräte des Beckens messen, Spalten nur für seine Dienste",
            "Die Schwellen sind die echten Einstellungen, die die Prozesse lesen; eingebaute Zellen sind gesperrt",
          ],
        },
        {
          title: "Abhängigkeiten zwischen Diensten",
          points: [
            "Jeder Dienst hat Eltern: Heizung, UV und Düngung hängen von der Filterung ab, CO2 von der Filterung und dem Licht",
            "Ein ausgeschaltetes Elternteil sperrt seine Abhängigen; ein stehendes hält sie an",
            "Ein Zeitplankonflikt - ein Dienst geplant, während sein Elternteil es nicht ist - wird in den Einstellungen markiert",
          ],
        },
        {
          title: "Signalisierung",
          points: [
            "Status-LEDs an den Knoten zeigen den schlechtesten Zustand; Summer ertönen für die gewählten Meldegruppen",
            "Meldestufen je Dienst - wie eine Warnung oder ein Fehler klingt: stumm, dauerhaft, N Pieptöne alle S Sekunden",
            "Ruhezeiten: Warnungen stumm, Fehler ab einer festgelegten Stufe",
            "Ohne die Steuerung fallen die Knoten auf ihre eigene Alarm-LED zurück",
          ],
        },
      ],
      docs: "/docs/modules/aquarium/maintenance/",
    },
    {
      slug: "maintenance",
      title: "Wartung und Service",
      short: "Die Wartungsliste mit verbleibenden Tagen, Wartungsphasen, Verlauf, Fotos, Sicherungen.",
      lead: "Das System sagt dem Besitzer, wo Hände gebraucht werden und wann - und macht die Arbeit selbst sicher: Eine Wartungsphase schaltet ab, was die Arbeit verlangt, und stellt am Ende alles wieder her.",
      sections: [
        {
          title: "Die Wartungsliste",
          points: [
            "Auf dem Server aus denselben Daten berechnet, die das Dashboard zeichnet: Reinigungen, Wechsel, Nachfüllungen, Kalibrierungen, manuelle Tests",
            "Jeder Eintrag in seiner Zone: rot - ein Fehler oder ein aufgebrauchter Vorrat; gelb - bald; mit den verbleibenden Tagen",
            "Neue Verbrauchsmaterialien, die im System nie eingerichtet wurden, kommen zuerst - \"Kapazität eintragen\"",
          ],
        },
        {
          title: "Wartungsphase",
          points: [
            "Den Normalzustand speichern - welche Dienste an sind, ihre AUTO-Modi, das Licht, die ausgeschalteten Geräte",
            "Eine Phase starten - der Countdown; währenddessen nur kritische Meldungen (Überlauf, Sauerstoff, pH, Überhitzung)",
            "Am Ende - oder bei Stopp - wird der Normalzustand von selbst wiederhergestellt und protokolliert",
          ],
        },
        {
          title: "Werkzeuge für den Service",
          points: [
            "Die Dienstkarten: Zustand, Wert, Zeitplan und Einstellungen jedes Dienstes auf einen Blick",
            "Geräte einzeln ein- und ausgeschaltet - physisch aus",
            "Das Profil: das Becken, Fische und Pflanzen, Filter, Geräte, CO2, Nährstoffe, der Standort, die verantwortliche Person",
            "Der Verlauf jedes Werts, Statistiken mit dem Energieverbrauch, das Änderungsprotokoll",
            "Eine Fotogalerie mit der Analyse der KI; Sicherungen der ganzen Konfiguration - speichern, herunterladen, auf ein anderes Becken anwenden",
          ],
        },
      ],
      docs: "/docs/modules/aquarium/maintenance/",
    },
  ],

  partners: {
    seoTitle: "Für Hersteller von Aquarientechnik",
    description: "Für Hersteller von Aquarienleuchten, Pumpen, Dosierern und Steuerungen: eine neue Funktion in Ihrem Gerät, gemeinsame Steuerung, eine modulare Linie, KI.",
    eyebrow: "Für Gerätehersteller",
    line: "Sie bauen Pumpen, Leuchten, CO2-Anlagen oder Steuerungen? So passen Ihre Geräte in dieses System",
    lineLink: "Für Gerätehersteller",
  },
};
