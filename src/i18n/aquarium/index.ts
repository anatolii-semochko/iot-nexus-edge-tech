// The aquarium pages' texts by locale (de / es translated from the English, 2026-11-17).
import type { Locale } from "../config";
import type { AqContent, AqDirection, AqMore, AqSection } from "./types";
import { buildEn } from "./build-en";
import { CO2_STATION } from "./co2-station";
import { buildUk } from "./build-uk";
import { buildDe } from "./build-de";
import { buildEs } from "./build-es";
import { en } from "./en";
import { uk } from "./uk";
import { moreEn } from "./more-en";
import { moreUk } from "./more-uk";
import { de } from "./de";
import { es } from "./es";
import { moreDe } from "./more-de";
import { moreEs } from "./more-es";
import { HERO_PICS, PART_PICS, SECTION_PICS } from "./pictures";

type Base = Omit<AqContent, "calibration" | "guides" | "articles" | "groups" | "equipment" | "stubLabel" | "systemLabel">;

/** The first round's content with the second's pages and sections joined in. */
const merge = (base: Base, more: AqMore): AqContent => ({
  ...base,
  calibration: more.calibration,
  guides: more.guides,
  articles: more.articles,
  groups: more.groups,
  equipment: more.equipment,
  stubLabel: more.stubLabel,
  systemLabel: more.systemLabel,
  list: [
    ...more.pages.filter((p) => p.group === "guide"),
    ...base.list.map((d) => ({ ...d, sections: [...d.sections, ...(more.extra[d.slug] ?? [])] })),
    ...more.pages.filter((p) => p.group !== "guide"),
  ],
});

type Build = { pages: AqDirection[]; extra: Record<string, AqSection[]> };

/** The system article's stage 3: its new articles right after the overview, its sections at the end of the pages they extend. */
const withBuild = (c: AqContent, b: Build): AqContent => {
  const list = c.list.map((d) => (b.extra[d.slug] ? { ...d, sections: [...d.sections, ...b.extra[d.slug]] } : d));
  const at = list.findIndex((d) => d.slug === "system") + 1;
  return { ...c, list: [...list.slice(0, at), ...b.pages, ...list.slice(at)] };
};

/** A page right after another one of the list (the CO2 station after the CO2 system, 2026-12-12). */
const withAfter = (c: AqContent, after: string, page: AqDirection): AqContent => {
  const at = c.list.findIndex((d) => d.slug === after) + 1;
  return { ...c, list: [...c.list.slice(0, at), page, ...c.list.slice(at)] };
};

/** The scheme's parts on the pages that had none (the user, 2026-12-12: the system page's cards lead to a page's
 * scheme): by the section's English anchor - the picture (a crop of aquarium-equipment.png), its legend, its alt. */
