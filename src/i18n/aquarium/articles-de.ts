// The light articles in German (iot AGENTS_TO_DO.md, long task 16, 2026-11-09) - the Ukrainian ones
// (articles-uk.ts) are the originals.
import type { AqContent, AqDirection } from "./types";

export const articlesMetaDe: AqContent["articles"] = {
  eyebrow: "Artikel",
  title: "Artikel über das Licht",
  lead: "Das Licht ist mehr als ein Ziel in Wh pro Tag. Wie man den Tag teilt, damit die Algen zurückweichen, wie Regen eine Luftpumpe ersetzt und wie man sein eigenes Licht baut - vom Spektrum bis zu den Jahreszeiten.",
  siestaChart: {
    title: "Der Siesta-Tag der Demo: 1800 Wh, so wie das System ihn fährt",
    total: "das ganze Licht, W",
    plant: "der Pflanzenkanal, W",
    active: "4 h",
    dip: "3 h Siesta",
    spectra: {
      moon: "Mondlicht",
      sunrise: "Sonnenaufgang",
      sun: "Sonniger Tag",
      overcast: "Bedeckt",
      rain: "Regen",
      sunset: "Sonnenuntergang",
    },
  },
};

export const articlesDe: AqDirection[] = [
  {
    slug: "siesta",
    group: "article",
    title: "Siesta: ein Lichttag mit Pause",
    short: "Ein langer Tag ist, was Pflanzen brauchen - und Algen auch. Wie ein in zwei Hälften geteilter Tag die Algen aus meinem Pflanzenaquarium vertrieb und wie Rasbora so einen Tag fährt, ohne den Pflanzen eine einzige Wattstunde zu nehmen.",
    lead: "Ein Pflanzenaquarium braucht einen langen hellen Tag, und genau darauf warten die Algen. Den Tag mit einer Pause in der Mitte zu teilen, ist ein alter Streit unter Aquarianern. Ich habe es an meinem eigenen Becken ausprobiert - und in Rasbora ist es jetzt ein gewöhnlicher Lichtmodus.",
    sections: [
      {
        title: "Licht für die Pflanzen - und für die Algen",
        text: [
          "Pflanzen in einem Pflanzenaquarium wachsen genau so weit, wie das Licht es zulässt: Damit rotblättrige Pflanzen kompakt bleiben und nicht in die Höhe schießen, braucht ein Becken acht bis zehn Stunden kräftiges Licht am Tag.",
          "Doch derselbe Tag nährt die Algen. Ein grüner Belag auf Scheiben und Steinen, Fadenalgen an den Blättern, braune Kieselalgen in einem jungen Becken - sie reagieren schneller auf das Licht als die Pflanzen und nehmen, was die Pflanzen nicht rechtzeitig verbrauchen. Der klassische Rat lautet: ein kürzerer, dunklerer Tag. Die Algen weichen dann tatsächlich zurück - und die Pflanzen auch, der eigentliche Grund für das Licht.",
        ],
      },
      {
        title: "Der Streit um den geteilten Tag",
        text: [
          "Daher ein anderer Ansatz: den Tag nicht verkürzen, sondern mit einer Pause in der Mitte teilen. Seine Befürworter sagen, die Pflanzen kehren nach der Pause schnell zur Photosynthese zurück und zehren von ihren Reserven, während die Algen langes, ununterbrochenes Licht brauchen - die Pause bringt sie aus dem Takt.",
          "Die Gegenseite hält dagegen, das Licht des Tages sei dasselbe, und den Algen sei es egal, ob es am Stück oder in zwei Teilen kommt. Ernsthafte Studien an Aquarien gibt es wenige, also entscheidet jeder selbst - an seinem eigenen Becken.",
        ],
      },
      {
        title: "Mein Versuch",
        text: [
          "Irgendwann wollte ich es selbst wissen. Vor dem Versuch hatte mein Pflanzenaquarium acht Stunden Licht ohne Pause, und die grünen Algen an Scheiben und Blättern kamen immer wieder.",
          "Ich habe im System nichts geändert außer dem Lichttag: dasselbe CO2, dieselben Dünger, dieselben Wasserwechsel, dieselben Pflanzen und Fische. Statt acht Stunden am Stück - zwei aktive Abschnitte von vier Stunden mit drei Stunden Pause dazwischen (4-3-4).",
          "Nach ein paar Wochen war der Unterschied deutlich zu sehen: merklich weniger grüner Belag, sauberere Blätter. Und das hielt in den folgenden Monaten an. Ein Becken ist keine Studie - aber das Ergebnis reichte, um so einen Tag zu einem eigenen Modus im System zu machen.",
          "Eine Siesta ist kein Allheilmittel gegen Algen im Aquarium. Aber der Ansatz funktioniert, und zusammen mit den anderen Mitteln gegen Algen und stabilen Werten im System hat er gute Chancen, am Ende ein besseres Ergebnis zu bringen als jedes dieser Mittel allein. Zumal Rasbora ihn von Haus aus anbietet - ohne zusätzliches Geld, zusätzliche Hardware oder Arbeit.",
        ],
        points: ["Anatolii Semochko, der Autor von Rasbora"],
      },
      {
        title: "Eine Siesta ist ein Glied der Kette",
        text: [
          "Kein einzelner Trick besiegt die Algen - das schafft ein Gleichgewicht: Die Pflanzen müssen Licht und Nährstoffe schneller verbrauchen, als die Algen es können. Eine Siesta wirkt zusammen mit dem Rest dieses Gleichgewichts:",
        ],
        points: [
          "Gleichmäßiges CO2 über den Lichttag - was den Pflanzen am meisten fehlt und wovon die Algen profitieren",
          "Ausgewogene Dünger in kleinen Tagesdosen - kein Überschuss an Nitrat und Phosphat, keine hungernden Pflanzen",
          "Regelmäßige Wasserwechsel - gleichmäßige Chemie statt Schwankungen zwischen großen Wechseln",
          "Genug schnellwachsende Pflanzen - sie nehmen den Algen die Nährstoffe weg",
          "Gute Strömung und Filterung - keine toten Ecken, ein verschmutzender Filter rechtzeitig bemerkt",
          "Ein UV-Klärer gegen Schwebealgen",
          "Putzkolonne unter den Bewohnern: Garnelen, Schnecken, Otocinclus",
          "Licht in Wh pro Tag gezählt - genau so viel, wie die Pflanzen nutzen können",
        ],
      },
      {
        title: "All das gibt es schon im Rasbora Aquarium System",
        text: [
          "Das Rasbora Aquarium System hat für dieses Gleichgewicht eine ganze Reihe von Systemen, und die Siesta ist nur eines davon: CO2 nach pH, tägliche Düngerdosen, an den Füllständen der Flaschen geprüft, ein täglicher automatischer Wasserwechsel, Strömung mit überwachter Filterverschmutzung, ein UV-Klärer, Sonden für die Wasserqualität mit ihrer Kalibrierung und Licht nach seiner Tagesenergie.",
          "Jeder Dienst hält seinen eigenen Wert gleichmäßig, und die Siesta kümmert sich um das Licht. Zusammen ergeben sie genau die Stabilität, die die Pflanzen mögen und die Algen nicht.",
        ],
        links: [
          { label: "Der Dienst CO2", page: "co2" },
          { label: "Dünger", page: "fertilizers" },
          { label: "Wasserwechsel", page: "water-change" },
          { label: "Sonden und Wasserqualität", page: "water-quality" },
          { label: "UV-Klärer", page: "uv" },
        ],
      },
      {
        title: "Wie Rasbora einen Tag mit Siesta fährt",
        chart: "siesta",
        text: [
          "In der Demo ist es das Tagesprofil \"Siesta\" für das Becken Planted Aquascape: zwei helle Abschnitte von vier Stunden (09:00-13:00 und 16:00-20:00) und drei Stunden Siesta dazwischen.",
          "Vor allem geht die Lichtdosis nicht verloren. Der Besitzer legt die Lichtenergie des Tages fest (in der Demo 1800 Wh), und das System rechnet die Kurve so um, dass der Tag genau so viele Wattstunden liefert. Eine Siesta nimmt den Pflanzen kein Licht - sie verteilt es nur anders über die Zeit: Die grüne Linie im Diagramm ist der Pflanzenkanal, in beiden hellen Abschnitten voll an.",
          "CO2 und Dünger folgen dem echten Lichttag, nicht der Uhr: CO2 öffnet vor jedem hellen Abschnitt, sodass die Pflanzen die Photosynthese mit reichlich Kohlendioxid beginnen.",
        ],
        shot: { name: "aq-light-day-siesta", caption: "Das Tagesprofil \"Siesta\": Abschnitte mit ihren Spektren auf einer Kurve mit einer Senke in der Mitte" },
      },
      {
        title: "Wolken statt Dunkelheit",
        text: [
          "Eine Siesta ist kein ausgeschaltetes Licht. In der Senke wird das Licht schwach und bewölkt: zuerst die Vorlage \"Bedeckt\", dann \"Regentag\". Die Fische sehen einen gewöhnlichen Tag, das Becken bleibt für die Menschen ringsum lebendig, die Pflanzen setzen eine langsame Photosynthese fort - und den Algen fehlt ihr langes helles Licht.",
          "Der Morgen beginnt mit einem Sonnenaufgang, der Abend endet mit einem Sonnenuntergang und danach einem Mondabend. Jedes davon ist eine eigene Spektrumvorlage, leicht für das eigene Becken zu ändern.",
        ],
        shot: { name: "aq-light-curves-siesta", caption: "Die Tageskurve \"Siesta\": zwei vierstündige Plateaus und die Senke dazwischen" },
        links: [
          { label: "Wie man Spektren, Kurven und Jahreszeiten bearbeitet", page: "light-templates" },
          { label: "Das Licht einrichten: von der Leuchte bis zu Wh pro Tag", page: "light-setup" },
        ],
      },
      {
        title: "In der Demo ausprobieren",
        steps: [
          "Das Becken Planted Aquascape öffnen und Service - Main Light - Day drücken.",
          "\"Siesta\" aufklappen: seine Abschnitte, Spektren, Kurve und was es liefert - die Spitze, Wh pro Tag.",
          "Die Schnelltest-Taste spielt den ganzen Tag in wenigen Sekunden auf der Leuchte selbst ab.",
          "Zum Einschalten - \"Siesta\" im Tab Control zur aktiven Vorlage machen.",
        ],
      },
    ],
    docs: "/docs/modules/aquarium/light/",
  },
  {
    slug: "rain",
    group: "article",
    title: "Regen statt Luftpumpe",
    short: "Tropfen, die aufs Wasser fallen, bringen Sauerstoff leiser und natürlicher hinein als Blasen. Wie Regen funktioniert, warum er in die Nacht gehört und wie Rasbora ihn steuern wird.",
    lead: "Ein Aquarium atmet durch die Wasseroberfläche, also muss sie sich bewegen. Meist sorgt eine Luftpumpe dafür. Regen kann das auch, nur leiser, natürlicher und schöner. Für Regen und Blitze hat Rasbora schon einen Platz, an der Steuerung arbeiten wir noch.",
    sections: [
      {
        title: "Warum sich die Oberfläche bewegen muss",
        text: [
          "Durch die Oberfläche gelangt Sauerstoff ins Wasser, und überschüssiges Kohlendioxid entweicht auf demselben Weg. Je lebhafter sie sich bewegt, desto schneller geht beides.",
          "Eine Luftpumpe arbeitet mit Blasen: Sie steigen auf, brechen die Oberfläche und wälzen das Wasser um. Doch Blasen blubbern, und der Kompressor brummt. Im Pflanzenaquarium kommt noch etwas hinzu: Am Tag treibt die Luftpumpe das CO2 aus, das Sie für die Pflanzen kaufen.",
        ],
      },
      {
        title: "Wie Regen funktioniert",
        text: [
          "Über dem Wasser liegt ein Regenrohr - ein Rohr mit einer Reihe von Löchern. Der Filter oder eine eigene Pumpe speist es. Die Tropfen fallen, brechen die Oberfläche und reißen Luft mit hinein. Einen Kompressor braucht es nicht.",
          "Wie stark es regnet, bestimmen die Höhe des Rohrs und die Richtung der Löcher. Hoch über dem Wasser ist es echter Regen: viel Sauerstoff und das Geräusch der Tropfen. Knapp darüber kräuselt sich die Oberfläche nur leicht. Zielen die Strahlen auf die Scheibe, läuft das Wasser daran ab und bewegt die Oberfläche kaum. Und unter Wasser gibt dasselbe Rohr nur eine gleichmäßige Strömung.",
        ],
        points: [
          "Sauerstoff ohne Kompressor und ohne Blasen im Wasser",
          "Die Kahmhaut aus Eiweiß und Bakterien reißt auf, und das Wasser kann frei atmen",
          "Regen rauscht gleichmäßig - das ist ruhiger als ein brummender Kompressor",
          "Die Fische kennen ihn: Viele stammen aus tropischen Flüssen, in denen der Regen den Rhythmus des Lebens vorgibt",
        ],
      },
      {
        title: "Die Nacht gehört dem Regen",
        text: [
          "Nachts fehlt das Licht, und die Pflanzen erzeugen keinen Sauerstoff. Kohlendioxid geben alle ab: Fische, Pflanzen und die Bakterien im Filter. Die CO2-Zufuhr ist aus, also darf es kräftig regnen. Der Regen treibt den Überschuss aus und bringt Sauerstoff genau dann, wenn am wenigsten davon da ist.",
          "Am Tag ist Regen nur ein leichter Schauer von ein paar Minuten bei bewölktem Licht. Ein längerer und stärkerer würde das CO2 auswaschen, das die Pflanzen gerade bekommen.",
          "CO2 bleibt nur stabil, wenn sich die Oberfläche jeden Tag gleich bewegt. Deshalb folgt der Regen einem Zeitplan, der am Lichttag hängt, und nicht dem Zufall.",
        ],
        points: [
          "Spritzer und Verdunstung: Sie füllen öfter Wasser nach, und an der Abdeckung sammelt sich Kondenswasser",
          "Nehmen Sie eine leise Pumpe und suchen Sie die Höhe des Rohrs nach Gehör",
          "Für Fische, die ruhiges Wasser mögen, ist starker Regen nichts",
        ],
      },
      {
        title: "Die Regenzeit - ehrlich betrachtet",
        text: [
          "Um Fische zum Laichen zu bringen, spielen Aquarianer ihnen seit Langem eine Regenzeit vor. Zuerst kommt eine „Trockenzeit“ mit niedrigerem Wasserstand. Dann folgen mehrere Tage Wasserwechsel mit weichem, um 1-2 °C kühlerem Wasser. Der Regen aus dem Rohr rundet das Bild ab.",
          "Erfahrene Halter sind sich aber einig: Die Fische reagieren auf die veränderte Temperatur und Wasserchemie, nicht auf die Tropfen selbst. Außerdem ist jede Art anders - sehen Sie nach, wie sie in der Natur lebt. Regen ist hier eine schöne Ergänzung, kein Zauberknopf.",
        ],
      },
      {
        title: "Regen in Rasbora",
        text: [
          "Den Regen wird die Lichtvorlage steuern. Legen Sie „Regentag“ oder „Gewitter“ auf die Mittagszeit, und mit dem Spektrum beginnt auch der Regen.",
          "Für den Regen sorgt dann eine eigene Pumpe mit Stufen, vom Nieseln bis zum Wolkenbruch. Die Stufe kommt aus der Vorlage oder aus einem Zeitplan: leichtes Nieseln in der bewölkten Siesta, gleichmäßiger Regen in der Nacht.",
          "Das Becken kann auch dem Wetter vor dem Fenster folgen. Der Regensensor am Wetterknoten meldet Regen, und das System wechselt auf „Regentag“ und startet einen kurzen, leichten Schauer. Gewittert es draußen, blitzt es auch im Becken.",
        ],
        links: [{ label: "Siesta: ein Lichttag mit Pause", page: "siesta" }],
      },
      {
        title: "Blitze - auf zwei Wegen",
        points: [
          "Nach der Vorlage. „Gewitter“ lässt die weißen Kanäle im bewölkten Licht kurz aufblitzen. Wie oft und wie hell, legen Sie fest.",
          "Nach dem echten Gewitter. Der Lichtsensor am Wetterknoten fängt einen Blitz draußen auf, und das System wiederholt ihn im Becken.",
        ],
        text: ["Bisher ist „Gewitter“ nur ein Gewitterlicht ohne Blitze. Und um mit echten Blitzen mitzuhalten, muss der Wetterknoten seinen Lichtsensor öfter abfragen."],
      },
      {
        title: "Die Luftpumpe bleibt - als Reserve",
        points: [
          "Wenn der Regen nicht reicht. In einer Hitzewelle hält warmes Wasser weniger Sauerstoff, und ein dicht besetztes Becken verbraucht ihn schnell.",
          "Wenn etwas ausfällt. Steht die Regenpumpe oder sinkt der Sauerstoff, schaltet das System die Luftpumpe selbst ein und gibt Ihnen Bescheid.",
        ],
        text: ["Der Belüftungsdienst mit Zeitplan und sicheren Zuständen läuft bereits. Der Regen wird ihm künftig helfen."],
        links: [{ label: "Der Belüftungsdienst", page: "aeration" }],
      },
      {
        title: "Was es gibt und was als Nächstes kommt",
        partsGrid: "plain",
        parts: [
          { title: "Schon da", points: ["Der Belüftungsdienst: Zeitplan, Schutz, Meldungen", "Die Lichtvorlagen „Bedeckt“, „Regentag“, „Gewitter“", "Wolke, Regen und Blitz auf dem Aquarium-Panel", "Der Wetterknoten: Licht, Wind, Regen"] },
          { title: "In Entwicklung", points: ["Die Regenpumpe mit Stufen: nach Lichtvorlage, Zeitplan oder Regen draußen", "Blitze in den Vorlagen", "Blitze zusammen mit dem Gewitter vor dem Fenster"] },
        ],
      },
    ],
  },
  {
    slug: "light-templates",
    group: "article",
    title: "Lichtvorlagen: Spektren, Kurven, Jahreszeiten",
    short: "Die fünf Ebenen, aus denen das Licht eines Aquariums besteht: ein Spektrum, eine Tageskurve, ein Tagesprofil, eine Woche, ein Monat und ein Jahr. Wie jeder Editor funktioniert und wozu die Jahreszeiten da sind.",
    lead: "Das Licht in Rasbora ist wie ein Baukasten aufgebaut: Spektren ergeben einen Tag, Tage eine Woche, Wochen einen Monat und ein Jahr. Jede Ebene hat ihren eigenen Editor und zeigt, was sie liefern kann. Der Besitzer wählt eine aktive Vorlage und legt eine Zahl fest - Wh pro Tag.",
    sections: [
      {
        title: "Die Ebenen des Lichts",
        points: [
          "Ein Spektrum - der Anteil jedes Kanals der Leuchte: welche Farbe leuchtet und wie stark",
          "Eine Tageskurve - die Form des Tages: wie sich die Leistung von Mitternacht zu Mitternacht ändert",
          "Ein Tagesprofil - eine mit Spektren ausgemalte Kurve: Sonnenaufgang, Tag, Wolken, Sonnenuntergang, Nacht",
          "Eine Woche, ein Monat, ein Jahr - welche Tage auf welchen Wochentag, Monatstag oder welche Jahreszeit fallen",
          "Über allem - das Ziel in Wh pro Tag: Das System skaliert jede Vorlage so, dass der Tag genau so viel Energie liefert",
        ],
      },
      {
        title: "Das Spektrum",
        text: [
          "Eine Spektrumvorlage besteht aus den Anteilen der Kanäle, einer Grundleistung, einem Symbol und einer Beschreibung. Die Pflanzenkanäle sind markiert, sodass das System immer weiß, wie viel Licht bei den Pflanzen selbst ankommt. Die Vorschau zeigt die Farbe, die die Leuchte abgeben wird.",
          "Die Demo hat dreizehn davon: vom Mondlicht bis zum sonnigen Tag, Wolken, Regen und Gewitter. Eine kopieren und für die eigene Leuchte ändern.",
        ],
        points: [
          "Die Leistung - alle Kanäle zusammen; ändert man sie, bewegt sich jeder Regler anteilig mit (die Taste + wird grau, sobald ein Kanal sein Maximum erreicht)",
          "Ein Regler für jeden Kanal der Leuchte - in seiner Farbe, von null bis zum Maximum des Kanals",
          "Der Test zeigt auf der Leuchte, was gerade im Formular steht - vor dem Speichern",
        ],
        shot: { name: "aq-light-spectrum", caption: "Die Spektrumvorlagen: die Farbe, die Leistung, Wh pro Tag" },
        shots: [
          { name: "aq-light-spectrum-edit", caption: "Der Spektrumeditor: die Vorlage \"Sonniger Tag\"" },
          { name: "aq-light-spectrum-edit-2", caption: "Der Spektrumeditor: \"Tropensonne\" - die Pflanzenkanäle und das warme Weiß nahe ihrem Maximum" },
        ],
      },
      {
        title: "Die Tageskurve",
        text: [
          "Eine Kurve besteht aus Leistungspunkten alle 30 oder 60 Minuten, mit der Maus direkt im Diagramm gezogen. Eine glatte Kurve rundet die Stufen zwischen den Punkten ab, eine rohe behält sie.",
          "Jede Kurve wird im selben Maßstab gezeichnet - so sieht man, welche mehr Licht gibt. Deshalb wirkt \"Siesta\" im Editor neben den kräftigen Kurven bescheiden: Es kommt auf ihre Form an, die Dosis kommt aus dem Ziel in Wh pro Tag.",
          "Die Schnelltest-Taste spielt die ganze Kurve in wenigen Sekunden auf der Leuchte selbst ab.",
        ],
        points: [
          "Der Schritt - das Raster der Punkte: 1 bis 60 Minuten",
          "Smooth / Raw - sanfte Übergänge oder Stufen",
          "Der Zoom des Diagramms (Fit, 2x ... 16x) - um die Punkte eines feinen Rasters bequem zu ziehen",
          "Der Test - das Spektrum, mit dem die Kurve abgespielt wird, und die Dauer: Eine Kurve hat kein eigenes Spektrum",
        ],
        shot: { name: "aq-light-curves", caption: "Die Tageskurven: die Form, die Spitze, Wh pro Tag" },
        shots: [
          { name: "aq-light-curves-edit", caption: "Der Kurveneditor: \"Sommertag\" - ein langer Tag mit einem Plateau" },
          { name: "aq-light-curves-siesta", caption: "Der Kurveneditor: \"Siesta\" - zwei Plateaus und die Senke dazwischen" },
        ],
      },
      {
        title: "Das Tagesprofil",
        text: [
          "Ein Tagesprofil nimmt eine Kurve und malt sie mit Spektren aus: jeder Abschnitt - seine Vorlage ab einer bestimmten Uhrzeit. Das Band über dem Diagramm zeigt die Farbe des Lichts über den Tag, die blauen Linien die Grenzen der Abschnitte.",
          "Die Tabelle des Profils zeigt, was es liefern kann: die Spitzenleistung, Wh pro Tag (gesamt und die der Pflanzen) und den größten Tag, ohne einen Kanal zu begrenzen. Stößt ein Abschnitt an die Grenze eines Kanals, blinkt die Vorlage und zeigt, wo.",
        ],
        points: [
          "Die Kurve - die Form des Tages, aus der das Profil seine Leistung nimmt",
          "Die Abschnitte - eine Startzeit (die Tasten ± verschieben sie um einen Schritt), ein Spektrum, eine Reihenfolge; Add Period fügt einen hinzu",
          "Der Schritt - nur zur Bequemlichkeit: um wie viele Minuten sich die Grenzen der Abschnitte verschieben",
        ],
        shot: { name: "aq-light-day", caption: "Die Tagesprofile: das Farbband, die Spitze und Wh pro Tag jedes Profils" },
        shots: [
          { name: "aq-light-day-edit", caption: "Das Tagesprofil \"Sommertag\": Sonnenaufgang, ein langer sonniger Tag, Sonnenuntergang, Nacht" },
          { name: "aq-light-day-siesta", caption: "Das Tagesprofil \"Siesta\": acht Abschnitte vom Mondlicht bis zum Mondabend" },
        ],
      },
      {
        title: "Die Jahreszeiten: eine Woche, ein Monat, ein Jahr",
        text: [
          "Die Jahreszeiten entscheiden, welcher Tag heute leuchtet. Die Demo hat eine Vorlage für jede Ebene, und jede sagt, wozu sie da ist.",
        ],
        points: [
          "Die Woche \"Arbeitswoche & Wochenende\": \"Siesta\" an den Arbeitstagen, während niemand das Becken bewundert; am Wochenende der ganze \"Demo Day\"",
          "Der Monat \"Algenpause\": drei Wochen die Arbeitswoche, dann zehn Tage Siesta",
          "Das Jahr \"Jahreszeiten\": der kurze Wintertag, im Frühling und Herbst der Rhythmus des Monats, der lange Sommertag",
        ],
        shot: { name: "aq-light-year", caption: "Das Jahr \"Jahreszeiten\": Abschnitte ab einem Datum, jeder ein Tag, eine Woche oder ein Monat" },
      },
      {
        title: "Eine Jahreszeit ändert die Form des Tages, nicht die Dosis",
        text: [
          "Das Ziel in Wh pro Tag ist das ganze Jahr dasselbe, sodass die Pflanzen im Winter und im Sommer dieselbe Energie bekommen - nur ihre Verteilung über den Tag ändert sich.",
          "Es gibt eine Grenze: Ein kürzerer Tag mit derselben Dosis braucht mehr Leistung. Schafft die Leuchte die Dosis an einem kurzen Tag nicht, sagt das System es in der Tabelle der Vorlagen. Das passierte dem ersten Wintertag der Demo: Sechs Stunden bei voller Leistung konnten 1800 Wh nicht halten, und der Wintertag musste auf neun Stunden wachsen.",
        ],
        shot: { name: "aq-light-week", caption: "Die Woche \"Arbeitswoche & Wochenende\": ein Tag für jeden Wochentag" },
        links: [
          { label: "Siesta: ein Lichttag mit Pause", page: "siesta" },
        ],
      },
    ],
    docs: "/docs/modules/aquarium/light/",
  },
];
