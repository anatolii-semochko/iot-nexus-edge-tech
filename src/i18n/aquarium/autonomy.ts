// "An aquarium that runs itself for a year" (/solutions/aquarium/autonomy/; the user, 2026-12-11): the main
// page's #autonomy block grown into an article in the light of the system article - every reserve on the
// scheme, how each is counted in days, what wears out, the remote watch, the food, the safe failure.
// uk / de / es written as originals. Pictures: the 3D render of the system, parts of the scheme
// (aq-autonomy-*), the site's islands.
import type { AqDirection } from "./types";

export const AUTONOMY: Record<"en" | "uk" | "de" | "es", AqDirection> = {
  en: {
    slug: "autonomy",
    group: "article",
    title: "An aquarium that runs itself for a year",
    seoTitle: "A year of aquarium autonomy: reserves and safety",
    short: "What a planted tank needs to go a year without routine: reserves sized for it, each one counted in days, what wears out on its own, and a system that fails safely.",
    lead: "The goal is a high-tech planted tank whose owner only trims the plants and now and then feeds the fish - everything else is automated for a year. Automation alone does not get there: it takes reserves sized for a year and a system that knows how much of each is left, every day.",
    sections: [
      {
        title: "The goal: a year without routine",
        figure: {
          pic: "aq-system-3d",
          alt: "3D view of the automated planted tank: the cabinet with its filters, pump, heater, fertilizer bottles, CO2 and the AI camera",
          caption: "The whole system in one view: everything that keeps the tank going for a year sits in the cabinet under it",
          layout: "full",
        },
        text: [
          "A planted tank has always meant a weekly routine: a bucket of water, a dose of fertilizer, a look at the CO2, a wipe of the glass. The routine is not hard; what makes it hard is that it never stops - a missed week shows in the water, a missed month in the plants.",
          "Automation takes over the routine, but a year is a different measure. A week away tests whether the devices work; a year tests whether they have enough of everything and whether anyone notices when something runs low or wears out. That is what this article is about: what lasts a year, how it is counted and what the owner is still left with.",
        ],
      },
      {
        title: "Three conditions",
        figure: {
          pic: "autonomy-island-3d",
          alt: "An island with an aquarium, a calendar and reserves - a year of autonomy",
          layout: "side",
        },
        points: [
          "The automation itself - every service does its work on its own: water, filters, heating, CO2, fertilizers, light, aeration.",
          "Reserves sized for a year - or at least for a known number of months: a fertilizer bottle, a CO2 source, a filter cartridge, a UV lamp.",
          "Knowing how much is left - each reserve is measured or counted, and its days left are on the service list next to the cleanings and calibrations. A reserve nobody counts is only a guess.",
        ],
        text: [
          "The third condition is the one most often missing. A doser with a full bottle works for months - and then stops on a Sunday evening because nobody looked at the bottle. The system turns every reserve into a date: when it runs out and when it is time to order a new one.",
        ],
      },
      {
        title: "Water: a little every day",
        figure: {
          pic: "aq-autonomy-water",
          alt: "Part of the scheme: the fresh water supply, its three filter cartridges, the meter, the valve and the flow sensor, the drain",
          caption: "Fresh water on the scheme: from the supply 16 through the cartridges 18 into the loop at 23; the drain 8",
          layout: "full",
          legend: [7, 8, 16, 17, 18, 19, 20, 21, 22, 23, 25],
        },
        text: [
          "Instead of a weekly bucket - a small change every day. The volume over a week is the same, but the water chemistry stays level instead of jumping every seventh day, and no single change can shock the fish.",
          "The fresh water comes from the mains through three cartridges 18 and is measured three ways: the meter 22 counts the liters, the flow sensor 21 confirms the water really flows, and the valve 19 opens only for a measured dose. The surface intake 7 keeps the level: everything that comes in above it leaves through the drain 8. A leak sensor 25 on the floor stops the water at once.",
          "The water itself is not a reserve - the mains has plenty. The reserve is the cartridges. A 200-liter tank changing 2 % a day passes about 1,500 liters a year through them; each cartridge has its maker's capacity in liters, and the system counts the liters through each one and gives its days left.",
        ],
      },
      {
        title: "Fertilizers: bottles for months",
        figure: {
          pic: "aq-autonomy-fertilizers",
          alt: "Part of the scheme: five fertilizer bottles with level sensors, five dosing pumps and their inlets into the loop",
          caption: "Five bottles 27, five pumps 28, five inlets 29",
          layout: "side",
          legend: [27, 28, 29],
        },
        text: [
          "Each fertilizer has its own bottle 27 with a level sensor and a tube to the bottom, its own dosing pump 28 and its own inlet 29 into the loop. The level is read in milliliters, so the bottle's days left are plain arithmetic: the level divided by the daily dose.",
          "The level is also a check of the dose itself. The pump reports its current, the level reports how much really left the bottle; if the dose ran but the level did not fall, the pump is stuck or the tube is blocked - visible within a day, not when the plants show it.",
          "A year of fertilizers does not have to be one huge bottle. Makers advise using an opened fertilizer within about two years, so bottles for several months are fine; when one is refilled, the system recognizes it by the jump in the level.",
        ],
      },
      {
        title: "CO2: the source counted in days",
        figure: {
          pic: "aq-autonomy-co2",
          alt: "Part of the scheme: the CO2 source, the pressure gauge, the valve, the bubble counter and the CO2 reactor",
          caption: "From the source 33 through the pressure sensor 34, the valve 35 and the bubble counter 37 into the reactor 32",
          layout: "side",
          legend: [31, 32, 33, 34, 35, 36, 37, 38],
        },
        text: [
          "CO2 is the reserve that is hardest to read. A cylinder of liquid CO2 keeps the same pressure - about 57 bar at 20 °C - for as long as any liquid is left, so its pressure gauge tells nothing until the last days. Its days left are counted instead: the bubbles 37 times the hours the valve 35 was open give the gas used.",
          "A medium-pressure generator is the other way round: its pressure falls as the reagents are spent, and the pressure sensor 34 and its trend give the days left directly. Either way a refill is recognized on its own - by the jump in pressure.",
          "How long a reserve lasts depends on the tank and the dose. A liter of a liquid cylinder holds about 750 g of CO2; hobbyists report a 6.8 kg cylinder lasting eight to nine months on a mid-sized planted tank. A year is a matter of choosing the size - and of knowing the date in advance.",
        ],
        links: [{ label: "CO2 for the planted tank: sources, dosing, dissolving", page: "co2-system" }],
      },
      {
        title: "A year of CO2 from a generation station",
        figure: { pic: "co2-station-extended", alt: "The CO2 generation station: three generators, four storage cylinders and a liquid CO2 cylinder for refilling from outside", caption: "The station: the generators make the gas, the cylinders store it; a liquid CO2 cylinder (left) can top them up from outside", layout: "full" },
        text: [
          "Where there is no liquid CO2 refill nearby, a generation station gives a year of gas: citric acid and baking soda generators fill a group of cylinders, and the cylinders store the gas. Four 50 l cylinders at 25 bar hold about 10 kg of CO2 - as much as a 13 l liquid cylinder, and about a year for a mid-sized planted tank.",
          "For a year of autonomy that means three things. The generators are refilled on a few days a year, when it suits you, and the supply never pauses. The cylinders hold gas, not liquid, so their pressure shows directly how much is left - and Nexus Edge counts the reserve's days from a pressure sensor. And the reagents - baking soda and citric acid - are cheap and sold everywhere: a full fill costs a few dozen euros.",
        ],
        links: [{ label: "The CO2 generation station: a year of gas without refilling cylinders", page: "co2-generator-station" }],
      },
      {
        title: "What wears out on its own",
        text: ["Not every reserve is a bottle. Some things simply wear out, and each of them is counted the same way - in hours, liters or days:"],
        points: [
          "The light - the same daily dose in Wh all year, with its seasons; each channel is checked against its measured power, so an ageing LED shows as a number, not as a slowly dimmer tank.",
          "The probes - pH and other electrodes drift; the system reminds of calibrations, compares the probes with manual tests and catches drift before it misleads the control.",
          "The filters - the circulation pump measures how clogged the filter is against its calibrated curve, so a cleaning comes when it is due, not by the calendar.",
          "The UV lamp - its hours are counted; it loses its strength long before it stops shining.",
          "The cartridges, the dosing tubes, the seals - each with its own interval on the service list.",
        ],
      },
      {
        title: "Watching from a distance",
        text: [
          "A year away does not mean a year without a look. The AI camera 48 watches the plants and the fish; scheduled AI reviews compare the pictures with the measurements and describe what changed. Messages arrive grouped by importance, with quiet hours, and the service list shows what is due and in how many days.",
          "So the owner knows the state of the tank from anywhere - and the work it asks for is planned weeks ahead, not discovered on the spot.",
        ],
        demo: [{ label: "The service list live: Planted Aquascape", target: "aquarium" }],
        links: [{ label: "AI camera and nodes: what connects where", page: "camera-and-nodes" }],
      },
      {
        title: "Food",
        text: [
          "Food is still the weak point. Ordinary automatic feeders hold weeks, not a year: dry food over warm water draws moisture, clumps and jams the feeder, and a feeder that has jammed - or one that empties itself at once - is a known danger for the fish. That is why makers advise testing a feeder for days before trusting it.",
          "In Nexus Edge an automatic feeder is a concept that fits the same pattern as everything else: a service with its schedule, a reserve counted in portions, the days left on the service list, and the camera to confirm the food really reached the water. Until then, feeding stays one of the owner's few jobs - and a welcome one.",
        ],
      },
      {
        title: "Built to fail safely",
        figure: {
          pic: "bus-island-3d",
          alt: "An island with the control nodes on one bus - the architecture of the system",
          layout: "side",
        },
        text: ["A year without supervision is a year in which something will fail. The system is built so that a failure stops the harm instead of continuing it:"],
        points: [
          "Every module is a node - an STM32 controller on one CAN bus; one Raspberry Pi-class computer serves the whole tank, or several tanks.",
          "The outputs that can do harm - the fresh water valve, the CO2 valve, the dosing pumps - are only leased for a set time: a lost controller never leaves them open.",
          "A restart brings everything back to a safe state; a dose that was started is never resumed blindly.",
          "Every reading is checked for its range and its age; a broken sensor reports an impossible value, and a stale one hands the control to its fallback mode.",
          "One matrix of safety rules - a low level, an overflow, no flow, low O2, low pH, overheating, a broken sensor - stops, forces or alarms each service.",
        ],
      },
      {
        title: "What remains for the owner",
        points: [
          "Trimming the plants.",
          "Feeding the fish now and then - or refilling the feeder.",
          "The work the service list asks for, when it asks: a cleaning, a cartridge, a refill, a calibration - known in advance, with its date.",
        ],
        text: [
          "That is the whole idea: not a tank without care, but a tank whose care is planned. The scheme of the whole system and the order of its parts are in the overview; each service has its own page.",
        ],
        links: [
          { label: "Every service of the tank", to: "/solutions/aquarium/#directions" },
        ],
      },
    ],
  },
  uk: {
    slug: "autonomy",
    group: "article",
    title: "Акваріум, що рік працює сам",
    seoTitle: "Рік автономного акваріума: запаси, облік, безпека",
    short: "Що потрібно травнику, щоб прожити рік без рутини: запаси потрібного розміру, кожен порахований у днях, те, що зношується саме, і система, яка відмовляє безпечно.",
    lead: "Мета - високотехнологічний травник, власник якого лише підрізає рослини й іноді годує риб, а все інше автоматизовано на рік. Самої автоматики для цього замало: потрібні запаси на рік і система, яка щодня знає, скільки лишилося кожного з них.",
    sections: [
      {
        title: "Мета: рік без рутини",
        figure: {
          pic: "aq-system-3d",
          alt: "3D-вигляд автоматизованого травника: тумба з фільтрами, помпою, нагрівачем, пляшками добрив, CO2 і ШІ-камера",
          caption: "Уся система одним поглядом: усе, що тримає акваріум рік, стоїть у тумбі під ним",
          layout: "full",
        },
        text: [
          "Травник завжди означав щотижневу рутину: відро води, доза добрив, погляд на CO2, протерти скло. Сама рутина нескладна - складно те, що вона ніколи не закінчується: пропущений тиждень видно у воді, пропущений місяць - на рослинах.",
          "Автоматика забирає рутину, але рік - інша міра. Тиждень відсутності перевіряє, чи пристрої працюють; рік перевіряє, чи всього їм вистачить і чи хтось помітить, коли щось закінчується або зношується. Про це стаття: що витримує рік, як це рахують і що все-таки лишається власникові.",
        ],
      },
      {
        title: "Три умови",
        figure: {
          pic: "autonomy-island-3d",
          alt: "Острів з акваріумом, календарем і запасами - рік автономності",
          layout: "side",
        },
        points: [
          "Сама автоматика - кожна служба робить свою роботу сама: вода, фільтри, нагрів, CO2, добрива, світло, аерація.",
          "Запаси на рік - або принаймні на відому кількість місяців: пляшка добрив, джерело CO2, картридж фільтра, лампа УФ.",
          "Знання, скільки лишилося, - кожен запас виміряний або порахований, а його дні стоять у переліку обслуговування поруч із чистками й калібруваннями. Запас, якого ніхто не рахує, - лише здогад.",
        ],
        text: [
          "Найчастіше бракує саме третьої умови. Дозатор із повною пляшкою працює місяцями - а потім зупиняється в неділю ввечері, бо на пляшку ніхто не глянув. Система перетворює кожен запас на дату: коли він закінчиться і коли час замовити новий.",
        ],
      },
      {
        title: "Вода: потроху щодня",
        figure: {
          pic: "aq-autonomy-water",
          alt: "Частина схеми: подача свіжої води, три картриджі фільтра, лічильник, клапан, датчик потоку і злив",
          caption: "Свіжа вода на схемі: від подачі 16 крізь картриджі 18 у контур на вводі 23; злив 8",
          layout: "full",
          legend: [7, 8, 16, 17, 18, 19, 20, 21, 22, 23, 25],
        },
        text: [
          "Замість щотижневого відра - невелика підміна щодня. За тиждень обсяг той самий, але хімія води лишається рівною, а не стрибає кожного сьомого дня, і жодна підміна не стає для риб стресом.",
          "Свіжа вода йде з водогону крізь три картриджі 18 і вимірюється трьома способами: лічильник 22 рахує літри, датчик потоку 21 підтверджує, що вода справді тече, а клапан 19 відкривається лише на відміряну дозу. Рівень тримає поверхневий водозабірник 7: усе, що надійшло понад нього, іде в злив 8. Датчик протікання 25 на підлозі зупиняє воду одразу.",
          "Сама вода - не запас: у водогоні її вдосталь. Запас - це картриджі. 200-літровий акваріум із підміною 2 % на добу пропускає крізь них близько 1 500 літрів на рік; кожен картридж має ресурс у літрах від виробника, і система рахує літри крізь кожен і показує, скільки днів йому лишилося.",
        ],
      },
      {
        title: "Добрива: пляшки на місяці",
        figure: {
          pic: "aq-autonomy-fertilizers",
          alt: "Частина схеми: п'ять пляшок добрив із датчиками рівня, п'ять помп-дозаторів і їхні вводи в контур",
          caption: "П'ять пляшок 27, п'ять помп 28, п'ять вводів 29",
          layout: "side",
          legend: [27, 28, 29],
        },
        text: [
          "Кожне добриво має свою пляшку 27 з датчиком рівня і трубкою до дна, свою помпу-дозатор 28 і свій ввід 29 у контур. Рівень читається в мілілітрах, тож дні пляшки - проста арифметика: рівень, поділений на добову дозу.",
          "Рівень заразом перевіряє саму дозу. Помпа повідомляє свій струм, рівень - скільки справді вийшло з пляшки; якщо доза пройшла, а рівень не впав, помпа заклинила або трубка забилася, - і це видно за добу, а не тоді, коли покажуть рослини.",
          "Рік добрив не мусить бути однією величезною пляшкою. Виробники радять використати відкрите добриво приблизно за два роки, тож пляшки на кілька місяців - цілком добре; коли пляшку доливають, система розпізнає це сама за стрибком рівня.",
        ],
      },
      {
        title: "CO2: джерело, пораховане в днях",
        figure: {
          pic: "aq-autonomy-co2",
          alt: "Частина схеми: джерело CO2, датчик тиску, клапан, лічильник бульбашок і реактор CO2",
          caption: "Від джерела 33 крізь датчик тиску 34, клапан 35 і лічильник бульбашок 37 у реактор 32",
          layout: "side",
          legend: [31, 32, 33, 34, 35, 36, 37, 38],
        },
        text: [
          "CO2 - запас, який найважче прочитати. Балон зі зрідженим CO2 тримає той самий тиск - близько 57 бар при 20 °C, - доки в ньому лишається рідина, тож манометр мовчить до останніх днів. Тому його дні рахують: бульбашки 37, помножені на години відкритого клапана 35, дають витрачений газ.",
          "Генератор середнього тиску - навпаки: його тиск падає в міру того, як витрачаються реактиви, і датчик тиску 34 з його трендом показує дні напряму. В обох випадках поповнення розпізнається само - за стрибком тиску.",
          "Скільки триває запас, залежить від акваріума й дози. Літр зрідженого балона тримає близько 750 г CO2; акваріумісти пишуть, що балона на 6,8 кг травнику середнього розміру вистачає на вісім-дев'ять місяців. Рік - питання вибору розміру і того, щоб знати дату наперед.",
        ],
        links: [{ label: "CO2 для травника: джерела, дозування, розчинення", page: "co2-system" }],
      },
      {
        title: "Рік CO2 від станції генерації",
        figure: { pic: "co2-station-extended", alt: "Станція генерації CO2: три генератори, чотири балони для зберігання й балон зрідженого CO2 для заправки ззовні", caption: "Станція: генератори виробляють газ, балони його зберігають; балон зрідженого CO2 (ліворуч) може дозаправити їх ззовні", layout: "full" },
        text: [
          "Де поруч немає заправки зрідженого CO2, рік газу дає станція генерації: генератори на лимонній кислоті й соді наповнюють групу балонів, а балони зберігають газ. Чотири балони по 50 л за 25 бар тримають близько 10 кг CO2 - стільки ж, скільки 13-літровий балон зрідженого газу, і для травника середнього розміру це близько року.",
          "Для року автономності це означає три речі. Генератори засипають кілька днів на рік, у зручний час, і подача не переривається ні на хвилину. У балонах газ, а не рідина, тож тиск прямо показує, скільки лишилося, - і Nexus Edge рахує дні запасу з датчика тиску. А реактиви - харчова сода й лимонна кислота - дешеві й продаються будь-де: повне заповнення коштує кілька десятків євро.",
        ],
        links: [{ label: "Станція генерації CO2: газ на рік без заправки балонів", page: "co2-generator-station" }],
      },
      {
        title: "Що зношується саме",
        text: ["Не кожен запас - пляшка. Дещо просто зношується, і все це рахують так само - у годинах, літрах чи днях:"],
        points: [
          "Світло - та сама добова доза у Wh цілий рік, із сезонами; кожен канал звірений зі своєю виміряною потужністю, тож старіння світлодіодів видно як число, а не як акваріум, що поволі тьмяніє.",
          "Зонди - електроди pH та інші дрейфують; система нагадує про калібрування, звіряє зонди з ручними тестами й ловить дрейф раніше, ніж він уведе керування в оману.",
          "Фільтри - циркуляційна помпа вимірює засмічення фільтра за каліброваною кривою, тож чистка приходить тоді, коли потрібна, а не за календарем.",
          "Лампа УФ - її години пораховані: вона втрачає силу задовго до того, як перестає світити.",
          "Картриджі, трубки дозаторів, ущільнення - кожне зі своїм інтервалом у переліку обслуговування.",
        ],
      },
      {
        title: "Нагляд здалеку",
        text: [
          "Рік без власника - не рік без погляду. ШІ-камера 48 стежить за рослинами й рибами; огляди ШІ за розкладом звіряють знімки з вимірами й описують, що змінилося. Повідомлення приходять за групами важливості, з тихими годинами, а перелік обслуговування показує, що на черзі й за скільки днів.",
          "Тож власник знає стан акваріума звідусіль, а роботу, яку той просить, планують за тижні наперед, а не виявляють на місці.",
        ],
        demo: [{ label: "Перелік обслуговування наживо: Planted Aquascape", target: "aquarium" }],
        links: [{ label: "ШІ-камера і ноди: що куди підключається", page: "camera-and-nodes" }],
      },
      {
        title: "Корм",
        text: [
          "Корм поки що - слабке місце. Звичайні автогодівниці тримають тижні, а не рік: сухий корм над теплою водою тягне вологу, злипається й заклинює годівницю, а годівниця, що заклинила або висипала все разом, - відома небезпека для риб. Тому виробники радять кілька днів перевіряти годівницю, перш ніж їй довіряти.",
          "У Nexus Edge автогодівниця - концепція, яка лягає в той самий шаблон, що й усе інше: служба з розкладом, запас, порахований у порціях, дні в переліку обслуговування і камера, що підтверджує: корм справді потрапив у воду. А доти годування лишається однією з небагатьох справ власника - і приємною.",
        ],
      },
      {
        title: "Зроблено, щоб відмовляти безпечно",
        figure: {
          pic: "bus-island-3d",
          alt: "Острів із вузлами керування на одній шині - архітектура системи",
          layout: "side",
        },
        text: ["Рік без нагляду - це рік, за який щось обов'язково відмовить. Систему зроблено так, щоб відмова зупиняла шкоду, а не продовжувала її:"],
        points: [
          "Кожен модуль - вузол: контролер STM32 на одній шині CAN; один комп'ютер класу Raspberry Pi обслуговує весь акваріум або кілька.",
          "Виходи, що можуть зашкодити, - клапан свіжої води, клапан CO2, помпи добрив - лише орендуються на час: втрачений контролер ніколи не лишить їх відкритими.",
          "Перезапуск повертає все в безпечний стан; розпочата доза ніколи не продовжується наосліп.",
          "Кожне показання перевіряється на діапазон і вік; несправний датчик повідомляє неможливе значення, а застаріле передає керування запасному режиму.",
          "Одна матриця правил безпеки - низький рівень, перелив, немає потоку, низький O2, низький pH, перегрів, несправний датчик - зупиняє, примусово вмикає або піднімає тривогу для кожної служби.",
        ],
      },
      {
        title: "Що лишається власникові",
        points: [
          "Підрізати рослини.",
          "Іноді годувати риб - або поповнити годівницю.",
          "Роботу, яку просить перелік обслуговування, коли просить: чистку, картридж, поповнення, калібрування - відому наперед, з датою.",
        ],
        text: [
          "У цьому вся ідея: не акваріум без догляду, а акваріум, догляд за яким сплановано. Схема всієї системи й порядок її частин - в оглядовій статті; кожна служба має свою сторінку.",
        ],
        links: [
          { label: "Кожна служба акваріума", to: "/solutions/aquarium/#directions" },
        ],
      },
    ],
  },
  de: {
    slug: "autonomy",
    group: "article",
    title: "Ein Aquarium, das ein Jahr allein läuft",
    seoTitle: "Ein Jahr autonomes Aquarium: Vorräte und Sicherheit",
    short: "Was ein Pflanzenaquarium für ein Jahr ohne Routine braucht: passend bemessene Vorräte, jeder in Tagen gezählt, was sich von selbst abnutzt, und ein System, das sicher ausfällt.",
    lead: "Das Ziel ist ein Hightech-Pflanzenaquarium, dessen Besitzer nur die Pflanzen schneidet und ab und zu die Fische füttert - alles andere ist für ein Jahr automatisiert. Automatik allein reicht dafür nicht: Es braucht Vorräte für ein Jahr und ein System, das jeden Tag weiß, wie viel von jedem noch da ist.",
    sections: [
      {
        title: "Das Ziel: ein Jahr ohne Routine",
        figure: {
          pic: "aq-system-3d",
          alt: "3D-Ansicht des automatisierten Pflanzenaquariums: der Unterschrank mit Filtern, Pumpe, Heizer, Düngerflaschen, CO2 und die KI-Kamera",
          caption: "Das ganze System auf einen Blick: Alles, was das Becken ein Jahr am Laufen hält, steht im Unterschrank",
          layout: "full",
        },
        text: [
          "Ein Pflanzenaquarium hieß immer Wochenroutine: ein Eimer Wasser, eine Dosis Dünger, ein Blick aufs CO2, die Scheiben wischen. Schwer ist die Routine nicht - schwer ist, dass sie nie aufhört: Eine ausgelassene Woche sieht man im Wasser, ein ausgelassener Monat an den Pflanzen.",
          "Die Automatik nimmt die Routine ab, doch ein Jahr ist ein anderes Maß. Eine Woche Abwesenheit prüft, ob die Geräte arbeiten; ein Jahr prüft, ob ihnen alles reicht und ob jemand merkt, wenn etwas zur Neige geht oder verschleißt. Darum geht es hier: was ein Jahr hält, wie es gezählt wird und was dem Besitzer trotzdem bleibt.",
        ],
      },
      {
        title: "Drei Bedingungen",
        figure: {
          pic: "autonomy-island-3d",
          alt: "Eine Insel mit Aquarium, Kalender und Vorräten - ein Jahr Autonomie",
          layout: "side",
        },
        points: [
          "Die Automatik selbst - jeder Dienst erledigt seine Arbeit allein: Wasser, Filter, Heizung, CO2, Dünger, Licht, Belüftung.",
          "Vorräte für ein Jahr - oder zumindest für eine bekannte Zahl von Monaten: eine Düngerflasche, eine CO2-Quelle, eine Filterkartusche, eine UV-Lampe.",
          "Wissen, wie viel übrig ist - jeder Vorrat wird gemessen oder gezählt, seine Resttage stehen in der Wartungsliste neben Reinigungen und Kalibrierungen. Ein Vorrat, den niemand zählt, ist nur eine Vermutung.",
        ],
        text: [
          "Am häufigsten fehlt die dritte Bedingung. Ein Dosierer mit voller Flasche läuft monatelang - und bleibt dann an einem Sonntagabend stehen, weil niemand auf die Flasche geschaut hat. Das System macht aus jedem Vorrat ein Datum: wann er leer ist und wann Nachschub bestellt werden sollte.",
        ],
      },
      {
        title: "Wasser: jeden Tag ein wenig",
        figure: {
          pic: "aq-autonomy-water",
          alt: "Ausschnitt des Schemas: Frischwasserzulauf, drei Filterkartuschen, Zähler, Ventil, Durchflusssensor und Ablauf",
          caption: "Frischwasser im Schema: vom Zulauf 16 durch die Kartuschen 18 in den Kreislauf bei 23; der Ablauf 8",
          layout: "full",
          legend: [7, 8, 16, 17, 18, 19, 20, 21, 22, 23, 25],
        },
        text: [
          "Statt des wöchentlichen Eimers - jeden Tag ein kleiner Wechsel. In der Woche ist die Menge dieselbe, doch die Wasserchemie bleibt gleichmäßig, statt jeden siebten Tag zu springen, und kein einzelner Wechsel wird für die Fische zum Stress.",
          "Das Frischwasser kommt aus der Leitung durch drei Kartuschen 18 und wird dreifach gemessen: Der Zähler 22 zählt die Liter, der Durchflusssensor 21 bestätigt, dass wirklich Wasser fließt, und das Ventil 19 öffnet nur für eine abgemessene Dosis. Den Pegel hält der Oberflächenabsauger 7: Was darüber hinaus zufließt, geht in den Ablauf 8. Ein Lecksensor 25 am Boden stoppt das Wasser sofort.",
          "Das Wasser selbst ist kein Vorrat - die Leitung hat genug. Der Vorrat sind die Kartuschen. Ein 200-Liter-Becken mit 2 % Wechsel am Tag schickt rund 1.500 Liter im Jahr hindurch; jede Kartusche hat eine Herstellerkapazität in Litern, und das System zählt die Liter durch jede und zeigt ihre Resttage.",
        ],
      },
      {
        title: "Dünger: Flaschen für Monate",
        figure: {
          pic: "aq-autonomy-fertilizers",
          alt: "Ausschnitt des Schemas: fünf Düngerflaschen mit Füllstandssensoren, fünf Dosierpumpen und ihre Einspeisungen in den Kreislauf",
          caption: "Fünf Flaschen 27, fünf Pumpen 28, fünf Einspeisungen 29",
          layout: "side",
          legend: [27, 28, 29],
        },
        text: [
          "Jeder Dünger hat seine eigene Flasche 27 mit Füllstandssensor und Schlauch bis zum Boden, seine eigene Dosierpumpe 28 und seine eigene Einspeisung 29 in den Kreislauf. Der Füllstand wird in Millilitern gelesen, die Resttage der Flasche sind also einfache Rechnung: Füllstand geteilt durch Tagesdosis.",
          "Der Füllstand prüft zugleich die Dosis. Die Pumpe meldet ihren Strom, der Füllstand, wie viel wirklich aus der Flasche ging; lief die Dosis, aber der Füllstand sank nicht, klemmt die Pumpe oder der Schlauch ist verstopft - sichtbar binnen eines Tages, nicht erst an den Pflanzen.",
          "Ein Jahr Dünger muss keine riesige Flasche sein. Hersteller raten, einen geöffneten Dünger innerhalb von etwa zwei Jahren aufzubrauchen, Flaschen für einige Monate sind also völlig in Ordnung; wird eine nachgefüllt, erkennt das System es selbst am Sprung des Füllstands.",
        ],
      },
      {
        title: "CO2: die Quelle in Tagen gezählt",
        figure: {
          pic: "aq-autonomy-co2",
          alt: "Ausschnitt des Schemas: die CO2-Quelle, der Drucksensor, das Ventil, der Blasenzähler und der CO2-Reaktor",
          caption: "Von der Quelle 33 über den Drucksensor 34, das Ventil 35 und den Blasenzähler 37 in den Reaktor 32",
          layout: "side",
          legend: [31, 32, 33, 34, 35, 36, 37, 38],
        },
        text: [
          "CO2 ist der Vorrat, der sich am schwersten ablesen lässt. Eine Flasche mit flüssigem CO2 hält denselben Druck - etwa 57 bar bei 20 °C -, solange noch Flüssigkeit darin ist; das Manometer schweigt also bis zu den letzten Tagen. Deshalb werden ihre Tage gezählt: Die Zahl der Blasen 37, multipliziert mit den Stunden des offenen Ventils 35, ergibt das verbrauchte Gas.",
          "Beim Mitteldruck-Generator ist es umgekehrt: Sein Druck fällt, während die Reagenzien verbraucht werden, und der Drucksensor 34 mit seinem Trend zeigt die Resttage direkt. In beiden Fällen wird das Nachfüllen von selbst erkannt - am Drucksprung.",
          "Wie lange ein Vorrat reicht, hängt von Becken und Dosis ab. Ein Liter Flascheninhalt fasst rund 750 g flüssiges CO2; Aquarianer berichten, dass eine 6,8-kg-Flasche ein mittelgroßes Pflanzenbecken acht bis neun Monate versorgt. Ein Jahr ist eine Frage der Größe - und des Datums, das man vorher kennt.",
        ],
        links: [{ label: "CO2 für das Pflanzenaquarium: Quellen, Dosierung, Lösung", page: "co2-system" }],
      },
      {
        title: "Ein Jahr CO2 aus der Erzeugungsstation",
        figure: { pic: "co2-station-extended", alt: "Die CO2-Erzeugungsstation: drei Generatoren, vier Speicherflaschen und eine Flüssig-CO2-Flasche zum Befüllen von außen", caption: "Die Station: Die Generatoren erzeugen das Gas, die Flaschen speichern es; eine Flüssig-CO2-Flasche (links) kann sie von außen auffüllen", layout: "full" },
        text: [
          "Wo es keine Füllstation für flüssiges CO2 in der Nähe gibt, liefert eine Erzeugungsstation Gas für ein Jahr: Generatoren mit Zitronensäure und Natron füllen eine Gruppe von Flaschen, die Flaschen speichern das Gas. Vier 50-l-Flaschen bei 25 bar fassen rund 10 kg CO2 - so viel wie eine 13-l-Flüssig-CO2-Flasche und für ein mittelgroßes Pflanzenbecken etwa ein Jahr.",
          "Für ein Jahr Autonomie heißt das dreierlei. Die Generatoren werden an wenigen Tagen im Jahr befüllt, wann es passt, und die Versorgung pausiert nie. In den Flaschen ist Gas, keine Flüssigkeit, ihr Druck zeigt also direkt, wie viel übrig ist - und Nexus Edge zählt die Resttage des Vorrats an einem Drucksensor. Und die Reagenzien - Natron und Zitronensäure - sind günstig und überall erhältlich: Eine volle Füllung kostet einige Dutzend Euro.",
        ],
        links: [{ label: "Die CO2-Erzeugungsstation: Gas für ein Jahr ohne Flaschenfüllung", page: "co2-generator-station" }],
      },
      {
        title: "Was sich von selbst abnutzt",
        text: ["Nicht jeder Vorrat ist eine Flasche. Manches nutzt sich einfach ab, und alles davon wird gleich gezählt - in Stunden, Litern oder Tagen:"],
        points: [
          "Das Licht - dieselbe Tagesdosis in Wh das ganze Jahr, mit Jahreszeiten; jeder Kanal wird mit seiner gemessenen Leistung abgeglichen, alternde LEDs zeigen sich also als Zahl und nicht als Becken, das langsam dunkler wird.",
          "Die Sonden - pH- und andere Elektroden driften; das System erinnert an Kalibrierungen, gleicht die Sonden mit manuellen Tests ab und fängt Drift ab, bevor sie die Steuerung irreführt.",
          "Die Filter - die Umwälzpumpe misst die Verschmutzung des Filters an ihrer kalibrierten Kurve, die Reinigung kommt also, wenn sie fällig ist, nicht nach Kalender.",
          "Die UV-Lampe - ihre Stunden werden gezählt; sie verliert ihre Wirkung lange bevor sie aufhört zu leuchten.",
          "Kartuschen, Dosierschläuche, Dichtungen - jedes mit seinem eigenen Intervall in der Wartungsliste.",
        ],
      },
      {
        title: "Aufsicht aus der Ferne",
        text: [
          "Ein Jahr ohne Besitzer ist kein Jahr ohne Blick. Die KI-Kamera 48 beobachtet Pflanzen und Fische; geplante KI-Auswertungen gleichen die Bilder mit den Messungen ab und beschreiben, was sich geändert hat. Meldungen kommen nach Wichtigkeit gruppiert, mit Ruhezeiten, und die Wartungsliste zeigt, was ansteht und in wie vielen Tagen.",
          "So kennt der Besitzer den Zustand des Beckens von überall - und die Arbeit, die es verlangt, ist Wochen im Voraus geplant, statt vor Ort entdeckt zu werden.",
        ],
        demo: [{ label: "Die Wartungsliste live: Planted Aquascape", target: "aquarium" }],
        links: [{ label: "KI-Kamera und Knoten: was wohin angeschlossen wird", page: "camera-and-nodes" }],
      },
      {
        title: "Futter",
        text: [
          "Das Futter ist noch die Schwachstelle. Gewöhnliche Futterautomaten halten Wochen, kein Jahr: Trockenfutter über warmem Wasser zieht Feuchtigkeit, verklumpt und blockiert den Automaten, und ein blockierter Automat - oder einer, der alles auf einmal ausschüttet - ist eine bekannte Gefahr für die Fische. Hersteller raten deshalb, einen Automaten erst einige Tage zu testen, bevor man ihm vertraut.",
          "In Nexus Edge ist der Futterautomat ein Konzept, das ins selbe Muster passt wie alles andere: ein Dienst mit Zeitplan, ein in Portionen gezählter Vorrat, Resttage in der Wartungsliste und die Kamera, die bestätigt, dass das Futter wirklich im Wasser ankam. Bis dahin bleibt das Füttern eine der wenigen Aufgaben des Besitzers - und eine schöne.",
        ],
      },
      {
        title: "Gebaut, um sicher auszufallen",
        figure: {
          pic: "bus-island-3d",
          alt: "Eine Insel mit Steuerknoten an einem Bus - die Architektur des Systems",
          layout: "side",
        },
        text: ["Ein Jahr ohne Aufsicht ist ein Jahr, in dem etwas ausfallen wird. Das System ist so gebaut, dass ein Ausfall den Schaden stoppt, statt ihn fortzusetzen:"],
        points: [
          "Jedes Modul ist ein Knoten - ein STM32-Controller an einem CAN-Bus; ein Rechner der Raspberry-Pi-Klasse versorgt das ganze Becken oder mehrere.",
          "Ausgänge, die schaden können - das Frischwasserventil, das CO2-Ventil, die Dosierpumpen -, sind nur auf Zeit gemietet: Ein verlorener Controller lässt sie nie offen.",
          "Ein Neustart bringt alles in einen sicheren Zustand; eine begonnene Dosis wird nie blind fortgesetzt.",
          "Jeder Messwert wird auf Bereich und Alter geprüft; ein defekter Sensor meldet einen unmöglichen Wert, ein veralteter übergibt die Steuerung an den Ersatzmodus.",
          "Eine Matrix von Sicherheitsregeln - niedriger Pegel, Überlauf, kein Durchfluss, wenig O2, niedriger pH, Überhitzung, defekter Sensor - stoppt, erzwingt oder alarmiert jeden Dienst.",
        ],
      },
      {
        title: "Was dem Besitzer bleibt",
        points: [
          "Die Pflanzen schneiden.",
          "Ab und zu die Fische füttern - oder den Futterautomaten auffüllen.",
          "Die Arbeit, die die Wartungsliste verlangt, wenn sie sie verlangt: eine Reinigung, eine Kartusche, ein Nachfüllen, eine Kalibrierung - im Voraus bekannt, mit Datum.",
        ],
        text: [
          "Darin liegt die ganze Idee: kein Becken ohne Pflege, sondern ein Becken, dessen Pflege geplant ist. Das Schema des ganzen Systems und die Reihenfolge seiner Teile stehen in der Übersicht; jeder Dienst hat seine eigene Seite.",
        ],
        links: [
          { label: "Jeder Dienst des Beckens", to: "/solutions/aquarium/#directions" },
        ],
      },
    ],
  },
  es: {
    slug: "autonomy",
    group: "article",
    title: "Un acuario que funciona solo durante un año",
    seoTitle: "Un año de acuario autónomo: reservas y seguridad",
    short: "Lo que necesita un acuario plantado para pasar un año sin rutina: reservas del tamaño justo, cada una contada en días, lo que se desgasta solo y un sistema que falla de forma segura.",
    lead: "La meta es un acuario plantado de alta tecnología cuyo dueño solo poda las plantas y de vez en cuando alimenta a los peces: todo lo demás está automatizado para un año. La automatización sola no basta: hacen falta reservas para un año y un sistema que sepa cada día cuánto queda de cada una.",
    sections: [
      {
        title: "La meta: un año sin rutina",
        figure: {
          pic: "aq-system-3d",
          alt: "Vista 3D del acuario plantado automatizado: el mueble con filtros, bomba, calentador, botellas de abono, CO2 y la cámara IA",
          caption: "Todo el sistema de un vistazo: lo que mantiene el acuario un año está en el mueble bajo él",
          layout: "full",
        },
        text: [
          "Un acuario plantado siempre ha significado una rutina semanal: un cubo de agua, una dosis de abono, un vistazo al CO2, limpiar el cristal. La rutina no es difícil; lo difícil es que nunca termina: una semana olvidada se nota en el agua, un mes olvidado en las plantas.",
          "La automatización se encarga de la rutina, pero un año es otra medida. Una semana fuera comprueba si los equipos funcionan; un año comprueba si les alcanza todo y si alguien nota cuando algo se agota o se desgasta. De eso trata este artículo: qué aguanta un año, cómo se cuenta y qué le sigue quedando al dueño.",
        ],
      },
      {
        title: "Tres condiciones",
        figure: {
          pic: "autonomy-island-3d",
          alt: "Una isla con un acuario, un calendario y reservas: un año de autonomía",
          layout: "side",
        },
        points: [
          "La automatización misma: cada servicio hace su trabajo solo - agua, filtros, calefacción, CO2, abonos, luz, aireación.",
          "Reservas para un año, o al menos para un número conocido de meses: una botella de abono, una fuente de CO2, un cartucho de filtro, una lámpara UV.",
          "Saber cuánto queda: cada reserva se mide o se cuenta, y sus días restantes están en la lista de mantenimiento junto a las limpiezas y calibraciones. Una reserva que nadie cuenta es solo una suposición.",
        ],
        text: [
          "La tercera condición es la que más falta. Un dosificador con la botella llena funciona meses y luego se detiene un domingo por la noche porque nadie miró la botella. El sistema convierte cada reserva en una fecha: cuándo se acaba y cuándo pedir otra.",
        ],
      },
      {
        title: "Agua: un poco cada día",
        figure: {
          pic: "aq-autonomy-water",
          alt: "Parte del esquema: la entrada de agua nueva, tres cartuchos de filtro, el contador, la válvula, el sensor de caudal y el desagüe",
          caption: "El agua nueva en el esquema: de la toma 16 por los cartuchos 18 al circuito en 23; el desagüe 8",
          layout: "full",
          legend: [7, 8, 16, 17, 18, 19, 20, 21, 22, 23, 25],
        },
        text: [
          "En lugar del cubo semanal, un cambio pequeño cada día. En una semana el volumen es el mismo, pero la química del agua se mantiene estable en vez de saltar cada siete días, y ningún cambio estresa a los peces.",
          "El agua nueva llega de la red por tres cartuchos 18 y se mide de tres maneras: el contador 22 cuenta los litros, el sensor de caudal 21 confirma que el agua fluye de verdad y la válvula 19 solo abre para una dosis medida. El nivel lo mantiene la toma de superficie 7: lo que entra por encima sale por el desagüe 8. Un sensor de fugas 25 en el suelo corta el agua al instante.",
          "El agua en sí no es una reserva: la red tiene de sobra. La reserva son los cartuchos. Un acuario de 200 litros con un cambio del 2 % diario hace pasar por ellos unos 1.500 litros al año; cada cartucho tiene la capacidad en litros que indica su fabricante, y el sistema cuenta los litros de cada uno y muestra sus días restantes.",
        ],
      },
      {
        title: "Abonos: botellas para meses",
        figure: {
          pic: "aq-autonomy-fertilizers",
          alt: "Parte del esquema: cinco botellas de abono con sensores de nivel, cinco bombas dosificadoras y sus entradas al circuito",
          caption: "Cinco botellas 27, cinco bombas 28, cinco entradas 29",
          layout: "side",
          legend: [27, 28, 29],
        },
        text: [
          "Cada abono tiene su botella 27 con sensor de nivel y un tubo hasta el fondo, su bomba dosificadora 28 y su entrada 29 al circuito. El nivel se lee en mililitros, así que los días de la botella son aritmética simple: el nivel dividido por la dosis diaria.",
          "El nivel comprueba además la propia dosis. La bomba informa de su corriente, el nivel de cuánto salió de verdad de la botella; si la dosis se dio y el nivel no bajó, la bomba está atascada o el tubo obstruido, y se ve en un día, no cuando lo muestran las plantas.",
          "Un año de abono no tiene que ser una botella enorme. Los fabricantes aconsejan usar un abono abierto en unos dos años, así que botellas para varios meses están bien; cuando se rellena una, el sistema lo reconoce solo por el salto del nivel.",
        ],
      },
      {
        title: "CO2: la fuente contada en días",
        figure: {
          pic: "aq-autonomy-co2",
          alt: "Parte del esquema: la fuente de CO2, el sensor de presión, la válvula, el cuentaburbujas y el reactor de CO2",
          caption: "De la fuente 33 por el sensor de presión 34, la válvula 35 y el cuentaburbujas 37 al reactor 32",
          layout: "side",
          legend: [31, 32, 33, 34, 35, 36, 37, 38],
        },
        text: [
          "El CO2 es la reserva más difícil de leer. Una botella de CO2 líquido mantiene la misma presión, unos 57 bar a 20 °C, mientras le quede líquido, así que el manómetro no dice nada hasta los últimos días. Por eso sus días se cuentan: las burbujas 37 por las horas de válvula 35 abierta dan el gas gastado.",
          "Con un generador de presión media es al revés: su presión baja a medida que se gastan los reactivos, y el sensor de presión 34 con su tendencia da los días restantes directamente. En ambos casos la recarga se reconoce sola, por el salto de presión.",
          "Lo que dura una reserva depende del acuario y de la dosis. Un litro de botella de CO2 líquido guarda unos 750 g de CO2; los aficionados cuentan que una botella de 6,8 kg abastece un acuario plantado mediano durante ocho o nueve meses. Un año es cuestión de elegir el tamaño y de conocer la fecha de antemano.",
        ],
        links: [{ label: "CO2 para el acuario plantado: fuentes, dosificación, disolución", page: "co2-system" }],
      },
      {
        title: "Un año de CO2 de una estación de generación",
        figure: { pic: "co2-station-extended", alt: "La estación de generación de CO2: tres generadores, cuatro botellas de almacenamiento y una botella de CO2 líquido para llenarlas desde fuera", caption: "La estación: los generadores producen el gas y las botellas lo guardan; una botella de CO2 líquido (a la izquierda) puede completarlas desde fuera", layout: "full" },
        text: [
          "Donde no hay cerca una recarga de CO2 líquido, una estación de generación da gas para un año: generadores de ácido cítrico y bicarbonato llenan un grupo de botellas, y las botellas guardan el gas. Cuatro botellas de 50 l a 25 bar guardan unos 10 kg de CO2, lo mismo que una botella de CO2 líquido de 13 l, y cerca de un año para un acuario plantado mediano.",
          "Para un año de autonomía eso significa tres cosas. Los generadores se recargan unos pocos días al año, cuando convenga, y el suministro nunca se detiene. Las botellas guardan gas, no líquido, así que su presión muestra directamente cuánto queda, y Nexus Edge cuenta los días de reserva con un sensor de presión. Y los reactivos, bicarbonato y ácido cítrico, son baratos y se venden en todas partes: un llenado completo cuesta unas decenas de euros.",
        ],
        links: [{ label: "La estación de generación de CO2: gas para un año sin recargar botellas", page: "co2-generator-station" }],
      },
      {
        title: "Lo que se desgasta solo",
        text: ["No toda reserva es una botella. Algunas cosas simplemente se desgastan, y todas se cuentan igual: en horas, litros o días:"],
        points: [
          "La luz: la misma dosis diaria en Wh todo el año, con sus estaciones; cada canal se contrasta con su potencia medida, así que un LED que envejece aparece como un número, no como un acuario que se oscurece poco a poco.",
          "Las sondas: los electrodos de pH y otros derivan; el sistema recuerda las calibraciones, compara las sondas con los tests manuales y detecta la deriva antes de que engañe al control.",
          "Los filtros: la bomba de circulación mide la colmatación del filtro con su curva calibrada, así que la limpieza llega cuando hace falta, no según el calendario.",
          "La lámpara UV: sus horas se cuentan; pierde su eficacia mucho antes de dejar de encenderse.",
          "Cartuchos, tubos de dosificación, juntas: cada uno con su intervalo en la lista de mantenimiento.",
        ],
      },
      {
        title: "Vigilancia a distancia",
        text: [
          "Un año sin el dueño no es un año sin mirar. La cámara IA 48 vigila plantas y peces; las revisiones de IA programadas comparan las imágenes con las mediciones y describen qué ha cambiado. Los mensajes llegan agrupados por importancia, con horas de silencio, y la lista de mantenimiento muestra qué toca y en cuántos días.",
          "Así el dueño conoce el estado del acuario desde cualquier lugar, y el trabajo que pide se planifica con semanas de antelación en vez de descubrirse in situ.",
        ],
        demo: [{ label: "La lista de mantenimiento en vivo: Planted Aquascape", target: "aquarium" }],
        links: [{ label: "Cámara IA y nodos: qué se conecta dónde", page: "camera-and-nodes" }],
      },
      {
        title: "Comida",
        text: [
          "La comida sigue siendo el punto débil. Los comederos automáticos corrientes aguantan semanas, no un año: el alimento seco sobre agua templada absorbe humedad, se apelmaza y atasca el comedero, y un comedero atascado, o uno que lo suelta todo de golpe, es un peligro conocido para los peces. Por eso los fabricantes aconsejan probarlo unos días antes de confiar en él.",
          "En Nexus Edge el comedero automático es un concepto que encaja en el mismo patrón que todo lo demás: un servicio con su horario, una reserva contada en raciones, los días restantes en la lista de mantenimiento y la cámara que confirma que la comida llegó de verdad al agua. Hasta entonces, alimentar sigue siendo una de las pocas tareas del dueño, y una agradable.",
        ],
      },
      {
        title: "Hecho para fallar de forma segura",
        figure: {
          pic: "bus-island-3d",
          alt: "Una isla con los nodos de control en un bus: la arquitectura del sistema",
          layout: "side",
        },
        text: ["Un año sin supervisión es un año en el que algo fallará. El sistema está hecho para que un fallo detenga el daño en vez de continuarlo:"],
        points: [
          "Cada módulo es un nodo: un controlador STM32 en un bus CAN; un ordenador de clase Raspberry Pi atiende todo el acuario o varios.",
          "Las salidas que pueden hacer daño - la válvula de agua nueva, la válvula de CO2, las bombas de abono - solo se alquilan por un tiempo: un controlador perdido nunca las deja abiertas.",
          "Un reinicio devuelve todo a un estado seguro; una dosis empezada nunca se reanuda a ciegas.",
          "Cada lectura se comprueba en rango y antigüedad; un sensor averiado da un valor imposible, y uno desfasado cede el control a su modo de reserva.",
          "Una matriz de reglas de seguridad - nivel bajo, rebose, sin caudal, O2 bajo, pH bajo, sobrecalentamiento, sensor averiado - detiene, fuerza o alarma cada servicio.",
        ],
      },
      {
        title: "Lo que le queda al dueño",
        points: [
          "Podar las plantas.",
          "Alimentar a los peces de vez en cuando, o rellenar el comedero.",
          "El trabajo que pide la lista de mantenimiento, cuando lo pide: una limpieza, un cartucho, una recarga, una calibración, conocido de antemano y con fecha.",
        ],
        text: [
          "Esa es toda la idea: no un acuario sin cuidados, sino un acuario cuyos cuidados están planificados. El esquema de todo el sistema y el orden de sus partes están en la vista general; cada servicio tiene su propia página.",
        ],
        links: [
          { label: "Cada servicio del acuario", to: "/solutions/aquarium/#directions" },
        ],
      },
    ],
  },
};