const SCHEME_PARTS: Record<string, { pic: string; layout: "side" | "full"; legend?: number[]; alt: Record<"en" | "uk" | "de" | "es", string> }> = {
  // the circulation's pump and flow sensor - a crop of the filters' scheme (filtration.png; the user, 2026-12-13: the
  // system page's Circulation card led to the same place as Filtration)
  "circulation#choosing-the-pump": { pic: "aq-scheme-circulation", layout: "side", legend: [12, 13], alt: { en: "Part of the filters' scheme: the pump after the biofilter and the flow sensor after it", uk: "Частина схеми фільтрів: помпа після біофільтра і датчик потоку за нею", de: "Ausschnitt des Filterschemas: die Pumpe nach dem Biofilter und der Durchflusssensor dahinter", es: "Parte del esquema de filtros: la bomba tras el biofiltro y el sensor de caudal tras ella" } },
  "heating#on-the-scheme": { pic: "aq-scheme-heating", layout: "side", legend: [26], alt: { en: "Part of the scheme: the flow heater in the return line", uk: "Частина схеми: проточний нагрівач у лінії повернення", de: "Ausschnitt des Schemas: der Durchlaufheizer im Rücklauf", es: "Parte del esquema: el calentador en línea en el retorno" } },
  "aeration#rain-and-air-on-the-scheme": { pic: "aq-scheme-aeration", layout: "side", legend: [43, 44, 45, 46], alt: { en: "Part of the scheme: the rain bar and its pump, the air pump and the bottom air stone", uk: "Частина схеми: дощова трубка та її помпа, компресор і донний розпилювач", de: "Ausschnitt des Schemas: die Regenleiste und ihre Pumpe, die Luftpumpe und der Bodenausströmer", es: "Parte del esquema: la barra de lluvia y su bomba, la bomba de aire y el difusor de fondo" } },
  "light#equipment-and-connection": { pic: "aq-scheme-light", layout: "full", legend: [47], alt: { en: "Part of the scheme: the light over the tank", uk: "Частина схеми: світильник над акваріумом", de: "Ausschnitt des Schemas: die Leuchte über dem Becken", es: "Parte del esquema: la luminaria sobre el acuario" } },
  "camera-and-nodes#the-ai-camera-48": { pic: "aq-scheme-camera", layout: "side", legend: [48], alt: { en: "Part of the scheme: the AI camera beside the probe chambers", uk: "Частина схеми: ШІ-камера поруч із камерами зондів", de: "Ausschnitt des Schemas: die KI-Kamera neben den Sondenkammern", es: "Parte del esquema: la cámara IA junto a las cámaras de sondas" } },
  // the opening pictures of the safety and the maintenance pages (2026-12-27, the user)
  "safety#one-table-decides-for-every-service": { pic: "aq-guarded", layout: "full", alt: { en: "A stormy night at sea: lightning strikes a dome of light, and the aquarium under it stays calm and lit", uk: "Штормова ніч на морі: блискавка б'є в купол світла, а під ним спокійно світиться акваріум", de: "Stürmische Nacht auf dem Meer: Ein Blitz trifft eine Kuppel aus Licht, darunter leuchtet ruhig das Aquarium", es: "Noche de tormenta en el mar: un rayo cae sobre una cúpula de luz y, debajo, el acuario sigue tranquilo e iluminado" } },
  "water-quality#what-is-measured": { pic: "aq-water-drop", layout: "full", alt: { en: "A huge drop of water with a fish, plants and the molecules of oxygen, nitrate and ammonium in it; six probes lead from the drop to the gauges pH, O2, EC, NO3, NH4 and temperature", uk: "Велика крапля води, в якій плавають рибки серед рослин і молекул кисню, нітрату та амонію; шість зондів ведуть від краплі до приладів pH, O2, EC, NO3, NH4 і температури", de: "Ein großer Wassertropfen mit Fischen, Pflanzen und den Molekülen von Sauerstoff, Nitrat und Ammonium; sechs Sonden führen vom Tropfen zu den Anzeigen für pH, O2, EC, NO3, NH4 und Temperatur", es: "Una gran gota de agua con peces, plantas y las moléculas de oxígeno, nitrato y amonio; seis sondas van de la gota a los indicadores de pH, O2, EC, NO3, NH4 y temperatura" } },
  "maintenance#the-maintenance-list": { pic: "aq-care", layout: "full", alt: { en: "Soap bubbles over an aquarium by the sea, each with a part of its care: the calendar, the filters, CO2, the fertilizers, the tests, the sponge; the rings are green, amber and red", uk: "Над акваріумом біля моря - мильні бульбашки, у кожній частина догляду: календар, фільтри, CO2, добрива, тести, губка; обідки зелені, жовті й червоний", de: "Seifenblasen über einem Aquarium am Meer, in jeder ein Teil der Pflege: Kalender, Filter, CO2, Dünger, Tests, Schwamm; die Ringe sind grün, gelb und rot", es: "Pompas de jabón sobre un acuario junto al mar, cada una con una parte del cuidado: el calendario, los filtros, el CO2, los abonos, los tests, la esponja; los aros son verdes, ámbar y rojo" } },
};
/** Links added under sections (by the English anchor): from a shared scheme to the services it shows (the
 * circulation's pump and flow sensor are on the filters' scheme); between a service and its calibration (the
 * user, 2026-12-12: the calibrations were reached only from the hubs). The label - the target page's title. */
