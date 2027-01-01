// The standalone page's blocks of 2026-12-29 (the user): what such a site is, the AI on the site's own hardware, the computer it
// all stands on. The accelerators' figures - their makers' pages (SOURCES below); what Rasbora speaks - a server with OpenAI's API
// (Rasbora AGENTS.md "Connections and clients"); no accelerator was tried with it yet - say so.
import type { Locale } from "../config";
import type { FSource } from "../factory/types";
import type { ArchSection } from "./types";

export const EXTRA_SOURCES: FSource[] = [
  { title: "Raspberry Pi - AI HAT+ (Hailo-8L 13 TOPS, Hailo-8 26 TOPS)", url: "https://www.raspberrypi.com/products/ai-hat/" },
  { title: "Raspberry Pi - AI HAT+ 2 (Hailo-10H 40 TOPS, 8 GB)", url: "https://www.raspberrypi.com/products/ai-hat-plus-2/" },
  { title: "Jeff Geerling - Raspberry Pi's new AI HAT adds 8 GB of RAM for local LLMs (measurements)", url: "https://jeffgeerling.com/blog/2026/raspberry-pi-ai-hat-2" },
  { title: "NVIDIA - Jetson Orin Nano Super Developer Kit", url: "https://www.nvidia.com/en-us/autonomous-machines/embedded-systems/jetson-orin/nano-super-developer-kit/" },
  { title: "Ollama - OpenAI compatibility (tools, vision)", url: "https://docs.ollama.com/api/openai-compatibility" },
];

export interface StandaloneExtra {
  sites: ArchSection;
  ai: ArchSection;
  hardware: ArchSection;
  offlineAlt: string;
}

const LINKS = {
  aquarium: "/solutions/aquarium/",
  heating: "/heating-planning/",
  energy: "/solutions/energy-costs/",
  shop: "/solutions/factory/",
  processes: "/processes/",
  aiControl: "/ai-control/",
  connections: "/docs/ai/connections/",
  pi: "/hardware/raspberry-pi/",
  unit: "/hardware/control-unit/",
  hub: "/hardware/",
};

