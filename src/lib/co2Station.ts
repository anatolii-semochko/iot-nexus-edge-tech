// The CO2 generation station's model (the article /solutions/aquarium/co2-generator-station/, the user's notes
// ne-development/content-notices/CO2 generator.txt, 2026-12-12): generators of citric acid and baking soda
// filling a group of storage cylinders through one line - no compressor, so each charge only pushes gas while
// the generator's pressure is above the storage's. One model for the article's volume chart, its calculator
// and the scheme the calculator draws (a string, so the server's first render and the browser share it).

// --- the calculator's inputs (the user's notes): their defaults and ranges ---
// the defaults: 3 generators of 5 l filled to 75 %, 4 cylinders of 50 l at 25 bar (the article's drawing); the
// calculator compares with a 10 l liquid cylinder (the user, 2026-12-12)
export const STATION_DEFAULTS = { generators: 3, generatorL: 5, fill: 0.75, cylinderL: 50, cylinders: 4, pressure: 25, equivalent: 10 };
export const STATION_RANGES = {
  pressure: { min: 3, max: 50, step: 1 },
  generatorL: { min: 1, max: 10, step: 1 },
  generators: { min: 1, max: 20, step: 1 },
  fill: { min: 50, max: 80, step: 5 }, // %
  cylinderL: { min: 5, max: 100, step: 5 },
};
// the liquid cylinder compared with (liters): by 1 up to 20, then wider steps
export const EQUIVALENT_STEPS = [0.5, ...Array.from({ length: 20 }, (_, i) => i + 1), 25, 30, 35];

// --- the chemistry and the physics (20 °C) ---
const R = 8.314; // J/(mol K)
const T = 293.15; // K, 20 °C
const M_CO2 = 44.01; // g/mol
// CO2's second virial coefficient at 20 °C, m3/mol - the real gas: at 25 bar the ideal gas law is ~15 % off
const B_CO2 = -130e-6;
export const ATM = 1.013; // bar
// the pressure the storage is taken as empty at (a CO2 regulator stops holding its output below it), bar gauge
export const RESIDUAL_BAR = 2;
// the filling norm of a liquid CO2 cylinder, g per liter of its volume
export const LIQUID_G_PER_L = 750;

// One unit of the reaction: C6H8O7·H2O + 3 NaHCO3 -> Na3C6H5O7 + 4 H2O + 3 CO2 (food-grade E330 is the
// monohydrate), the acid 15 % in excess - under pressure the dissolved CO2 takes back part of the citrate's
// third proton (pKa 6.35 vs 6.40) and without the excess 10-15 % of the soda stays bicarbonate.
const SODA_G = 3 * 84.01; // g per unit
const ACID_G = 210.14 * 1.15; // g per unit, monohydrate with the excess
const CO2_G = 3 * M_CO2; // g per unit - the soda limits it
// bulk densities (the air between the grains counted), g/ml
const SODA_BULK = 1.0;
const ACID_BULK = 0.85;
// water to keep the sodium citrate dissolved (~35 g per 100 g of water, x1.15 - the reaction cools the solution),
// less the water the reaction gives itself, l per unit
const WATER_L = 0.776;
// the solution after the reaction, l per unit
const LIQUID_L = 0.97;
// the reagents' volume before the reaction, l per unit
const FILL_L = SODA_G / SODA_BULK / 1000 + ACID_G / ACID_BULK / 1000 + WATER_L;
// CO2 dissolved in the citrate solution, g per liter per bar (absolute) - ~0.4 mol/l at 25 bar, salt-corrected
const DISSOLVED_G = 17.6 / (25 + ATM);

/** CO2's density at a gauge pressure (20 °C), g/l. */
export const gasDensity = (barGauge: number): number => {
  const p = (barGauge + ATM) * 1e5;
  const z = 1 + (B_CO2 * p) / (R * T);
  return (p * M_CO2) / (z * R * T) / 1000;
};

export interface Charge {
  co2: number; // g the charge makes
  soda: number; // g
  acid: number; // g
  water: number; // l
  head: number; // l of gas space after the reaction
  liquid: number; // l of solution after the reaction
  // the share of the generator's volume before the reaction
  shares: { soda: number; acid: number; water: number; empty: number };
}

