// Where the two audience pages lead (the equipment makers', the renovators') - by position in their texts, the same in
// every language. One list for the page and its PDF slides (2026-12-28, the user: the PDF's links differed).
import { demoLink } from "./demo";
import { localizePath, type Locale } from "../i18n/config";

/** The format an aquarium's controller reports in to the park - the core's docs. */
export const PARK_FORMAT = "https://github.com/anatolii-semochko/rasbora/blob/main/docs/LINK.md";

export function makersLinks(locale: Locale) {
  const go = (to: string) => localizePath(to, locale);
  // "slug" or "slug#anchor" of an aquarium page
  const aq = (to: string) => {
    const [slug, anchor] = to.split("#");
    return go(`/solutions/aquarium/${slug}/`) + (anchor ? `#${anchor}` : "");
  };
  return {
    page: go("/solutions/aquarium/for-makers/"),
    back: go("/solutions/aquarium/"),
    contact: go("/author/"),
    github: "https://github.com/anatolii-semochko/rasbora-aquarium",
    demo: demoLink(locale, "aquarium"),
    demoAll: demoLink(locale, "aquariums"),
    solutions: ["#device", "#control", "#line"],
    device: [aq("light-dose"), aq("fertilizers"), aq("filtration#how-clogging-is-measured"), aq("co2")],
    // the demo's tanks, each to its own Dashboard: Planted Aquascape, Discus Tank, Calm Tank
    tanks: [demoLink(locale, "aquarium"), demoLink(locale, "discusTank"), demoLink(locale, "calmTank")],
    control: [demoLink(locale, "aquariums"), aq("safety"), aq("maintenance"), go("/docs/adding-devices/")],
    addDevice: go("/docs/adding-devices/"),
    line: {
      hub: go("/hardware/control-unit/"),
      base: aq("system"),
      light: aq("light"),
      options: [aq("co2"), aq("water-quality"), aq("fertilizers")],
      extra: [go("/docs/platform/devices/simulator/"), go("/solutions/aquarium/#directions")],
    },
    ai: go("/docs/ai/"),
    aiAccess: go("/ai-control/"),
    slow: go("/solutions/slow-processes/"),
    camera: aq("camera-and-nodes"),
    system: aq("system"),
    // the scheme's groups, each number range to the page that explains it (build.groups)
    parts: ["water-path#intake-and-drain", "filtration#the-filters-on-the-scheme", "water-change#fresh-water-on-the-scheme", "fertilizers#on-the-scheme", "co2-system#the-co2-system-of-rasbora", "safety#water-where-it-does-not-belong"].map(aq),
    build: [aq("system"), aq("water-path"), aq("camera-and-nodes")],
  };
}

export function renovatorsLinks(locale: Locale) {
  const go = (to: string) => localizePath(to, locale);
  return {
    page: go("/your-equipment/for-renovators/"),
    back: go("/your-equipment/"),
    contact: go("/author/"),
    github: "https://github.com/anatolii-semochko/rasbora",
    demo: demoLink(locale, "factory"),
    levels: [go("/your-equipment/#how"), go("/processes/"), go("/architectures/controller/")],
    machines: ["#machine", go("/heating-planning/"), go("/protocols/modbus/"), go("/protocols/opcua/#plc"), go("/your-equipment/"), go("/solutions/factory/")],
    addDevice: go("/docs/adding-devices/"),
    ai: go("/docs/ai/"),
    aiAccess: go("/ai-control/"),
  };
}

/** A page's link for the PDF: absolute, "#anchor" - on the page itself. */
export const absoluteLink = (site: URL | undefined, page: string) => (href: string) =>
  new URL(href.startsWith("#") ? page + href : href, site).href;
