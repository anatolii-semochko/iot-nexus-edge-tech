// The sequence schemes of /engineers/data-flow/: who tells whom, in order (the lanes' numbers from 0; from === to - its own work). The words -
// i18n/data-flow/. `kind`: up - data (teal), down - a command (amber), no - a refusal (red); `gap` - a new part of the story starts here.
import type { SequenceKey } from "../i18n/data-flow/types";

export interface Step {
  from: number;
  to: number;
  kind: "up" | "down" | "no";
  gap?: boolean;
}
const up = (from: number, to: number, gap?: boolean): Step => ({ from, to, kind: "up", gap });
const down = (from: number, to: number): Step => ({ from, to, kind: "down" });
export const SEQUENCES: Record<SequenceKey, Step[]> = {
  // the device, the gateway, the API, Redis and RabbitMQ, the process, the browser
  value: [up(4, 2), up(2, 1), up(1, 0), up(0, 1), up(1, 2), up(2, 4), up(2, 3), up(3, 5), up(0, 1, true), up(1, 2), up(2, 3), up(3, 4), up(3, 5)],
  // the orchestrator, the process, the API, the device, the browser
  turn: [up(0, 2), up(0, 1), up(1, 2), up(1, 1), down(1, 2), down(2, 3), up(1, 2), up(2, 4), up(0, 2)],
  // the process, the API, PostgreSQL, Redis, the browser
  alarm: [up(0, 1), up(1, 2), up(1, 3), up(3, 4), up(0, 1, true), up(1, 2), up(1, 3), up(3, 4)],
  // the browser, the API, PostgreSQL, RabbitMQ, the orchestrator
  setting: [down(0, 1), up(1, 1), up(1, 2), up(2, 1), up(1, 3), up(3, 4), down(0, 1), { from: 1, to: 0, kind: "no" }],
};
SEQUENCES.setting[6]!.gap = true;
