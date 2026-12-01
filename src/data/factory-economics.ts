// The demo factory's automation economics (the Factory section, /solutions/factory/ - the user, 2026-11-19: the
// person-hours a month the automation takes over and their money at the German average labour cost). One source
// for the page's figures, its text and its calculator: the calculator starts from DEFAULTS, a visitor puts in
// their own. The volumes are the demo shop's (nexus-edge-tech/demo migrations 062-066); the minutes per
// operation are estimates - each with its basis in `basis` (the page shows them), the money's rate from Destatis.
// The user's decisions (2026-11-19): the employer's side (the labour cost, the gross earnings beside it); the
// investment and the payback; the freed hours as people moved to other work (with the freed share); an extended
// calculator with three presets (a small, a medium, a large shop).

export interface FactoryInputs {
  // the anodizing lines (each its hoist, baths, rectifier)
  lines: number;
  // the bars a day on all the lines (the demo - one every 48 min, round the clock)
  barsPerDay: number;
  // the baths a bar goes through (the hoist's moves - one more: the load station to the first bath, ... the last
  // bath to the unload station)
  bathsPerBar: number;
  // the days a month the line runs (round the clock - 365 / 12)
  lineDaysPerMonth: number;
  // the line's shifts a day (round the clock - 3)
  lineShiftsPerDay: number;
  // the machining's working days a month and its shifts a day (the demo - weekdays, 6-22)
  shopDaysPerMonth: number;
  shopShiftsPerDay: number;
  // the CNC machines
  cncMachines: number;
  // the employer's cost of an hour worked, EUR (Destatis 2025, manufacturing)
  labourCostEurH: number;
  // the hours a full-time person works a month (for "people": the hours / this)
  hoursPerPersonMonth: number;
  // the integrator's hour (engineering, programming, commissioning), EUR
  engineeringEurH: number;
  // the running costs a month (support, updates, spare sensors), EUR
  runningEurMonth: number;
  // the share of the freed hours that goes into useful work, % (the rest is lost in the day's gaps - the
  // payback counts only this share; the user, 2026-11-19)
  usefulSharePct: number;
  // an interruption (2026-12-01, the user: the person leaves their other work for the line): the walk to the line
  // and back, min, and getting back into the work left, min (the resumption lag - studies measure seconds to
  // minutes; a cautious estimate)
  walkMin: number;
  resumeMin: number;
}

export const DEFAULTS: FactoryInputs = {
  lines: 1,
  barsPerDay: 30,
  bathsPerBar: 8,
  lineDaysPerMonth: 30.4,
  lineShiftsPerDay: 3,
  shopDaysPerMonth: 21.7,
  shopShiftsPerDay: 2,
  cncMachines: 2,
  labourCostEurH: 49.5,
  hoursPerPersonMonth: 160,
  engineeringEurH: 85,
  runningEurMonth: 300,
  usefulSharePct: 80,
  walkMin: 0.5,
  resumeMin: 0.5,
};

// the calculator's quick presets - "medium" is the demo shop (DEFAULTS)
export type PresetKey = "small" | "medium" | "large";
export const PRESETS: Record<PresetKey, FactoryInputs> = {
  // one line on two shifts on weekdays, one CNC machine on one shift
  small: { ...DEFAULTS, barsPerDay: 12, lineDaysPerMonth: 21.7, lineShiftsPerDay: 2, shopShiftsPerDay: 1, cncMachines: 1 },
  medium: DEFAULTS,
  // two lines of ten baths round the clock, six CNC machines on three shifts
  large: { ...DEFAULTS, lines: 2, barsPerDay: 64, bathsPerBar: 10, shopShiftsPerDay: 3, cncMachines: 6 },
};

// for comparison beside the labour cost: a skilled employee's gross earnings a month (Destatis, April 2025)
export const GROSS_SKILLED_EUR_MONTH = 4125;

// what an operation is counted per
export type Per =
  | "move" // each hoist move
  | "bar" // each bar on the line
  | "lineShift" // each shift of each line
  | "lineDay" // each day each line runs
  | "siteShift" // each shift of the site (the utilities - as long as the lines run)
  | "siteDay" // each day of the site
  | "machineShift" // each CNC machine in each machining shift
  | "shopShift" // each machining shift
  | "month";

export type Zone = "line" | "oven" | "qc" | "utilities" | "chem" | "machining" | "shop";

export interface Operation {
  key: string;
  zone: Zone;
  per: Per;
  // how many times per `per` (e.g. two rounds a shift)
  times: number;
  // the person's minutes each time: by hand, and what is left with Nexus Edge (0 - none)
  manualMin: number;
  leftMin: number;
  // what takes it over (the platform's parts) - the page's "how"
  by: string[];
  // where the minutes come from - shown on the page (estimates are said to be estimates)
  basis: "estimate" | "demo" | "regulation";
}

