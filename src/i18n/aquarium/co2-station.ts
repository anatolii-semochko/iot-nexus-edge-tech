// The CO2 generation station (/solutions/aquarium/co2-generator-station/; the user's notes
// ne-development/content-notices/CO2 generator.txt, 2026-12-12): generators of citric acid and baking soda filling
// a group of storage cylinders - the scheme with its own numbering (images/aquarium-content/co2-generator-system.png),
// the volume chart and the calculator (lib/co2Station.ts - every number of the text comes from that model at its
// defaults). uk / de / es written as originals.
import type { AqDirection, AqFigure } from "./types";

export interface Co2VolumeLabels {
  title: string;
  standalone: [string, string];
  station: [string, string];
  soda: string;
  acid: string;
  water: string;
  gas: string;
  foam: string;
}

export interface Co2CalcLabels {
  equivalent: string;
  pressure: string;
  generatorL: string;
  generators: string;
  fill: string;
  cylinderL: string;
  sodaPrice: string;
  acidPrice: string;
  unitL: string;
  unitBar: string;
  unitEurKg: string;
  results: string;
  fillTo: string;
  fillToValue: string;
  cylinders: string;
  cylindersValue: string;
  stored: string;
  storedValue: string;
  sessions: string;
  perSession: string;
  reagentsValue: string;
  costSession: string;
  fullFill: string;
  costFull: string;
  share: string;
  shareValue: string;
  liquid: string;
  scheme: string;
  assumptions: string;
}

// the reagents' prices by default, EUR/kg (prom.ua, 2026-12-12: baking soda 25 kg - 1 289 UAH = 51.6 UAH/kg, citric
// acid 25 kg - 2 000 UAH = 80 UAH/kg; at the NBU's ~51.3 UAH/EUR; the links are in sources.ts)
const PRICES = { soda: 1.0, acid: 1.55 };

export const CO2_STATION_LABELS: Record<"en" | "uk" | "de" | "es", { volume: Co2VolumeLabels; calc: Co2CalcLabels; prices: typeof PRICES }> = {
  en: {
    volume: {
      title: "The generator before the reaction: shares of its volume",
      standalone: ["A generator on its own", "for 25 bar"],
      station: ["The station's generator", "filled to 75 %"],
      soda: "Baking soda",
      acid: "Acid",
      water: "Water",
      gas: "Space for CO2",
      foam: "Space for foam",
    },
    calc: {
      equivalent: "Compare with a cylinder",
      pressure: "Working pressure",
      generatorL: "Generator volume",
      generators: "Generators",
      fill: "Generator filled to",
      cylinderL: "Cylinder volume",
      sodaPrice: "Baking soda price",
      acidPrice: "Citric acid price",
      unitL: "l",
      unitBar: "bar",
      unitEurKg: "€/kg",
      results: "Result",
      fillTo: "Cylinders filled to",
      fillToValue: "{p} bar (of the {max} bar set)",
      cylinders: "Cylinders",
      cylindersValue: "{n} × {l} l ({total} l in all)",
      stored: "CO2 in storage",
      storedValue: "{kg} kg - a {l} l liquid CO2 cylinder's worth",
      sessions: "Sessions from empty to full",
      perSession: "Reagents per session",
      reagentsValue: "soda {soda} kg, acid {acid} kg, water {water} l",
      costSession: "One session costs",
      fullFill: "Reagents for a full fill",
      costFull: "A full fill costs",
      share: "Share of the CO2 that reaches the cylinders",
      shareValue: "first session {first} %, last {last} %",
      liquid: "Liquid",
      scheme: "The station's scheme for these numbers",
      assumptions: "Computed for 20 °C; the cylinders count as empty at 2 bar; citric acid as the monohydrate (food-grade E330) with a 15 % excess; the sodium citrate stays dissolved; CO2 as a real gas. The prices are from the sources below - change them to yours.",
    },
    prices: PRICES,
  },
  uk: {
    volume: {
      title: "Генератор перед реакцією: частки об'єму",
      standalone: ["Генератор сам по собі", "на 25 бар"],
      station: ["Генератор станції", "засипка 75 %"],
      soda: "Сода",
      acid: "Кислота",
      water: "Вода",
      gas: "Місце для CO2",
      foam: "Місце для піни",
    },
    calc: {
      equivalent: "Порівняти з балоном",
      pressure: "Робочий тиск",
      generatorL: "Об'єм генератора",
      generators: "Кількість генераторів",
      fill: "Заповнення генератора",
      cylinderL: "Об'єм балона",
      sodaPrice: "Ціна харчової соди",
      acidPrice: "Ціна лимонної кислоти",
      unitL: "л",
      unitBar: "бар",
      unitEurKg: "€/кг",
      results: "Результат",
      fillTo: "Тиск заповнення балонів",
      fillToValue: "{p} бар (із заданих {max} бар)",
      cylinders: "Балонів",
      cylindersValue: "{n} × {l} л (разом {total} л)",
      stored: "Запас CO2",
      storedValue: "{kg} кг - стільки ж, скільки в балоні зрідженого CO2 на {l} л",
      sessions: "Сесій від порожніх балонів до повних",
      perSession: "Реактиви на сесію",
      reagentsValue: "сода {soda} кг, кислота {acid} кг, вода {water} л",
      costSession: "Ціна однієї сесії",
      fullFill: "Реактиви на повне заповнення",
      costFull: "Ціна повного заповнення",
      share: "Частка CO2, що доходить у балони",
      shareValue: "перша сесія {first} %, остання {last} %",
      liquid: "Зріджений",
      scheme: "Схема станції за цим розрахунком",
      assumptions: "Розрахунок для 20 °C; балони вважаються порожніми за 2 бар; лимонна кислота - моногідрат (харчова E330) із запасом 15 %; цитрат натрію лишається розчиненим; CO2 - як реальний газ. Ціни - за джерелами нижче; підставте свої.",
    },
    prices: PRICES,
  },
  de: {
    volume: {
      title: "Der Generator vor der Reaktion: Anteile seines Volumens",
      standalone: ["Ein Generator für sich", "für 25 bar"],
      station: ["Der Generator der Station", "zu 75 % befüllt"],
      soda: "Natron",
      acid: "Säure",
      water: "Wasser",
      gas: "Platz für CO2",
      foam: "Platz für Schaum",
    },
    calc: {
      equivalent: "Vergleich mit Flasche",
      pressure: "Arbeitsdruck",
      generatorL: "Generatorvolumen",
      generators: "Anzahl der Generatoren",
      fill: "Befüllung des Generators",
      cylinderL: "Flaschenvolumen",
      sodaPrice: "Preis für Natron",
      acidPrice: "Preis für Zitronensäure",
      unitL: "l",
      unitBar: "bar",
      unitEurKg: "€/kg",
      results: "Ergebnis",
      fillTo: "Flaschen befüllt bis",
      fillToValue: "{p} bar (von {max} bar eingestellt)",
      cylinders: "Flaschen",
      cylindersValue: "{n} × {l} l (zusammen {total} l)",
      stored: "CO2-Vorrat",
      storedValue: "{kg} kg - so viel wie eine Flüssig-CO2-Flasche mit {l} l",
      sessions: "Sitzungen von leer bis voll",
      perSession: "Reagenzien pro Sitzung",
      reagentsValue: "Natron {soda} kg, Säure {acid} kg, Wasser {water} l",
      costSession: "Eine Sitzung kostet",
      fullFill: "Reagenzien für eine volle Füllung",
      costFull: "Eine volle Füllung kostet",
      share: "Anteil des CO2, der in die Flaschen gelangt",
      shareValue: "erste Sitzung {first} %, letzte {last} %",
      liquid: "Flüssig",
      scheme: "Das Schema der Station für diese Werte",
      assumptions: "Berechnet für 20 °C; die Flaschen gelten bei 2 bar als leer; Zitronensäure als Monohydrat (Lebensmittelqualität E330) mit 15 % Überschuss; das Natriumcitrat bleibt gelöst; CO2 als reales Gas. Die Preise stammen aus den Quellen unten - setzen Sie Ihre eigenen ein.",
    },
    prices: PRICES,
  },
  es: {
    volume: {
      title: "El generador antes de la reacción: partes de su volumen",
      standalone: ["Un generador por sí solo", "para 25 bar"],
      station: ["El generador de la estación", "lleno al 75 %"],
      soda: "Bicarbonato",
      acid: "Ácido",
      water: "Agua",
      gas: "Hueco para CO2",
      foam: "Hueco para espuma",
    },
    calc: {
      equivalent: "Comparar con botella",
      pressure: "Presión de trabajo",
      generatorL: "Volumen del generador",
      generators: "Número de generadores",
      fill: "Llenado del generador",
      cylinderL: "Volumen de la botella",
      sodaPrice: "Precio del bicarbonato",
      acidPrice: "Precio del ácido cítrico",
      unitL: "l",
      unitBar: "bar",
      unitEurKg: "€/kg",
      results: "Resultado",
      fillTo: "Botellas llenas hasta",
      fillToValue: "{p} bar (de los {max} bar fijados)",
      cylinders: "Botellas",
      cylindersValue: "{n} × {l} l ({total} l en total)",
      stored: "Reserva de CO2",
      storedValue: "{kg} kg - lo mismo que una botella de CO2 líquido de {l} l",
      sessions: "Sesiones de vacío a lleno",
      perSession: "Reactivos por sesión",
      reagentsValue: "bicarbonato {soda} kg, ácido {acid} kg, agua {water} l",
      costSession: "Una sesión cuesta",
      fullFill: "Reactivos para un llenado completo",
      costFull: "Un llenado completo cuesta",
      share: "Parte del CO2 que llega a las botellas",
      shareValue: "primera sesión {first} %, última {last} %",
      liquid: "Líquido",
      scheme: "El esquema de la estación para estos valores",
      assumptions: "Calculado a 20 °C; las botellas se consideran vacías a 2 bar; ácido cítrico monohidrato (alimentario, E330) con un 15 % de exceso; el citrato de sodio queda disuelto; el CO2 como gas real. Los precios son de las fuentes de abajo: ponga los suyos.",
    },
    prices: PRICES,
  },
};

// the scheme's positions and the sections that describe them (the anchors - the English titles' slugs)
const AT = {
  gen: "the-generators",
  dry: "drying-the-gas",
  guard: "protection-and-gauges",
  store: "the-storage",
};
const TO: Record<number, string> = { 1: AT.gen, 2: AT.gen, 3: AT.gen, 4: AT.gen, 5: AT.store, 6: AT.store, 7: AT.dry, 8: AT.dry, 9: AT.dry, 10: AT.dry, 11: AT.guard, 12: AT.dry, 13: AT.guard, 14: AT.guard, 15: AT.guard, 16: AT.store };
const scheme = (alt: string, caption: string, names: string[]): AqFigure => ({
  pic: "co2-station-scheme",
  alt,
  caption,
  layout: "full",
  items: names.map((label, i) => ({ n: i + 1, label, to: TO[i + 1] })),
});
// the extended station's drawing (the user, 2026-12-26): groups of generators and cylinders and the refill from a
// liquid CO2 cylinder - its legend lists only the refill's positions 17-21 (1-16 are the scheme's above)
const extended = (alt: string, caption: string, names: string[]): AqFigure => ({
  pic: "co2-station-extended",
  alt,
  caption,
  layout: "full",
  items: names.map((label, i) => ({ n: i + 17, label })),
});