const uk: StandaloneExtra = {
  offlineAlt: "Під скляним куполом працюють шафа Rasbora, будинок і теплова помпа, з'єднані кабелями; назовні від хмари звисає обірваний кабель із червоним хрестиком",
  sites: {
    id: "sites",
    eyebrow: "Приклади",
    title: "Що може стояти саме по собі",
    paragraphs: ["Кожен із цих об'єктів у демо працює на своїх процесах, без жодної системи над ним."],
    cards: [
      { title: "Акваріум", text: "Світло, CO2, добрива й підміна води. Місяцями сам, поки ви у від'їзді.", to: LINKS.aquarium },
      { title: "Котельня чи будинок", text: "Теплові помпи, баки й кімнати за одним планом на добу.", to: LINKS.heating },
      { title: "Енергосистема", text: "Сонце, вітер, батарея й мережа: коли зберігати, а коли продавати.", to: LINKS.energy },
      { title: "Невеликий цех", text: "Верстати, хімія, сушильна піч і стиснене повітря в одному вікні.", to: LINKS.shop },
    ],
    see: [{ label: "Процеси, які всім цим керують", to: LINKS.processes }],
  },
  ai: {
    id: "local-ai",
    eyebrow: "Локальний ШІ",
    title: "ШІ, якому не потрібна хмара",
    paragraphs: [
      "Модель може працювати на самому об'єкті: на платі-прискорювачі, на комп'ютері з відеокартою чи на сервері в тій самій мережі. Тоді асистент відповідає без інтернету, а дані й знімки нікуди не виходять.",
      "Rasbora під'єднується до будь-якого сервера моделей з API, сумісним з OpenAI: Ollama, LM Studio, vLLM. Вкажіть його адресу в налаштуваннях ШІ, і асистент перейде на нього.",
    ],
    picture: "ai",
    alt: "Raspberry Pi з платою-прискорювачем зверху, над нею світиться мозок ШІ; ліворуч камера на штативі дивиться на шестерню, праворуч у локальній мережі стоять сервер моделей і телефон",
    cards: [
      { title: "Raspberry Pi 5 + AI HAT+", text: "13 або 26 TOPS. Розпізнає предмети на відео просто на місці: чи закриті двері, чи є деталь, чи людина в зоні. Для мовних моделей ця плата не призначена." },
      { title: "Raspberry Pi 5 + AI HAT+ 2", text: "40 TOPS і власні 8 ГБ пам'яті. Тягне невеликі мовні моделі й моделі зору. У незалежних тестах процесор самого Pi 5 часто був не повільнішим, тож не чекайте дива." },
      { title: "NVIDIA Jetson Orin Nano Super", text: "Маленький комп'ютер на 67 TOPS і 8 ГБ. На ньому працює Ollama з невеликими моделями, тож він може стояти поруч як сервер ШІ." },
      { title: "Комп'ютер з відеокартою", text: "Один на весь будинок чи цех. Більша модель краще працює з інструментами асистента, і саме з цього варіанта радимо починати." },
    ],
    points: [
      "Модель має вміти викликати інструменти (tool calling), інакше асистент розмовлятиме, але не побачить системи.",
      "Для знімків із камери потрібна модель, що розуміє зображення.",
      "Мала модель помиляється частіше. Захист від помилок той самий: ролі, підтвердження людини, перевірка кожної команди.",
      "Прискорювачі Raspberry Pi й Jetson ми з Rasbora ще не випробували. Для плат Hailo потрібен їхній власний сервер, а його сумісність треба перевірити.",
    ],
    see: [{ label: "Повноваження ШІ та захист від помилок", to: LINKS.aiControl }, { label: "Під'єднати локальну модель", to: LINKS.connections }],
  },
  hardware: {
    id: "hardware",
    eyebrow: "Залізо",
    title: "На чому все це стоїть",
    paragraphs: ["Почати можна з плати за кілька десятків євро, а перейти на промисловий комп'ютер, не змінюючи програми."],
    picture: "hardware",
    alt: "Стадії контролера Raspberry Pi: чип, плата, плата у відкритому корпусі, велика шафа в центрі стіни серед менших панелей",
    cards: [
      { title: "Raspberry Pi чи сервер", text: "Від голої плати до контролера на DIN-рейці й сервера: характеристики і що обрати.", to: LINKS.pi },
      { title: "Блок керування", text: "Шафа зі сторожовою платою: стежить за комп'ютером, світить, пищить і перезапускає його.", to: LINKS.unit },
      { title: "Усе обладнання", text: "Вузли на STM32 та ESP32. Вони дбають про безпеку, навіть коли комп'ютер мовчить.", to: LINKS.hub },
    ],
  },
};

