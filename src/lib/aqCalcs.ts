// The aquarium articles' calculators (the user, 2026-12-12 - the stubs made real): the pipe size (the water path),
// the biofilter (filtration), the pump (circulation). One model for each, shared by the server's first render and
// the browser. Water at 25 °C; the figures are a design estimate, not a guarantee (the pages say so).

// --- water and the pipes ---
const G = 9.81; // m/s2
const NU = 0.893e-6; // m2/s, water's kinematic viscosity at 25 °C
const ROUGHNESS = 0.0015e-3; // m, PVC
const ATM_HEAD = 10.33; // m of water, the atmosphere at sea level
const VAPOUR_HEAD = 0.32; // m, water's vapour pressure at 25 °C

// PVC-U pressure pipe PN16 (SDR 13.6): the outer diameter and the wall, mm
export const PIPES = [
  { od: 16, wall: 1.2 },
  { od: 20, wall: 1.5 },
  { od: 25, wall: 1.9 },
  { od: 32, wall: 2.4 },
  { od: 40, wall: 3.0 },
  { od: 50, wall: 3.7 },
  { od: 63, wall: 4.7 },
];

// the fittings' loss coefficients K (typical values): a tight 90° elbow, a wide-radius bend (R ~ 1.5 D), a ball
// valve fully open, a strainer at the intake, the outlet into the tank
const K = { elbow: 0.9, bend: 0.3, valve: 0.05, strainer: 0.8, outlet: 1.0 };
// the velocity limits: the discharge side, the intake side (lower - the pressure there is the lowest), m/s
export const V_MAX = { discharge: 1.5, intake: 1.0 };
// the margin of NPSH available over the pump's NPSH required, m
const NPSH_MARGIN = 0.5;

export interface PipeSide {
  length: number; // m
  elbows: number;
  bends: number;
  valves: number;
  devices: number; // m of head the devices on this side take at this flow (filters, UV / heater / reactor)
}

export interface PipeInput {
  flow: number; // l/h
  intake: PipeSide;
  discharge: PipeSide;
  level: number; // m, the tank's water level above the pump's inlet
  npshr: number; // m, the pump's NPSH required
}

const velocity = (flowLh: number, idMm: number) => flowLh / 3.6e6 / (Math.PI * (idMm / 1000) ** 2 / 4);
const friction = (v: number, idMm: number) => {
  const d = idMm / 1000;
  const re = (v * d) / NU;
  if (re < 2300) return 64 / Math.max(re, 1);
  // Swamee-Jain
  return 0.25 / Math.log10(ROUGHNESS / (3.7 * d) + 5.74 / re ** 0.9) ** 2;
};

/** One side's head loss (m) through a pipe: the pipe's friction, the fittings, the devices. */
export const sideLoss = (flowLh: number, idMm: number, s: PipeSide, extraK = 0) => {
  const v = velocity(flowLh, idMm);
  const dyn = (v * v) / (2 * G);
  const pipe = friction(v, idMm) * (s.length / (idMm / 1000)) * dyn;
  const elbows = s.elbows * K.elbow * dyn;
  const bends = s.bends * K.bend * dyn;
  const valves = s.valves * K.valve * dyn;
  const ends = extraK * dyn;
  return { v, pipe, elbows, bends, valves, ends, devices: s.devices, total: pipe + elbows + bends + valves + ends + s.devices };
};

export const idOf = (p: { od: number; wall: number }) => p.od - 2 * p.wall;

/** Every pipe size for the flow: each side's velocity and loss, NPSH available; the sizes recommended. */
export const pipeSizes = (x: PipeInput) => {
  const rows = PIPES.map((p) => {
    const id = idOf(p);
    const inn = sideLoss(x.flow, id, x.intake, K.strainer);
    const out = sideLoss(x.flow, id, x.discharge, K.outlet);
    const npsha = ATM_HEAD + x.level - inn.total - VAPOUR_HEAD;
    return { od: p.od, id, inn, out, npsha };
  });
  const discharge = rows.find((r) => r.out.v <= V_MAX.discharge) ?? rows[rows.length - 1];
  const intake =
    rows.find((r) => r.od >= discharge.od && r.inn.v <= V_MAX.intake && r.npsha >= x.npshr + NPSH_MARGIN) ?? rows[rows.length - 1];
  return { rows, discharge, intake, loopHead: intake.inn.total + discharge.out.total };
};

// --- the biofilter ---
// the fish's mass by the stocking, g per liter of the tank
export const STOCKING = { light: 0.5, medium: 1.0, heavy: 2.0 };
// TAN from the feed: the protein's nitrogen (16 %) of which ~57 % is excreted as ammonia (SRAC): per g of protein
const TAN_PER_PROTEIN = 0.092;
// the nitrification a biofilm keeps up at the low ammonia of an aquarium, g TAN per m2 a day at 25 °C (conservative)
const NITRIFICATION = 0.25;
// the safety factor over the average load (the feeding's peaks, a cleaning, a cold night)
const SAFETY = 2;
// the media's effective surface, m2 per liter (conservative: the surface a biofilm really uses, not the maker's)
export const MEDIA = { sponge: 0.8, bioballs: 0.3, ring: 0.6, glass: 1.0, k1: 0.5 };
// oxygen the nitrification takes, g per g TAN; the oxygen drop allowed through the filter, mg/l
const O2_PER_TAN = 4.57;
const O2_DROP = 2;
// the filter's turnover of the tank, per hour (an aquarist's figure for a canister)
const FILTER_TURNOVER = 3;
// the filter's working volume from the media (the user, 2026-12-13 - the figure to choose a filter by): the media
// doubled (it clogs and loses surface over the months between cleanings), a coarse prefilter stage of 30 % of that
// (not before a sponge - it is its own prefilter), the baskets filled to 75 % (the pipes, the headspace); the
// moving-bed media fills only half of its chamber - it has to move
const MEDIA_MARGIN = 2;
const PREFILTER_SHARE = 0.3;
const FILL: Record<string, number> = { sponge: 0.75, bioballs: 0.75, ring: 0.75, glass: 0.75, k1: 0.5 };