// the operations of the demo shop - automated (leftMin < manualMin) and kept by people (leftMin = manualMin, shown
// for the honest picture: they are not counted as savings)
export const OPERATIONS: Operation[] = [
  // the line
  { key: "hoistMoves", zone: "line", per: "move", times: 1, manualMin: 1.5, leftMin: 0, by: ["anodizing-line process", "hoist node", "position sensor"], basis: "estimate" },
  { key: "bathTiming", zone: "line", per: "bar", times: 1, manualMin: 3, leftMin: 0, by: ["anodizing-line process (recipe)"], basis: "estimate" },
  { key: "rectifierSetup", zone: "line", per: "bar", times: 1, manualMin: 4, leftMin: 0, by: ["rectifier node", "anodizing-line process (Ah -> coating)"], basis: "estimate" },
  { key: "bathRounds", zone: "line", per: "lineShift", times: 2, manualMin: 15, leftMin: 0, by: ["process-bath nodes", "temperature / level sensors", "warnings"], basis: "estimate" },
  { key: "batchRecord", zone: "line", per: "bar", times: 1, manualMin: 8, leftMin: 1, by: ["metrics and series", "the batch's route"], basis: "estimate" },
  { key: "loadUnload", zone: "line", per: "bar", times: 1, manualMin: 6, leftMin: 6, by: [], basis: "estimate" },
  { key: "bathTitration", zone: "line", per: "lineDay", times: 1, manualMin: 20, leftMin: 20, by: [], basis: "estimate" },
  // the oven
  { key: "ovenQueue", zone: "oven", per: "bar", times: 1, manualMin: 3, leftMin: 0, by: ["drying-oven process"], basis: "estimate" },
  // QC
  { key: "thicknessRecord", zone: "qc", per: "bar", times: 1, manualMin: 5, leftMin: 1, by: ["coating-gauge node", "quality-control process"], basis: "estimate" },
  { key: "visualCheck", zone: "qc", per: "bar", times: 1, manualMin: 6, leftMin: 6, by: [], basis: "estimate" },
  // the chemistry and wastewater (2026-11-19): the baths' topping-up with the concentrates, the tanks' stock, the
  // wastewater's checks
  { key: "bathDosing", zone: "chem", per: "lineShift", times: 1, manualMin: 15, leftMin: 0, by: ["chem-wastewater process (dosing by the drag-out)", "dosing pumps"], basis: "estimate" },
  { key: "tankStock", zone: "chem", per: "siteDay", times: 1, manualMin: 10, leftMin: 1, by: ["chemical-tank nodes (level)", "the days each lasts, the reorder warning"], basis: "estimate" },
  { key: "wastewaterChecks", zone: "chem", per: "siteDay", times: 4, manualMin: 10, leftMin: 0, by: ["wastewater-treatment node", "pH sensor", "dosing", "logbook from the series"], basis: "regulation" },
  // the utilities
  { key: "diWaterChecks", zone: "utilities", per: "siteDay", times: 2, manualMin: 5, leftMin: 0, by: ["di-water node", "conductivity sensor"], basis: "estimate" },
  { key: "utilityRounds", zone: "utilities", per: "siteShift", times: 1, manualMin: 10, leftMin: 0, by: ["air-compressor node", "process-chiller node", "warnings"], basis: "estimate" },
  // the machining
  { key: "machineLog", zone: "machining", per: "machineShift", times: 1, manualMin: 10, leftMin: 0, by: ["cnc-machine nodes", "machining process (OEE)"], basis: "estimate" },
  // the shop
  { key: "shiftReport", zone: "shop", per: "shopShift", times: 1, manualMin: 20, leftMin: 2, by: ["metal-shop process", "AI assistant"], basis: "estimate" },
  { key: "energyReport", zone: "shop", per: "month", times: 1, manualMin: 240, leftMin: 15, by: ["Energy Field", "Ledger"], basis: "estimate" },
];

/** How many times a month an operation's `per` happens. */
export const perMonth = (per: Per, i: FactoryInputs): number => {
  const bars = i.barsPerDay * i.lineDaysPerMonth;
  switch (per) {
    case "move":
      return bars * (i.bathsPerBar + 1);
    case "bar":
      return bars;
    case "lineShift":
      return i.lineDaysPerMonth * i.lineShiftsPerDay * i.lines;
    case "lineDay":
      return i.lineDaysPerMonth * i.lines;
    case "siteShift":
      return i.lineDaysPerMonth * i.lineShiftsPerDay;
    case "siteDay":
      return i.lineDaysPerMonth;
    case "machineShift":
      return i.shopDaysPerMonth * i.shopShiftsPerDay * i.cncMachines;
    case "shopShift":
      return i.shopDaysPerMonth * i.shopShiftsPerDay;
    case "month":
      return 1;
  }
};