const en: StandaloneExtra = {
  offlineAlt: "Under a glass dome the Rasbora cabinet, a house and a heat pump go on working, joined by cables; outside, a cut cable hangs from a cloud beside a red cross",
  sites: {
    id: "sites",
    eyebrow: "Examples",
    title: "What can stand on its own",
    paragraphs: ["In the demo each of these runs on its own processes, with no system above it."],
    cards: [
      { title: "An aquarium", text: "Light, CO2, fertilizers and water changes. For months by itself while you are away.", to: LINKS.aquarium },
      { title: "A boiler room or a house", text: "Heat pumps, tanks and rooms on one plan for the day.", to: LINKS.heating },
      { title: "An energy system", text: "Sun, wind, a battery and the grid: when to store and when to sell.", to: LINKS.energy },
      { title: "A small workshop", text: "Machines, chemistry, a drying oven and compressed air in one window.", to: LINKS.shop },
    ],
    see: [{ label: "The processes that run all this", to: LINKS.processes }],
  },
  ai: {
    id: "local-ai",
    eyebrow: "Local AI",
    title: "AI that needs no cloud",
    paragraphs: [
      "The model can run right on the site: on an accelerator board, on a computer with a graphics card or on a server in the same network. The assistant then answers without the internet, and neither data nor pictures leave the place.",
      "Rasbora connects to any model server with an OpenAI-compatible API: Ollama, LM Studio, vLLM. Give its address in the AI settings and the assistant moves over to it.",
    ],
    picture: "ai",
    alt: "A Raspberry Pi with an accelerator board on top and the AI's brain glowing over it; at the left a camera on a tripod looks at a gear, at the right a model server and a phone stand in the local network",
    cards: [
      { title: "Raspberry Pi 5 + AI HAT+", text: "13 or 26 TOPS. Recognises things in video on the spot: is the door shut, is the part there, is a person in the zone. The board is not meant for language models." },
      { title: "Raspberry Pi 5 + AI HAT+ 2", text: "40 TOPS and 8 GB of its own memory. Runs small language and vision models. In independent tests the Pi 5's own processor was often no slower, so expect no miracles." },
      { title: "NVIDIA Jetson Orin Nano Super", text: "A small computer with 67 TOPS and 8 GB. It runs Ollama with small models, so it can stand beside as the AI server." },
      { title: "A computer with a graphics card", text: "One for the whole house or workshop. A larger model handles the assistant's tools better, and this is the option we suggest starting with." },
    ],
    points: [
      "The model has to support tool calling; without it the assistant will talk but won't see the system.",
      "Camera pictures need a model that understands images.",
      "A small model is wrong more often. The safeguards are the same: roles, a person's confirmation, a check of every command.",
      "We have not yet tried the Raspberry Pi accelerators or a Jetson with Rasbora. The Hailo boards need their maker's own server, and its compatibility has to be checked.",
    ],
    see: [{ label: "AI permissions and safeguards", to: LINKS.aiControl }, { label: "Connecting a local model", to: LINKS.connections }],
  },
  hardware: {
    id: "hardware",
    eyebrow: "Hardware",
    title: "What it all stands on",
    paragraphs: ["You can start with a board for a few dozen euros and move to an industrial computer without changing the software."],
    picture: "hardware",
    alt: "The stages of a Raspberry Pi controller: the chip, the board, the board in an open case, a large cabinet in the middle of a wall among smaller panels",
    cards: [
      { title: "A Raspberry Pi or a server", text: "From a bare board to a DIN-rail controller and a server: the specifications and what to choose.", to: LINKS.pi },
      { title: "The control unit", text: "A cabinet with a watchdog board: it watches the computer, lights up, beeps and restarts it.", to: LINKS.unit },
      { title: "All the hardware", text: "STM32 and ESP32 nodes. They keep things safe even when the computer is silent.", to: LINKS.hub },
    ],
  },
};

