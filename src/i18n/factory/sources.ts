// The Factory section's sources (the pages' Sources blocks; iot memory "texts with sources"): the links the texts
// rest on, by page. The titles in English - the sources' own languages are English and German.
import type { FSource } from "./types";
import { SOURCES as ECON } from "../../data/factory-economics";

const PROCESS: FSource[] = [
  { title: "Products Finishing: Aluminum Anodizing - the process steps and the bath's control", url: "https://pfonline.com/articles/aluminum-anodizing" },
  {
    title: "Products Finishing: How to Apply the 720 Rule to Current Density Anodizing",
    url: "https://pfonline.com/articles/how-to-apply-the-720-rule-to-current-density-anodizing",
  },
];

const AUTOMATION: FSource[] = [
  { title: "Products Finishing: Total Control Anodizing - automatic analysis and replenishment, the line's data", url: "https://pfonline.com/articles/total-control-anodizing" },
  { title: "Technic: hoist automation - PLC / PC control, the process times and sequences", url: "https://www.technic.com/equipment/automated-systems/standard-hoists/hoist-automation" },
  {
    title: "ALMAWATECH: wastewater treatment in the metal industry - the chamber filter press",
    url: "https://www.almawatech.com/en/plant_engineering_and_plant_optimization/abwasserbehandlung-in-der-metallindustrie-so-loesen-cp-anlagen-die-herausforderungen/",
  },
  { title: "University of Waikato: Studies of anodising sludge and its uses (aluminium hydroxide)", url: "https://researchcommons.waikato.ac.nz/handle/10289/4800" },
  ECON.wastewaterAnnex40,
  ECON.wastewaterLogbook,
  ECON.qualanod,
];

// the guide's blocks (2026-12-01): people and the automation (jidoka, andon), the racking's payback
const GUIDE: FSource[] = [
  { title: "Toyota: the Toyota Production System - jidoka (automation with a human touch) and the andon", url: "https://global.toyota/en/company/vision-and-philosophy/production-system/" },
  { title: "Toyota UK Magazine: Jidoka - Toyota Production System guide", url: "https://mag.toyota.co.uk/jidoka-toyota-production-system/" },
  { title: "Toyota UK Magazine: Andon - Toyota Production System guide", url: "https://mag.toyota.co.uk/andon-toyota-production-system/" },
  { title: "Products Finishing: Racking and conveyor automation solutions - the racking automation's payback in a high-mix, low-volume shop", url: "https://pfonline.com/articles/racking-and-conveyor-automation-solutions" },
];

// the economics' blocks (2026-12-01): the interruptions, the walking, the bottleneck, the skilled-worker shortage
const ECON_GUIDE: FSource[] = [
  { title: "Opportune moments for task interruptions: the cognitive mechanisms of interruption-timing effects (PMC, 2025)", url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11775001/" },
  { title: "Iqbal, Horvitz: Disruption and recovery of computing tasks - field study, analysis and directions (CHI 2007)", url: "https://www.erichorvitz.com/CHI_2007_Iqbal_Horvitz.pdf" },
  { title: "Lean Enterprise Institute: how a simple spaghetti chart led to huge wins at Thrustmaster of Texas", url: "https://www.lean.org/the-lean-post/articles/small-chart-big-impact-how-a-simple-spaghetti-chart-led-to-huge-wins-at-thrustmaster-of-texas/" },
  { title: "Theory of constraints - Goldratt's five focusing steps, the system's one constraint", url: "https://en.wikipedia.org/wiki/Theory_of_constraints" },
  { title: "KOFA (IW Köln): Fachkräftereport Q3 2025 - the skilled-worker gap in metalworking occupations", url: "https://www.kofa.de/media/Publikationen/KOFA_Kompakt/Fachkraeftereport_Q3.25.pdf" },
];

const ECONOMICS: FSource[] = [...ECON_GUIDE, ECON.labourCost, ECON.nonWage, ECON.grossEarnings, ECON.phSet, ECON.engineeringRates, ECON.wastewaterLogbook];

// the main page's article (2026-12-29): the roles, the manual skills, the alarms' number, the emergency stop
const WORK: FSource[] = [
  { title: "Bainbridge: Ironies of Automation (Automatica, 1983)", url: "https://en.wikipedia.org/wiki/Ironies_of_Automation" },
  { title: "Parasuraman, Sheridan, Wickens: A Model for Types and Levels of Human Interaction with Automation (IEEE, 2000)", url: "https://vufind.lboro.ac.uk/PrimoRecord/cdi_ieee_primary_844354" },
  { title: "IChemE: Alarm management - a practical guide (how many alarms an operator can handle)", url: "https://www.icheme.org/media/16019/icheme-alarm-management-practical-guide-06_05_2021.pdf" },
  { title: "ISO 13850: Safety of machinery - the emergency stop function", url: "https://www.iso.org/standard/59970.html" },
];

export const FACTORY_SOURCES = { overview: [...WORK, ...GUIDE.slice(0, 3), ...PROCESS, AUTOMATION[0], AUTOMATION[1]], automation: [...GUIDE, ...PROCESS, ...AUTOMATION], economics: ECONOMICS };