export const CO2_STATION: Record<"en" | "uk" | "de" | "es", AqDirection> = {
  uk: {
    slug: "co2-generator-station",
    group: "article",
    title: "Станція генерації CO2: газ на рік без заправки балонів",
    seoTitle: "Станція генерації CO2: газ на рік без балонів",
    short: "Генератори з лимонної кислоти й соди, що наповнюють групу балонів: запас CO2 на рік, засипки у зручний час і жодної перерви в подачі - з кресленням, правилами безпеки й калькулятором.",
    lead: "Звичайний генератор CO2 добрий для невеликого акваріума, але великому травнику його вистачає на тиждень-два. Станція виносить запас газу з генератора в окремі балони: генератори лише виробляють газ, балони його зберігають - на місяці й на рік.",
    sections: [
      {
        title: "Зріджений CO2 - еталон",
        text: [
          "Якщо поруч є заправка балонів високого тиску, кращого джерела CO2 для травника немає: балон зі зрідженим газом, підібраний під акваріум і рослини, дає місяці рівної подачі. Запасний балон прибирає й останню незручність - не треба мчати на заправку того ж дня, коли газ закінчився.",
          "А якщо заправки поруч немає? Акваріумісти зазвичай проходять один шлях: пластикові пляшки з брагою, потім розчинні таблетки, і врешті сталеві генератори середнього тиску на лимонній кислоті й соді - їх багато на ринку, і на практиці це цілком пристойне рішення. Усі ці способи працюють. Але - в акваріумах невеликого розміру й без густої, активної рослинності.",
        ],
      },
      {
        title: "Заправки накопичуються",
        figure: { pic: "aq-station-worried", alt: "Власник акваріума дивиться на сталевий генератор CO2 і чухає потилицю; поруч календар із закресленими днями заправок", layout: "full" },
        text: [
          "Власник акваріума середнього й більшого розміру знає набір проблем напам'ять. Газ закінчується швидко: навіть якщо однієї заправки генератора вистачає на два тижні - на перший погляд, непогано, - за рік це 26 заправок, за п'ять років життя травника - 130, за десять - 260. Це вже зовсім інші цифри.",
        ],
      },
      {
        title: "Травник занепадає",
        figure: { pic: "aq-tank-neglected", alt: "Занедбаний травник: каламутна зелена вода, зів'ялі рослини й водорості; генератор із від'єднаною трубкою, власник махнув рукою", layout: "full" },
        text: [
          "Далі все йде звичним шляхом. У людей є важливіші справи, тож між заправками з'являються перерви, потім заправки припиняються зовсім, і травник переходить на власне автономне існування - тобто занепадає. Це стандартна історія більшості акваріумістів із CO2.",
        ],
      },
      {
        title: "Що зазвичай пробують",
        text: ["Майже кожен шукає, як продовжити роботу системи на одній заправці. Шляхи зазвичай такі:"],
        points: [
          "Більший генератор. На ринку є генератори приблизно від 1 до 5,5 л; термін роботи росте разом з об'ємом, але впирається в найбільший доступний генератор.",
          "Вищий тиск через більшу дозу реагентів. Небезпечний експеримент: генератор розрахований на свій тиск, і його перевищення може закінчитися фатально.",
          "Кілька генераторів поруч. Рідко: результат обмежений їхньою кількістю й росте неефективно - кожен треба заправляти окремо.",
          "Інші, більші посудини, не призначені для цього. Дуже небезпечно: енергія газу під тиском у великій посудині в разі розриву - це вибух.",
          "Менше CO2. З відомим результатом: потужного травника не вийде.",
        ],
      },
      {
        title: "Як працює генератор",
        chart: "co2-volume",
        text: [
          "У генератор засипають харчову соду (гідрокарбонат натрію) і лимонну кислоту та заливають водою. Кислота відбирає в соди CO2: з однієї молекули кислоти й трьох молекул соди виходять три молекули CO2, цитрат натрію і вода. Харчова лимонна кислота (E330) найчастіше - моногідрат; кислоти беруть приблизно на 15 % більше, ніж за рівнянням: під тиском розчинений CO2 частково повертає реакцію назад, і без запасу 10-15 % соди так і лишилися б нерозкладеними.",
          "Генератор сам по собі мусить тримати газ усередині себе. Щоб реакція скінчилася на 25 бар, на кожен літр генератора йде близько 80 г соди, 80 г кислоти й чверть літра води - разом лише ~40 % об'єму, решта - порожнеча, куди збирається газ. Такий літр дає приблизно 43 г CO2.",
          "Для порівняння: літр балона зрідженого CO2 вміщує близько 750 г газу. Щоб дати стільки ж, генератор мав би бути на 17-18 л. Причина - у густині: рідкий CO2 за 20 °C важить близько 0,77 кг на літр, газ за 25 бар - лише ~0,055 кг, а ще ~40 % генератора займають реагенти й розчин.",
        ],
      },
      {
        title: "Чому не просто більший генератор",
        text: ["Перше, що спадає на думку, - збільшити генератор. Але саме це найнебезпечніше: енергія стиснутого газу росте разом з об'ємом посудини, і саморобна чи непризначена для цього посудина стає бомбою."],
        warning: {
          title: "Посудини під тиском",
          points: [
            "Кожна посудина під тиском має паспорт і маркування: максимальний допустимий тиск, пробний тиск, дату випробування. Посудина без них - під тиск не годиться.",
            "Під час виготовлення посудину випробовують тиском, вищим за робочий (зазвичай приблизно в півтора раза); газові балони періодично переоглядають - дата наступного огляду вибита на балоні, і з простроченою датою балон не використовують.",
            "Запобіжний клапан налаштовують не вище за максимальний допустимий тиск найслабшої частини системи; за директивою ЄС короткочасне перевищення не може бути більшим за 10 % цього тиску.",
            "В ЄС ці вимоги встановлює директива 2014/68/EU про обладнання під тиском, в Україні - Технічний регламент обладнання, що працює під тиском (постанова КМУ № 27 від 16 січня 2019 року).",
            "Саморобні й несертифіковані посудини, перевищення тиску, на який розраховано посудину, і доза реагентів понад інструкцію виробника смертельно небезпечні. Перед роботою прочитайте інструкцію й характеристики кожного приладу.",
          ],
        },
      },
      {
        title: "Виносимо газ із генератора",
        figure: scheme("Креслення станції генерації CO2: генератор, осушення газу, запобіжні клапани, манометри й балони для зберігання, позиції від 1 до 16", "Станція генерації CO2. Автор: Анатолій Семочко", [
          "Генератор CO2",
          "Запірний вентиль генератора",
          "Вентиль скидання тиску генератора",
          "Зворотний клапан генератора",
          "Балон для зберігання CO2",
          "Запірний вентиль балона",
          "Низхідний канал газу",
          "Вологозбірник",
          "Вентиль зливу вологозбірника",
          "Висхідний канал газу",
          "Запобіжний клапан контуру генерації",
          "Фільтр-сепаратор",
          "Манометр контуру генерації",
          "Зворотний клапан контуру генерації",
          "Манометр балонів",
          "Запірний вентиль виходу до споживачів",
        ]),
        text: [
          "У чому насправді проблема? Генератор поєднує дві різні роботи: виробляє газ і зберігає його. Запас обмежений об'ємом генератора, а більший об'єм тягне за собою всю конструкцію - товщі стінки, більший тиск, більшу небезпеку.",
          "Отже, ці роботи треба розділити. Генератори лише виробляють газ, а зберігають його окремі балони високого тиску, розраховані з великим запасом міцності. Між ними - лінія, що осушує газ, захищає систему від надлишкового тиску і не пускає газ назад.",
        ],
      },
      {
        title: "Генератори",
        text: [
          "Генератор 1 - сталевий генератор CO2 середнього тиску з ринку. У його головці обов'язково вбудований запобіжний клапан, розрахований саме на цей генератор, і манометр. Генераторів може бути кілька: що більше їх у групі, то більше газу дає одна сесія заправки.",
          "Запірний вентиль 2 з'єднує генератор із системою; у роботі він відкритий. Вентиль скидання тиску 3 у роботі закритий: ним вирівнюють тиск в генераторі з атмосферним, перш ніж відкрити його після реакції. Зворотний клапан 4 не пускає газ назад у генератор - коли один генератор групи скидають чи заправляють, решта і балони не спорожняться через нього. З одним генератором клапан 4 необов'язковий, але з ним спокійніше.",
        ],
      },
      {
        title: "Осушення газу",
        text: [
          "Газ після реакції вологий і може нести піну з розчином цитрату, тому сепаратор вологи тут триступеневий: низхідний канал 7, висхідний канал 10 і фільтр-сепаратор 12 - кожен ступінь ловить те, що пропустив попередній. Низхідний канал 7 веде його вниз: частина вологи й піни конденсується на стінках і стікає у вологозбірник 8. Далі газ піднімається висхідним каналом 10, і на його стінках осідає те, що проскочило низхідний, - теж стікає вниз, у вологозбірник.",
          "Вологозбірник 8 - колба під повним тиском системи. Звичайні прозорі колби пневматичних фільтрів із полікарбонату розраховані приблизно на 10 бар, металеві - часто на 16-17 бар: обидві тут не годяться. Потрібен корпус високого тиску з паспортом не нижче за налаштування запобіжного клапана 11 - або короткий товстостінний сталевий відрізок труби із заглушкою. Прозорість зручна, але лише як оглядове скло, розраховане на цей тиск. Вентиль 9 зливає зібрану рідину між сесіями; у роботі він закритий.",
          "Третій ступінь - фільтр-сепаратор 12 - затримує вологу й дрібні краплі, що пройшли обидва канали: коалесцентний фільтр або патрон з осушувачем (силікагель) у корпусі на тиск системи. Осушення - не дрібниця: вологий CO2 утворює вугільну кислоту, яка роз'їдає сталь балонів зсередини, а сухий газ сталі не шкодить. Заразом сухий газ береже редуктор і електромагнітний клапан акваріумної системи.",
        ],
      },
      {
        title: "Захист і манометри",
        text: [
          "Запобіжний клапан 11 захищає весь контур генерації - і генератори, поки їхні вентилі 2 відкриті, - від тиску понад допустимий. Його налаштовують не вище за максимальний допустимий тиск найслабшої частини, найчастіше генератора, а робочий тиск системи тримають приблизно на 10 % нижчим за поріг спрацювання - інакше клапан почне підтравлювати. Наприклад, генератор на 30 бар: клапан 11 - близько 27 бар, робочий тиск - до 25 бар.",
          "Манометр 13 показує тиск контуру генерації - за ним видно, як іде реакція і коли вона закінчилася. Зворотний клапан 14 не пускає газ із балонів назад у контур генерації: коли генератори скидають, запас лишається в балонах. Манометр 15 показує тиск у балонах, тобто скільки газу в запасі. Шкала манометрів - приблизно в півтора-два рази вища за робочий тиск, наприклад 0-40 бар.",
        ],
      },
      {
        title: "Сховище",
        text: [
          "Балони 5 зберігають газ. Їх може бути скільки завгодно: запас росте з кожним балоном, і в цьому головна сила станції. Запірний вентиль 6 на кожному балоні - для обслуговування; у роботі відкритий. Вентиль 16 віддає газ споживачам - до редуктора системи CO2 акваріума або кількох акваріумів.",
          "У балоні газ, а не рідина: тиск у ньому падає рівно з кожним витраченим грамом. Це зручно - манометр 15 завжди показує, скільки лишилося, - але й означає, що тиск на вході редуктора за рік впаде з 25 до 2 бар. Однокамерний редуктор при цьому зсуває вихідний тиск, тож краще двокамерний.",
          "Балон на 50 л за 25 бар віддає близько 2,5 кг CO2 до залишкових 2 бар. Чотири такі балони - близько 10 кг, стільки ж, скільки 13-літровий балон зрідженого CO2. Травнику середнього розміру акваріумісти рахують 6,8 кг на вісім-дев'ять місяців, тож чотири балони - це близько року.",
        ],
      },
      {
        title: "Розширена станція",
        figure: extended("Креслення розширеної станції: три генератори, чотири балони для зберігання й заправка з балона зрідженого CO2, позиції від 1 до 21", "Розширена станція: позиції 1-4 і 6 повторюються на кожному генераторі й балоні, 1-16 - як на кресленні вище; заправка з балона - 17-21. Автор: Анатолій Семочко", ["Балон зі зрідженим CO2", "Редуктор із регулятором низького тиску", "Манометр високого тиску (балон 17)", "Манометр низького тиску (після редуктора)", "Зворотний клапан заправки з балона"]),
        text: [
          "Станцію нарощують, не перебудовуючи: схема та сама, позиції лише повторюються. Кожен генератор групи має власні вентилі 2 і 3 та зворотний клапан 4 і під'єднаний до спільного контуру генерації, кожен балон - власний вентиль 6 на спільній лінії сховища. Більше балонів - більший запас; більше або більші генератори - менше сесій до повних балонів. Скільки чого потрібно для вашого акваріума, рахує калькулятор унизу сторінки.",
          "До розширеної станції можна додати й друге джерело газу - балон зі зрідженим CO2 17. Його під'єднують через редуктор 18 до контуру генерації, туди ж, куди надходить газ від генераторів, тож далі газ проходить осушення, зворотний клапан 14 і потрапляє в балони 5. Манометр 19 показує тиск у балоні 17, манометр 20 - тиск після редуктора, а зворотний клапан 21 не випускає газ станції назад, коли балон 17 від'єднують.",
          "Регулятор редуктора 18 виставляють на робочий тиск системи - 25 бар. Газ перетікає, доки балони 5 не наберуть цього тиску, а тоді редуктор закривається сам, і станція більше не приймає газу: стежити за заправкою не треба. Обмеження одне: газ виходить із балона 17, лише поки тиск у ньому вищий за 25 бар. Доки в балоні є рідина, тиск тримається близько 57 бар (за 20 °C); коли рідина закінчиться, тиск падає, і газ нижче 25 бар лишається в балоні 17 - у балоні на 10 кг це близько 0,7 кг.",
          "Навіщо це, якщо генератори й так дають газ на рік? Якщо до заправки далеко, але кілька разів на рік туди можна дістатися, один балон 17 швидко наповнює сховище без жодної сесії генераторів: 10 кг зрідженого CO2 наповнюють чотири порожні балони по 50 л майже повністю. Позичений чи обмінний балон після переливання можна одразу повернути. Генератори й балон 17 поєднують як завгодно - сховище однаково приймає газ від обох.",
        ],
        warning: {
          title: "Заправка з балона",
          points: [
            "Редуктор 18 - для CO2 і розрахований на повний тиск балона на вході (за 20 °C це 57 бар, у спеку - більше), з вихідним тиском, який виставляється до 25 бар. Ніколи не під'єднуйте балон 17 до станції без редуктора.",
            "Якщо редуктор відмовить і пропустить повний тиск балона, систему захищає запобіжний клапан 11 - у розширеній станції він так само обов'язковий.",
            "Балон 17 стоїть вертикально, вентилем угору: редуктор має отримувати газ, а не рідину.",
            "Вентиль балона відкривайте повільно. Газ розширюється й охолоджує редуктор, тож велику заправку краще робити з перервами.",
          ],
        },
      },
      {
        title: "Засипка до максимуму",
        text: [
          "Генератор сам по собі заповнюють реагентами лише на ~40 %, бо решта його об'єму - сховище для газу. У станції газ іде в балони в міру того, як утворюється, тому генератор можна засипати майже повністю - на 70-80 % об'єму, лишаючи зверху місце для піни. На 75 % генератор на 5 л вміщує близько 0,72 кг соди, 0,69 кг кислоти та 2,2 л води й дає близько 375 г CO2 замість ~215 г за звичайним рецептом. Кожна засипка дає майже вдвічі більше газу.",
          "Без компресора газ перетікає в балони, лише поки в генераторі тиск вищий, тож реакція закінчується, коли тиск генератора зрівнюється з тиском балонів. Те, що лишилося в генераторі, - газ над розчином і CO2, розчинений у ньому, - іде в повітря, коли генератор скидають. Велика різниця об'ємів генератора й балонів тут не допомагає: скільки газу лишиться, залежить лише від того, наскільки балони вже повні.",
          "Для станції на кресленні вище - три генератори по 5 л на 75 % і чотири балони по 50 л до 25 бар - перша сесія доносить у балони ~91 % газу, остання ~55 %; від порожніх балонів до повних - близько 12 сесій. Звичайний рецепт «на 25 бар» тут майже марний: що ближче балони до 25 бар, то менше газу встигає перетекти, і сесій знадобилося б понад сотню. Засипка до максимуму - не дрібне покращення, а умова, без якої станція не працює.",
        ],
        warning: {
          title: "Засипка до максимуму безпечна лише в станції",
          points: [
            "Генератор, засипаний на 70-80 %, сам по собі набрав би тиск у рази більший за свій паспортний. Безпечним його робить лише відкритий шлях газу в балони й запобіжні клапани.",
            "Вентиль 2 відкритий до того, як закрито головку засипаного генератора, і не закривається, доки реакція не скінчилася. Ніколи не лишайте засипаний генератор закритим окремо від системи.",
            "Перед кожною сесією перевірте запобіжний клапан у головці генератора - за інструкцією виробника: чистий, без засохлого цитрату, рухається вільно. Це останній захист, якщо шлях у балони перекриється.",
            "Ніколи не використовуйте генератор, засипаний до максимуму, поза станцією - лише за рецептом виробника.",
          ],
        },
      },
      {
        title: "Як працює станція",
        steps: [
          "Підготовка: вентилі 2 генераторів закриті, вентилі 3 відкриті - у генераторах атмосферний тиск. Запобіжний клапан у головці кожного генератора перевірено.",
          "Засипка: у генератор - сода й лимонна кислота (сухими вони не реагують), до 70-80 % об'єму разом із водою, яку додають останньою.",
          "Пуск: вентиль 3 закрити, вентиль 2 відкрити, одразу щільно закрутити головку. Газ від першої секунди йде в лінію - генератор ніколи не стоїть закритим окремо.",
          "Реакція: манометр 13 росте; коли його тиск перевищить тиск у балонах (манометр 15), газ через зворотний клапан 14 іде в сховище. Реакція поглинає тепло, генератор холоне - у теплому приміщенні вона йде швидше. Скінчилася - тиск 13 перестає рости й зрівнюється з 15.",
          "Скидання: вентиль 2 закрити, вентиль 3 відкрити - газ, що лишився в генераторі, виходить назовні; краще вивести шланг від вентиля 3 у вентиляцію чи за вікно.",
          "Обслуговування генератора: розчин цитрату натрію безпечний, його зливають у каналізацію; генератор промивають, оглядають ущільнення й запобіжний клапан.",
          "Вологозбірник: вентилем 9 зливають зібрану рідину - повільно, у відро чи банку, бо контур генерації під тиском і рідина виходить разом із газом.",
          "Фільтр 12 та осушувач міняють або регенерують, коли вони насичуються.",
          "Заправка з балона 17 (за потреби): регулятор 18 - на 25 бар, вентиль балона відкрити повільно; коли манометр 15 дійде до 25 бар, газ перестане йти - вентиль балона закрити, балон від'єднати.",
        ],
      },
      {
        title: "Що дає станція",
        text: ["Станція не потребує значних вкладень, а розв'язує одразу цілу низку проблем систем CO2:"],
        points: [
          "Запас газу на місяці й на рік: він росте з кількістю балонів.",
          "Газ виробляють порціями, а засипати можна в зручний час - кількома сесіями поспіль, а не за чужим графіком.",
          "Більше генераторів - менше сесій: одна сесія заправляє всю групу.",
          "Друге джерело газу: балон зрідженого CO2 наповнює сховище за один раз, без сесій генераторів.",
          "Дозаправлення без зупинки: подача CO2 не переривається ні на хвилину, навіть коли газ у генераторах закінчився, а власник ще не засипав нові.",
          "Сухий газ після триступеневого сепаратора вологи: бережуться балони, редуктор і клапан.",
          "Тиск у сховищі - 25 бар, більш ніж удвічі нижче, ніж 57 бар у балоні зрідженого CO2.",
          "Залишок видно завжди: тиск газу в балонах прямо показує, скільки CO2 лишилося.",
          "Дешево: на 750 г CO2 у балонах іде приблизно 2 кг соди й 2 кг кислоти - кілька євро.",
          "Одна станція живить велике акваріумне господарство з кількох акваріумів або потужний травник.",
        ],
      },
      {
        title: "Які компоненти вибрати",
        text: [
          "Генератор. Якщо у вас уже є сталевий генератор - станція для нього лише апгрейд. Якщо немає - на ринку їх багато; більший об'єм дає більше CO2 за сесію. Головне - паспортний тиск генератора: саме від нього залежать налаштування запобіжного клапана 11 і робочий тиск усієї системи.",
          "Балони. Пам'ятаємо про небезпеку й запас міцності: потрібен безшовний (суцільнометалевий, незварний) балон високого тиску - для зрідженого CO2 або інший, розрахований на тиск, набагато вищий за тиск системи. Цікавий вибір - метанові балони автомобільних газобалонних систем. Вони розраховані на робочий тиск 200 бар (пробний - зазвичай 300 бар), тобто з восьмикратним запасом для 25 бар; мають великий об'єм - 40-100 л; зроблені для транспорту й тому міцні; і належать до найдешевших балонів високого тиску на вторинному ринку - 50-літровий в Україні можна знайти за 20-25 євро.",
          "Але чесно про метанові балони. Балон сертифікований для певного газу, і використання під CO2 - поза його сертифікацією, на власний ризик. На ньому вибиті термін служби й дата переогляду - прострочений брати не можна. Балон із вторинного ринку з невідомою історією варто оглянути зсередини: вологий газ і роки служби лишають корозію. Різьба вентиля в метанових балонів інша, тож потрібен перехідник.",
        ],
      },
      {
        title: "Монтаж",
        points: [
          "Усе, що стоїть до вентиля 16, - під повним тиском: труби, з'єднання, колби й манометри розраховані на тиск не нижчий за налаштування клапана 11, із запасом. Сталеві, мідні чи нержавіючі трубки з обтискними з'єднаннями або шланги високого тиску; звичайні силіконові й поліетиленові трубки акваріума - лише після редуктора.",
          "Конусні різьби ущільнюють стрічкою PTFE або анаеробним герметиком; після складання систему перевіряють на робочому тиску мильним розчином - кожне з'єднання.",
          "Вологозбірник 8 - у найнижчій точці лінії, канали 7 і 10 - вертикальні, щоб рідина стікала вниз, а не йшла далі з газом.",
          "Балони стоять вертикально, закріплені ланцюгами чи хомутами від падіння, подалі від батарей, печей і сонця.",
          "Виходи запобіжних клапанів спрямовані туди, де газ і піна нікому не зашкодять, - найкраще назовні.",
          "Станція - у провітрюваному приміщенні, не в житловій кімнаті й не в підвалі без вентиляції.",
          "Нижче приблизно -10 °C CO2 за 25 бар починає зріджуватися: у неопалюваному гаражі взимку це не небезпечно, але тиск і запас тоді читаються інакше.",
        ],
      },
      {
        title: "Безпека",
        warning: {
          title: "Перед першим пуском і щоразу",
          points: [
            "CO2 важчий за повітря і без запаху. 10 кг запасу - це близько 5 м³ газу: у невеликому приміщенні повний витік дає концентрацію, що за хвилини забирає свідомість. Провітрюване приміщення, а ще краще - датчик CO2 у ньому.",
            "Жодна частина системи не працює вище за свій паспортний тиск; запобіжні клапани - у головках генераторів і клапан 11 - перевірені й налаштовані під найслабшу частину.",
            "Засипаний генератор ніколи не стоїть закритим окремо від системи; засипку до максимуму - лише в станції.",
            "Дози реагентів понад рецепт виробника генератора поза станцією - заборонені.",
            "Балони - з чинною датою переогляду; з'єднання перевірені мильним розчином на робочому тиску.",
            "Скидання тиску й злив вологозбірника - повільно, в окулярах, від себе.",
          ],
        },
      },
      {
        title: "Станція в Rasbora",
        text: [
          "Замініть манометр 15 датчиком тиску, і Rasbora рахує запас точно: для газу тиск прямо пов'язаний із масою, тож система знає, скільки грамів CO2 лишилося і на скільки днів їх вистачить за реальною витратою. Поповнення вона розпізнає сама - за стрибком тиску.",
          "Датчик тиску замість манометра 13 показує хід реакції - коли сесія скінчилася і генератори можна скидати. Тиск у балонах, що падає, коли CO2 не подається, - ознака витоку. Нагадування засипати генератори, коли запас наближається до межі, і план сесій до повних балонів - наступні кроки. Решта - система CO2 акваріума, описана окремо: редуктор, клапан, лічильник бульбашок, реактор і керування за pH.",
        ],
        demo: [{ label: "Система CO2 наживо: Planted Aquascape", target: "aquarium" }],
        links: [
          { label: "Акваріум, що рік працює сам", page: "autonomy" },
        ],
      },
      {
        title: "Калькулятор станції CO2",
        text: ["Калькулятор рахує станцію під балон зрідженого CO2, з яким її порівнюють: скільки балонів для зберігання потрібно, скільки сесій заправить їх від порожніх до повних, скільки реактивів піде і скільки це коштує. Схема під таблицею малюється за розрахунком."],
        calc: "co2-station",
      },
    ],
  },
  en: {
    slug: "co2-generator-station",
    group: "article",
    title: "The CO2 generation station: a year of gas without refilling cylinders",
    seoTitle: "CO2 generation station: a year of CO2 for the tank",
    short: "Citric acid and baking soda generators filling a group of cylinders: a year of CO2, refills when it suits you and never a gap in the supply - with the drawing, the safety rules and a calculator.",
    lead: "An ordinary CO2 generator is fine for a small tank, but a big planted tank empties it in a week or two. The station moves the gas reserve out of the generator into separate cylinders: the generators only make the gas, the cylinders store it - for months and for a year.",
    sections: [
      {
        title: "Liquid CO2 is the benchmark",
        text: [
          "If a high-pressure cylinder refill is close by, there is no better CO2 source for a planted tank: a liquid CO2 cylinder sized for the tank and its plants gives months of even supply. A spare cylinder removes the last inconvenience - no rushing to the refill station the same day the gas runs out.",
          "And if there is no refill nearby? Aquarists usually take the same path: plastic bottles of yeast brew, then dissolving tablets, and finally steel medium-pressure generators running on citric acid and baking soda - the market is full of them, and in practice they are a decent solution. All of these work. But in small tanks without dense, active planting.",
        ],
      },
      {
        title: "Refills add up",
        figure: { pic: "aq-station-worried", alt: "The tank's owner looks at the steel CO2 generator and scratches the back of the head; beside it, a calendar of crossed-out refill days", layout: "full" },
        text: [
          "The owner of a medium or large tank knows the problems by heart. The gas runs out fast: even if one charge of the generator lasts two weeks - not bad at first sight - that is 26 refills a year, 130 over a planted tank's five years, 260 over ten. Quite different numbers.",
        ],
      },
      {
        title: "The tank declines",
        figure: { pic: "aq-tank-neglected", alt: "A neglected planted tank: murky green water, wilting plants and algae; the generator with its tube disconnected, the owner waving it all off", layout: "full" },
        text: [
          "Then it goes the usual way. People have more important things to do, so gaps appear between refills, then the refills stop altogether, and the planted tank is left to live on its own - that is, to decline. The standard story of most aquarists with CO2.",
        ],
      },
      {
        title: "What people try",
        text: ["Almost everyone looks for a way to make one charge last longer. The usual paths:"],
        points: [
          "A bigger generator. The market offers roughly 1 to 5.5 l; the run time grows with the volume but stops at the biggest generator on sale.",
          "Higher pressure from a bigger dose of reagents. A dangerous experiment: the generator is built for its pressure, and exceeding it can end fatally.",
          "Several generators side by side. Rare: the result is limited by their number and grows inefficiently - each one is refilled separately.",
          "Other, larger vessels not meant for this. Very dangerous: the energy of gas under pressure in a big vessel, if it ruptures, is an explosion.",
          "Less CO2. With the known result: no powerful planted tank.",
        ],
      },
      {
        title: "How a generator works",
        chart: "co2-volume",
        text: [
          "Baking soda (sodium bicarbonate) and citric acid go into the generator, and water on top. The acid takes the CO2 from the soda: one molecule of acid and three of soda give three molecules of CO2, sodium citrate and water. Food-grade citric acid (E330) is usually the monohydrate; about 15 % more acid is used than the equation asks for: under pressure the dissolved CO2 partly turns the reaction back, and without the excess 10-15 % of the soda would never give up its gas.",
          "A generator on its own has to hold the gas inside itself. For the reaction to end at 25 bar, each liter of the generator takes about 80 g of soda, 80 g of acid and a quarter liter of water - only ~40 % of the volume in all; the rest is the empty space the gas collects in. Such a liter gives about 43 g of CO2.",
          "Compare: a liter of a liquid CO2 cylinder holds about 750 g. To give as much, a generator would need 17-18 l. The reason is density: liquid CO2 at 20 °C weighs about 0.77 kg per liter, the gas at 25 bar only ~0.055 kg, and ~40 % of the generator is taken by the reagents and the solution.",
        ],
      },
      {
        title: "Why not simply a bigger generator",
        text: ["The first idea is a bigger generator. But that is exactly the most dangerous one: the energy of compressed gas grows with the vessel's volume, and a home-made vessel or one not meant for this becomes a bomb."],
        warning: {
          title: "Pressure vessels",
          points: [
            "Every pressure vessel has its certificate and marking: the maximum allowable pressure, the test pressure, the test date. A vessel without them is not for pressure.",
            "When made, a vessel is tested at a pressure above its working one (usually about one and a half times); gas cylinders are re-inspected periodically - the next date is stamped on the cylinder, and a cylinder past it is not used.",
            "A relief valve is set no higher than the maximum allowable pressure of the system's weakest part; under the EU directive a momentary surge may not exceed 10 % of that pressure.",
            "In the EU these requirements are set by the Pressure Equipment Directive 2014/68/EU, in Ukraine by the Technical Regulation on pressure equipment (Cabinet of Ministers resolution No. 27 of 16 January 2019).",
            "Home-made and uncertified vessels, a pressure above a vessel's rating and a reagent dose above the maker's instructions are deadly. Read every device's manual and ratings before you start.",
          ],
        },
      },
      {
        title: "Moving the gas out of the generator",
        figure: scheme("Drawing of the CO2 generation station: the generator, the gas drying, the relief valves, the gauges and the storage cylinders, positions 1 to 16", "The CO2 generation station. Author: Anatolii Semochko", [
          "CO2 generator",
          "Generator shut-off valve",
          "Generator vent valve",
          "Generator check valve",
          "CO2 storage cylinder",
          "Cylinder shut-off valve",
          "Down channel",
          "Moisture trap",
          "Moisture trap drain valve",
          "Up channel",
          "Generation circuit relief valve",
          "Separator filter",
          "Generation circuit gauge",
          "Generation circuit check valve",
          "Storage gauge",
          "Outlet valve to the consumers",
        ]),
        text: [
          "What is the problem really? A generator does two different jobs: it makes the gas and it stores it. The reserve is limited by the generator's volume, and a bigger volume drags the whole design along - thicker walls, higher pressure, more danger.",
          "So the jobs must be split. The generators only make the gas; separate high-pressure cylinders, rated with a large margin, store it. Between them runs a line that dries the gas, protects the system from overpressure and keeps the gas from flowing back.",
        ],
      },
      {
        title: "The generators",
        text: [
          "Generator 1 is a steel medium-pressure CO2 generator from the market. Its head always has a built-in relief valve, rated for that very generator, and a gauge. There can be several generators: the more in the group, the more gas one refill session gives.",
          "Shut-off valve 2 connects the generator to the system; in operation it is open. Vent valve 3 is closed in operation: it brings the generator's pressure down to atmospheric before it is opened after the reaction. Check valve 4 keeps the gas from flowing back into the generator - when one generator of the group is vented or refilled, the others and the cylinders do not empty through it. With a single generator valve 4 is optional, but it is safer with it.",
        ],
      },
      {
        title: "Drying the gas",
        text: [
          "The gas after the reaction is wet and may carry foam with the citrate solution, so the moisture separator here has three stages: down channel 7, up channel 10 and separator filter 12 - each stage catches what the one before let through. Down channel 7 leads it downward: part of the moisture and foam condenses on the walls and runs into moisture trap 8. Then the gas rises through up channel 10, and what slipped through the down channel settles on its walls - and also runs down into the trap.",
          "Moisture trap 8 is a bowl under the system's full pressure. Ordinary transparent polycarbonate bowls of pneumatic filters are rated at about 10 bar, metal ones often at 16-17 bar: neither will do here. It takes a high-pressure housing certified at least for the setting of relief valve 11 - or a short thick-walled steel pipe with a cap. Transparency is handy, but only as a sight glass rated for this pressure. Valve 9 drains the collected liquid between sessions; in operation it is closed.",
          "The third stage, separator filter 12, stops the moisture and fine droplets that got through both channels: a coalescing filter or a desiccant cartridge (silica gel) in a housing rated for the system's pressure. Drying is no detail: wet CO2 forms carbonic acid that eats the cylinders' steel from the inside, while dry gas does not harm steel. Dry gas also spares the regulator and the solenoid valve of the tank's CO2 system.",
        ],
      },
      {
        title: "Protection and gauges",
        text: [
          "Relief valve 11 protects the whole generation circuit - and the generators, while their valves 2 are open - from pressure above the allowable. It is set no higher than the maximum allowable pressure of the weakest part, usually the generator, and the system's working pressure is kept about 10 % below the set point - otherwise the valve starts to leak. For example, a 30 bar generator: valve 11 at about 27 bar, working pressure up to 25 bar.",
          "Gauge 13 shows the generation circuit's pressure - how the reaction goes and when it is over. Check valve 14 keeps the gas in the cylinders from flowing back into the generation circuit: when the generators are vented, the reserve stays in the cylinders. Gauge 15 shows the cylinders' pressure, that is how much gas is in reserve. The gauges' scale is about one and a half to two times the working pressure, for example 0-40 bar.",
        ],
      },
      {
        title: "The storage",
        text: [
          "Cylinders 5 store the gas. There can be as many as you like: the reserve grows with each cylinder, and that is the station's main strength. Shut-off valve 6 on each cylinder is for maintenance; in operation it is open. Valve 16 delivers the gas to the consumers - the regulator of one tank's CO2 system or of several tanks.",
          "The cylinders hold gas, not liquid: their pressure falls steadily with every gram used. That is handy - gauge 15 always shows how much is left - but it also means the regulator's inlet pressure falls from 25 to 2 bar over a year. A single-stage regulator shifts its output as it does, so a dual-stage one is better.",
          "A 50 l cylinder at 25 bar gives about 2.5 kg of CO2 down to the residual 2 bar. Four of them - about 10 kg, as much as a 13 l liquid CO2 cylinder. Aquarists report 6.8 kg lasting a mid-sized planted tank eight to nine months, so four cylinders are about a year.",
        ],
      },
      {
        title: "The extended station",
        figure: extended("Drawing of the extended station: three generators, four storage cylinders and the transfer from a liquid CO2 cylinder, positions 1 to 21", "The extended station: positions 1-4 and 6 repeat on each generator and cylinder, 1-16 as in the drawing above; the transfer from a cylinder - 17-21. Author: Anatolii Semochko", ["Liquid CO2 cylinder", "Regulator with a low-pressure adjuster", "High-pressure gauge (cylinder 17)", "Low-pressure gauge (after the regulator)", "Transfer check valve"]),
        text: [
          "The station grows without being rebuilt: the scheme stays the same, the positions just repeat. Each generator of a group has its own valves 2 and 3 and check valve 4 and joins the common generation circuit; each cylinder has its own valve 6 on the common storage line. More cylinders - a bigger reserve; more or bigger generators - fewer sessions to full cylinders. How much of each your tank needs, the calculator at the bottom of the page works out.",
          "The extended station can take a second gas source too - liquid CO2 cylinder 17. It joins the generation circuit through regulator 18, where the generators' gas comes in, so its gas then passes the drying and check valve 14 and reaches cylinders 5. Gauge 19 shows the pressure in cylinder 17, gauge 20 the pressure after the regulator, and check valve 21 keeps the station's gas from flowing back when cylinder 17 is disconnected.",
          "Regulator 18 is set to the system's working pressure - 25 bar. The gas flows until cylinders 5 reach that pressure, then the regulator closes by itself and the station takes no more gas: nobody has to watch the transfer. There is one limit: the gas leaves cylinder 17 only while its pressure is above 25 bar. As long as there is liquid in it, the pressure stays around 57 bar (at 20 °C); once the liquid is gone, the pressure falls, and the gas below 25 bar stays in cylinder 17 - about 0.7 kg in a 10 kg cylinder.",
          "Why bother, if the generators already give a year of gas? If the filling station is far away but reachable a few times a year, one cylinder 17 fills the storage quickly without a single generator session: 10 kg of liquid CO2 fill four empty 50 l cylinders almost completely. A borrowed or exchange cylinder can go back right after the transfer. The generators and cylinder 17 combine any way you like - the storage takes gas from both alike.",
        ],
        warning: {
          title: "Transferring from a cylinder",
          points: [
            "Regulator 18 is made for CO2 and rated for the cylinder's full pressure at its inlet (57 bar at 20 °C, more in the heat), with an outlet pressure adjustable up to 25 bar. Never connect cylinder 17 to the station without a regulator.",
            "If the regulator fails and lets the cylinder's full pressure through, relief valve 11 protects the system - in the extended station it is just as mandatory.",
            "Cylinder 17 stands upright, valve up: the regulator must get gas, not liquid.",
            "Open the cylinder's valve slowly. The expanding gas cools the regulator, so a big transfer is better done with breaks.",
          ],
        },
      },
      {
        title: "Filling the generator to the brim",
        text: [
          "A generator on its own is filled with reagents only to ~40 %, because the rest of its volume is the gas store. In the station the gas goes to the cylinders as it forms, so the generator can be filled almost completely - to 70-80 % of its volume, leaving room on top for the foam. At 75 % a 5 l generator holds about 0.72 kg of soda, 0.69 kg of acid and 2.2 l of water and gives about 375 g of CO2 instead of ~215 g by the usual recipe. Each charge gives almost twice the gas.",
          "Without a compressor the gas flows into the cylinders only while the generator's pressure is higher, so the reaction ends when the generator's pressure equals the cylinders'. What is left in the generator - the gas above the solution and the CO2 dissolved in it - goes into the air when the generator is vented. The big difference between the generator's and the cylinders' volumes does not help here: how much gas stays depends only on how full the cylinders already are.",
          "For the station in the drawing above - three 5 l generators at 75 % and four 50 l cylinders up to 25 bar - the first session brings ~91 % of the gas into the cylinders, the last ~55 %; from empty to full takes about 12 sessions. The usual 25 bar recipe is almost useless here: the closer the cylinders get to 25 bar, the less gas manages to flow, and it would take more than a hundred sessions. Filling to the brim is not a small improvement but the condition the station works on.",
        ],
        warning: {
          title: "Filling to the brim is safe only in the station",
          points: [
            "A generator filled to 70-80 % would, on its own, build a pressure several times its rating. Only the open path for the gas into the cylinders and the relief valves make it safe.",
            "Valve 2 is open before a filled generator's head is closed and stays open until the reaction is over. Never leave a filled generator closed off from the system.",
            "Before every session check the relief valve in the generator's head - by the maker's manual: clean, no dried citrate, moving freely. It is the last protection if the path to the cylinders gets blocked.",
            "Never use a generator filled to the brim outside the station - only by the maker's recipe.",
          ],
        },
      },
      {
        title: "Operating the station",
        steps: [
          "Preparation: the generators' valves 2 closed, valves 3 open - the generators at atmospheric pressure. The relief valve in each generator's head checked.",
          "Filling: soda and citric acid into the generator (dry, they do not react), up to 70-80 % of the volume together with the water, which goes in last.",
          "Start: close valve 3, open valve 2, screw the head on tight at once. From the first second the gas goes into the line - the generator is never closed off on its own.",
          "Reaction: gauge 13 rises; once its pressure is above the cylinders' (gauge 15), the gas goes into the storage through check valve 14. The reaction absorbs heat and the generator cools - it runs faster in a warm room. It is over when pressure 13 stops rising and equals 15.",
          "Venting: close valve 2, open valve 3 - the gas left in the generator goes out; better lead a hose from valve 3 to a vent or out of the window.",
          "Generator care: the sodium citrate solution is harmless and goes down the drain; the generator is rinsed, its seals and relief valve inspected.",
          "Moisture trap: drain the collected liquid with valve 9 - slowly, into a container, as the generation circuit is under pressure and the liquid comes out with gas.",
          "Filter 12 and the desiccant are replaced or regenerated when saturated.",
          "Transfer from cylinder 17 (when needed): regulator 18 at 25 bar, open the cylinder's valve slowly; when gauge 15 reaches 25 bar the gas stops - close the cylinder's valve and disconnect the cylinder.",
        ],
      },
      {
        title: "What the station gives",
        text: ["The station needs no big investment, yet it solves a whole set of problems of CO2 systems at once:"],
        points: [
          "A gas reserve for months and for a year: it grows with the number of cylinders.",
          "The gas is made in portions, and the refills happen when it suits you - several sessions in a row, not on someone else's schedule.",
          "More generators - fewer sessions: one session refills the whole group.",
          "A second gas source: a liquid CO2 cylinder fills the storage in one go, without generator sessions.",
          "Refilling without stopping: the CO2 supply never pauses, even when the generators are spent and the owner has not refilled them yet.",
          "Dry gas after the three-stage moisture separator: the cylinders, the regulator and the valve are spared.",
          "The storage pressure is 25 bar, less than half the 57 bar of a liquid CO2 cylinder.",
          "The reserve is always visible: the gas pressure in the cylinders shows directly how much CO2 is left.",
          "Cheap: 750 g of CO2 in the cylinders takes about 2 kg of soda and 2 kg of acid - a few euros.",
          "One station feeds a large aquarium setup of several tanks or a powerful planted tank.",
        ],
      },
      {
        title: "Choosing the parts",
        text: [
          "The generator. If you already have a steel generator, the station is just an upgrade for it. If not, the market has plenty; a bigger volume gives more CO2 per session. What matters most is the generator's rated pressure: the setting of relief valve 11 and the whole system's working pressure depend on it.",
          "The cylinders. Remember the danger and the margin of strength: it takes a seamless high-pressure cylinder - one for liquid CO2 or another rated for a pressure far above the system's. An interesting choice is the methane (CNG) cylinders of vehicle gas systems. They are rated for 200 bar working pressure (the test pressure usually 300 bar), an eightfold margin for 25 bar; they are large - 40-100 l; built for vehicles and therefore strong; and among the cheapest high-pressure cylinders on the second-hand market - a 50 l one can be found in Ukraine for 20-25 euros.",
          "But honestly about the CNG cylinders. A cylinder is certified for a particular gas, and using it for CO2 is outside its certification, at your own risk. Its service life and the re-inspection date are stamped on it - an expired one must not be used. A second-hand cylinder with an unknown history is worth inspecting inside: wet gas and years of service leave corrosion. The valve thread of CNG cylinders differs, so an adapter is needed.",
        ],
      },
      {
        title: "Assembly",
        points: [
          "Everything before valve 16 is under full pressure: pipes, fittings, bowls and gauges rated at least for the setting of valve 11, with a margin. Steel, copper or stainless tubing with compression fittings, or high-pressure hoses; the tank's ordinary silicone and polyethylene tubing only after the regulator.",
          "Tapered threads are sealed with PTFE tape or an anaerobic sealant; after assembly the system is checked at working pressure with soapy water - every joint.",
          "Moisture trap 8 at the line's lowest point, channels 7 and 10 vertical, so the liquid runs down instead of travelling on with the gas.",
          "The cylinders stand upright, secured with chains or straps against falling, away from radiators, stoves and the sun.",
          "The relief valves' outlets point where the gas and foam harm no one - best outdoors.",
          "The station stands in a ventilated room, not in a living room and not in a basement without ventilation.",
          "Below about -10 °C CO2 at 25 bar starts to liquefy: in an unheated garage in winter this is not dangerous, but the pressure and the reserve then read differently.",
        ],
      },
      {
        title: "Safety",
        warning: {
          title: "Before the first start and every time",
          points: [
            "CO2 is heavier than air and odorless. 10 kg of reserve is about 5 m³ of gas: in a small room a full leak gives a concentration that takes consciousness within minutes. A ventilated room - and better still, a CO2 sensor in it.",
            "No part of the system works above its rated pressure; the relief valves - in the generators' heads and valve 11 - are checked and set for the weakest part.",
            "A filled generator is never closed off from the system; filling to the brim only in the station.",
            "Reagent doses above the generator maker's recipe outside the station are forbidden.",
            "Cylinders with a valid re-inspection date; joints checked with soapy water at working pressure.",
            "Venting and draining the moisture trap - slowly, with goggles, pointed away from you.",
          ],
        },
      },
      {
        title: "The station in Rasbora",
        text: [
          "Replace gauge 15 with a pressure sensor, and Rasbora counts the reserve precisely: for a gas, the pressure is tied directly to the mass, so the system knows how many grams of CO2 are left and how many days they last at the real consumption. It recognizes a refill on its own - by the pressure's jump.",
          "A pressure sensor in place of gauge 13 shows the reaction's progress - when the session is over and the generators can be vented. The cylinders' pressure falling while no CO2 is dosed is the sign of a leak. A reminder to refill the generators as the reserve nears its limit, and a plan of the sessions to full cylinders, are the next steps. The rest is the tank's CO2 system, described separately: the regulator, the valve, the bubble counter, the reactor and the pH control.",
        ],
        demo: [{ label: "The CO2 system live: Planted Aquascape", target: "aquarium" }],
        links: [
          { label: "An aquarium that runs itself for a year", page: "autonomy" },
        ],
      },
      {
        title: "CO2 station calculator",
        text: ["The calculator sizes the station for the liquid CO2 cylinder it is compared with: how many storage cylinders it takes, how many sessions fill them from empty to full, how much reagent goes in and what it costs. The scheme under the table is drawn for the result."],
        calc: "co2-station",
      },
    ],
  },
  de: {
    slug: "co2-generator-station",
    group: "article",
    title: "Die CO2-Erzeugungsstation: Gas für ein Jahr ohne Flaschenfüllung",
    seoTitle: "CO2-Erzeugungsstation: CO2 für ein Jahr",
    short: "Generatoren mit Zitronensäure und Natron, die eine Gruppe von Flaschen füllen: CO2 für ein Jahr, Nachfüllen, wann es passt, und nie eine Lücke in der Versorgung - mit Zeichnung, Sicherheitsregeln und Rechner.",
    lead: "Ein gewöhnlicher CO2-Generator genügt einem kleinen Becken, doch ein großes Pflanzenaquarium leert ihn in ein, zwei Wochen. Die Station verlegt den Gasvorrat aus dem Generator in eigene Flaschen: Die Generatoren erzeugen nur das Gas, die Flaschen speichern es - für Monate und für ein Jahr.",
    sections: [
      {
        title: "Flüssiges CO2 ist der Maßstab",
        text: [
          "Gibt es in der Nähe eine Füllstation für Hochdruckflaschen, ist keine CO2-Quelle für ein Pflanzenaquarium besser: Eine Flüssig-CO2-Flasche, passend zu Becken und Pflanzen, liefert monatelang gleichmäßig. Eine Reserveflasche nimmt die letzte Unbequemlichkeit - niemand muss noch am selben Tag zur Füllstation, an dem das Gas ausgeht.",
          "Und wenn es keine Füllstation in der Nähe gibt? Aquarianer gehen meist denselben Weg: Plastikflaschen mit Hefe, dann Tabletten, schließlich Stahlgeneratoren mit Mitteldruck auf Zitronensäure und Natron - der Markt ist voll davon, und in der Praxis sind sie eine ordentliche Lösung. All das funktioniert. Aber in kleinen Becken ohne dichte, aktive Bepflanzung.",
        ],
      },
      {
        title: "Füllungen summieren sich",
        figure: { pic: "aq-station-worried", alt: "Der Besitzer des Beckens schaut auf den Stahl-CO2-Generator und kratzt sich am Hinterkopf; daneben ein Kalender mit durchgestrichenen Fülltagen", layout: "full" },
        text: [
          "Wer ein mittleres oder großes Becken hat, kennt die Probleme auswendig. Das Gas ist schnell verbraucht: Selbst wenn eine Füllung des Generators zwei Wochen reicht - auf den ersten Blick nicht schlecht -, sind das 26 Füllungen im Jahr, 130 in fünf Jahren eines Pflanzenaquariums, 260 in zehn. Ganz andere Zahlen.",
        ],
      },
      {
        title: "Das Becken verfällt",
        figure: { pic: "aq-tank-neglected", alt: "Ein verwahrlostes Pflanzenaquarium: trübes grünes Wasser, welke Pflanzen und Algen; der Generator mit abgezogenem Schlauch, der Besitzer winkt ab", layout: "full" },
        text: [
          "Dann geht es den üblichen Weg. Es gibt Wichtigeres zu tun, also entstehen Pausen zwischen den Füllungen, dann hören die Füllungen ganz auf, und das Pflanzenaquarium bleibt sich selbst überlassen - es verfällt. Die Standardgeschichte der meisten Aquarianer mit CO2.",
        ],
      },
      {
        title: "Was man meist versucht",
        text: ["Fast jeder sucht einen Weg, mit einer Füllung länger auszukommen. Die üblichen Wege:"],
        points: [
          "Ein größerer Generator. Der Markt bietet etwa 1 bis 5,5 l; die Laufzeit wächst mit dem Volumen, endet aber beim größten erhältlichen Generator.",
          "Höherer Druck durch mehr Reagenzien. Ein gefährliches Experiment: Der Generator ist für seinen Druck gebaut, und ihn zu überschreiten kann tödlich enden.",
          "Mehrere Generatoren nebeneinander. Selten: Das Ergebnis ist durch ihre Zahl begrenzt und wächst ineffizient - jeder wird einzeln befüllt.",
          "Andere, größere Behälter, die dafür nicht gedacht sind. Sehr gefährlich: Die Energie von Gas unter Druck in einem großen Behälter ist beim Bersten eine Explosion.",
          "Weniger CO2. Mit bekanntem Ergebnis: kein starkes Pflanzenaquarium.",
        ],
      },
      {
        title: "Wie ein Generator arbeitet",
        chart: "co2-volume",
        text: [
          "In den Generator kommen Natron (Natriumhydrogencarbonat) und Zitronensäure, darauf Wasser. Die Säure nimmt dem Natron das CO2: Aus einem Molekül Säure und drei Molekülen Natron entstehen drei Moleküle CO2, Natriumcitrat und Wasser. Zitronensäure in Lebensmittelqualität (E330) ist meist das Monohydrat; man nimmt etwa 15 % mehr Säure, als die Gleichung verlangt: Unter Druck dreht das gelöste CO2 die Reaktion teilweise zurück, und ohne Überschuss gäben 10-15 % des Natrons ihr Gas nie ab.",
          "Ein Generator für sich muss das Gas in sich selbst halten. Damit die Reaktion bei 25 bar endet, nimmt jeder Liter Generator etwa 80 g Natron, 80 g Säure und einen Viertelliter Wasser auf - zusammen nur ~40 % des Volumens; der Rest ist der leere Raum, in dem sich das Gas sammelt. Ein solcher Liter liefert etwa 43 g CO2.",
          "Zum Vergleich: Ein Liter einer Flüssig-CO2-Flasche fasst etwa 750 g. Um so viel zu liefern, bräuchte ein Generator 17-18 l. Der Grund ist die Dichte: Flüssiges CO2 wiegt bei 20 °C etwa 0,77 kg pro Liter, das Gas bei 25 bar nur ~0,055 kg, und ~40 % des Generators belegen Reagenzien und Lösung.",
        ],
      },
      {
        title: "Warum nicht einfach ein größerer Generator",
        text: ["Die erste Idee ist ein größerer Generator. Doch genau das ist am gefährlichsten: Die Energie des komprimierten Gases wächst mit dem Volumen des Behälters, und ein selbstgebauter oder nicht dafür gedachter Behälter wird zur Bombe."],
        warning: {
          title: "Druckbehälter",
          points: [
            "Jeder Druckbehälter hat Prüfbescheinigung und Kennzeichnung: den maximal zulässigen Druck, den Prüfdruck, das Prüfdatum. Ein Behälter ohne sie ist nicht für Druck.",
            "Bei der Herstellung wird ein Behälter mit einem Druck über dem Arbeitsdruck geprüft (meist etwa das Anderthalbfache); Gasflaschen werden regelmäßig wiederkehrend geprüft - das nächste Datum ist eingeschlagen, und eine Flasche danach wird nicht verwendet.",
            "Ein Sicherheitsventil wird nicht höher eingestellt als der maximal zulässige Druck des schwächsten Teils; nach der EU-Richtlinie darf ein kurzzeitiger Anstieg 10 % dieses Drucks nicht überschreiten.",
            "In der EU legt diese Anforderungen die Druckgeräterichtlinie 2014/68/EU fest, in der Ukraine das Technische Reglement für Druckgeräte (Beschluss des Ministerkabinetts Nr. 27 vom 16. Januar 2019).",
            "Selbstgebaute und nicht zertifizierte Behälter, ein Druck über der Auslegung und eine Reagenzdosis über der Herstelleranleitung sind lebensgefährlich. Lesen Sie vor Beginn die Anleitung und Kennwerte jedes Geräts.",
          ],
        },
      },
      {
        title: "Das Gas aus dem Generator verlegen",
        figure: scheme("Zeichnung der CO2-Erzeugungsstation: Generator, Gastrocknung, Sicherheitsventile, Manometer und Speicherflaschen, Positionen 1 bis 16", "Die CO2-Erzeugungsstation. Autor: Anatolii Semochko", [
          "CO2-Generator",
          "Absperrventil des Generators",
          "Entlüftungsventil des Generators",
          "Rückschlagventil des Generators",
          "CO2-Speicherflasche",
          "Absperrventil der Flasche",
          "Abwärtskanal",
          "Feuchtigkeitsabscheider",
          "Ablassventil des Abscheiders",
          "Aufwärtskanal",
          "Sicherheitsventil des Erzeugerkreises",
          "Abscheidefilter",
          "Manometer des Erzeugerkreises",
          "Rückschlagventil des Erzeugerkreises",
          "Manometer der Flaschen",
          "Absperrventil zu den Verbrauchern",
        ]),
        text: [
          "Worin liegt das Problem eigentlich? Ein Generator erledigt zwei Aufgaben: Er erzeugt das Gas und speichert es. Der Vorrat ist durch sein Volumen begrenzt, und mehr Volumen zieht die ganze Konstruktion mit - dickere Wände, höheren Druck, mehr Gefahr.",
          "Also müssen die Aufgaben getrennt werden. Die Generatoren erzeugen nur das Gas; eigene Hochdruckflaschen mit großer Sicherheitsreserve speichern es. Dazwischen liegt eine Leitung, die das Gas trocknet, das System vor Überdruck schützt und kein Gas zurückströmen lässt.",
        ],
      },
      {
        title: "Die Generatoren",
        text: [
          "Generator 1 ist ein Stahl-CO2-Generator mit Mitteldruck vom Markt. In seinem Kopf ist immer ein Sicherheitsventil eingebaut, ausgelegt für genau diesen Generator, dazu ein Manometer. Es können mehrere Generatoren sein: Je mehr in der Gruppe, desto mehr Gas liefert eine Füllsitzung.",
          "Das Absperrventil 2 verbindet den Generator mit dem System; im Betrieb ist es offen. Das Entlüftungsventil 3 ist im Betrieb geschlossen: Damit wird der Druck im Generator auf Atmosphärendruck gebracht, bevor er nach der Reaktion geöffnet wird. Und das Rückschlagventil 4 lässt kein Gas in den Generator zurück - wird ein Generator der Gruppe entlüftet oder befüllt, leeren sich die anderen und die Flaschen nicht über ihn. Mit einem einzigen Generator ist Ventil 4 optional, doch mit ihm ist es sicherer.",
        ],
      },
      {
        title: "Das Gas trocknen",
        text: [
          "Das Gas ist nach der Reaktion feucht und kann Schaum mit Citratlösung mitführen, deshalb ist der Feuchtigkeitsabscheider hier dreistufig: Abwärtskanal 7, Aufwärtskanal 10 und Abscheidefilter 12 - jede Stufe fängt, was die vorige durchgelassen hat. Der Abwärtskanal 7 führt es nach unten: Ein Teil der Feuchtigkeit und des Schaums kondensiert an den Wänden und läuft in den Feuchtigkeitsabscheider 8. Dann steigt das Gas durch den Aufwärtskanal 10, und was den Abwärtskanal passiert hat, schlägt sich an dessen Wänden nieder - und läuft ebenfalls in den Abscheider.",
          "Der Feuchtigkeitsabscheider 8 steht unter dem vollen Druck des Systems. Gewöhnliche transparente Polycarbonatbehälter von Druckluftfiltern sind für etwa 10 bar ausgelegt, Metallbehälter oft für 16-17 bar: Beide taugen hier nicht. Nötig ist ein Hochdruckgehäuse, zugelassen mindestens für die Einstellung des Sicherheitsventils 11 - oder ein kurzes dickwandiges Stahlrohr mit Kappe. Transparenz ist praktisch, aber nur als Schauglas für diesen Druck. Das Ventil 9 lässt die gesammelte Flüssigkeit zwischen den Sitzungen ab; im Betrieb ist es geschlossen.",
          "Die dritte Stufe, der Abscheidefilter 12, hält Feuchtigkeit und feine Tröpfchen zurück, die beide Kanäle passiert haben: ein Koaleszenzfilter oder eine Trockenmittelpatrone (Kieselgel) in einem Gehäuse für den Systemdruck. Trocknen ist keine Nebensache: Feuchtes CO2 bildet Kohlensäure, die den Stahl der Flaschen von innen angreift, trockenes Gas schadet Stahl nicht. Zugleich schont trockenes Gas Druckminderer und Magnetventil der CO2-Anlage des Beckens.",
        ],
      },
      {
        title: "Schutz und Manometer",
        text: [
          "Das Sicherheitsventil 11 schützt den ganzen Erzeugerkreis - und die Generatoren, solange ihre Ventile 2 offen sind - vor Druck über dem zulässigen. Es wird nicht höher eingestellt als der maximal zulässige Druck des schwächsten Teils, meist des Generators, und der Arbeitsdruck des Systems liegt etwa 10 % unter dem Ansprechdruck - sonst beginnt das Ventil abzublasen. Beispiel: ein 30-bar-Generator, Ventil 11 bei etwa 27 bar, Arbeitsdruck bis 25 bar.",
          "Das Manometer 13 zeigt den Druck des Erzeugerkreises - wie die Reaktion läuft und wann sie vorbei ist. Das Rückschlagventil 14 lässt kein Gas aus den Flaschen in den Erzeugerkreis zurück: Werden die Generatoren entlüftet, bleibt der Vorrat in den Flaschen. Am Manometer 15 liest man den Druck der Flaschen ab, also wie viel Gas vorrätig ist. Die Skala der Manometer liegt beim Anderthalb- bis Zweifachen des Arbeitsdrucks, etwa 0-40 bar.",
        ],
      },
      {
        title: "Der Speicher",
        text: [
          "Die Flaschen 5 speichern das Gas. Es können beliebig viele sein: Der Vorrat wächst mit jeder Flasche, und darin liegt die Hauptstärke der Station. Das Absperrventil 6 an jeder Flasche dient der Wartung; im Betrieb ist es offen. Das Ventil 16 gibt das Gas an die Verbraucher ab - an den Druckminderer der CO2-Anlage eines Beckens oder mehrerer.",
          "In den Flaschen ist Gas, keine Flüssigkeit: Ihr Druck fällt gleichmäßig mit jedem verbrauchten Gramm. Das ist praktisch - das Manometer 15 zeigt immer, wie viel übrig ist -, bedeutet aber auch, dass der Eingangsdruck des Druckminderers im Laufe eines Jahres von 25 auf 2 bar fällt. Ein einstufiger Druckminderer verschiebt dabei seinen Ausgangsdruck, ein zweistufiger ist besser.",
          "Eine 50-l-Flasche liefert bei 25 bar etwa 2,5 kg CO2 bis zum Restdruck von 2 bar. Vier davon - etwa 10 kg, so viel wie eine 13-l-Flüssig-CO2-Flasche. Aquarianer berichten, dass 6,8 kg ein mittelgroßes Pflanzenbecken acht bis neun Monate versorgen; vier Flaschen sind also etwa ein Jahr.",
        ],
      },
      {
        title: "Die erweiterte Station",
        figure: extended("Zeichnung der erweiterten Station: drei Generatoren, vier Speicherflaschen und das Umfüllen aus einer Flüssig-CO2-Flasche, Positionen 1 bis 21", "Die erweiterte Station: Die Positionen 1-4 und 6 wiederholen sich an jedem Generator und jeder Flasche, 1-16 wie in der Zeichnung oben; das Umfüllen aus einer Flasche - 17-21. Autor: Anatolii Semochko", ["Flüssig-CO2-Flasche", "Druckminderer mit Niederdruckregler", "Hochdruckmanometer (Flasche 17)", "Niederdruckmanometer (nach dem Druckminderer)", "Rückschlagventil (Umfüllen)"]),
        text: [
          "Die Station wächst, ohne umgebaut zu werden: Das Schema bleibt gleich, die Positionen wiederholen sich nur. Jeder Generator der Gruppe hat eigene Ventile 2 und 3 und ein eigenes Rückschlagventil 4 und hängt am gemeinsamen Erzeugerkreis, jede Flasche hat ihr Ventil 6 an der gemeinsamen Speicherleitung. Mehr Flaschen - mehr Vorrat; mehr oder größere Generatoren - weniger Sitzungen bis zu vollen Flaschen. Wie viel wovon Ihr Becken braucht, rechnet der Rechner unten auf der Seite aus.",
          "Die erweiterte Station nimmt auch eine zweite Gasquelle auf - die Flüssig-CO2-Flasche 17. Sie hängt über den Druckminderer 18 am Erzeugerkreis, dort, wo auch das Gas der Generatoren ankommt; ihr Gas durchläuft also die Trocknung und das Rückschlagventil 14 und gelangt in die Flaschen 5. Das Manometer 19 zeigt den Druck in der Flasche 17, das Manometer 20 den Druck nach dem Druckminderer, und das Rückschlagventil 21 lässt kein Gas der Station zurückströmen, wenn die Flasche 17 abgenommen wird.",
          "Der Regler des Druckminderers 18 wird auf den Arbeitsdruck des Systems eingestellt - 25 bar. Das Gas strömt, bis die Flaschen 5 diesen Druck erreichen; dann schließt der Druckminderer von selbst, und die Station nimmt kein Gas mehr an - das Umfüllen muss niemand überwachen. Eine Grenze gibt es: Das Gas verlässt die Flasche 17 nur, solange ihr Druck über 25 bar liegt. Solange sie Flüssigkeit enthält, hält sich der Druck bei etwa 57 bar (bei 20 °C); ist die Flüssigkeit verbraucht, fällt der Druck, und das Gas unter 25 bar bleibt in der Flasche 17 - bei einer 10-kg-Flasche etwa 0,7 kg.",
          "Wozu das, wenn die Generatoren ohnehin Gas für ein Jahr liefern? Liegt die Füllstation weit weg, ist aber ein paarmal im Jahr erreichbar, füllt eine Flasche 17 den Speicher schnell und ganz ohne Generatorsitzung: 10 kg Flüssig-CO2 füllen vier leere 50-l-Flaschen fast vollständig. Eine geliehene oder getauschte Flasche geht gleich nach dem Umfüllen zurück. Generatoren und Flasche 17 lassen sich beliebig kombinieren - der Speicher nimmt das Gas von beiden gleichermaßen auf.",
        ],
        warning: {
          title: "Umfüllen aus der Flasche",
          points: [
            "Der Druckminderer 18 ist für CO2 gebaut und für den vollen Flaschendruck am Eingang ausgelegt (57 bar bei 20 °C, bei Hitze mehr), mit einem bis 25 bar einstellbaren Ausgangsdruck. Schließen Sie die Flasche 17 nie ohne Druckminderer an die Station an.",
            "Versagt der Druckminderer und lässt den vollen Flaschendruck durch, schützt das Sicherheitsventil 11 das System - in der erweiterten Station ist es ebenso Pflicht.",
            "Die Flasche 17 steht aufrecht, Ventil oben: Der Druckminderer soll Gas bekommen, keine Flüssigkeit.",
            "Öffnen Sie das Flaschenventil langsam. Das Gas dehnt sich aus und kühlt den Druckminderer; größere Mengen füllt man daher besser mit Pausen um.",
          ],
        },
      },
      {
        title: "Den Generator randvoll befüllen",
        text: [
          "Ein Generator für sich wird nur zu ~40 % mit Reagenzien gefüllt, weil der Rest seines Volumens der Gasspeicher ist. In der Station geht das Gas in die Flaschen, sobald es entsteht, also lässt sich der Generator fast ganz befüllen - zu 70-80 % seines Volumens, mit Platz oben für den Schaum. Bei 75 % fasst ein 5-l-Generator etwa 0,72 kg Natron, 0,69 kg Säure und 2,2 l Wasser und liefert etwa 375 g CO2 statt ~215 g nach dem üblichen Rezept. Jede Füllung liefert fast doppelt so viel Gas.",
          "Ohne Kompressor strömt das Gas nur in die Flaschen, solange der Druck im Generator höher ist; die Reaktion endet also, wenn sich der Druck des Generators dem der Flaschen angleicht. Was im Generator bleibt - das Gas über der Lösung und das darin gelöste CO2 -, geht beim Entlüften in die Luft. Der große Unterschied zwischen dem Volumen des Generators und dem der Flaschen hilft dabei nicht: Wie viel Gas bleibt, hängt nur davon ab, wie voll die Flaschen schon sind.",
          "Für die Station in der Zeichnung oben - drei 5-l-Generatoren zu 75 % und vier 50-l-Flaschen bis 25 bar - bringt die erste Sitzung ~91 % des Gases in die Flaschen, die letzte ~55 %; von leer bis voll braucht es etwa 12 Sitzungen. Das übliche 25-bar-Rezept ist hier fast nutzlos: Je näher die Flaschen an 25 bar kommen, desto weniger Gas strömt noch über, und es bräuchte über hundert Sitzungen. Randvolles Befüllen ist keine kleine Verbesserung, sondern die Bedingung, unter der die Station funktioniert.",
        ],
        warning: {
          title: "Randvoll nur in der Station",
          points: [
            "Ein zu 70-80 % befüllter Generator würde für sich einen Druck aufbauen, der seine Auslegung um ein Vielfaches übersteigt. Sicher machen ihn nur der offene Weg des Gases in die Flaschen und die Sicherheitsventile.",
            "Ventil 2 ist offen, bevor der Kopf des befüllten Generators geschlossen wird, und bleibt offen, bis die Reaktion vorbei ist. Lassen Sie einen befüllten Generator nie vom System getrennt geschlossen.",
            "Prüfen Sie vor jeder Sitzung das Sicherheitsventil im Kopf des Generators - nach der Anleitung des Herstellers: sauber, ohne eingetrocknetes Citrat, frei beweglich. Es ist der letzte Schutz, wenn der Weg in die Flaschen versperrt ist.",
            "Verwenden Sie einen randvoll befüllten Generator nie außerhalb der Station - dort nur nach dem Rezept des Herstellers.",
          ],
        },
      },
      {
        title: "Betrieb der Station",
        steps: [
          "Vorbereitung: Die Ventile 2 der Generatoren geschlossen, die Ventile 3 offen - in den Generatoren herrscht Atmosphärendruck. Das Sicherheitsventil im Kopf jedes Generators ist geprüft.",
          "Befüllen: Natron und Zitronensäure in den Generator (trocken reagieren sie nicht), bis 70-80 % des Volumens zusammen mit dem Wasser, das zuletzt hineinkommt.",
          "Start: Ventil 3 schließen, Ventil 2 öffnen, sofort den Kopf fest aufschrauben. Ab der ersten Sekunde geht das Gas in die Leitung - der Generator steht nie für sich geschlossen.",
          "Reaktion: Das Manometer 13 steigt; sobald sein Druck über dem der Flaschen liegt (Manometer 15), geht das Gas über das Rückschlagventil 14 in den Speicher. Die Reaktion nimmt Wärme auf, der Generator kühlt ab - in einem warmen Raum läuft sie schneller. Vorbei ist sie, wenn der Druck 13 nicht mehr steigt und 15 erreicht.",
          "Entlüften: Ventil 2 schließen, Ventil 3 öffnen - das im Generator verbliebene Gas entweicht; besser einen Schlauch von Ventil 3 in eine Lüftung oder ins Freie führen.",
          "Pflege des Generators: Die Natriumcitratlösung ist unbedenklich und kommt in den Abfluss; der Generator wird ausgespült, Dichtungen und Sicherheitsventil werden geprüft.",
          "Feuchtigkeitsabscheider: Mit Ventil 9 die gesammelte Flüssigkeit ablassen - langsam, in ein Gefäß, denn der Erzeugerkreis steht unter Druck und die Flüssigkeit kommt mit Gas heraus.",
          "Filter 12 und Trockenmittel werden ersetzt oder regeneriert, wenn sie gesättigt sind.",
          "Umfüllen aus der Flasche 17 (bei Bedarf): Druckminderer 18 auf 25 bar, das Flaschenventil langsam öffnen; erreicht das Manometer 15 die 25 bar, strömt kein Gas mehr - Flaschenventil schließen, Flasche abnehmen.",
        ],
      },
      {
        title: "Was die Station bringt",
        text: ["Die Station verlangt keine großen Investitionen, löst aber eine ganze Reihe von Problemen der CO2-Anlagen auf einmal:"],
        points: [
          "Einen Gasvorrat für Monate und für ein Jahr: Er wächst mit der Zahl der Flaschen.",
          "Das Gas entsteht portionsweise, befüllt wird, wann es passt - mehrere Sitzungen hintereinander, nicht nach fremdem Takt.",
          "Mehr Generatoren - weniger Sitzungen: Eine Sitzung füllt die ganze Gruppe.",
          "Eine zweite Gasquelle: Eine Flüssig-CO2-Flasche füllt den Speicher in einem Zug, ohne Generatorsitzungen.",
          "Nachfüllen ohne Stillstand: Die CO2-Versorgung pausiert nie, auch nicht, wenn die Generatoren erschöpft sind und der Besitzer noch nicht nachgefüllt hat.",
          "Trockenes Gas nach dem dreistufigen Feuchtigkeitsabscheider: Flaschen, Druckminderer und Ventil werden geschont.",
          "Der Speicherdruck liegt bei 25 bar, weniger als die Hälfte der 57 bar einer Flüssig-CO2-Flasche.",
          "Der Vorrat ist immer sichtbar: Der Gasdruck in den Flaschen zeigt direkt, wie viel CO2 übrig ist.",
          "Günstig: 750 g CO2 in den Flaschen brauchen etwa 2 kg Natron und 2 kg Säure - ein paar Euro.",
          "Eine Station versorgt eine große Anlage aus mehreren Becken oder ein starkes Pflanzenaquarium.",
        ],
      },
      {
        title: "Die Teile wählen",
        text: [
          "Der Generator. Haben Sie schon einen Stahlgenerator, ist die Station für ihn nur ein Upgrade. Wenn nicht, gibt es reichlich Auswahl; mehr Volumen liefert mehr CO2 pro Sitzung. Am wichtigsten ist der Auslegungsdruck des Generators: Von ihm hängen die Einstellung des Sicherheitsventils 11 und der Arbeitsdruck des ganzen Systems ab.",
          "Die Flaschen. Denken Sie an die Gefahr und die Sicherheitsreserve: Nötig ist eine nahtlose Hochdruckflasche - für flüssiges CO2 oder eine andere, ausgelegt für einen Druck weit über dem des Systems. Eine interessante Wahl sind Methanflaschen (CNG) aus Fahrzeuggasanlagen. Sie sind für 200 bar Arbeitsdruck ausgelegt (Prüfdruck meist 300 bar), eine achtfache Reserve für 25 bar; sie sind groß - 40-100 l; für Fahrzeuge gebaut und daher robust; und gehören zu den günstigsten Hochdruckflaschen auf dem Gebrauchtmarkt - eine 50-l-Flasche gibt es in der Ukraine für 20-25 Euro.",
          "Aber ehrlich zu den CNG-Flaschen. Eine Flasche ist für ein bestimmtes Gas zugelassen, und die Nutzung für CO2 liegt außerhalb dieser Zulassung, auf eigenes Risiko. Lebensdauer und Datum der wiederkehrenden Prüfung sind eingeschlagen - eine abgelaufene darf nicht verwendet werden. Eine gebrauchte Flasche mit unbekannter Geschichte sollte man innen prüfen: Feuchtes Gas und Dienstjahre hinterlassen Korrosion. Das Ventilgewinde von CNG-Flaschen ist anders, ein Adapter ist nötig.",
        ],
      },
      {
        title: "Montage",
        points: [
          "Alles vor Ventil 16 steht unter vollem Druck: Rohre, Verbindungen, Behälter und Manometer sind mindestens für die Einstellung von Ventil 11 ausgelegt, mit Reserve. Stahl-, Kupfer- oder Edelstahlrohre mit Klemmringverschraubungen oder Hochdruckschläuche; die gewöhnlichen Silikon- und PE-Schläuche des Beckens erst nach dem Druckminderer.",
          "Kegelige Gewinde werden mit PTFE-Band oder anaerobem Dichtmittel abgedichtet; nach der Montage wird das System bei Arbeitsdruck mit Seifenlösung geprüft - jede Verbindung.",
          "Der Feuchtigkeitsabscheider 8 sitzt am tiefsten Punkt der Leitung, die Kanäle 7 und 10 senkrecht, damit die Flüssigkeit nach unten läuft, statt mit dem Gas weiterzuwandern.",
          "Die Flaschen stehen aufrecht, mit Ketten oder Schellen gegen Umfallen gesichert, fern von Heizkörpern, Öfen und Sonne.",
          "Die Auslässe der Sicherheitsventile zeigen dorthin, wo Gas und Schaum niemandem schaden - am besten ins Freie.",
          "Aufgestellt wird die Station in einem belüfteten Raum, nicht im Wohnzimmer und nicht in einem Keller ohne Lüftung.",
          "Unter etwa -10 °C beginnt CO2 bei 25 bar zu verflüssigen: In einer unbeheizten Garage im Winter ist das nicht gefährlich, doch Druck und Vorrat lesen sich dann anders.",
        ],
      },
      {
        title: "Sicherheit",
        warning: {
          title: "Vor dem ersten Start und jedes Mal",
          points: [
            "CO2 ist schwerer als Luft und geruchlos. 10 kg Vorrat sind etwa 5 m³ Gas: In einem kleinen Raum ergibt ein vollständiges Leck eine Konzentration, die binnen Minuten das Bewusstsein raubt. Ein belüfteter Raum - und besser noch ein CO2-Sensor darin.",
            "Kein Teil des Systems arbeitet über seinem Auslegungsdruck; die Sicherheitsventile - in den Köpfen der Generatoren und Ventil 11 - sind geprüft und auf das schwächste Teil eingestellt.",
            "Ein befüllter Generator steht nie vom System getrennt geschlossen; randvolles Befüllen nur in der Station.",
            "Reagenzdosen über dem Rezept des Generatorherstellers außerhalb der Station sind verboten.",
            "Flaschen mit gültigem Prüfdatum; Verbindungen bei Arbeitsdruck mit Seifenlösung geprüft.",
            "Entlüften und Ablassen des Abscheiders - langsam, mit Schutzbrille, vom Körper weg.",
          ],
        },
      },
      {
        title: "Die Station in Rasbora",
        text: [
          "Ersetzen Sie das Manometer 15 durch einen Drucksensor, und Rasbora zählt den Vorrat genau: Bei einem Gas hängt der Druck direkt mit der Masse zusammen, das System weiß also, wie viele Gramm CO2 übrig sind und für wie viele Tage sie beim realen Verbrauch reichen. Ein Nachfüllen erkennt es selbst - am Drucksprung.",
          "Ein Drucksensor anstelle des Manometers 13 zeigt den Verlauf der Reaktion - wann die Sitzung vorbei ist und die Generatoren entlüftet werden können. Fällt der Druck der Flaschen, während kein CO2 dosiert wird, ist das ein Leck. Eine Erinnerung zum Nachfüllen der Generatoren, wenn sich der Vorrat seiner Grenze nähert, und ein Plan der Sitzungen bis zu vollen Flaschen sind die nächsten Schritte. Der Rest ist die CO2-Anlage des Beckens, eigens beschrieben: Druckminderer, Ventil, Blasenzähler, Reaktor und pH-Steuerung.",
        ],
        demo: [{ label: "Die CO2-Anlage live: Planted Aquascape", target: "aquarium" }],
        links: [
          { label: "Ein Aquarium, das ein Jahr allein läuft", page: "autonomy" },
        ],
      },
      {
        title: "Rechner für die CO2-Station",
        text: ["Der Rechner legt die Station für die Flüssig-CO2-Flasche aus, mit der sie verglichen wird: wie viele Speicherflaschen nötig sind, wie viele Sitzungen sie von leer bis voll füllen, wie viel Reagenzien hineingehen und was das kostet. Das Schema unter der Tabelle wird nach dem Ergebnis gezeichnet."],
        calc: "co2-station",
      },
    ],
  },
  es: {
    slug: "co2-generator-station",
    group: "article",
    title: "La estación de generación de CO2: gas para un año sin recargar botellas",
    seoTitle: "Estación de generación de CO2: CO2 para un año",
    short: "Generadores de ácido cítrico y bicarbonato que llenan un grupo de botellas: CO2 para un año, recargas cuando convenga y nunca un corte en el suministro, con el plano, las reglas de seguridad y una calculadora.",
    lead: "Un generador de CO2 corriente basta para un acuario pequeño, pero un acuario plantado grande lo vacía en una o dos semanas. La estación saca la reserva de gas del generador a botellas aparte: los generadores solo producen el gas y las botellas lo guardan, para meses y para un año.",
    sections: [
      {
        title: "El CO2 líquido es la referencia",
        text: [
          "Si hay cerca una recarga de botellas de alta presión, no existe mejor fuente de CO2 para un acuario plantado: una botella de CO2 líquido a la medida del acuario y sus plantas da meses de suministro estable. Una botella de repuesto elimina la última molestia: nadie tiene que correr a recargar el mismo día que se acaba el gas.",
          "¿Y si no hay recarga cerca? Los acuaristas suelen seguir el mismo camino: botellas de plástico con levadura, luego pastillas y, al final, generadores de acero de presión media con ácido cítrico y bicarbonato; el mercado está lleno de ellos y en la práctica son una solución digna. Todo esto funciona. Pero en acuarios pequeños, sin plantación densa y activa.",
        ],
      },
      {
        title: "Las recargas se acumulan",
        figure: { pic: "aq-station-worried", alt: "El dueño del acuario mira el generador de CO2 de acero y se rasca la nuca; al lado, un calendario con los días de recarga tachados", layout: "full" },
        text: [
          "Quien tiene un acuario mediano o grande se sabe los problemas de memoria. El gas se acaba rápido: aunque una carga del generador dure dos semanas, que a primera vista no está mal, son 26 recargas al año, 130 en cinco años de acuario plantado y 260 en diez. Cifras muy distintas.",
        ],
      },
      {
        title: "El acuario decae",
        figure: { pic: "aq-tank-neglected", alt: "Un acuario plantado abandonado: agua verde y turbia, plantas mustias y algas; el generador con el tubo desconectado y el dueño desentendiéndose", layout: "full" },
        text: [
          "Luego todo sigue el camino de siempre. Hay cosas más importantes que hacer, así que aparecen pausas entre recargas, después las recargas cesan del todo y el acuario plantado queda a su suerte, es decir, decae. La historia habitual de la mayoría de los acuaristas con CO2.",
        ],
      },
      {
        title: "Lo que se suele probar",
        text: ["Casi todos buscan cómo alargar una carga. Los caminos habituales:"],
        points: [
          "Un generador más grande. El mercado ofrece de 1 a 5,5 l aproximadamente; la duración crece con el volumen, pero se topa con el mayor generador a la venta.",
          "Más presión con más reactivos. Un experimento peligroso: el generador está hecho para su presión, y superarla puede acabar de forma fatal.",
          "Varios generadores juntos. Poco común: el resultado queda limitado por su número y crece de forma ineficiente, cada uno se recarga por separado.",
          "Otros recipientes más grandes no pensados para esto. Muy peligroso: la energía del gas a presión en un recipiente grande, si revienta, es una explosión.",
          "Menos CO2. Con el resultado conocido: no habrá un acuario plantado potente.",
        ],
      },
      {
        title: "Cómo funciona un generador",
        chart: "co2-volume",
        text: [
          "En el generador se ponen bicarbonato sódico y ácido cítrico, y agua encima. El ácido le quita el CO2 al bicarbonato: una molécula de ácido y tres de bicarbonato dan tres moléculas de CO2, citrato de sodio y agua. El ácido cítrico alimentario (E330) suele ser monohidrato; se usa alrededor de un 15 % más de ácido del que pide la ecuación: bajo presión el CO2 disuelto hace retroceder en parte la reacción y, sin ese exceso, un 10-15 % del bicarbonato nunca soltaría su gas.",
          "Un generador por sí solo debe guardar el gas dentro de sí. Para que la reacción termine a 25 bar, cada litro de generador lleva unos 80 g de bicarbonato, 80 g de ácido y un cuarto de litro de agua, solo ~40 % del volumen en total; el resto es el espacio vacío donde se junta el gas. Ese litro da unos 43 g de CO2.",
          "En comparación, un litro de botella de CO2 líquido guarda unos 750 g. Para dar lo mismo, un generador necesitaría 17-18 l. La razón es la densidad: el CO2 líquido a 20 °C pesa unos 0,77 kg por litro, el gas a 25 bar solo ~0,055 kg, y ~40 % del generador lo ocupan los reactivos y la disolución.",
        ],
      },
      {
        title: "Por qué no un generador más grande",
        text: ["La primera idea es un generador más grande. Pero justo eso es lo más peligroso: la energía del gas comprimido crece con el volumen del recipiente, y un recipiente casero o no pensado para esto se convierte en una bomba."],
        warning: {
          title: "Recipientes a presión",
          points: [
            "Todo recipiente a presión tiene su certificado y su marcado: la presión máxima admisible, la presión de prueba, la fecha de la prueba. Un recipiente sin ellos no es para presión.",
            "Al fabricarse, un recipiente se prueba a una presión superior a la de trabajo (normalmente alrededor de vez y media); las botellas de gas se reinspeccionan periódicamente, la próxima fecha va grabada en la botella, y una botella vencida no se usa.",
            "Una válvula de seguridad se tara no más alta que la presión máxima admisible de la parte más débil del sistema; según la directiva de la UE, un pico momentáneo no puede superar el 10 % de esa presión.",
            "En la UE estos requisitos los fija la Directiva 2014/68/UE de equipos a presión; en Ucrania, el Reglamento Técnico de equipos a presión (resolución del Consejo de Ministros n.º 27 del 16 de enero de 2019).",
            "Los recipientes caseros y no certificados, una presión por encima de su diseño y una dosis de reactivos por encima de las instrucciones del fabricante son mortales. Lea el manual y las características de cada aparato antes de empezar.",
          ],
        },
      },
      {
        title: "Sacar el gas del generador",
        figure: scheme("Plano de la estación de generación de CO2: el generador, el secado del gas, las válvulas de seguridad, los manómetros y las botellas de almacenamiento, posiciones 1 a 16", "La estación de generación de CO2. Autor: Anatolii Semochko", [
          "Generador de CO2",
          "Válvula de corte del generador",
          "Válvula de purga del generador",
          "Válvula antirretorno del generador",
          "Botella de almacenamiento de CO2",
          "Válvula de corte de la botella",
          "Canal descendente",
          "Colector de humedad",
          "Válvula de vaciado del colector",
          "Canal ascendente",
          "Válvula de seguridad del circuito de generación",
          "Filtro separador",
          "Manómetro del circuito de generación",
          "Válvula antirretorno del circuito de generación",
          "Manómetro de las botellas",
          "Válvula de salida a los consumidores",
        ]),
        text: [
          "¿Cuál es el problema en realidad? Un generador hace dos trabajos distintos: produce el gas y lo guarda. La reserva está limitada por su volumen, y más volumen arrastra todo el diseño: paredes más gruesas, más presión, más peligro.",
          "Así que hay que separar los trabajos. Los generadores solo producen el gas; lo guardan botellas de alta presión aparte, con un gran margen de resistencia. Entre ellos va una línea que seca el gas, protege el sistema de la sobrepresión y no deja que el gas vuelva atrás.",
        ],
      },
      {
        title: "Los generadores",
        text: [
          "El generador 1 es un generador de CO2 de acero de presión media del mercado. Su cabezal siempre lleva una válvula de seguridad integrada, calculada para ese mismo generador, y un manómetro. Puede haber varios generadores: cuantos más en el grupo, más gas da una sesión de recarga.",
          "La válvula de corte 2 une el generador al sistema; en funcionamiento está abierta. La válvula de purga 3 está cerrada en funcionamiento: con ella se iguala la presión del generador con la atmosférica antes de abrirlo tras la reacción. La válvula antirretorno 4 no deja que el gas vuelva al generador: cuando se purga o recarga un generador del grupo, los demás y las botellas no se vacían por él. Con un solo generador la válvula 4 es opcional, pero con ella es más seguro.",
        ],
      },
      {
        title: "El secado del gas",
        text: [
          "El gas tras la reacción sale húmedo y puede llevar espuma con la disolución de citrato, por eso el separador de humedad aquí tiene tres etapas: el canal descendente 7, el canal ascendente 10 y el filtro separador 12; cada etapa atrapa lo que dejó pasar la anterior. El canal descendente 7 lo lleva hacia abajo: parte de la humedad y la espuma se condensa en las paredes y baja al colector de humedad 8. Luego el gas sube por el canal ascendente 10, y lo que se coló por el descendente se deposita en sus paredes y también baja al colector.",
          "El colector de humedad 8 es un vaso a la presión completa del sistema. Los vasos transparentes de policarbonato de los filtros neumáticos corrientes aguantan unos 10 bar, los metálicos a menudo 16-17 bar: ninguno sirve aquí. Hace falta una carcasa de alta presión certificada al menos para el tarado de la válvula de seguridad 11, o un tramo corto de tubo de acero de pared gruesa con tapón. La transparencia es cómoda, pero solo como mirilla calculada para esta presión. La válvula 9 vacía el líquido recogido entre sesiones; en funcionamiento está cerrada.",
          "La tercera etapa, el filtro separador 12, retiene la humedad y las gotas finas que pasaron ambos canales: un filtro coalescente o un cartucho de desecante (gel de sílice) en una carcasa para la presión del sistema. El secado no es un detalle: el CO2 húmedo forma ácido carbónico, que corroe el acero de las botellas por dentro, mientras que el gas seco no daña el acero. Además, el gas seco cuida el regulador y la electroválvula del sistema de CO2 del acuario.",
        ],
      },
      {
        title: "Protección y manómetros",
        text: [
          "La válvula de seguridad 11 protege todo el circuito de generación, y los generadores mientras sus válvulas 2 están abiertas, de una presión superior a la admisible. Se tara no más alta que la presión máxima admisible de la parte más débil, normalmente el generador, y la presión de trabajo del sistema se mantiene un 10 % por debajo del tarado; si no, la válvula empieza a fugar. Por ejemplo, un generador de 30 bar: válvula 11 a unos 27 bar, presión de trabajo hasta 25 bar.",
          "El manómetro 13 muestra la presión del circuito de generación: cómo va la reacción y cuándo termina. La válvula antirretorno 14 no deja que el gas de las botellas vuelva al circuito de generación: cuando se purgan los generadores, la reserva sigue en las botellas. El manómetro 15 muestra la presión de las botellas, es decir, cuánto gas hay en reserva. La escala de los manómetros ronda vez y media o dos veces la presión de trabajo, por ejemplo 0-40 bar.",
        ],
      },
      {
        title: "El almacenamiento",
        text: [
          "Las botellas 5 guardan el gas. Pueden ser tantas como se quiera: la reserva crece con cada botella, y esa es la gran fuerza de la estación. La válvula de corte 6 de cada botella es para el mantenimiento; en funcionamiento está abierta. La válvula 16 entrega el gas a los consumidores: al regulador del sistema de CO2 de uno o varios acuarios.",
          "En las botellas hay gas, no líquido: su presión baja de forma regular con cada gramo gastado. Es cómodo, porque el manómetro 15 siempre muestra cuánto queda, pero también significa que la presión de entrada del regulador baja de 25 a 2 bar a lo largo de un año. Un regulador de una etapa desplaza entonces su salida, así que es mejor uno de dos etapas.",
          "Una botella de 50 l a 25 bar da unos 2,5 kg de CO2 hasta los 2 bar residuales. Cuatro de ellas, unos 10 kg, lo mismo que una botella de CO2 líquido de 13 l. Los aficionados cuentan que 6,8 kg abastecen un acuario plantado mediano durante ocho o nueve meses, así que cuatro botellas son cerca de un año.",
        ],
      },
      {
        title: "La estación ampliada",
        figure: extended("Plano de la estación ampliada: tres generadores, cuatro botellas de almacenamiento y el llenado desde una botella de CO2 líquido, posiciones 1 a 21", "La estación ampliada: las posiciones 1-4 y 6 se repiten en cada generador y cada botella, 1-16 como en el plano de arriba; el llenado desde una botella, 17-21. Autor: Anatolii Semochko", ["Botella de CO2 líquido", "Regulador con ajuste de baja presión", "Manómetro de alta presión (botella 17)", "Manómetro de baja presión (tras el regulador)", "Válvula antirretorno del llenado"]),
        text: [
          "La estación crece sin rehacerla: el esquema es el mismo y las posiciones solo se repiten. Cada generador del grupo tiene sus propias válvulas 2 y 3 y su antirretorno 4 y se une al circuito de generación común; cada botella, su válvula 6 en la línea común del almacenamiento. Más botellas, más reserva; más generadores o más grandes, menos sesiones hasta llenar las botellas. Cuánto de cada cosa necesita su acuario lo calcula la calculadora al final de la página.",
          "La estación ampliada admite también una segunda fuente de gas: la botella de CO2 líquido 17. Se une al circuito de generación a través del regulador 18, en el mismo punto al que llega el gas de los generadores, así que su gas pasa luego por el secado y por la válvula antirretorno 14 y llega a las botellas 5. El manómetro 19 muestra la presión de la botella 17; el 20, la presión tras el regulador, y la válvula antirretorno 21 impide que el gas de la estación vuelva atrás cuando se desconecta la botella 17.",
          "El regulador 18 se ajusta a la presión de trabajo del sistema: 25 bar. El gas pasa hasta que las botellas 5 alcanzan esa presión; entonces el regulador se cierra solo y la estación deja de admitir gas, así que nadie tiene que vigilar el llenado. Hay un límite: el gas sale de la botella 17 solo mientras su presión supera los 25 bar. Mientras queda líquido, la presión se mantiene en unos 57 bar (a 20 °C); cuando el líquido se acaba, la presión baja y el gas por debajo de 25 bar se queda en la botella 17: unos 0,7 kg en una botella de 10 kg.",
          "¿Para qué, si los generadores ya dan gas para un año? Si la recarga queda lejos pero se puede llegar unas cuantas veces al año, una botella 17 llena el almacenamiento rápido y sin una sola sesión de generadores: 10 kg de CO2 líquido llenan casi por completo cuatro botellas vacías de 50 l. Una botella prestada o de intercambio puede devolverse justo después del trasvase. Los generadores y la botella 17 se combinan como se quiera: el almacenamiento admite el gas de ambos por igual.",
        ],
        warning: {
          title: "Llenar desde una botella",
          points: [
            "El regulador 18 es para CO2 y soporta en la entrada la presión plena de la botella (57 bar a 20 °C, más con calor), con una salida ajustable hasta 25 bar. Nunca conecte la botella 17 a la estación sin regulador.",
            "Si el regulador falla y deja pasar la presión plena de la botella, protege el sistema la válvula de seguridad 11: en la estación ampliada es igual de obligatoria.",
            "La botella 17 va de pie, con la válvula arriba: el regulador debe recibir gas, no líquido.",
            "Abra la válvula de la botella despacio. El gas, al expandirse, enfría el regulador, así que un llenado grande conviene hacerlo con pausas.",
          ],
        },
      },
      {
        title: "Llenar el generador hasta arriba",
        text: [
          "Un generador por sí solo se llena de reactivos solo al ~40 %, porque el resto de su volumen es el almacén del gas. En la estación el gas va a las botellas a medida que se forma, así que el generador puede llenarse casi del todo, al 70-80 % de su volumen, dejando arriba sitio para la espuma. Al 75 %, un generador de 5 l lleva unos 0,72 kg de bicarbonato, 0,69 kg de ácido y 2,2 l de agua y da unos 375 g de CO2 en lugar de ~215 g con la receta habitual. Cada carga da casi el doble de gas.",
          "Sin compresor, el gas pasa a las botellas solo mientras la presión del generador es mayor, así que la reacción termina cuando la presión del generador se iguala con la de las botellas. Lo que queda en el generador, el gas sobre la disolución y el CO2 disuelto en ella, sale al aire al purgarlo. La gran diferencia entre el volumen del generador y el de las botellas no ayuda aquí: cuánto gas queda depende solo de lo llenas que ya estén las botellas.",
          "En la estación del plano de arriba, tres generadores de 5 l al 75 % y cuatro botellas de 50 l hasta 25 bar, la primera sesión lleva ~91 % del gas a las botellas y la última ~55 %; de vacío a lleno hacen falta unas 12 sesiones. La receta habitual «para 25 bar» es casi inútil aquí: cuanto más se acercan las botellas a 25 bar, menos gas llega a pasar, y harían falta más de cien sesiones. Llenar hasta arriba no es una pequeña mejora, sino la condición para que la estación funcione.",
        ],
        warning: {
          title: "Hasta arriba solo en la estación",
          points: [
            "Un generador lleno al 70-80 % alcanzaría por sí solo una presión varias veces superior a la de su diseño. Solo el camino abierto del gas a las botellas y las válvulas de seguridad lo hacen seguro.",
            "La válvula 2 se abre antes de cerrar el cabezal del generador cargado y sigue abierta hasta que termina la reacción. Nunca deje un generador cargado cerrado aparte del sistema.",
            "Antes de cada sesión revise la válvula de seguridad del cabezal del generador, según el manual del fabricante: limpia, sin citrato seco, moviéndose libremente. Es la última protección si se bloquea el camino a las botellas.",
            "Nunca use un generador lleno hasta arriba fuera de la estación; allí, solo con la receta del fabricante.",
          ],
        },
      },
      {
        title: "Cómo se opera la estación",
        steps: [
          "Preparación: las válvulas 2 de los generadores cerradas, las válvulas 3 abiertas; en los generadores hay presión atmosférica. La válvula de seguridad del cabezal de cada generador, revisada.",
          "Carga: bicarbonato y ácido cítrico en el generador (secos no reaccionan), hasta el 70-80 % del volumen junto con el agua, que se añade la última.",
          "Arranque: cerrar la válvula 3, abrir la válvula 2 y enroscar el cabezal con firmeza enseguida. Desde el primer segundo el gas va a la línea: el generador nunca queda cerrado por su cuenta.",
          "Reacción: el manómetro 13 sube; cuando su presión supera la de las botellas (manómetro 15), el gas pasa al almacenamiento por la válvula antirretorno 14. La reacción absorbe calor y el generador se enfría; en una sala cálida va más rápido. Termina cuando la presión 13 deja de subir y se iguala con la 15.",
          "Purga: cerrar la válvula 2, abrir la válvula 3; el gas que queda en el generador sale fuera. Mejor llevar una manguera desde la válvula 3 a una ventilación o por la ventana.",
          "Cuidado del generador: la disolución de citrato de sodio es inocua y va al desagüe; el generador se enjuaga y se revisan sus juntas y su válvula de seguridad.",
          "Colector de humedad: vaciar el líquido recogido con la válvula 9, despacio y en un recipiente, porque el circuito de generación está a presión y el líquido sale con gas.",
          "El filtro 12 y el desecante se cambian o se regeneran cuando se saturan.",
          "Llenado desde la botella 17 (cuando haga falta): el regulador 18 a 25 bar y la válvula de la botella abierta despacio; cuando el manómetro 15 llega a 25 bar, el gas deja de pasar: cerrar la válvula de la botella y desconectarla.",
        ],
      },
      {
        title: "Lo que da la estación",
        text: ["La estación no exige una gran inversión, pero resuelve de una vez toda una serie de problemas de los sistemas de CO2:"],
        points: [
          "Una reserva de gas para meses y para un año: crece con el número de botellas.",
          "El gas se produce por partes, y se recarga cuando convenga: varias sesiones seguidas, no al ritmo de otro.",
          "Más generadores, menos sesiones: una sesión recarga todo el grupo.",
          "Una segunda fuente de gas: una botella de CO2 líquido llena el almacenamiento de una vez, sin sesiones de generadores.",
          "Recargar sin parar: el suministro de CO2 nunca se detiene, aunque los generadores se hayan agotado y el dueño aún no los haya recargado.",
          "Gas seco tras el separador de humedad de tres etapas: se cuidan las botellas, el regulador y la válvula.",
          "La presión del almacenamiento es de 25 bar, menos de la mitad de los 57 bar de una botella de CO2 líquido.",
          "La reserva siempre se ve: la presión del gas en las botellas muestra directamente cuánto CO2 queda.",
          "Barato: 750 g de CO2 en las botellas llevan unos 2 kg de bicarbonato y 2 kg de ácido, unos pocos euros.",
          "Una estación alimenta una instalación grande de varios acuarios o un acuario plantado potente.",
        ],
      },
      {
        title: "Elegir las piezas",
        text: [
          "El generador. Si ya tiene un generador de acero, la estación es solo una mejora para él. Si no, el mercado ofrece muchos; más volumen da más CO2 por sesión. Lo más importante es la presión de diseño del generador: de ella dependen el tarado de la válvula de seguridad 11 y la presión de trabajo de todo el sistema.",
          "Las botellas. Recuerde el peligro y el margen de resistencia: hace falta una botella de alta presión sin soldadura, de CO2 líquido u otra calculada para una presión muy superior a la del sistema. Una opción interesante son las botellas de metano (GNC) de los sistemas de gas de los vehículos. Están calculadas para 200 bar de trabajo (la prueba suele ser de 300 bar), un margen de ocho veces para 25 bar; son grandes, de 40-100 l; están hechas para vehículos y por eso son robustas; y figuran entre las botellas de alta presión más baratas del mercado de segunda mano: una de 50 l se encuentra en Ucrania por 20-25 euros.",
          "Pero con honestidad sobre las botellas de GNC. Una botella está certificada para un gas concreto, y usarla para CO2 queda fuera de su certificación, bajo su propio riesgo. Su vida útil y la fecha de reinspección van grabadas en ella: una vencida no se puede usar. Una botella de segunda mano de historia desconocida conviene revisarla por dentro: el gas húmedo y los años de servicio dejan corrosión. La rosca de la válvula de las botellas de GNC es distinta, así que hace falta un adaptador.",
        ],
      },
      {
        title: "Montaje",
        points: [
          "Todo lo que hay antes de la válvula 16 está a plena presión: tubos, racores, vasos y manómetros calculados al menos para el tarado de la válvula 11, con margen. Tubo de acero, cobre o inoxidable con racores de compresión, o mangueras de alta presión; los tubos corrientes de silicona y polietileno del acuario, solo después del regulador.",
          "Las roscas cónicas se sellan con cinta de PTFE o un sellador anaeróbico; tras el montaje el sistema se comprueba a la presión de trabajo con agua jabonosa, cada unión.",
          "El colector de humedad 8 en el punto más bajo de la línea, los canales 7 y 10 verticales, para que el líquido baje en vez de seguir con el gas.",
          "Las botellas en vertical, sujetas con cadenas o abrazaderas contra caídas, lejos de radiadores, estufas y el sol.",
          "Las salidas de las válvulas de seguridad apuntan donde el gas y la espuma no dañen a nadie, mejor al exterior.",
          "La estación va en un local ventilado, no en una habitación de estar ni en un sótano sin ventilación.",
          "Por debajo de unos -10 °C el CO2 a 25 bar empieza a licuarse: en un garaje sin calefacción en invierno no es peligroso, pero la presión y la reserva se leen de otra manera.",
        ],
      },
      {
        title: "Seguridad",
        warning: {
          title: "Antes del primer arranque y siempre",
          points: [
            "El CO2 pesa más que el aire y no huele. 10 kg de reserva son unos 5 m³ de gas: en un local pequeño, una fuga completa da una concentración que hace perder el conocimiento en minutos. Un local ventilado y, mejor aún, un sensor de CO2 en él.",
            "Ninguna parte del sistema trabaja por encima de su presión de diseño; las válvulas de seguridad, en los cabezales de los generadores y la válvula 11, están revisadas y taradas para la parte más débil.",
            "Un generador cargado nunca queda cerrado aparte del sistema; llenar hasta arriba, solo en la estación.",
            "Dosis de reactivos por encima de la receta del fabricante fuera de la estación: prohibidas.",
            "Botellas con la fecha de reinspección vigente; uniones comprobadas con agua jabonosa a la presión de trabajo.",
            "Purgar y vaciar el colector: despacio, con gafas, apuntando lejos de uno.",
          ],
        },
      },
      {
        title: "La estación en Rasbora",
        text: [
          "Sustituya el manómetro 15 por un sensor de presión, y Rasbora cuenta la reserva con precisión: en un gas, la presión está ligada directamente a la masa, así que el sistema sabe cuántos gramos de CO2 quedan y cuántos días duran con el consumo real. Reconoce una recarga por sí solo, por el salto de presión.",
          "Un sensor de presión en lugar del manómetro 13 muestra el avance de la reacción: cuándo termina la sesión y pueden purgarse los generadores. Que la presión de las botellas baje sin dosificar CO2 es señal de fuga. Un aviso para recargar los generadores cuando la reserva se acerca a su límite y un plan de sesiones hasta llenar las botellas son los próximos pasos. El resto es el sistema de CO2 del acuario, descrito aparte: el regulador, la válvula, el cuentaburbujas, el reactor y el control por pH.",
        ],
        demo: [{ label: "El sistema de CO2 en vivo: Planted Aquascape", target: "aquarium" }],
        links: [
          { label: "Un acuario que funciona solo durante un año", page: "autonomy" },
        ],
      },
      {
        title: "Calculadora de la estación de CO2",
        text: ["La calculadora dimensiona la estación para la botella de CO2 líquido con la que se compara: cuántas botellas de almacenamiento hacen falta, cuántas sesiones las llenan de vacío a lleno, cuántos reactivos se usan y cuánto cuestan. El esquema bajo la tabla se dibuja según el resultado."],
        calc: "co2-station",
      },
    ],
  },
};