// the line's interruptions (the synthetic row `interruptions`, per bar): by hand the person is called away for each
// hoist move (the loading and the unloading - in the first and the last move's visit); with Nexus Edge only twice -
// to hang the parts and to take them off, called by the line's lamp when the tray waits
export const VISITS_LEFT_PER_BAR = 2;
export const visitsManualPerBar = (i: FactoryInputs) => i.bathsPerBar + 1;

export interface OperationResult {
  op: Operation;
  timesMonth: number;
  manualH: number;
  leftH: number;
  savedH: number;
  savedEur: number;
}

// what an investment item is counted per
export type CapexPer = "bath" | "line" | "machine" | "site";

export interface CapexItem {
  key: string;
  per: CapexPer;
  // the hardware's price per unit, EUR, and the integrator's hours per unit (engineering, programming, commissioning)
  eur: number;
  hours: number;
  basis: "estimate" | "price";
}

// the investment - the hardware and the work a shop without them needs (a manual line: a crane on a pendant, no
// sensors in the baths); the prices are list-price level estimates, the pH set - a maker's eShop price
export const CAPEX: CapexItem[] = [
  // each bath: temperature and level sensors, their I/O
  { key: "bathSensors", per: "bath", eur: 700, hours: 4, basis: "estimate" },
  // each line: the hoist's automation (PLC, position encoder, drives, safety fence / light curtain)
  { key: "hoistAutomation", per: "line", eur: 45000, hours: 120, basis: "estimate" },
  // each line: the rectifier's control interface
  { key: "rectifierInterface", per: "line", eur: 1500, hours: 8, basis: "estimate" },
  // each line: a coating gauge with a data interface
  { key: "coatingGauge", per: "line", eur: 4500, hours: 4, basis: "estimate" },
  // each CNC machine: its data connection (OPC UA / MTConnect gateway)
  { key: "cncConnection", per: "machine", eur: 1200, hours: 8, basis: "estimate" },
  // the site: the wastewater's pH measuring set, its dosing pump and control, the DI water's conductivity
  { key: "wastewaterPh", per: "site", eur: 1024, hours: 4, basis: "price" },
  { key: "wastewaterDosing", per: "site", eur: 2500, hours: 8, basis: "estimate" },
  // the site: the wastewater's collection tank and settler levels (the transfer pump, the filter press by them)
  { key: "wastewaterLevels", per: "site", eur: 900, hours: 4, basis: "estimate" },
  // each line: the dosing pumps for its dosed baths (five) with their control; the concentrates' tanks' levels
  { key: "bathDosing", per: "line", eur: 4500, hours: 20, basis: "estimate" },
  { key: "tankLevels", per: "site", eur: 1500, hours: 6, basis: "estimate" },
  { key: "diConductivity", per: "site", eur: 900, hours: 2, basis: "estimate" },
  // the site: energy meters, the compressor's and the chiller's pressure / temperature sensors
  { key: "utilityMeters", per: "site", eur: 3000, hours: 12, basis: "estimate" },
  // the site: the edge server (industrial PC, network, UPS) and Nexus Edge's setup - the shop's model, processes, panels
  { key: "edgeServer", per: "site", eur: 3500, hours: 60, basis: "estimate" },
];

/** How many units of an investment item a shop has. */
export const capexUnits = (per: CapexPer, i: FactoryInputs): number => {
  switch (per) {
    case "bath":
      return i.bathsPerBar * i.lines;
    case "line":
      return i.lines;
    case "machine":
      return i.cncMachines;
    case "site":
      return 1;
  }
};

export interface CapexResult {
  item: CapexItem;
  units: number;
  hardwareEur: number;
  workEur: number;
  eur: number;
}

export interface FactoryResult {
  ops: OperationResult[];
  manualH: number;
  leftH: number;
  savedH: number;
  savedEur: number;
  // the freed hours' money that goes into useful work (savedEur x usefulSharePct)
  usefulEur: number;
  // the freed share of the hours by hand (0..1)
  savedShare: number;
  // the saved hours in full-time people (moved to other work)
  people: number;
  capex: CapexResult[];
  capexEur: number;
  // the saving a month less the running costs
  netEurMonth: number;
  // the months the investment pays back in (null - it never does)
  paybackMonths: number | null;
}

/** The month's person-hours by hand and with Nexus Edge, the saved hours and their money, the investment and
 * its payback; `operations` / `capexItems` - the tables (the calculator's edited ones). */
