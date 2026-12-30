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
  engineers: "/engineers/",
} as const;
export type LinkBlock = keyof typeof LINK_BLOCKS;

const TEXTS: Record<Locale, Record<Exclude<LinkBlock, "engineers">, string>> = {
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

export function linkBlock(locale: Locale, key: LinkBlock): { title: string; text: string; to: string } {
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
  }[key]();
  return { title, text: key === "engineers" ? engineers(locale).short : TEXTS[locale][key], to: LINK_BLOCKS[key] };
}