const de: StandaloneExtra = {
  offlineAlt: "Unter einer Glaskuppel arbeiten der Rasbora-Schaltschrank, ein Haus und eine Wärmepumpe, durch Kabel verbunden, weiter; draußen hängt von einer Wolke ein durchtrenntes Kabel neben einem roten Kreuz",
  sites: {
    id: "sites",
    eyebrow: "Beispiele",
    title: "Was für sich allein stehen kann",
    paragraphs: ["In der Demo läuft jede dieser Anlagen mit eigenen Prozessen, ohne ein System darüber."],
    cards: [
      { title: "Ein Aquarium", text: "Licht, CO2, Dünger und Wasserwechsel. Monatelang allein, während Sie weg sind.", to: LINKS.aquarium },
      { title: "Heizraum oder Haus", text: "Wärmepumpen, Speicher und Räume nach einem gemeinsamen Tagesplan.", to: LINKS.heating },
      { title: "Eine Energieanlage", text: "Sonne, Wind, Batterie und Netz: wann speichern, wann verkaufen.", to: LINKS.energy },
      { title: "Eine kleine Werkstatt", text: "Maschinen, Chemie, Trockenofen und Druckluft in einem Fenster.", to: LINKS.shop },
    ],
    see: [{ label: "Die Prozesse, die das alles steuern", to: LINKS.processes }],
  },
  ai: {
    id: "local-ai",
    eyebrow: "Lokale KI",
    title: "KI, die keine Cloud braucht",
    paragraphs: [
      "Das Modell kann direkt vor Ort laufen: auf einer Beschleunigerplatine, auf einem Rechner mit Grafikkarte oder auf einem Server im selben Netz. Dann antwortet der Assistent ohne Internet, und weder Daten noch Bilder verlassen die Anlage.",
      "Rasbora verbindet sich mit jedem Modellserver, dessen API zu OpenAI kompatibel ist: Ollama, LM Studio, vLLM. Tragen Sie seine Adresse in den KI-Einstellungen ein, und der Assistent nutzt ihn.",
    ],
    picture: "ai",
    alt: "Ein Raspberry Pi mit einer Beschleunigerplatine, darüber leuchtet das Gehirn der KI; links blickt eine Kamera auf einem Stativ auf ein Zahnrad, rechts stehen ein Modellserver und ein Telefon im lokalen Netz",
    cards: [
      { title: "Raspberry Pi 5 + AI HAT+", text: "13 oder 26 TOPS. Erkennt Dinge im Video direkt vor Ort: ob die Tür zu ist, ob das Teil da ist, ob jemand im Bereich steht. Für Sprachmodelle ist die Platine nicht gedacht." },
      { title: "Raspberry Pi 5 + AI HAT+ 2", text: "40 TOPS und eigene 8 GB Speicher. Schafft kleine Sprach- und Bildmodelle. In unabhängigen Tests war der Prozessor des Pi 5 oft nicht langsamer, erwarten Sie also keine Wunder." },
      { title: "NVIDIA Jetson Orin Nano Super", text: "Ein kleiner Rechner mit 67 TOPS und 8 GB. Darauf läuft Ollama mit kleinen Modellen, er kann also als KI-Server daneben stehen." },
      { title: "Rechner mit Grafikkarte", text: "Einer für das ganze Haus oder die Werkstatt. Ein größeres Modell geht besser mit den Werkzeugen des Assistenten um. Mit dieser Variante sollten Sie anfangen." },
    ],
    points: [
      "Das Modell muss Werkzeuge aufrufen können (Tool Calling), sonst redet der Assistent, sieht aber das System nicht.",
      "Für Kamerabilder braucht es ein Modell, das Bilder versteht.",
      "Ein kleines Modell irrt sich öfter. Der Schutz vor Fehlern bleibt derselbe: Rollen, Bestätigung durch einen Menschen, Prüfung jedes Befehls.",
      "Die Beschleuniger für den Raspberry Pi und den Jetson haben wir mit Rasbora noch nicht getestet. Hailo-Platinen brauchen den Server ihres Herstellers, dessen Kompatibilität noch zu prüfen ist.",
    ],
    see: [{ label: "Befugnisse der KI und Schutz vor Fehlern", to: LINKS.aiControl }, { label: "Ein lokales Modell anschließen", to: LINKS.connections }],
  },
  hardware: {
    id: "hardware",
    eyebrow: "Hardware",
    title: "Worauf das alles steht",
    paragraphs: ["Anfangen kann man mit einer Platine für ein paar Dutzend Euro und später auf einen Industrierechner umziehen, ohne die Software zu ändern."],
    picture: "hardware",
    alt: "Die Stufen eines Raspberry-Pi-Controllers: Chip, Platine, Platine im offenen Gehäuse, großer Schaltschrank in der Wandmitte zwischen kleineren Tafeln",
    cards: [
      { title: "Raspberry Pi oder Server", text: "Von der nackten Platine über den Controller für die Hutschiene bis zum Server: Daten und Auswahl.", to: LINKS.pi },
      { title: "Die Steuereinheit", text: "Ein Schaltschrank mit Wächterplatine: Sie beobachtet den Rechner, leuchtet, piept und startet ihn neu.", to: LINKS.unit },
      { title: "Die gesamte Hardware", text: "Knoten mit STM32 und ESP32. Sie sorgen für Sicherheit, auch wenn der Rechner schweigt.", to: LINKS.hub },
    ],
  },
};

