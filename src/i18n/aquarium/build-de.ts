// The system article's stage 3 in German - written as an original, not word for word (build-en.ts is the
// structure: the same pages, sections, pictures and links).
import type { AqDirection, AqSection } from "./types";

export const buildDe: { pages: AqDirection[]; extra: Record<string, AqSection[]> } = {
  pages: [
    {
      slug: "water-path",
      group: "article",
      title: "Der Wasserweg: Entnahme, Ablass und Rohre",
      short: "Wie das Wasser das Becken verlässt und zurückkommt: zwei Öffnungen, ein Wasserstand, der sich selbst hält, eine Rückspülung in 15 Sekunden und ein Kreislauf ohne Luftpolster.",
      lead: "Wie das Wasser das Becken verlässt und zurückkommt, entscheidet über alles Weitere. Ein paar einfache Entscheidungen genügen: Der Wasserstand hält sich selbst, der Biofilter ist in 15 Sekunden gespült, und nach der Wartung bleibt keine Luft in den Rohren.",
      sections: [
        {
          title: "Entnahme und Ablass",
          figure: {
            pic: "water-release",
            alt: "Schema von Entnahme und Ablass: Bodenansaugung, Oberflächenabsaugung, mechanischer Filter und Ablasshähne",
            caption: "Entnahme und Ablass. Die Nummern sind die des Gesamtschemas",
            layout: "side",
            legend: [1, 4, 5, 6, 7, 8],
          },
          text: [
            "Das Wasser verlässt das Becken durch zwei Öffnungen, und jede hat ihre eigene Aufgabe.",
            "Die Bodenansaugung 1 speist den Kreislauf, in dem das Wasser gereinigt und erwärmt wird. Durch ihr feines Sieb passen weder Ihre Fische noch Ihre Garnelen.",
            "Die Oberflächenabsaugung 7 ist der Überlauf. Was über ihre Kante steigt, fließt in den Abwassersammler 8 und weiter in die Kanalisation.",
            "Gleich hinter der Entnahme sitzt der mechanische Filter 4. Er hält groben und mittleren Schmutz zurück, bevor dieser Sonden und Pumpe erreicht. Unten hat er den Hahn 5. Öffnen Sie ihn ein paar Sekunden, und der Filter spült sich selbst. Lassen Sie ihn offen, und das ganze Becken läuft darüber leer, ohne Schlauch und Eimer.",
          ],
        },
        {
          title: "Ein Wasserstand, der sich selbst hält",
          text: [
            "Den Wasserstand regelt niemand: Ihn gibt die Kante des Überlaufs 7 vor. So viel Frischwasser zuläuft, so viel fließt über die Kante ab, samt Kahmhaut und Futterresten. Deshalb ist der Wasserwechsel immer exakt: Es genügt, die Liter am Zulauf zu zählen.",
            "Der Überlauf nimmt auch gerade aufbereitetes Wasser mit. Düngen Sie zu einer anderen Zeit, sonst landet ein Teil der Dosis im Abfluss, bevor die Pflanzen etwas davon haben.",
            "Vor Pannen schützen zwei Sensoren:",
          ],
          points: [
            "Der Wasserstandssensor 24 sieht, dass das Wasser steigt: Überlauf oder Ablass ist verstopft. Das System sperrt sofort das Frischwasser.",
            "Der Leckagesensor 25 liegt am Boden unter dem Unterschrank. Er bemerkt, was man im Becken nicht sieht: eine undichte Verbindung, einen gerissenen Filter, einen abgerutschten Schlauch.",
          ],
        },
        {
          title: "Drei Wege aus dem Becken",
          points: [
            "Durch den Boden. Das Rohr ist unsichtbar, und zuverlässiger geht es nicht. Gebohrt wird das Glas beim Bau des Beckens.",
            "Durch die Seitenwand auf Höhe des Wasserstands. Ebenso zuverlässig, nur ist das Rohr von der Seite zu sehen.",
            "Über den Rand mit einem Heber - einem gebogenen Rohr voller Wasser. Gebohrt wird nichts, aber eine einzige Luftblase unterbricht den Fluss: Der Ablauf steht, und das Frischwasser läuft weiter zu. Ohne den Wasserstandssensor 24 steht dann das Zimmer unter Wasser; mit ihm sperrt das System das Wasser und schlägt Alarm. Nehmen Sie den Heber nur, wenn das Glas nicht gebohrt werden kann.",
          ],
        },
        {
          title: "Rückspülung in fünfzehn Sekunden",
          text: ["Im Biofilter sammelt sich Mulm, und das Wasser kommt immer schlechter hindurch. Meist genügt es, das Wasser kurz rückwärts laufen zu lassen, und der Filter bleibt zu:"],
          steps: [
            "Die Pumpe 12 ausschalten.",
            "Den Hahn der Ansaugung 2 schließen.",
            "Den Rückspülhahn 6 für 10-15 Sekunden öffnen. Das Beckenwasser läuft in Gegenrichtung durch den Filter, löst den Mulm und trägt ihn in den Ablass.",
            "Hahn 6 schließen, Hahn 2 öffnen, die Pumpe einschalten.",
          ],
          points: [
            "Verloren gehen nur ein paar Liter, und der nächste Wasserwechsel bringt sie zurück.",
            "Der Hahn 6 sitzt am tiefsten Punkt des Rohrs, deshalb geht mit dem Mulm auch der Bodensatz von dort hinaus.",
            "Ob es geholfen hat, zeigt die Verstopfungskurve - dieselbe, die zur Spülung geraten hat.",
          ],
        },
        {
          title: "Regeln für die Rohre",
          points: [
            "Abzweige münden von oben ins Rohr: die Sonden 9, das Frischwasser 23, der Dünger 29. Schmutz ist schwerer als Wasser und wandert am Boden entlang, so kommt er nicht in Ventile und Sensoren. Nur der Ablass 6 sitzt unten.",
            "Das Wasser füllt den Kreislauf von unten nach oben und drückt die Luft hinaus: ins Becken und durch die automatischen Entlüfter an den Hochpunkten (9, 30, 39). Luftpolster, die den Neustart eines Außenfilters nach der Reinigung so mühsam machen, gibt es hier nicht.",
            "Zur Wartung trennen die Hähne 2 und 41 den Kreislauf vom Becken, und die Entlüftung 3 lässt Luft hinein, damit das Wasser abläuft. Es bleibt nur in den Filtertassen stehen.",
            "An beiden Seiten jedes Geräts sitzt eine Verschraubung. Jedes lässt sich ausbauen, ohne das Becken zu leeren.",
            "Jeder Hahn und jeder Bogen kostet etwas Durchfluss. Das System schätzt ihn nicht: Bei der Kalibrierung misst es Ihren echten Kreislauf, jeden Weg durch die Filter für sich.",
          ],
          links: [
            { label: "Umwälzung: der Durchfluss und seine Kalibrierung", page: "circulation" },
            { label: "Wasserwechsel: die Dosen und ihre Absicherung", page: "water-change" },
            { label: "Sicherheit und Meldungen", page: "safety" },
          ],
        },
        {
          title: "Wie dick das Rohr sein soll",
          text: [
            "In einem zu dünnen Rohr rauscht das Wasser, und die Pumpe verbraucht ihre Kraft für die Reibung. Ein zu dickes kostet mehr, und das Wasser fließt so langsam, dass sich Schmutz absetzt.",
            "Der richtige Durchmesser hängt vom Durchfluss ab, den das Becken braucht, und von der Länge des Kreislaufs. Tragen Sie Ihre Zahlen ein:",
          ],
          calc: "pipe",
          links: [{ label: "Planung und Bau automatisierter Aquarium-Wartungssysteme: Ansätze, Probleme, Lösungen", page: "system" }],
        },
      ],
    },
    {
      slug: "co2-system",
      group: "article",
      title: "CO2 für das Pflanzenaquarium: Quellen, Dosierung, Lösung",
      seoTitle: "CO2 für das Pflanzenaquarium: Quellen und Dosierung",
      short: "Woher das CO2 kommt, wie viel das Becken braucht und woran man es erkennt, wie das Gas ins Wasser gelangt - und die CO2-Anlage von Rasbora, gebaut so, dass nichts verloren geht und nichts Hände braucht.",
      lead: "Pflanzen bestehen aus Kohlenstoff, und in einem dicht bepflanzten Becken liefern Fische und Luft davon nicht genug. Zugeführtes CO2 entscheidet, ob Pflanzen nur überleben oder wachsen - und es ist der Teil des Beckens, der die meiste Aufmerksamkeit verlangt. Hier die ganze Kette - und wie sie läuft, ohne dass jemand sie überwacht.",
      sections: [
        {
          title: "Warum ein Pflanzenaquarium CO2 braucht",
          text: [
            "Rund 45 % der Trockenmasse einer Pflanze sind Kohlenstoff. Eine Wasserpflanze nimmt ihn mit den Blättern aus dem Wasser auf - als gelöstes CO2 und, schlechter und nur manche Arten, als Hydrogencarbonat -, nicht mit den Wurzeln. Im Becken stammt das CO2 aus der Atmung von Fischen und Bakterien und, langsam, aus der Luft über die Oberfläche. Für ein paar Pflanzen reicht das; für eine dichte, schnellwüchsige Bepflanzung ist es die Grenze, auf die alles andere wartet: Mehr Licht und mehr Dünger ohne Kohlenstoff lassen nur Algen wachsen.",
            "Eine CO2-Anlage hat drei Teile: die Quelle, die Dosierung und das Lösen des Gases im Wasser. Jeden gibt es in mehreren Ausführungen.",
          ],
        },
        {
          title: "Quellen",
          figure: {
            pic: "aq-co2-sources",
            alt: "Fünf CO2-Quellen nebeneinander: Tabletten, eine Mini-Flasche, ein Zwei-Flaschen-Generator, ein Stahlgenerator, eine Flasche mit flüssigem CO2",
            caption: "Von links: Tabletten, eine Einweg-Miniflasche, der Zwei-Flaschen-Generator, der Stahlgenerator mit mittlerem Druck, die Flasche mit flüssigem CO2",
            layout: "full",
          },
          points: [
            "Tabletten oder flüssiger Kohlenstoff - keine Technik, einfacher Start, einfache Dosierung; aber teure Verbrauchsmittel, Dosierung von Hand, nur für sehr kleine Becken. Tabletten ließen sich aus einem Vorratsbehälter automatisieren - das Geld ist in einer anderen Quelle besser angelegt.",
            "Einweg-Miniflaschen - wenig Technik, aber eine Flasche fasst nur einige Dutzend Gramm; der häufige Wechsel macht sie teuer und hält einen Menschen beschäftigt.",
            "Ein Niederdruck-Generator (1 - 3 bar) - Kunststoffflaschen mit Wasser, Natron und Zitronensäure: das billigste CO2 zu Hause, aus dem, was gerade da ist. Der Druck steigt und fällt mit der Reaktion und mit ihm die Dosierung; eine Füllung hält bestenfalls Wochen, die Flaschen wollen beobachtet werden.",
            "Ein Mitteldruck-Generator (20 - 30 bar) - ein Stahlzylinder mit 1 - 5 Litern und weitem Hals zum Nachfüllen: dasselbe Natron und dieselbe Säure aus jedem Supermarkt, billig und langlebig. Der Druck sinkt langsam und gleichmäßig, statt zu springen, die Regelung ist bequem. Seine Grenze ist die Menge: Ein Liter Behälter liefert rund 40 g CO2.",
            "Eine Hochdruckflasche mit flüssigem CO2 (1 - 15 Liter) - die Referenz: rund 750 g CO2 pro Liter Flasche bei gleichbleibenden 57 bar (bei 20 °C), Monate Autonomie, stabile Dosierung. Die Bedingung: ein Füllservice in der Nähe - den hat nicht jeder.",
          ],
          text: [
            "Der Unterschied in Zahlen: Um das CO2 eines Liters Flüssigflasche als Gas bei 25 bar zu halten, braucht man einen Behälter von rund 15 Litern - und einen Generator von rund 18 Litern, weil Reagenzien und Lösung ihren Teil des Raums einnehmen. Die Wahl des Autors nach Jahren mit Flüssigflasche und ohne Füllservice in der Nähe: der Mitteldruck-Generator.",
          ],
        },
        {
          title: "CO2-Erzeugungsstation",
          figure: { pic: "co2-station-scheme", alt: "Die Zeichnung der CO2-Erzeugungsstation", layout: "side" },
          text: [
            "Ein großes Becken oder mehrere? Kein Füllservice für flüssiges CO2 in der Nähe? Die üblichen Generatoren müssen zu oft nachgefüllt werden? Es gibt eine Lösung.",
          ],
          points: [
            "Die Generatoren erzeugen nur das Gas, Hochdruckflaschen speichern es: Der Vorrat wächst mit jeder Flasche - auf ein Jahr und mehr.",
            "Die Generatoren werden fast randvoll befüllt und als ganze Gruppe nachgefüllt - wenige Sitzungen im Jahr, wann es passt.",
            "Die CO2-Versorgung pausiert nicht, während die Generatoren nachgefüllt werden.",
            "Ein dreistufiger Feuchtigkeitsabscheider liefert trockenes Gas - Flaschen, Druckminderer und Ventil werden geschont.",
            "Sicherheits- und Rückschlagventile schützen jedes Teil; der Speicherdruck liegt bei 25 bar, weniger als die Hälfte einer Flüssig-CO2-Flasche.",
            "Ein Drucksensor statt des Manometers - und Rasbora zählt, für wie viele Tage der Vorrat reicht.",
            "Günstige Reagenzien, überall erhältlich: Natron und Zitronensäure.",
            "Der Rechner im Artikel legt Flaschen, Sitzungen, Reagenzien und ihren Preis aus.",
          ],
          links: [{ label: "Die CO2-Erzeugungsstation: Gas für ein Jahr ohne Flaschenfüllung", page: "co2-generator-station" }],
        },
        {
          title: "Wie viel CO2",
          points: [
            "Der Bedarf hängt vom Wasservolumen ab, von der Oberfläche, über die das Gas entweicht, von den Pflanzen - Menge und Arten -, von den Fischen, die ihr eigenes beitragen, von der Temperatur und der Chemie des Wassers. Eine allgemeingültige Blasenzahl gibt es nicht; es gibt einen Gehalt im Wasser, den man hält - rund 20 - 30 mg/L im Pflanzenaquarium.",
            "Zu wenig: langsames Wachstum, kleine und blasse neue Blätter, Stängel, die sich strecken und dann zerfallen, und Algen - allen voran Pinselalgen - an der Stelle der Pflanzen.",
            "Zu viel: Fische, die an der Oberfläche nach Luft schnappen, Garnelen, die das Wasser verlassen, morgens tote Fische. CO2 wird nur dosiert, solange das Licht brennt und die Pflanzen es verbrauchen - nie nachts.",
          ],
        },
        {
          title: "Woran man den Gehalt erkennt",
          figure: {
            pic: "aq-co2-checkers-de",
            alt: "Drei Dauertests: blau - zu wenig CO2, grün - optimal, gelb - zu viel",
            caption: "Dauertests: Die Farbe der Indikatorlösung zeigt das CO2 im Wasser - grün heißt rund 30 mg/L",
            layout: "full",
          },
          points: [
            "Ein Blasenzähler zeigt den Gasstrom - nicht, wie viel davon gelöst wurde.",
            "Ein CO2-Dauertest - eine Referenzlösung mit 4 °dKH, deren Farbe dem CO2 im Wasser folgt: blau zu wenig, grün rund 30 mg/L, gelb zu viel. Er reagiert mit etwa einer Stunde Verzögerung.",
            "pH und KH - das CO2 wird daraus über eine Tabelle berechnet; eine Sonde liefert den pH-Wert sekündlich.",
            "Der pH-Abfall - der robusteste Weg: Der pH-Wert des Wassers ohne zugeführtes CO2 (morgens, nach der Nacht) ist die Basis; ein Abfall um etwa 1,0 bedeutet rund 30 mg/L, unabhängig vom KH. So dosiert das System standardmäßig.",
          ],
          links: [{ label: "CO2: die Regelungsarten", page: "co2" }],
        },
        {
          title: "Wie das Gas ins Wasser kommt",
          figure: {
            pic: "aq-co2-dissolving",
            alt: "Sechs Wege, CO2 zu lösen: Keramik-Diffusor, Blasenleiter, Glocke, Glasspirale - im Becken; Inline-Diffusor und Gegenstromreaktor - in der Leitung",
            caption: "Im Becken: Keramik-Diffusor, Blasenleiter, Glocke, Glasspirale. In der Leitung: Inline-Diffusor, Reaktor",
            layout: "full",
          },
          points: [
            "Ein Keramik-Diffusor im Becken - billig und sichtbar: ein Nebel feiner Blasen. Ein Teil erreicht die Oberfläche und entweicht; über Wochen und Monate setzt sich die Keramik zu, die Blasen werden größer, mehr Gas geht verloren - er muss gereinigt oder ersetzt werden.",
            "Eine Glasspirale - ebenfalls im Becken: Das Gas läuft durch ein seitliches Rohr nach unten, steigt eine Glasspirale in einem Glaskörper hinauf und tritt oben durch eine Keramikscheibe aus. Die Spirale zeigt die Blasen wie ein eingebauter Zähler und hält das Wasser aus der Leitung fern; die Scheibe erzeugt den Nebel - und setzt sich zu wie jede Keramik.",
            "Blasenleiter und Glocke - das Gas steigt im Zickzack durchs Becken oder sammelt sich unter einer Kappe: einfach, am langsamsten.",
            "Ein Inline-Diffusor - eine Keramikscheibe in der Filterleitung, der Nebel löst sich auf dem Weg ins Becken; braucht mehr Druck und setzt sich ebenso zu.",
            "Ein Reaktor - ein Gefäß in der Leitung, in dem das Wasser nach unten strömt und die Blasen ihm entgegen steigen, bis sie gelöst sind: Praktisch das ganze Gas geht ins Wasser, nichts zu reinigen, aber er kostet etwas Durchfluss.",
            "Ein Zyklon- (Wirbel-)Reaktor - das Wasser tritt tangential ein und rotiert, hält die Blasen länger im Strom; der wirksamste Weg, und das Gas muss überhaupt nicht fein verteilt werden.",
          ],
          text: [
            "Die Zahlen, die für jede Methode veröffentlicht werden - von „50 %“ bis „fast 100 %“ -, sind Schätzungen, keine Messungen, und sie hängen mehr von Einbauort und Strömung ab als vom Gerät. Ein System, das den pH-Wert misst, sieht das echte Ergebnis: wie weit der pH-Wert für das dosierte Gas gefallen ist.",
          ],
        },
        {
          title: "Die üblichen Probleme",
          points: [
            "Die Dosis driftet mit dem Gasdruck - der Druck eines Generators sinkt, ein Druckminderer kriecht.",
            "Der Blasenzähler will beobachtet, das Nadelventil immer wieder nachgestellt werden.",
            "Der pH-Wert muss täglich geprüft werden.",
            "Der Vorrat geht ohne Vorwarnung zu Ende - und die Pflanzen bekommen tagelang nichts.",
            "Eine Überdosis erstickt die Fische.",
            "Bei der Filterwartung geht bereits dosiertes, noch nicht gelöstes Gas verloren - das Becken bekommt weniger als geplant, die nächsten Tage mehr: eine unruhige Versorgung, und das Biotop zahlt dafür.",
          ],
        },
        {
          title: "Die CO2-Anlage von Rasbora",
          figure: {
            pic: "co2-circulating-mode",
            alt: "Die CO2-Anlage im Betrieb: Luftabscheider, Einspeisekammer, Dosierstrang vom CO2-Vorrat und Reaktor",
            caption: "Im Betrieb: Das Gas löst sich im Reaktor",
            layout: "side",
            legend: [30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40],
          },
          points: [
            "Der Luftabscheider 30. Luft gelangt in den Kreislauf - beim ersten Befüllen, nach der Filterwartung, durch eine Dichtung auf der Saugseite der Pumpe. Im Reaktor nimmt sie den Platz des Wassers ein, in dem sich das CO2 löst, und die Lösung sinkt - bis auf null, wenn die Luft die Kammer füllt. Der Abscheider fängt die Luft durch die Schwerkraft auf, sein automatischer Entlüfter lässt sie hinaus: Das Gas geht nach oben weg, das Wasser weiter zum Reaktor.",
            "Die Einspeisekammer 31. Das CO2 tritt unten durch das Rückschlagventil 38 ein, und das Wasser trägt die Blasen weiter zum Reaktor. Optional für eine schnellere Lösung: ein tangentialer Einlauf unten am Rohr, der CO2-Einlass direkt danach, Prallbleche, die die Blasen zerteilen.",
            "Der Dosierstrang 33 - 38: Vorrat, Drucksensor 34, Magnetventil 35, Nadelventil 36 und optischer Blasenzähler 37. Der Zähler ist das, was dem üblichen Strang fehlt: Das System zählt die Blasen und öffnet das Ventil 35 für genau so viele, wie der Moment braucht - Nadelventil und Vorratsdruck sind nicht mehr kritisch, es genügt, dass überhaupt Blasen steigen.",
            "Der Reaktor 32 - das Wasser strömt an der Wand nach unten, die Blasen steigen ihm entgegen, bis sie verschwinden. Ein tangentialer Einlauf im Kopf versetzt das Wasser in Drehung, Prallbleche unter dem Kopf zerteilen die Blasen - die Wirksamkeit eines Zyklons in einem Gegenstromreaktor.",
            "Die Reaktorentlüftung 39 mit ihrem Magnetventil 40. Mit den Tagen sammeln sich oben Gase, die sich nicht lösen - Stickstoff und Sauerstoff aus dem Wasser selbst, die in die Blasen übergehen, während das CO2 sie verlässt - und drücken den Arbeitsspiegel nach unten. Das System öffnet das Ventil 40 jeden Morgen vor dem CO2-Start, wenn die Nacht das letzte CO2 des Vortags gelöst hat: Hinaus geht nur, was dort nicht hingehört.",
          ],
        },
        {
          title: "Bei der Wartung geht nichts verloren",
          figure: {
            pic: "co2-stopped-mode",
            alt: "Die CO2-Anlage für die Wartung gestoppt: Das Gas wird unter den Köpfen von Einspeisekammer und Reaktor gehalten",
            caption: "Für die Wartung gestoppt: Das Gas bleibt in den Kammern",
            layout: "side",
            legend: [30, 31, 32],
          },
          text: [
            "Für die Wartung wird die Umwälzung gestoppt, der Kreislauf abgesperrt und abgelassen. In einer üblichen Anlage läuft dosiertes, noch nicht gelöstes Gas die Leitung zurück und ist verloren - dem Becken fehlt seine Portion. Hier arbeiten die Kammern 31 und 32 als zwei Gas-Rückschlagventile in entgegengesetzten Richtungen: Das dosierte CO2 bleibt unter ihren Köpfen, bis die Umwälzung wieder anläuft, und das Becken bekommt seine Tagesdosis vollständig.",
          ],
        },
        {
          title: "Was das bringt",
          points: [
            "Praktisch das ganze dosierte Gas löst sich, Luft und Fremdgase werden automatisch entfernt - der Reaktor hält seine Wirksamkeit über Monate.",
            "Kein Diffusor zum Reinigen oder Ersetzen, keine Verbrauchsmittel.",
            "Bei der Wartung geht nichts verloren - die Tagesdosis bleibt die Tagesdosis.",
            "Die Dosis folgt dem, was das Wasser zeigt - dem pH-Abfall -, und die Blasen werden gezählt; Einstellung des Nadelventils und Vorratsdruck spielen eine viel kleinere Rolle. Nicht gar keine: Die Blasengröße ändert sich mit dem Druck, deshalb hat der pH-Wert das letzte Wort, nicht der Zähler.",
            "Der Vorrat wird überwacht: Sein Drucktrend ergibt die verbleibenden Tage, der Mensch erfährt es vorher.",
            "Jede Gasquelle passt - ein Generator, eine Flüssigflasche, Nieder- oder Hochdruck.",
            "Dem Menschen bleibt eine Arbeit: den Vorrat auffüllen.",
          ],
          links: [
            { label: "CO2: Regelung und Schutz", page: "co2" },
            { label: "So ist das System aufgebaut", page: "system" },
          ],
        },
      ],
    },
    {
      slug: "camera-and-nodes",
      group: "article",
      title: "Die KI-Kamera und die Knoten: was wo angeschlossen wird",
      seoTitle: "KI-Kamera und Knoten: was wo angeschlossen wird",
      short: "Die Kamera beobachtet Pflanzen und Fische, die Knoten steuern die Technik. Was jeder Knoten tut und wie Sie den Satz für Ihr Becken zusammenstellen.",
      lead: "Die Sonden messen das Wasser, und die Kamera sieht, wie es Pflanzen und Fischen darin geht. Alle anderen Geräte hängen an wenigen kleinen Platinen, den Knoten. Beginnen können Sie mit einem, die übrigen kommen dazu, wenn Sie sie brauchen.",
      sections: [
        {
          title: "Die KI-Kamera 48",
          text: [
            "Die Kamera fotografiert das Becken nach Zeitplan, und die KI sieht sich die Fotos an. Sie erkennt, ob die Pflanzen wachsen, welche Farbe die Blätter haben, wie sich die Fische verhalten, wo Algen beginnen und welche Farbe der CO2-Dauertest zeigt.",
            "Das ist eine unabhängige Prüfung von allem anderen. Fehlt den Pflanzen Dünger, CO2 oder Licht, zeigen es die Blätter lange vor jedem Test.",
            "Die Fotos gehen über MQTT an den Prozess AI Analyzer. Er gibt sie an das Modell weiter und speichert die Antwort neben dem Foto - in der Galerie des Beckens und in der Historie.",
          ],
        },
        {
          title: "Warum man der Analyse trauen kann",
          points: [
            "Zuerst eine Prüfung. Das Modell muss Fotos beurteilen, deren Ergebnis schon feststeht. Erst danach vertraut man ihm Ihr Becken an.",
            "Ein Vergleich statt eines einzelnen Fotos. Die Blätter dieser Woche liegen neben denen der letzten.",
            "Es gibt ein Ziel. Sie zeigen, wie das Becken werden soll, und die KI sagt nicht nur, was nicht stimmt, sondern auch, wie weit es noch ist.",
            "Ein zweiter Zeuge. Die Farbe des Dauertests wird mit dem CO2 verglichen, das sich aus der pH-Sonde ergibt.",
            "Das letzte Wort haben Sie. Die Berichte Tank Health und Plant Growth kommen nach Zeitplan; der Assistent erklärt sie und schlägt Änderungen vor. Selbst ändert er nur, wozu Sie ihn befugt haben.",
          ],
        },
        {
          title: "Die Knoten",
          text: [
            "Ein Knoten ist eine kleine STM32-Platine, die direkt neben der Technik sitzt. Alle Knoten hängen an einem CAN-Bus: zwei Drähte und Strom entlang des Unterschranks. Die Kamera kommt über das Netzwerk dazu.",
            "Jeder Knoten ist ein Paket aus der Bibliothek. Die Prozesse suchen keine Platine, sondern eine Rolle: „Pumpe“, „Wasserstandssensor“. So lässt sich ein Knoten ersetzen oder ergänzen, und alles andere bleibt, wie es ist. Die Nummern sind Positionen im Gesamtschema.",
          ],
          partsGrid: "plain",
          parts: [
            { title: "Aquarium Control - die Basis", text: ["Einer pro Becken. Wasser- und Raumtemperatur, die Pumpe 12 mit dem Durchflusssensor 13, der Heizer 26, der UV-Klärer 10, der Luftkompressor 45, die Wasserstandssensoren 24, der Leckagesensor 25, die Innenfilter. Frischwasser: Ventil 20, Durchflusssensor 21, Druck."] },
            { title: "CO2 Control", text: ["Die pH-Sonde mit Temperatur (in der Kammer 9), der Vorratsdruck 34, der Blasenzähler 37, das CO2-Ventil 35."] },
            { title: "Water Quality", text: ["Gelöster Sauerstoff, Leitfähigkeit, NO3 und NH4 - alle Sonden in der Kammer 9."] },
            { title: "Nutrient Dosing", text: ["Fünf Pumpen 28 mit Stromüberwachung und die Füllstandssensoren von fünf Behältern 27."] },
            { title: "Light Control", text: ["Acht Hauptkanäle mit gemessener Leistung und vier externe Dimmerkanäle 47. Dazu gehört das Lichtpanel mit Display und Tasten."] },
            { title: "Die KI-Kamera 48", text: ["Ein eigener Knoten: Er schickt die Fotos per MQTT über das Netzwerk."] },
          ],
          points: [
            "Jeder Knoten hat einen Summer, drei davon auch Status-LEDs: Von einem Problem erfahren Sie auch ohne Bildschirm.",
            "Der Leckagesensor 25 hat am Basisknoten einen eigenen Eingang. Das Entlüftungsventil des Reaktors 40 und der Regen 43 belegen vorerst freie Kanäle: Eigene Rollen bekommen sie in den nächsten Versionen der Platinen.",
          ],
        },
        {
          title: "Welche Ausstattung zu Ihrem Becken passt",
          text: ["Beginnen Sie beim Becken selbst: Wer lebt darin, und wovon hängen diese Tiere und Pflanzen ab? Danach kommt dazu, was Ihr Ziel verlangt. Hier sind sechs verbreitete Typen von Süßwasserbecken und eine Tabelle, was jedes braucht."],
          partsGrid: "plain",
          parts: [
            { title: "Gesellschaftsbecken", text: ["Friedliche Fische und ein paar anspruchslose Pflanzen. Nötig sind eine gleichmäßige Temperatur, ein Filter, der läuft, und regelmäßige Wasserwechsel - das alles übernimmt der Basisknoten. Fangen Sie damit an, wenn noch nicht feststeht, was aus dem Becken wird."] },
            { title: "Pflanzen ohne CO2", text: ["So ein Becken wächst langsam und verzeiht einen ausgelassenen Wasserwechsel. Basisknoten, mäßiges Licht mit kurzem Tag und wenig Dünger genügen. Kein starkes Licht ohne CO2: Es nährt die Algen und nicht die Pflanzen."] },
            { title: "Pflanzenaquarium mit CO2", text: ["Schnelles Wachstum braucht Licht, CO2 und Dünger zugleich. Wer nur eines davon verstärkt, hilft den Algen. Nehmen Sie deshalb gleich alle drei Knoten, eine Strömung bis in jede Ecke und Belüftung in der Nacht, wenn die Pflanzen selbst Sauerstoff verbrauchen."] },
            { title: "Diskus", text: ["Fische für warmes und sehr sauberes Wasser: 28-30 °C. Ratgeber empfehlen, bis zur Hälfte des Wassers pro Woche zu wechseln. Das System teilt diese Menge in kleine tägliche Portionen und wärmt sie mit demselben Heizer. Warmes Wasser hält weniger Sauerstoff, also gehört Belüftung dazu, und der NO3-Trend zeigt, ob die Wechsel reichen."] },
            { title: "Malawi-Buntbarsche", text: ["Das Becken ist dicht besetzt, deshalb zählen zuerst Filterung und Sauerstoff: Pumpe und Biofilter mit Reserve wählen, die Belüftung immer laufen lassen. Das Wasser muss hart und alkalisch sein. Korallensand hält es so, und die Sonden für pH und Leitfähigkeit zeigen, dass es so bleibt."] },
            { title: "Garnelen", text: ["Gleichmäßige Werte sind wichtiger als eine genaue Zahl. Die wichtigste Sonde misst die Leitfähigkeit: Sie zeigt, wie viele Salze im Wasser sind. Geben Sie Frischwasser in kleinen Portionen zu, bei Weichwasserarten Osmosewasser mit Mineralien. Ein Schwamm auf der Ansaugung schützt den Nachwuchs, und Medikamente mit Kupfer sind tabu."] },
          ],
          matrix: {
            caption: "Was jeder Beckentyp braucht",
            levels: ["nicht nötig", "sinnvoll", "nötig"],
            head: ["Gesellschaft", "Pflanzen ohne CO2", "Pflanzen mit CO2", "Diskus", "Malawi", "Garnelen"],
            rows: [
              { label: "Aquarium Control: die Basis", cells: [2, 2, 2, 2, 2, 2] },
              { label: "Leckagesensor (25)", cells: [2, 2, 2, 2, 2, 2] },
              { label: "Light Control", cells: [0, 1, 2, 1, 0, 0] },
              { label: "CO2 Control", cells: [0, 0, 2, 0, 0, 0] },
              { label: "Nutrient Dosing", cells: [0, 1, 2, 0, 0, 0] },
              { label: "Water Quality", cells: [0, 0, 1, 1, 1, 2] },
              { label: "Belüftung (45, 46)", cells: [0, 0, 1, 2, 2, 1] },
              { label: "UV-Klärer (10)", cells: [0, 0, 1, 1, 1, 0] },
              { label: "KI-Kamera (48)", cells: [0, 1, 1, 1, 1, 1] },
            ],
            note: "Das Schema gilt für Süßwasser. Ein Meerwasserbecken braucht zusätzlich einen Abschäumer, eine Kontrolle des Salzgehalts und eine Nachfüllautomatik.",
          },
        },
        {
          title: "Was Sie für Ihr Ziel ergänzen",
          text: ["Dasselbe Becken richtet jemand, der viel reist, anders ein als jemand, der es für einen Wettbewerb vorbereitet. Hier sind sechs verbreitete Ziele und was sich für jedes zuerst lohnt."],
          partsGrid: "plain",
          parts: [
            { title: "Weniger Routine", text: ["Der automatische Wasserwechsel (16-25) und der Durchflusssensor (13), der rechtzeitig zeigt, dass sich der Filter zusetzt. Bei Pflanzen auch die Düngung."] },
            { title: "Häufige Reisen", text: ["Vorräte, in Tagen gezählt, der Leckagesensor (25), Nachrichten aufs Telefon und eine kleine USV für die Steuerung."] },
            { title: "Schnelles Wachstum und Aquascaping", text: ["CO2, Licht nach Wh pro Tag, tägliche Düngung und eine KI-Kamera mit einem Zielbild - so soll das Becken einmal aussehen."] },
            { title: "Zucht und empfindliche Arten", text: ["Water Quality, kleine tägliche Wasserwechsel und ein zweiter Thermostat am Heizer. Die Kamera hilft, verändertes Verhalten zu bemerken."] },
            { title: "Verstehen, was im Becken geschieht", text: ["Sonden und Kamera zusammen: Die Sonden messen das Wasser, die Kamera sieht, wie es auf Tiere und Pflanzen wirkt. Der Verlauf zeigt den Zusammenhang, und der Assistent erklärt ihn."] },
            { title: "Kleines Budget", text: ["Zuerst der Basisknoten, der Rest später und einzeln. Eine vorhandene Leuchte mit Dimmereingang kann bleiben."] },
          ],
          links: [{ label: "Ein Aquarium, das ein Jahr allein läuft", page: "autonomy" }],
        },
        {
          title: "In welcher Reihenfolge die Knoten dazukommen",
          text: [
            "Die Platine ist noch nicht fertig? Starten Sie den Knoten virtuell: Das System simuliert ihn samt seinen Geräten. Sie stellen Steuerung, Regeln und Panels ein und schalten dann auf die echte Platine um.",
          ],
          steps: [
            "Aquarium Control - immer. Temperatur, Durchfluss, Heizer, Wasserstand, Wasserwechsel. Ohne Außenkreislauf fallen Pumpe und Durchflusssensor einfach weg.",
            "CO2 Control - wenn die Pflanzen CO2 bekommen. Ohne CO2 lässt sich die pH-Sonde an Water Quality anschließen.",
            "Nutrient Dosing - wenn Sie täglich düngen. Ein Pflanzenaquarium braucht das.",
            "Water Quality - um Sauerstoff und Nährstoffe im Blick zu behalten. Jede Sonde ist optional.",
            "Light Control - um das Licht in Wh pro Tag zu zählen. Auch Ihre vorhandene Leuchte passt, wenn sie einen Dimmereingang hat.",
            "Die KI-Kamera - der letzte und spannendste Schritt: Das System beginnt, das Ergebnis zu sehen.",
          ],
          links: [
            { label: "So ist das System aufgebaut", page: "system" },
            { label: "Sicherheit und Meldungen", page: "safety" },
          ],
        },
      ],
    },
  ],
  extra: {
    "water-quality": [
      {
        title: "Die Sondenkammer",
        figure: {
          pic: "aq-probe-chamber",
          alt: "Die Sondenkammer auf der Hauptleitung: von oben eingeschraubte Sonden mit Kabeln, ein automatischer Entlüfter",
          caption: "Die Sondenkammer 9: das Wasser durch den Sockel hinein und hinaus, die Sonden von oben, der Entlüfter",
          layout: "side",
        },
        text: [
          "Die Sonden hängen nicht im Becken: Sie sitzen in der Sondenkammer 9 im Kreislauf - einem weiten Gefäß, in dem die Strömung langsamer wird, mit Anschlüssen für Sonden, die von oben eingeschraubt werden, und einem automatischen Entlüfter, der Luft hinauslässt und sich durch das Wasser darin schließt. Eine Sonde kommt zum Reinigen und Kalibrieren ohne Werkzeug heraus, ohne das Becken anzufassen.",
          "Entscheidend ist der Platz der Kammer: nach dem mechanischen Filter, damit die Sonden länger sauber bleiben, und vor allem, was das Wasser verändert - UV, die Bakterien des Biofilters, Heizer, Dünger, CO2. Die Sonden messen das Wasser des Beckens, nicht das Wasser, das der Kreislauf gerade aufbereitet hat. Die Hauptleitung läuft durch den Sockel der Kammer - das Wasser kommt unten hinein und geht unten hinaus -, und die Kammer ist hoch, sodass die Sonden deutlich darüber enden: An den Sensoren wird die Strömung langsamer, und schwerer Schmutz geht mit der Leitung weiter, statt sich um die Sonden abzusetzen.",
        ],
      },
      {
        title: "Welche Sonden",
        points: [
          "pH - eine Glaselektrode, die Grundlage der CO2-Regelung. Sie altert - die Steilheit sinkt Monat für Monat -, deshalb wird sie mit zwei Puffern (7,00 und 4,01) kalibriert und nach ein, zwei Jahren ersetzt.",
          "Temperatur - für den Heizer und für die pH- und EC-Werte, die von ihr abhängen.",
          "EC / TDS - zwei Graphit- oder Stahlelektroden: robust und stabil, zeigt sie die Summe der gelösten Salze - wie Dünger und Wasserwechsel das Wasser bewegen.",
          "Gelöster Sauerstoff - galvanisch oder optisch. Eine galvanische Sonde verbraucht Anode und Elektrolyt auch im Ruhezustand, braucht an ihr vorbeiströmendes Wasser - die Kammer liefert es - und driftet; eine optische (Lumineszenz-)Sonde kostet mehr, driftet kaum, braucht keine Strömung und nur ab und zu eine neue Kappe.",
          "NO3 und NH4 - ionenselektive Elektroden: Den Trend zeigen sie gut, den absoluten Wert weniger. Sie driften schneller als pH, und andere Ionen stören - Kalium, das ein Pflanzenaquarium täglich bekommt, verschiebt den Ammoniumwert. Deshalb werden sie öfter kalibriert und mit Tröpfchentests abgeglichen.",
          "Was bei den Tests bleibt: KH, GH, PO4, Fe. Am wichtigsten ist KH - über ihn macht die CO2-Regelung aus einem Ziel in mg/L ein pH-Ziel.",
        ],
      },
      {
        title: "Sonden in einem Wasser",
        text: [
          "Wasser leitet, also teilen sich alle Sonden, Pumpen und Heizer darin einen elektrischen Pfad. Eine kleine Spannung vom Nachbarn verschiebt einen pH-Wert um Zehntel - das klassische „der pH springt, wenn die Pumpe anläuft“. Zwei Maßnahmen wirken zusammen: der Kreis jeder Sonde auf dem Knoten galvanisch getrennt, und die empfindlichen Sonden in getrennte Kammern auseinandergerückt - deshalb hat das Schema zwei Kammern 9.",
        ],
      },
      {
        title: "Stimmt die Sonde?",
        points: [
          "Eine geführte Kalibrierung mit Referenzlösungen, jeder Schritt wartet auf einen stabilen Wert.",
          "Jeder manuelle Test wird mit seiner Sonde verglichen - eine Abweichung über der Toleranz verlangt eine Kalibrierung.",
          "Der Dauertest auf den Fotos der KI-Kamera - eine unabhängige CO2-Messung neben der pH-Sonde.",
          "Für den Wert, von dem die Regelung am meisten abhängt - pH -, ist eine zweite Sonde in einer anderen Kammer die billigste Versicherung: Zwei Sonden, die sich widersprechen, sind eine Meldung, kein totes Becken.",
        ],
        links: [
          { label: "Die Sonden kalibrieren", page: "calibration-probes" },
          { label: "Gegenproben mit externen Geräten", page: "calibration-cross-checks" },
        ],
      },
    ],
    filtration: [
      {
        title: "Die Filter im Schema",
        figure: {
          pic: "filtration",
          alt: "Das Filterschema: UV-Klärer, Biofilter, Pumpe, Durchflusssensor und Upflow-Filter mit Bypass",
          caption: "Die Filterung: UV, Biofilter, Pumpe, der Upflow-Filter am Bypass",
          layout: "full",
          legend: [10, 11, 12, 13, 14, 15],
        },
        text: [
          "Das Wasser erreicht die Filter bereits ohne groben Schmutz (der mechanische Filter 4) und bereits gemessen (die Sondenkammer 9). Der UV-Klärer 10 sitzt vor dem Biofilter 11, der aufnimmt, was das UV zurücklässt; die Pumpe 12 nach dem Biofilter, der sie sauber hält; der Upflow-Filter 14 hängt an einem Bypass nach der Pumpe und wird mit dem Ventil 15 zu- und abgeschaltet.",
        ],
      },
      {
        title: "Der Biofilter",
        text: [
          "Der Biofilter ist die Niere des Beckens: Bakterien auf seinem Material wandeln das Ammoniak von Fischen und Zersetzung in Nitrat um. Sie brauchen Fläche, Sauerstoff mit der Strömung und Zeit - ein für sein Becken zu kleiner Filter setzt sich zu, bremst die Strömung und stoppt am Ende den ganzen Kreislauf. Richtig bemessen pendelt er sich nach einiger Zeit ein und braucht kaum noch eine Reinigung; lässt der Durchfluss doch nach, gibt ihm der Rückspülhahn 6 seinen Durchsatz in Sekunden zurück.",
          "Das Material in Schichten: zuerst grober Schaumstoff, dann poröse Keramik oder Sinterglas - das Zuhause der Bakterien - und am Ende nichts Feines. Filterwatte poliert das Wasser wunderbar, aber sie ist die Schicht, die sich zuerst zusetzt und den Durchfluss stoppt; in einem Kreislauf, der monatelang läuft, lässt man sie besser weg - feiner Schmutz ist die Aufgabe des mechanischen und des Upflow-Filters.",
        ],
        calc: "bio",
      },
      {
        title: "Der Upflow-Filter: Sand oder Wirbelbett",
        figure: {
          pic: "upflow-fills",
          alt: "Zwei Upflow-Filter: einer mit fluidisiertem Sand, einer mit einem Wirbelbett aus Kunststoffträgern",
          caption: "Links fluidisierter Sand, rechts ein Wirbelbett",
          layout: "side",
          legend: [14, 15],
        },
        text: [
          "Der Upflow-Filter 14 ist eine Filtertasse, in der das Wasser durch ein Mittelrohr nach unten läuft und durch das Material aufsteigt. Die Strömung hebt das Material und hält es in Bewegung - nichts verdichtet sich, nichts setzt sich zu. Zwei Füllungen arbeiten darin, beide biologisch:",
        ],
        points: [
          "Fluidisierter Sand. Das Wasser hält feinen Sand in der Schwebe, er „kocht“ in der Tasse. Sand hat die größte Fläche pro Liter aller Filtermaterialien - eine kleine Tasse leistet die Arbeit eines großen Außenfilters. Seine Schwäche ist der Stillstand: Ohne Strömung setzt sich der Sand, verdichtet sich und läuft nur widerwillig wieder an - die Tasse braucht eine ausreichend starke Pumpe und einen Biofilter davor, der sich nie zusetzt.",
          "Ein Wirbelbett (Kunststoffträger vom Typ K1). Die Träger schweben und wirbeln im aufsteigenden Wasser, die Bakterien wachsen auf ihren geschützten Innenflächen. Weniger Fläche als Sand, aber nichts kann sich verdichten: Das Bett verzeiht eine stehende Pumpe und läuft sofort wieder an.",
        ],
      },
      {
        title: "Warum er im Pflanzenaquarium meist aus ist",
        text: [
          "Ein so wirksamer Filter ist ein Konkurrent der Pflanzen: Seine Bakterien nehmen das Ammonium, das die Pflanzen selbst nehmen würden. Im Pflanzenaquarium steht er deshalb meist hinter dem Bypass 15 und wird gezielt zugeschaltet - bei einer Bakterienblüte, trübem Wasser, einem Becken mit wenig Pflanzen, einem neuen Becken, das schnell Bakterien braucht. Das Ventil wird von Hand umgelegt; das System erfährt, dass das Paket in der Leitung ist, und nimmt die Durchflusskurve dieses Wegs.",
        ],
      },
    ],
    heating: [
      {
        title: "Im Schema",
        text: [
          "Der Durchlaufheizer 26 sitzt im Kreislauf hinter der Einspeisung des Frischwassers 23: Ein Heizer wärmt Beckenwasser und Frischwasser zugleich, und der tägliche Wechsel bringt nie kaltes Wasser ins Becken. Der Durchflusssensor 13 ist seine Verriegelung - ohne Durchfluss bleibt der Heizer aus.",
        ],
        links: [{ label: "So ist das System aufgebaut", page: "system" }],
      },
    ],
    fertilizers: [
      {
        title: "Im Schema",
        figure: {
          pic: "nutrients",
          alt: "Das Düngerschema: fünf Behälter mit Füllstandssensoren, fünf Dosierpumpen, fünf getrennte Einspeisungen",
          caption: "Fünf Behälter, fünf Pumpen, fünf Einspeisungen",
          layout: "side",
          legend: [27, 28, 29],
        },
        text: [
          "Jeder Dünger hat seinen Behälter 27 mit Füllstandssensor und Rohr bis zum Boden, seine eigene Pumpe 28 und seine eigene Einspeisung 29 in die Hauptleitung. Getrennte Einspeisungen sind wichtig: Konzentrierte Dünger, die sich in einem Schlauch treffen, reagieren miteinander, bevor das Wasser sie verdünnt - Eisen mit Phosphat ist der klassische Fall. Jeder kommt für sich in den Strom und löst sich, bevor er die anderen trifft.",
          "Die Einspeisungen münden von oben und nach dem Heizer in die Leitung. Die Dosierzeit legt man am besten weit weg vom Wasserwechsel - sonst geht ein Teil der Dosis über den Überlauf hinaus, bevor die Pflanzen ihn nehmen.",
          "Die Dosierung ist der eine Dienst, dessen Fehler das Becken vergiften kann, deshalb wird sie dreifach überwacht: ein Relais pro Pumpe, der Strom jeder Pumpe - ein klebendes Relais zeigt sich sofort - und der Behälterpegel gegen die abgegebenen ml.",
        ],
      },
      {
        title: "Der Füllstandssensor",
        figure: {
          pic: "aq-level-sensor",
          alt: "Ein aufgeschnittener Düngerbehälter: ein Schwimmersensor an einem Stahlstab, das Rohr der Pumpe bis zum Boden",
          caption: "Ein Schwimmer am Stab und das Rohr der Pumpe bis zum Boden",
          layout: "side",
        },
        text: [
          "In jedem Behälter steckt ein Schwimmersensor: Ein Schwimmer mit Magnet gleitet an einem Stahlstab, und Reedkontakte und Widerstände im Stab machen aus seiner Höhe einen Widerstand - von etwa 0 bis 190 Ohm über die Länge des Stabs. Die Stufen sind ungleich und der Behälter ist kein Zylinder, deshalb verlässt sich das System nie auf eine Formel: Eine Kalibrierung füllt Schritt für Schritt ein bekanntes Volumen ein und speichert die eigene Tabelle des Behälters, aus der später in ml gelesen wird.",
          "Das Rohr der Pumpe reicht neben dem Stab bis zum Boden - der Behälter leert sich vollständig, und der Pegel ist bis ganz unten bekannt.",
        ],
        links: [{ label: "Die Behälterpegel kalibrieren", page: "calibration-bottles" }],
      },
    ],
    co2: [
      {
        title: "Die ganze CO2-Kette",
        text: ["Die Quellen, wie viel CO2 ein Becken braucht und woran man es erkennt, die Wege, es zu lösen, und die CO2-Anlage des Schemas - Luftabscheider, Einspeisekammer, ein Reaktor, der sich selbst entlüftet und das dosierte Gas über die Wartung hält."],
        links: [{ label: "CO2 für das Pflanzenaquarium: Quellen, Dosierung, Lösung", page: "co2-system" }],
      },
    ],
    light: [
      {
        title: "Was dieses Licht anders macht",
        points: [
          "Das Tageslicht wird als Energie vorgegeben - Wh pro Tag - und genau gehalten, egal welche Vorlage, Kurve, Jahreszeit oder Leuchte. Keine andere Aquarienbeleuchtung, die der Autor kennt, tut das, und genau das erlaubt, Licht wie Dünger zu dosieren - von Hand oder durch die KI - ohne jede Kalibrierung.",
          "Jede LED-Leuchte: Der Controller hält die eingestellte Leistung jedes Kanals mit Rückkopplung, unabhängig von Leistung und Effizienz der LEDs. Nur zwei Bedingungen - die LED-Spannung innerhalb der Versorgung des Controllers und genug Leistung in der Leuchte für das Becken.",
          "Keine Kanalkalibrierung - ab Werk wird nur die maximale Leistung jedes Kanals eingetragen.",
          "Konstantstrom für die LEDs - kein Flimmern, weder fürs Auge noch für eine Kamera.",
          "Pflanzenkanäle mit einem Spektrum für das Wachstum, eine Siesta - eine Pause im Tag gegen die Algen - und die Jahreszeiten: Tages-, Wochen-, Monats- und Jahresprofile.",
          "Ein Gewitter: Blitzvorlagen mit den Farben der Blitze; die Lichtvorlage gibt einem Gewitter zufällige Blitze - Rasbora schickt dem Knoten Länge und Helligkeit eines Blitzes, und die Firmware des Knotens spielt eine Folge, die einem echten Blitz so nahe kommt, wie es die LEDs erlauben.",
          "Eine klare Oberfläche für die ganze Konfiguration, Fernzugriff darauf.",
        ],
        links: [
          { label: "Lichtvorlagen: Spektren, Kurven, Jahreszeiten", page: "light-templates" },
          { label: "Siesta: ein Lichttag mit Pause", page: "siesta" },
          { label: "Regen statt Luftpumpe - und Blitze", page: "rain" },
          { label: "Wh pro Tag: das Licht als Dosis", to: "/solutions/aquarium/light-dose/" },
          { label: "Für Leuchtenhersteller: dasselbe in Ihrem Produkt", to: "/solutions/aquarium/for-makers/" },
        ],
      },
    ],
    aeration: [
      {
        title: "Regen und Luft im Schema",
        points: [
          "Die Regenleiste 44 über dem Wasser, gespeist aus dem Rücklauf über Ventil oder Pumpe 43 - Tropfen brechen die Oberfläche und bringen Sauerstoff hinein, wie ein Regen.",
          "Ein Ventil hat eine Geschwindigkeit; eine Pumpe mit variabler Drehzahl gibt Nieselregen oder Platzregen - in diesem Schema sitzt sie aber nach der Umwälzpumpe unter Druck und ließe ohne Ventil auch im Stillstand Wasser durch.",
          "Der Luftkompressor 45 mit dem Ausströmer am Boden 46 - die Reserve: wenn der Regen nicht reicht oder ein Becken gar keinen Regen hat.",
          "Tagsüber liefern die Pflanzen den Sauerstoff, und starke Belüftung würde das CO2 austreiben; nachts wird kein CO2 gebraucht, wohl aber Sauerstoff - der Platz der Belüftung ist also die Nacht.",
        ],
        links: [{ label: "Regen statt Luftpumpe", page: "rain" }],
      },
    ],
  },
};