const SCHEME_LINKS: Record<string, string[]> = {
  "filtration#the-filters-on-the-scheme": ["circulation"],
  "circulation#calibration-in-three-minutes": ["calibration-flow"],
  "fertilizers#calibration": ["calibration-pumps"],
  "maintenance#the-maintenance-list": ["calibration"],
  "calibration-flow#what-it-gives": ["circulation"],
  "calibration-bottles#what-it-gives": ["fertilizers"],
  "calibration-pumps#what-it-gives": ["fertilizers"],
};
const anchorOf = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** The scheme's parts and the links added by the sections' English anchors (`en` - the English list, the same order). */
const withSchemeParts = (c: AqContent, lang: "en" | "uk" | "de" | "es", en: AqContent): AqContent => ({
  ...c,
  list: c.list.map((d) => {
    const ed = en.list.find((x) => x.slug === d.slug);
    if (!ed) return d;
    const hero = HERO_PICS[d.slug];
    return {
      ...d,
      hero: hero && { pic: hero.pic, alt: hero.alt[lang] },
      sections: d.sections.map((sec, i) => {
        const key = `${d.slug}#${anchorOf(ed.sections[i]?.title ?? "")}`;
        const part = SCHEME_PARTS[key];
        const links = SCHEME_LINKS[key];
        const shown = SECTION_PICS[key];
        const partPics = PART_PICS[key];
        let out = sec;
        if (part && !sec.figure) out = { ...out, figure: { pic: part.pic, alt: part.alt[lang], layout: part.layout, legend: part.legend } };
        if (shown && !out.figure) out = { ...out, figure: { pic: shown.pic, alt: shown.alt[lang], layout: shown.layout, legend: shown.legend } };
        if (partPics) out = { ...out, parts: out.parts?.map((x, k) => ({ ...x, pic: partPics[k] })) };
        if (links) out = { ...out, links: [...(out.links ?? []), ...links.map((p) => ({ label: c.list.find((x) => x.slug === p)?.title ?? p, page: p }))] };
        return out;
      }),
    };
  }),
});

// a renamed section would lose its picture silently
const checkKeys = (en: AqContent) => {
  for (const key of [...Object.keys(SECTION_PICS), ...Object.keys(PART_PICS)]) {
    const [page, anchor] = key.split("#");
    if (!en.list.find((x) => x.slug === page)?.sections.some((x) => anchorOf(x.title) === anchor)) throw new Error(`aquarium picture for a missing section: ${key}`);
  }
};

const EN_RAW = withAfter(withBuild(merge(en, moreEn), buildEn), "co2-system", CO2_STATION.en);
checkKeys(EN_RAW);
const EN = withSchemeParts(EN_RAW, "en", EN_RAW);

/** A page written in English first (the system article's stage 3, 2026-12-10) and not yet in this language - the
 * English one in its place, so every language has the same addresses and links (replaced in stage 5). */
const withEnglishPages = (c: AqContent): AqContent => ({
  ...c,
  list: [...c.list, ...EN.list.filter((d) => !c.list.some((x) => x.slug === d.slug))],
});

const BY_LOCALE: Partial<Record<Locale, AqContent>> = {
  en: EN,
  uk: withSchemeParts(withEnglishPages(withAfter(withBuild(merge(uk, moreUk), buildUk), "co2-system", CO2_STATION.uk)), "uk", EN_RAW),
  de: withSchemeParts(withEnglishPages(withAfter(withBuild(merge(de, moreDe), buildDe), "co2-system", CO2_STATION.de)), "de", EN_RAW),
  es: withSchemeParts(withEnglishPages(withAfter(withBuild(merge(es, moreEs), buildEs), "co2-system", CO2_STATION.es)), "es", EN_RAW),
};

/** The physical build's pages (the overview, the year of autonomy and the build's articles) - the main page shows
 * them as their own block: the overview with its 3D picture, the others as cards in this order. */
export const BUILD_SLUGS: string[] = (() => {
  const build = buildEn.pages.map((d) => d.slug);
  const at = build.indexOf("co2-system") + 1;
  return ["system", "autonomy", ...build.slice(0, at), CO2_STATION.en.slug, ...build.slice(at)];
})();

export const aquarium = (locale: Locale): AqContent => BY_LOCALE[locale] ?? BY_LOCALE.en!;
export type { AqContent, AqDirection } from "./types";
