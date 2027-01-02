// Measurements and code samples of the tick's pace (/processes/#tempo) and of the fast loops (/processes/fast-control/). Re-measure a table whole, with
// the date: the tick - the orchestrator's `tick load` log lines and the containers' CPU time over 60 s (cgroup cpu.stat) at each ORCHESTRATOR_TICK_INTERVAL_MS; the jitter - a plain sleep loop.
export const TEMPO_DATE = "2027-01-02";
/** The demo on a laptop (Core i7): the tick, the average run, skipped ticks of 60, the share of one core taken by the API, the orchestrator, the database, Redis, the bus and the gateways. */
export const TEMPO: { ms: number; avgMs: number; skipped: number; cpu: number }[] = [
  { ms: 500, avgMs: 109, skipped: 0, cpu: 36 },
  { ms: 1000, avgMs: 130, skipped: 0, cpu: 31 },
  { ms: 2000, avgMs: 160, skipped: 0, cpu: 23 },
  { ms: 5000, avgMs: 320, skipped: 0, cpu: 17 },
];
/** The aquariums on a Raspberry Pi 4 (ten tanks, the real control node on its CAN bus; the light board simulated): the load here is the whole computer's, its four cores = 100 % (the Pi has little else to do). The first minute after a restart left out. */
export const TEMPO_PI: typeof TEMPO = [
  { ms: 500, avgMs: 298, skipped: 0, cpu: 40 },
  { ms: 1000, avgMs: 371, skipped: 0, cpu: 28 },
  { ms: 2000, avgMs: 480, skipped: 0, cpu: 21 },
  { ms: 5000, avgMs: 715, skipped: 0, cpu: 15 },
];
/** How late a turn of a plain loop comes on the same laptop beside the demo, ms. */
export const JITTER: { ms: number; p50: number; p99: number; max: number }[] = [
  { ms: 50, p50: 0.1, p99: 0.21, max: 0.87 },
  { ms: 10, p50: 0.09, p99: 0.53, max: 11.25 },
];
// the platform's own hook (Rasbora AGENTS.md section 80)
export const EVENT_SAMPLE = `export default function (register, { apiClient }) {
  register("door-light", everyTick, {
    onDeviceEvent: async (process, event) => {
      const { doorId, lightId } = process.config;
      if (event.deviceId !== doorId) return;
      await apiClient.setDeviceAuto(lightId, event.value === true);
    },
  });
}`;
// demo/openplc/oven_control.st, its control part
export const OVEN_SAMPLE = `(* over tmax the heater is always off *)
IF temp >= tmax THEN
  trip := TRUE;
ELSIF temp < tmax - band THEN
  trip := FALSE;
END_IF;

(* on below the set point, off above it, held between *)
IF trip OR setp <= 0 THEN
  heater := FALSE;
ELSIF temp < setp - band / 2 THEN
  heater := TRUE;
ELSIF temp >= setp + band / 2 THEN
  heater := FALSE;
END_IF;

TASK task0(INTERVAL := T#100ms, PRIORITY := 0);`;
export const OVEN_CODE_URL = "https://github.com/anatolii-semochko/rasbora-site/blob/main/demo/openplc/oven_control.st";
export const FAST_SOURCES = [
  { label: "ISA - Ask the Automation Pros: scan time in process control", href: "https://www.isa.org/web/acom/article/ask-the-automation-pros-scan-time-process-control" },
  { label: "Process Control: Modeling, Design, and Simulation - M16.4, performance of digital control systems (a sample time under a tenth of the time constant)", href: "https://www.oreilly.com/library/view/process-control-modeling/0133536408/0133536408_art16lev1sec4.html" },
  { label: "Rockwell Automation - PID instruction timing (pressure and flow about 250 ms, tension 10 ms or faster)", href: "https://www.rockwellautomation.com/en-ca/docs/factorytalk-design-studio/current/contents-ditamap/instructions/instruction-set/special-instructions/pid-instruction-timing.html" },
  { label: "The Linux kernel - real-time preemption (PREEMPT_RT)", href: "https://docs.kernel.org/core-api/real-time/index.html" },
  { label: "Ubuntu - how to measure maximum latency in a real-time system", href: "https://documentation.ubuntu.com/real-time/latest/how-to/measure-maximum-latency" },
  { label: "OpenPLC Runtime v3 - the demo oven's soft PLC (IEC 61131-3)", href: "https://github.com/thiagoralves/OpenPLC_v3" },
  { label: "Texas Instruments - The RS-485 Design Guide (SLLA272)", href: "https://www.ti.com/lit/an/slla272d/slla272d.pdf" },
];
