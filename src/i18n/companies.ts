// "For companies": the audience pages' links - on the home page, on Hardware and in the footer
// (2026-12-28, the user; the owners of equipment - 2026-12-29).
import type { Locale } from "./config";

export interface CompaniesContent {
  title: string;
  owners: { title: string; text: string; short: string };
  makers: { title: string; text: string; short: string };
  renovators: { title: string; text: string; short: string };
  integrators: { title: string; text: string; short: string };
  download: string;
}
const COMPANIES: Record<Locale, CompaniesContent> = {
  en: {
    title: "For companies",
    owners: { title: "For companies with their own equipment", text: "Presses, compressors, machine tools and whole lines get one control system instead of a costly replacement.", short: "Equipment owners" },
    makers: { title: "For aquarium equipment makers", text: "From one smart feature in a lamp or a pump to a whole modular line.", short: "Aquarium equipment makers" },
    renovators: { title: "For machine renovators", text: "An old machine with sound mechanics gets sensors, a screen, a history and new control.", short: "Machine renovators" },
    integrators: { title: "For integrators and engineers", text: "Protocols with their registers and wiring, five architectures, network limits: enough to judge it before a call.", short: "Integrators and engineers" },
    download: "Download the presentation",
  },
  uk: {
    title: "Для компаній",
    owners: { title: "Компаніям зі своїм обладнанням", text: "Преси, компресори, верстати й цілі лінії отримують спільне керування замість дорогої заміни.", short: "Власникам обладнання" },
    makers: { title: "Виробникам акваріумного обладнання", text: "Від однієї розумної функції в помпі чи світильнику до цілої модульної лінійки.", short: "Виробникам для акваріумів" },
    renovators: { title: "Тим, хто відновлює обладнання", text: "Стара машина зі справною механікою отримує датчики, екран, історію й нове керування.", short: "Тим, хто відновлює машини" },
    integrators: { title: "Інтеграторам та інженерам", text: "Протоколи з регістрами й схемами, п'ять архітектур, межі мережі: досить, щоб усе оцінити ще до розмови.", short: "Інтеграторам та інженерам" },
    download: "Завантажити презентацію",
  },
  de: {
    title: "Für Unternehmen",
    owners: { title: "Für Unternehmen mit eigenen Anlagen", text: "Pressen, Kompressoren, Werkzeugmaschinen und ganze Linien bekommen eine gemeinsame Steuerung statt eines teuren Austauschs.", short: "Anlagenbetreiber" },
    makers: { title: "Für Hersteller von Aquarientechnik", text: "Von einer klugen Funktion in Leuchte oder Pumpe bis zur ganzen modularen Reihe.", short: "Hersteller von Aquarientechnik" },
    renovators: { title: "Für Maschinenaufbereiter", text: "Eine alte Maschine mit guter Mechanik bekommt Sensoren, einen Bildschirm, einen Verlauf und eine neue Steuerung.", short: "Maschinenaufbereiter" },
    integrators: { title: "Für Integratoren und Ingenieure", text: "Protokolle mit Registern und Verdrahtung, fünf Architekturen, Netzgrenzen: genug, um vor dem ersten Gespräch zu urteilen.", short: "Integratoren und Ingenieure" },
    download: "Präsentation herunterladen",
  },
  es: {
    title: "Para empresas",
    owners: { title: "Para empresas con equipos propios", text: "Prensas, compresores, máquinas herramienta y líneas enteras reciben un control común en lugar de una sustitución cara.", short: "Dueños de equipos" },
    makers: { title: "Para fabricantes de equipos de acuario", text: "Desde una función inteligente en una bomba o una luminaria hasta toda una línea modular.", short: "Fabricantes de equipos de acuario" },
    renovators: { title: "Para quienes renuevan máquinas", text: "Una máquina antigua con buena mecánica recibe sensores, pantalla, historial y un control nuevo.", short: "Renovadores de máquinas" },
    integrators: { title: "Para integradores e ingenieros", text: "Protocolos con sus registros y cableado, cinco arquitecturas, límites de red: suficiente para valorarlo antes de hablar.", short: "Integradores e ingenieros" },
    download: "Descargar la presentación",
  },
};
export const companies = (locale: Locale): CompaniesContent => COMPANIES[locale];
