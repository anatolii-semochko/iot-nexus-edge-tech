// The Architectures hub's engineering part (2026-12-29, the user): the system's scheme, six properties, what happens at a failure,
// the figures, where an integrator starts. Facts: the core's AGENTS.md - "Liveness", "Control Node" (PULSE_LOST_THRESHOLD_MS,
// RESET_ATTEMPT_*), the tick's budget, PROCESS_COMMAND_TTL_MS, DEVICE_ALLOWED_FAILS / DEVICE_DOWN_TIMEOUT_S. MEASURED - the
// orchestrator's "tick load" log lines of 2026-12-29 (server 352 minutes, laptop 611, a Raspberry Pi 4 14 after a 15-minute warm-up),
// the containers' CPU, our own 7-Zip runs. "Pi 5 twice as fast" - sbc-bench's Results.md against our Pi 4 at 1.5 GHz
// (iot PERF_PROD_2026-11-05.md, section of 2026-12-29).
import type { Locale } from "../config";

export type PropertyKey = "model" | "command" | "node" | "extend" | "simulate" | "open";
export type FailureKey = "internet" | "computer" | "node" | "bus" | "process" | "scada";
export type StartKey = "demo" | "code" | "project" | "device" | "process";
interface Item {
  title: string;
  text: string;
}
export interface StackLabels {
  alt: string;
  computer: string;
  panel: string;
  panelSub: string;
  processes: string;
  processesSub: string;
  ai: string;
  aiSub: string;
  scada: string;
  scadaSub: string;
  api: string;
  apiSub: string;
  history: string;
  live: string;
  events: string;
  gateway: string;
  gatewaySub: string;
  nodes: string;
  nodesSub: string;
  ready: string;
  readySub: string;
  twin: string;
  twinSub: string;
  values: string;
  commands: string;
}
/** The Raspberry Pi comparison's source. */
export const HUB_SOURCES = [{ title: "sbc-bench - results of single-board computers (7-Zip, Raspberry Pi 4 and 5)", url: "https://github.com/ThomasKaiser/sbc-bench/blob/master/Results.md" }];

export interface HubExtra {
  lead: string;
  contents: string;
  system: { eyebrow: string; title: string; lead: string; alt: string; labels: StackLabels; note: string; more: string };
  properties: { eyebrow: string; title: string; lead: string; items: Record<PropertyKey, Item & { more: string }>; note: string };
  failures: { eyebrow: string; title: string; lead: string; alt: string; cols: [string, string, string, string]; rows: Record<FailureKey, [string, string, string, string]>; limits: string };
  numbers: { eyebrow: string; title: string; lead: string; set: string; settings: { value: string; text: string }[]; measured: string; cols: string[]; rows: string[][]; note: string; pi: { title: string; lead: string; stats: [string, string][]; note: string } };
  start: { eyebrow: string; title: string; lead: string; items: Record<StartKey, Item> };
  nav: { system: string; properties: string; failures: string; numbers: string; roles: string; start: string };
}

