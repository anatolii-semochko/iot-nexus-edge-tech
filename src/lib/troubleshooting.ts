// The guide's page "Errors and fixes" (rasbora/docs/guide/troubleshooting.md) - its place and its parts' anchors in each
// language, for the pages where a question about an error arises (2026-12-31).
import { localizePath, type Locale } from "../i18n/config";

export type TroublePart = "start" | "modbus" | "can" | "mqtt" | "ai" | "board";
const ANCHORS: Record<Locale, Record<TroublePart, string>> = {
  en: { start: "the-start", modbus: "modbus", can: "can-and-canopen", mqtt: "mqtt-and-network-nodes", ai: "the-ai-assistant", board: "a-board-of-your-own" },
  uk: { start: "запуск", modbus: "modbus", can: "can-і-canopen", mqtt: "mqtt-і-мережеві-вузли", ai: "ші-асистент", board: "власна-плата" },
  de: { start: "start", modbus: "modbus", can: "can-und-canopen", mqtt: "mqtt-und-netzwerkknoten", ai: "ki-assistent", board: "eigene-platine" },
  es: { start: "arranque", modbus: "modbus", can: "can-y-canopen", mqtt: "mqtt-y-nodos-de-red", ai: "asistente-de-ia", board: "una-placa-propia" },
};
const TITLE: Record<Locale, string> = { en: "errors and fixes", uk: "помилки й рішення", de: "Fehler und Lösungen", es: "errores y soluciones" };

/** The page's path, at a part's heading when one is given. */
export const troublePath = (locale: Locale, part?: TroublePart): string => localizePath("/docs/troubleshooting/", locale) + (part ? `#${ANCHORS[locale][part]}` : "");
/** A link's words: "Modbus: errors and fixes". */
export const troubleLabel = (locale: Locale, subject: string): string => `${subject}: ${TITLE[locale]}`;
