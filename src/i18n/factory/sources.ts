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

const ECONOMICS: FSource[] = [ECON.labourCost, ECON.nonWage, ECON.grossEarnings, ECON.phSet, ECON.engineeringRates, ECON.wastewaterLogbook];

export const FACTORY_SOURCES = { overview: [...PROCESS, AUTOMATION[0], AUTOMATION[1]], automation: [...PROCESS, ...AUTOMATION], economics: ECONOMICS };
