import type { HeatElement, HeatInputs, HeatPresetKey, HeatProfile, Insulation, Way } from "../../data/heating-sizing";
import type { CalcPageContent } from "../calc-page";

export interface HeatCalcText {
  presetsLabel: string;
  presets: Record<HeatPresetKey, string>;
  groups: Record<"use" | "grid" | HeatElement, string>;
  fields: Record<keyof HeatInputs, string>;
  profiles: Record<HeatProfile, string>;
  insulation: Record<Insulation, string>;
  tariffs: Record<HeatInputs["tariff"], string>;
  units: Record<HeatElement, string>;
  total: string;
  holds: string; // {kwh}
  failed: string;
  tiles: Record<"simple" | "plan" | "saving" | "air", string>;
  over: string; // {h}
  waysTitle: string;
  waysNote: string;
  ways: Record<Way, string>;
  perMonth: string;
  chart: Record<"title" | "axis" | "saving" | "cost" | "net" | "best" | "now" | "perMonth" | "table", string>;
  verdict: Record<"best" | "even" | "more" | "none", string>; // {size} {unit} {net} {price}
}
export interface HeatingContent extends CalcPageContent {
  calc: HeatCalcText;
}
