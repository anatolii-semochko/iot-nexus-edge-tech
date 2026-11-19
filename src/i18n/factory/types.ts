// The Factory section's texts (/solutions/factory/) - the calculator's labels for now; the page's texts come
// after the user's review of the draft (content-drafts/factory.uk.md).
import type { FactoryInputs, PresetKey } from "../../data/factory-economics";

export interface CalcLabels {
  title: string;
  lead: string;
  presets: Record<PresetKey, string>;
  groups: { volumes: string; money: string; operations: string; capex: string };
  fields: Record<keyof FactoryInputs, string>;
  // the operations' names (OPERATIONS[].key) and the investment items' (CAPEX[].key)
  ops: Record<string, string>;
  capex: Record<string, string>;
  cols: {
    operation: string;
    timesMonth: string;
    manualMin: string;
    leftMin: string;
    savedH: string;
    item: string;
    units: string;
    eur: string;
    hours: string;
    total: string;
  };
  results: {
    savedH: string;
    share: string;
    people: string;
    savedEur: string;
    capex: string;
    payback: string;
    months: string;
    never: string;
  };
  kept: string;
  reset: string;
}
