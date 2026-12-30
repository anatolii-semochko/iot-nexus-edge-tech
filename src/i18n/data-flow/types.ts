// How the parts exchange data (/engineers/data-flow/, 2026-12-30, the user): the map of the channels, a value's way up, a command's way
// down, a process's turn, an alarm, a changed setting, the table of the channels. Written in Ukrainian first. The facts - nexus-edge
// apps/api/src/{messaging,edgexPushBridge,dualDevicesModel,entityChanges,valueReassert,processMessages}.ts, routes/devices.ts,
// apps/orchestrator/src/{server,busEvents}.ts, apps/messaging-gateway/src/server.ts, AGENTS.md sections 24, 80, "Time series",
// "Change events", "Config section stamps and process commands".
import type { Head } from "../engineers/types";

export type FlowKey = "map" | "value" | "command" | "turn" | "alarm" | "setting" | "channels";
export type SequenceKey = "value" | "turn" | "alarm" | "setting";
export type ChannelKey = "value" | "command" | "oneShot" | "state" | "message" | "setting" | "history";

// a sequence scheme's words: `lanes` and `steps` in the order of data/data-flow.ts
export interface SequenceTexts extends Head {
  alt: string;
  lanes: string[];
  steps: string[];
  note: string;
}
export interface DataFlowContent {
  seoTitle: string;
  description: string;
  hero: Head & { alt: string };
  nav: Record<FlowKey, string>;
  map: Head & {
    figure: { alt: string; browser: string; browserSub: string; programs: string; programsSub: string; plant: string; plantSub: string; push: string; outside: string; api: string; apiSub: string; live: string; events: string; history: string; orchestrator: string; orchestratorSub: string; gateway: string; field: string; fieldSub: string };
    note: string;
  };
  value: SequenceTexts;
  command: Head & {
    figure: { alt: string; sources: [string, string, string, string]; api: string; gates: [string, string, string, string]; refused: string; gateway: string; node: string; nodeSub: string };
    points: { title: string; text: string }[];
  };
  turn: SequenceTexts;
  alarm: SequenceTexts;
  setting: SequenceTexts;
  channels: Head & { cols: [string, string, string, string]; rows: Record<ChannelKey, [string, string, string, string]> };
  back: string;
}
