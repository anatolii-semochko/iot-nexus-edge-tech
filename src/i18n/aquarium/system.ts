// The overview of the automated planted tank's equipment (/solutions/aquarium/system/; the user's
// notes ne-development/content-notices/Aquarium description.txt, 2026-12-10): the scheme with its
// numbered legend, the order of the processes, the layout's rules, where each part is explained.
// uk / de / es written as originals.
import type { AqDirection } from "./types";

const ALL = Array.from({ length: 48 }, (_, i) => i + 1);

const figure = (alt: string, caption: string) => ({ pic: "aquarium-equipment", alt, caption, layout: "full" as const, legend: ALL });

export const SYSTEM: Record<"en" | "uk" | "de" | "es", AqDirection> = {
  en: {
    slug: "system",
    group: "article",
    title: "Designing and building an automated aquarium maintenance system: approaches, problems, solutions",
    seoTitle: "Aquarium automation: how to design the system",
    short: "The whole automated planted tank on one scheme: the order of the processes, every device by its number, and where each part is explained.",
    lead: "An automated planted tank is a chain of processes tightly bound together: each one affects the others, so the equipment is laid out in the order these processes demand - from the bottom intake to the AI camera. The system can be designed in its full configuration or with only what a particular tank needs.",
    sections: [
      {
        title: "The scheme",
        figure: figure("The equipment scheme of an automated planted tank, positions 1 to 48", "The equipment of an automated planted tank. Author: Anatolii Semochko"),
        demo: [{ label: "The full configuration live: Planted Aquascape", target: "aquarium" }],
        text: [
          "Blue is the water taken from the tank, orange is the treated water on its way back, green is fresh water, grey is the drain. The numbers stay the same on every page of this section - a part named there by its number is the one on this scheme.",
        ],
      },
      {
        title: "The order of the processes",
        text: ["Each device stands where its work does not spoil the next one's - the layout is the process."],
        steps: [
          "Intake from the tank (1, 7): the bottom intake feeds the loop, the surface skimmer holds the level and takes the film off the surface.",
          "Mechanical filtration (4): the coarse dirt goes out first, before it reaches anything delicate.",
          "Water samples (9): the probes read the water before anything changes it - UV, bacteria, heat, fertilizers, CO2 - but after the mechanical filter, so they stay clean longer.",
          "UV sterilization (10): before the biological filter, which takes up what the UV leaves behind.",
          "Biological filtration (11).",
          "The circulation pump (12): after the filters, which keep it clean, and before everything whose resistance it has to push against.",
          "The upflow filter (14): after the pump - its media resists the flow, and pushing water through it is easier than pulling.",
          "Fresh water (23): it never passes the biofilter - water of another temperature and chemistry upsets the bacteria - but it joins before the heater.",
          "Heating (26): one inline heater warms the tank water and the fresh water together.",
          "Fertilizers (29).",
          "CO2 (30-32).",
          "Return to the tank (41, 42).",
        ],
      },
      {
        title: "The rules behind the layout",
        points: [
          "Branches join the main line from the top - the probe chamber 9, the fresh water 23, the fertilizers 29: dirt heavier than water cannot settle into their valves and sensors. The drain 6 is the one exception: it joins from below, so every backwash also takes the sediment out of the line's lowest point.",
          "No air locks - the old headache of restarting an external filter. When the loop fills, water rises from the bottom up through every part; air leaves through the tank's inlet and outlet and the automatic vents at the high points (9, 30, 39). When it is drained, water stays only in the filter housings.",
          "Service without touching the tank: valves 2 and 41 cut the loop off, the air vent 3 lets it drain, the flush valve 5 and the backwash valve 6 lead the dirty water to the drain 8.",
          "Bends with a wide radius, not sharp elbows: a long bend (a radius of about one and a half pipe diameters) takes noticeably less of the flow than a short one, and fewer bends take less still. Before the pump and after it the pipe works differently. After it the pump pushes, and the pressure has a reserve; before it the water only runs down from the tank, and every filter, elbow and valve on the way lowers the pressure at the pump's inlet. Too low - and the pump cavitates: it gets loud, loses flow, and gas comes out of the water as bubbles. Hence the rule: the intake side is usually one size larger than the pump's inlet, with as few bends as possible and a straight run of a few pipe diameters right before the pump.",
          "Everything that can fail is measured: the flow (13, 21), the levels (24, 27), a leak on the floor (25), the CO2 pressure (34), the bubbles (37), the dosing pumps' current (28).",
        ],
      },
      {
        title: "Take only what you need",
        text: [
          "The core is the water path, the filters, the pump, the probes, the heater, the fresh water, the fertilizers and CO2. The rest is optional and the system works without it: the UV sterilizer (10), the upflow filter with its bypass (14, 15), the water meter (22), the rain (43, 44), the bottom aeration (45, 46), the AI camera (48). A device added later only needs its node's channel and a line in the configuration.",
        ],
        demo: [{ label: "A simple tank: Calm Tank", target: "calmTank" }, { label: "Without CO2 and fertilizers: Cichlid Tank", target: "cichlidTank" }],
      },
      {
        title: "Where each part is explained",
        cards: [
          { label: "The water path: intake, drain, plumbing (1-8)", page: "water-path#intake-and-drain", pic: "water-release" },
          { label: "Fresh water and water change (16-25)", page: "water-change#fresh-water-on-the-scheme", pic: "water-receive" },
          { label: "Probes and water quality (9)", page: "water-quality#the-probe-chamber", pic: "aq-probe-chamber" },
          { label: "Filtration (10-15)", page: "filtration#the-filters-on-the-scheme", pic: "filtration" },
          { label: "Circulation (12, 13)", page: "circulation#choosing-the-pump", pic: "thumb-circulation" },
          { label: "Heating (26)", page: "heating#on-the-scheme", pic: "thumb-heating" },
          { label: "Fertilizers (27-29)", page: "fertilizers#on-the-scheme", pic: "nutrients" },
          { label: "CO2: sources, dosing, the reactor (30-40)", page: "co2-system#the-co2-system-of-nexus-edge", pic: "co2-circulating-mode" },
          { label: "The CO2 generation station: a year of gas without cylinders", page: "co2-generator-station#moving-the-gas-out-of-the-generator", pic: "co2-station-scheme" },
          { label: "Rain and aeration (43-46)", page: "aeration#rain-and-air-on-the-scheme", pic: "thumb-rain" },
          { label: "Light (47)", page: "light#equipment-and-connection", pic: "thumb-light" },
          { label: "The AI camera and the nodes (48)", page: "camera-and-nodes#the-ai-camera-48", pic: "thumb-camera" },
          { label: "Safety and signaling (24, 25)", page: "safety#water-where-it-does-not-belong", pic: "thumb-safety" },
        ],
      },
      {
        title: "An aquarium that runs itself for a year",
        figure: { pic: "autonomy-island-3d", alt: "An island with an aquarium, a calendar and reserves - a year of autonomy", layout: "side" },
        text: ["Everything on this scheme serves one goal: a tank the owner only trims and now and then feeds for a whole year. What that takes - reserves sized for a year, each counted in days, what wears out on its own and a system that fails safely - is its own article."],
        links: [{ label: "An aquarium that runs itself for a year", page: "autonomy" }],
      },
    ],
  },
  uk: {
    slug: "system",
    group: "article",
    title: "Проєктування й побудова автоматизованих систем обслуговування акваріума: підходи, проблеми, рішення",
    seoTitle: "Автоматизація акваріума: як спроєктувати систему",
    short: "Увесь автоматизований травник на одній схемі: порядок процесів, кожен пристрій під своїм номером і де про кожну частину написано докладно.",
    lead: "Автоматизований травник - це ланцюжок процесів, тісно пов'язаних між собою: кожен впливає на інші, тому обладнання компонують у порядку, якого вимагають ці процеси, - від донного водозабірника до ШІ-камери. Систему можна спроєктувати в максимальній конфігурації або лише з тим, що потрібно конкретному акваріуму.",
    sections: [
      {
        title: "Схема",
        figure: figure("Схема обладнання автоматизованого травника, позиції від 1 до 48", "Обладнання автоматизованого травника. Автор: Анатолій Семочко"),
        demo: [{ label: "Повна конфігурація наживо: Planted Aquascape", target: "aquarium" }],
        text: [
          "Синім позначено воду, забрану з акваріума, помаранчевим - очищену воду, що повертається, зеленим - свіжу воду, сірим - злив. Номери однакові на всіх сторінках розділу: пристрій, названий там номером, - той самий, що на цій схемі.",
        ],
      },
      {
        title: "Порядок процесів",
        text: ["Кожен пристрій стоїть там, де його робота не заважає наступному: схема і є процесом."],
        steps: [
          "Забір води з акваріума (1, 7): донний водозабірник живить контур, поверхневий тримає рівень і знімає плівку з поверхні.",
          "Механічна фільтрація (4): великий бруд виходить першим, поки не дістався до чутливих частин.",
          "Проби води (9): зонди міряють воду до того, як її щось змінить - УФ, бактерії, нагрів, добрива, CO2, - але після механічного фільтра, щоб довше лишалися чистими.",
          "УФ-стерилізація (10): перед біофільтром, який поглинає те, що лишає по собі ультрафіолет.",
          "Біологічна фільтрація (11).",
          "Циркуляційна помпа (12): після фільтрів, які її захищають, і перед усім, чий опір їй треба долати.",
          "Висхідний фільтр (14): після помпи - наповнення чинить опір потоку, а проштовхувати воду легше, ніж протягувати.",
          "Свіжа вода (23): ніколи не йде через біофільтр - вода з іншою температурою й хімією шкодить бактеріям, - але входить у контур перед нагрівачем.",
          "Нагрів (26): один проточний нагрівач гріє і воду акваріума, і свіжу воду.",
          "Добрива (29).",
          "CO2 (30-32).",
          "Повернення в акваріум (41, 42).",
        ],
      },
      {
        title: "Правила компонування",
        points: [
          "Відгалуження входять у магістраль зверху - колектор зондів 9, свіжа вода 23, добрива 29: бруд, важчий за воду, не осідає в їхніх клапанах і датчиках. Виняток один - злив 6: він підключений знизу, тож кожна зворотна промивка заодно виносить осад із найнижчої точки магістралі.",
          "Жодних повітряних пробок - давнього головного болю після чистки зовнішнього фільтра. Під час заповнення вода піднімається знизу вгору крізь усі частини контуру, а повітря виходить через вхід і вихід в акваріумі та автоматичні повітровідвідники у верхніх точках (9, 30, 39). Коли контур спускають, вода лишається тільки в колбах.",
          "Обслуговування, не чіпаючи акваріум: крани 2 і 41 відтинають контур, повітровідвідник 3 дає йому стекти, крани промивки 5 і зворотної промивки 6 відводять брудну воду в злив 8.",
          "Згини - з великим радіусом, а не різкі кутики: плавний відвід (радіус близько півтора діаметра труби) забирає помітно менше потоку, ніж короткий, а менше згинів - ще менше. До помпи й після неї труба працює по-різному. Після помпи вода під напором, і тиск має запас; до помпи вода лише стікає з акваріума, і кожен фільтр, коліно й кран на шляху знижують тиск на її вході. Упаде він надто низько - помпа кавітує: шумить, втрачає потік, а з води виділяються бульбашки газу. Звідси правило: вхідний контур зазвичай роблять на розмір більшого перерізу, ніж вхід помпи, з якомога меншою кількістю згинів і прямою ділянкою в кілька діаметрів просто перед помпою.",
          "Усе, що може відмовити, вимірюється: потік (13, 21), рівні (24, 27), протікання на підлозі (25), тиск CO2 (34), бульбашки (37), струм помп-дозаторів (28).",
        ],
      },
      {
        title: "Беріть лише потрібне",
        text: [
          "Основа - тракт води, фільтри, помпа, зонди, нагрівач, свіжа вода, добрива і CO2. Решта - на вибір, і система працює без неї: УФ-стерилізатор (10), висхідний фільтр з байпасом (14, 15), лічильник води (22), дощ (43, 44), донна аерація (45, 46), ШІ-камера (48). Пристрою, доданому пізніше, потрібен лише канал ноди й рядок у конфігурації.",
        ],
        demo: [{ label: "Простий акваріум: Calm Tank", target: "calmTank" }, { label: "Без CO2 і добрив: Cichlid Tank", target: "cichlidTank" }],
      },
      {
        title: "Де про кожну частину докладно",
        cards: [
          { label: "Тракт води: забір, злив, проводка (1-8)", page: "water-path#intake-and-drain", pic: "water-release" },
          { label: "Свіжа вода і підміна (16-25)", page: "water-change#fresh-water-on-the-scheme", pic: "water-receive" },
          { label: "Зонди і якість води (9)", page: "water-quality#the-probe-chamber", pic: "aq-probe-chamber" },
          { label: "Фільтрація (10-15)", page: "filtration#the-filters-on-the-scheme", pic: "filtration" },
          { label: "Циркуляція (12, 13)", page: "circulation#choosing-the-pump", pic: "thumb-circulation" },
          { label: "Нагрів (26)", page: "heating#on-the-scheme", pic: "thumb-heating" },
          { label: "Добрива (27-29)", page: "fertilizers#on-the-scheme", pic: "nutrients" },
          { label: "CO2: джерела, дозування, реактор (30-40)", page: "co2-system#the-co2-system-of-nexus-edge", pic: "co2-circulating-mode" },
          { label: "Станція генерації CO2: газ на рік без балонів", page: "co2-generator-station#moving-the-gas-out-of-the-generator", pic: "co2-station-scheme" },
          { label: "Дощ і аерація (43-46)", page: "aeration#rain-and-air-on-the-scheme", pic: "thumb-rain" },
          { label: "Світло (47)", page: "light#equipment-and-connection", pic: "thumb-light" },
          { label: "ШІ-камера і ноди (48)", page: "camera-and-nodes#the-ai-camera-48", pic: "thumb-camera" },
          { label: "Безпека і сигналізація (24, 25)", page: "safety#water-where-it-does-not-belong", pic: "thumb-safety" },
        ],
      },
      {
        title: "Акваріум, що рік працює сам",
        figure: { pic: "autonomy-island-3d", alt: "Острів з акваріумом, календарем і запасами - рік автономності", layout: "side" },
        text: ["Усе на цій схемі служить одній меті: акваріуму, який власник цілий рік лише підрізає й іноді годує. Що для цього потрібно - запаси на рік, кожен порахований у днях, те, що зношується саме, і система, яка відмовляє безпечно, - окрема стаття."],
        links: [{ label: "Акваріум, що рік працює сам", page: "autonomy" }],
      },
    ],
  },
  de: {
    slug: "system",
    group: "article",
    title: "Planung und Bau automatisierter Aquarium-Wartungssysteme: Ansätze, Probleme, Lösungen",
    seoTitle: "Aquarium-Automatisierung: das System planen",
    short: "Das ganze automatisierte Pflanzenaquarium auf einem Schema: die Reihenfolge der Prozesse, jedes Gerät mit seiner Nummer und wo jeder Teil ausführlich beschrieben ist.",
    lead: "Ein automatisiertes Pflanzenaquarium ist eine Kette eng miteinander verbundener Prozesse: Jeder wirkt auf die anderen, deshalb wird die Technik in der Reihenfolge angeordnet, die diese Prozesse verlangen - von der Bodenansaugung bis zur KI-Kamera. Das System lässt sich in voller Ausstattung planen oder nur mit dem, was ein bestimmtes Becken braucht.",
    sections: [
      {
        title: "Das Schema",
        figure: figure("Technikschema eines automatisierten Pflanzenaquariums, Positionen 1 bis 48", "Die Technik eines automatisierten Pflanzenaquariums. Autor: Anatolii Semochko"),
        demo: [{ label: "Die volle Ausstattung live: Planted Aquascape", target: "aquarium" }],
        text: [
          "Blau ist das dem Becken entnommene Wasser, orange das aufbereitete auf dem Rückweg, grün das Frischwasser, grau das Abwasser. Die Nummern gelten auf allen Seiten dieses Bereichs: ein dort mit Nummer genanntes Gerät ist das auf diesem Schema.",
        ],
      },
      {
        title: "Die Reihenfolge der Prozesse",
        text: ["Jedes Gerät sitzt dort, wo seine Arbeit dem nächsten nicht schadet - die Anordnung ist der Prozess."],
        steps: [
          "Entnahme aus dem Becken (1, 7): die Bodenansaugung speist den Kreislauf, die Oberflächenabsaugung hält den Wasserstand und nimmt die Kahmhaut ab.",
          "Mechanische Filterung (4): der grobe Schmutz geht zuerst hinaus, bevor er etwas Empfindliches erreicht.",
          "Wasserproben (9): die Sonden messen das Wasser, bevor es irgendetwas verändert - UV, Bakterien, Wärme, Dünger, CO2 -, aber nach dem mechanischen Filter, damit sie länger sauber bleiben.",
          "UV-Klärung (10): vor dem Biofilter, der aufnimmt, was das UV zurücklässt.",
          "Biologische Filterung (11).",
          "Die Umwälzpumpe (12): nach den Filtern, die sie sauber halten, und vor allem, dessen Widerstand sie überwinden muss.",
          "Der Upflow-Filter (14): nach der Pumpe - sein Material bremst den Durchfluss, und Wasser hindurchzudrücken ist leichter, als es zu saugen.",
          "Frischwasser (23): es läuft nie durch den Biofilter - Wasser anderer Temperatur und Chemie stört die Bakterien -, wird aber vor dem Heizer eingespeist.",
          "Heizen (26): ein Durchlaufheizer wärmt Beckenwasser und Frischwasser zugleich.",
          "Dünger (29).",
          "CO2 (30-32).",
          "Rücklauf ins Becken (41, 42).",
        ],
      },
      {
        title: "Die Regeln der Anordnung",
        points: [
          "Abzweige münden von oben in die Hauptleitung - die Sondenkammer 9, das Frischwasser 23, der Dünger 29: Schmutz, der schwerer als Wasser ist, setzt sich nicht in ihren Ventilen und Sensoren ab. Die einzige Ausnahme ist der Ablass 6: Er sitzt unten, sodass jede Rückspülung auch den Bodensatz aus dem tiefsten Punkt mitnimmt.",
          "Keine Luftpolster - das alte Ärgernis beim Neustart eines Außenfilters. Beim Befüllen steigt das Wasser von unten nach oben durch jedes Teil; die Luft entweicht über Ein- und Auslauf im Becken und die automatischen Entlüfter an den Hochpunkten (9, 30, 39). Beim Ablassen bleibt Wasser nur in den Filtertassen.",
          "Wartung, ohne das Becken anzufassen: die Hähne 2 und 41 trennen den Kreislauf ab, die Entlüftung 3 lässt ihn leerlaufen, Spülhahn 5 und Rückspülhahn 6 führen das Schmutzwasser in den Ablass 8.",
          "Bögen mit großem Radius statt scharfer Winkel: Ein weiter Bogen (Radius etwa das Anderthalbfache des Rohrdurchmessers) kostet spürbar weniger Durchfluss als ein enger, und weniger Bögen kosten noch weniger. Vor und hinter der Pumpe arbeitet das Rohr verschieden. Dahinter drückt die Pumpe, der Druck hat Reserve; davor fließt das Wasser nur aus dem Becken nach, und jeder Filter, jeder Winkel, jeder Hahn auf dem Weg senkt den Druck am Pumpeneingang. Sinkt er zu weit, kavitiert die Pumpe: Sie wird laut, verliert Durchfluss, und Gas perlt aus dem Wasser. Daher die Regel: Die Saugseite bekommt meist eine Nennweite mehr als der Pumpeneingang, möglichst wenige Bögen und direkt vor der Pumpe ein gerades Stück von einigen Rohrdurchmessern.",
          "Alles, was ausfallen kann, wird gemessen: der Durchfluss (13, 21), die Füllstände (24, 27), ein Leck am Boden (25), der CO2-Druck (34), die Blasen (37), der Strom der Dosierpumpen (28).",
        ],
      },
      {
        title: "Nur das, was Sie brauchen",
        text: [
          "Der Kern sind Wasserweg, Filter, Pumpe, Sonden, Heizer, Frischwasser, Dünger und CO2. Der Rest ist optional, das System läuft auch ohne: UV-Klärer (10), Upflow-Filter mit Bypass (14, 15), Wasserzähler (22), Regen (43, 44), Bodenbelüftung (45, 46), KI-Kamera (48). Ein später ergänztes Gerät braucht nur einen Kanal seines Knotens und eine Zeile in der Konfiguration.",
        ],
        demo: [{ label: "Ein einfaches Becken: Calm Tank", target: "calmTank" }, { label: "Ohne CO2 und Dünger: Cichlid Tank", target: "cichlidTank" }],
      },
      {
        title: "Wo jeder Teil erklärt ist",
        cards: [
          { label: "Der Wasserweg: Entnahme, Ablass, Verrohrung (1-8)", page: "water-path#intake-and-drain", pic: "water-release" },
          { label: "Frischwasser und Wasserwechsel (16-25)", page: "water-change#fresh-water-on-the-scheme", pic: "water-receive" },
          { label: "Sonden und Wasserqualität (9)", page: "water-quality#the-probe-chamber", pic: "aq-probe-chamber" },
          { label: "Filterung (10-15)", page: "filtration#the-filters-on-the-scheme", pic: "filtration" },
          { label: "Umwälzung (12, 13)", page: "circulation#choosing-the-pump", pic: "thumb-circulation" },
          { label: "Heizung (26)", page: "heating#on-the-scheme", pic: "thumb-heating" },
          { label: "Dünger (27-29)", page: "fertilizers#on-the-scheme", pic: "nutrients" },
          { label: "CO2: Quellen, Dosierung, Reaktor (30-40)", page: "co2-system#the-co2-system-of-nexus-edge", pic: "co2-circulating-mode" },
          { label: "Die CO2-Erzeugungsstation: Gas für ein Jahr ohne Flaschen", page: "co2-generator-station#moving-the-gas-out-of-the-generator", pic: "co2-station-scheme" },
          { label: "Regen und Belüftung (43-46)", page: "aeration#rain-and-air-on-the-scheme", pic: "thumb-rain" },
          { label: "Licht (47)", page: "light#equipment-and-connection", pic: "thumb-light" },
          { label: "KI-Kamera und Knoten (48)", page: "camera-and-nodes#the-ai-camera-48", pic: "thumb-camera" },
          { label: "Sicherheit und Meldungen (24, 25)", page: "safety#water-where-it-does-not-belong", pic: "thumb-safety" },
        ],
      },
      {
        title: "Ein Aquarium, das ein Jahr allein läuft",
        figure: { pic: "autonomy-island-3d", alt: "Eine Insel mit Aquarium, Kalender und Vorräten - ein Jahr Autonomie", layout: "side" },
        text: ["Alles in diesem Schema dient einem Ziel: einem Becken, das der Besitzer ein ganzes Jahr nur schneidet und ab und zu füttert. Was es dafür braucht - Vorräte für ein Jahr, jeder in Tagen gezählt, was sich von selbst abnutzt, und ein System, das sicher ausfällt -, steht in einem eigenen Artikel."],
        links: [{ label: "Ein Aquarium, das ein Jahr allein läuft", page: "autonomy" }],
      },
    ],
  },
  es: {
    slug: "system",
    group: "article",
    title: "Diseño y construcción de sistemas automatizados de mantenimiento del acuario: enfoques, problemas, soluciones",
    seoTitle: "Automatización del acuario: cómo diseñar el sistema",
    short: "Todo el acuario plantado automatizado en un esquema: el orden de los procesos, cada equipo con su número y dónde se explica cada parte.",
    lead: "Un acuario plantado automatizado es una cadena de procesos estrechamente ligados: cada uno influye en los demás, por eso el equipo se dispone en el orden que esos procesos exigen, desde la toma de fondo hasta la cámara con IA. El sistema puede diseñarse en su configuración completa o solo con lo que necesita un acuario concreto.",
    sections: [
      {
        title: "El esquema",
        figure: figure("Esquema del equipo de un acuario plantado automatizado, posiciones 1 a 48", "El equipo de un acuario plantado automatizado. Autor: Anatolii Semochko"),
        demo: [{ label: "La configuración completa en vivo: Planted Aquascape", target: "aquarium" }],
        text: [
          "En azul, el agua tomada del acuario; en naranja, el agua tratada que vuelve; en verde, el agua nueva; en gris, el desagüe. Los números son los mismos en todas las páginas de esta sección: un equipo citado allí por su número es el de este esquema.",
        ],
      },
      {
        title: "El orden de los procesos",
        text: ["Cada equipo está donde su trabajo no estropea el del siguiente: la disposición es el proceso."],
        steps: [
          "Toma del acuario (1, 7): la toma de fondo alimenta el circuito, el skimmer de superficie mantiene el nivel y retira la película de la superficie.",
          "Filtración mecánica (4): la suciedad gruesa sale primero, antes de llegar a nada delicado.",
          "Muestras de agua (9): las sondas miden el agua antes de que nada la cambie - UV, bacterias, calor, abonos, CO2 -, pero después del filtro mecánico, para que se mantengan limpias más tiempo.",
          "Esterilización UV (10): antes del filtro biológico, que absorbe lo que deja el UV.",
          "Filtración biológica (11).",
          "La bomba de circulación (12): después de los filtros, que la protegen, y antes de todo aquello cuya resistencia debe vencer.",
          "El filtro de flujo ascendente (14): después de la bomba - su carga frena el caudal, y empujar el agua es más fácil que aspirarla.",
          "Agua nueva (23): nunca pasa por el biofiltro - un agua de otra temperatura y química altera las bacterias -, pero entra antes del calentador.",
          "Calefacción (26): un calentador en línea calienta a la vez el agua del acuario y el agua nueva.",
          "Abonos (29).",
          "CO2 (30-32).",
          "Retorno al acuario (41, 42).",
        ],
      },
      {
        title: "Las reglas de la disposición",
        points: [
          "Las derivaciones entran en la línea principal por arriba - la cámara de sondas 9, el agua nueva 23, los abonos 29: la suciedad más pesada que el agua no se deposita en sus válvulas ni sensores. La única excepción es el desagüe 6: entra por abajo, así que cada contralavado arrastra también el sedimento del punto más bajo.",
          "Sin bolsas de aire, el viejo dolor de cabeza al arrancar un filtro externo. Al llenarse, el agua sube de abajo arriba por cada parte; el aire sale por la entrada y la salida del acuario y por las purgas automáticas de los puntos altos (9, 30, 39). Al vaciarse, el agua queda solo en los vasos de los filtros.",
          "Mantenimiento sin tocar el acuario: las llaves 2 y 41 aíslan el circuito, la purga 3 permite vaciarlo, la llave de lavado 5 y la de contralavado 6 llevan el agua sucia al desagüe 8.",
          "Curvas de radio amplio en lugar de codos cerrados: una curva suave (con un radio de una vez y media el diámetro del tubo, más o menos) se lleva bastante menos caudal que un codo corto, y menos curvas, menos todavía. Antes y después de la bomba el tubo trabaja de forma distinta. Después, la bomba empuja y la presión tiene margen; antes, el agua solo baja desde el acuario, y cada filtro, codo y llave del camino reduce la presión a la entrada de la bomba. Si baja demasiado, la bomba cavita: hace ruido, pierde caudal y el gas sale del agua en burbujas. De ahí la regla: el lado de aspiración suele llevar una medida más que la entrada de la bomba, las menos curvas posibles y un tramo recto de unos cuantos diámetros justo antes de la bomba.",
          "Todo lo que puede fallar se mide: el caudal (13, 21), los niveles (24, 27), una fuga en el suelo (25), la presión de CO2 (34), las burbujas (37), la corriente de las bombas dosificadoras (28).",
        ],
      },
      {
        title: "Solo lo que necesita",
        text: [
          "El núcleo es el circuito del agua, los filtros, la bomba, las sondas, el calentador, el agua nueva, los abonos y el CO2. Lo demás es opcional y el sistema funciona sin ello: el esterilizador UV (10), el filtro ascendente con su bypass (14, 15), el contador de agua (22), la lluvia (43, 44), la aireación de fondo (45, 46), la cámara con IA (48). Un equipo añadido después solo necesita un canal de su nodo y una línea en la configuración.",
        ],
        demo: [{ label: "Un acuario sencillo: Calm Tank", target: "calmTank" }, { label: "Sin CO2 ni abonos: Cichlid Tank", target: "cichlidTank" }],
      },
      {
        title: "Dónde se explica cada parte",
        cards: [
          { label: "El circuito del agua: toma, desagüe, tuberías (1-8)", page: "water-path#intake-and-drain", pic: "water-release" },
          { label: "Agua nueva y cambio de agua (16-25)", page: "water-change#fresh-water-on-the-scheme", pic: "water-receive" },
          { label: "Sondas y calidad del agua (9)", page: "water-quality#the-probe-chamber", pic: "aq-probe-chamber" },
          { label: "Filtración (10-15)", page: "filtration#the-filters-on-the-scheme", pic: "filtration" },
          { label: "Circulación (12, 13)", page: "circulation#choosing-the-pump", pic: "thumb-circulation" },
          { label: "Calefacción (26)", page: "heating#on-the-scheme", pic: "thumb-heating" },
          { label: "Abonos (27-29)", page: "fertilizers#on-the-scheme", pic: "nutrients" },
          { label: "CO2: fuentes, dosificación, reactor (30-40)", page: "co2-system#the-co2-system-of-nexus-edge", pic: "co2-circulating-mode" },
          { label: "La estación de generación de CO2: gas para un año sin botellas", page: "co2-generator-station#moving-the-gas-out-of-the-generator", pic: "co2-station-scheme" },
          { label: "Lluvia y aireación (43-46)", page: "aeration#rain-and-air-on-the-scheme", pic: "thumb-rain" },
          { label: "Luz (47)", page: "light#equipment-and-connection", pic: "thumb-light" },
          { label: "La cámara con IA y los nodos (48)", page: "camera-and-nodes#the-ai-camera-48", pic: "thumb-camera" },
          { label: "Seguridad y avisos (24, 25)", page: "safety#water-where-it-does-not-belong", pic: "thumb-safety" },
        ],
      },
      {
        title: "Un acuario que funciona solo durante un año",
        figure: { pic: "autonomy-island-3d", alt: "Una isla con un acuario, un calendario y reservas: un año de autonomía", layout: "side" },
        text: ["Todo en este esquema sirve a una meta: un acuario que su dueño solo poda y de vez en cuando alimenta durante un año entero. Lo que hace falta - reservas para un año, cada una contada en días, lo que se desgasta solo y un sistema que falla de forma segura - es un artículo aparte."],
        links: [{ label: "Un acuario que funciona solo durante un año", page: "autonomy" }],
      },
    ],
  },
};
