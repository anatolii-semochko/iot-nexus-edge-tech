// The site's block-links (components/LinkBlocks.astro, 2026-12-29, the user): the topic pages offered where a text leads to
// them, instead of a long column in the footer. The title - the page's own short name, the line - what one finds there.
import { aiControl } from "./ai-control";
import type { Locale } from "./config";
import { engineers } from "./engineers";
import { heating } from "./heating";
import { learning } from "./learning";
import { processes } from "./processes";
import { sizing } from "./sizing";
import { t } from "./ui";

export const LINK_BLOCKS = {
  protocols: "/protocols/",
  architectures: "/architectures/",
  ai: "/ai-control/",
  learning: "/learning-from-data/",
  energy: "/energy-sizing/",
  heating: "/heating-planning/",
  processes: "/processes/",
  fast: "/processes/fast-control/",
  engineers: "/engineers/",
  // the two doors into the documentation (2026-12-31, the user: the way must be seen, not only exist)
  start: "/engineers/#begin",
  device: "/docs/adding-devices/",
  errors: "/docs/troubleshooting/",
  dataflow: "/engineers/data-flow/",
  standalone: "/architectures/standalone/",
  security: "/architectures/network-security/",
  reliability: "/architectures/reliability/",
  controller: "/architectures/controller/",
  factory: "/solutions/factory/",
  economics: "/solutions/factory/economics/#calculator",
  costs: "/solutions/energy-costs/",
  slow: "/solutions/slow-processes/",
  equipment: "/your-equipment/",
  unit: "/hardware/control-unit/",
  dose: "/solutions/aquarium/light-dose/",
  autonomy: "/solutions/aquarium/autonomy/",
} as const;
export type LinkBlock = keyof typeof LINK_BLOCKS;

const TEXTS: Record<Locale, Record<Exclude<LinkBlock, "engineers" | OwnTitle>, string>> = {
  uk: {
    protocols: "Modbus, CANopen, MQTT, OPC UA: що підключити і як",
    architectures: "Де стоїть Rasbora: сама, поруч із PLC чи під SCADA",
    ai: "Сім шарів між порадою асистента і клапаном",
    learning: "Прогноз, факт, розбір дня: коло, яке щодня уточнює план",
    energy: "Калькулятор: скільки панелей, вітряків і батарей окупиться",
    heating: "Калькулятор: термостат, графік чи план за цінами й погодою",
    processes: "Логіка керування: такт, типи, готові процеси і власний",
  },
  en: {
    protocols: "Modbus, CANopen, MQTT, OPC UA: what to connect and how",
    architectures: "Where Rasbora stands: alone, beside a PLC or under a SCADA",
    ai: "Seven layers between the assistant's advice and a valve",
    learning: "Forecast, fact, the day's review: a loop that sharpens the plan",
    energy: "Calculator: how many panels, turbines and batteries pay off",
    heating: "Calculator: thermostat, timetable or a plan by price and weather",
    processes: "The control logic: the tick, the types, ready ones and your own",
  },
  de: {
    protocols: "Modbus, CANopen, MQTT, OPC UA: was sich wie anschließen lässt",
    architectures: "Wo Rasbora steht: allein, neben einer SPS oder unter SCADA",
    ai: "Sieben Schichten zwischen dem Rat des Assistenten und dem Ventil",
    learning: "Prognose, Ergebnis, Tagesauswertung: So wird der Plan genauer",
    energy: "Rechner: wie viele Module, Windräder und Batterien sich lohnen",
    heating: "Rechner: Thermostat, Zeitplan oder ein Plan nach Preis und Wetter",
    processes: "Die Steuerungslogik: Takt, Arten, fertige und eigene Prozesse",
  },
  es: {
    protocols: "Modbus, CANopen, MQTT, OPC UA: qué conectar y cómo",
    architectures: "Dónde está Rasbora: sola, junto a un PLC o bajo un SCADA",
    ai: "Siete capas entre el consejo del asistente y la válvula",
    learning: "Previsión, resultado, repaso del día: así se afina el plan",
    energy: "Calculadora: cuántos paneles, aerogeneradores y baterías compensan",
    heating: "Calculadora: termostato, horario o un plan por precio y tiempo",
    processes: "La lógica de control: el ciclo, los tipos, los listos y el propio",
  },
};

