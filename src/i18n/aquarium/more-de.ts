import type { AqMore } from "./types";
import { articlesDe, articlesMetaDe } from "./articles-de";
import { EQUIPMENT } from "./equipment";
import { SYSTEM } from "./system";
import { AUTONOMY } from "./autonomy";

// The calibration pages, the light setup guide and the processes with the demo's popups
// (the user, 2026-11-01). Facts from rasbora-aquarium (the wizards, the light control).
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
      short: "Was kalibriert werden muss, wie oft, und wie das System daran erinnert.",
      lead: "Mit der Zeit misst ein Sensor etwas daneben, und der Schlauch einer Pumpe nutzt sich ab. Die Kalibrierung macht die Zahlen wieder richtig. Das System erinnert Sie rechtzeitig, führt Sie Schritt für Schritt und hält das Ergebnis fest.",
      sections: [
        {
          title: "Was kalibriert wird",
          text: [
            "Jede Kalibrierung hat ihre eigene Seite: wozu sie dient, wie sie geht und was sie bringt.",
          ],
          cards: [
            { label: "Sonden: pH, EC, NO3, NH4, O2", text: "Mit Referenzlösungen, an einem oder zwei Punkten", page: "calibration-probes", pic: "cl-probes" },
            { label: "Die Durchflusskurve", text: "Die Pumpe von null bis voll, daneben der Durchflussmesser", page: "calibration-flow", pic: "cl-flow" },
            { label: "Füllstände der Düngerflaschen", text: "Aus der Höhe in der Flasche werden Milliliter", page: "calibration-bottles", pic: "cl-bottles" },
            { label: "Dosierpumpen", text: "Was jede Pumpe pro Sekunde wirklich fördert", page: "calibration-pumps", pic: "cl-pumps" },
            { label: "Abgleich mit externen Messgeräten", text: "Sensoren gegen ein Messgerät, dem Sie trauen - in Entwicklung", page: "calibration-cross-checks", pic: "cl-cross" },
          ],
        },
        {
          title: "Wie das System die Termine im Blick behält",
          text: [
            "Alles liegt an einem Ort: Service -> Calibration. Jede Karte zeigt, ob die Kalibrierung gemacht wurde, wann, und ob sie wieder fällig ist; bei einer Sonde auch, wer es war.",
          ],
          points: [
            "Es erinnert von selbst. Voreingestellt: pH alle 30 Tage, EC 60, NO3 und NH4 14, Sauerstoff 90. Die Abstände können Sie ändern",
            "Es zweifelt. Passt Ihr Tropfentest nicht zur Sonde, zeigt das System beide Zahlen und bittet um eine Kalibrierung",
            "Was noch nie kalibriert wurde, steht in der Wartungsliste ganz oben",
            "Während Sie kalibrieren, hören die Prozesse nicht auf diese Sonde: kein Fehlalarm",
            "Üben können Sie in der Demo: An einem simulierten Knoten übernimmt der Assistent auch Ihren Teil",
          ],
          shot: { name: "aq-service-calibration", caption: "Service - Calibration: eine Karte je Kalibrierung mit Zustand und letztem Datum" },
        },
      ],
    },
    {
      slug: "calibration-probes",
      group: "calibration",
      title: "Sonden: pH, EC, NO3, NH4, O2",
      short: "Der Assistent führt von Lösung zu Lösung und sagt selbst, wann der Messwert stabil ist.",
      lead: "Eine Sonde prüft man in einer Lösung, deren Wert genau bekannt ist. Der Assistent sagt, was als Nächstes kommt, wartet, bis sich der Messwert beruhigt, und berechnet die Korrektur.",
      sections: [
        {
          title: "Warum zwei Punkte",
          text: [
            "Eine Sonde kann auf zwei Arten falsch liegen. Entweder zeigt sie überall um denselben Betrag zu viel oder zu wenig - das ist der Offset. Oder der Fehler wächst entlang der Skala - das ist die Steigung.",
            "Eine Lösung zeigt nur den Offset, zwei zeigen beides. Deshalb kalibriert man pH, NO3 und NH4 an zwei Punkten. Für Leitfähigkeit und Sauerstoff genügt einer.",
          ],
        },
        {
          title: "Die Verfahren",
          text: [
            "Spülen Sie die Sonde vor jeder Lösung mit destilliertem Wasser. „Stabil“ sagt, wie weit die Messwerte auseinanderliegen dürfen, damit der Assistent sie annimmt.",
          ],
          partsGrid: "plain",
          parts: [
            { title: "pH - zwei Punkte", text: ["Eine Glaselektrode. Zuerst Puffer pH 7,00, dann pH 4,01. Stabil: innerhalb von 0,02 pH."] },
            { title: "EC - ein Punkt", text: ["Eine Leitfähigkeitszelle. Standard 1413 µS/cm bei etwa 25 °C, ohne Luftblasen an der Zelle. Stabil: innerhalb von 5 µS/cm."] },
            { title: "NO3 - zwei Punkte", text: ["Eine ionenselektive Elektrode. Lassen Sie sie erst im schwächeren Standard stehen, dann 10 und 100 mg/l. Stabil: innerhalb von 0,6 mg/l."] },
            { title: "NH4 - zwei Punkte", text: ["Eine ionenselektive Elektrode. 1, dann 10 mg/l; die Membran nicht berühren. Stabil: innerhalb von 0,02 mg/l."] },
            { title: "O2 - ein Punkt", text: ["An der Luft, ohne Lösung: Eine trockene Membran in feuchtegesättigter Luft entspricht 100 %. Stabil: innerhalb von 1 %."] },
          ],
        },
        {
          title: "Der Assistent Schritt für Schritt",
          steps: [
            "Öffnen Sie Service -> Calibration und drücken Sie auf der Karte der Sonde Calibrate. Der Assistent nennt die Lösungen und sagt, was das System währenddessen tut.",
            "Nehmen Sie die Sonde aus dem Becken, spülen Sie sie und drücken Sie Begin.",
            "Stellen Sie sie in die erste Lösung. Der Messwert erneuert sich alle 2 Sekunden.",
            "Warten Sie. Stimmen fünf Werte nacheinander überein, ist der Messwert stabil - drücken Sie Record.",
            "Ebenso mit der zweiten Lösung.",
            "Sehen Sie sich die Korrektur an und drücken Sie Save. Sie wird mit Datum und Ihrem Namen gespeichert.",
          ],
          shot: { name: "aq-cal-ph", caption: "Der pH-Assistent: zwei Referenzpunkte; der Prozess ignoriert die Sonde und hält CO2 währenddessen zu" },
        },
        {
          title: "Währenddessen im System",
          text: [
            "Eine Sonde im Puffer zeigt den Puffer, nicht Ihr Becken. Deshalb hört das System nicht auf sie, bis Sie fertig sind - höchstens 30 Minuten.",
          ],
          points: [
            "Solange Sie pH kalibrieren, bleibt das CO2-Ventil zu, und der Grund steht auf dem Bildschirm",
            "Water Quality zeigt keinen Wert, also schlägt auch kein Alarm an",
            "Save oder Cancel - und die Sonde arbeitet wieder",
            "Die Korrektur wird mit der Kalibrierung gespeichert; sie im Knoten selbst anzuwenden, ist Sache der Firmware",
          ],
        },
        {
          title: "Manuelle Tests als Kontrolle",
          text: [
            "Ein Tropfentest ist eine zweite Meinung. Tragen Sie sein Ergebnis ein - KH, pH, NO3, NH4 oder ein anderes -, und das System speichert es mit Datum und Ihrem Namen.",
            "Ist der Test jünger als 6 Stunden und weicht er deutlich von der Sonde ab, bittet das System um eine Kalibrierung und zeigt beide Zahlen: „pH zeigt 6,8, Test 7,1“.",
          ],
        },
      ],
    },
    {
      slug: "calibration-flow",
      group: "calibration",
      title: "Die Durchflusskurve",
      short: "In 3 Minuten fährt die Pumpe von null auf volle Leistung, und das System merkt sich den Durchfluss bei jedem Prozent.",
      lead: "Wie viele Liter pro Stunde fördert die Pumpe bei 40 % Leistung? Das hängt von Ihren Rohren, Winkeln und Filtern ab. Das System misst es selbst - und weiß dann, wie es den Durchfluss hält und wann ein Filter zu ist.",
      sections: [
        {
          title: "Das Verfahren",
          steps: [
            "Reinigen Sie die Filter: Die Kurve soll den sauberen Kreislauf zeigen.",
            "Stellen Sie das Bypassventil auf den Weg, den Sie kalibrieren.",
            "Drücken Sie Start. Die Pumpe steht, bis sich das Wasser beruhigt hat.",
            "Die Pumpe fährt von 0 auf 100 %. Sie sehen den Fortschritt und können abbrechen.",
            "Das System speichert den Durchfluss für jedes Prozent Leistung.",
            "Gibt es ein zusätzliches Filterpaket? Drehen Sie das Ventil, markieren Sie das Paket als eingeschaltet und starten Sie neu: Dieser Weg hat seine eigene Kurve.",
          ],
        },
        {
          title: "Einstellungen",
          text: [
            "Die Werte sind schon eingetragen, meist müssen Sie nichts ändern.",
          ],
          points: [
            "Sweep length - wie lange die Pumpe von 0 bis 100 % braucht: 3 Minuten",
            "Flow meter lag - wie spät der Sensor den Durchfluss zeigt: 4 Sekunden. Um diese Zeit werden die Messwerte verschoben",
          ],
          shot: { name: "aq-cal-flow", caption: "Calibration - Flow curve: die Dauer des Durchgangs, die Verzögerung des Zählers, eine Kurve je Filterweg" },
        },
        {
          title: "Was es bringt",
          points: [
            "Ein gleichmäßiger Durchfluss. Die Pumpe geht gleich auf die richtige Leistung, korrigiert sich dann sanft und pendelt nicht",
            "Die Verschmutzung in Prozent. Flossen bei dieser Leistung durch den sauberen Filter 1400 l/h und jetzt 980, ist er zu 30 % zugesetzt. So sehen Sie im Voraus, wann er dran ist",
            "Das wahre Maximum der Pumpe, nicht das auf dem Karton",
            "Keine halben Kurven. Startet das System während der Kalibrierung neu, wird sie verworfen, und Sie werden gebeten, neu zu beginnen",
          ],
        },
      ],
    },
    {
      slug: "calibration-bottles",
      group: "calibration",
      title: "Füllstände der Düngerflaschen",
      short: "Sie füllen Portion für Portion ein, und das System lernt, wie viele Milliliter hinter jeder Höhe stehen.",
      lead: "Der Sensor in der Flasche misst die Höhe, Sie brauchen aber Milliliter. Deshalb füllt man die Flasche in gleichen Portionen, und das System merkt sich den Stand nach jeder.",
      sections: [
        {
          title: "Warum die Höhe allein nicht reicht",
          text: [
            "Eine Flasche ist selten ein gerader Zylinder. Wo sie enger wird, hebt dieselbe Portion den Stand höher.",
            "Darum rechnet das System das Volumen nicht mit einer Formel aus. Es führt für jede Flasche eine Tabelle: diese Höhe - so viele Milliliter.",
          ],
        },
        {
          title: "Das Verfahren",
          steps: [
            "Wählen Sie die Flaschen - auch mehrere auf einmal.",
            "Legen Sie die Portion fest: voreingestellt 50 ml.",
            "Leeren Sie die Flaschen und drücken Sie „Bottles are empty - start“. Das ist der erste Punkt.",
            "Gießen Sie in jede Flasche eine Portion und erfassen Sie sie. Wiederholen Sie das, bis alle voll sind.",
            "Schließen Sie ab. Zwischen den Punkten berechnet das System das Volumen selbst.",
          ],
          shot: { name: "aq-cal-levels", caption: "Calibration - Bottle levels: Kanäle, die Portion, zuerst der Leerpunkt" },
        },
        {
          title: "Was es bringt",
          points: [
            "Die Milliliter in jeder Flasche, für wie viele Tage sie reichen, und eine Warnung, solange noch Zeit ist",
            "Eine tägliche Prüfung: Ist der Stand um so viel gefallen, wie die Pumpe abgegeben hat? Über 5 % Abweichung gibt es eine Warnung, über 10 % einen Fehler",
            "Füllen Sie nach, merkt es das System von selbst: Der Stand ist nach oben gesprungen",
            "In der Simulation geprüft: Mit einer Tabelle aus fünf Punkten zeigte eine 2000-ml-Flasche 1996 ml",
          ],
        },
      ],
    },
    {
      slug: "calibration-pumps",
      group: "calibration",
      title: "Dosierpumpen",
      short: "Das System pumpt eine volle Flasche leer und berechnet, was jede Pumpe wirklich fördert.",
      lead: "Eine Dosis ist Zeit: Die Pumpe läuft so viele Sekunden und gibt so viele Milliliter ab. Damit die Dosis stimmt, muss man wissen, was genau diese Pumpe pro Sekunde fördert. Das System erfährt es vom Füllstandssensor der Flasche, ganz ohne Messzylinder.",
      sections: [
        {
          title: "Warum jede Pumpe gemessen wird",
          text: [
            "Eine Dosierpumpe schiebt die Flüssigkeit weiter, indem sie einen weichen Schlauch zusammendrückt. Der Schlauch nutzt sich ab, und die Pumpe fördert immer weniger.",
            "Auch die Spannung spielt mit. Deshalb können zwei gleiche Pumpen verschieden dosieren, und dieselbe Pumpe in einem Jahr anders als heute.",
          ],
        },
        {
          title: "Das Verfahren",
          steps: [
            "Kalibrieren Sie zuerst die Füllstände der Flaschen: An ihnen wird die Pumpe gemessen.",
            "Wählen Sie die Pumpen. Voreingestellt laufen sie 30 Sekunden und pausieren 10.",
            "Füllen Sie die Flaschen randvoll - mit Wasser, nicht mit Dünger: Alles davon kommt ins Becken.",
            "Drücken Sie „Bottles are full - start“. Die Pumpen arbeiten, bis die Sensoren leere Flaschen melden.",
            "Das System teilt das Volumen der Flasche durch die Pumpzeit und speichert die Förderrate jeder Pumpe.",
          ],
          shot: { name: "aq-cal-pumps", caption: "Calibration - Dosing pumps: Impulse und Pausen, bis jede Flasche leer ist; vorher die Füllstände kalibrieren" },
        },
        {
          title: "Was es bringt",
          points: [
            "Genaue Dosen: Die eingestellten Milliliter geteilt durch die wahre Förderrate - so lange läuft die Pumpe",
            "In der Simulation blieb der Fehler bei fünf Pumpen gleichzeitig unter 1 %",
            "Das beim Kalibrieren gepumpte Wasser zählt nicht als Dosis",
          ],
        },
      ],
    },
    {
      slug: "calibration-cross-checks",
      group: "calibration",
      title: "Abgleich mit externen Messgeräten",
      short: "Wie Sie Sensoren prüfen, für die es keine Referenzlösung gibt: Druck, Wasserzähler, Temperatur, CO2, Licht.",
      lead: "Für Druck oder Leistung gibt es keine Referenzlösung. Aber oft ist ein Messgerät in der Nähe, dem Sie trauen: ein Manometer, ein Thermometer, der Wasserzähler im Haus. Vergleichen Sie - und Sie wissen, ob Sie dem Sensor glauben können.",
      sections: [
        {
          title: "Was abgeglichen wird",
          text: [
            "Die Korrektur ist entweder ein Offset - immer dieselbe Zahl dazu oder weg - oder ein Faktor, mit dem man multipliziert.",
          ],
          partsGrid: "plain",
          parts: [
            { title: "Versorgungsdruck", text: ["Mit dem Manometer der Wasserleitung im Haus oder am Filter. Ein Offset."] },
            { title: "Frischwasserzähler", text: ["Mit dem Hauszähler oder einem Gefäß mit bekanntem Volumen. Ein Faktor."] },
            { title: "Wasser- und Raumtemperatur", text: ["Mit einem Referenzthermometer. Ein Offset."] },
            { title: "Druck der CO2-Flasche", text: ["Mit dem Hochdruckmanometer am Druckminderer."] },
            { title: "Blasenzähler", text: ["Zählen Sie die Blasen eine Minute lang selbst."] },
            { title: "Leistung des Lichts", text: ["Mit einem Wattmeter am Kanal."] },
            { title: "Füllstandsschalter", text: ["Heben Sie den Schwimmer von Hand an: Der Alarm muss den ganzen Weg gehen, bis das Wasser stoppt."] },
          ],
        },
        {
          title: "Das Verfahren",
          text: [
            "Der Tab Calibration kann das noch nicht: Wir arbeiten daran. Vorerst vergleicht man von Hand, und im System wird es so ablaufen:",
          ],
          steps: [
            "Lesen Sie Messgerät und Sensor im selben Moment ab.",
            "Tragen Sie den Wert des Messgeräts ein. Bei einem Zähler: das Volumen des Gefäßes oder die Differenz seiner Stände.",
            "Das System speichert die Korrektur mit Datum und Ihrem Namen und erinnert an den nächsten Abgleich.",
          ],
        },
      ],
    },
  ],

  extra: {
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
    light: [
      {
        title: "In der Oberfläche",
        text: ["Die ganze Einrichtung - von den Kanälen der Leuchte bis zu den Wh pro Tag - beschreibt die Anleitung zur Lichteinrichtung."],
        shot: { name: "aq-light-control", caption: "Main Light - Control: AUTO, die Wh des Tages, Spitze und Leistung jetzt, das Tagesdiagramm" },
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