export interface BioInput {
  volume: number; // l
  stocking: keyof typeof STOCKING;
  feeding: number; // % of the fish's mass a day
  protein: number; // % in the feed
  temp: number; // °C
}

export const biofilter = (x: BioInput) => {
  const fish = x.volume * STOCKING[x.stocking];
  const feed = (fish * x.feeding) / 100;
  const tan = feed * (x.protein / 100) * TAN_PER_PROTEIN;
  const rate = NITRIFICATION * 1.07 ** (x.temp - 25);
  const surface = (tan / rate) * SAFETY;
  const media = Object.fromEntries(Object.entries(MEDIA).map(([k, ssa]) => [k, surface / ssa])) as Record<keyof typeof MEDIA, number>;
  const o2Flow = ((tan * O2_PER_TAN) / 24 / (O2_DROP / 1000)); // l/h
  const flow = Math.max(o2Flow, x.volume * FILTER_TURNOVER);
  const filter = Object.fromEntries(
    Object.entries(media).map(([k, l]) => [k, (l * MEDIA_MARGIN * (k === "sponge" ? 1 : 1 + PREFILTER_SHARE)) / FILL[k]]),
  ) as Record<keyof typeof MEDIA, number>;
  return { fish, feed, tan, surface, media, filter, o2Flow, flow };
};

// --- the pump ---
export interface PumpInput {
  volume: number; // l
  turnover: number; // per hour
  refHead: number; // m - the loop's head at refFlow (the pipe calculator's result)
  refFlow: number; // l/h
  qmax: number; // l/h - the pump's free flow (the box)
  hmax: number; // m - the pump's head at no flow (the box)
}

/** The working point: the pump's curve H = Hmax (1 - (Q / Qmax)^2) against the loop's H = k Q^2. */
export const pumpPoint = (x: PumpInput) => {
  const k = x.refHead / x.refFlow ** 2;
  const need = x.volume * x.turnover;
  const needHead = k * need * need;
  const q = Math.sqrt(x.hmax / (k + x.hmax / x.qmax ** 2));
  const h = k * q * q;
  // the head the pump still has at the needed flow (negative - it does not reach it)
  const pumpAtNeed = x.hmax * (1 - (need / x.qmax) ** 2);
  return { k, need, needHead, q, h, share: q / need, spare: pumpAtNeed - needHead };
};

/** The pump's chart as SVG: the pump's curve, the loop's curve, the working point, the needed flow. */
export const pumpSvg = (x: PumpInput, labels: { flow: string; head: string; pump: string; loop: string; point: string; need: string }) => {
  const r = pumpPoint(x);
  const W = 640, H = 310, L = 56, R = 16, T = 30, B = 44;
  const qTop = Math.max(x.qmax, r.need * 1.15);
  const hTop = Math.max(x.hmax, r.needHead) * 1.1;
  const px = (q: number) => L + (q / qTop) * (W - L - R);
  const py = (h: number) => H - B - (h / hTop) * (H - T - B);
  const line = (f: (q: number) => number, q1: number) => {
    const pts: string[] = [];
    for (let i = 0; i <= 60; i++) {
      const q = (q1 * i) / 60;
      const h = f(q);
      if (h < 0 || h > hTop) continue;
      pts.push(`${px(q).toFixed(1)},${py(h).toFixed(1)}`);
    }
    return pts.join(" ");
  };
  const ticks = 5;
  const out: string[] = [];
  for (let i = 0; i <= ticks; i++) {
    const q = (qTop * i) / ticks;
    out.push(`<text x="${px(q)}" y="${H - B + 18}" class="t" text-anchor="middle">${Math.round(q)}</text>`);
    const h = (hTop * i) / ticks;
    out.push(`<line x1="${L}" y1="${py(h)}" x2="${W - R}" y2="${py(h)}" class="g"/>`);
    out.push(`<text x="${L - 8}" y="${py(h) + 4}" class="t" text-anchor="end">${h.toFixed(1)}</text>`);
  }
  out.push(`<polyline points="${line((q) => x.hmax * (1 - (q / x.qmax) ** 2), x.qmax)}" class="pump"/>`);
  out.push(`<polyline points="${line((q) => r.k * q * q, qTop)}" class="loop"/>`);
  out.push(`<line x1="${px(r.need)}" y1="${T}" x2="${px(r.need)}" y2="${H - B}" class="need"/>`);
  out.push(`<circle cx="${px(r.q)}" cy="${py(r.h)}" r="6" class="pt"/>`);
  out.push(`<text x="${W - R}" y="${H - 6}" class="t" text-anchor="end">${labels.flow}</text>`);
  out.push(`<text x="${L - 8}" y="14" class="t" text-anchor="end">${labels.head}</text>`);
  const style =
    ".t{font:12px system-ui,sans-serif;fill:#6b7785}.g{stroke:#e3e8ee;stroke-width:1}" +
    ".pump{fill:none;stroke:#e08a00;stroke-width:2.5}.loop{fill:none;stroke:#1a8fb0;stroke-width:2.5}" +
    ".need{stroke:#6b7785;stroke-width:1.5;stroke-dasharray:5 4}.pt{fill:#16202b}";
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${labels.pump} / ${labels.loop}" xmlns="http://www.w3.org/2000/svg"><style>${style}</style>${out.join("")}</svg>`;
};