// [title, line] by language (2026-12-30: the pages worth reading next, wherever a text touches their subject)
type OwnTitle = "fast" | "errors" | "start" | "device" | "dataflow" | "standalone" | "security" | "reliability" | "controller" | "factory" | "economics" | "costs" | "slow" | "equipment" | "unit" | "dose" | "autonomy";
const PAGES: Record<OwnTitle, Record<Locale, [string, string]>> = {
  reliability: {
    uk: ["Коли центр зупинився", "Шари захисту, самостійні сегменти і другий центр у планах"],
    en: ["When the centre has stopped", "Layers of protection, independent segments, a second centre planned"],
    de: ["Wenn die Zentrale steht", "Schutzschichten, selbstständige Segmente, zweite Zentrale geplant"],
    es: ["Cuando el centro se para", "Capas de protección, segmentos independientes y un segundo centro previsto"],
  },
  fast: {
    uk: ["Коли секунди замало", "Швидкий контур у вузлі, PLC або власному сервісі"],
    en: ["When a second is too long", "The fast loop in a node, a PLC or a service of its own"],
    de: ["Wenn eine Sekunde zu lang ist", "Der schnelle Regelkreis im Knoten, in der SPS oder im eigenen Dienst"],
    es: ["Cuando un segundo es demasiado", "El lazo rápido en un nodo, un PLC o un servicio propio"],
  },
  start: {
    uk: ["Встановити безкоштовно", "Без реєстрації й обладнання: одна команда на вашому комп'ютері"],
    en: ["Install for free", "No sign-up, no hardware: one command on your computer"],
    de: ["Kostenlos installieren", "Ohne Anmeldung, ohne Hardware: ein Befehl auf Ihrem Computer"],
    es: ["Instalar gratis", "Sin registro ni equipos: un comando en su ordenador"],
  },
  device: {
    uk: ["Додати свій пристрій", "Опис, шина, перевірка в симуляторі, потім справжнє залізо"],
    en: ["Add your device", "The description, the bus, a check in the simulator, then the real one"],
    de: ["Eigenes Gerät hinzufügen", "Beschreibung, Bus, Prüfung im Simulator, dann die echte Hardware"],
    es: ["Añadir su dispositivo", "La descripción, el bus, la prueba en el simulador y luego el real"],
  },
  errors: {
    uk: ["Помилки й рішення", "Що означає повідомлення і що зробити: запуск, шини, команди, ШІ"],
    en: ["Errors and fixes", "What a message means and what to do: the start, the buses, commands, the AI"],
    de: ["Fehler und Lösungen", "Was eine Meldung bedeutet und was zu tun ist: Start, Busse, Befehle, KI"],
    es: ["Errores y soluciones", "Qué significa un mensaje y qué hacer: arranque, buses, órdenes, IA"],
  },
  dataflow: {
    uk: ["Обмін даними", "Шість схем: хто, що й кому передає всередині системи"],
    en: ["Data exchange", "Six schemes: who passes what to whom inside the system"],
    de: ["Datenaustausch", "Sechs Schemata: wer im System wem was übergibt"],
    es: ["Intercambio de datos", "Seis esquemas: quién pasa qué a quién dentro del sistema"],
  },
  standalone: {
    uk: ["Автономний об'єкт", "Що працює без інтернету і хто за цим стежить"],
    en: ["A standalone site", "What works without the internet and who watches over it"],
    de: ["Autarke Anlage", "Was ohne Internet läuft und wer darauf achtet"],
    es: ["Instalación autónoma", "Qué funciona sin internet y quién lo vigila"],
  },
  security: {
    uk: ["Мережа і безпека", "Зони, порти, права і віддалений доступ"],
    en: ["Network and security", "Zones, ports, rights and remote access"],
    de: ["Netzwerk und Sicherheit", "Zonen, Ports, Rechte und Fernzugriff"],
    es: ["Red y seguridad", "Zonas, puertos, permisos y acceso remoto"],
  },
  controller: {
    uk: ["Центр керування", "Як система працює поруч із PLC і хто за що відповідає"],
    en: ["The control centre", "How the system works beside a PLC and who answers for what"],
    de: ["Leitzentrale", "Wie das System neben einer SPS arbeitet und wer wofür zuständig ist"],
    es: ["Centro de control", "Cómo trabaja el sistema junto a un PLC y quién responde de qué"],
  },
  factory: {
    uk: ["Фабрика", "Металообробний цех у демо: хто що робить і де чекає"],
    en: ["The factory", "A metal shop in the demo: who does what and who waits"],
    de: ["Fabrik", "Eine Metallwerkstatt in der Demo: wer was tut und wer wartet"],
    es: ["Fábrica", "Un taller de metal en la demo: quién hace qué y quién espera"],
  },
  economics: {
    uk: ["Окупність автоматизації", "Калькулятор: скільки годин звільниться і коли повернуться гроші"],
    en: ["Automation payback", "Calculator: the hours freed and when the money comes back"],
    de: ["Amortisation der Automatisierung", "Rechner: wie viele Stunden frei werden und wann sich das Geld lohnt"],
    es: ["Amortización de la automatización", "Calculadora: cuántas horas se liberan y cuándo vuelve el dinero"],
  },
  costs: {
    uk: ["Витрати на енергію", "Стратегії на кожен день і економія, порахована в грошах"],
    en: ["Energy costs", "A strategy for each day and the savings counted in money"],
    de: ["Energiekosten", "Eine Strategie für jeden Tag und die Ersparnis in Geld"],
    es: ["Costes de energía", "Una estrategia para cada día y el ahorro contado en dinero"],
  },
  slow: {
    uk: ["Повільні процеси", "Коли результат видно за тижні: камера, ШІ й обережні кроки"],
    en: ["Slow processes", "When the result shows in weeks: a camera, the AI and careful steps"],
    de: ["Langsame Prozesse", "Wenn sich das Ergebnis erst nach Wochen zeigt: Kamera, KI, kleine Schritte"],
    es: ["Procesos lentos", "Cuando el resultado se ve en semanas: cámara, IA y pasos prudentes"],
  },
  equipment: {
    uk: ["Ваше обладнання", "Купити нове чи дати старій машині нове керування"],
    en: ["Your equipment", "Buy a new machine or give the old one new control"],
    de: ["Ihre Maschinen", "Neu kaufen oder der alten Maschine eine neue Steuerung geben"],
    es: ["Su equipo", "Comprar una máquina nueva o dar a la vieja un control nuevo"],
  },
  unit: {
    uk: ["Блок керування", "Raspberry Pi з живленням 24 В, сторожем і CAN на одній платі"],
    en: ["The control unit", "A Raspberry Pi with 24 V power, a watchdog and CAN on one board"],
    de: ["Steuereinheit", "Raspberry Pi mit 24 V, Watchdog und CAN auf einer Platine"],
    es: ["Unidad de control", "Raspberry Pi con 24 V, watchdog y CAN en una placa"],
  },
  dose: {
    uk: ["Світло як доза", "Чому для рослин рахують Wh на добу, а не відсотки"],
    en: ["Light as a dose", "Why plants need Wh per day, not percent"],
    de: ["Licht als Dosis", "Warum für Pflanzen Wh pro Tag zählen und nicht Prozent"],
    es: ["La luz como dosis", "Por qué a las plantas se les cuentan Wh al día y no porcentajes"],
  },
  autonomy: {
    uk: ["Рік без рутини", "Акваріум, що сам живе рік: вода, добрива, CO2"],
    en: ["A year without routine", "A tank that lives a year by itself: water, fertilizers, CO2"],
    de: ["Ein Jahr ohne Routine", "Ein Aquarium, das ein Jahr allein lebt: Wasser, Dünger, CO2"],
    es: ["Un año sin rutina", "Un acuario que vive un año solo: agua, abonos, CO2"],
  },
};

export function linkBlock(locale: Locale, key: LinkBlock): { title: string; text: string; to: string } {
  if (key in PAGES) {
    const [title, text] = PAGES[key as OwnTitle][locale];
    return { title, text, to: LINK_BLOCKS[key] };
  }
  const own = key as Exclude<LinkBlock, OwnTitle>;
  const nav = t(locale).nav;
  const title = {
    protocols: () => nav.protocols,
    architectures: () => nav.architectures,
    ai: () => aiControl(locale).hero.eyebrow,
    learning: () => learning(locale).hero.eyebrow,
    energy: () => sizing(locale).hero.eyebrow,
    heating: () => heating(locale).hero.eyebrow,
    processes: () => processes(locale).hero.eyebrow,
    engineers: () => engineers(locale).hero.eyebrow,
  }[own]();
  return { title, text: own === "engineers" ? engineers(locale).short : TEXTS[locale][own], to: LINK_BLOCKS[key] };
}

/** All of them in a language - for scripts/check-lang.mjs. */
export const linkBlocks = (locale: Locale) => (Object.keys(LINK_BLOCKS) as LinkBlock[]).map((k) => linkBlock(locale, k));