const es: StandaloneExtra = {
  offlineAlt: "Bajo una cúpula de cristal siguen funcionando el armario de Rasbora, una casa y una bomba de calor unidos por cables; fuera, de una nube cuelga un cable cortado junto a una cruz roja",
  sites: {
    id: "sites",
    eyebrow: "Ejemplos",
    title: "Qué puede funcionar por su cuenta",
    paragraphs: ["En la demo cada una de estas instalaciones trabaja con sus propios procesos, sin ningún sistema por encima."],
    cards: [
      { title: "Un acuario", text: "Luz, CO2, abonos y cambios de agua. Meses solo mientras usted está fuera.", to: LINKS.aquarium },
      { title: "Una sala de calderas o una casa", text: "Bombas de calor, depósitos y salas con un solo plan para el día.", to: LINKS.heating },
      { title: "Un sistema de energía", text: "Sol, viento, batería y red: cuándo guardar y cuándo vender.", to: LINKS.energy },
      { title: "Un taller pequeño", text: "Máquinas, química, horno de secado y aire comprimido en una sola ventana.", to: LINKS.shop },
    ],
    see: [{ label: "Los procesos que controlan todo esto", to: LINKS.processes }],
  },
  ai: {
    id: "local-ai",
    eyebrow: "IA local",
    title: "Una IA que no necesita la nube",
    paragraphs: [
      "El modelo puede funcionar en la propia instalación: en una placa aceleradora, en un ordenador con tarjeta gráfica o en un servidor de la misma red. Así el asistente responde sin internet, y ni los datos ni las fotos salen de allí.",
      "Rasbora se conecta a cualquier servidor de modelos con una API compatible con OpenAI: Ollama, LM Studio, vLLM. Indique su dirección en los ajustes de IA y el asistente pasará a usarlo.",
    ],
    picture: "ai",
    alt: "Una Raspberry Pi con una placa aceleradora encima y el cerebro de la IA iluminado sobre ella; a la izquierda una cámara en trípode mira un engranaje, a la derecha un servidor de modelos y un teléfono en la red local",
    cards: [
      { title: "Raspberry Pi 5 + AI HAT+", text: "13 o 26 TOPS. Reconoce objetos en vídeo en el propio lugar: si la puerta está cerrada, si la pieza está, si hay alguien en la zona. La placa no está pensada para modelos de lenguaje." },
      { title: "Raspberry Pi 5 + AI HAT+ 2", text: "40 TOPS y 8 GB de memoria propia. Mueve modelos pequeños de lenguaje y de visión. En pruebas independientes el procesador de la propia Pi 5 muchas veces no fue más lento, así que no espere milagros." },
      { title: "NVIDIA Jetson Orin Nano Super", text: "Un ordenador pequeño con 67 TOPS y 8 GB. En él funciona Ollama con modelos pequeños, así que puede estar al lado como servidor de IA." },
      { title: "Un ordenador con tarjeta gráfica", text: "Uno para toda la casa o el taller. Un modelo mayor maneja mejor las herramientas del asistente, y es la opción con la que aconsejamos empezar." },
    ],
    points: [
      "El modelo tiene que saber llamar a herramientas (tool calling); si no, el asistente hablará pero no verá el sistema.",
      "Para las fotos de una cámara hace falta un modelo que entienda imágenes.",
      "Un modelo pequeño se equivoca más. La protección ante errores es la misma: funciones, confirmación de una persona, control de cada orden.",
      "Aún no hemos probado con Rasbora los aceleradores de Raspberry Pi ni una Jetson. Las placas Hailo necesitan el servidor de su fabricante, y su compatibilidad está por comprobar.",
    ],
    see: [{ label: "Permisos de la IA y protección ante errores", to: LINKS.aiControl }, { label: "Conectar un modelo local", to: LINKS.connections }],
  },
  hardware: {
    id: "hardware",
    eyebrow: "Hardware",
    title: "Sobre qué se apoya todo",
    paragraphs: ["Se puede empezar con una placa de unas decenas de euros y pasar a un ordenador industrial sin cambiar el software."],
    picture: "hardware",
    alt: "Las etapas de un controlador Raspberry Pi: el chip, la placa, la placa en una caja abierta, un gran armario en el centro de la pared entre paneles menores",
    cards: [
      { title: "Raspberry Pi o servidor", text: "De la placa desnuda al controlador en carril DIN y al servidor: características y qué elegir.", to: LINKS.pi },
      { title: "La unidad de control", text: "Un armario con placa vigilante: observa el ordenador, se ilumina, pita y lo reinicia.", to: LINKS.unit },
      { title: "Todo el hardware", text: "Nodos STM32 y ESP32. Cuidan de la seguridad aunque el ordenador calle.", to: LINKS.hub },
    ],
  },
};

const BY_LOCALE: Record<Locale, StandaloneExtra> = { uk, en, de, es };
export const standaloneExtra = (locale: Locale): StandaloneExtra => BY_LOCALE[locale] ?? en;
