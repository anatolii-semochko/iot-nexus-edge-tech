import type { SlowContent } from "./types";

export const de: SlowContent = {
  title: "Langsame Prozesse, gesteuert",
  description: "Eine Kultur auf dem Feld, Erdbeeren im Gewächshaus, ein Pflanzenaquarium: Was man heute tut, zeigt sich Wochen später. Wie Nexus Edge und die KI Prozesse mit langsamen Ergebnissen steuern - mit einer Kamera, den Zahlen und einem Plan.",
  eyebrow: "Lösungen / Langsame Prozesse",
  lead: "Eine Kultur auf dem Feld, Erdbeeren im Gewächshaus, ein Pflanzenaquarium. Was man heute tut, zeigt sich in drei Wochen - wenn es zu spät ist, es zu korrigieren. So steuern Nexus Edge und die KI Prozesse, deren Ergebnisse langsam kommen.",
  toc: { story: "Die Geschichte", why: "Warum es schiefgeht", solution: "Die Lösung", analysis: "Die Analyse", steering: "Steuern", platform: "Nexus Edge", more: "Andere langsame Prozesse" },
  story: [
    {
      picture: "farm",
      side: "right",
      caption: "Und jetzt?",
      title: "Der Hof",
      text: [
        "Eine Kultur auf dem Feld, Erdbeeren im Gewächshaus. Die Kultur braucht Dünger und Wasser, die Schädlinge wollen beobachtet werden. Das Gewächshaus hat seine Automatik: Dünger und Wasser dosiert sie selbst, Lichtprogramme für jede Wachstumsphase.",
        "Der Aufwand ist hoch, und eine falsche Entscheidung kostet die Ernte. Nur zeigt sie sich nicht sofort - sondern nach Wochen, wenn nichts mehr zu retten ist.",
      ],
    },
    {
      picture: "tank",
      side: "left",
      caption: "Warum? Und jetzt? Zu spät...",
      title: "Das Pflanzenaquarium",
      text: [
        "Eine Geschichte, die tausendmal am Tag passiert. Jemand richtet ein Pflanzenaquarium ein, bepflanzt es, setzt die Fische ein. Die Pflanzen beginnen zu wachsen - vielleicht nicht ganz wie erhofft, aber sie wachsen. Alle sind zufrieden.",
        "Einige Wochen später stockt das Wachstum. Die Pflanzen verblassen, dann sterben sie. Warum? Licht, Dünger, CO2 - eines davon war falsch dosiert, und das schon lange.",
      ],
    },
  ],
  sections: [
    {
      id: "why",
      eyebrow: "Warum es schiefgeht",
      title: "Langsam, träge und schwer zu sehen",
      lead: "Das Problem ist kein Mangel an Sorgfalt. Es liegt in der Natur des Prozesses.",
      cards: [
        { title: "Tempo", text: "Wachstum ist so langsam, dass ein Vorher-Nachher-Vergleich schwerfällt: Die Änderung eines Tages ist kleiner als der Unterschied zwischen zwei Fotos." },
        { title: "Trägheit", text: "Was wir jetzt tun, zeigt sich später. Bis die Wirkung sichtbar ist, sind schon drei weitere Entscheidungen darauf gefallen." },
        { title: "Viele Ursachen zugleich", text: "Licht, Nährstoffe, CO2, Temperatur, Wasser - ändert man zwei davon zugleich, kann niemand sagen, welche gewirkt hat." },
        { title: "Rauschen", text: "Eine trübe Woche, eine Wärmeperiode, eine verpasste Dosis: Die täglichen Schwankungen verdecken den Trend, auf den es ankommt." },
        { title: "Das menschliche Auge", text: "Niemand sieht fünf Prozent Änderung der Blattfläche oder beurteilt einen Monat eigener Entscheidungen fair. Menschen bemerken eine Krise gut - einen Trend messen sie schlecht." },
      ],
    },
    {
      id: "solution",
      eyebrow: "Die Lösung",
      title: "Eine Kamera, die KI, die Analyse - und das Ergebnis in Zahlen",
      lead: "Wenn das Auge es nicht messen kann, misst man es anders: jeden Tag dasselbe Bild, Zahlen daraus, eine Bewertung in Worten.",
      picture: "drone",
      text: [
        "Auf dem Feld fliegt eine Drohne mit Kamera dieselbe Route und sprüht dort, wo die Analyse hinzeigt. Im Gewächshaus fahren Kameras auf einer Schiene am First entlang, Förderband und Dosierung sind schon automatisiert. Im Aquarium steht eine Kamera auf einem Stativ und blickt auf dieselben Pflanzen im selben Moment des Lichtprogramms.",
        "Jedes Bild wird zu einer Reihe von Zahlen und einem kurzen Bericht, den ein Mensch lesen kann: was sich geändert hat, ob es Fortschritt oder Rückschritt ist, was zu tun ist.",
      ],
    },
    {
      id: "analysis",
      eyebrow: "Die Analyse",
      title: "Wie aus dem Bild Zahlen werden",
      lead: "Ein KI-Modell mit Bildverständnis kann gut beurteilen und erklären - und schlecht genau messen. Deshalb ist die Analyse hybrid: Computer Vision misst, die KI beurteilt.",
      picture: "timeline",
      steps: [
        { title: "Jedes Mal dasselbe Bild", text: "Die Kamera bleibt an einem Ort und bei einem Zoom; ein Maßstab (ein Lineal, ein quadratischer Marker) und eine Farbkarte stehen in jedem Bild; das Foto entsteht am selben Punkt des Lichtprogramms - die Farben bleiben vergleichbar." },
        { title: "Die Zahlen aus der Computer Vision", text: "Blattfläche und Grünanteil, der Anteil von Gelb und Braun, die Höhe am Marker, Zahl und Größe der Beeren - gemessen, nicht geschätzt." },
        { title: "Die Bewertung durch die KI", text: "Flecken, Löcher, Farbe und Form der Blätter, das Wachstumsstadium - in einer strukturierten Antwort (ein festes Schema), verglichen mit dem Zielbild und dem jüngsten Verlauf." },
        { title: "Der Verlauf als Zahlen", text: "Die früheren Zustände gehen als Zahlenreihe an das Modell, nicht als Stapel Fotos - günstiger und genauer." },
        { title: "Eine Kalibrierung, die hält", text: "Ein Satz Referenzfotos mit bekannten Werten wird regelmäßig durchlaufen; eine Version des Modells ist festgelegt. Driften die Referenzen - ein neues Modell, ein neues Licht -, gilt das Ergebnis nicht, bis sie wieder übereinstimmen." },
        { title: "Die Antwort", text: "Die aktuellen Zahlen, ein Bericht über Fortschritt oder Rückschritt, Empfehlungen für die Dosen (oder Befehle, wenn erlaubt) und eine Prognose, wann das Ziel erreicht ist." },
      ],
    },
    {
      id: "steering",
      eyebrow: "Steuern",
      title: "Einen Prozess steuern, der in Wochen antwortet",
      lead: "Bei langsamer Rückmeldung zählt die Methode mehr als die Reaktionsgeschwindigkeit.",
      points: [
        "Eine Änderung nach der anderen, in kleinen Schritten - dann die eigene Antwortzeit des Prozesses abwarten, bevor die nächste kommt.",
        "Eine Vergleichszone: ein Teil eines Beets, ein zweites Aquarium, eine Ecke des Gewächshauses bleibt, wie sie war - so sieht man die Wirkung einer Änderung, statt sie zu vermuten.",
        "Ein Plan für Wochen, nicht für einen Tag: das Ziel, der Weg dorthin, die Kontrollpunkte, an denen die Zahlen mit dem Plan verglichen werden.",
        "Die Dosen ändern sich innerhalb von Sicherheitsgrenzen, die ein Mensch gesetzt hat; im sicheren Modus wartet jede Änderung auf die Bestätigung eines Menschen.",
      ],
      quote: "Das Ziel ist nicht, schneller zu reagieren, als die Pflanzen wachsen - sondern nie von ihnen überrascht zu werden.",
    },
    {
      id: "platform",
      eyebrow: "Nexus Edge",
      title: "Kameras, Dosen und KI auf einer Plattform",
      lead: "Die Analyse ist nur die Hälfte. Die andere Hälfte ist, danach zu handeln - und Nexus Edge führt beides.",
      cards: [
        { title: "Die Galerie", text: "Jedes Bild mit seiner Analyse: die Rahmen um das Gefundene, die Zahlen, der Bericht - durchsuchbar nach Datum, Objekt und Ergebnis." },
        { title: "Der Verlauf", text: "Die Zahlen als Zeitreihen neben den Dosen, dem Licht und der Wasserqualität - der Trend und seine Ursachen in einem Diagramm." },
        { title: "Berichte und Empfehlungen", text: "Tages- und Wochenberichte in einfachen Worten; die empfohlene Änderung mit ihrem Grund - und die Prognose bis zum Ziel." },
        { title: "Anpassung", text: "Die KI sieht den Verlauf - die früheren Entscheidungen, ihre Ergebnisse und die Fehler - und baut die nächste Entscheidung darauf auf." },
        { title: "Die Prozesse handeln", text: "Dosierpumpen, Bewässerungsventile und Lichtprogramme liegen auf derselben Plattform: Eine bestätigte Empfehlung wird zu einer geänderten Dosis, protokolliert mit ihrem Urheber." },
        { title: "Die KI in Grenzen", text: "Off, Confirm oder Auto - je Bereich; die Sicherheitsregeln bricht kein Befehl, egal wer ihn sendet." },
      ],
    },
    {
      id: "more",
      eyebrow: "Andere langsame Prozesse",
      title: "Derselbe Ansatz, weit über Höfe und Aquarien hinaus",
      groups: [
        {
          title: "Pflanzen und Tiere",
          items: [
            { title: "Vertical Farming und Hydroponik", text: "Wachstum, Farbe und Blattrandnekrosen per Kamera; Nährlösung und Licht nach den Zahlen gesteuert." },
            { title: "Nutztiere und Geflügel", text: "Das Gewicht aus der Kamera geschätzt, Verhalten und Aktivität - eine Veränderung in der Herde Tage vor dem Problem gesehen." },
            { title: "Bienenstöcke", text: "Die Aktivität am Flugloch über die Saison - ein schwaches Volk früh bemerkt." },
          ],
        },
        {
          title: "Aquarien",
          items: [
            { title: "Algen, früh", text: "Die ersten Anzeichen von Algen auf Scheibe und Blättern - lange bevor sie überhandnehmen." },
            { title: "Der CO2-Dauertest", text: "Seine Farbe von der Kamera gelesen - eine zweite, unabhängige Prüfung des CO2." },
            { title: "Die Fische", text: "Flecken, Flossen, das Fressen - eine Änderung der Gesundheit am Trend erkannt, nicht durch Zufall." },
          ],
        },
        {
          title: "Energie und Gebäude",
          items: [
            { title: "Schmutz und Schnee auf den Modulen", text: "Von einer Kamera erkannt und die Solarprognose korrigiert - der Energieplan bleibt richtig." },
            { title: "Die thermische Trägheit des Gebäudes", text: "Die Heizung plant mit den Stunden, die die Räume ihre Wärme halten - die günstigsten Stunden genutzt, der Komfort gewahrt." },
            { title: "Verschleiß und Zusetzen", text: "Ein Filter, der sich zusetzt, eine Pumpe, die verschleißt - der Trend liefert den Wartungstermin vor dem Ausfall." },
          ],
        },
        {
          title: "Produktion",
          items: [
            { title: "Aushärten von Beton", text: "Risse und Oberfläche beim Abbinden beobachtet - mit Temperatur und Feuchte daneben." },
            { title: "Qualität von Lack und Beschichtung", text: "Die Oberfläche per Kamera in der Linie geprüft - ein Abdriften des Prozesses erkannt, bevor eine Charge verdorben ist." },
            { title: "Gärung", text: "Der Schaum, die Farbe, die Temperatur - ein langsamer chemischer Prozess mit eigenem Plan und eigenen Kontrollpunkten." },
          ],
        },
      ],
    },
  ],
  cta: {
    title: "An einem echten Aquarium sehen",
    lead: "Das Pflanzenaquarium der Demo läuft mit Licht, CO2, Dosierung und Fühlern - und die Seiten für Aquarienbauer zeigen jedes davon im Detail.",
    aquarium: "Das Aquarium in der Demo",
    pages: "Aquariensysteme",
  },
};
