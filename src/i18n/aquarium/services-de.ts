import type { AqDirection } from "./types";

// Circulation, water change, safety and UV - each page whole in one place (2027-01-02); the facts - rasbora-aquarium's
// control.ts, services.ts, safety.ts. The sections' pictures - pictures.ts.
export const servicesDe: Record<"circulation" | "water-change" | "safety" | "uv", AqDirection> = {
  "circulation": {
    slug: "circulation",
    title: "Strömung",
    short: "Die Pumpe hält den eingestellten Durchfluss, und an ihrer Leistung sieht man, wie verschmutzt der Filter ist.",
    lead: "Die Pumpe treibt das Wasser durch Filter und Heizer zurück ins Becken. Sie stellen den Durchfluss in Litern pro Stunde ein, und das System hält ihn. Daran, wie viel Kraft das kostet, erkennt es, ob der Filter verschmutzt.",
    sections: [
      {
        title: "Es hält den Durchfluss, nicht die Leistung",
        text: [
          "Ein Filter setzt sich nach und nach zu, und dieselbe Leistung bewegt immer weniger Wasser. Deshalb achtet das System auf den Durchfluss selbst: Sinkt er, bekommt die Pumpe mehr Kraft, steigt er, weniger.",
        ],
        points: [
          "Die Pumpe wird sanft schneller und langsamer, das übernimmt der Knoten",
          "Zuerst nimmt das System die Leistung aus der kalibrierten Kurve, dann korrigiert es nach und nach. So springt der Durchfluss nicht",
          "Ihr Becken hat keine Pumpe? Auch gut: Dann fehlt sie auch auf dem Bildschirm, und niemand meldet sie als defekt",
        ],
      },
      {
        title: "Schmutz, Hahn oder Defekt: Der Durchfluss verrät es",
        text: [
          "Das System vergleicht den Durchfluss mit dem, den dieselbe Leistung bei sauberem Filter brachte. Der Unterschied ist die Verschmutzung.",
        ],
        points: [
          "Der Durchfluss sinkt über Wochen - im Filter sammelt sich Schmutz. Der Trend der letzten 30 Tage zeigt, wann er gereinigt werden muss, und der Termin steht in der Wartungsliste",
          "Der Durchfluss ändert sich in wenigen Minuten - jemand hat einen Hahn gedreht oder einen Zusatzfilter zugeschaltet. Das ist kein Schmutz, und das System zählt es nicht dazu",
          "Die Pumpe läuft, aber es fließt nichts - sie klemmt, oder der Kreislauf ist zu. Das meldet das System sofort",
        ],
      },
      {
        title: "Kein Durchfluss - Heizer und CO2 gehen aus",
        text: [
          "In stehendem Wasser überhitzt der Heizer sein eigenes Gehäuse, und CO2 bleibt Gas. Ohne Durchfluss schalten deshalb beide ab, egal was der Zeitplan sagt.",
        ],
        points: [
          "Auch UV und Dünger warten, bis das Wasser wieder fließt",
          "Zu wenig Wasser im Becken - auch die Pumpe hält an, damit sie nicht trocken läuft",
          "Die Schwelle für „kein Durchfluss“ legen Sie fest. Am Anfang sind es 100 l/h",
          "Das System sagt Bescheid, wenn der eingestellte Durchfluss nicht erreichbar ist, die Kurve fehlt oder das Wasser steht",
        ],
        links: [{ label: "Alle Sicherheitsregeln", page: "safety" }],
      },
      {
        title: "Kalibriert in drei Minuten",
        text: [
          "Die Pumpe hält an, wartet, bis das Wasser ruhig ist, und fährt von null auf volle Leistung. Das System merkt sich, welchen Durchfluss jedes Prozent bringt.",
          "Zusatzfilter bekommen eine eigene Kurve. Startet das System mittendrin neu, bricht es die Kalibrierung ab und sagt es Ihnen: Eine halbe Kurve würde es in die Irre führen.",
        ],
      },
      {
        title: "Die richtige Pumpe wählen",
        points: [
          "Nehmen Sie eine Gleichstrompumpe mit PWM-Steuerung: Nur ihre Drehzahl lässt sich stufenlos ändern. Eine Wechselstrompumpe geht auch, kennt aber nur „ein“ und „aus“.",
          "Setzen Sie sie hinter die Filter, die sie schützen, und vor Aufstromfilter, Heizer und Reaktor, deren Widerstand sie überwinden muss.",
          "Achten Sie auf die Förderhöhe, nicht auf die größte Zahl auf der Schachtel. Diesen Durchfluss schafft die Pumpe ganz ohne Rohre, im echten Kreislauf bleibt nur ein Teil. Wie viel, zeigt die Kalibrierung.",
        ],
        calc: "pump",
      },
      {
        title: "Welcher Durchflusssensor passt",
        text: [
          "Der Sensor 13 sitzt direkt hinter der Pumpe. Es gibt zwei Arten.",
        ],
        points: [
          "Mit Flügelrad - günstig, aber Schmutz bremst das Rad allmählich, und es muss gereinigt werden",
          "Mit Ultraschall - im Wasser ist nichts, also gibt es auch nichts zu warten",
        ],
      },
      {
        title: "Was Sie anschließen und einstellen",
        partsGrid: "plain",
        parts: [
          { title: "Geräte", points: ["Eine Umwälzpumpe mit PWM-Steuerung", "Ein Durchflussmesser an RS-485 (Modbus RTU), den der Knoten Aquarium Control ausliest", "Ein Drucksensor am Filtereingang"] },
          { title: "Einstellungen", points: ["Der gewünschte Durchfluss und die Schwelle für „kein Durchfluss“", "Leistung und maximaler Durchfluss der Pumpe laut Datenblatt - bis es eine Kalibrierung gibt", "Der Zeitplan. Am Anfang läuft die Pumpe rund um die Uhr"] },
        ],
      },
      {
        title: "Auf dem Bildschirm",
        text: [
          "Service -> Control, Karte Filtration: der aktuelle Durchfluss und der Grund, falls der Dienst wartet. Fehlt die Kurve, erinnert die Karte an die Kalibrierung.",
        ],
        shot: { name: "aq-service-control", caption: "Service - Control: eine Karte je Dienst mit Wert, Zustand und Schaltern" },
      },
    ],
  },
  "water-change": {
    slug: "water-change",
    title: "Wasserwechsel",
    short: "Jeden Tag etwas Frischwasser, auf den Liter gemessen. Stimmt etwas nicht, schließt das Ventil.",
    lead: "Das System wechselt jeden Tag von selbst einen Teil des Wassers: in kleinen Portionen, zu festen Zeiten, mit Zähler. Kein Eimer, kein verlorenes Wochenende. Und wenn etwas schiefgeht, stoppt das Wasser.",
    docs: "/docs/modules/aquarium/water/",
    sections: [
      {
        title: "Jeden Tag wenig statt einmal pro Woche viel",
        text: [
          "Nach einem großen Wechsel ist das Wasser plötzlich anders, und Fische und Pflanzen müssen sich neu anpassen. Nach einem kleinen merkt man kaum einen Unterschied.",
        ],
        points: [
          "Sie legen den Anteil pro Tag und die Uhrzeiten fest. 10 % von 800 l sind zum Beispiel vier Portionen zu 20 l",
          "Das System schlägt zunächst 02:00, 08:00, 14:00 und 20:00 Uhr vor",
          "Die Zeitumstellung stört nicht: Keine Portion fällt aus, keine kommt doppelt",
        ],
      },
      {
        title: "Der Zähler misst jede Portion",
        text: [
          "Das Ventil öffnet und schließt wieder, sobald der Zähler die nötigen Liter gezählt hat.",
        ],
        points: [
          "Das Ventil darf nur eine bestimmte Zeit offen bleiben. Reißt die Verbindung zum Controller ab, schließt der Knoten es selbst",
          "Das System ist mitten in einer Portion neu gestartet? Es schließt das Ventil und notiert, wie viel schon geflossen ist. Blind füllt es nie nach",
          "Auf der Karte des Dienstes steht, wie viel Wasser heute gewechselt wurde und wie viel noch kommt",
        ],
      },
      {
        title: "Was das Wasser stoppt",
        text: [
          "Das Schlimmste, was ein Wasserwechsel anrichten kann, ist ein nasser Boden. Deshalb wachen mehrere Prüfungen über jede Portion.",
        ],
        partsGrid: "plain",
        parts: [
          { title: "Zu wenig Druck", text: ["Der Leitungsdruck liegt unter 1 bar - die Portion fällt aus."] },
          { title: "Der Zähler steht", text: ["Das Ventil ist offen, aber nach 20 Sekunden hat sich der Zähler nicht bewegt - es kommt kein Wasser, die Portion endet."] },
          { title: "Zu lange", text: ["Die Portion dauert doppelt so lange wie erwartet - das Ventil schließt."] },
          { title: "Zu viel Wasser", text: ["Der obere Sensor ist nass - das Frischwasser stoppt sofort. Diese Regel lässt sich nicht abschalten."] },
          { title: "Zu wenig Wasser", text: ["Der Stand ist niedrig - vielleicht ist etwas undicht. Blind füllt das System nicht nach."] },
          { title: "Das Ventil ist undicht", text: ["Es ist geschlossen, trotzdem floss in 10 Minuten mehr als ein halber Liter - Sie bekommen eine Fehlermeldung."] },
        ],
        links: [{ label: "Sicherheit und Signalisierung", page: "safety" }],
      },
      {
        title: "Das Frischwasser im Schema",
        figure: { pic: "water-receive", alt: "Das Frischwasserschema: Hauswasseranschluss, Absperrhahn, Zähler, drei Filter, Hand- und Automatikventil, Durchflusssensor und Rückschlagventil", caption: "Frischwasser: von der Leitung bis in den Kreislauf", layout: "full", legend: [16, 17, 22, 18, 19, 20, 21, 23] },
        points: [
          "Der Hahn 19 ist für die Hand: Damit füllen Sie ein leeres Becken oder wechseln das Wasser selbst.",
          "Das Ventil 20 ist automatisch: Das System öffnet es.",
          "Der Durchflusssensor 21 zählt die Liter, egal welches der beiden offen ist.",
          "Der Zähler 22 ist optional: Er prüft den Sensor 21 und zeigt den Gesamtverbrauch.",
          "Das Rückschlagventil 23 hält das Beckenwasser aus der Leitung fern, wenn dort der Druck fällt.",
          "Das Frischwasser kommt nach dem Biofilter hinein, weil Kälte und Chlor dessen Bakterien schaden, und vor dem Heizer, der es erwärmt.",
          "Außerdem brauchen Sie einen Drucksensor und zwei Füllstandssensoren: für Überlauf und für zu wenig Wasser.",
        ],
      },
      {
        title: "Woher das Frischwasser kommt",
        text: [
          "Es gibt vier übliche Wege und einen fünften, für den wir uns entschieden haben: Kartuschenfilter. Um sie geht es im nächsten Abschnitt.",
        ],
        partsGrid: "plain",
        parts: [
          { title: "Direkt aus dem Hahn", text: ["Am billigsten. Aber Chlor und Chloramin gelangen mit ins Becken."] },
          { title: "Vorbereitet", text: ["Abgestanden oder gemischt. Volle Kontrolle, aber am meisten Handarbeit und Platzbedarf."] },
          { title: "Umkehrosmose", text: ["Am reinsten. Die Salze müssen wieder hinein, ein Teil des Wassers geht in den Abfluss, und die Membran braucht Pflege."] },
          { title: "Enthärter", text: ["Er nimmt die Härte heraus. Sein Harz muss mit Salz regeneriert werden."] },
        ],
      },
      {
        title: "Drei Kartuschen, jede mit eigenen Litern",
        text: [
          "Eine Sieb-, eine Falten- und eine Kohlekartusche entfernen Schmutz, Rost, Chlor und Beigeschmack. Perfekt ist das Wasser nicht, aber viel besser als aus dem Hahn, und es macht kaum Arbeit.",
        ],
        points: [
          "Das System zählt die Liter durch jede Kartusche seit ihrem Austausch",
          "Sie sehen, welcher Anteil übrig ist und für wie viele Tage er reicht",
          "Ist ein Austausch fällig, kommt eine Warnung. Jede Kartusche hat ihre eigene Schwelle",
          "Eine ausgetauscht? Drücken Sie „ausgetauscht“, und nur für diese beginnt die Zählung neu",
        ],
      },
      {
        title: "Chloramin: Gewöhnliche Kohle reicht nicht",
        text: [
          "Viele Wasserwerke nehmen statt Chlor Chloramin: Es hält sich länger in den Rohren. Gewöhnliche Kohle entfernt es schlecht. Katalytische Kohle kann es besser, wenn das Wasser langsam hindurchfließt.",
          "Einfacher ist ein Wasseraufbereiter. Die Liter zählt der Sensor 21 schon, und die Dosierpumpen 28 stehen daneben: Ein freier Kanal gibt den Aufbereiter genau nach diesen Litern. Ist der Wasserwechsel vorbei, gibt die Pumpe so viel, wie dieses Wasser braucht. Von Hand nachgefüllt? Auch das hat der Zähler erfasst.",
          "Eines ist zu beachten: Eine sehr kleine Dosis ist für die Pumpe zu kurz und wartet, bis mehr Wasser zugelaufen ist. Verdünnen Sie den Aufbereiter, dann kommt er nach jedem Wechsel dazu.",
        ],
      },
      {
        title: "Einstellungen",
        steps: [
          "Service -> Dosing -> Water exchange: wie viel Prozent pro Tag gewechselt werden",
          "Ebenda: der niedrigste Leitungsdruck. Darunter fällt die Portion aus",
          "Ebenda: der übliche Durchfluss, l/min. Daraus weiß das System, wie lange eine Portion dauern darf",
          "Service -> Settings -> Schedules: die Uhrzeiten der Portionen",
          "Service -> Settings -> Parameters: wann vor leeren Kartuschen gewarnt wird",
        ],
        shot: { name: "aq-service-dosing", caption: "Service - Dosing: der Wasserwechsel und die Tagesmengen der Dünger" },
      },
    ],
  },
  "safety": {
    slug: "safety",
    title: "Sicherheit und Signalisierung",
    short: "Eine Tabelle mit Regeln für alle Dienste. Stimmt etwas nicht, stoppt das Gefährliche, und Sie erfahren davon.",
    lead: "Ein Sensor zeigt Gefahr - das System stoppt, was schaden könnte, und ruft einen Menschen. Alle Regeln stehen in einer Tabelle, und kein Zeitplan kann sie umgehen.",
    docs: "/docs/modules/aquarium/maintenance/",
    sections: [
      {
        title: "Eine Tabelle entscheidet für alle Dienste",
        text: [
          "Die Zeile sagt, was passiert ist, die Spalte nennt den Dienst. Wo sie sich treffen, sehen Sie, was das System tut.",
        ],
        matrix: {
          caption: "Was jede Regel bewirkt",
          levels: ["nicht betroffen", "schaltet zwangsweise ein oder schlägt Alarm", "stoppt"],
          head: ["Filterung", "Heizung", "Belüftung", "Wasser­wechsel", "CO2", "Dünger", "UV"],
          rows: [
            { label: "Zu wenig Wasser", cells: [2, 2, 0, 2, 2, 2, 2] },
            { label: "Überlauf", cells: [0, 0, 0, 2, 0, 0, 0] },
            { label: "Wasser auf dem Boden", cells: [0, 0, 0, 2, 0, 0, 0] },
            { label: "Kein Durchfluss", cells: [0, 2, 0, 0, 2, 0, 0] },
            { label: "O2 kritisch niedrig", cells: [0, 0, 1, 0, 0, 0, 0] },
            { label: "O2 zu niedrig für CO2", cells: [0, 0, 0, 0, 2, 0, 0] },
            { label: "pH zu niedrig", cells: [0, 0, 0, 0, 2, 0, 0] },
            { label: "Überhitzung", cells: [0, 1, 0, 0, 0, 0, 0] },
            { label: "Temperatursensor ausgefallen", cells: [0, 2, 0, 0, 0, 0, 0] },
          ],
          note: "Zwangsweise eingeschaltet wird die Belüftung: Die Fische müssen atmen. Bei Überhitzung gibt es Alarm: Vielleicht klemmt das Relais des Heizers, oder der Raum ist heiß.",
        },
        points: [
          "Die Tabelle zeigt nur, was Ihr Becken hat: Ohne O2-Sonde fehlen auch ihre Zeilen",
          "Die Schwellen ändern Sie, und die Prozesse arbeiten genau danach",
          "Für einen Dienst, der eine Regel nicht braucht, lässt sie sich abschalten. Ein Tauchheizer zum Beispiel braucht keinen Durchfluss",
          "Die wichtigsten Regeln lassen sich nicht abschalten: Wasser auf dem Boden, Überlauf, O2-Mangel, niedriger pH, Überhitzung und ausgefallener Temperatursensor",
        ],
      },
      {
        title: "Ein Dienst wartet auf den, von dem er abhängt",
        text: [
          "Heizung, UV und Dünger brauchen die Filterung: Das Wasser muss sich bewegen. CO2 braucht zusätzlich das Licht.",
        ],
        points: [
          "Die Filterung ist ausgeschaltet - alles, was von ihr abhängt, ist gesperrt",
          "Sie ist an, aber das Wasser steht gerade - die anderen warten und machen dann von selbst weiter",
          "Die Zeitpläne passen nicht zusammen? Die Einstellungen markieren es: Ein Dienst ist für eine Zeit geplant, in der der andere nicht arbeitet",
        ],
      },
      {
        title: "Wasser, wo es nicht hingehört",
        text: [
          "Wasser kann auf zwei Wegen auf den Boden kommen, und jeder braucht seinen eigenen Sensor.",
        ],
        points: [
          "Der Füllstandssensor 24 sitzt im Becken. Das Wasser ist gestiegen - also ist der Abfluss verstopft. Das Frischwasser stoppt sofort",
          "Der Lecksensor 25 liegt am tiefsten Punkt unter dem Schrank. Er bemerkt, was der erste nicht sieht: eine undichte Verbindung, einen gerissenen Filter, einen abgerutschten Schlauch",
          "Wasser auf dem Boden: Das Frischwasser stoppt sofort, und Sie bekommen Alarm. Abschalten lässt sich das nicht",
          "Auch die Pumpe stoppt, wenn Sie es so einstellen. Ein Außenfilter leckt, solange sie läuft, doch ohne Strömung sterben seine Bakterien nach wenigen Stunden - deshalb entscheiden Sie",
        ],
      },
      {
        title: "Wasser und Steckdose treffen sich nie",
        text: [
          "Wasser läuft am Kabel hinunter. Führt das Kabel vom Becken direkt in die Steckdose, läuft es dorthin.",
        ],
        points: [
          "Legen Sie eine Tropfschlaufe: Das Kabel soll tiefer hängen als die Steckdose. Die Tropfen fallen dann am tiefsten Punkt ab",
          "Bauen Sie einen FI-Schutzschalter ein: Er schaltet ab, wenn der Strom den falschen Weg nimmt",
          "Netzteile und Platinen gehören höher als Rohre und Filter",
          "Schalten Sie die Geräte aus, bevor Sie ins Wasser greifen",
        ],
        links: [{ label: "Die Regeln hinter der Anordnung", page: "system#the-rules-behind-the-layout" }],
      },
      {
        title: "Strom weg - die Ventile schließen von selbst",
        text: [
          "Eine Feder hält die Ventile für Frischwasser und CO2 geschlossen. Zum Öffnen brauchen sie Strom. Ohne ihn läuft also nichts über, und kein Fisch wird vergiftet.",
        ],
        points: [
          "Der Strom ist wieder da - die Dienste machen mit dem gespeicherten Zustand weiter. Eine unterbrochene Portion Wasser wird geschlossen und verbucht, aber nie blind nachgefüllt",
          "Eine kleine USV für Controller und Knoten bewahrt Verlauf und Alarme",
          "Pumpe und Heizer brauchen eine größere. Rechnen Sie aus, wie viele Stunden das Becken durchhalten muss",
        ],
      },
      {
        title: "Wer davon erfährt und wie",
        text: [
          "Die LEDs an den Knoten zeigen den schlechtesten Zustand. Der Summer ertönt für die Gruppen von Meldungen, die Sie gewählt haben.",
        ],
        points: [
          "Für jeden Wert und jede Regel wählen Sie eine Stufe: still, Dauerton oder ein paar Töne in Abständen",
          "In den Ruhezeiten schweigen Warnungen, Fehler ertönen ab der eingestellten Stufe",
          "Sind Benachrichtigungen eingerichtet, kommt die Meldung auch aufs Telefon",
          "Hat ein Knoten den Controller verloren, schaltet er seine Alarm-LED selbst ein",
        ],
      },
      {
        title: "Auf dem Bildschirm",
        text: [
          "Service -> System: die Tabelle der Regeln mit den Schwellen. Service -> Settings -> Messages: wie laut jeder Wert und jede Regel gemeldet wird.",
        ],
        shot: { name: "aq-service-system", caption: "Service - System - Safety: was passiert ist, die Schwelle und die Wirkung auf jeden Dienst" },
        shots: [{ name: "aq-settings-messages", caption: "Service - Settings - Messages: die Stufe für Warnung und Fehler bei jedem Wert und jeder Regel" }],
      },
    ],
  },
  "uv": {
    slug: "uv",
    title: "UV-Klärer",
    short: "Beseitigt grünes Wasser und Bakterien. Läuft nach Zeitplan, die Lampenstunden werden gezählt.",
    lead: "Ultraviolettes Licht zerstört Algen und Bakterien, die im Wasser schweben. Das System schaltet die Lampe nach Zeitplan ein, lässt sie nicht in stehendes Wasser leuchten und erinnert, wenn sie ausgetauscht werden muss.",
    sections: [
      {
        title: "Die Lampe klärt das Wasser, das an ihr vorbeifließt",
        text: [
          "Das Wasser strömt an der Lampe entlang, und das UV-Licht schädigt die Zellen von Algen und Bakterien. Was übrig bleibt, nimmt der Biofilter auf.",
        ],
        points: [
          "Hilft gegen grünes Wasser und eine Bakterienblüte",
          "Algen auf Scheiben und Blättern bleiben: Sie kommen nie an der Lampe vorbei",
          "Zu schnelles Wasser bekommt seine Dosis nicht. Den höchsten Durchfluss für Ihr Modell nennt der Hersteller",
        ],
      },
      {
        title: "Im Pflanzenbecken ist er meistens aus",
        text: [
          "Pflanzen brauchen Eisen, und UV-Licht zerstört die Stoffe, die es im Wasser halten (EDTA und in geringerem Maß DTPA). Das Eisen fällt aus, und die Pflanzen können es nicht mehr aufnehmen.",
          "Eine Lampe, die den ganzen Tag leuchtet, vernichtet den Dünger. Schalten Sie sie also gezielt ein: wenn das Wasser grün wird oder Bakterien blühen. Oder kurz zur Vorbeugung.",
        ],
        links: [{ label: "Dünger", page: "fertilizers" }],
      },
      {
        title: "Die Lampenstunden werden gezählt",
        text: [
          "Eine alte Lampe leuchtet noch, wirkt aber schwächer. Mit bloßem Auge sieht man das nicht, deshalb zählt das System die Stunden.",
        ],
        points: [
          "Die Lebensdauer geben Sie ein, sie steht auf der Packung. Am Anfang rechnet das System mit 9000 Stunden",
          "Sind weniger als 5 % übrig, kommt eine Erinnerung. Die Wartungsliste zeigt, für wie viele Tage die Lampe noch reicht",
          "Ein neues System kennt Ihre Lampe noch nicht und bittet Sie, sie auszutauschen und die Lebensdauer einzugeben",
        ],
        links: [{ label: "Wartung", page: "maintenance" }],
      },
      {
        title: "Wo er sitzt und wann er arbeitet",
        text: [
          "Der UV-Klärer 10 sitzt im Kreislauf vor dem Biofilter 11 und hängt an einem Relais des Basisknotens. Seine Zeit ist eine Zeile in Service -> Settings -> Schedules.",
        ],
        points: [
          "Am Anfang sind es zwei Stunden am Tag, von 12:00 bis 14:00 Uhr",
          "Steht das Wasser oder ist es zu wenig, geht die Lampe nicht an",
          "Zur Behandlung von Fischen schaltet ihn eine Fachkraft von Hand ein: Eine eigene Betriebsart gibt es dafür nicht",
          "Die Leistung der Lampe zählt in der Verbrauchsstatistik mit",
        ],
        shot: { name: "aq-settings-schedules", caption: "Service - Settings - Schedules: UV neben den anderen Diensten" },
      },
    ],
  },
};
