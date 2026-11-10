// The aquarium pages' sources (the user, 2026-11-10: a "Sources" block under the texts, the outside
// knowledge they rest on) - by the page's slug, one list for every language (the links are what they are).
// Only what a page's text really draws on: clubs and forums of the hobby, makers' guides, references -
// not every link a search finds (content farms left out).
export interface AqSource {
  label: string;
  href: string;
}

export const AQ_SOURCES: Record<string, AqSource[]> = {
  siesta: [
    { label: "UKAPS - Midday lighting pause (siesta) in tanks without CO2", href: "https://ukaps.org/forum/threads/midday-lighting-pause-siesta-in-tanks-without-co2.36013/page-2" },
    { label: "Aquarium Co-op forum - Lighting siestas and dual siestas", href: "https://forum.aquariumcoop.com/topic/435-lighting-siestas-and-dual-siestas/page/3/" },
    { label: "The Barr Report - Best lighting duration (photoperiod)", href: "https://barrreport.com/threads/best-lighting-duration-photoperiod-for-my-20g.10901/" },
    { label: "Charterhouse Aquatics - Aquarium lighting 101: PAR, spectrum and photoperiod", href: "https://charterhouse-aquatics.com/blogs/help-guides/aquarium-lighting-101-understanding-par-spectrum-photoperiod" },
    { label: "JBL - Lack of oxygen in the morning", href: "https://www.jbl.de/nl/blog/detail/395/lack-of-oxygen-in-the-morning?country=nl" },
  ],
  rain: [
    { label: "Fluval - Spray bar kit (above the water: the most surface agitation and oxygen)", href: "https://aquariumdepot.ca/collections/vendors/products/fluval-fx-spray-bar-kit" },
    { label: "ScapeCrunch - CO2 and the spray bar, a summary", href: "https://scapecrunch.com/threads/co2-spray-bar-a-summary.1009/" },
    { label: "Aquatic Community - Dry and rainy seasons in the aquarium", href: "https://www.aquaticcommunity.com/aquarium/seasons.php" },
    { label: "Aqua-Fish - Simulating rainy seasons in the aquarium", href: "https://en.aqua-fish.net/articles/simulating-rainy-seasons-aquarium" },
    { label: "Aquarium Co-op forum - Rain simulation", href: "https://forum.aquariumcoop.com/topic/26727-rain-simulation" },
    { label: "JBL - Lack of oxygen in the morning", href: "https://www.jbl.de/nl/blog/detail/395/lack-of-oxygen-in-the-morning?country=nl" },
  ],
  "light-templates": [
    { label: "Charterhouse Aquatics - Aquarium lighting 101: PAR, spectrum and photoperiod", href: "https://charterhouse-aquatics.com/blogs/help-guides/aquarium-lighting-101-understanding-par-spectrum-photoperiod" },
    { label: "The Barr Report - Best lighting duration (photoperiod)", href: "https://barrreport.com/threads/best-lighting-duration-photoperiod-for-my-20g.10901/" },
    { label: "UKAPS - Midday lighting pause (siesta)", href: "https://ukaps.org/forum/threads/midday-lighting-pause-siesta-in-tanks-without-co2.36013/page-2" },
  ],
  light: [
    { label: "Charterhouse Aquatics - Aquarium lighting 101: PAR, spectrum and photoperiod", href: "https://charterhouse-aquatics.com/blogs/help-guides/aquarium-lighting-101-understanding-par-spectrum-photoperiod" },
    { label: "The Barr Report - Best lighting duration (photoperiod)", href: "https://barrreport.com/threads/best-lighting-duration-photoperiod-for-my-20g.10901/" },
  ],
  "light-setup": [
    { label: "Charterhouse Aquatics - Aquarium lighting 101: PAR, spectrum and photoperiod", href: "https://charterhouse-aquatics.com/blogs/help-guides/aquarium-lighting-101-understanding-par-spectrum-photoperiod" },
  ],
  circulation: [
    { label: "Aquasabi - Filtration in a plant aquarium", href: "https://aquasabi.com/aquascaping-wiki_filtration_filtration-in-a-plant-aquarium" },
    { label: "UKAPS - Why is rapid water circulation important?", href: "https://ukaps.org/forum/threads/why-is-rapid-water-circulation-important.33655" },
  ],
  filtration: [
    { label: "Aquasabi - Filtration in a plant aquarium", href: "https://aquasabi.com/aquascaping-wiki_filtration_filtration-in-a-plant-aquarium" },
    { label: "ScapeCrunch - The great big filter thread", href: "https://scapecrunch.com/threads/the-great-big-filter-thread.2961/page-2" },
  ],
  heating: [
    { label: "Bulk Reef Supply - Common aquarium heater mistakes", href: "https://fresh.bulkreefsupply.com/content/post/common-aquarium-heater-mistakes" },
    { label: "Monster Fish Keepers - Modes of failure: glass submersible heaters", href: "https://www.monsterfishkeepers.com/forums/threads/modes-of-failure-glass-submersible-heaters.106404/page-3" },
    { label: "Patent US5113057A - Doubly-controlled aquarium safety heater", href: "https://patents.google.com/patent/US5113057A/en" },
  ],
  aeration: [
    { label: "JBL - Lack of oxygen in the morning", href: "https://www.jbl.de/nl/blog/detail/395/lack-of-oxygen-in-the-morning?country=nl" },
    { label: "ANGFA (rainbowfish) - Dissolved oxygen", href: "https://rainbowfish.angfa.org.au/keeping_and_caring/dissolved_oxygen.html" },
    { label: "ThinkFish - Fish tank aeration", href: "https://www.thinkfish.co.uk/encyclopedia/aeration" },
  ],
  "water-change": [
    { label: "Aquarium Computer - A deep dive into automatic water changes", href: "https://www.aquariumcomputer.com/2024/10/01/" },
    { label: "Aquarium Co-op forum - Small daily water changes", href: "https://forum.aquariumcoop.com/topic/3572-small-daily-water-changes/" },
  ],
  co2: [
    { label: "CO2Art - 7 things you need to know about drop checkers", href: "https://support.co2art.eu/kb/articles/7-things-you-need-to-know-about-drop-checkers" },
    { label: "The Barr Report - Drop checkers / CO2 indicators: why and how", href: "https://barrreport.com/threads/drop-checkers-co2-indicators-why-and-how.2639/post-15190" },
    { label: "NJAGC - The drop checker", href: "https://www.njagc.net/wp/?p=1210" },
  ],
  fertilizers: [
    { label: "The Barr Report - EI light: the estimative index", href: "https://barrreport.com/threads/ei-light-for-the-less-techical-aspects-of-the-estimative-index.1787/post-9232" },
    { label: "CO2Art - Estimative index, an easy way to fertilise a planted aquarium", href: "https://www.co2art.eu/blogs/blog/16718492-estimative-index-easy-way-fertilisers-for-planted-aquarium" },
    { label: "Aquarium Science - The estimative index", href: "https://aquariumscience.org/index.php/15-5-3-estimative-index" },
  ],
  "water-quality": [
    { label: "Bulk Reef Supply - pH probe calibration and how to care for one", href: "https://bulkreefsupply.com/content/post/md-2021-05-ph-probe-calibration-and-how-to-care-for-one" },
    { label: "Bulk Reef Supply - How often should I calibrate my probes?", href: "https://www.bulkreefsupply.com/content/post/faq-35-how-often-should-i-calibrate-my-probes" },
  ],
  "calibration-probes": [
    { label: "Bulk Reef Supply - pH probe calibration and how to care for one", href: "https://bulkreefsupply.com/content/post/md-2021-05-ph-probe-calibration-and-how-to-care-for-one" },
    { label: "Bulk Reef Supply - How often should I calibrate my probes?", href: "https://www.bulkreefsupply.com/content/post/faq-35-how-often-should-i-calibrate-my-probes" },
  ],
  calibration: [
    { label: "Bulk Reef Supply - How often should I calibrate my probes?", href: "https://www.bulkreefsupply.com/content/post/faq-35-how-often-should-i-calibrate-my-probes" },
  ],
  uv: [
    { label: "All Pond Solutions - Why does a UV sterilizer have a maximum flow rate?", href: "https://support.allpondsolutions.co.uk/support/solutions/articles/44001284257-why-does-a-uv-sterilizer-have-a-maximum-flow-rate-" },
    { label: "Chewy - UV filters for fish tanks and ponds", href: "https://www.chewy.com/education/fish/general/uv-filters-for-aquariums" },
  ],
  safety: [
    { label: "Reef Builders - What you need to know about aquariums and electrical safety", href: "https://reefbuilders.com/2024/05/13/what-you-need-to-know-about-aquariums-and-electrical-safety" },
    { label: "All Pond Solutions - What is a drip loop and why do you need one?", href: "https://support.allpondsolutions.co.uk/support/solutions/articles/44001284233-what-is-a-drip-loop-and-why-do-you-need-one-" },
  ],
};
