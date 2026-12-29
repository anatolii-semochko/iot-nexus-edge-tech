// The home page's blocks revised by the site's own map of pages (2026-12-29, the user): the "what it is" cards, the six
// layers in one line each (under the wide picture, `layers-steps`), the metal shop's block, the calculators. The rest of
// the page's words - `ui.ts` home.
import type { Locale } from "./config";

export interface HomeCard {
  tag: string;
  title: string;
  text: string;
  more: string;
}
export interface HomeBlocks {
  // the platform -> the protocols; the integrations; who may do what -> the network and its limits
  cards: [HomeCard, HomeCard, HomeCard];
  layers: { tag: string; title: string; text: string }[];
  // {freed}, {payback} - src/data/factory-economics.ts, the demo shop
  factory: { tag: string; title: string; text: string; figure: string; figureNote: string; points: string[]; more: string; demo: string; alt: string };
  calcs: { title: string; lead: string; items: { title: string; text: string }[] };
}

const HOME_BLOCKS: Record<Locale, HomeBlocks> = {
  uk: {
    cards: [
      { tag: "Платформа", title: "Говорить мовою вашого обладнання", text: "CAN, CANopen, Modbus RTU і TCP, MQTT - до пристроїв; OPC UA і Sparkplug B - до SCADA та MES. Невеликий об'єкт стартує на дешевих вузлах STM32 і ESP32 та Raspberry Pi, а те саме ядро веде складні промислові процеси.", more: "Протоколи" },
      { tag: "Інтеграції", title: "Бачить усе, що діється довкола об'єкта", text: "Погода, ціни й тарифи на енергію, календарі, бухгалтерія, звітність. А через MCP та API весь об'єкт стає одним розумним вузлом більшої системи.", more: "Інтеграції та ШІ" },
      { tag: "Безпека", title: "Спершу межі, потім функції", text: "Керування працює на місці, навіть без інтернету. Хто що бачить і чим керує, визначають ролі, а ШІ діє лише там, де йому дозволили. Кожна дія лишається в журналі.", more: "Мережа і безпека" },
    ],
    layers: [
      { tag: "01 / Поле", title: "Пристрої та вузли", text: "Датчику чи помпі не потрібен свій контролер: їх обслуговує вузол за кілька євро." },
      { tag: "02 / Шлюз", title: "Один вхід для всіх", text: "Через нього заходять усі шини, а ще ціни, погода й календарі." },
      { tag: "03 / Модель", title: "Двійник об'єкта", text: "Кожен пристрій може бути справжнім або симульованим." },
      { tag: "04 / Шина й історія", title: "Видно все й одразу", text: "Кожне значення й команда - на екрані та в історії." },
      { tag: "05 / Процеси", title: "Керує без вас", text: "Працює без інтернету й не порушує правил безпеки." },
      { tag: "06 / Люди й ШІ", title: "Спільна картина", text: "Людина й ШІ бачать ті самі дані, кожен у своїх межах." },
    ],
    factory: {
      tag: "Металообробний цех - наживо в демо",
      title: "Цех, який сам кличе людину, коли вона потрібна",
      text: "ЧПК, лінія анодування з краном, піч, хімія й контроль якості працюють за одним планом. Машина робить те, що повторюється, людина - те, що потребує рук і досвіду.",
      figure: "{freed} людино-годин на місяць",
      figureNote: "Розрахунок для цеху з демо: стільки ручної роботи бере на себе автоматика. Вкладення окупаються приблизно за {payback} міс.",
      points: ["Що автоматизовано на кожній дільниці й що лишається людям", "Вкладення, години й окупність: звідки взялися цифри"],
      more: "Оглянути цех",
      demo: "Цех у демо",
      alt: "Металообробний цех у розрізі: склад, пила, верстати ЧПК, лінія анодування з краном, піч, пакування",
    },
    calcs: {
      title: "Порахуйте для себе",
      lead: "Три калькулятори без реєстрації. Підставте свої цифри й побачите, чи воно того варте.",
      items: [
        { title: "Сонце, вітер і батареї", text: "Скільки панелей, вітряків і батарей окупиться саме у вас" },
        { title: "Опалення", text: "Термостат, графік чи план за цінами й погодою: що дешевше" },
        { title: "Автоматизація цеху", text: "Скільки годин звільниться і коли повернуться вкладення" },
      ],
    },
  },
  en: {
    cards: [
      { tag: "Platform", title: "It speaks your equipment's language", text: "CAN, CANopen, Modbus RTU and TCP and MQTT to the devices; OPC UA and Sparkplug B to a SCADA or an MES. A small site starts on cheap STM32 and ESP32 nodes and a Raspberry Pi, and the same core runs complex industrial processes.", more: "Protocols" },
      { tag: "Integrations", title: "Connected to everything around it", text: "Weather, energy prices and tariffs, calendars, accounting, reports. And through MCP and the API the whole site becomes one smart node of a bigger system.", more: "Integrations and AI" },
      { tag: "Security", title: "Limits first, features second", text: "Control runs on site, even without the internet. Roles decide who sees what and who controls what, and the AI acts only where it is allowed to. Every action stays in the log.", more: "Network and security" },
    ],
    layers: [
      { tag: "01 / Field", title: "Devices and nodes", text: "A sensor or a pump needs no controller of its own: a node for a few euros serves it." },
      { tag: "02 / Gateway", title: "One way in for all", text: "Every bus comes in here, and so do prices, weather and calendars." },
      { tag: "03 / Model", title: "The site's twin", text: "Any device can be real or simulated." },
      { tag: "04 / Bus and history", title: "All of it, at once", text: "Every value and command is on the screen and in the history." },
      { tag: "05 / Processes", title: "Runs without you", text: "Works without the internet and never breaks a safety rule." },
      { tag: "06 / People and AI", title: "One shared picture", text: "People and the AI see the same data, each within their limits." },
    ],
    factory: {
      tag: "Metal shop - live in the demo",
      title: "A shop that calls a person when one is needed",
      text: "The CNC machines, the anodizing line with its hoist, the oven, the chemistry and the quality control follow one plan. The machine does what repeats, people do what takes hands and experience.",
      figure: "{freed} person-hours a month",
      figureNote: "Calculated for the demo's shop: the manual work that automation takes over. The investment pays back in about {payback} months.",
      points: ["What is automated in each area and what stays with people", "Investment, hours and payback: where the figures come from"],
      more: "Look round the shop",
      demo: "The shop in the demo",
      alt: "A metal shop seen from above: the stock, the saw, the CNC machines, the anodizing line with its hoist, the oven, the packing",
    },
    calcs: {
      title: "Work it out for yourself",
      lead: "Three calculators, no sign-up. Put in your own figures and see whether it is worth it.",
      items: [
        { title: "Sun, wind and batteries", text: "How many panels, turbines and batteries pay off at your site" },
        { title: "Heating", text: "A thermostat, a timetable or a plan by price and weather: which costs less" },
        { title: "Shop automation", text: "How many hours it frees and when the investment comes back" },
      ],
    },
  },
  de: {
    cards: [
      { tag: "Plattform", title: "Spricht die Sprache Ihrer Anlagen", text: "CAN, CANopen, Modbus RTU und TCP sowie MQTT zu den Geräten, OPC UA und Sparkplug B zu SCADA und MES. Eine kleine Anlage startet mit günstigen STM32- und ESP32-Knoten und einem Raspberry Pi, und derselbe Kern führt komplexe Industrieprozesse.", more: "Protokolle" },
      { tag: "Integrationen", title: "Mit allem ringsum verbunden", text: "Wetter, Energiepreise und Tarife, Kalender, Buchhaltung, Berichte. Und über MCP und die API wird die ganze Anlage zu einem intelligenten Knoten eines größeren Systems.", more: "Integrationen und KI" },
      { tag: "Sicherheit", title: "Erst die Grenzen, dann die Funktionen", text: "Gesteuert wird vor Ort, auch ohne Internet. Rollen legen fest, wer was sieht und wer was steuert, und die KI handelt nur dort, wo sie darf. Jede Aktion bleibt im Protokoll.", more: "Netzwerk und Sicherheit" },
    ],
    layers: [
      { tag: "01 / Feld", title: "Geräte und Knoten", text: "Sensor und Pumpe brauchen keinen eigenen Controller: Ein Knoten für wenige Euro genügt." },
      { tag: "02 / Gateway", title: "Ein Zugang für alle", text: "Hier kommen alle Busse herein, dazu Preise, Wetter und Kalender." },
      { tag: "03 / Modell", title: "Der Zwilling", text: "Jedes Gerät kann echt oder simuliert sein." },
      { tag: "04 / Bus und Historie", title: "Alles sofort sichtbar", text: "Jeder Wert und jeder Befehl steht auf dem Bildschirm und in der Historie." },
      { tag: "05 / Prozesse", title: "Steuert ohne Sie", text: "Läuft ohne Internet und bricht keine Sicherheitsregel." },
      { tag: "06 / Menschen und KI", title: "Ein gemeinsames Bild", text: "Mensch und KI sehen dieselben Daten, jeder in seinen Grenzen." },
    ],
    factory: {
      tag: "Metallwerkstatt - live in der Demo",
      title: "Eine Halle, die den Menschen ruft, wenn sie ihn braucht",
      text: "CNC-Maschinen, Eloxallinie mit Kran, Ofen, Chemie und Qualitätskontrolle folgen einem Plan. Die Maschine übernimmt, was sich wiederholt, der Mensch, was Hände und Erfahrung verlangt.",
      figure: "{freed} Arbeitsstunden im Monat",
      figureNote: "Berechnet für die Halle aus der Demo: So viel Handarbeit übernimmt die Automatik. Die Investition zahlt sich in etwa {payback} Monaten zurück.",
      points: ["Was in jedem Bereich automatisiert ist und was bei den Menschen bleibt", "Investition, Stunden und Amortisation: woher die Zahlen kommen"],
      more: "Die Halle ansehen",
      demo: "Die Halle in der Demo",
      alt: "Eine Metallwerkstatt von oben: Lager, Säge, CNC-Maschinen, Eloxallinie mit Kran, Ofen, Verpackung",
    },
    calcs: {
      title: "Rechnen Sie selbst nach",
      lead: "Drei Rechner ohne Anmeldung. Setzen Sie Ihre Zahlen ein und sehen Sie, ob es sich lohnt.",
      items: [
        { title: "Sonne, Wind und Batterien", text: "Wie viele Module, Windräder und Batterien sich bei Ihnen lohnen" },
        { title: "Heizung", text: "Thermostat, Zeitplan oder ein Plan nach Preis und Wetter: was billiger ist" },
        { title: "Automatisierte Werkstatt", text: "Wie viele Stunden frei werden und wann das Geld zurück ist" },
      ],
    },
  },
  es: {
    cards: [
      { tag: "Plataforma", title: "Habla el idioma de sus equipos", text: "CAN, CANopen, Modbus RTU y TCP y MQTT hacia los dispositivos; OPC UA y Sparkplug B hacia un SCADA o un MES. Una instalación pequeña arranca con nodos STM32 y ESP32 baratos y una Raspberry Pi, y el mismo núcleo lleva procesos industriales complejos.", more: "Protocolos" },
      { tag: "Integraciones", title: "Conectado con todo lo que lo rodea", text: "El tiempo, los precios y tarifas de la energía, calendarios, contabilidad, informes. Y a través de MCP y la API, toda la instalación pasa a ser un nodo inteligente de un sistema mayor.", more: "Integraciones e IA" },
      { tag: "Seguridad", title: "Primero los límites, luego las funciones", text: "El control funciona en el sitio, incluso sin internet. Los roles deciden quién ve qué y quién controla qué, y la IA actúa solo donde se le permite. Cada acción queda en el registro.", more: "Red y seguridad" },
    ],
    layers: [
      { tag: "01 / Campo", title: "Dispositivos y nodos", text: "Un sensor o una bomba no necesitan controlador propio: los atiende un nodo de pocos euros." },
      { tag: "02 / Pasarela", title: "Una entrada para todos", text: "Por aquí entran todos los buses, y también precios, tiempo y calendarios." },
      { tag: "03 / Modelo", title: "El gemelo", text: "Cada dispositivo puede ser real o simulado." },
      { tag: "04 / Bus e historial", title: "Todo a la vista", text: "Cada valor y cada orden, en pantalla y en el historial." },
      { tag: "05 / Procesos", title: "Controla sin usted", text: "Funciona sin internet y no rompe ninguna regla de seguridad." },
      { tag: "06 / Personas e IA", title: "Una imagen común", text: "Las personas y la IA ven los mismos datos, cada cual en sus límites." },
    ],
    factory: {
      tag: "Taller de metal - en vivo en la demo",
      title: "Un taller que llama a la persona cuando hace falta",
      text: "Las máquinas CNC, la línea de anodizado con su grúa, el horno, la química y el control de calidad siguen un solo plan. La máquina hace lo que se repite; las personas, lo que pide manos y experiencia.",
      figure: "{freed} horas de trabajo al mes",
      figureNote: "Calculado para el taller de la demo: el trabajo manual que asume la automatización. La inversión se recupera en unos {payback} meses.",
      points: ["Qué está automatizado en cada zona y qué queda para las personas", "Inversión, horas y amortización: de dónde salen las cifras"],
      more: "Recorrer el taller",
      demo: "El taller en la demo",
      alt: "Un taller de metal visto desde arriba: el almacén, la sierra, las máquinas CNC, la línea de anodizado con su grúa, el horno, el embalaje",
    },
    calcs: {
      title: "Calcúlelo para su caso",
      lead: "Tres calculadoras sin registro. Ponga sus cifras y vea si le compensa.",
      items: [
        { title: "Sol, viento y baterías", text: "Cuántos paneles, aerogeneradores y baterías compensan en su caso" },
        { title: "Calefacción", text: "Termostato, horario o un plan por precio y tiempo: qué sale más barato" },
        { title: "Automatización del taller", text: "Cuántas horas libera y cuándo se recupera la inversión" },
      ],
    },
  },
};
export const homeBlocks = (locale: Locale): HomeBlocks => HOME_BLOCKS[locale];