const uk: HubExtra = {
  lead: "Спершу те, що інженер перевіряє першим: з чого складається система, що станеться при відмові й скільки часу займає такт. Далі - п'ять місць, які Rasbora може зайняти на об'єкті: від автономної шафи до вузла під заводською SCADA.",
  contents: "На цій сторінці",
  nav: { system: "Схема системи", properties: "Шість властивостей", failures: "Що буде, якщо…", numbers: "Цифри", roles: "П'ять місць у системі", start: "З чого почати" },
  system: {
    eyebrow: "Будова",
    title: "Від датчика до екрана",
    lead: "Три рівні: обладнання, комп'ютер на об'єкті й люди. Значення йдуть угору, команди - вниз, і ті й ті проходять через один API.",
    alt: "Система в розрізі, три поверхи: внизу акваріум, теплова помпа й два вузли на шині; посередині шлюз, шестерні процесів і база даних; угорі екран, мозок ШІ й телефон. Ліворуч бірюзова лінія веде значення вгору, праворуч бурштинова - команди вниз",
    labels: {
      alt: "Схема: вузли, готове обладнання й симуляція внизу; над ними шлюз EdgeX; вище API з процесами, базою PostgreSQL, Redis і шиною RabbitMQ; угорі Панель, ШІ та SCADA. Значення йдуть угору, команди вниз",
      computer: "Один комп'ютер на об'єкті",
      panel: "Панель", panelSub: "браузер, телефон",
      processes: "Процеси", processesSub: "оркестратор, такт 1 с",
      ai: "ШІ та MCP", aiSub: "хмарний або локальний",
      scada: "SCADA, MES", scadaSub: "через сервер протоколів",
      api: "API", apiSub: "права, ручний режим, межі, журнал",
      history: "історія", live: "живі значення", events: "події",
      gateway: "Шлюз: EdgeX Foundry", gatewaySub: "device-service: CAN, CANopen, Modbus, MQTT",
      nodes: "Власні вузли", nodesSub: "STM32, ESP32",
      ready: "Готове обладнання", readySub: "PLC, лічильники, приводи",
      twin: "Симуляція", twinSub: "те саме без заліза",
      values: "значення", commands: "команди",
    },
    note: "Кожна частина - окремий контейнер. Процеси не звертаються до бази чи обладнання напряму, лише через API, тому обійти його перевірку вони не можуть.",
    more: "Шлях одного значення крок за кроком",
  },
  properties: {
    eyebrow: "Властивості",
    title: "Шість рішень, на яких усе тримається",
    lead: "Кожне можна перевірити в демо або в коді.",
    items: {
      model: { title: "Одна модель для всіх шин", text: "Температура з CAN, Modbus чи MQTT виглядає однаково: пристрій, роль, значення, одиниця, час. Замінили датчик - процес не змінюється.", more: "Протоколи" },
      command: { title: "Один шлях команди", text: "Людина, процес і ШІ проходять ту саму перевірку: ручний режим, межі, заборонені комбінації. У журналі видно, хто дав команду.", more: "Шлях команди" },
      node: { title: "Межі живуть у вузлі", text: "Те, що береже обладнання, записано в прошивці. Вузол світла не перевищить потужність каналу, що б йому не наказали.", more: "Що робить вузол" },
      extend: { title: "Розширення без змін у ядрі", text: "Пристрій, вузол чи процес - це окрема тека у вашому проєкті. Ядро оновлюється, а ваш код лишається вашим.", more: "Як розширювати" },
      simulate: { title: "Симуляція замість заліза", text: "Емулятор відповідає справжніми Modbus і CANopen. Справжня й симульована установки різняться адресою лінії, а код той самий.", more: "Двійник вузла" },
      open: { title: "Відкриті двері назовні", text: "REST і MCP, а для інших систем - сервери OPC UA та Modbus TCP, вузли Sparkplug B і CANopen. Дані не замкнені всередині.", more: "Шлюз між протоколами" },
    },
    note: "Прошивку вузла світла написано й перевірено на комп'ютері; на самій платі її ще не запускали. Сторожова плата блока керування вже працює на справжній шині CAN.",
  },
  failures: {
    eyebrow: "Відмови",
    title: "Що буде, якщо…",
    lead: "Щось колись зламається. Ось хто це помітить і що працюватиме далі.",
    alt: "Комп'ютер вимкнено: сіра шафа з чорним екраном і червоним хрестиком; вузол поруч світиться зеленим, тримає стовпчик показника під червоною позначкою, а акваріум далі освітлений",
    cols: ["Що сталося", "Хто помітить", "Що працює далі", "Коли все повернеться"],
    rows: {
      internet: ["Зник інтернет", "Процеси, яким потрібні прогноз або ціни", "Усе керування, тривоги, історія та інтерфейс на місці. Чекають прогноз, ціни й хмарний ШІ.", "Нічого робити не треба"],
      computer: ["Зупинився комп'ютер", "Сторожова плата, через 2 секунди: червоний світлодіод, через хвилину звук", "Вузли, PLC і машини з власним контролером тримають свої межі. Процеси, Панель та історія стоять.", "Плата тричі пробує перезапуск: через 5, 15 і 30 хвилин. Контейнери стартують самі."],
      node: ["Замовк вузол", "Шлюз, через 3 секунди: його пристрої стають несправними, приходить тривога", "Решта вузлів і процесів. Старе значення не видають за свіже ні на екрані, ні для SCADA.", "Вузол озвався - пристрої знову в роботі. Скільки вимірів пропущено, видно за їхніми номерами."],
      bus: ["Обірвалася шина", "Шлюз: замовкають одразу всі вузли за обривом, а часом і вся лінія", "Інші шини. На обірваній кожен вузол лишається у власних межах.", "Modbus перевіряє зв'язок кожні 10 секунд, вузли CAN озиваються самі"],
      process: ["Завис один процес", "Нагляд за процесами: пропущені такти, попередження, потім помилка", "Решта процесів: кожен іде своєю чергою й на сусіда не чекає", "Застарілі команди не виконуються: строк команди процесу - 10 хвилин"],
      scada: ["Зникла SCADA над об'єктом", "Сторінка інтерфейсів: клієнтів немає", "Увесь об'єкт. Він керує собою сам, а SCADA лише дивиться й просить.", "Вона під'єднується й читає поточні значення"],
    },
    limits: "Чого немає: резервного комп'ютера з гарячим перемиканням. Вузли також не накопичують вимірів, тож пропущене за час обриву не відновити, лише порахувати.",
  },
  numbers: {
    eyebrow: "Цифри",
    title: "Скільки ресурсів це вимагає",
    lead: "Спершу те, що задано в налаштуваннях і прошивці. Далі те, що ми виміряли на трьох комп'ютерах.",
    set: "Задано",
    settings: [
      { value: "1 с", text: "типовий такт усіх процесів, з них 850 мс на роботу; можна від 0,5 до 5 с" },
      { value: "2 с", text: "сторожова плата помічає, що комп'ютер мовчить" },
      { value: "3 с", text: "шлюз помічає, що мовчить вузол" },
      { value: "10 хв", text: "строк дії команди процесу" },
    ],
    measured: "Виміряно на демо, 29.12.2026",
    cols: ["", "Сервер, 4 vCPU", "Ноутбук, Core i7", "Raspberry Pi 4, 4 ГБ"],
    rows: [
      ["Одне ядро, 7-Zip, MIPS", "1 910", "3 810", "1 510"],
      ["Середній такт", "0,53 с", "0,11 с", "0,38 с"],
      ["Пропущено тактів із 60", "близько 2", "0", "менш як 1"],
      ["Запитів до API за такт", "29", "29", "29"],
      ["Процесор", "близько 1 ядра з 4", "0,3 ядра з 4", "1,1 ядра з 4"],
      ["Пам'ять", "1,5 ГБ", "0,9 ГБ", "близько 1 ГБ"],
    ],
    note: "На всіх трьох працює те саме демо, майже все в ньому симульоване. Такти взято за шість годин на сервері, десять на ноутбуці й чверть години на Raspberry Pi, процесор - за хвилину або менше. Поруч із демо на сервері працює сайт, а на Raspberry Pi - ще одна наша система, тож це не змагання комп'ютерів.",
    pi: {
      title: "Raspberry Pi 4 вистачає на все демо",
      lead: "Ми запустили його на звичайному Raspberry Pi 4 з 4 ГБ пам'яті. Процеси вкладаються в секунду, а демо забирає трохи більше чверті процесора.",
      stats: [["750", "пристроїв"], ["154", "вузли"], ["39", "процесів"], ["0,38 с", "середній такт із 1 с"]],
      note: "Поруч працювала ще одна наша система, а процесор нагрівся лише до 44 °C. Для постійної роботи беріть SSD замість карти SD: база пише весь час. Raspberry Pi 5 за тестом 7-Zip удвічі швидший, але на ньому демо ми ще не запускали.",
    },
  },
  start: {
    eyebrow: "Перші кроки",
    title: "З чого почати інтегратору",
    lead: "Обладнання для перших чотирьох кроків не потрібне.",
    items: {
      demo: { title: "Подивитися демо", text: "Живий об'єкт: котельня, енергія, цех, акваріуми." },
      code: { title: "Прочитати код", text: "Ядро відкрите: API, шлюз, процеси, прошивки." },
      project: { title: "Створити свій проєкт", text: "Окремий репозиторій поверх ядра, з вашими теками." },
      process: { title: "Написати процес", text: "Один файл на TypeScript, перевірений на симуляції." },
      device: { title: "Під'єднати перший пристрій", text: "Опис регістрів чи кадрів, і значення вже на Панелі." },
    },
  },
};