/** One generator's charge: its volume (l) filled to a share with the reagents in their proportions. */
export const charge = (volumeL: number, fill: number): Charge => {
  const u = (volumeL * fill) / FILL_L;
  const sodaL = (u * SODA_G) / SODA_BULK / 1000;
  const acidL = (u * ACID_G) / ACID_BULK / 1000;
  const waterL = u * WATER_L;
  return {
    co2: u * CO2_G,
    soda: u * SODA_G,
    acid: u * ACID_G,
    water: waterL,
    liquid: u * LIQUID_L,
    head: volumeL - u * LIQUID_L,
    shares: { soda: sodaL / volumeL, acid: acidL / volumeL, water: waterL / volumeL, empty: 1 - fill },
  };
};

/** What stays in a generator at the end of its reaction against a pressure (g): the gas space and the solution. */
const leftIn = (c: Charge, barGauge: number) => c.head * gasDensity(barGauge) + c.liquid * DISSOLVED_G * (barGauge + ATM);

/** A generator on its own: the share to fill it so that its reaction ends at a pressure (the maker's recipe). */
export const standalone = (barGauge: number): Charge => {
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2;
    const c = charge(1, mid);
    if (leftIn(c, barGauge) > c.co2) lo = mid;
    else hi = mid;
  }
  return charge(1, (lo + hi) / 2);
};

export interface StationInput {
  generators: number;
  generatorL: number;
  fill: number; // the share of a generator filled with the reagents
  cylinderL: number;
  cylinders: number;
  pressure: number; // the storage's working pressure, bar gauge
}

export interface StationResult {
  storageL: number;
  usable: number; // g of CO2 the storage gives from the working pressure down to the residual
  sessions: number; // from empty to full; the last one may be a part of a session
  produced: number; // g the reagents make for the whole fill (the losses included)
  perSession: Charge & { generators: number };
  // the share of a session's CO2 that reaches the storage - in the first session and the last full one
  firstShare: number;
  lastShare: number;
}

/** The storage filled from empty (the residual pressure) to the working pressure, session by session. */
export const fillStation = (s: StationInput): StationResult => {
  const vs = s.cylinderL * s.cylinders;
  const c = charge(s.generatorL, s.fill);
  const made = s.generators * c.co2;
  const full = vs * gasDensity(s.pressure);
  let mass = vs * gasDensity(RESIDUAL_BAR);
  let sessions = 0;
  let produced = 0;
  let firstShare = 0;
  let lastShare = 0;
  // the pressure a session ends at: the storage's gas plus what the generators pushed, the rest left in them
  const endOf = (m: number) => {
    let lo = 0;
    let hi = 200;
    for (let i = 0; i < 60; i++) {
      const p = (lo + hi) / 2;
      if (vs * gasDensity(p) - m - s.generators * (c.co2 - leftIn(c, p)) > 0) hi = p;
      else lo = p;
    }
    return lo;
  };
  for (let guard = 0; mass < full - 1e-6 && guard < 10000; guard++) {
    const p = endOf(mass);
    if (p >= s.pressure) {
      // the last session: only the part of a charge the storage still takes
      const per = s.generators * (c.co2 - leftIn(c, s.pressure));
      const part = per > 0 ? (full - mass) / per : 0;
      sessions += part;
      produced += part * made;
      if (sessions <= 1) firstShare = per / made;
      mass = full;
      break;
    }
    const pushed = vs * gasDensity(p) - mass;
    if (pushed <= 1e-6) break; // the generators can no longer push into the storage
    if (sessions === 0) firstShare = pushed / made;
    lastShare = pushed / made;
    sessions += 1;
    produced += made;
    mass += pushed;
  }
  return {
    storageL: vs,
    usable: vs * (gasDensity(s.pressure) - gasDensity(RESIDUAL_BAR)),
    sessions,
    produced,
    perSession: { ...c, generators: s.generators },
    firstShare,
    lastShare: lastShare || firstShare,
  };
};

/** The storage cylinders a liquid CO2 cylinder's worth (its liters) takes at a working pressure. */
export const cylindersFor = (liquidL: number, cylinderL: number, pressure: number): number => {
  const per = cylinderL * (gasDensity(pressure) - gasDensity(RESIDUAL_BAR));
  return per > 0 ? Math.max(1, Math.ceil((liquidL * LIQUID_G_PER_L) / per - 1e-9)) : 1;
};

/** The pressure (bar gauge) a storage of a volume (l) holds a usable mass of CO2 (g) at - down to the residual. */
export const pressureFor = (usable: number, volumeL: number): number => {
  const want = usable / volumeL + gasDensity(RESIDUAL_BAR);
  let lo = RESIDUAL_BAR;
  let hi = 200;
  for (let i = 0; i < 60; i++) {
    const p = (lo + hi) / 2;
    if (gasDensity(p) > want) hi = p;
    else lo = p;
  }
  return (lo + hi) / 2;
};

