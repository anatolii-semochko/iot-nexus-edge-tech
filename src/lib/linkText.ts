// A text with links in it - "[STM32](/hardware/stm32/) nodes", "a [live demo](demo:energy)" - split into
// parts for a page to render (the home's facts, 2026-11-07): a site path - in the page's locale, "demo:<key>"
// - the demo's page in its role (lib/demo.ts). The translations choose which words are the links.
import { localizePath, type Locale } from "../i18n/config";
import { demoLink, DEMO_TARGETS, type DemoTargetKey } from "./demo";

export interface TextPart {
  text: string;
  href?: string;
}

export function linkParts(text: string, locale: Locale): TextPart[] {
  const parts: TextPart[] = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)/g;
  let at = 0;
  for (const m of text.matchAll(re)) {
    if (m.index > at) parts.push({ text: text.slice(at, m.index) });
    const to = m[2];
    const key = to.startsWith("demo:") ? to.slice(5) : null;
    const href = key !== null ? (key in DEMO_TARGETS ? demoLink(locale, key as DemoTargetKey) : undefined) : localizePath(to, locale);
    parts.push({ text: m[1], href });
    at = m.index + m[0].length;
  }
  if (at < text.length) parts.push({ text: text.slice(at) });
  return parts;
}