const en: HubExtra = {
  lead: "First what an engineer checks first: what the system is made of, what happens when something fails and how long a tick takes. Then the five places Rasbora can take on a site, from a cabinet on its own to a node under a plant's SCADA.",
  contents: "On this page",
  nav: { system: "The system's scheme", properties: "Six properties", failures: "What happens if…", numbers: "The figures", roles: "Five places in a system", start: "Where to start" },
  system: {
    eyebrow: "Structure",
    title: "From the sensor to the screen",
    lead: "Three levels: the equipment, the computer on the site and the people. Values go up, commands go down, and both pass through one API.",
    alt: "The system cut open, three floors: at the bottom an aquarium, a heat pump and two nodes on a bus; in the middle the gateway, the gears of the processes and the database; on top a screen, the AI's brain and a phone. At the left a teal line takes values up, at the right an amber one takes commands down",
    labels: {
      alt: "Scheme: nodes, ready equipment and simulation at the bottom; the EdgeX gateway over them; then the API with the processes, PostgreSQL, Redis and the RabbitMQ bus; on top the Dashboard, the AI and a SCADA. Values go up, commands go down",
      computer: "One computer on the site",
      panel: "Dashboard", panelSub: "a browser, a phone",
      processes: "Processes", processesSub: "orchestrator, 1 s tick",
      ai: "AI and MCP", aiSub: "cloud or local",
      scada: "SCADA, MES", scadaSub: "through protocol servers",
      api: "API", apiSub: "rights, manual mode, limits, journal",
      history: "history", live: "live values", events: "events",
      gateway: "Gateway: EdgeX Foundry", gatewaySub: "device-service: CAN, CANopen, Modbus, MQTT",
      nodes: "Own nodes", nodesSub: "STM32, ESP32",
      ready: "Ready equipment", readySub: "PLCs, meters, drives",
      twin: "Simulation", twinSub: "the same, no hardware",
      values: "values", commands: "commands",
    },
    note: "Each part is a container of its own. Processes never reach the database or the equipment directly, only through the API, so they cannot get round its checks.",
    more: "One value's way, step by step",
  },
  properties: {
    eyebrow: "Properties",
    title: "Six decisions it all rests on",
    lead: "Each can be checked in the demo or in the code.",
    items: {
      model: { title: "One model for every bus", text: "A temperature from CAN, Modbus or MQTT looks the same: device, role, value, unit, time. Replace the sensor and the process stays as it was.", more: "Protocols" },
      command: { title: "One way for a command", text: "A person, a process and the AI pass the same check: manual mode, limits, forbidden combinations. The journal shows who gave the command.", more: "The command's way" },
      node: { title: "The limits live in the node", text: "What protects the equipment is written in the firmware. The light node won't go over a channel's power, whatever it is told.", more: "What a node does" },
      extend: { title: "Extended without touching the core", text: "A device, a node or a process is a folder in your own project. The core gets updated and your code stays yours.", more: "How to extend it" },
      simulate: { title: "Simulation in place of hardware", text: "The emulator answers over real Modbus and CANopen. A real and a simulated installation differ by the line's address; the code is the same.", more: "The node's twin" },
      open: { title: "Open doors to the outside", text: "REST and MCP, and for other systems OPC UA and Modbus TCP servers, Sparkplug B and CANopen nodes. The data isn't locked in.", more: "A gateway between protocols" },
    },
    note: "The light node's firmware is written and checked on a computer; it has not run on the board itself yet. The control unit's watchdog board already works on a real CAN bus.",
  },
  failures: {
    eyebrow: "Failures",
    title: "What happens if…",
    lead: "Something will break one day. Here is who notices and what keeps working.",
    alt: "The computer is off: a grey cabinet with a black screen and a red cross; the node beside it glows green and holds the gauge below its red mark, and the aquarium is still lit",
    cols: ["What happened", "Who notices", "What keeps working", "When it is back"],
    rows: {
      internet: ["The internet is gone", "The processes that need a forecast or prices", "All control, alarms, history and the interface on the site. The forecast, the prices and cloud AI wait.", "Nothing to do"],
      computer: ["The computer stopped", "The watchdog board, after 2 seconds: a red LED, sound after a minute", "Nodes, PLCs and machines with their own controller hold their limits. Processes, the Dashboard and the history stand still.", "The board tries a restart three times: after 5, 15 and 30 minutes. The containers start by themselves."],
      node: ["A node fell silent", "The gateway, after 3 seconds: its devices are marked faulty and an alarm comes", "All other nodes and processes. An old value is not passed off as fresh, neither on the screen nor to a SCADA.", "The node answers and its devices are back. Their numbers show how many samples were missed."],
      bus: ["A bus broke", "The gateway: every node beyond the break falls silent at once, sometimes the whole line", "The other buses. On the broken one each node stays within its own limits.", "Modbus is tried every 10 seconds, CAN nodes report by themselves"],
      process: ["One process hung", "The watch over processes: missed ticks, a warning, then an error", "The other processes: each has its own turn and doesn't wait for its neighbour", "Stale commands are not carried out: a process command lives 10 minutes"],
      scada: ["The SCADA above is gone", "The interfaces page: no clients", "The whole site. It runs itself; the SCADA only watches and asks.", "It connects and reads the current values"],
    },
    limits: "What there isn't: a standby computer with hot switchover. Nodes don't store samples either, so what was missed during a break can be counted but not recovered.",
  },
  numbers: {
    eyebrow: "Figures",
    title: "What resources it takes",
    lead: "First what is set in the configuration and firmware. Then what we measured on three computers.",
    set: "Set",
    settings: [
      { value: "1 s", text: "the usual tick of all processes, 850 ms of it for work; 0.5 to 5 s can be set" },
      { value: "2 s", text: "the watchdog board notices a silent computer" },
      { value: "3 s", text: "the gateway notices a silent node" },
      { value: "10 min", text: "a process command's lifetime" },
    ],
    measured: "Measured on the demo, 29 December 2026",
    cols: ["", "Server, 4 vCPU", "Laptop, Core i7", "Raspberry Pi 4, 4 GB"],
    rows: [
      ["One core, 7-Zip, MIPS", "1,910", "3,810", "1,510"],
      ["Average tick", "0.53 s", "0.11 s", "0.38 s"],
      ["Ticks missed out of 60", "about 2", "0", "under 1"],
      ["API requests per tick", "29", "29", "29"],
      ["Processor", "about 1 core of 4", "0.3 core of 4", "1.1 cores of 4"],
      ["Memory", "1.5 GB", "0.9 GB", "about 1 GB"],
    ],
    note: "All three run the same demo, almost all of it simulated. The ticks cover six hours on the server, ten on the laptop and a quarter of an hour on the Raspberry Pi, the processor a minute or less. The server also runs this site and the Raspberry Pi another system of ours, so this is not a race between computers.",
    pi: {
      title: "A Raspberry Pi 4 is enough for the whole demo",
      lead: "We ran it on an ordinary Raspberry Pi 4 with 4 GB of memory. The processes fit into their second, and the demo takes a little over a quarter of the processor.",
      stats: [["750", "devices"], ["154", "nodes"], ["39", "processes"], ["0.38 s", "average tick out of 1 s"]],
      note: "Another system of ours was running beside it, and the processor only reached 44 °C. For permanent work take an SSD instead of an SD card: the database writes all the time. A Raspberry Pi 5 is twice as fast in the 7-Zip benchmark, but we have not run the demo on one yet.",
    },
  },
  start: {
    eyebrow: "First steps",
    title: "Where an integrator starts",
    lead: "The first four steps need no hardware.",
    items: {
      demo: { title: "Look at the demo", text: "A live site: a boiler room, energy, a workshop, aquariums." },
      code: { title: "Read the code", text: "The core is open: the API, the gateway, the processes, the firmware." },
      project: { title: "Create your own project", text: "A repository of its own on top of the core, with your folders." },
      process: { title: "Write a process", text: "One TypeScript file, tried out on a simulation." },
      device: { title: "Connect the first device", text: "Describe its registers or frames and the value is on the Dashboard." },
    },
  },
};