export const compute = (
  i: FactoryInputs = DEFAULTS,
  operations: Operation[] = OPERATIONS,
  capexItems: CapexItem[] = CAPEX,
): FactoryResult => {
  const ops = operations.map((op) => {
    const timesMonth = perMonth(op.per, i) * op.times;
    const manualH = (timesMonth * op.manualMin) / 60;
    const leftH = (timesMonth * op.leftMin) / 60;
    const savedH = manualH - leftH;
    return { op, timesMonth, manualH, leftH, savedH, savedEur: savedH * i.labourCostEurH };
  });
  // the interruptions - each one's walk and resumption, by hand and with Nexus Edge
  const visitMin = i.walkMin + i.resumeMin;
  const interruptions: Operation = {
    key: "interruptions",
    zone: "line",
    per: "bar",
    times: 1,
    manualMin: visitsManualPerBar(i) * visitMin,
    leftMin: VISITS_LEFT_PER_BAR * visitMin,
    by: ["the line's lamp and buttons", "the trays wait for the person"],
    basis: "estimate",
  };
  {
    const timesMonth = perMonth("bar", i);
    const manualH = (timesMonth * interruptions.manualMin) / 60;
    const leftH = (timesMonth * interruptions.leftMin) / 60;
    ops.push({ op: interruptions, timesMonth, manualH, leftH, savedH: manualH - leftH, savedEur: (manualH - leftH) * i.labourCostEurH });
  }
  const sum = (k: "manualH" | "leftH" | "savedH" | "savedEur") => ops.reduce((a, o) => a + o[k], 0);
  const manualH = sum("manualH");
  const savedH = sum("savedH");
  const savedEur = sum("savedEur");
  const capex = capexItems.map((item) => {
    const units = capexUnits(item.per, i);
    const hardwareEur = units * item.eur;
    const workEur = units * item.hours * i.engineeringEurH;
    return { item, units, hardwareEur, workEur, eur: hardwareEur + workEur };
  });
  const capexEur = capex.reduce((a, c) => a + c.eur, 0);
  const usefulEur = (savedEur * Math.min(100, Math.max(0, i.usefulSharePct))) / 100;
  const netEurMonth = usefulEur - i.runningEurMonth;
  return {
    ops,
    manualH,
    leftH: sum("leftH"),
    savedH,
    savedEur,
    usefulEur,
    savedShare: manualH > 0 ? savedH / manualH : 0,
    people: savedH / i.hoursPerPersonMonth,
    capex,
    capexEur,
    netEurMonth,
    paybackMonths: netEurMonth > 0 ? capexEur / netEurMonth : null,
  };
};

// the sources of the figures (the page's Sources block)
export const SOURCES = {
  labourCost: {
    title: "Destatis, press release No. 148 of 29 April 2026: labour costs 2025",
    url: "https://www.destatis.de/DE/Presse/Pressemitteilungen/2026/04/PD26_148_624.html",
  },
  nonWage: {
    title: "Destatis: non-wage labour costs per 100 EUR of gross earnings",
    url: "https://www.destatis.de/DE/Themen/Arbeit/Arbeitskosten-Lohnnebenkosten/Tabellen/lohnkosten-deutschland.html",
  },
  grossEarnings: {
    title: "Destatis, press release No. 103 of March 2026: earnings in skilled trades, April 2025",
    url: "https://www.destatis.de/DE/Presse/Pressemitteilungen/2026/03/PD26_103_62.html",
  },
  wastewaterAnnex40: {
    title: "AbwV Annex 40 - metal working and metal processing (covers anodizing plants)",
    url: "https://www.gesetze-im-internet.de/abwv/anhang_40.html",
  },
  wastewaterLogbook: {
    title: "AbwV § 3 and Annex 2 - the operating logbook with the self-monitoring results",
    url: "https://www.gesetze-im-internet.de/abwv/anlage_2.html",
  },
  phSet: {
    title: "KROHNE eShop: SMARTPAT PH 8320 set - a digital pH sensor for water and wastewater",
    url: "https://eshop.krohne.com/nl/analysis-instruments/ph/70/2-wire-measuring-set-with-digital-ph-sensor-out-of-glass",
  },
  engineeringRates: {
    title: "freelancermap: freelance software developers' hourly rates in Germany (the median 90 EUR net, half 80-100 EUR)",
    url: "https://www.freelancermap.de/blog/?p=72121",
  },
  qualanod: {
    title: "QUALANOD - the quality label for sulfuric acid anodizing: in-house control, inspections",
    url: "https://www.qualanod.net/performance-monitoring.html",
  },
} as const;
