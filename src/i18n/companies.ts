// "For companies": the audience pages' links - on the home page, on Hardware and in the footer
// (2026-12-28, the user; the owners of equipment - 2026-12-29).
import type { Locale } from "./config";

export interface CompaniesContent {
  title: string;
  owners: { title: string; text: string; short: string };
  makers: { title: string; text: string; short: string };
  renovators: { title: string; text: string; short: string };
  buildings: { title: string; text: string };
  // a row of its own on the home page (2026-12-30, the user): the code, the architectures, the protocols, the processes
  integrators: { title: string; short: string; cards: { title: string; text: string }[] };
  download: string;
}
const COMPANIES: Record<Locale, CompaniesContent> = {
  en: {
    title: "For companies",
    owners: { title: "For companies with their own equipment", text: "Presses, compressors, machine tools and whole lines get one control system instead of a costly replacement.", short: "Equipment owners" },
    makers: { title: "For aquarium equipment makers", text: "From one smart feature in a lamp or a pump to a whole modular line.", short: "Aquarium equipment makers" },
    renovators: { title: "For machine renovators", text: "An old machine with sound mechanics gets sensors, a screen, a history and new control.", short: "Machine renovators" },
    buildings: { title: "For owners of buildings", text: "Heating, solar panels and batteries follow the prices and the weather, and the savings are shown every day." },
    integrators: {
      title: "For integrators and engineers",
      short: "Integrators and engineers",
      cards: [
        { title: "The code and a package from the inside", text: "The repositories, the build, sample code and the first commands." },
        { title: "Its place in your system", text: "On its own, beside a PLC, under a SCADA or as a gateway: five roles with schemes." },
        { title: "The protocols", text: "CAN, Modbus, MQTT, OPC UA, Sparkplug B: which to choose and how to secure it." },
        { title: "A process of your own", text: "How the tick works, which processes are ready and how to write yours." },
      ],
    },
    download: "Download the presentation",
  },
  uk: {
    title: "Для компаній",
    owners: { title: "Компаніям зі своїм обладнанням", text: "Преси, компресори, верстати й цілі лінії отримують спільне керування замість дорогої заміни.", short: "Власникам обладнання" },
    makers: { title: "Виробникам акваріумного обладнання", text: "Від однієї розумної функції в помпі чи світильнику до цілої модульної лінійки.", short: "Виробникам для акваріумів" },
    renovators: { title: "Тим, хто відновлює обладнання", text: "Стара машина зі справною механікою отримує датчики, екран, історію й нове керування.", short: "Тим, хто відновлює машини" },
    buildings: { title: "Власникам будівель", text: "Опалення, сонячні панелі й батареї зважають на ціни й погоду, а заощаджене видно щодня." },
    integrators: {
      title: "Інтеграторам та інженерам",
      short: "Інтеграторам та інженерам",
      cards: [
        { title: "Код і пакет зсередини", text: "Репозиторії, збірка, взірці коду й перші команди." },
        { title: "Місце у вашій системі", text: "Самостійно, поруч із PLC, під SCADA чи як шлюз: п'ять ролей зі схемами." },
        { title: "Протоколи", text: "CAN, Modbus, MQTT, OPC UA, Sparkplug B: що вибрати і як захистити." },
        { title: "Власний процес", text: "Як працює такт, які процеси вже готові і як написати свій." },
      ],
    },
    download: "Завантажити презентацію",
  },
  de: {
    title: "Für Unternehmen",
    owners: { title: "Für Unternehmen mit eigenen Anlagen", text: "Pressen, Kompressoren, Werkzeugmaschinen und ganze Linien bekommen eine gemeinsame Steuerung statt eines teuren Austauschs.", short: "Anlagenbetreiber" },
    makers: { title: "Für Hersteller von Aquarientechnik", text: "Von einer klugen Funktion in Leuchte oder Pumpe bis zur ganzen modularen Reihe.", short: "Hersteller von Aquarientechnik" },
    renovators: { title: "Für Maschinenaufbereiter", text: "Eine alte Maschine mit guter Mechanik bekommt Sensoren, einen Bildschirm, einen Verlauf und eine neue Steuerung.", short: "Maschinenaufbereiter" },
    buildings: { title: "Für Gebäudeeigentümer", text: "Heizung, Solarmodule und Batterien richten sich nach Preisen und Wetter, und die Ersparnis ist jeden Tag zu sehen." },
    integrators: {
      title: "Für Integratoren und Ingenieure",
      short: "Integratoren und Ingenieure",
      cards: [
        { title: "Code und Paket von innen", text: "Repositories, Build, Codebeispiele und die ersten Befehle." },
        { title: "Der Platz in Ihrem System", text: "Allein, neben einer SPS, unter einem SCADA oder als Gateway: fünf Rollen mit Schemata." },
        { title: "Die Protokolle", text: "CAN, Modbus, MQTT, OPC UA, Sparkplug B: was passt und wie man es absichert." },
        { title: "Ein eigener Prozess", text: "Wie der Takt läuft, welche Prozesse fertig sind und wie Sie Ihren schreiben." },
      ],
    },
    download: "Präsentation herunterladen",
  },
  es: {
    title: "Para empresas",
    owners: { title: "Para empresas con equipos propios", text: "Prensas, compresores, máquinas herramienta y líneas enteras reciben un control común en lugar de una sustitución cara.", short: "Dueños de equipos" },
    makers: { title: "Para fabricantes de equipos de acuario", text: "Desde una función inteligente en una bomba o una luminaria hasta toda una línea modular.", short: "Fabricantes de equipos de acuario" },
    renovators: { title: "Para quienes renuevan máquinas", text: "Una máquina antigua con buena mecánica recibe sensores, pantalla, historial y un control nuevo.", short: "Renovadores de máquinas" },
    buildings: { title: "Para propietarios de edificios", text: "La calefacción, los paneles solares y las baterías siguen los precios y el tiempo, y el ahorro se ve cada día." },
    integrators: {
      title: "Para integradores e ingenieros",
      short: "Integradores e ingenieros",
      cards: [
        { title: "El código y un paquete por dentro", text: "Los repositorios, la compilación, ejemplos de código y las primeras órdenes." },
        { title: "Dónde encaja en su sistema", text: "Por sí sola, junto a un PLC, bajo un SCADA o como pasarela: cinco roles con esquemas." },
        { title: "Los protocolos", text: "CAN, Modbus, MQTT, OPC UA, Sparkplug B: cuál elegir y cómo protegerlo." },
        { title: "Un proceso propio", text: "Cómo funciona el ciclo, qué procesos ya están listos y cómo escribir el suyo." },
      ],
    },
    download: "Descargar la presentación",
  },
};
export const companies = (locale: Locale): CompaniesContent => COMPANIES[locale];
