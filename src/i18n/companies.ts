// "For companies": the two audience pages' links - low on the home page, on Hardware and in the footer (2026-12-28,
// the user).
import type { Locale } from "./config";

export interface CompaniesContent {
  title: string;
  makers: { title: string; text: string; short: string };
  renovators: { title: string; text: string; short: string };
  download: string;
}
const COMPANIES: Record<Locale, CompaniesContent> = {
  en: {
    title: "For companies",
    makers: { title: "For aquarium equipment makers", text: "From one smart feature in a lamp or a pump to a whole modular line.", short: "Aquarium equipment makers" },
    renovators: { title: "For machine renovators", text: "An old machine with sound mechanics gets sensors, a screen, a history and new control.", short: "Machine renovators" },
    download: "Download the presentation",
  },
  uk: {
    title: "Для компаній",
    makers: { title: "Виробникам акваріумного обладнання", text: "Від однієї розумної функції в помпі чи світильнику до цілої модульної лінійки.", short: "Виробникам для акваріумів" },
    renovators: { title: "Тим, хто відновлює обладнання", text: "Стара машина зі справною механікою отримує датчики, екран, історію й нове керування.", short: "Тим, хто відновлює машини" },
    download: "Завантажити презентацію",
  },
  de: {
    title: "Für Unternehmen",
    makers: { title: "Für Hersteller von Aquarientechnik", text: "Von einer klugen Funktion in Leuchte oder Pumpe bis zur ganzen modularen Reihe.", short: "Hersteller von Aquarientechnik" },
    renovators: { title: "Für Maschinenaufbereiter", text: "Eine alte Maschine mit guter Mechanik bekommt Sensoren, einen Bildschirm, einen Verlauf und eine neue Steuerung.", short: "Maschinenaufbereiter" },
    download: "Präsentation herunterladen",
  },
  es: {
    title: "Para empresas",
    makers: { title: "Para fabricantes de equipos de acuario", text: "Desde una función inteligente en una bomba o una luminaria hasta toda una línea modular.", short: "Fabricantes de equipos de acuario" },
    renovators: { title: "Para quienes renuevan máquinas", text: "Una máquina antigua con buena mecánica recibe sensores, pantalla, historial y un control nuevo.", short: "Renovadores de máquinas" },
    download: "Descargar la presentación",
  },
};
export const companies = (locale: Locale): CompaniesContent => COMPANIES[locale];