/** The reagents' mass for an amount of CO2 (g): the soda and the acid, g. */
export const reagentsFor = (co2: number) => ({ soda: (co2 / CO2_G) * SODA_G, acid: (co2 / CO2_G) * ACID_G });

// --- the scheme the calculator draws: the liquid cylinder it equals, the generators, the line, the storage ---

// the drawing's colors - the user's scheme (images/aquarium-content/co2-generator-system.png)
const C = {
  pipe: "#f7931e",
  line: "#555",
  steel: "#cfcfcf",
  stroke: "#111",
  dark: "#444",
  brass: "#b8860b",
  red: "#e3191c",
  green: "#93c47d",
  num: "#1f3fff",
  bowl: "#cfe2f3",
  gauge: "#fde9a9",
};

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** The station's scheme as SVG markup: the generators and the cylinders drawn (up to a limit, the rest as "xN"). */
export const stationSvg = (o: { generators: number; cylinders: number; liquidL: number; liquid: string; title: string }): string => {
  const MAX_DRAWN = 10;
  const gens = Math.min(o.generators, MAX_DRAWN);
  const cyls = Math.min(o.cylinders, MAX_DRAWN);
  const out: string[] = [];
  const num = (x: number, y: number, n: string | number, anchor = "start") =>
    out.push(`<text x="${x}" y="${y}" class="n" text-anchor="${anchor}">${n}</text>`);
  const valve = (x: number, y: number, vertical = false) => {
    // a ball valve: a brass body and a red handle
    out.push(`<rect x="${x - 7}" y="${y - 6}" width="14" height="12" rx="2" fill="${C.brass}" stroke="${C.stroke}"/>`);
    out.push(vertical
      ? `<path d="M${x - 9} ${y - 12} L${x + 9} ${y - 12} L${x} ${y} Z M${x - 9} ${y + 12} L${x + 9} ${y + 12} L${x} ${y} Z" fill="${C.red}"/>`
      : `<path d="M${x - 12} ${y - 9} L${x - 12} ${y + 9} L${x} ${y} Z M${x + 12} ${y - 9} L${x + 12} ${y + 9} L${x} ${y} Z" fill="${C.red}"/>`);
  };
  const gauge = (x: number, y: number) => {
    out.push(`<circle cx="${x}" cy="${y}" r="13" fill="${C.gauge}" stroke="${C.stroke}" stroke-width="3"/>`);
    out.push(`<line x1="${x}" y1="${y}" x2="${x - 6}" y2="${y - 8}" stroke="#1d4ed8" stroke-width="2"/>`);
  };
  const check = (x: number, y: number, up: boolean) => {
    // a check valve: a box with the flow's arrow
    if (up) {
      out.push(`<rect x="${x - 10}" y="${y - 15}" width="20" height="30" rx="4" fill="#ddd" stroke="${C.stroke}"/>`);
      out.push(`<path d="M${x} ${y - 9} L${x + 6} ${y} L${x + 2} ${y} L${x + 2} ${y + 8} L${x - 2} ${y + 8} L${x - 2} ${y} L${x - 6} ${y} Z" fill="${C.red}"/>`);
    } else {
      out.push(`<rect x="${x - 15}" y="${y - 10}" width="30" height="20" rx="4" fill="#ddd" stroke="${C.stroke}"/>`);
      out.push(`<path d="M${x + 9} ${y} L${x} ${y - 6} L${x} ${y - 2} L${x - 8} ${y - 2} L${x - 8} ${y + 2} L${x} ${y + 2} L${x} ${y + 6} Z" fill="${C.red}"/>`);
    }
  };
  const TOP = 40; // the generators' manifold
  const LINE = 90; // the storage's line
  const BOTTOM = 330;

  // the liquid cylinder it equals, and "="
  let x = 20;
  out.push(`<rect x="${x}" y="110" width="110" height="${BOTTOM - 110}" rx="52" fill="${C.dark}" stroke="${C.stroke}" stroke-width="2"/>`);
  out.push(`<rect x="${x + 45}" y="88" width="20" height="24" fill="${C.brass}" stroke="${C.stroke}"/>`);
  out.push(`<text x="${x + 55}" y="200" class="w" text-anchor="middle">CO₂</text>`);
  out.push(`<text x="${x + 55}" y="224" class="ws" text-anchor="middle">${esc(o.liquid)}</text>`);
  out.push(`<text x="${x + 55}" y="270" class="wl" text-anchor="middle">${esc(String(o.liquidL))} L</text>`);
  x += 140;
  out.push(`<rect x="${x}" y="200" width="44" height="9" fill="${C.red}"/><rect x="${x}" y="222" width="44" height="9" fill="${C.red}"/>`);
  x += 80;

  // the generators: a body, a head with its gauge, valve 2, vent 3, check valve 4, a riser to the manifold
  const firstRiser = x + 52;
  let lastRiser = firstRiser;
  for (let i = 0; i < gens; i++) {
    const gx = x + i * 110;
    const rx = gx + 52;
    lastRiser = rx;
    // the head first, its foot under the body's top (the body's outline covers the joint); the body; its base band
    // following the body's round corners; the body's outline over them (crisp corners - the user, 2026-12-12)
    out.push(`<rect x="${gx + 18}" y="152" width="34" height="24" rx="3" fill="#eee" stroke="${C.stroke}"/>`);
    out.push(`<rect x="${gx}" y="170" width="70" height="${BOTTOM - 170}" rx="10" fill="${C.steel}"/>`);
    out.push(`<path d="M${gx} ${BOTTOM - 22} H${gx + 70} V${BOTTOM - 10} Q${gx + 70} ${BOTTOM} ${gx + 60} ${BOTTOM} H${gx + 10} Q${gx} ${BOTTOM} ${gx} ${BOTTOM - 10} Z" fill="#bbb"/>`);
    out.push(`<path d="M${gx} ${BOTTOM - 22} H${gx + 70}" stroke="${C.stroke}"/>`);
    out.push(`<rect x="${gx}" y="170" width="70" height="${BOTTOM - 170}" rx="10" fill="none" stroke="${C.stroke}" stroke-width="2"/>`);
    out.push(`<circle cx="${gx + 30}" cy="150" r="11" fill="${C.gauge}" stroke="${C.stroke}" stroke-width="2"/>`);
    out.push(`<path d="M${gx + 52} 162 L${gx + 52} 140 L${rx} 140 L${rx} ${TOP}" fill="none" stroke="${C.pipe}" stroke-width="7"/>`);
    valve(gx + 62, 162);
    out.push(`<path d="M${rx} 112 L${rx - 20} 112" stroke="${C.pipe}" stroke-width="5"/>`);
    valve(rx - 26, 112, true);
    check(rx, 78, true);
    num(gx + 78, 160, 2);
    num(rx - 52, 106, 3);
    num(rx + 14, 76, 4);
    num(gx - 4, 260, 1, "end");
  }
  const genEnd = x + gens * 110;
  if (o.generators > gens) out.push(`<text x="${genEnd - 40}" y="${BOTTOM + 26}" class="more" text-anchor="middle">× ${o.generators}</text>`);

  // the line: the manifold, the down channel 7 to the moisture trap 8 and its drain 9, the up channel 10,
  // the relief valve 11, the filter 12, the gauge 13, the check valve 14, the gauge 15
  const c7 = genEnd + 10;
  const c10 = c7 + 46;
  out.push(`<path d="M${firstRiser - 3} ${TOP} L${c7} ${TOP} L${c7} ${BOTTOM - 50}" fill="none" stroke="${C.pipe}" stroke-width="7"/>`);
  out.push(`<path d="M${c7} ${BOTTOM - 80} L${c10} ${BOTTOM - 115} L${c10} 210" fill="none" stroke="${C.pipe}" stroke-width="7"/>`);
  // the trap's bowl, the liquid in it following the bowl's round bottom, the outline over both
  out.push(`<rect x="${c7 - 14}" y="${BOTTOM - 50}" width="28" height="36" rx="4" fill="${C.bowl}"/>`);
  out.push(`<path d="M${c7 - 14} ${BOTTOM - 30} H${c7 + 14} V${BOTTOM - 18} Q${c7 + 14} ${BOTTOM - 14} ${c7 + 10} ${BOTTOM - 14} H${c7 - 10} Q${c7 - 14} ${BOTTOM - 14} ${c7 - 14} ${BOTTOM - 18} Z" fill="#d9ead3"/>`);
  out.push(`<rect x="${c7 - 14}" y="${BOTTOM - 50}" width="28" height="36" rx="4" fill="none" stroke="${C.stroke}"/>`);
  out.push(`<path d="M${c7} ${BOTTOM - 14} L${c7} ${BOTTOM + 8}" stroke="${C.line}" stroke-width="4"/>`);
  valve(c7, BOTTOM - 2);
  num(c7 + 20, BOTTOM - 26, 8);
  num(c7 + 20, BOTTOM + 6, 9);
  num(c7 - 12, 190, 7, "end");
  num(c10 + 14, BOTTOM - 105, 10);
  // the up channel's upper part to the line, the relief valve 11 and the filter 12 on it
  out.push(`<path d="M${c10} 210 L${c10} ${LINE}" stroke="${C.line}" stroke-width="5"/>`);
  out.push(`<rect x="${c10 - 12}" y="180" width="24" height="24" rx="4" fill="#ddd" stroke="${C.stroke}"/><rect x="${c10 + 12}" y="188" width="8" height="8" fill="${C.red}"/>`);
  num(c10 + 24, 199, 11);
  out.push(`<rect x="${c10 - 12}" y="${LINE + 30}" width="24" height="38" rx="5" fill="${C.green}" stroke="${C.stroke}"/>`);
  num(c10 + 18, LINE + 55, 12);
  out.push(`<path d="M${c10} ${LINE} L${c10} ${LINE - 28}" stroke="${C.line}" stroke-width="4"/>`);
  gauge(c10, LINE - 40);
  num(c10 - 18, LINE - 44, 13, "end");
  const c14 = c10 + 46;
  const c15 = c14 + 44;
  out.push(`<path d="M${c10} ${LINE} L${c15} ${LINE}" stroke="${C.line}" stroke-width="5"/>`);
  check(c14, LINE, false);
  num(c14 - 6, LINE - 18, 14);
  out.push(`<path d="M${c15} ${LINE} L${c15} ${LINE - 28}" stroke="${C.line}" stroke-width="4"/>`);
  gauge(c15, LINE - 40);
  num(c15 + 18, LINE - 44, 15);

  // the storage: a tee and valve 6 over every cylinder, valve 16 past the last one
  const s0 = c15 + 70;
  let lastCyl = s0;
  for (let i = 0; i < cyls; i++) {
    const cx = s0 + i * 100;
    lastCyl = cx;
    out.push(`<path d="M${cx} ${LINE} L${cx} 132" stroke="${C.line}" stroke-width="5"/>`);
    out.push(`<rect x="${cx - 9}" y="${LINE - 8}" width="18" height="16" rx="3" fill="#ddd" stroke="${C.stroke}"/>`);
    // the neck reaches into the cylinder's dome (drawn after it covers the joint - no gap)
    out.push(`<rect x="${cx - 8}" y="126" width="16" height="26" fill="${C.brass}" stroke="${C.stroke}"/>`);
    out.push(`<path d="M${cx + 8} 134 L${cx + 18} 134" stroke="${C.line}" stroke-width="3"/>`);
    valve(cx + 22, 134, true);
    out.push(`<rect x="${cx - 38}" y="146" width="76" height="${BOTTOM - 146}" rx="36" fill="${C.dark}" stroke="${C.stroke}" stroke-width="2"/>`);
    out.push(`<text x="${cx}" y="250" class="w" text-anchor="middle">CO₂</text>`);
    num(cx + 34, 140, 6);
  }
  const lineEnd = lastCyl + 50;
  out.push(`<path d="M${c15} ${LINE} L${lineEnd} ${LINE}" stroke="${C.line}" stroke-width="5"/>`);
  for (let i = 0; i < cyls; i++) out.push(`<rect x="${s0 + i * 100 - 9}" y="${LINE - 8}" width="18" height="16" rx="3" fill="#ddd" stroke="${C.stroke}"/>`);
  valve(lineEnd + 8, LINE, true);
  num(lineEnd - 4, LINE - 22, 16);
  num(lastCyl + 46, 250, 5);
  if (o.cylinders > cyls) out.push(`<text x="${lastCyl}" y="${BOTTOM + 26}" class="more" text-anchor="middle">× ${o.cylinders}</text>`);

  const w = lineEnd + 50;
  const h = BOTTOM + 40;
  const style =
    `.n{font:700 17px system-ui,sans-serif;fill:${C.num}}.w{font:500 26px system-ui,sans-serif;fill:#fff}` +
    `.ws{font:500 15px system-ui,sans-serif;fill:#fff}.wl{font:500 36px system-ui,sans-serif;fill:#fff}` +
    `.more{font:700 18px system-ui,sans-serif;fill:#2b3846}`;
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(o.title)}" xmlns="http://www.w3.org/2000/svg"><style>${style}</style>${out.join("")}</svg>`;
};
