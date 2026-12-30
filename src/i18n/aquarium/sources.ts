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
    { label: "Engineering ToolBox - System curve and pump performance curve", href: "https://www.engineeringtoolbox.com/pump-system-curves-d_635.html" },
  ],
  filtration: [
    { label: "Aquasabi - Filtration in a plant aquarium", href: "https://aquasabi.com/aquascaping-wiki_filtration_filtration-in-a-plant-aquarium" },
    { label: "ScapeCrunch - The great big filter thread", href: "https://scapecrunch.com/threads/the-great-big-filter-thread.2961/page-2" },
    { label: "Global Seafood Alliance - Unit processes in recirculating systems: biofiltration", href: "https://www.globalseafood.org/advocate/review-unit-processes-in-ras-systems/" },
    { label: "SRAC 4502 - How to start a biofilter (nitrification)", href: "https://www.srac.msstate.edu/pdfs/Fact%20Sheets/4502%20How%20to%20Start%20a%20Biofilter.pdf" },
    { label: "SRAC 453 - Recirculating aquaculture tank production systems: a review of current design practice", href: "https://www.srac.msstate.edu/pdfs/Fact%20Sheets/453%20Recirculating%20Aquaculture%20Tank%20Production%20Systems-%20A%20Review%20of%20Current%20Design%20Practice.pdf" },
  ],
  heating: [
    { label: "Bulk Reef Supply - Common aquarium heater mistakes", href: "https://fresh.bulkreefsupply.com/content/post/common-aquarium-heater-mistakes" },
    { label: "Monster Fish Keepers - Modes of failure: glass submersible heaters", href: "https://www.monsterfishkeepers.com/forums/threads/modes-of-failure-glass-submersible-heaters.106404/page-3" },
    { label: "Patent US5113057A - Doubly-controlled aquarium safety heater", href: "https://patents.google.com/patent/US5113057A/en" },
  ],
  aeration: [
    { label: "JBL - Lack of oxygen in the morning", href: "https://www.jbl.de/nl/blog/detail/395/lack-of-oxygen-in-the-morning?country=nl" },
    { label: "UF/IFAS - Dissolved oxygen for fish production", href: "https://ask.ifas.ufl.edu/publication/FA002" },
    { label: "ThinkFish - Fish tank aeration", href: "https://www.thinkfish.co.uk/encyclopedia/aeration" },
  ],
  "water-change": [
    { label: "Aquarium Computer - A deep dive into automatic water changes", href: "https://www.aquariumcomputer.com/2024/10/01/" },
    { label: "Aquarium Co-op forum - Small daily water changes", href: "https://forum.aquariumcoop.com/topic/3572-small-daily-water-changes/" },
    { label: "Aquarium Science - Chloramines", href: "https://aquariumscience.org/index.php/5-5-2-chloramines" },
    { label: "Aquarium Science - Activated carbon", href: "https://aquariumscience.org/7-4-2-activated-carbon/" },
    { label: "US Water Systems - Removing chloramines: catalytic carbon and contact time", href: "https://uswatersystems.com/blogs/blog/what-is-the-best-way-to-remove-chloramines-from-wat-er" },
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
    { label: "Atlas Scientific - What is electrical isolation (probes in the same water)", href: "https://atlas-scientific.com/blog/what-is-electrical-isolation/" },
    { label: "HORIBA - Galvanic vs optical dissolved oxygen sensors", href: "https://www.horiba.com/int/water-quality/support/technical-tips/electrodes/galvanic-vs-optical-dissolved-oxygen-sensors/" },
    { label: "Yokogawa - Optical dissolved oxygen compared with polarographic and galvanic", href: "https://yokogawa.com/ca/library/resources/faqs/what-are-the-advantages-of-optical-fluorescence-dissolved-oxygen-measurement-compared-to-the-polarographic-and-galvanic-methods" },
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
    { label: "CSIRO Environmental Chemistry - Photodegradation of iron(III)-EDTA", href: "https://www.publish.csiro.au/en/EN04025" },
    { label: "UKAPS - Should I use a UV sterilizer with EI dosing?", href: "https://www.ukaps.org/forum/threads/should-i-use-a-uv-sterilizer-with-ei-dosing.50482" },
  ],
  "camera-and-nodes": [
    { label: "OATA - How to look after discus", href: "https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/how-to-look-after-discus/" },
    { label: "Aquarium Co-Op - Care guide for discus fish", href: "https://www.aquariumcoop.com/blogs/aquarium/discus-care-guide" },
    { label: "OATA - African Malawi cichlids, care sheet", href: "https://ornamentalfish.org/wp-content/uploads/African-Malawi-cichlids-Sept-2022.pdf" },
    { label: "Aqueon - Freshwater shrimp care guide", href: "https://aqueon.com/resources/care-guides/shrimp-freshwater" },
    { label: "Practical Fishkeeping - The low-tech planted aquarium", href: "https://www.practicalfishkeeping.co.uk/features/the-low-tech-planted-aquarium/" },
  ],
  system: [
    { label: "Reef Builders - What you need to know about aquariums and electrical safety", href: "https://reefbuilders.com/2024/05/13/what-you-need-to-know-about-aquariums-and-electrical-safety" },
    { label: "Aqueon - The drip loop", href: "https://www.aqueon.com/-/media/project/oneweb/aqueon/files/us/driploop.pdf" },
    { label: "Bulk Reef Supply - Aquarium heater failure", href: "https://www.bulkreefsupply.com/content/post/aquarium-heater-failure" },
    { label: "Pumps & Systems - Suction piping, NPSH and cavitation", href: "https://www.pumpsandsystems.com/suction-piping-npsh-cavitation" },
    { label: "Michael Smith Engineers - Suction pipeline design", href: "https://www.michael-smith-engineers.co.uk/resources/useful-info/suction-pipeline-design" },
    { label: "WaterWorld - Considerations for designing piping adjacent to a centrifugal pump", href: "https://www.waterworld.com/drinking-water/distribution/article/16190795/considerations-for-designing-piping-adjacent-to-a-centrifugal-pump" },
    { label: "Bulk Reef Supply - How to size a return pump (head loss of pipe, bends and fittings)", href: "https://www.bulkreefsupply.com/content/post/how-to-size-a-return-pump" },
  ],
  "water-path": [
    { label: "Bulk Reef Supply - How an aquarium overflow works and how to choose one", href: "https://www.bulkreefsupply.com/choosing-an-aquarium-overflow" },
    { label: "Bulk Reef Supply - Durso, Herbie and BeanAnimal overflows (siphon and backup drains)", href: "https://www.bulkreefsupply.com/content/post/md-2017-08-durso-herbie-bean-animal-overflow" },
    { label: "Reef Aquarium - Aquarium plumbing basics", href: "https://reefaquarium.com/2012/aquarium-plumbing-basics" },
    { label: "Pumps & Systems - Suction piping, NPSH and cavitation", href: "https://www.pumpsandsystems.com/suction-piping-npsh-cavitation" },
    { label: "Wikipedia - Darcy friction factor formulae (Swamee-Jain)", href: "https://en.wikipedia.org/wiki/Darcy_friction_factor_formulae" },
    { label: "Engineering ToolBox - Minor loss coefficients of pipe components", href: "https://www.engineeringtoolbox.com/minor-loss-coefficients-pipes-d_626.html" },
    { label: "Engineering ToolBox - NPSH, net positive suction head", href: "https://www.engineeringtoolbox.com/npsh-net-positive-suction-head-d_634.html" },
  ],
  "co2-system": [
    { label: "Aquarium Lesson - CO2 diffuser guide: placement, types and flow", href: "https://aquariumlesson.com/lessons/co2-diffuser-guide/" },
    { label: "Aquarium Lesson - CO2 reactor guide for planted tanks", href: "https://aquariumlesson.com/lessons/co2-reactor-guide/" },
    { label: "Green Aqua - The pros and cons of using a CO2 reactor", href: "https://greenaqua.hu/en/blog/post/the-pros-and-cons-of-using-a-co2-reactor" },
    { label: "Smart Aquarium Guide - CO2 reactor vs CO2 diffuser", href: "https://smartaquariumguide.com/co2-reactor-vs-co2-diffuser/" },
  ],
  autonomy: [
    { label: "Aquarium Computer - A deep dive into automatic water changes", href: "https://www.aquariumcomputer.com/2024/10/01/" },
    { label: "2Hr Aquarist - What is the expiry date (of a fertilizer)?", href: "https://2hraquarist.gorgias.help/en-US/what-is-the-expiry-date-544511" },
    { label: "UKAPS forum - How long does your CO2 cylinder last you?", href: "https://www.ukaps.org/forum/threads/how-long-does-your-co2-cylinder-last-you.33193" },
    { label: "Bulk Reef Supply - How often should I calibrate my probes?", href: "https://www.bulkreefsupply.com/content/post/faq-35-how-often-should-i-calibrate-my-probes" },
    { label: "Chewy - How to choose the best automatic fish feeder", href: "https://www.chewy.com/education/fish/general/how-to-choose-the-best-automatic-fish-feeders" },
  ],
  "co2-generator-station": [
    { label: "Directive 2014/68/EU (pressure equipment), Annex I - essential safety requirements", href: "https://www.legislation.gov.uk/eudr/2014/68/annexes" },
    { label: "Cabinet of Ministers of Ukraine - the new Technical Regulation on pressure equipment (No. 27, 2019)", href: "https://www.kmu.gov.ua/news/zatverdzheno-novij-tehnichnij-reglament-obladnannya-yake-pracyuye-pid-tiskom" },
    { label: "AIGA 062/09 - Methods to avoid and detect internal gas cylinder corrosion", href: "https://asiaiga.org/uploaded_docs/AIGA%20062_09%20Methods%20to%20avoid%20and%20detect%20internal%20gas%20cylinder%20corrosion.pdf" },
    { label: "ISO 11439 - High pressure cylinders for the on-board storage of natural gas (200 bar reference)", href: "https://standards.iteh.ai/catalog/standards/iso/4d73de14-0514-4d8d-91ef-6b86d2a5046e/iso-11439-2013" },
    { label: "Spirax Sarco - Product handbook: polycarbonate filter bowl 10 bar g, metal bowl 17 bar g", href: "https://ebooks.spiraxsarco.com/view/77532886/1292/" },
    { label: "UKAPS forum - How long does your CO2 cylinder last you?", href: "https://www.ukaps.org/forum/threads/how-long-does-your-co2-cylinder-last-you.33193" },
    { label: "Prom.ua - Baking soda, 25 kg bag (the calculator's default price)", href: "https://prom.ua/ua/p1623592359-soda-pischevaya-natrij.html" },
    { label: "Prom.ua - Citric acid, 25 kg bag (the calculator's default price)", href: "https://prom.ua/ua/p439580475-limonnaya-kislota.html" },
    { label: "OLX - 50 l CNG cylinders (a second-hand price example)", href: "https://www.olx.ua/d/uk/obyavlenie/baloni-metan-50l-oblegchen-IDXJmGn.html" },
  ],
  safety: [
    { label: "Reef Builders - What you need to know about aquariums and electrical safety", href: "https://reefbuilders.com/2024/05/13/what-you-need-to-know-about-aquariums-and-electrical-safety" },
    { label: "All Pond Solutions - What is a drip loop and why do you need one?", href: "https://support.allpondsolutions.co.uk/support/solutions/articles/44001284233-what-is-a-drip-loop-and-why-do-you-need-one-" },
  ],
};
