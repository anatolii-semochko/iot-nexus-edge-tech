// The hardware hub (/hardware/; the user, 2026-12-12: one page above the boards' pages): the two layers and how
// to choose (the Solutions page's hardware texts - ui.ts solutions.hardware), the boards side by side, the
// prototypes on perfboard, the ways on. uk / de / es written as originals.
import type { Locale } from "../config";

export interface HardwareHub {
  eyebrow: string;
  compareTitle: string;
  columns: [string, string, string, string];
  rows: { label: string; values: [string, string, string, string] }[];
  protoTitle: string;
  protoText: string;
  protos: { title: string; text: string }[];
  moreTitle: string;
  more: { label: string; text: string }[];
}

const EN: HardwareHub = {
  eyebrow: "Hardware",
  compareTitle: "Side by side",
  columns: ["STM32 node", "ESP32 node", "Raspberry Pi", "Control unit"],
  rows: [
    { label: "Its job", values: ["At the machine: sensors, pumps, valves, lights in real time", "Wireless: sensors around the site, a camera, on a battery", "The platform's computer: plans, processes, history, interface, AI", "A small site's ready centre: a Raspberry Pi, an STM32 node and the CAN modules on one board"] },
    { label: "Link", values: ["CAN bus", "Wi-Fi, MQTT", "Ethernet, Wi-Fi; CAN through the control unit", "CAN, Ethernet, Wi-Fi"] },
    { label: "When the link drops", values: ["Holds its safe state on its own", "Holds its safe state on its own", "The site keeps running without the internet", "The site keeps running without the internet"] },
    { label: "In the system", values: ["The aquarium's light node: eight channels held by their measured power", "The AI camera: pictures of the plants and the fish for analysis", "The same software as on an industrial PC or a server", "The first unit was built on perfboard - and works like the printed one"] },
  ],
  protoTitle: "From perfboard to a printed board",
  protoText: "Every node is first built on perfboard from ready modules - and it already works in the system as an equal of the printed board.",
  protos: [
    { title: "The control unit on perfboard", text: "Raspberry Pi, Blue Pill, the CAN modules, sensors and indicators on one board." },
    { title: "The aquarium's light node", text: "Eight LED drivers, eight power sensors and a Blue Pill." },
  ],
  moreTitle: "Further",
  more: [
    { label: "Your equipment", text: "Already have devices or a PLC? How they join the system." },
    { label: "The Library", text: "The node types, devices and processes ready to install." },
    { label: "The platform", text: "How the nodes, the gateway and the processes fit together." },
  ],
};

const UK: HardwareHub = {
  eyebrow: "Обладнання",
  compareTitle: "Поруч",
  columns: ["Вузол STM32", "Вузол ESP32", "Raspberry Pi", "Блок керування"],
  rows: [
    { label: "Робота", values: ["Біля машини: датчики, помпи, клапани, світло в реальному часі", "Бездротово: датчики по об'єкту, камера, живлення від батареї", "Комп'ютер платформи: плани, процеси, історія, інтерфейс, ШІ", "Готовий центр невеликого об'єкта: Raspberry Pi, вузол STM32 і модулі CAN на одній платі"] },
    { label: "Зв'язок", values: ["Шина CAN", "Wi-Fi, MQTT", "Ethernet, Wi-Fi; CAN - через блок керування", "CAN, Ethernet, Wi-Fi"] },
    { label: "Коли зв'язок обірвався", values: ["Сам тримає безпечний стан", "Сам тримає безпечний стан", "Об'єкт працює далі без інтернету", "Об'єкт працює далі без інтернету"] },
    { label: "У системі", values: ["Вузол світла акваріума: вісім каналів, що тримають виміряну потужність", "ШІ-камера: знімки рослин і риб для аналізу", "Те саме програмне забезпечення, що й на промисловому ПК чи сервері", "Перший блок зібрано на макетній платі - і він працює так само як друкований"] },
  ],
  protoTitle: "Від макетної плати до друкованої",
  protoText: "Кожен вузол спершу збирають на макетній платі з готових модулів - і він уже працює в системі нарівні з друкованим.",
  protos: [
    { title: "Блок керування на макетній платі", text: "Raspberry Pi, Blue Pill, модулі CAN, датчики й індикатори на одній платі." },
    { title: "Вузол світла акваріума", text: "Вісім драйверів світлодіодів, вісім датчиків потужності та Blue Pill." },
  ],
  moreTitle: "Далі",
  more: [
    { label: "Ваше обладнання", text: "Уже маєте пристрої чи ПЛК? Як вони входять у систему." },
    { label: "Бібліотека", text: "Типи вузлів, пристрої й процеси, готові до встановлення." },
    { label: "Платформа", text: "Як поєднуються вузли, шлюз і процеси." },
  ],
};