const de: HubExtra = {
  lead: "Zuerst das, was Ingenieure zuerst prüfen: woraus das System besteht, was bei einem Ausfall passiert und wie lange ein Takt dauert. Danach die fünf Plätze, die Rasbora in einer Anlage einnehmen kann, vom eigenständigen Schaltschrank bis zum Knoten unter dem SCADA eines Werks.",
  contents: "Auf dieser Seite",
  nav: { system: "Schema des Systems", properties: "Sechs Eigenschaften", failures: "Was passiert, wenn …", numbers: "Zahlen", roles: "Fünf Plätze im System", start: "Womit anfangen" },
  system: {
    eyebrow: "Aufbau",
    title: "Vom Sensor bis zum Bildschirm",
    lead: "Drei Ebenen: die Geräte, der Rechner vor Ort und die Menschen. Werte gehen nach oben, Befehle nach unten, und beide laufen durch eine API.",
    alt: "Das System im Schnitt, drei Etagen: unten ein Aquarium, eine Wärmepumpe und zwei Knoten am Bus; in der Mitte das Gateway, die Zahnräder der Prozesse und die Datenbank; oben ein Bildschirm, das Gehirn der KI und ein Telefon. Links führt eine türkise Linie Werte nach oben, rechts laufen Befehle auf einer bernsteinfarbenen Linie nach unten",
    labels: {
      alt: "Schema: unten Knoten, fertige Geräte und Simulation; darüber das Gateway EdgeX; dann die API mit den Prozessen, PostgreSQL, Redis und dem Bus RabbitMQ; oben Dashboard, KI und SCADA. Werte gehen nach oben, Befehle nach unten",
      computer: "Ein Rechner vor Ort",
      panel: "Dashboard", panelSub: "Browser, Telefon",
      processes: "Prozesse", processesSub: "Orchestrator, Takt 1 s",
      ai: "KI und MCP", aiSub: "Cloud oder lokal",
      scada: "SCADA, MES", scadaSub: "über Protokollserver",
      api: "API", apiSub: "Rechte, Handbetrieb, Grenzen, Protokoll",
      history: "Verlauf", live: "aktuelle Werte", events: "Ereignisse",
      gateway: "Gateway: EdgeX Foundry", gatewaySub: "device-service: CAN, CANopen, Modbus, MQTT",
      nodes: "Eigene Knoten", nodesSub: "STM32, ESP32",
      ready: "Fertige Geräte", readySub: "SPS, Zähler, Antriebe",
      twin: "Simulation", twinSub: "dasselbe ohne Hardware",
      values: "Werte", commands: "Befehle",
    },
    note: "Jeder Teil ist ein eigener Container. Prozesse greifen nie direkt auf Datenbank oder Geräte zu, nur über die API. Deshalb können sie deren Prüfung nicht umgehen.",
    more: "Der Weg eines Wertes, Schritt für Schritt",
  },
  properties: {
    eyebrow: "Eigenschaften",
    title: "Sechs Entscheidungen, auf denen alles ruht",
    lead: "Jede lässt sich in der Demo oder im Code nachprüfen.",
    items: {
      model: { title: "Ein Modell für alle Busse", text: "Eine Temperatur über CAN, Modbus oder MQTT sieht gleich aus: Gerät, Rolle, Wert, Einheit, Zeit. Wird der Sensor getauscht, bleibt der Prozess, wie er ist.", more: "Protokolle" },
      command: { title: "Ein Weg für jeden Befehl", text: "Mensch, Prozess und KI durchlaufen dieselbe Prüfung: Handbetrieb, Grenzen, verbotene Kombinationen. Im Protokoll steht, wer den Befehl gab.", more: "Der Weg des Befehls" },
      node: { title: "Die Grenzen sitzen im Knoten", text: "Was die Geräte schützt, steht in der Firmware. Der Lichtknoten überschreitet die Leistung eines Kanals nicht, egal, was man ihm befiehlt.", more: "Was ein Knoten tut" },
      extend: { title: "Erweitern, ohne den Kern zu ändern", text: "Gerät, Knoten oder Prozess ist ein eigener Ordner in Ihrem Projekt. Der Kern wird aktualisiert, Ihr Code bleibt Ihrer.", more: "So wird erweitert" },
      simulate: { title: "Simulation statt Hardware", text: "Der Emulator antwortet über echtes Modbus und CANopen. Echte und simulierte Anlage unterscheiden sich in der Adresse der Leitung, der Code ist derselbe.", more: "Der Zwilling des Knotens" },
      open: { title: "Offene Türen nach außen", text: "REST und MCP, für andere Systeme Server für OPC UA und Modbus TCP sowie Knoten für Sparkplug B und CANopen. Die Daten sind nicht eingesperrt.", more: "Gateway zwischen Protokollen" },
    },
    note: "Die Firmware des Lichtknotens ist geschrieben und am Rechner geprüft, auf der Platine selbst lief sie noch nicht. Die Wächterplatine der Steuereinheit arbeitet bereits an einem echten CAN-Bus.",
  },
  failures: {
    eyebrow: "Ausfälle",
    title: "Was passiert, wenn …",
    lead: "Irgendwann geht etwas kaputt. Hier steht, wer es bemerkt und was weiterläuft.",
    alt: "Der Rechner ist aus: ein grauer Schaltschrank mit schwarzem Bildschirm und rotem Kreuz; der Knoten daneben leuchtet grün und hält die Anzeige unter der roten Marke, das Aquarium ist weiter beleuchtet",
    cols: ["Was geschah", "Wer es bemerkt", "Was weiterläuft", "Wenn alles zurück ist"],
    rows: {
      internet: ["Das Internet fällt aus", "Prozesse, die Prognose oder Preise brauchen", "Die ganze Steuerung, Alarme, Verlauf und Oberfläche vor Ort. Prognose, Preise und Cloud-KI warten.", "Es ist nichts zu tun"],
      computer: ["Der Rechner steht", "Die Wächterplatine nach 2 Sekunden: rote LED, nach einer Minute ein Ton", "Knoten, SPS und Maschinen mit eigener Steuerung halten ihre Grenzen. Prozesse, Dashboard und Verlauf stehen.", "Die Platine versucht dreimal einen Neustart: nach 5, 15 und 30 Minuten. Die Container starten von selbst."],
      node: ["Ein Knoten schweigt", "Das Gateway nach 3 Sekunden: Seine Geräte gelten als gestört, ein Alarm kommt", "Alle anderen Knoten und Prozesse. Ein alter Wert wird nicht als frisch ausgegeben, weder am Bildschirm noch gegenüber dem SCADA.", "Der Knoten meldet sich, seine Geräte sind wieder da. Wie viele Messungen fehlen, zeigen ihre Nummern."],
      bus: ["Ein Bus ist unterbrochen", "Das Gateway: Alle Knoten hinter der Bruchstelle schweigen zugleich, manchmal die ganze Leitung", "Die anderen Busse. Am unterbrochenen bleibt jeder Knoten in seinen eigenen Grenzen.", "Modbus wird alle 10 Sekunden geprüft, CAN-Knoten melden sich selbst"],
      process: ["Ein Prozess hängt", "Die Überwachung der Prozesse: verpasste Takte, erst Warnung, dann Fehler", "Die übrigen Prozesse: Jeder ist für sich an der Reihe und wartet nicht auf den Nachbarn", "Veraltete Befehle werden nicht ausgeführt: Ein Prozessbefehl gilt 10 Minuten"],
      scada: ["Das SCADA darüber fehlt", "Die Seite der Schnittstellen: keine Clients", "Die ganze Anlage. Sie steuert sich selbst, das SCADA schaut nur zu und bittet.", "Es verbindet sich und liest die aktuellen Werte"],
    },
    limits: "Was es nicht gibt: einen Reserverechner, der im laufenden Betrieb übernimmt. Knoten speichern auch keine Messungen. Was während einer Unterbrechung fehlt, lässt sich zählen, aber nicht nachholen.",
  },
  numbers: {
    eyebrow: "Zahlen",
    title: "Welche Ressourcen es braucht",
    lead: "Zuerst, was in Einstellungen und Firmware festgelegt ist. Dann, was wir auf drei Rechnern gemessen haben.",
    set: "Festgelegt",
    settings: [
      { value: "1 s", text: "üblicher Takt aller Prozesse, davon 850 ms zum Arbeiten; einstellbar von 0,5 bis 5 s" },
      { value: "2 s", text: "bis die Wächterplatine merkt, dass der Rechner schweigt" },
      { value: "3 s", text: "bis das Gateway merkt, dass ein Knoten schweigt" },
      { value: "10 min", text: "Gültigkeit eines Prozessbefehls" },
    ],
    measured: "Gemessen an der Demo, 29.12.2026",
    cols: ["", "Server, 4 vCPU", "Laptop, Core i7", "Raspberry Pi 4, 4 GB"],
    rows: [
      ["Ein Kern, 7-Zip, MIPS", "1.910", "3.810", "1.510"],
      ["Mittlerer Takt", "0,53 s", "0,11 s", "0,38 s"],
      ["Verpasste Takte von 60", "etwa 2", "0", "weniger als 1"],
      ["API-Anfragen pro Takt", "29", "29", "29"],
      ["Prozessor", "etwa 1 Kern von 4", "0,3 Kerne von 4", "1,1 Kerne von 4"],
      ["Speicher", "1,5 GB", "0,9 GB", "etwa 1 GB"],
    ],
    note: "Auf allen dreien läuft dieselbe Demo, fast alles darin ist simuliert. Die Takte stammen aus sechs Stunden auf dem Server, zehn auf dem Laptop und einer Viertelstunde auf dem Raspberry Pi, die Prozessorwerte aus höchstens einer Minute. Auf dem Server läuft daneben diese Website, auf dem Raspberry Pi ein weiteres System von uns. Ein Wettrennen der Rechner ist das also nicht.",
    pi: {
      title: "Ein Raspberry Pi 4 reicht für die ganze Demo",
      lead: "Wir haben sie auf einem gewöhnlichen Raspberry Pi 4 mit 4 GB Speicher laufen lassen. Die Prozesse schaffen ihre Arbeit innerhalb der Sekunde, und die Demo braucht etwas mehr als ein Viertel des Prozessors.",
      stats: [["750", "Geräte"], ["154", "Knoten"], ["39", "Prozesse"], ["0,38 s", "mittlerer Takt von 1 s"]],
      note: "Daneben lief ein weiteres System von uns, und der Prozessor wurde nur 44 °C warm. Für den Dauerbetrieb nehmen Sie eine SSD statt der SD-Karte: Die Datenbank schreibt ständig. Ein Raspberry Pi 5 ist im 7-Zip-Test doppelt so schnell, aber auf ihm lief die Demo noch nicht.",
    },
  },
  start: {
    eyebrow: "Erste Schritte",
    title: "Womit Integratoren anfangen",
    lead: "Für die ersten vier Schritte braucht es keine Hardware.",
    items: {
      demo: { title: "Die Demo ansehen", text: "Eine laufende Anlage: Heizraum, Energie, Werkstatt, Aquarien." },
      code: { title: "Den Code lesen", text: "Der Kern ist offen: API, Gateway, Prozesse, Firmware." },
      project: { title: "Ein eigenes Projekt anlegen", text: "Ein eigenes Repository auf dem Kern, mit Ihren Ordnern." },
      process: { title: "Einen Prozess schreiben", text: "Eine TypeScript-Datei, in der Simulation erprobt." },
      device: { title: "Das erste Gerät anschließen", text: "Register oder Frames beschreiben, und der Wert steht im Dashboard." },
    },
  },
};