const DE: HardwareHub = {
  eyebrow: "Hardware",
  compareTitle: "Nebeneinander",
  columns: ["STM32-Knoten", "ESP32-Knoten", "Raspberry Pi", "Steuereinheit"],
  rows: [
    { label: "Aufgabe", values: ["An der Maschine: Sensoren, Pumpen, Ventile, Licht in Echtzeit", "Drahtlos: Sensoren auf dem Gelände, eine Kamera, mit Batterie", "Der Rechner der Plattform: Pläne, Prozesse, Verlauf, Oberfläche, KI", "Die fertige Zentrale eines kleinen Standorts: ein Raspberry Pi, ein STM32-Knoten und die CAN-Module auf einer Platine"] },
    { label: "Verbindung", values: ["CAN-Bus", "WLAN, MQTT", "Ethernet, WLAN; CAN über die Steuereinheit", "CAN, Ethernet, WLAN"] },
    { label: "Wenn die Verbindung abbricht", values: ["Hält selbst seinen sicheren Zustand", "Hält selbst seinen sicheren Zustand", "Der Standort läuft ohne Internet weiter", "Der Standort läuft ohne Internet weiter"] },
    { label: "Im System", values: ["Der Lichtknoten des Aquariums: acht Kanäle, die ihre gemessene Leistung halten", "Die KI-Kamera: Bilder der Pflanzen und Fische zur Analyse", "Dieselbe Software wie auf einem Industrie-PC oder Server", "Die erste Einheit entstand auf einer Lochrasterplatine - und arbeitet wie die gedruckte"] },
  ],
  protoTitle: "Von der Lochrasterplatine zur gedruckten",
  protoText: "Jeder Knoten wird zuerst auf einer Lochrasterplatine aus fertigen Modulen aufgebaut - und arbeitet im System schon gleichwertig mit der gedruckten Platine.",
  protos: [
    { title: "Die Steuereinheit auf Lochraster", text: "Raspberry Pi, Blue Pill, die CAN-Module, Sensoren und Anzeigen auf einer Platine." },
    { title: "Der Lichtknoten des Aquariums", text: "Acht LED-Treiber, acht Leistungssensoren und ein Blue Pill." },
  ],
  moreTitle: "Weiter",
  more: [
    { label: "Ihre Ausrüstung", text: "Schon Geräte oder eine SPS? Wie sie ins System kommen." },
    { label: "Die Bibliothek", text: "Knotentypen, Geräte und Prozesse, bereit zur Installation." },
    { label: "Die Plattform", text: "Wie Knoten, Gateway und Prozesse zusammenpassen." },
  ],
};

const ES: HardwareHub = {
  eyebrow: "Hardware",
  compareTitle: "Lado a lado",
  columns: ["Nodo STM32", "Nodo ESP32", "Raspberry Pi", "Unidad de control"],
  rows: [
    { label: "Su trabajo", values: ["Junto a la máquina: sensores, bombas, válvulas, luz en tiempo real", "Inalámbrico: sensores por el sitio, una cámara, con batería", "El ordenador de la plataforma: planes, procesos, historial, interfaz, IA", "El centro listo de un sitio pequeño: una Raspberry Pi, un nodo STM32 y los módulos CAN en una placa"] },
    { label: "Conexión", values: ["Bus CAN", "Wi-Fi, MQTT", "Ethernet, Wi-Fi; CAN a través de la unidad de control", "CAN, Ethernet, Wi-Fi"] },
    { label: "Si se corta la conexión", values: ["Mantiene por sí mismo su estado seguro", "Mantiene por sí mismo su estado seguro", "El sitio sigue funcionando sin internet", "El sitio sigue funcionando sin internet"] },
    { label: "En el sistema", values: ["El nodo de luz del acuario: ocho canales que mantienen su potencia medida", "La cámara IA: imágenes de plantas y peces para el análisis", "El mismo software que en un PC industrial o un servidor", "La primera unidad se montó en una placa perforada y funciona como la impresa"] },
  ],
  protoTitle: "De la placa perforada a la impresa",
  protoText: "Cada nodo se monta primero en una placa perforada con módulos listos, y ya funciona en el sistema igual que la placa impresa.",
  protos: [
    { title: "La unidad de control en placa perforada", text: "Raspberry Pi, Blue Pill, los módulos CAN, sensores e indicadores en una placa." },
    { title: "El nodo de luz del acuario", text: "Ocho drivers de LED, ocho sensores de potencia y una Blue Pill." },
  ],
  moreTitle: "Más",
  more: [
    { label: "Su equipo", text: "¿Ya tiene dispositivos o un PLC? Cómo entran en el sistema." },
    { label: "La Biblioteca", text: "Tipos de nodos, dispositivos y procesos listos para instalar." },
    { label: "La plataforma", text: "Cómo encajan los nodos, la pasarela y los procesos." },
  ],
};

const BY_LOCALE: Partial<Record<Locale, HardwareHub>> = { en: EN, uk: UK, de: DE, es: ES };
export const hardwareHub = (locale: Locale): HardwareHub => BY_LOCALE[locale] ?? EN;
export const HARDWARE_HUB_PATH = "/hardware/";