const es: HubExtra = {
  lead: "Primero lo que un ingeniero mira primero: de qué se compone el sistema, qué pasa cuando algo falla y cuánto dura un ciclo. Después, los cinco lugares que Rasbora puede ocupar en una instalación, desde un armario autónomo hasta un nodo bajo el SCADA de una fábrica.",
  contents: "En esta página",
  nav: { system: "Esquema del sistema", properties: "Seis propiedades", failures: "Qué pasa si…", numbers: "Cifras", roles: "Cinco lugares en un sistema", start: "Por dónde empezar" },
  system: {
    eyebrow: "Estructura",
    title: "Del sensor a la pantalla",
    lead: "Tres niveles: los equipos, el ordenador de la instalación y las personas. Los valores suben, las órdenes bajan, y todo pasa por una sola API.",
    alt: "El sistema en sección, tres pisos: abajo un acuario, una bomba de calor y dos nodos en un bus; en medio la pasarela, los engranajes de los procesos y la base de datos; arriba una pantalla, el cerebro de la IA y un teléfono. A la izquierda una línea turquesa sube los valores, a la derecha una ámbar baja las órdenes",
    labels: {
      alt: "Esquema: abajo los nodos, los equipos comerciales y la simulación; encima la pasarela EdgeX; luego la API con los procesos, PostgreSQL, Redis y el bus RabbitMQ; arriba el Panel, la IA y un SCADA. Los valores suben, las órdenes bajan",
      computer: "Un ordenador en la instalación",
      panel: "Panel", panelSub: "navegador, teléfono",
      processes: "Procesos", processesSub: "orquestador, ciclo de 1 s",
      ai: "IA y MCP", aiSub: "en la nube o local",
      scada: "SCADA, MES", scadaSub: "por servidores de protocolo",
      api: "API", apiSub: "permisos, modo manual, límites, registro",
      history: "historial", live: "valores actuales", events: "eventos",
      gateway: "Pasarela: EdgeX Foundry", gatewaySub: "device-service: CAN, CANopen, Modbus, MQTT",
      nodes: "Nodos propios", nodesSub: "STM32, ESP32",
      ready: "Equipos comerciales", readySub: "PLC, contadores, variadores",
      twin: "Simulación", twinSub: "lo mismo sin hardware",
      values: "valores", commands: "órdenes",
    },
    note: "Cada parte es un contenedor aparte. Los procesos nunca tocan la base de datos ni los equipos directamente, solo a través de la API, así que no pueden saltarse sus controles.",
    more: "El camino de un valor, paso a paso",
  },
  properties: {
    eyebrow: "Propiedades",
    title: "Seis decisiones que lo sostienen todo",
    lead: "Cada una se puede comprobar en la demo o en el código.",
    items: {
      model: { title: "Un modelo para todos los buses", text: "Una temperatura por CAN, Modbus o MQTT se ve igual: dispositivo, función, valor, unidad, hora. Se cambia el sensor y el proceso sigue como estaba.", more: "Protocolos" },
      command: { title: "Un solo camino para las órdenes", text: "La persona, el proceso y la IA pasan el mismo control: modo manual, límites, combinaciones prohibidas. En el registro se ve quién dio la orden.", more: "El camino de la orden" },
      node: { title: "Los límites viven en el nodo", text: "Lo que protege el equipo está escrito en el firmware. El nodo de luz no superará la potencia de un canal, le ordenen lo que le ordenen.", more: "Qué hace un nodo" },
      extend: { title: "Ampliar sin tocar el núcleo", text: "Un dispositivo, un nodo o un proceso es una carpeta de su propio proyecto. El núcleo se actualiza y su código sigue siendo suyo.", more: "Cómo ampliarlo" },
      simulate: { title: "Simulación en lugar de hardware", text: "El emulador responde por Modbus y CANopen de verdad. La instalación real y la simulada se diferencian en la dirección de la línea; el código es el mismo.", more: "El gemelo del nodo" },
      open: { title: "Puertas abiertas al exterior", text: "REST y MCP y, para otros sistemas, servidores OPC UA y Modbus TCP y nodos Sparkplug B y CANopen. Los datos no quedan encerrados.", more: "Pasarela entre protocolos" },
    },
    note: "El firmware del nodo de luz está escrito y probado en un ordenador; en la propia placa aún no ha funcionado. La placa vigilante de la unidad de control ya trabaja en un bus CAN real.",
  },
  failures: {
    eyebrow: "Fallos",
    title: "Qué pasa si…",
    lead: "Algún día algo se romperá. Aquí se ve quién lo nota y qué sigue funcionando.",
    alt: "El ordenador está apagado: un armario gris con la pantalla negra y una cruz roja; el nodo de al lado brilla en verde y mantiene el indicador por debajo de la marca roja, y el acuario sigue iluminado",
    cols: ["Qué ocurrió", "Quién lo nota", "Qué sigue funcionando", "Cuando todo vuelve"],
    rows: {
      internet: ["Se va internet", "Los procesos que necesitan previsión o precios", "Todo el control, las alarmas, el historial y la interfaz en el lugar. Esperan la previsión, los precios y la IA en la nube.", "No hay que hacer nada"],
      computer: ["Se para el ordenador", "La placa vigilante, a los 2 segundos: LED rojo y, al minuto, un sonido", "Los nodos, los PLC y las máquinas con control propio mantienen sus límites. Procesos, Panel e historial se detienen.", "La placa intenta reiniciarlo tres veces: a los 5, 15 y 30 minutos. Los contenedores arrancan solos."],
      node: ["Un nodo enmudece", "La pasarela, a los 3 segundos: sus dispositivos pasan a avería y llega una alarma", "Los demás nodos y procesos. Un valor viejo no se da por reciente, ni en pantalla ni ante el SCADA.", "El nodo responde y sus dispositivos vuelven. La numeración indica cuántas medidas faltan."],
      bus: ["Se corta un bus", "La pasarela: callan a la vez todos los nodos tras el corte, a veces la línea entera", "Los otros buses. En el cortado cada nodo sigue dentro de sus propios límites.", "Modbus se prueba cada 10 segundos; los nodos CAN avisan solos"],
      process: ["Un proceso se cuelga", "La vigilancia de los procesos: ciclos perdidos, un aviso y luego un error", "Los demás procesos: cada uno tiene su turno y no espera al vecino", "Las órdenes caducadas no se ejecutan: la orden de un proceso vale 10 minutos"],
      scada: ["Desaparece el SCADA superior", "La página de interfaces: no hay clientes", "Toda la instalación. Se controla sola; el SCADA solo mira y pide.", "Se conecta y lee los valores actuales"],
    },
    limits: "Lo que no hay: un ordenador de reserva con relevo en caliente. Los nodos tampoco guardan medidas, así que lo perdido durante un corte se puede contar, pero no recuperar.",
  },
  numbers: {
    eyebrow: "Cifras",
    title: "Qué recursos necesita",
    lead: "Primero, lo fijado en la configuración y el firmware. Después, lo que hemos medido en tres ordenadores.",
    set: "Fijado",
    settings: [
      { value: "1 s", text: "ciclo habitual de todos los procesos, 850 ms para trabajar; ajustable de 0,5 a 5 s" },
      { value: "2 s", text: "la placa vigilante nota que el ordenador calla" },
      { value: "3 s", text: "la pasarela nota que un nodo calla" },
      { value: "10 min", text: "validez de la orden de un proceso" },
    ],
    measured: "Medido en la demo, 29.12.2026",
    cols: ["", "Servidor, 4 vCPU", "Portátil, Core i7", "Raspberry Pi 4, 4 GB"],
    rows: [
      ["Un núcleo, 7-Zip, MIPS", "1910", "3810", "1510"],
      ["Ciclo medio", "0,53 s", "0,11 s", "0,38 s"],
      ["Ciclos perdidos de 60", "unos 2", "0", "menos de 1"],
      ["Peticiones a la API por ciclo", "29", "29", "29"],
      ["Procesador", "cerca de 1 núcleo de 4", "0,3 núcleos de 4", "1,1 núcleos de 4"],
      ["Memoria", "1,5 GB", "0,9 GB", "cerca de 1 GB"],
    ],
    note: "En los tres funciona la misma demo, casi toda simulada. Los ciclos abarcan seis horas en el servidor, diez en el portátil y un cuarto de hora en la Raspberry Pi; el procesador, un minuto o menos. En el servidor funciona además esta web y en la Raspberry Pi otro sistema nuestro, así que no es una carrera entre ordenadores.",
    pi: {
      title: "Una Raspberry Pi 4 basta para toda la demo",
      lead: "La pusimos en marcha en una Raspberry Pi 4 normal con 4 GB de memoria. Los procesos terminan dentro de su segundo y la demo ocupa algo más de una cuarta parte del procesador.",
      stats: [["750", "dispositivos"], ["154", "nodos"], ["39", "procesos"], ["0,38 s", "ciclo medio, de 1 s"]],
      note: "Al lado funcionaba otro sistema nuestro, y el procesador solo llegó a 44 °C. Para un uso permanente, elija un SSD en lugar de la tarjeta SD: la base de datos escribe sin parar. Una Raspberry Pi 5 es el doble de rápida en la prueba 7-Zip, pero en ella aún no hemos ejecutado la demo.",
    },
  },
  start: {
    eyebrow: "Primeros pasos",
    title: "Por dónde empieza un integrador",
    lead: "Los cuatro primeros pasos no necesitan hardware.",
    items: {
      demo: { title: "Ver la demo", text: "Una instalación viva: sala de calderas, energía, taller, acuarios." },
      code: { title: "Leer el código", text: "El núcleo es abierto: API, pasarela, procesos, firmware." },
      project: { title: "Crear su propio proyecto", text: "Un repositorio aparte sobre el núcleo, con sus carpetas." },
      process: { title: "Escribir un proceso", text: "Un archivo TypeScript, probado en simulación." },
      device: { title: "Conectar el primer dispositivo", text: "Se describen sus registros o tramas y el valor aparece en el Panel." },
    },
  },
};

const BY_LOCALE: Record<Locale, HubExtra> = { uk, en, de, es };
export const hubExtra = (locale: Locale): HubExtra => BY_LOCALE[locale] ?? en;
